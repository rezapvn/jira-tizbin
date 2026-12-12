importScripts("config.js", "update-core.js");
const C = self.TIZBIN_CONFIG;
const U = self.TizbinUpdate;
const isBoard = url => {
  try { const u = new URL(url); return u.origin === "https://jira-it.snappfood.ir" && u.pathname === "/secure/RapidBoard.jspa" && u.searchParams.get("rapidView") === "471"; } catch { return false; }
};
let packagedPromise;
async function packaged() {
  return packagedPromise ||= Promise.all([
    fetch(chrome.runtime.getURL("dist/build.json")).then(r => r.json()),
    fetch(chrome.runtime.getURL("dist/tizbin.js")).then(r => r.text())
  ]).then(async ([envelope, code]) => { const record = { envelope, code }; return { ...record, meta: await U.bundle(record, C.publicKeyJwk) }; });
}
async function current() {
  const pkg = await packaged();
  const { active } = await chrome.storage.local.get("active");
  if (active) {
    try {
      const meta = await U.bundle(active, C.publicKeyJwk);
      if (meta.minShell <= C.shellVersion && meta.build > pkg.meta.build) return { ...active, meta };
    } catch (error) { console.warn("[Tizbin] Cached update rejected:", error.message); }
  }
  return pkg;
}
async function info() {
  const active = await current();
  const stored = await chrome.storage.local.get(["candidate", "updateStatus", "dismissedBuild"]);
  let pending = null;
  if (stored.candidate) {
    try {
      const meta = await U.bundle(stored.candidate, C.publicKeyJwk);
      if (meta.minShell <= C.shellVersion && meta.build > active.meta.build) pending = meta;
    } catch { /* Never offer unverified storage contents. */ }
  }
  return { active: active.meta, pending, status: stored.updateStatus || null, dismissedBuild: stored.dismissedBuild || 0, shellVersion: C.shellVersion };
}
async function fetchText(path, limit) {
  const response = await fetch(C.releaseUrl + path, { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  if (Number(response.headers.get("content-length")) > limit) throw new Error("Release file is too large");
  const reader = response.body.getReader();
  const chunks = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new Error("Release file is too large"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
let checking;
function check() {
  return checking ||= (async () => {
    try {
      const envelope = JSON.parse(await fetchText("latest.json", 32768));
      const meta = await U.metadata(envelope, C.publicKeyJwk);
      const active = await current();
      if (meta.build > active.meta.build) {
        if (meta.minShell > C.shellVersion) {
          await chrome.storage.local.remove("candidate");
          await chrome.storage.local.set({ updateStatus: { checkedAt: Date.now(), ok: true, shellRequired: meta.minShell, latest: meta.version } });
          return info();
        }
        const candidate = { envelope, code: await fetchText(meta.file, 2_000_000) };
        await U.bundle(candidate, C.publicKeyJwk);
        // A concurrent approval may have advanced the active version during download.
        if (meta.build > (await current()).meta.build) await chrome.storage.local.set({ candidate });
      } else {
        await chrome.storage.local.remove("candidate");
      }
      await chrome.storage.local.set({ updateStatus: { checkedAt: Date.now(), ok: true, latest: meta.version } });
    } catch (error) {
      await chrome.storage.local.set({ updateStatus: { checkedAt: Date.now(), ok: false, error: error.message } });
    }
    return info();
  })().finally(() => { checking = null; });
}
let approving;
function approve(build) {
  return approving ||= (async () => {
    const { candidate } = await chrome.storage.local.get("candidate");
    const meta = await U.bundle(candidate, C.publicKeyJwk);
    if (meta.build !== build || meta.minShell > C.shellVersion) throw new Error("The available release changed. Check again.");
    if (meta.build <= (await current()).meta.build) return info();
    // Candidate never becomes active until this explicit user action.
    await chrome.storage.local.set({ active: candidate });
    // Do not remove a different candidate downloaded during approval.
    const now = await chrome.storage.local.get("candidate");
    if (now.candidate?.envelope.payload === candidate.envelope.payload) await chrome.storage.local.remove("candidate");
    return info();
  })().finally(() => { approving = null; });
}
async function inject(sender) {
  if (!isBoard(sender.url) || sender.frameId !== 0 || !sender.tab?.id) throw new Error("Not the supported Jira board");
  const active = await current();
  const result = await chrome.scripting.executeScript({
    target: { tabId: sender.tab.id, frameIds: [0] }, world: "MAIN",
    func: code => {
      if (document.documentElement.dataset.tizbinBuild) return { ok: true, build: Number(document.documentElement.dataset.tizbinBuild) };
      try { (0, eval)(code); return { ok: true }; }
      catch (error) { return { ok: false, csp: error.name === "EvalError", error: error.message }; }
    }, args: [active.code]
  });
  const outcome = result[0]?.result;
  if (outcome?.ok) return { ok: true, build: outcome.build || active.meta.build, version: active.meta.version };
  if (!outcome?.csp) throw new Error(outcome?.error || "Could not start Tizbin");
  // Page CSP may disallow eval: the local packaged application still works.
  await chrome.scripting.insertCSS({ target: { tabId: sender.tab.id }, files: ["board.css"] });
  await chrome.scripting.executeScript({ target: { tabId: sender.tab.id }, files: ["board.js"] });
  const pkg = await packaged();
  return { ok: true, build: pkg.meta.build, version: pkg.meta.version, warning: "Jira blocked the downloaded application. Running the packaged version; install the latest package manually." };
}
async function reloadBoard(sender) {
  let tab = sender.tab;
  if (!tab) [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !isBoard(tab.url)) throw new Error("Open the PRO Jira board, then reload it.");
  // Native reload honors beforeunload and unsaved-work warnings.
  await chrome.tabs.reload(tab.id);
  return { ok: true };
}
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.id !== chrome.runtime.id) return false;
  const trusted = sender.url === chrome.runtime.getURL("popup.html") || (isBoard(sender.url) && sender.frameId === 0);
  if (!trusted) return false;
  const handlers = {
    "tizbin:info": info,
    "tizbin:check": check,
    "tizbin:approve": () => approve(message.build),
    "tizbin:later": async () => { await chrome.storage.local.set({ dismissedBuild: message.build }); return info(); },
    "tizbin:start": () => inject(sender),
    "tizbin:reload": () => reloadBoard(sender)
  };
  if (!Object.hasOwn(handlers, message?.type)) return false;
  handlers[message.type]().then(reply, error => reply({ error: error.message }));
  return true;
});
function startChecks() {
  chrome.alarms.create("tizbin-update", { periodInMinutes: 30, delayInMinutes: 1 });
  check().catch(console.warn);
}
chrome.runtime.onInstalled.addListener(startChecks);
chrome.runtime.onStartup.addListener(startChecks);
chrome.alarms.onAlarm.addListener(alarm => { if (alarm.name === "tizbin-update") check().catch(console.warn); });

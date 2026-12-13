/* Runs only in the extension popup or isolated content-script world. */
self.createTizbinUpdater = (root, { popup = false, runningBuild = 0, warning = "" } = {}) => {
  let busy = false;
  const send = async (type, extra = {}) => {
    const response = await chrome.runtime.sendMessage({ type: `tizbin:${type}`, ...extra });
    if (!response || response.error) throw new Error(response?.error || "Tizbin is unavailable. Reload the extension.");
    return response;
  };
  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; color-scheme: light dark; }
    * { box-sizing: border-box; }
    section { font: 14px/1.5 system-ui,sans-serif; color: #202124; background: #fff; border: 1px solid #dadce0; border-radius: 14px; padding: 16px; width: 330px; box-shadow: 0 4px 24px #0002; }
    h2 { font-size: 17px; margin: 0 0 8px; } p { margin: 6px 0; overflow-wrap: anywhere; }
    small { color: #62666c; } .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    button { font: 600 13px system-ui,sans-serif; border: 1px solid #dadce0; border-radius: 8px; padding: 8px 12px; background: #f1f3f4; color: #202124; cursor: pointer; }
    button.primary { background: #0969da; border-color: #0969da; color: white; }
    button.open-board { width: 100%; }
    button:disabled { opacity: .6; cursor: wait; } button:focus-visible { outline: 2px solid #0969da; outline-offset: 2px; }
    .error { color: #b42318; } [hidden] { display: none !important; }
    @media(prefers-color-scheme:dark) { section { background: #242424; color: #f2f2f2; border-color: #3e3e42; } small { color: #b8b8bc; } button { background: #333; color: #f2f2f2; border-color: #555; } .error { color: #ffb4ab; } }
  `;
  const section = document.createElement("section");
  section.setAttribute("aria-label", "Tizbin updates");
  root.append(style, section);
  function text(tag, value, className) {
    const node = document.createElement(tag); node.textContent = value;
    if (className) node.className = className;
    section.append(node); return node;
  }
  function action(parent, label, type, extra, primary = false) {
    const button = document.createElement("button");
    button.textContent = label; button.type = "button";
    if (primary) button.className = "primary";
    button.addEventListener("click", async event => {
      if (!event.isTrusted || busy) return;
      busy = true;
      section.querySelectorAll("button").forEach(b => { b.disabled = true; });
      try {
        if (type === "open-board") {
          await chrome.tabs.create({ url: "https://jira-it.snappfood.ir/secure/RapidBoard.jspa?rapidView=471", active: true });
          return;
        }
        const response = await send(type, extra);
        render(type === "reload" ? await send("info") : response);
      }
      catch (error) { text("p", error.message, "error"); }
      finally { busy = false; section.querySelectorAll("button").forEach(b => { b.disabled = false; }); }
    });
    parent.append(button);
    return button;
  }
  function render(info) {
    if (!Number.isSafeInteger(info?.active?.build) || typeof info.active.version !== "string") {
      throw new Error("Couldn’t read Tizbin’s version. Reload the extension and try again.");
    }
    const needsReload = runningBuild > 0 && info.active.build > runningBuild && !warning;
    const offer = info.pending && (popup || info.dismissedBuild !== info.pending.build);
    section.hidden = !popup && !offer && !needsReload && !warning;
    section.replaceChildren();
    if (section.hidden) return;
    text("h2", "Tizbin ⚡️");
    if (popup) text("p", `Approved version ${info.active.version} · build ${info.active.build}`);
    if (warning) text("p", warning, "error");
    if (needsReload) text("p", "Update approved. Reload Jira when you’re ready to use it.");
    if (offer) text("p", `Version ${info.pending.version} is ready. Update Tizbin?`);
    if (info.status?.shellRequired) text("p", "A new extension package is required. Download and load the latest package from jira-tizbin.");
    if (popup && info.status) {
      const checked = new Date(info.status.checkedAt).toLocaleString();
      text("small", `Last checked: ${checked}`);
      if (!info.status.ok) text("p", `Couldn’t check for updates: ${info.status.error}. Your current version is unchanged. Try Check for updates again.`, "error");
      else if (!info.pending && !info.status.shellRequired) text("p", "You’re up to date.");
    }
    const actions = document.createElement("div"); actions.className = "actions"; section.append(actions);
    if (popup) action(actions, "Open Jira board", "open-board", {}, true).className = "primary open-board";
    if (offer) {
      action(actions, "Update", "approve", { build: info.pending.build }, true);
      action(actions, "Later", "later", { build: info.pending.build });
    }
    if (needsReload || popup) action(actions, "Reload Jira", "reload", {}, needsReload);
    if (popup) action(actions, "Check for updates", "check", {});
    if (popup && !info.status) text("small", "Updates are checked every 30 minutes. They need your approval.");
  }
  async function refresh() {
    if (busy) return;
    try { render(await send("info")); }
    catch (error) { section.replaceChildren(); section.hidden = false; text("p", error.message, "error"); }
  }
  chrome.storage.onChanged.addListener((_changes, area) => { if (area === "local") refresh(); });
  refresh();
};

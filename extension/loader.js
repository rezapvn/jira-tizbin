(async () => {
  const url = new URL(location.href);
  if (url.pathname !== "/secure/RapidBoard.jspa" || url.searchParams.get("rapidView") !== "471") return;
  if (document.getElementById("tizbin-updater")) return;
  const host = document.createElement("div");
  host.id = "tizbin-updater";
  host.style.cssText = "position:fixed;right:16px;bottom:84px;z-index:2147483647;max-width:calc(100vw - 32px)";
  const root = host.attachShadow({ mode: "closed" });
  document.documentElement.append(host);
  try {
    const started = await chrome.runtime.sendMessage({ type: "tizbin:start" });
    if (!started?.ok) throw new Error(started?.error || "Could not start Tizbin");
    self.createTizbinUpdater(root, { runningBuild: started.build, warning: started.warning || "" });
  } catch (error) {
    self.createTizbinUpdater(root, { warning: error.message });
  }
})();

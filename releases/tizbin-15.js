/* Tizbin 0.2.14, build 15 */
(() => {
if (document.documentElement.dataset.tizbinBuild) return;
const style = document.createElement("style");
style.id = "tizbin-application-style";
style.textContent = ".jira-flow-clean #gh #ghx-work #ghx-pool-column.jira-flow-compact :is(#ghx-column-headers, .ghx-columns, .ghx-zone-overlay-table) {\n  grid-template-columns: var(--jira-flow-tracks);\n  min-width: var(--jira-flow-min-grid-width);\n}\n\n.jira-flow-clean #gh #ghx-work #ghx-pool-column.jira-flow-compact :is(#ghx-column-headers, .ghx-columns, .ghx-zone-overlay-table) > :is(.ghx-column, .ghx-zone-overlay-column) {\n  min-width: 0;\n}\n\n.jira-flow-clean #ghx-pool-column.jira-flow-compact .ghx-swimlane {\n  min-width: var(--jira-flow-min-grid-width);\n}\n\n.jira-flow-clean #gh #ghx-work #ghx-pool-column.jira-flow-compact .ghx-column.jira-flow-prompt-column {\n  padding-right: var(--jira-flow-prompt-gutter);\n}\n\n.jira-flow-clean .ghx-swimlane .ghx-column > .ghx-show-old {\n  display: none !important;\n}\n\n.jira-flow-clean #ghx-pool-column.jira-flow-compact #ghx-column-headers .ghx-column-header-left {\n  min-width: 0;\n}\n\n.jira-flow-clean #ghx-pool-column.jira-flow-compact #ghx-column-headers .ghx-column-title {\n  flex: 1 1 0;\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n}\n\n.jira-flow-clean #ghx-pool-column.jira-flow-compact #ghx-column-headers .ghx-column-title[style*=\"--jira-flow-title-size:\"] {\n  font-size: var(--jira-flow-title-size);\n}\n\n.jira-flow-clean .ghx-swimlane + .ghx-swimlane > .ghx-swimlane-header {\n  border-block-start: 1px solid #b6c4d5;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header {\n  background-color: #e9f2ff !important;\n  z-index: 10;\n  top: 42px !important;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane > .ghx-columns {\n  position: relative;\n  z-index: 0;\n  isolation: isolate;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header:has(.jira-flow-countdown-urgent) {\n  background-color: #ffeceb !important;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header:has(.jira-flow-countdown-frozen) {\n  background-color: #d3f1df !important;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header[data-issue-key] {\n  /* Clip the header without creating a nearer scroll container for its sticky contents. */\n  overflow: clip;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header[data-issue-key] > .ghx-heading {\n  position: sticky;\n  left: 20px;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);\n  gap: 8px;\n  inline-size: min(100%, calc(var(--jira-flow-viewport-width, 100vw) - 40px));\n  max-inline-size: min(100%, calc(var(--jira-flow-viewport-width, 100vw) - 40px));\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header[data-issue-key] > .ghx-heading:has(> .jira-flow-story-meta) {\n  inline-size: min(100%, calc(var(--jira-flow-viewport-width, 100vw) - 40px));\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header[data-issue-key] > .ghx-heading > .ghx-summary {\n  grid-column: 2;\n  grid-row: 1;\n  justify-self: stretch;\n  text-align: center !important;\n  min-width: 0;\n  margin: 0;\n}\n\n.jira-flow-clean #ghx-pool-column .ghx-swimlane-header[data-issue-key] > .ghx-heading > .ghx-summary > .ghx-inner {\n  display: block;\n  width: 100%;\n  text-align: center;\n}\n\n.jira-flow-clean .ghx-heading > .ghx-heading-expander {\n  grid-column: 1;\n  grid-row: 1;\n  justify-self: start;\n}\n\n.jira-flow-clean .ghx-heading > .jira-flow-successor {\n  grid-column: 1;\n  grid-row: 1;\n  min-width: 0;\n  margin-left: 28px;\n}\n\n.jira-flow-clean .ghx-heading > .jira-flow-story-meta {\n  grid-column: 3;\n  grid-row: 1;\n  justify-self: end;\n}\n\n.jira-flow-clean .jira-flow-native-flag {\n  display: none !important;\n}\n\n.jira-flow-story-meta {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  padding-left: 8px;\n  direction: ltr;\n  white-space: nowrap;\n}\n\n.jira-flow-countdown {\n  padding: 3px 6px;\n  border-radius: 4px;\n  font: 600 11px/1.35 system-ui, sans-serif;\n  background: #e9f2ff;\n  color: #0c66e4;\n}\n\n.jira-flow-countdown-urgent {\n  background: #ffeceb;\n  color: #ae2e24;\n}\n\n.jira-flow-countdown-frozen {\n  background: #d3f1df;\n  color: #216e4e;\n}\n\n.jira-flow-countdown-shake {\n  animation: jira-flow-shake 10s infinite;\n}\n\n.jira-flow-freeze-prompt {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 3px 5px 3px 7px;\n  border: 1px solid #b6c2cf;\n  border-radius: 6px;\n  background: #fff;\n  color: #172b4d;\n  font: 600 11px/1.35 system-ui, sans-serif;\n}\n\n.jira-flow-freeze-prompt button {\n  padding: 3px 5px;\n  border: 0;\n  border-radius: 4px;\n  background: #f1f2f4;\n  color: #172b4d;\n  font: inherit;\n  cursor: pointer;\n}\n\n.jira-flow-freeze-prompt button:first-of-type {\n  background: #216e4e;\n  color: #fff;\n}\n\n.jira-flow-freeze-prompt [role=\"status\"]:empty {\n  display: none;\n}\n\n.jira-flow-freeze-status {\n  color: #44546f;\n  font: 600 11px/1.35 system-ui, sans-serif;\n}\n\n.jira-flow-freeze-prompt button:focus-visible {\n  box-shadow: inset 0 0 0 2px #172b4d;\n}\n\n.jira-flow-clean .ghx-swimlane .ghx-columns > .ghx-column,\n.jira-flow-clean .ghx-swimlane .ghx-column > .ghx-parent-group.ghx-away.js-fake-parent {\n  background-color: transparent;\n}\n\n.jira-flow-clean .ghx-swimlane .ghx-column .ghx-issue[data-issue-key] {\n  border-color: #dfe4ec;\n  border-radius: 10px;\n  box-shadow: 0 1px 3px rgb(23 43 77 / 8%);\n}\n\n.jira-flow-clean .ghx-issue[data-issue-key].jira-flow-team-highlight {\n  background-color: #a9edf4 !important;\n}\n\n.jira-flow-clean .ghx-issue .ghx-key-link {\n  color: #526179;\n}\n\n.jira-flow-clean .ghx-issue .ghx-summary {\n  margin-top: 3px;\n  font-weight: 600;\n}\n\n.jira-flow-clean .ghx-issue > .ghx-card-footer {\n  align-items: center;\n  margin-top: 6px;\n}\n\n.jira-flow-clean .ghx-issue .ghx-extra-fields:not(:has(.ghx-extra-field:not(.jira-flow-empty-field))) {\n  display: none !important;\n}\n\n.jira-flow-clean .ghx-issue:has(.jira-flow-ages):not(:has(.ghx-extra-fields .ghx-extra-field:not(.jira-flow-empty-field))) > .ghx-card-footer {\n  margin-top: 0 !important;\n}\n\n.jira-flow-clean .ghx-issue > .ghx-card-footer > .ghx-avatar {\n  position: absolute;\n  top: -12px;\n  right: 8px;\n  z-index: 2;\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n}\n\n.jira-flow-clean .ghx-issue > .ghx-card-footer .ghx-avatar-img {\n  display: block;\n  width: 36px;\n  height: 36px;\n  max-width: none;\n  border-radius: 50%;\n  object-fit: cover;\n  box-shadow: 0 0 0 3px #fff;\n}\n\n.jira-flow-clean .ghx-issue[data-issue-key]:has(> .ghx-card-footer > .ghx-avatar) {\n  overflow: visible;\n  content-visibility: visible;\n  margin-top: 18px;\n}\n\n.jira-flow-clean .ghx-issue:has(> .ghx-card-footer > .ghx-avatar) .ghx-key {\n  padding-right: 34px;\n}\n\n.jira-flow-clean .ghx-issue > .ghx-card-footer:not(:has(> :not(.ghx-avatar, .ghx-type, .ghx-flags))):not(:has(.ghx-flag)) {\n  min-height: 0 !important;\n  height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n}\n\n.jira-flow-clean .ghx-issue > .ghx-card-footer > .ghx-flags:not(:has(.ghx-flag)) {\n  display: none !important;\n}\n\n.jira-flow-clean .ghx-issue[data-issue-key]:has(> .jira-flow-comment-prompt) {\n  overflow: visible;\n  /* Jira's content-visibility: auto clips the button at the card edge. */\n  content-visibility: visible;\n}\n\n.ghx-issue > .jira-flow-comment-prompt {\n  position: absolute;\n  left: calc(100% + 4px);\n  top: 8px;\n  z-index: 1;\n  display: inline-grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  cursor: pointer;\n  font-size: 36px;\n  line-height: 1;\n  animation: jira-flow-shake 10s infinite;\n}\n\n.jira-flow-comment-prompt::before {\n  content: \"💣\";\n}\n\n.jira-flow-comment-prompt:is(:hover, :focus-visible, [aria-expanded=\"true\"]) {\n  animation: none;\n  background: #e9f2ff;\n}\n\n.jira-flow-comment-prompt:is(:hover, :focus-visible, [aria-expanded=\"true\"])::before {\n  content: \"💬\";\n}\n\n.jira-flow-comment-prompt[aria-expanded=\"false\"]:is(:hover, :focus-visible)::after {\n  content: attr(data-question);\n  position: absolute;\n  top: calc(100% + 6px);\n  left: 0;\n  width: max-content;\n  max-width: 220px;\n  padding: 6px 8px;\n  border-radius: 6px;\n  background: #172b4d;\n  color: #fff;\n  font: 500 12px/1.35 system-ui, sans-serif;\n  text-align: left;\n  white-space: normal;\n  pointer-events: none;\n}\n\n.ghx-issue:has(> .jira-flow-comment-prompt[aria-expanded=\"false\"]:is(:hover, :focus-visible)) {\n  z-index: 3;\n}\n\n@keyframes jira-flow-shake {\n  0%, 5%, 100% { transform: none; }\n  1%, 3% { transform: rotate(-12deg); }\n  2%, 4% { transform: rotate(12deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .jira-flow-comment-prompt,\n  .jira-flow-countdown-shake { animation: none; }\n}\n\n.jira-flow-comment-form:popover-open {\n  position: fixed;\n  inset: auto;\n  display: grid;\n  gap: 6px;\n  box-sizing: border-box;\n  width: min(250px, calc(100vw - 16px));\n  overflow: auto;\n  margin: 0;\n  padding: 10px;\n  border: 1px solid #dfe4ec;\n  border-radius: 6px;\n  background: #fff;\n  color: #172b4d;\n  box-shadow: 0 6px 18px rgb(23 43 77 / 18%);\n  font: 12px/1.35 system-ui, sans-serif;\n}\n\n.jira-flow-comment-form textarea {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  resize: vertical;\n  font: inherit;\n}\n\n.jira-flow-comment-controls {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: end;\n  gap: 6px;\n}\n\n.jira-flow-comment-controls button {\n  padding: 4px 6px;\n  border: 0;\n  border-radius: 4px;\n  background: #0c66e4;\n  color: #fff;\n  cursor: pointer;\n  font: inherit;\n}\n\n.jira-flow-comment-controls label {\n  display: grid;\n  gap: 2px;\n}\n\n.jira-flow-comment-controls input {\n  box-sizing: border-box;\n  width: 64px;\n  appearance: auto;\n  font: inherit;\n}\n\n.jira-flow-comment-controls input::-webkit-inner-spin-button {\n  opacity: 1;\n}\n\n.jira-flow-comment-form [role=\"status\"]:empty {\n  display: none;\n}\n\n.ghx-issue .jira-flow-ages {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding: 4px 0;\n}\n\n.jira-flow-ages > span {\n  padding: 2px 6px;\n  border-radius: 4px;\n  background: #ffeceb;\n  color: #ae2e24;\n  font: 600 11px/1.4 system-ui, sans-serif;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.jira-flow-clean #page > #header,\n.jira-flow-clean #content > #sidebar,\n.jira-flow-clean #gh > #ghx-header,\n.jira-flow-clean #ghx-controls-work {\n  display: none !important;\n}\n\n.jira-flow-clean #page > #announcement-banner:not(:has(> :not(script, style))) {\n  display: none !important;\n}\n\n.jira-flow-clean #ghx-column-headers > .ghx-column[data-id=\"5860\"],\n.jira-flow-clean .ghx-swimlane .ghx-column[data-column-id=\"5860\"] .ghx-issue[data-issue-key] {\n  opacity: 0.3;\n}\n\n.jira-flow-clean #ghx-column-headers .ghx-qty,\n.jira-flow-clean #ghx-column-headers .jxls-export-dropdown-trigger,\n.jira-flow-clean .ghx-issue > .ghx-card-footer > .ghx-type,\n.jira-flow-clean .ghx-issue > .ghx-card-footer .ghx-priority,\n.jira-flow-clean .ghx-issue .jira-flow-empty-field,\n.jira-flow-clean .ghx-swimlane-header[data-issue-key] .ghx-info > .ghx-description {\n  display: none !important;\n}\n\n#jira-flow-controls {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 900;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  max-width: calc(100vw - 32px);\n}\n\n\n.jira-flow-clean:has(#jira-flow-controls > #jira-flow-release) #ghx-release {\n  position: absolute;\n  visibility: hidden;\n}\n\n#jira-flow-controls > button {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 9px;\n  border: 1px solid #b6c2cf;\n  border-radius: 999px;\n  background: #fff;\n  color: #172b4d;\n  box-shadow: 0 2px 6px rgb(9 30 66 / 16%);\n  font: 600 12px/1.4 system-ui, sans-serif;\n  cursor: pointer;\n}\n\n#jira-flow-switch::after {\n  content: \"\";\n  width: 26px;\n  height: 14px;\n  border-radius: 999px;\n  background: radial-gradient(circle at 7px 7px, #fff 4px, transparent 4.5px) #626f86;\n}\n\n#jira-flow-switch[aria-checked=\"true\"]::after {\n  background: radial-gradient(circle at 19px 7px, #fff 4px, transparent 4.5px) #0c66e4;\n}\n\n#jira-flow-controls > button:focus-visible {\n  box-shadow: 0 0 0 2px #0c66e4, 0 2px 6px rgb(9 30 66 / 16%);\n}\n\n#jira-flow-release:disabled,\n#jira-flow-create:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n#jira-flow-team-row {\n  display: flex;\n  min-width: 0;\n  gap: 6px;\n  overflow-x: auto;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n#jira-flow-team-row:empty {\n  display: none;\n}\n\n#jira-flow-team-row li {\n  flex: 0 0 auto;\n  margin: 0;\n}\n\n#jira-flow-team-row li > button {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 2px 8px 2px 3px;\n  border: 1px solid #b6c2cf;\n  border-radius: 999px;\n  background: #fff;\n  color: #172b4d;\n  font: 600 12px/1.4 system-ui, sans-serif;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n#jira-flow-team-row li > button:is(:hover, :focus-visible, [aria-pressed=\"true\"]) {\n  box-shadow: inset 0 0 0 1px #0c66e4;\n}\n\n#jira-flow-team-row .jira-flow-team-idle > button {\n  color: #991b1b;\n  background: #ffe1de;\n  border-color: #dc2626;\n  animation: jira-flow-team-alert 10s infinite;\n}\n\n#jira-flow-team-row .jira-flow-team-warning {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2px 3px;\n  border-radius: 999px;\n  background: #b91c1c;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 700;\n}\n\n@keyframes jira-flow-team-alert {\n  0%, 8%, 100% { filter: brightness(1); }\n  4% { filter: brightness(1.2); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #jira-flow-team-row .jira-flow-team-idle > button { animation: none; }\n}\n\n.jira-flow-team-avatar {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  overflow: hidden;\n  border-radius: 50%;\n  background: #f1f2f4;\n  color: #44546f;\n  font-weight: 600;\n}\n\n.jira-flow-team-avatar > img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.jira-flow-clean .ghx-swimlane-header[data-issue-key] > .ghx-heading > :is(.ghx-swimlane-avatar, .ghx-parent-key, .ghx-info) {\n  display: none !important;\n}\n\n.jira-flow-successor {\n  display: inline-flex;\n  align-items: center;\n  flex: 0 0 auto;\n  gap: 6px;\n  margin-left: 12px;\n  font: 500 12px/1.4 system-ui, sans-serif;\n  white-space: nowrap;\n}\n\n.jira-flow-successor img {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n\n#tizbin-dark-toggle[aria-checked=\"true\"] {\n  box-shadow: inset 0 0 0 2px #b8b8bc;\n}\n\n.tizbin-dark {\n  color-scheme: dark;\n}\n\n.tizbin-dark :is(body, #page, #content, #main, #gh, #ghx-content-main, #ghx-pool-column, #ghx-pool, #ghx-column-headers) {\n  background-color: #1e1e1e !important;\n  color: #f2f2f2;\n}\n\n.tizbin-dark #ghx-pool-column .ghx-swimlane-header {\n  background-color: #2d2d30 !important;\n  color: #f2f2f2;\n}\n\n.tizbin-dark #ghx-column-headers > .ghx-column {\n  background-color: #1e1e1e !important;\n  border-color: #3e3e42 !important;\n}\n\n.tizbin-dark #ghx-column-headers :is(.ghx-column-header-content, .ghx-column-header-left, .ghx-column-title, .ghx-limits, .ghx-controls) {\n  background-color: transparent !important;\n  border-color: #3e3e42 !important;\n}\n\n.tizbin-dark #ghx-pool-column .ghx-swimlane-header:has(.jira-flow-countdown-urgent) {\n  background-color: #4c2028 !important;\n}\n\n.tizbin-dark #ghx-pool-column .ghx-swimlane-header:has(.jira-flow-countdown-frozen) {\n  background-color: #163d32 !important;\n}\n\n.tizbin-dark #ghx-pool-column .ghx-issue[data-issue-key],\n.tizbin-dark #jira-flow-controls > button,\n.tizbin-dark #jira-flow-team-row li > button,\n.tizbin-dark .jira-flow-freeze-prompt,\n.tizbin-dark .jira-flow-comment-form:popover-open {\n  background-color: #242424 !important;\n  border-color: #3e3e42;\n  color: #f2f2f2;\n}\n\n.tizbin-dark #ghx-pool-column .ghx-issue[data-issue-key].jira-flow-team-highlight {\n  background-color: #164e63 !important;\n}\n\n.tizbin-dark :is(.ghx-summary, .ghx-summary .ghx-inner, .jira-flow-successor) {\n  color: #f2f2f2 !important;\n}\n\n.tizbin-dark :is(.ghx-column-title, .ghx-key-link, .jira-flow-freeze-status) {\n  color: #b8b8bc !important;\n}\n\n.tizbin-dark .ghx-swimlane + .ghx-swimlane > .ghx-swimlane-header {\n  border-color: #3e3e42;\n}\n\n.tizbin-dark :is(.jira-flow-ages > span, .jira-flow-countdown-urgent),\n.tizbin-dark #jira-flow-team-row .jira-flow-team-idle > button {\n  background: #4c2028;\n  color: #fca5a5;\n}\n\n.tizbin-dark .jira-flow-countdown:not(.jira-flow-countdown-urgent, .jira-flow-countdown-frozen) {\n  background: #2d2d30;\n  color: #f2f2f2;\n}\n\n.tizbin-dark .jira-flow-countdown-frozen {\n  background: #163d32;\n  color: #86efac;\n}\n\n.tizbin-dark .ghx-issue > .ghx-card-footer .ghx-avatar-img {\n  box-shadow: 0 0 0 3px #242424;\n}\n\n.tizbin-dark .jira-flow-comment-form :is(textarea, input),\n.tizbin-dark .jira-flow-freeze-prompt button:last-of-type {\n  background: #1e1e1e;\n  border-color: #3e3e42;\n  color: #f2f2f2;\n}\n.jira-flow-clean #ghx-column-header-group {\n  background-color: #fff !important;\n  height: 42px !important;\n  min-height: 42px !important;\n}\n\n.tizbin-dark #ghx-column-header-group {\n  background-color: #1e1e1e !important;\n}\n\n.jira-flow-clean #gh #ghx-column-headers {\n  height: 42px !important;\n  min-height: 42px !important;\n}\n\n.jira-flow-clean #gh #ghx-column-headers > .ghx-column {\n  box-sizing: border-box;\n  height: 42px !important;\n  min-height: 42px !important;\n  padding: 0 6px !important;\n  display: flex !important;\n  align-items: center;\n  justify-content: center;\n  border-bottom: 0 !important;\n}\n\n\n.jira-flow-clean #ghx-column-headers :is(.ghx-column-header-content, .ghx-column-header-left) {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  margin: 0;\n  padding: 0;\n  float: none;\n}\n\n.jira-flow-clean #ghx-column-headers .ghx-column-title {\n  width: 100%;\n  height: auto;\n  margin: 0 !important;\n  padding: 0 !important;\n  text-align: center;\n  line-height: 1.2;\n  align-self: center;\n}\n\n\n/* Jira renders transition targets separately from the issue-card surfaces. */\n.tizbin-dark .ghx-zone-cell,\n.tizbin-dark #ghx-pool-column :is(.ghx-sortable-placeholder, .ghx-issue.ui-sortable-placeholder) {\n  background: #2d2d30 !important;\n  border-color: #68686e !important;\n  box-shadow: none !important;\n}\n\n.tizbin-dark .ghx-zone-cell h2 {\n  color: #b8b8bc !important;\n}\n\n.tizbin-dark .ghx-zone-row.ghx-target-hover .ghx-zone-cell {\n  background: #3a3a3d !important;\n  border-color: #b8b8bc !important;\n}\n\n.tizbin-dark .ghx-zone-row.ghx-target-hover .ghx-zone-cell h2 {\n  color: #f2f2f2 !important;\n}\n\n\n/* AUI flags are Jira's transient status-change and notification toasts. */\n.tizbin-dark .aui-flag .aui-message {\n  --aui-message-icolor: #b8b8bc;\n  --aui-focus: #b8b8bc;\n  background: #242424 !important;\n  color: #f2f2f2 !important;\n  border: 1px solid #3e3e42 !important;\n  box-shadow: 0 8px 24px #0006 !important;\n}\n\n.tizbin-dark .aui-flag :is(.aui-message-success, .aui-message-confirmation) {\n  --aui-message-icolor: #86efac;\n}\n\n.tizbin-dark .aui-flag .aui-message-warning {\n  --aui-message-icolor: #fcd34d;\n}\n\n.tizbin-dark .aui-flag .aui-message-error {\n  --aui-message-icolor: #fca5a5;\n}\n\n.tizbin-dark .aui-flag .aui-message-change {\n  --aui-message-icolor: #b8b8bc;\n}\n\n.tizbin-dark .aui-flag .aui-message a,\n.tizbin-dark .aui-flag .aui-close-button {\n  color: #b8b8bc !important;\n}\n\n.tizbin-dark .aui-flag .aui-message a:hover,\n.tizbin-dark .aui-flag .aui-close-button:hover {\n  color: #f2f2f2 !important;\n}\n\n.tizbin-dark .aui-flag .aui-message :is(a, button):focus-visible {\n  outline: 2px solid #b8b8bc;\n  outline-offset: 2px;\n}\n\n\n.tizbin-dark #jira-flow-team-row .jira-flow-team-idle > button {\n  background: #572029 !important;\n  border-color: #ef6464;\n  color: #fecaca;\n}\n\n\n#tizbin-schedule {\n  position: fixed;\n  left: 16px;\n  bottom: 16px;\n  z-index: 900;\n  width: max-content;\n  max-width: calc(100vw - 32px);\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid #b6c2cf;\n  border-radius: 12px;\n  background: #fff;\n  color: #172b4d;\n  box-shadow: 0 4px 16px #091e4226;\n  font: 12px/1.4 system-ui, sans-serif;\n  direction: ltr;\n}\n\n#tizbin-schedule.tizbin-schedule-editing { width: 440px; }\n#tizbin-schedule [hidden] { display: none !important; }\n#tizbin-schedule .tizbin-schedule-view { display: flex; align-items: center; gap: 10px; min-width: 0; }\n#tizbin-schedule .tizbin-schedule-view > span { font-weight: 600; white-space: nowrap; overflow-x: auto; min-width: 0; }\n#tizbin-schedule .tizbin-schedule-view > button { flex: 0 0 auto; white-space: nowrap; }\n\n#tizbin-schedule .tizbin-schedule-row {\n  display: grid;\n  grid-template-columns: 38px minmax(0, 1fr) minmax(0, 1fr);\n  gap: 8px;\n  align-items: center;\n  margin-bottom: 6px;\n}\n\n#tizbin-schedule label {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  margin: 0;\n  min-width: 0;\n  font: inherit;\n}\n\n#tizbin-schedule :is(select, button) {\n  border: 1px solid #b6c2cf;\n  border-radius: 6px;\n  background: #f7f8f9;\n  color: #172b4d;\n  padding: 3px 5px;\n  font: inherit;\n}\n\n#tizbin-schedule select { min-width: 0; width: 100%; }\n#tizbin-schedule button { cursor: pointer; }\n#tizbin-schedule :disabled { opacity: .6; cursor: default; }\n#tizbin-schedule :is(select, button):focus-visible { outline: 2px solid #0c66e4; outline-offset: 2px; }\n#tizbin-schedule .tizbin-schedule-footer { display: flex; justify-content: flex-end; align-items: center; gap: 6px; }\n#tizbin-schedule [role=\"status\"] { display: block; margin-top: 6px; font-size: 11px; }\n#tizbin-schedule .tizbin-schedule-error { color: #ae2e24; }\nbody:has(#tizbin-schedule) #jira-flow-controls { max-width: calc(100vw - var(--tizbin-schedule-width, 440px) - 48px); }\n\n.tizbin-dark #tizbin-schedule { background: #242424; color: #f2f2f2; border-color: #3e3e42; }\n.tizbin-dark #tizbin-schedule :is(select, button) { background: #2d2d30; color: #f2f2f2; border-color: #68686e; }\n.tizbin-dark #tizbin-schedule .tizbin-schedule-error { color: #fca5a5; }\n\n@media (max-width: 1100px) {\n  body:has(#tizbin-schedule) #jira-flow-controls { bottom: calc(var(--tizbin-schedule-height, 128px) + 32px); max-width: calc(100vw - 32px); }\n}\n\n\n.tizbin-dark .ghx-issue > .jira-flow-comment-prompt:is(:hover, :focus-visible, [aria-expanded=\"true\"]) {\n  background: #3a3a3d;\n}\n\n.tizbin-dark .ghx-issue > .jira-flow-comment-prompt:focus-visible {\n  outline: 2px solid #b8b8bc;\n  outline-offset: 2px;\n}\n\n\n#jira-flow-controls > #tizbin-dark-toggle {\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  justify-content: center;\n}\n\n\n/* Swimlane DOM updates are anchored explicitly to the visible parent issue. */\n.jira-flow-clean #ghx-pool { overflow-anchor: none; }\n";
document.documentElement.append(style);
(() => {
  const day = 24 * 60 * 60 * 1000;
  const refreshAfter = 5 * 60 * 1000;
  const maxConcurrent = 4;
  const cleanClass = "jira-flow-clean";
  const compactClass = "jira-flow-compact";
  const settingKey = "jira-flow:board-471:enabled";
  const labelsClass = "jira-flow-ages";
  const cardSelector = ".ghx-issue[data-issue-key]";
  const titleSelector = ":scope > .ghx-issue-content > .ghx-issue-fields > .ghx-summary";
  const promptClass = "jira-flow-comment-prompt";
  const promptColumnClass = "jira-flow-prompt-column";
  const promptGutter = 44;
  const storyMetaClass = "jira-flow-story-meta";
  const highlightedClass = "jira-flow-team-highlight";
  const boardSnapshot = "/rest/greenhopper/1.0/xboard/work/allData.json?rapidViewId=471";
  const targetEndField = "customfield_13102";
  const tehranDate = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Tehran", year: "numeric", month: "numeric", day: "numeric"
  });
  const snoozePrefix = "jira-flow:board-471:comment-snooze:";
  const excludedTeammates = new Set(["mohammad.zamani", "amir hossein abdollahi"]);
  const freezeRetryPrefix = "jira-flow:board-471:freeze-comment-posted:";
  const freezePromptSelector = ".jira-flow-freeze-prompt";
  const freezeResponses = new Map();
  const postedFreezeComments = new Set();
  const stages = new Map([["code review", "Code Review"], ["qa", "QA"], ["pend", "Pend"]]);
  const requests = new Map();
  const fittedTitles = new WeakMap();
  const originalLaneOrder = new Map();
  const posting = new Set();
  const snoozes = new Map();
  let activeRequests = 0;
  let enabled = savedSetting();
  let boardControls;
  let toggle;
  let release;
  let createTask;
  let darkToggle;
  const darkSettingKey = "tizbin:dark-mode";
  let darkMode = false;
  try { darkMode = localStorage.getItem(darkSettingKey) === "true"; } catch {}
  let schedulePanel;
  let teamRow;
  let teamRequest;
  let teamRefreshAt = 0;
  let selectedAssignee;
  let highlightedIssues = new Set();

  function savedSetting() {
    try {
      return localStorage.getItem(settingKey) !== "false";
    } catch {
      return true;
    }
  }

  function toggleControl() {
    const button = document.createElement("button");
    button.id = "jira-flow-switch";
    button.type = "button";
    button.setAttribute("role", "switch");
    button.textContent = "Tizbin ⚡️";
    button.addEventListener("click", () => {
      enabled = !enabled;
      try {
        localStorage.setItem(settingKey, String(enabled));
      } catch {
        // The switch remains usable when site storage is blocked.
      }
      refresh();
    });
    return button;
  }

  function canRelease(button) {
    return button && !button.disabled && button.getAttribute("aria-disabled") !== "true";
  }

  async function loadTeam(signal) {
    const response = await fetch(boardSnapshot, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.any([signal, AbortSignal.timeout(10_000)])
    });
    if (!response.ok) throw new Error("Jira board data is unavailable");
    const snapshot = await response.json();
    const columns = snapshot.columnsData?.columns;
    const issues = snapshot.issuesData?.issues;
    if (!Array.isArray(columns) || !issues || typeof issues !== "object") {
      throw new Error("Jira returned an incomplete board snapshot");
    }
    const column = columns.find(item => statusName(item.name) === "in progress");
    if (!Array.isArray(column?.statusIds)) throw new Error("In Progress is unavailable");
    const inProgress = new Set(column.statusIds.map(String));
    const boardStatuses = new Set(columns.flatMap(item => (item.statusIds ?? []).map(String)));
    const parents = new Set((snapshot.swimlanesData?.parentSwimlanesData?.parentIssueIds ?? []).map(String));
    const members = new Map();
    // The work snapshot includes cards in collapsed swimlanes and applies Jira's board rules.
    for (const issue of Object.values(issues)) {
      const { id, key, assignee, assigneeName, avatarUrl, hidden, statusId } = issue;
      const status = String(statusId);
      if (!key || !assignee || hidden || parents.has(String(id)) || !boardStatuses.has(status)) continue;
      if (excludedTeammates.has(statusName(assignee)) || excludedTeammates.has(statusName(assigneeName))) continue;
      if (!members.has(assignee)) {
        members.set(assignee, { assignee, name: assigneeName || assignee, avatar: avatarUrl, issueKeys: new Set() });
      }
      if (inProgress.has(status)) members.get(assignee).issueKeys.add(key);
    }

    return Array.from(members.values()).sort((a, b) => a.issueKeys.size - b.issueKeys.size || a.name.localeCompare(b.name));
  }

  function updateTeamHighlights(cards = document.querySelectorAll(`.ghx-swimlane .ghx-column ${cardSelector}`)) {
    for (const card of cards) {
      const column = card.closest(".ghx-column");
      const title = document.getElementById(column?.getAttribute("aria-labelledby"));
      card.classList.toggle(highlightedClass,
        highlightedIssues.has(card.dataset.issueKey) && statusName(title?.textContent) === "in progress");
    }
  }

  function selectTeamMember(member) {
    selectedAssignee = member?.assignee;
    highlightedIssues = member?.issueKeys ?? new Set();
    updateTeamHighlights();
  }

  function showTeamMembers(list, members) {
    for (const member of members) {
      const row = document.createElement("li");
      if (!member.issueKeys.size) row.className = "jira-flow-team-idle";
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.assignee = member.assignee;
      button.setAttribute("aria-pressed", String(member.assignee === selectedAssignee));
      button.addEventListener("click", () => {
        selectTeamMember(member);
        for (const item of list.querySelectorAll("button[data-assignee]")) {
          item.setAttribute("aria-pressed", String(item.dataset.assignee === selectedAssignee));
        }
      });
      const avatar = document.createElement("span");
      avatar.className = "jira-flow-team-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = Array.from(member.name)[0].toLocaleUpperCase();
      if (member.avatar) {
        const url = URL.canParse(member.avatar, location.origin)
          ? new URL(member.avatar, location.origin) : null;
        if (url?.origin === location.origin) {
          const image = document.createElement("img");
          image.src = url.href;
          image.alt = "";
          image.loading = "lazy";
          image.addEventListener("error", () => image.remove(), { once: true });
          avatar.append(image);
        }
      }
      const name = document.createElement("span");
      name.textContent = member.name;
      const count = document.createElement("strong");
      count.textContent = String(member.issueKeys.size);
      count.setAttribute("aria-label", `${member.issueKeys.size} In Progress`);
      button.append(avatar, name);
      if (!member.issueKeys.size) {
        button.title = "No active tasks — 0 In Progress tasks assigned on this board";
        const warning = document.createElement("span");
        warning.className = "jira-flow-team-warning";
        warning.setAttribute("role", "img");
        warning.setAttribute("aria-label", "No active tasks");
        const icon = document.createElement("span");
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "⚠️";
        warning.append(icon);
        button.append(warning);
      }
      button.append(count);
      row.append(button);
      list.append(row);
    }
  }

  function showTeamControl(active) {
    if (!active) {
      teamRequest?.abort();
      teamRow?.remove();
      teamRow = teamRequest = undefined;
      teamRefreshAt = 0;
      if (selectedAssignee !== undefined) selectTeamMember();
      return;
    }
    if (!teamRow?.isConnected) {
      teamRequest?.abort();
      teamRequest = undefined;
      teamRefreshAt = 0;
      teamRow = document.createElement("ul");
      teamRow.id = "jira-flow-team-row";
      teamRow.setAttribute("aria-label", "In Progress by assignee");
      boardControls.prepend(teamRow);
    }
    if (!teamRequest && Date.now() >= teamRefreshAt) void refreshTeam(teamRow);
  }

  async function refreshTeam(row) {
    const controller = new AbortController();
    teamRequest = controller;
    row.setAttribute("aria-busy", "true");
    try {
      const members = await loadTeam(controller.signal);
      if (controller.signal.aborted) return;
      if (selectedAssignee !== undefined) {
        selectTeamMember(members.find(member => member.assignee === selectedAssignee));
      }
      const signature = JSON.stringify(members.map(member => [
        member.assignee, member.name, member.avatar, [...member.issueKeys].sort()
      ]));
      if (row.dataset.members !== signature) {
        const focusedAssignee = row.contains(document.activeElement) ? document.activeElement.dataset.assignee : null;
        row.replaceChildren();
        row.dataset.members = signature;
        showTeamMembers(row, members);
        if (focusedAssignee) {
          Array.from(row.querySelectorAll("button")).find(button => button.dataset.assignee === focusedAssignee)
            ?.focus({ preventScroll: true });
        }
      }
      row.removeAttribute("title");
    } catch {
      if (!controller.signal.aborted) row.title = "Couldn’t load board assignments. Retrying shortly.";
    } finally {
      if (teamRequest === controller) {
        teamRequest = undefined;
        teamRefreshAt = Date.now() + 30_000;
        row.removeAttribute("aria-busy");
      }
    }
  }

  function createSchedulePanel() {
    const propertyKey = "tizbin.schedule.v1";
    const propertyRoot = "/rest/agile/1.0/board/471/properties";
    const url = `${propertyRoot}/${propertyKey}`;
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const scheduleDate = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tehran", weekday: "long" });
    const defaults = { version: 1, front: { freeze: "tuesday", release: "sunday" }, core: { freeze: "saturday", release: "monday" } };
    const form = document.createElement("form");
    form.id = "tizbin-schedule";
    form.setAttribute("aria-label", "Shared weekly freeze and release schedule");
    const view = document.createElement("div"); view.className = "tizbin-schedule-view";
    const summary = document.createElement("span");
    const edit = document.createElement("button"); edit.type = "button"; edit.textContent = "Edit ✏️";
    view.append(summary, edit);
    const editor = document.createElement("div"); editor.className = "tizbin-schedule-editor"; editor.hidden = true;
    form.append(view, editor);
    const inputs = new Map();
    let loaded = false, exists = false, dirty = false, busy = false, destroyed = false;
    let editing = false, hasError = false;
    let base, nextRead = 0, controller;
    const normalized = value => {
      if (value?.version !== 1) throw new Error("Shared schedule format is not supported.");
      const result = { version: 1 };
      for (const team of ["front", "core"]) {
        result[team] = {};
        for (const event of ["freeze", "release"]) {
          const day = value[team]?.[event];
          if (!weekdays.some(label => label.toLowerCase() === day)) throw new Error("Shared schedule contains an invalid weekday.");
          result[team][event] = day;
        }
      }
      return result;
    };
    const fingerprint = value => JSON.stringify(normalized(value));
    const currentValues = () => normalized({ version: 1,
      front: { freeze: inputs.get("front.freeze").value, release: inputs.get("front.release").value },
      core: { freeze: inputs.get("core.freeze").value, release: inputs.get("core.release").value }
    });
    for (const team of ["front", "core"]) {
      const row = document.createElement("div");
      row.className = "tizbin-schedule-row";
      const name = document.createElement("strong");
      name.textContent = team === "front" ? "Front" : "Core";
      row.append(name);
      for (const event of ["freeze", "release"]) {
        const label = document.createElement("label");
        label.append(document.createTextNode(event === "freeze" ? "Freeze:" : "Release:"));
        const select = document.createElement("select");
        select.setAttribute("aria-label", `${name.textContent} ${event} weekday`);
        for (const day of weekdays) {
          const option = document.createElement("option");
          option.value = day.toLowerCase(); option.textContent = `${day}s`; select.append(option);
        }
        select.value = defaults[team][event];
        select.addEventListener("change", () => {
          dirty = !base || fingerprint(currentValues()) !== fingerprint(base);
          report(dirty ? "Unsaved changes" : exists ? "Shared schedule" : "Defaults — not saved");
          updateControls();
        });
        inputs.set(`${team}.${event}`, select);
        label.append(select); row.append(label);
      }
      editor.append(row);
    }
    const footer = document.createElement("div"); footer.className = "tizbin-schedule-footer";
    const status = document.createElement("span"); status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite");
    const save = document.createElement("button"); save.type = "submit"; save.textContent = "Save";
    const reload = document.createElement("button"); reload.type = "button"; reload.textContent = "Reload";
    const cancel = document.createElement("button"); cancel.type = "button"; cancel.textContent = "Cancel";
    footer.append(cancel, reload, save); editor.append(footer); form.append(status);
    document.body.append(form);
    const sizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      const rect = form.getBoundingClientRect();
      document.documentElement.style.setProperty("--tizbin-schedule-width", `${Math.ceil(rect.width)}px`);
      document.documentElement.style.setProperty("--tizbin-schedule-height", `${Math.ceil(rect.height)}px`);
    }) : null;
    sizeObserver?.observe(form);
    function report(message, error = false) {
      if (destroyed) return;
      if (status.textContent !== message) status.textContent = message;
      hasError = error;
      status.classList.toggle("tizbin-schedule-error", error);
      status.hidden = !editing && !error;
      view.title = `${message} · Freeze first, Release second. Counts include today, exclude the target, and skip Thursdays and Fridays.`;
    }
    function updateControls() {
      if (destroyed) return;
      for (const input of inputs.values()) input.disabled = busy || !loaded;
      save.disabled = busy || !loaded || (!dirty && exists);
      reload.disabled = busy;
      edit.disabled = busy;
      cancel.disabled = busy;
    }
    function setEditing(value) {
      editing = value;
      editor.hidden = !value; view.hidden = value;
      form.classList.toggle("tizbin-schedule-editing", value);
      status.hidden = !value && !hasError;
      if (value) inputs.get("front.freeze").focus?.(); else edit.focus?.();
    }
    function renderSummary(value) {
      const today = weekdays.indexOf(scheduleDate.format(Date.now()));
      const short = day => {
        const target = weekdays.findIndex(label => label.toLowerCase() === day);
        const distance = (target - today + 7) % 7;
        let remaining;
        if (distance === 0) remaining = "Today!";
        else if (distance === 1) remaining = "Tomorrow!";
        else {
          remaining = 0;
          for (let offset = 0; offset < distance; offset++) {
            const weekday = (today + offset) % 7;
            if (weekday !== 4 && weekday !== 5) remaining++;
          }
        }
        return `${weekdays[target].slice(0, 3)}(${typeof remaining === "number" ? `${remaining} Days` : remaining})`;
      };
      const text = `Front: ${short(value.front.freeze)}, ${short(value.front.release)} - Core: ${short(value.core.freeze)}, ${short(value.core.release)}`;
      if (summary.textContent !== text) summary.textContent = text;
    }
    function apply(record) {
      base = record.value; exists = record.exists; loaded = true; dirty = false;
      renderSummary(base);
      for (const [key, input] of inputs) {
        const [team, event] = key.split("."); input.value = base[team][event];
      }
    }
    function accessError(response, writing = false) {
      if (response.status === 401) return new Error("Sign in to Jira to use the shared schedule.");
      if (response.status === 403) return new Error(writing ? "Jira denied Save. Board modification permission is required." : "Jira denied access to the shared schedule.");
      return new Error(`Jira could not ${writing ? "save" : "load"} the schedule (HTTP ${response.status}).`);
    }
    async function read() {
      const options = { cache: "no-store", credentials: "same-origin", redirect: "error", headers: { Accept: "application/json" }, signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10_000)]) };
      const response = await fetch(url, options);
      if (response.status === 404) {
        // A missing board and a missing property both return 404. Verify board access first.
        const keys = await fetch(propertyRoot, options);
        if (!keys.ok) throw accessError(keys);
        const body = await keys.json();
        if (!Array.isArray(body.keys) || body.keys.some(item => item.key === propertyKey)) throw new Error("Shared schedule is unavailable. Try Reload.");
        return { exists: false, value: normalized(defaults) };
      }
      if (!response.ok) throw accessError(response);
      return { exists: true, value: normalized((await response.json()).value) };
    }
    async function load() {
      if (busy || destroyed) return;
      busy = true; controller = new AbortController(); updateControls();
      if (!loaded) report("Loading shared schedule…");
      try {
        const record = await read();
        if (destroyed) return;
        apply(record); report(exists ? "Shared schedule" : "Defaults — not saved");
      } catch (error) {
        report(`${error.message} Try Reload.`, true);
      } finally {
        busy = false; nextRead = Date.now() + 30_000; updateControls();
      }
    }
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (busy || destroyed || !editing || !loaded || (!dirty && exists)) return;
      const draft = currentValues();
      busy = true; controller = new AbortController(); updateControls(); report("Saving…");
      try {
        const remote = await read();
        if (destroyed) return;
        if (remote.exists !== exists || fingerprint(remote.value) !== fingerprint(base)) throw new Error("A teammate changed the schedule. Reload shared values before saving.");
        const response = await fetch(url, {
          method: "PUT", credentials: "same-origin", redirect: "error",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(draft), signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10_000)])
        });
        if (!response.ok) throw accessError(response, true);
        if (destroyed) return;
        apply({ exists: true, value: draft }); report("Saved to Jira"); setEditing(false);
      } catch (error) {
        report(error.message, true);
      } finally {
        busy = false; nextRead = Date.now() + 30_000; updateControls();
      }
    });
    reload.addEventListener("click", () => { void load(); });
    edit.addEventListener("click", () => { if (!busy) setEditing(true); });
    cancel.addEventListener("click", () => {
      if (busy) return;
      for (const [key, input] of inputs) {
        const [team, event] = key.split("."); input.value = (base ?? defaults)[team][event];
      }
      dirty = false;
      if (loaded) report(exists ? "Shared schedule" : "Defaults — not saved");
      setEditing(false); updateControls();
    });
    renderSummary(defaults);
    updateControls();
    return {
      tick() {
        if (destroyed) return;
        renderSummary(base ?? defaults);
        if (!dirty && !busy && Date.now() >= nextRead) void load();
      },
      remove() {
        destroyed = true; controller?.abort(); sizeObserver?.disconnect(); form.remove();
        if (sizeObserver) {
          document.documentElement.style.removeProperty("--tizbin-schedule-width");
          document.documentElement.style.removeProperty("--tizbin-schedule-height");
        }
      }
    };
  }

  function showSchedulePanel(active) {
    if (!active) {
      schedulePanel?.remove(); schedulePanel = undefined;
      return;
    }
    schedulePanel ??= createSchedulePanel();
    schedulePanel.tick();
  }

  function showBoardControls(onBoard, active) {
    if (!onBoard) {
      showTeamControl(false);
      showSchedulePanel(false);
      boardControls?.remove();
      boardControls = toggle = release = createTask = darkToggle = undefined;
      document.documentElement.classList.remove("tizbin-dark");
      return;
    }

    if (!boardControls?.isConnected) {
      boardControls = document.createElement("div");
      boardControls.id = "jira-flow-controls";
      toggle = toggleControl();
      boardControls.append(toggle);
      document.body.append(boardControls);
    }
    toggle.setAttribute("aria-checked", String(enabled));

    const nativeRelease = active && document.getElementById("ghx-release");
    if (!nativeRelease) {
      release?.remove();
      release = undefined;
    } else {
      if (!release?.isConnected) {
        release = document.createElement("button");
        release.id = "jira-flow-release";
        release.type = "button";
        release.textContent = "🚀 Release";
        release.addEventListener("click", () => {
          const original = document.getElementById("ghx-release");
          if (enabled && isTargetBoard() && canRelease(original)) original.click();
        });
        toggle.before(release);
      }
      const disabled = !canRelease(nativeRelease);
      if (release.disabled !== disabled) release.disabled = disabled;
    }
    const nativeCreate = active && document.getElementById("create_link");
    if (!nativeCreate) {
      createTask?.remove();
      createTask = undefined;
    } else {
      if (!createTask?.isConnected) {
        createTask = document.createElement("button");
        createTask.id = "jira-flow-create";
        createTask.type = "button";
        createTask.textContent = "＋ Create task";
        createTask.addEventListener("click", () => {
          const original = document.getElementById("create_link");
          if (enabled && isTargetBoard() && canRelease(original)) original.click();
        });
      }
      const neighbor = release ?? toggle;
      if (createTask.nextElementSibling !== neighbor) neighbor.before(createTask);
      const disabled = !canRelease(nativeCreate);
      if (createTask.disabled !== disabled) createTask.disabled = disabled;
    }
    showTeamControl(active);
    showSchedulePanel(active);
    if (active) {
      if (!darkToggle?.isConnected) {
        darkToggle = document.createElement("button");
        darkToggle.id = "tizbin-dark-toggle";
        darkToggle.type = "button";
        darkToggle.textContent = "🌙";
        darkToggle.title = "Dark mode";
        darkToggle.setAttribute("aria-label", "Dark mode");
        darkToggle.setAttribute("role", "switch");
        darkToggle.addEventListener("click", () => {
          darkMode = !darkMode;
          try { localStorage.setItem(darkSettingKey, String(darkMode)); } catch {}
          refresh();
        });
      }
      if (boardControls.firstElementChild !== darkToggle) boardControls.prepend(darkToggle);
      darkToggle.setAttribute("aria-checked", String(darkMode));
    } else {
      darkToggle?.remove();
      darkToggle = undefined;
    }
    document.documentElement.classList.toggle("tizbin-dark", active && darkMode);
  }

  function statusName(value) {
    return value?.trim().toLowerCase();
  }

  function stageVisits({ fields, changelog }) {
    const created = Date.parse(fields?.created);
    const current = statusName(fields?.status?.name);
    const histories = changelog?.histories;
    if (!current || !Array.isArray(histories) || changelog.startAt > 0 ||
        changelog.total > histories.length) return null;

    const transitions = histories.flatMap(history =>
      (history.items ?? []).filter(item => item.field === "status").map(item => ({
        at: Date.parse(history.created),
        from: statusName(item.fromString),
        to: statusName(item.toString),
        id: Number(history.id) || 0
      }))
    );
    if (transitions.some(change => !Number.isFinite(change.at) || !change.to)) return null;
    transitions.sort((a, b) => a.at - b.at || a.id - b.id);

    let stage = transitions.length ? transitions[0].from : current;
    let entered = created;
    const completed = new Map();
    for (const change of transitions) {
      if (change.to === stage) continue;
      if (stages.has(stage) && Number.isFinite(entered) && change.at >= entered) {
        completed.set(stage, Math.max(completed.get(stage) ?? 0, change.at - entered));
      }
      stage = change.to;
      entered = change.at;
    }

    return { completed, openStage: stage === current ? stage : null, entered };
  }

  async function loadIssue(key, hasCard, signal) {
    const encodedKey = encodeURIComponent(key);
    const storyFields = `${targetEndField},issuetype,assignee`;
    const query = hasCard ? `fields=created,status,${storyFields}&expand=changelog` : `fields=${storyFields}`;
    const response = await fetch(`/rest/api/2/issue/${encodedKey}?${query}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.any([signal, AbortSignal.timeout(10_000)])
    });
    if (!response.ok) return null;
    const issue = await response.json();
    return {
      visits: hasCard ? stageVisits(issue) : null,
      targetEnd: issue.fields?.[targetEndField] ?? null,
      issueType: issue.fields?.issuetype?.name,
      assignee: issue.fields?.assignee ?? null
    };
  }

  function isTargetBoard(requirePool = true) {
    const { pathname, searchParams } = new URL(location.href);
    return pathname === "/secure/RapidBoard.jspa" && searchParams.get("rapidView") === "471" &&
      (!requirePool || Boolean(document.getElementById("ghx-pool-wrapper")));
  }

  function ageLabels(visits, now) {
    if (!visits) return [];
    const labels = [];
    for (const [stage, name] of stages) {
      const completed = visits.completed.get(stage) ?? 0;
      const open = visits.openStage === stage ? now - visits.entered : 0;
      const longest = Number.isFinite(open) ? Math.max(completed, open) : completed;
      const badgeName = stage === "code review" ? "Review" : name;
      if (longest > 2 * day) labels.push(`${badgeName} · ${Math.floor(longest / day)} days`);
    }
    return labels;
  }

  function renderLabels(card, labels) {
    const previous = card.querySelector(`.${labelsClass}`);
    const title = card.querySelector(titleSelector);
    if (!labels.length || !title) {
      previous?.remove();
      return;
    }
    const row = previous ?? document.createElement("div");
    const textKey = labels.join("|");
    if (row.dataset.labels !== textKey) {
      row.className = labelsClass;
      row.dataset.labels = textKey;
      row.replaceChildren(...labels.map(text => {
        const label = document.createElement("span");
        label.textContent = text;
        return label;
      }));
    }
    if (title.nextElementSibling !== row) title.after(row);
  }

  function snoozedUntil(key) {
    try {
      return snoozes.get(key) ?? (Number(localStorage.getItem(snoozePrefix + key)) || 0);
    } catch {
      return snoozes.get(key) ?? 0;
    }
  }

  function saveSnooze(key, days) {
    const until = Date.now() + days * day;
    try {
      localStorage.setItem(snoozePrefix + key, String(until));
    } catch {
      snoozes.set(key, until);
    }
  }

  function commentQuestion(visits, stage, now) {
    const name = stages.get(stage);
    return name && visits?.openStage === stage && now - visits.entered > 2 * day
      ? `Why is it stuck in ${name}?`
      : "";
  }

  function stopCardEvents(element) {
    for (const type of ["pointerdown", "mousedown", "click", "keydown", "keyup"]) {
      element.addEventListener(type, event => event.stopPropagation());
    }
  }

  function positionCommentForms() {
    for (const form of document.querySelectorAll(".jira-flow-comment-form:popover-open")) {
      const owner = form.parentElement;
      const anchor = form.classList.contains("jira-flow-freeze-draft")
        ? owner?.querySelector(".jira-flow-countdown") ?? owner?.querySelector(".ghx-heading")
        : owner?.querySelector(`:scope > .${promptClass}`);
      if (!anchor) continue;

      const rect = anchor.getBoundingClientRect();
      const visible = rect.right > 0 && rect.left < innerWidth &&
        rect.bottom > 0 && rect.top < innerHeight;
      form.style.visibility = visible ? "visible" : "hidden";
      if (!visible) continue;

      const top = rect.bottom + 6;
      form.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - form.offsetWidth - 8))}px`;
      form.style.top = `${top}px`;
      form.style.maxHeight = `${Math.max(0, innerHeight - top - 8)}px`;
    }
  }

  function openCommentForm(owner, button, key, freeze) {
    let commentPosted = Boolean(freeze && freezeCommentPosted(freeze));
    const form = document.createElement("form");
    form.className = freeze ? "jira-flow-comment-form jira-flow-freeze-draft" : "jira-flow-comment-form";
    form.setAttribute("popover", "manual");
    form.setAttribute("aria-label", `Comment on ${key}`);
    const input = document.createElement("textarea");
    input.required = !commentPosted;
    input.readOnly = commentPosted;
    input.rows = 3;
    input.placeholder = commentPosted ? "Comment posted. Save the shared response." :
      freeze ? "Why isn’t it frozen? Comment the reason…" : button.dataset.question;
    input.setAttribute("aria-label", "Jira comment");
    const controls = document.createElement("div");
    controls.className = "jira-flow-comment-controls";
    const submit = document.createElement("button");
    submit.type = "submit";
    submit.textContent = commentPosted ? "Save response" : "Post comment";
    controls.append(submit);
    let days;
    if (freeze) {
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.textContent = "Cancel";
      cancel.addEventListener("click", close);
      controls.append(cancel);
    } else {
      const label = document.createElement("label");
      label.textContent = "Snooze days";
      days = document.createElement("input");
      days.type = "number";
      days.min = "0";
      days.step = "1";
      days.value = "2";
      days.required = true;
      label.append(days);
      controls.append(label);
    }
    const status = document.createElement("div");
    status.setAttribute("role", "status");
    form.append(input, controls, status);
    stopCardEvents(form);
    function close() {
      if (posting.has(key)) return;
      form.remove();
      button?.setAttribute("aria-expanded", "false");
      (button ?? owner.querySelector(".ghx-parent-key"))?.focus({ preventScroll: true });
    }
    form.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();
      event.stopPropagation();
      if (posting.has(key) || owner.dataset.issueKey !== key) return;
      const body = input.value.trim();
      const duration = days?.valueAsNumber;
      if (!commentPosted && !body) {
        status.textContent = "Write a comment before posting.";
        input.focus();
        return;
      }
      if (days && (!Number.isSafeInteger(duration * day + Date.now()) ||
          !Number.isInteger(duration) || duration < 0)) {
        status.textContent = "Enter a whole number of snooze days.";
        days.focus();
        return;
      }
      posting.add(key);
      submit.disabled = true;
      input.readOnly = true;
      if (days) days.readOnly = true;
      status.textContent = commentPosted ? "Saving response…" : "Posting…";
      try {
        if (!commentPosted) {
          if (freeze && await getFreezeResponse(freeze) === "yes") {
            form.remove();
            freeze.answer = "yes";
            freeze.version++;
            freeze.refreshAt = Date.now() + 30_000;
            scheduleRefresh();
            return;
          }
          const response = await fetch(`/rest/api/2/issue/${encodeURIComponent(key)}/comment`, {
            method: "POST",
            redirect: "error",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ body }),
            signal: AbortSignal.timeout(15_000)
          });
          if (response.status !== 201) throw new Error("Comment was not confirmed");
          if (freeze) {
            commentPosted = true;
            setFreezeCommentPosted(freeze, true);
          }
        }
        if (freeze) {
          await saveFreezeResponse(freeze, "no");
          setFreezeCommentPosted(freeze, false);
        }
        if (days) saveSnooze(key, duration);
        form.remove();
        button?.setAttribute("aria-expanded", "false");
        refresh();
      } catch {
        if (commentPosted) {
          status.textContent = "Comment posted. Jira couldn’t save the shared response. Try Save response.";
          submit.textContent = "Save response";
          input.required = false;
        } else {
          status.textContent = "Jira didn’t confirm the post. Check the issue before retrying.";
        }
      } finally {
        posting.delete(key);
        submit.disabled = false;
        input.readOnly = commentPosted;
        if (days) days.readOnly = false;
      }
    });

    owner.append(form);
    button?.setAttribute("aria-expanded", "true");
    form.showPopover();
    positionCommentForms();
    input.focus({ preventScroll: true });
  }

  function renderCommentPrompt(card, question) {
    const key = card.dataset.issueKey;
    const existing = card.querySelector(`:scope > .${promptClass}`);
    if (question && existing?.dataset.issueKey === key && existing.dataset.question === question) return;
    existing?.remove();
    card.querySelector(":scope > .jira-flow-comment-form")?.remove();
    if (!question) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = promptClass;
    button.dataset.issueKey = key;
    button.dataset.question = question;
    button.setAttribute("aria-label", question);
    button.setAttribute("aria-expanded", "false");
    stopCardEvents(button);
    button.addEventListener("click", () => {
      if (posting.has(key)) return;
      const form = card.querySelector(":scope > .jira-flow-comment-form");
      if (form) {
        form.remove();
        button.setAttribute("aria-expanded", "false");
      } else {
        openCommentForm(card, button, key);
      }
    });
    card.append(button);
  }

  function daysRemaining(target, now) {
    const calendar = calendarDaysRemaining(target, now);
    if (!Number.isFinite(calendar)) return NaN;
    const distance = Math.abs(calendar);
    // Whole weeks always contain five counted days. Check at most six extra dates.
    let count = Math.floor(distance / 7) * 5;
    const start = calendar < 0 ? target + day : target - calendar * day;
    const firstWeekday = new Date(start).getUTCDay();
    for (let offset = 0; offset < distance % 7; offset++) {
      const weekday = (firstWeekday + offset) % 7;
      if (weekday !== 4 && weekday !== 5) count++;
    }
    return calendar < 0 && count > 0 ? -count : count;
  }

  function calendarDaysRemaining(target, now) {
    const parts = Object.fromEntries(tehranDate.formatToParts(now).map(part => [part.type, Number(part.value)]));
    return (target - Date.UTC(parts.year, parts.month - 1, parts.day)) / day;
  }

  function laneUrgency(header, issue, now) {
    if (!header) return [4, 0];
    const target = /^\d{4}-\d{2}-\d{2}$/.test(issue?.targetEnd ?? "") ? Date.parse(issue.targetEnd) : NaN;
    if (!Number.isFinite(target)) return [2, 0];
    const overdue = calendarDaysRemaining(target, now) < 0;
    if (overdue && confirmedFreeze(header.dataset.issueKey, issue.targetEnd)) return [3, target];
    return [overdue ? 0 : 1, target];
  }

  function createBoardScrollGuard(isActive) {
    let cached = null, pending = null, epoch = 0, pointerHeld = false, dragging = false, restoring = false, userUntil = 0;
    const interactionActive = () => pointerHeld || dragging || Boolean(document.querySelector(".ghx-drag-in-progress"));
    const laneKey = lane => lane.querySelector(":scope > .ghx-swimlane-header[data-issue-key]")?.dataset.issueKey || lane.dataset.id || "__other__";
    const resolve = item => item.node.isConnected ? item.node : item.id ? document.getElementById(item.id) : null;
    function capture() {
      if (!isActive()) return null;
      const pool = document.getElementById("ghx-pool");
      if (!pool) return null;
      const scrolls = [], seen = new Set();
      for (let node = pool.parentElement; node; node = node.parentElement) {
        if (node === document.scrollingElement || node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth) {
          scrolls.push({ node, id: node.id, top: node.scrollTop, left: node.scrollLeft, vertical: node.scrollHeight > node.clientHeight }); seen.add(node);
        }
      }
      const root = document.scrollingElement;
      if (root && !seen.has(root)) scrolls.push({ node: root, id: root.id, top: root.scrollTop, left: root.scrollLeft, vertical: true });
      const vertical = scrolls.find(item => item.vertical);
      const viewport = vertical?.node === root || !vertical ? { top: 0, bottom: innerHeight } : vertical.node.getBoundingClientRect();
      const top = Math.max(0, viewport.top) + 42, bottom = Math.min(innerHeight, viewport.bottom);
      const lane = Array.from(pool.querySelectorAll(":scope > .ghx-swimlane")).find(item => {
        const rect = item.getBoundingClientRect(); return rect.bottom > top && rect.top < bottom;
      });
      return { scrolls, vertical, anchor: lane ? { key: laneKey(lane), top: lane.getBoundingClientRect().top } : null };
    }
    function move(node, left, top) {
      if (Math.abs(node.scrollLeft - left) < .5 && Math.abs(node.scrollTop - top) < .5) return;
      if (node.scrollTo) node.scrollTo({ left, top, behavior: "instant" });
      else { node.scrollLeft = left; node.scrollTop = top; }
    }
    function restore(snapshot) {
      if (!snapshot || !isActive() || interactionActive() || Date.now() < userUntil) return;
      restoring = true;
      try {
        for (const item of snapshot.scrolls) {
          const node = resolve(item); if (node) move(node, item.left, item.top);
        }
        if (snapshot.anchor && snapshot.vertical) {
          const pool = document.getElementById("ghx-pool");
          const lane = Array.from(pool?.querySelectorAll(":scope > .ghx-swimlane") ?? []).find(item => laneKey(item) === snapshot.anchor.key);
          const node = resolve(snapshot.vertical);
          if (lane && node) move(node, node.scrollLeft, node.scrollTop + lane.getBoundingClientRect().top - snapshot.anchor.top);
        }
      } finally { restoring = false; }
    }
    function userIntent(scrolling = false) {
      epoch++; pending = null;
      if (scrolling) userUntil = Date.now() + 250;
      cached = capture();
      const token = epoch;
      requestAnimationFrame(() => { if (epoch === token) cached = capture(); });
    }
    window.addEventListener("wheel", () => userIntent(true), { capture: true, passive: true });
    window.addEventListener("touchmove", () => userIntent(true), { capture: true, passive: true });
    window.addEventListener("pointerdown", () => { pointerHeld = true; userIntent(); }, { capture: true, passive: true });
    window.addEventListener("pointerup", () => { pointerHeld = false; userIntent(); }, { capture: true, passive: true });
    window.addEventListener("pointercancel", () => { pointerHeld = false; userIntent(); }, { capture: true, passive: true });
    window.addEventListener("dragstart", () => { dragging = true; userIntent(); }, true);
    window.addEventListener("dragend", () => { dragging = false; pointerHeld = false; userIntent(); }, true);
    window.addEventListener("keydown", event => {
      if (event.target?.matches?.("input, textarea, select, [contenteditable=true]")) return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) userIntent(true);
    }, true);
    for (const event of ["hashchange", "popstate"]) window.addEventListener(event, () => { epoch++; pending = cached = null; });
    window.addEventListener("scroll", () => {
      if (!pending && !restoring) cached = capture();
    }, { capture: true, passive: true });
    return {
      isDragging: interactionActive,
      changed(records) {
        if (!isActive() || interactionActive() || Date.now() < userUntil) return;
        const boardChanged = records.some(record => record.target.id === "ghx-pool" || record.target.closest?.("#ghx-pool") ||
          [...(record.addedNodes ?? []), ...(record.removedNodes ?? [])].some(node => node.id === "ghx-pool" || node.matches?.(".ghx-swimlane") || node.querySelector?.("#ghx-pool, .ghx-swimlane")));
        if (boardChanged && !pending) pending = cached;
      },
      begin() {
        if (!isActive()) { pending = cached = null; epoch++; return null; }
        const snapshot = pending ?? capture(); pending = null;
        return { snapshot, token: epoch };
      },
      end(state) {
        if (!isActive()) { pending = cached = null; return; }
        if (state?.token === epoch && state.snapshot?.anchor &&
            !document.getElementById("ghx-pool")?.querySelectorAll(":scope > .ghx-swimlane").length) {
          // Jira may remove the entire pool briefly before inserting its replacement.
          pending = cached = state.snapshot;
          return;
        }
        if (state?.token === epoch) restore(state.snapshot);
        cached = capture();
        if (state) requestAnimationFrame(() => {
          if (state.token !== epoch || !isActive()) return;
          restore(state.snapshot); cached = capture();
        });
      }
    };
  }

  const boardScroll = createBoardScrollGuard(() => enabled && isTargetBoard(false));

  function sortSwimlanes(active, now) {
    if (active && boardScroll.isDragging()) return;
    const pool = document.getElementById("ghx-pool");
    if (!pool) return;
    const lanes = Array.from(pool.querySelectorAll(":scope > .ghx-swimlane"));
    for (const lane of lanes) {
      if (!originalLaneOrder.has(lane)) originalLaneOrder.set(lane, originalLaneOrder.size);
    }
    for (const lane of originalLaneOrder.keys()) {
      if (!lane.isConnected) originalLaneOrder.delete(lane);
    }
    const ordered = lanes.toSorted((a, b) => {
      const original = originalLaneOrder.get(a) - originalLaneOrder.get(b);
      if (!active) return original;
      const headerA = a.querySelector(":scope > .ghx-swimlane-header[data-issue-key]");
      const headerB = b.querySelector(":scope > .ghx-swimlane-header[data-issue-key]");
      const rankA = laneUrgency(headerA, requests.get(headerA?.dataset.issueKey), now);
      const rankB = laneUrgency(headerB, requests.get(headerB?.dataset.issueKey), now);
      return rankA[0] - rankB[0] || rankA[1] - rankB[1] || original;
    });
    const current = [...lanes];
    for (let index = 0; index < ordered.length; index++) {
      const lane = ordered[index];
      if (current[index] === lane) continue;
      pool.insertBefore(lane, current[index]);
      current.splice(current.indexOf(lane), 1);
      current.splice(index, 0, lane);
    }
  }

  function freezeCommentPosted(freeze) {
    try {
      return postedFreezeComments.has(freeze.url) || localStorage.getItem(freezeRetryPrefix + freeze.url) === "true";
    } catch {
      return postedFreezeComments.has(freeze.url);
    }
  }

  function setFreezeCommentPosted(freeze, posted) {
    if (posted) postedFreezeComments.add(freeze.url);
    else postedFreezeComments.delete(freeze.url);
    try {
      if (posted) localStorage.setItem(freezeRetryPrefix + freeze.url, "true");
      else localStorage.removeItem(freezeRetryPrefix + freeze.url);
    } catch {
      // Retain the retry marker in this tab when browser storage is unavailable.
    }
  }

  async function getFreezeResponse(state) {
    const response = await fetch(state.url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(10_000)
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Jira freeze response unavailable");
    const { value } = await response.json();
    if (value?.response === "yes" || value?.response === "no") return value.response;
    throw new Error("Jira returned an unrecognized freeze response");
  }

  async function saveFreezeResponse(state, answer) {
    if (state.saving) throw new Error("Freeze response is already being saved");
    state.saving = true;
    state.version++;
    try {
      if (answer === "no" && await getFreezeResponse(state) === "yes") {
        state.answer = "yes";
        return;
      }
      const response = await fetch(state.url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response: answer }),
        redirect: "error",
        signal: AbortSignal.timeout(10_000)
      });
      if (!response.ok) throw new Error("Jira did not save the response");
      state.answer = answer;
      state.refreshAt = Date.now() + 30_000;
    } finally {
      state.saving = false;
      state.refreshAt = Date.now() + 30_000;
      scheduleRefresh();
    }
  }

  function freezeState(issueKey, targetEnd, remaining, now) {
    if (remaining >= 0) return null;
    const url = freezePropertyUrl(issueKey, targetEnd);
    if (!freezeResponses.has(url)) freezeResponses.set(url, { url, refreshAt: 0, version: 0 });
    const state = freezeResponses.get(url);
    if (!state.loading && !state.saving && now >= state.refreshAt) {
      const version = state.version;
      state.loading = true;
      void getFreezeResponse(state).then(answer => {
        if (state.version === version) {
          state.answer = answer;
          state.error = false;
        }
      }).catch(() => {
        if (state.version === version) state.error = true;
      }).finally(() => {
        state.loading = false;
        state.refreshAt = Date.now() + 30_000;
        scheduleRefresh();
      });
    }
    return state;
  }

  function freezePropertyUrl(issueKey, targetEnd) {
    return `/rest/api/2/issue/${encodeURIComponent(issueKey)}/properties/tizbin.freeze.v1.${targetEnd}`;
  }

  function confirmedFreeze(issueKey, targetEnd) {
    return freezeResponses.get(freezePropertyUrl(issueKey, targetEnd))?.answer === "yes";
  }

  function renderFreezePrompt(header, row, targetEnd, remaining, now) {
    const issueKey = header.dataset.issueKey;
    const state = freezeState(issueKey, targetEnd, remaining, now);
    const previous = row.querySelector(freezePromptSelector);
    const indicator = row.querySelector(".jira-flow-freeze-status");
    if (!state || state.answer === "yes") {
      previous?.remove();
      indicator?.remove();
      return;
    }
    const statusText = state.error ? "Couldn’t check with Jira. Retrying…" : "Checking Jira…";
    if (state.answer === undefined) {
      previous?.remove();
      const message = indicator ?? document.createElement("span");
      if (!indicator) {
        message.className = "jira-flow-freeze-status";
        row.append(message);
      }
      if (message.textContent !== statusText) message.textContent = statusText;
      return;
    }
    indicator?.remove();
    if (previous?.dataset.freezeUrl === state.url && previous.dataset.freezeAnswer === String(state.answer)) return;
    previous?.remove();

    const prompt = document.createElement("span");
    prompt.className = "jira-flow-freeze-prompt";
    prompt.dataset.freezeUrl = state.url;
    prompt.dataset.freezeAnswer = String(state.answer);
    prompt.setAttribute("role", "group");
    prompt.setAttribute("aria-label", "Freezed?");
    const question = document.createElement("span");
    question.textContent = "Freezed?";
    prompt.append(question);
    const feedback = document.createElement("span");
    feedback.setAttribute("role", "status");
    feedback.textContent = state.answer === "no" ? "Reason posted" : "";
    for (const action of ["Yes", "No"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = action;
      if (action === "No") { button.title = "Comment the reason"; button.setAttribute("aria-label", "No — Comment the reason"); }
      button.addEventListener("click", async () => {
        if (state.saving || posting.has(issueKey)) return;
        if (action === "No") {
          const draft = header.querySelector(":scope > .jira-flow-freeze-draft");
          if (draft) draft.querySelector("textarea")?.focus({ preventScroll: true });
          else openCommentForm(header, null, issueKey, state);
          return;
        }
        button.disabled = true;
        feedback.textContent = "";
        try {
          await saveFreezeResponse(state, "yes");
          prompt.remove();
        } catch {
          feedback.textContent = "Couldn’t save. Try again.";
          button.disabled = false;
        }
      });
      prompt.append(button);
    }
    stopCardEvents(prompt);
    prompt.append(feedback);
    row.append(prompt);
  }

  function renderSuccessor(heading, issue) {
    if (!issue || !Object.hasOwn(issue, "assignee")) return;
    const assignee = issue.assignee;
    const name = assignee?.displayName || assignee?.name || "Unassigned";
    const avatar = assignee?.avatarUrls?.["48x48"] || "";
    const signature = JSON.stringify([name, avatar]);
    const previous = heading.querySelector(":scope > .jira-flow-successor");
    if (previous?.dataset.signature === signature) return;
    const row = previous ?? document.createElement("span");
    row.className = "jira-flow-successor";
    row.dataset.signature = signature;
    const person = document.createElement("span");
    person.textContent = name;
    row.replaceChildren();
    if (avatar && URL.canParse(avatar, location.origin)) {
      const url = new URL(avatar, location.origin);
      if (url.origin === location.origin) {
        const image = document.createElement("img");
        image.src = url.href;
        image.alt = "";
        image.addEventListener("error", () => image.remove(), { once: true });
        row.append(image);
      }
    }
    row.append(person);
    heading.querySelector(":scope > .ghx-summary")?.after(row);
  }

  function renderStoryMeta(header, issue, now) {
    const heading = header.querySelector(":scope > .ghx-heading");
    if (!heading) return;
    for (const selector of [`:scope > .${storyMetaClass}`, ":scope > .jira-flow-successor"]) {
      const duplicates = Array.from(heading.querySelectorAll(selector));
      for (const duplicate of duplicates.slice(1)) duplicate.remove();
    }
    renderSuccessor(heading, issue);

    const showFreeze = statusName(issue?.issueType) === "story" && header.classList.contains("ghx-flagged");
    const flag = showFreeze ? Array.from(heading.querySelectorAll(":scope > .ghx-summary > .aui-lozenge"))
      .find(badge => badge.textContent.trim().toLowerCase() === "flagged") : undefined;
    const tagged = heading.querySelector(".jira-flow-native-flag");
    if (tagged !== flag) {
      tagged?.classList.remove("jira-flow-native-flag");
      flag?.classList.add("jira-flow-native-flag");
    }

    const targetEnd = issue?.targetEnd;
    const timestamp = /^\d{4}-\d{2}-\d{2}$/.test(targetEnd ?? "") ? Date.parse(targetEnd) : NaN;
    const previous = heading.querySelector(`:scope > .${storyMetaClass}`);
    if (!Number.isFinite(timestamp)) {
      previous?.remove();
      return;
    }
    const remaining = daysRemaining(timestamp, now);
    const calendarRemaining = calendarDaysRemaining(timestamp, now);
    const frozen = calendarRemaining < 0 && confirmedFreeze(header.dataset.issueKey, targetEnd);
    const countdown = frozen ? "Freeze" :
      `${Math.abs(remaining)} ${Math.abs(remaining) === 1 ? "day" : "days"} ${calendarRemaining < 0 ? "overdue" : "remaining"}`;
    if (previous?.dataset.countdown === countdown && previous.dataset.targetEnd === targetEnd) {
      renderFreezePrompt(header, previous, targetEnd, calendarRemaining, now);
      return;
    }

    const row = previous ?? document.createElement("span");
    row.className = storyMetaClass;
    row.dataset.countdown = countdown;
    row.dataset.targetEnd = targetEnd;
    const badge = document.createElement("span");
    badge.className = "jira-flow-countdown";
    badge.classList.toggle("jira-flow-countdown-frozen", Boolean(frozen));
    badge.classList.toggle("jira-flow-countdown-urgent", !frozen && (calendarRemaining < 0 || remaining < 3));
    badge.classList.toggle("jira-flow-countdown-shake", calendarRemaining >= 0 && remaining < 5);
    badge.textContent = countdown;
    row.replaceChildren(badge);
    renderFreezePrompt(header, row, targetEnd, calendarRemaining, now);
    if (!previous) heading.append(row);
  }

  function requestIssue(key, column, previous) {
    const controller = new AbortController();
    const entry = { ...previous, pending: true, controller, column };
    requests.set(key, entry);
    activeRequests++;
    void loadIssue(key, column !== null, controller.signal).catch(() => null).then(issue => {
      activeRequests--;
      if (requests.get(key) === entry) {
        Object.assign(entry, {
          pending: false, controller: null, visits: issue?.visits ?? null,
          targetEnd: issue?.targetEnd ?? null, issueType: issue?.issueType,
          assignee: issue?.assignee,
          expires: Date.now() + refreshAfter
        });
      }
      scheduleRefresh();
    });
  }

  function sizeColumns(occupiedColumns, columnsWithPrompts) {
    const header = document.getElementById("ghx-column-headers");
    const pool = header?.closest("#ghx-pool-column");
    if (!pool) return;
    pool.style.setProperty("--jira-flow-viewport-width", `${pool.clientWidth}px`);

    const cells = Array.from(header.querySelectorAll(":scope > .ghx-column"));
    pool.classList.toggle(compactClass, cells.length > 0);
    if (!cells.length) return;

    const widths = cells.map(cell => {
      const count = cell.querySelector(".ghx-qty h6")?.textContent.trim();
      const empty = /^0(?:\s+of\s+\d+)?$/i.test(count ?? "") && !occupiedColumns.has(cell.dataset.id);
      if (empty) return 88;
      return 150 + (columnsWithPrompts.has(cell.dataset.id) ? promptGutter : 0);
    });
    for (const cell of pool.querySelectorAll(".ghx-swimlane .ghx-columns > .ghx-column")) {
      cell.classList.toggle(promptColumnClass, columnsWithPrompts.has(cell.dataset.columnId));
    }
    const tracks = widths.map(width => `${width}px`);
    const minWidths = widths.reduce((sum, width) => sum + width, 0);
    const gap = Number.parseFloat(getComputedStyle(header).columnGap) || 0;
    pool.style.setProperty("--jira-flow-prompt-gutter", `${promptGutter}px`);
    pool.style.setProperty("--jira-flow-tracks", tracks.join(" "));
    pool.style.setProperty("--jira-flow-min-grid-width", `${minWidths + (cells.length - 1) * gap}px`);
    fitColumnTitles(header);
  }

  function fitColumnTitles(header) {
    const changed = [];
    for (const title of header.querySelectorAll(".ghx-column-title")) {
      const width = title.clientWidth;
      const text = title.textContent.trim();
      const previous = fittedTitles.get(title);
      if (!width || !text || (previous?.width === width && previous.text === text)) continue;
      fittedTitles.set(title, { width, text });
      if (!title.title) title.title = text;
      changed.push({ title, width });
    }

    if (!changed.length) return;
    for (const { title } of changed) title.style.removeProperty("--jira-flow-title-size");
    const range = document.createRange();
    const sizes = changed.map(({ title, width }) => {
      range.selectNodeContents(title);
      const measured = range.getBoundingClientRect().width;
      if (measured <= width) return null;
      const standard = Number.parseFloat(getComputedStyle(title).fontSize);
      return Math.floor(100 * standard * (width - 1) / measured) / 100;
    });
    changed.forEach(({ title }, index) => {
      if (sizes[index] > 0) title.style.setProperty("--jira-flow-title-size", `${sizes[index]}px`);
    });
  }

  function refresh() {
    const scrollState = boardScroll.begin();
    try { refreshBoard(); }
    finally { boardScroll.end(scrollState); }
  }

  function refreshBoard() {
    const onBoard = isTargetBoard();
    const active = onBoard && enabled;
    showBoardControls(onBoard, active);
    if (document.documentElement.classList.contains(cleanClass) !== active) {
      document.documentElement.classList.toggle(cleanClass, active);
      window.dispatchEvent(new Event("resize"));
    }
    if (!active) {
      sortSwimlanes(false, Date.now());
      document.getElementById("ghx-pool-column")?.classList.remove(compactClass);
      for (const request of requests.values()) request.controller?.abort();
      requests.clear();
      for (const item of document.querySelectorAll(`.${labelsClass}, .${promptClass}, .jira-flow-comment-form, .${storyMetaClass}, .jira-flow-successor`)) {
        item.remove();
      }
      return;
    }

    const cards = new Set(document.querySelectorAll(`.ghx-swimlane .ghx-column ${cardSelector}`));
    const stories = new Set(document.querySelectorAll(".ghx-swimlane > .ghx-swimlane-header[data-issue-key]"));
    const promptColumns = new Map();
    for (const title of document.querySelectorAll("#ghx-column-headers .ghx-column-title")) {
      const stage = statusName(title.textContent);
      if (stages.has(stage)) promptColumns.set(title.closest(".ghx-column")?.dataset.id, stage);
    }
    const now = Date.now();
    const columns = new Map();
    const occupiedColumns = new Set();
    const visibleCards = new Set();
    for (const card of cards) {
      const column = card.closest(".ghx-column").dataset.columnId;
      columns.set(card.dataset.issueKey, column);
      if (card.getClientRects().length) {
        occupiedColumns.add(column);
        visibleCards.add(card);
      }
    }
    for (const story of stories) {
      if (!columns.has(story.dataset.issueKey)) columns.set(story.dataset.issueKey, null);
    }
    for (const [key, request] of requests) {
      if (!columns.has(key)) {
        request.controller?.abort();
        requests.delete(key);
      }
    }
    for (const [key, column] of columns) {
      if (activeRequests >= maxConcurrent) break;
      if (!/^[A-Z][A-Z0-9_]*-\d+$/i.test(key)) continue;
      const previous = requests.get(key);
      if (previous && (previous.pending || (previous.column === column && previous.expires > now))) continue;
      requestIssue(key, column, previous);
    }

    for (const item of document.querySelectorAll(`.${labelsClass}, .${promptClass}, .jira-flow-comment-form`)) {
      if (!cards.has(item.closest(cardSelector)) && !stories.has(item.parentElement)) item.remove();
    }
    const columnsWithPrompts = new Set();
    for (const card of cards) {
      for (const field of card.querySelectorAll(".ghx-extra-field-content")) {
        const value = field.textContent.trim();
        field.closest(".ghx-extra-field")?.classList.toggle(
          "jira-flow-empty-field", value === "None" || (value === "" && !field.querySelector("img, svg"))
        );
      }
      const key = card.dataset.issueKey;
      const entry = requests.get(key);
      renderLabels(card, ageLabels(entry?.visits, now));
      const column = card.closest(".ghx-column").dataset.columnId;
      const question = entry?.column === column && snoozedUntil(key) <= now
        ? commentQuestion(entry?.visits, promptColumns.get(column), now)
        : "";
      renderCommentPrompt(card, question);
      if (question && visibleCards.has(card)) columnsWithPrompts.add(column);
    }
    for (const story of stories) renderStoryMeta(story, requests.get(story.dataset.issueKey), now);
    sortSwimlanes(true, now);
    updateTeamHighlights(cards);
    sizeColumns(occupiedColumns, columnsWithPrompts);
    positionCommentForms();
  }

  let pendingRefresh;
  function scheduleRefresh() {
    if (pendingRefresh !== undefined) return;
    pendingRefresh = setTimeout(() => {
      pendingRefresh = undefined;
      refresh();
    }, 100);
  }

  new MutationObserver(records => {
    boardScroll.changed(records);
    if (records.some(record => record.attributeName !== "class" ||
        record.target.matches(".ghx-swimlane-header[data-issue-key]"))) scheduleRefresh();
  }).observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["data-issue-key", "data-column-id", "disabled", "aria-disabled", "class"]
  });
  window.addEventListener("hashchange", scheduleRefresh);
  window.addEventListener("popstate", scheduleRefresh);
  window.addEventListener("scroll", positionCommentForms, { capture: true, passive: true });
  window.addEventListener("resize", positionCommentForms);
  window.addEventListener("resize", scheduleRefresh);
  window.addEventListener("storage", event => {
    if (event.key === settingKey || event.key === null) {
      enabled = savedSetting();
      refresh();
    } else if (event.key.startsWith(snoozePrefix)) {
      scheduleRefresh();
    }
  });
  setInterval(scheduleRefresh, 30_000);
  refresh();
})();

document.documentElement.dataset.tizbinBuild = "15";
})();

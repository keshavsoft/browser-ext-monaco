// Open the extension interface in a full tab when the toolbar button is clicked.
// `browser` is available in Firefox; `chrome` is used by Chromium browsers.
const browserAPI = typeof browser !== "undefined" ? browser : chrome;

browserAPI.action.onClicked.addListener(async (sourceTab) => {
  if (!sourceTab?.id) {
    return;
  }

  const pageUrl = new URL(browserAPI.runtime.getURL("popup/popup.html"));
  pageUrl.searchParams.set("tabId", String(sourceTab.id));

  await browserAPI.tabs.create({
    url: pageUrl.toString()
  });
});

// Open the extension interface in a full tab when the toolbar button is clicked.
const browserAPI = typeof browser !== "undefined" ? browser : chrome;

browserAPI.action.onClicked.addListener(async (sourceTab) => {
  if (!sourceTab?.id) return;

  const pageUrl = new URL(browserAPI.runtime.getURL("dist/index.html"));
  pageUrl.searchParams.set("tabId", String(sourceTab.id));

  await browserAPI.tabs.create({ url: pageUrl.toString() });
});

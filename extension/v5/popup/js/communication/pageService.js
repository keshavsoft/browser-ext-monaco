const extensionAPI = globalThis.browser ?? globalThis.chrome;

async function getSourceTab() {
  const sourceTabId = Number(new URLSearchParams(location.search).get("tabId"));
  if (Number.isInteger(sourceTabId) && sourceTabId > 0) {
    return extensionAPI.tabs.get(sourceTabId);
  }

  const [tab] = await extensionAPI.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function sendPageMessage(message, defaultError) {
  const tab = await getSourceTab();
  if (!tab?.id) throw new Error("No active tab found.");

  const response = await extensionAPI.tabs.sendMessage(tab.id, message);
  if (!response?.success) throw new Error(response?.error || defaultError);
  return response;
}

export async function getElementIds() {
  const response = await sendPageMessage(
    { action: "GET_ELEMENT_IDS" },
    "Failed to read page element IDs."
  );
  return response.ids || [];
}

export async function extractSpecById(targetId) {
  const response = await sendPageMessage(
    { action: "EXTRACT_SPEC_BY_ID", targetId },
    "Failed to extract specification."
  );
  return { spec: response.spec, targetId: response.targetId || targetId };
}

export async function extractFullPage() {
  const response = await sendPageMessage(
    { action: "EXTRACT_FULL_PAGE" },
    "Failed to extract the full page."
  );
  return { spec: response.spec, targetId: "full-page" };
}

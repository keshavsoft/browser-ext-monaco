import { copyJson, saveJson } from "./fileActions.js";
import { extractFullPage, extractSpecById, getElementIds } from "../communication/pageService.js";
import { createPopupView } from "./popupView.js";

const FALLBACK_IDS = [
  { id: "__html_full_page__", label: "🌐 Complete Page Document" },
  { id: "body", label: "📄 <body> (Page Body)" }
];

export function initPopup() {
  const view = createPopupView();
  let allIds = [];

  async function scanPage() {
    view.setLoading();
    try {
      allIds = await getElementIds();
      view.renderIds(allIds);
    } catch {
      allIds = FALLBACK_IDS;
      view.showFallbackOptions(allIds);
      view.showFeedback("Cannot inspect this page (reload page to re-inject).", "error");
    }
  }

  async function runAction(message, action) {
    view.showFeedback(message);
    try {
      await action();
    } catch (error) {
      view.showFeedback(error.message || String(error), "error");
    }
  }

  function selectedSpec() {
    const selectedId = view.selectedId();
    if (!selectedId) throw new Error("Select an element first.");
    return extractSpecById(selectedId);
  }

  function bindEvents() {
    view.filterInput.addEventListener("input", (event) => {
      const query = event.target.value.trim().toLowerCase();
      const matches = allIds.filter(({ id, label }) =>
        id.toLowerCase().includes(query) || label.toLowerCase().includes(query)
      );
      view.renderIds(matches);
    });

    view.refreshButton.addEventListener("click", scanPage);
    view.fullPageButton.addEventListener("click", () => runAction(
      "Extracting complete HTML document...",
      async () => saveResult(await extractFullPage(), "full-page-spec.json", "Saved full-page-spec.json!")
    ));
    view.downloadButton.addEventListener("click", () => runAction(
      "Extracting specification...",
      async () => {
        const result = await selectedSpec();
        saveResult(result, `${result.targetId}-spec.json`, `Saved ${result.targetId}-spec.json!`);
      }
    ));
    view.copyButton.addEventListener("click", () => runAction(
      "Extracting specification...",
      async () => {
        const result = await selectedSpec();
        requireSpec(result);
        await copyJson(result.spec);
        view.showFeedback("Copied specification to clipboard!", "success");
      }
    ));
  }

  function saveResult(result, fileName, successMessage) {
    requireSpec(result);
    saveJson(result.spec, fileName);
    view.showFeedback(successMessage, "success");
  }

  bindEvents();
  scanPage();
}

function requireSpec(result) {
  if (!result?.spec) throw new Error("Received an empty specification.");
}

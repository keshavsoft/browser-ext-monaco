export function createPopupView() {
  const elements = {
    fullPageButton: document.getElementById("btnDownloadFullPage"),
    idSelect: document.getElementById("idSelect"),
    filterInput: document.getElementById("filterInput"),
    refreshButton: document.getElementById("btnRefresh"),
    downloadButton: document.getElementById("btnDownload"),
    copyButton: document.getElementById("btnCopy"),
    elementCount: document.getElementById("elementCount"),
    feedbackMessage: document.getElementById("feedbackMessage")
  };

  return {
    ...elements,
    selectedId: () => elements.idSelect.value,
    setLoading: () => {
      elements.idSelect.innerHTML = '<option value="" disabled selected>Scanning page elements...</option>';
      setActionsEnabled(false);
      showFeedback("");
    },
    renderIds,
    showFallbackOptions: (items) => {
      renderIds(items);
      elements.elementCount.textContent = "Full page options available";
    },
    showFeedback
  };

  function renderIds(items) {
    elements.idSelect.replaceChildren();
    if (!items.length) {
      elements.idSelect.innerHTML = '<option value="" disabled>No elements found</option>';
      setActionsEnabled(false);
      elements.elementCount.textContent = "0 elements found";
      return;
    }

    items.forEach(({ id, label }, index) => {
      const option = new Option(label, id, index === 0, index === 0);
      elements.idSelect.add(option);
    });
    setActionsEnabled(true);
    elements.elementCount.textContent = `Found ${items.length} element${items.length === 1 ? "" : "s"}`;
  }

  function setActionsEnabled(enabled) {
    elements.downloadButton.disabled = !enabled;
    elements.copyButton.disabled = !enabled;
  }

  function showFeedback(message, type = "") {
    elements.feedbackMessage.textContent = message;
    elements.feedbackMessage.className = `feedback-msg ${type}`;
  }
}

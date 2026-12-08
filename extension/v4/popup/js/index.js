import { getElementIds } from "./communication/pageService.js";

// import { initPopup } from "./interface/popupController.js";

const targetHtmlId = "domIds";

const startFunc = async () => {
    const elements = await getElementIds();

    const onlyIds = elements.map(element => {
        return element?.id;
    });
    console.log("aaaaaaa : ", elements);

    const result = window.ks.jsonRenderers.fromInstructions.render({
        type: "select.optionsOnly",
        columns: [],
        data: onlyIds,
        targetHtmlId,
        appendPosition: "replace",
        showLog: false,
        classToApply: ""
    });
};

startFunc().then();
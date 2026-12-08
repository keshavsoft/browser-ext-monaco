import MonacoEditor from './monaco/MonacoEditor.js';
import { getElementIds, extractSpecById, extractFullPage } from './communication/pageService.js';

const elementSelect = document.getElementById('elementSelect');
const elementCount = document.getElementById('elementCount');
const status = document.getElementById('status');
const refreshButton = document.getElementById('refreshButton');
const extractButton = document.getElementById('extractButton');
const fullPageButton = document.getElementById('fullPageButton');
const copyButton = document.getElementById('copyButton');
const downloadButton = document.getElementById('downloadButton');

let editor;
let currentFileName = 'page-spec.json';
let elements = [];

const setStatus = (message, isError = false) => {
  status.textContent = message;
  status.style.color = isError ? '#fca5a5' : '#93c5fd';
};

const loadElementIds = async () => {
  setStatus('Scanning source page…');
  refreshButton.disabled = true;
  try {
    elements = await getElementIds();
    elementSelect.replaceChildren();

    if (!elements.length) {
      elementSelect.add(new Option('No elements with IDs found', ''));
      extractButton.disabled = true;
    } else {
      elements.forEach(({ id, label }) => elementSelect.add(new Option(label || id, id)));
      extractButton.disabled = false;
    }

    elementCount.textContent = `${elements.length} element option${elements.length === 1 ? '' : 's'}`;
    setStatus('Source page is ready.');
  } catch (error) {
    elementSelect.replaceChildren(new Option('Unable to scan source page', ''));
    extractButton.disabled = true;
    setStatus(error.message || String(error), true);
  } finally {
    refreshButton.disabled = false;
  }
};

const showSpec = (result, fileName) => {
  if (!result?.spec) throw new Error('The source page returned an empty specification.');
  currentFileName = fileName;
  editor.setValue(JSON.stringify(result.spec, null, 2));
  editor.focus();
  setStatus(`Loaded ${fileName} into Monaco.`);
};

const run = async (action) => {
  try {
    await action();
  } catch (error) {
    setStatus(error.message || String(error), true);
  }
};

const initialize = async () => {
  try {
    editor = new MonacoEditor({
      elementId: 'jsonEditor',
      language: 'json',
      value: '{\n  "message": "Select a page element and choose Extract selected."\n}'
    });
    await editor.initialize();
    setStatus('Monaco editor and local workers are ready.');
    await loadElementIds();
  } catch (error) {
    setStatus(`Unable to initialize Monaco: ${error.message}`, true);
    console.error(error);
  }
};

refreshButton.addEventListener('click', () => run(loadElementIds));

extractButton.addEventListener('click', () => run(async () => {
  const selectedId = elementSelect.value;
  if (!selectedId) throw new Error('Select a page element first.');
  const result = await extractSpecById(selectedId);
  const safeName = (result.targetId || selectedId).replace(/[^a-z0-9_-]/gi, '_');
  showSpec(result, `${safeName}-spec.json`);
}));

fullPageButton.addEventListener('click', () => run(async () => {
  const result = await extractFullPage();
  showSpec(result, 'full-page-spec.json');
}));

copyButton.addEventListener('click', () => run(async () => {
  await navigator.clipboard.writeText(editor.getValue());
  setStatus('JSON copied to clipboard.');
}));

downloadButton.addEventListener('click', () => run(async () => {
  const blob = new Blob([editor.getValue()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = currentFileName;
  link.click();
  URL.revokeObjectURL(url);
  setStatus(`Downloaded ${currentFileName}.`);
}));

initialize();

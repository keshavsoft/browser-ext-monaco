# Browser Extension V5 — Monaco integrated

V5 is based on the existing browser extension architecture. V1–V4 are retained unchanged.

## Important: build before loading V5

The toolbar background opens `dist/index.html`. That file is generated from `popup/index.html` by Vite; it is not committed as source.

From the repository root (`browser-ext-monaco`), run:

```bash
npm install
npm run build:extension
```

Then open `chrome://extensions`, enable Developer mode, and use **Load unpacked** to select the `extension/v5` folder.

Do not load `extension/v5` before the build has generated `extension/v5/dist/index.html`. Otherwise Chrome displays `ERR_FILE_NOT_FOUND`.

## Features

- Toolbar click opens the UI in a new tab.
- The source webpage tab ID is passed to the UI.
- Existing content-script extraction architecture is retained.
- Extract a selected element or the full page into JSON.
- Edit, copy, and download JSON in Monaco.
- Monaco editor and JSON workers are bundled locally by Vite; no Monaco CDN worker is used.

## Package

After building:

```bash
npm run package:v5
```

## Source layout

- `extension/v5/src/`: extension background and content-script code.
- `extension/v5/popup/`: UI source.
- `extension/v5/popup/js/monaco/`: Monaco loader and editor class.
- `extension/v5/dist/`: generated UI, created by the build command.

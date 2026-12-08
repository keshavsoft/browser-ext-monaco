# Browser Extension V6

V6 is an isolated extension version. It preserves the V5 page extraction workflow and uses the reusable `MonacoEditor` class from `monaco-editor-base/src/v4`, with the extension-local Vite worker loader. The interface uses the bundled Bootstrap stylesheet.

Build from the repository root with `npm run build:extension:v6`. Load `extension/v6` as an unpacked extension after the build.

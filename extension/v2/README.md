# Extension V2 — Open UI in a New Tab

Clicking the browser toolbar extension button opens `popup/popup.html` in a new browser tab instead of displaying it as a toolbar popup.

The background script passes the originating webpage tab ID as the `tabId` query parameter. The UI uses that ID for element scanning and extraction, so it continues to operate on the webpage from which the extension was launched—not on its own extension tab.

V1 is unchanged.

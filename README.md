# Prompt Manager Extension

Prompt Manager is a Chrome extension popup for saving, viewing, copying, and deleting AI prompts.

## Features
- Chrome Extension Manifest V3 setup.
- Popup UI built with React and Tailwind CSS.
- Save prompts with title and content.
- Store prompts in `chrome.storage.local`.
- Display saved prompts in a scrollable popup.
- Copy prompt content to clipboard.
- Delete saved prompts.
- Compact extension-friendly layout.

## Tech Stack
React, Vite, Tailwind CSS, Chrome Extension APIs

## How to Run

1. Install dependencies:
   npm install
2. Build the extension:
  npm run build
3. Open Chrome and go to:
   chrome://extensions
4. Enable Developer mode.
5. Click Load unpacked.
6. Select the generated dist folder.
7. Pin the extension and open it from the Chrome toolbar.

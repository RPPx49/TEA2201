# TEA Frontend Backend

This repository contains the frontend (`index.html`) and a minimal Node.js/Express backend to provide a simple images API and a small element/data SDK shim.

Quick start:

1. Install dependencies

```powershell
npm install
```

2. Start server

```powershell
npm start
```

3. Open http://localhost:3000 in your browser.

Notes:
- Images and config are stored in `data.json` in the project root.
- The SDK shims are served from `/_sdk/element_sdk.js` and `/_sdk/data_sdk.js`.

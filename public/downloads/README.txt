Put the Chrome extension file here as:  tgcopilot-extension.zip

The website detects it automatically at build time and every "Download" button on the
/chrome-extension page will download it. Until the file exists, the page shows
"Download coming soon" instead of a broken link.

Alternatively set NEXT_PUBLIC_EXTENSION_DOWNLOAD_URL in .env.local (for example a Chrome Web Store URL).

# Store submission for 1.0.0

Privacy policy URL after publishing this commit: `https://github.com/acf0x/github-bookmarks/blob/main/PRIVACY.md`. Verify it is publicly reachable before entering it in either dashboard.

## Chrome Web Store

- Upload the ZIP made from the contents of `dist/`.
- Single purpose: Save and organize GitHub and explicitly approved GitHub Enterprise repositories in a local sidebar.
- `storage`: store bookmarks, folder organization, approved hosts, and interface preferences locally in the browser profile.
- `scripting`: register or unregister the sidebar content script for each user-approved Enterprise host.
- `https://github.com/*`: show the sidebar and favorite button on GitHub.com.
- Optional `https://*/*`: allow a user to grant access to one entered HTTPS GitHub Enterprise hostname at a time. The extension requests only that exact origin after a user action; it does not request or receive all-site access at installation.
- Data declaration: repository URLs/names and user-created labels/folders are handled locally; no developer collection, external transmission, sale, or advertising. Match the dashboard taxonomy to these facts and to `PRIVACY.md`.
- Test instructions: open a public GitHub repository, use **Add favorite**, open the sidebar, create a folder, export and re-import JSON. Enterprise mode requires an HTTPS GHES host accessible to the reviewer; the normal GitHub.com flow requires no account.
- Provide at least one current screenshot of 1280×800 or 640×400 pixels. A 440×280 promotional tile is optional.

## Firefox Add-ons

- Choose **On this site** so the add-on is listed on AMO. Upload the ZIP made from the contents of `dist-firefox/`; AMO signs the accepted version.
- Attach `github-bookmarks-source-1.0.0.zip` to this version. Its `SOURCE_BUILD.md` gives the build procedure. Repeat for every update.
- Notes for reviewers: no authentication or network service is needed. Open a public GitHub repository and test the favorite button, sidebar, folders, and local JSON backup. Enterprise host permission is optional and requested only for the exact hostname entered. The add-on does not run in private windows and declares no data transmission.
- Link `PRIVACY.md` for clarity. Include the same third-party notices and icon licenses as the extension package.

## Final archive checks

Verify version `1.0.0`, archive-root `manifest.json`, manifest references, exact files, SHA-256 hashes, and an installation test of each archive. The GitHub repository and release assets are not substitutes for the store uploads.

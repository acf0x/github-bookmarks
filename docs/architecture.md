# Architecture and security

New folders must have distinct names ignoring case. Legacy data may contain duplicates from earlier versions; JSON export gives those folders distinct names (for example `Infra` and `Infra (2)`) so restoring a backup keeps their bookmarks separate. No saved repository data is bundled with the extension release.

JSON import also treats folder names as equal ignoring case, consistent with creating and renaming folders.

## Project map

This is a Manifest V3 extension with separate Chromium and Firefox builds. The source and build paths below match the repository; `dist` and `dist-firefox` are generated packages.

```text
+-------------------- [ SOURCE ] --------------------+
|                                                    |
| github-bookmarks                                   |
| ├─ src                                             |
| │  ├─ background.ts  messages and storage writes   |
| │  ├─ content.ts     page lifecycle and button     |
| │  ├─ sidebar.ts     in-page bookmarks UI          |
| │  ├─ domain.ts      repository identity           |
| │  ├─ hosts.ts       Enterprise registration       |
| │  └─ store.ts       local state                   |
| ├─ tests            unit and HTML fixtures         |
| ├─ scripts          builds and browser checks      |
| ├─ dist             Chromium package               |
| └─ dist-firefox     Firefox package                |
|                                                    |
+----------------------------------------------------+
```

The frame follows mdxcn's [GraphTree Markdown representation](https://mdxcn.dev/docs/graph-tree). The remaining source modules are small UI, message, and styling helpers under `src/`.

## Data and page lifecycle

`src/domain.ts` parses a repository root from the current HTTPS URL. A repository is offered only when the document also exposes repository-specific metadata or header controls. The bookmark ID includes normalized origin, owner, and repository name; the stored URL preserves owner/repository casing for display. The extension keeps the ordered bookmark list, approved GHES hosts, and sidebar preferences in `chrome.storage.local`.

The background context is the only writer for bookmark and preference mutations: a service worker in Chromium and a background script in Firefox. It queues read-modify-write operations, so simultaneous clicks from multiple tabs cannot overwrite each other. Content scripts use `chrome.storage.onChanged` to update their button and sidebar. The queue is an in-memory coordination device only; the durable source of truth is storage, which survives background restarts.

The storage keys and identity fields come from [domain.ts](../src/domain.ts) and [store.ts](../src/store.ts):

```text
+-------------------- [ STATE ] --------------------+
|                                                   |
| bookmarks  ordered Bookmark[]                     |
| id         origin / owner / repository            |
| url        canonical HTTPS repository root        |
| addedAt    timestamp                              |
| label      optional display name                  |
| folderId   optional folder reference              |
| folders    Folder[] of { id, name }               |
| hosts      approved GHES hostnames[]              |
| settings   open, pinned, side, width,             |
|            handleY, theme, language,             |
|            lightBackground, darkBackground       |
|                                                   |
+---------------------------------------------------+
```

This uses mdxcn's [GraphSpec Markdown representation](https://mdxcn.dev/docs/graph-spec). Bookmark `label` overrides the displayed name only; the saved repository identity never changes. Deleting a folder moves its bookmarks back to the top level. `handleY` is the vertical handle position (0–100) and `theme` is `auto`, `light`, or `dark`. `lightBackground` and `darkBackground` are the sidebar background for each theme, stored as lowercase `#rrggbb` (defaults `#f6f8fa` and `#161a22`); invalid values fall back to the defaults. [background-color.ts](../src/background-color.ts) holds the three presets (Light default `#F6F8FA`, Dark default `#03060A`, Soft dark `#161A22`), decides whether a color is light or dark by its brightness, and derives the row and hover surface colors from the chosen background. `language` is `auto` (follow the browser), `en`, or `es`. The order of the `folders` array is the display order. A folder may carry `collapsed: true`, which is saved so the expanded state is shared by every page and tab; any other value is dropped on read. `width` is clamped to 260–520 pixels; the default is 320. Repository identity comparisons fold owner and repository casing, while the saved URL preserves their display casing.

GitHub.com uses a manifest content script. GHES hosts are registered dynamically after an exact optional HTTPS host permission is granted from the options page. Registration persists across browser sessions. Startup reconciliation drops hosts whose permission was revoked and unregisters stale scripts. Removal unregisters the specific host script and revokes its specific origin permission.

The content script mounts one closed Shadow DOM sidebar per page. The closed tree limits direct access to cross-host bookmark names from page scripts, though a rendered sidebar is not a hard security boundary against the host page. It watches GitHub navigation events and a debounced DOM observer for repository header replacement. The compact repository action is inserted into the existing action list where available, with a repository-header fallback. It never calls GitHub's native Star control. Search, reordering, docking, pinning, and resizing are local UI operations; persistent changes go through the background context.

The repository action is placed by trying targets in priority order, and each must be visible: GitHub's `repo-header-actions` list (or the legacy `pagehead-actions` list) first on any repository page, then header and heading fallbacks on a repository's main page only. The page is re-checked whenever the DOM changes, so a header that renders late, or is re-rendered, is picked up and the button is moved to the best target. If nothing is found within 2.5 seconds on a repository's main page, a floating button is used until a native target appears.

## Folder icons and colors

A folder may carry an optional `icon` (a key of the bundled catalog) and `color` (`#rrggbb`). [folder-icons.ts](../src/folder-icons.ts) is generated by [generate-folder-icons.mjs](../scripts/generate-folder-icons.mjs) from Lucide (100 generic icons) and Tabler's `brand-*` set (61 technology logos such as `brand-azure`, `brand-aws`, `brand-terraform`): 161 icons in ten groups, about 58 KB, no network access and no new permission. The two sets are used together because they share a 24px grid, a 2px round stroke and `currentColor`, so brands do not look out of place; the generator refuses any brand icon that has a fill, an element or an attribute outside the whitelist. Technology brands that Tabler does not have as outlines (for example Kubernetes, Grafana, Redis) are intentionally not mixed in from filled sets. `validateFolders` drops unknown icons and malformed colors, the background re-validates `style-folder` messages, and imports reject them with their position. `glyph()` in [ui.ts](../src/ui.ts) never assigns the markup as HTML: it parses it as XML and copies only whitelisted elements (`g`, `path`, `circle`, `rect`, `ellipse`) and attributes into new SVG nodes, and a unit test fails if the catalog contains anything else. Icons use `currentColor`, so the folder color is set on the element and follows light and dark themes.

The picker in [icon-picker.ts](../src/icon-picker.ts) has an Icon tab and a Color tab. The color control is built from plain elements rather than `<input type="color">`, whose popup is drawn by the browser outside the shadow tree and varies between Chromium and Firefox. A saturation/brightness area and a hue bar use pointer capture and arrow keys, and convert with [color.ts](../src/color.ts) (`hexToHsv`, `hsvToHex`). The picker keeps its own HSV state, so dragging through black or gray does not lose the hue, and it stores the resulting `#rrggbb` string; every change is sent as a `style-folder` message and re-validated by the background. "No color" is an explicit button, not a swatch.

## Moving and ordering

Drag and drop and the move buttons use one operation each, so they cannot disagree. `place-bookmark { id, folderId, beforeId }` puts a bookmark into a folder (or out of every folder with `null`) in front of another bookmark of that container, or at its end when `beforeId` is `null`; `place-folder { id, beforeId }` does the same for folders. The pure functions `placeBookmark` and `placeFolder` in [domain.ts](../src/domain.ts) compute the result and return the same array when nothing changes, so a no-op never writes to storage. Bookmarks are stored in one flat list, so a bookmark's position among its folder's items is defined by the relative order of that folder's entries; placing one therefore removes it and re-inserts it next to its target, and never touches the other folders' items. The previous `reorder`, `reorder-folder` and `move-folder` messages were removed, because "swap with the neighbour in the flat list" moved an item past entries of other folders, which looked like nothing happening.

[sidebar.ts](../src/sidebar.ts) resolves the drop target from the pointer's vertical position only, in `dropAt(y)`. It measures every row, folder header and the bottom zone, takes the one nearest to the pointer, and decides from there: on a row, the upper half is "before" and the lower half "after" (the next sibling becomes `beforeId`, skipping the dragged item); on a folder header it is "inside, first"; on the bottom zone "unfiled, last". Choosing the nearest slot instead of the element under the pointer matters because the gaps between rows, the padding of the list, and the folder body have no row under them; resolving by `event.target` there used to file a bookmark into the folder, at its end, instead of where the line was shown. `dropAt` also returns "nothing" when `placeBookmark` or `placeFolder` would not change the order, and then no line is drawn, so a line always means a real move. The target is drawn with a `data-drop` attribute (`before`, `after`, `into`, `end`) and cleared on drop, drag end, or when the pointer leaves the list, which is decided by comparing its coordinates with the list's box because `relatedTarget` is `null` in some engines. `dragenter` is handled like `dragover`, since Chromium can deliver a final `dragenter` without a following `dragover` when the pointer is held still at the edge of the list, and without it that drop was lost.

The repository name is an `<a>`, and a dragged link carries `text/uri-list` and `text/html`, which Comet reads as a request to open the page in split view, making a "Create split view" panel flash on the side of the screen on every drag. So the link is `draggable = false`, which makes the row (the `<li>`) the drag source whichever part of it is grabbed, and `dragstart` clears the transfer data and sets only a private `application/x-github-bookmarks` type; the browser then sees nothing it knows how to open. A click on the name is not a drag and still navigates. Because the sidebar only ever receives its own type, dropping a link from elsewhere onto it does nothing.

The repository hover menu is a single row of four 22 px buttons (rename, up, down, delete), about 104 px wide and well inside the 57 px row height; the folder menu is a single row of five. There is deliberately no folder selector in the repository menu: a repository changes folder by dragging it, which keeps the menu small, at the cost that changing folders needs a pointer. The menu only needs to be narrow because it overlays the name, so every pixel it takes is a pixel of name that cannot be clicked.

While dragging, a timer scrolls the list when the pointer is within 44 px of its top or bottom edge, faster the closer it gets, and redraws the target after each step. Without it a long list could not be dragged to its last row. The hover menu is hidden while dragging, and the bottom zone only exists during a bookmark drag. Move buttons compute their neighbour from the visible order of the same container and are marked `aria-disabled` at the ends, instead of `disabled`, so keyboard focus is not lost.

Collapsing sends `collapse-folder { id, collapsed }`; the sidebar updates its own copy first so the click feels immediate and rolls back if the background rejects it. Because it lives in `chrome.storage.local`, the existing storage change event delivers it to other tabs.

## Menus and focus

Row and folder actions are shown on hover or while a descendant has focus (`:focus-within`), which is what makes them reachable with the keyboard, since hidden controls cannot receive focus. A mouse click leaves the clicked button focused, which would keep the menu open after the pointer leaves, for example after cancelling a rename or pressing an arrow that does nothing. So the actions container blurs the button after any click with `detail > 0` (a pointer click; a keyboard activation has `detail === 0` and keeps focus), the row select blurs on change, the picker only returns focus to its folder button when it was closed from the keyboard, and the list restores focus after a re-render only if the previous focus was `:focus-visible`. The icon picker also closes on any pointer press outside it, inside the panel or on the page.

## Interface language

[i18n.ts](../src/i18n.ts) holds the English dictionary and a Spanish dictionary typed as `Record<Key, string>`, so a missing Spanish key fails the TypeScript build; a unit test also checks that placeholders match. The sidebar, the page button, and the options page resolve `settings.language` (or `navigator.language` for `auto`) and re-apply their labels when it changes, which reaches every open tab through the existing storage change event. Errors raised by the background cross the message boundary as `{ error, errorKey, errorParams }` and are rebuilt as `LocalizedError`, so they are shown in the user's language; unknown messages fall back to the raw text. The extension name, short name, description, and toolbar title live in `_locales/<lang>/messages.json` and follow the browser language, since the manifest cannot read extension settings.

## Backup format

[transfer.ts](../src/transfer.ts) converts between stored state and a JSON document: `{ version, folders: (string | { name, icon?, color? })[], bookmarks: [{ url, label?, folder?, addedAt }] }`. A folder is written as a plain string unless it has an icon or color, and either form is accepted on import. Folders are referenced by name, so a file is portable between profiles. `parseBackup` accepts that document, an object with only `bookmarks`, or a bare array of URLs or entries. It validates every repository through `parseRepository`, deduplicates by identity, enforces limits (5000 bookmarks, 500 folders, 2 MB of text), and rejects the whole payload on the first invalid entry with its position. `applyBackup` either replaces the list (reusing existing folder IDs by name) or merges into it. The sidebar and options page send the raw text with an `import` message; the background parses it again, so validation does not rely on the sender.

## Trust boundaries

- The background context validates message shapes and rejects messages from outside the extension or an unapproved page origin. A toggle can only name a repository on the sending page's origin.
- Enterprise host input is parsed as an HTTPS hostname and converted to an exact match pattern. The permission request happens in the options page's submit event before any asynchronous work, preserving the browser user gesture.
- Repository-derived strings enter the UI only through `textContent` or DOM properties. No repository data is interpolated into HTML or code.
- The extension does not inspect cookies, tokens, page scripts, or network responses. It performs no outbound `fetch` and does not bundle remote resources.
- Manifest CSP restricts extension pages to local scripts. No `eval`, inline script, remote font, or runtime dependency is used.

## Modern Web Guidance applied

The implementation follows [GoogleChrome modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance), especially its [Chrome extensions guidance](https://github.com/GoogleChrome/modern-web-guidance/tree/main/skills/chrome-extensions). It uses native content scripts and storage change events, exact optional host grants, CSS tokens, `color-scheme`, Shadow DOM isolation, semantic controls, visible focus indicators, one polite status region, and reduced-motion handling. The sidebar remains a nonmodal side workspace because pinning and normal GitHub interaction must stay possible; it is not a modal navigation drawer.

The two design references were studied for observable interactions only. No code or assets from either project were copied; see [attribution](../ATTRIBUTION.md).

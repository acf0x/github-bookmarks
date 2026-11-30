# Testing and evidence

Run the existing checks from the repository root:

```sh
npm ci
npm run check
npx playwright install chromium
npm run test:browser
npx -y web-ext lint --source-dir dist-firefox
```

The unit tests cover repository identity, URL normalization, host validation, storage mutation ordering, settings, message shapes, and JSON backup parsing, replace/merge semantics, and import rejection. The browser script also checks that the panel background is `#F6F8FA` or `#161A22`, that choosing Dark default, Soft dark, Light default or a custom color in the sidebar and on the options page changes the panel color and theme and is persisted, that the theme button shows a moon in light mode and a sun in dark mode and keeps its hover effect,, that row actions are out of the layout and hidden until hover, the folder icon, folder reordering by buttons and by dragging, and switching to Spanish and back across the sidebar, GitHub button, and options page. It also checks that a cancelled rename and a no-op move do not leave the folder menu open, that Tab still reaches every menu button, and the folder icon and color picker (tabs, searching, the saturation/brightness area, the hue bar, arrow-key steps, presets, hex typing, clearing, persistence). The browser script drives the real mouse for moving and collapsing: it checks that a collapsed folder stays collapsed after F5, on another repository and in a second tab, that Move up/Move down act inside the folder even when entries of other folders sit between them in storage and that the end buttons are marked disabled, that dragging shows the before/after line, the folder outline and the bottom zone, that the hover menu is hidden during a drag, that no line is drawn where a drop would change nothing, that dropping in the gap below a row (inside a folder and among unfiled rows) lands after that row, that a repository can be grabbed by its name as well as its grip, that a 24-row list scrolls by itself when dragging near its edges and the first and last row can be reached, and that dragging from the name or the host line carries no `text/uri-list` or `text/html` data, that clicking the name still navigates, that the repository hover menu stays at most 120 px wide and one short row in 260 px and 420 px panels, with only rename, up, down and delete and no folder selector, that a repository can be put in a folder by dragging it by its name, that dropping before, after, inside a folder, on a folder header and out of a folder produces the expected order. It also checks that the theme toggle wins over GitHub's own CSS variables, the side-toggle arrow direction, the settings view (JSON editor, merge, export download, Enterprise link), the options page export, button placement on repository subpages, and the floating fallback. The Chromium browser script loads the unpacked package in an isolated profile and checks the button, sidebar, navigation, header fallback, cross-tab state, theme, and a synthetic GHES host. The Firefox build has been loaded as a temporary add-on with `web-ext run`; `web-ext lint` validates its manifest. Current evidence belongs to version 0.1.0 and should be rerun for later changes.

The status frame uses mdxcn's [GraphCheck Markdown representation](https://mdxcn.dev/docs/graph-check); an open box is intentionally not a passed test.

```text
+------------------- [ CHECKS ] -------------------+
|                                                  |
| [x]  TypeScript, ESLint, Prettier                |
| [x]  Unit tests and Chromium browser test        |
| [x]  Chromium and Firefox manifests              |
| [x]  Firefox temporary load and web-ext lint     |
| [ ]  Corporate GHES and native consent dialog    |
|                                                  |
+--------------------------------------------------+
```

The browser test uses a temporary copy of the extension with one exact test-host permission, so it does not automate the browser's native GHES consent dialog. No test requires corporate credentials. Review [security](SECURITY.md) before using real private repository names in any new fixture or screenshot.

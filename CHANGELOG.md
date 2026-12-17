# Changelog

## 1.0.0 - 2026-12-17

- Prepare the first store release for Chrome Web Store and Firefox Add-ons.
- Prevent new duplicate folder names. Exports of older data preserve distinct same-named folders by giving them distinct names in the backup.
- Disable the extension in private browsing windows so private-session repository data cannot be saved.
- Include third-party icon license notices in both extension packages and publish a privacy policy.
- Make the build consistent across Windows and other platforms by fixing text file line endings.

## 0.3.0 — 2026-11-30

- Add a **Background** setting, in Settings & data and on the options page, with three presets (Light default `#F6F8FA`, Dark default `#03060A`, Soft dark `#161A22`) and a custom color. Each theme remembers its own background.
- Fix the theme (sun) button: the sidebar used GitHub's CSS variables, so GitHub's mode always won. It now has its own light and dark palettes and the sun icon is centered.
- Fix the settings button, which silently did nothing in content scripts. It now opens a **Settings & data** view in the sidebar, with a button for Enterprise host settings.
- Add JSON export, JSON import, and an in-sidebar JSON editor with replace and merge. The options page gets a matching backup card.
- Fix the side-toggle arrow: it now points toward the side the sidebar will move to, and its tooltip updates.
- Fix the **Add favorite** button not appearing: it is now placed next to Star/Fork, re-placed when GitHub re-renders its header, and falls back to a floating button.
- Stop key presses inside the sidebar from triggering GitHub's keyboard shortcuts.
- Add Spanish. Every string in the sidebar, the GitHub button, the options page, import errors, and the extension name/description is translated. Choose **Automatic**, **English**, or **Español** under Settings & data or on the options page; Automatic follows the browser language. The change applies immediately.
- Rework moving. Dragging a repository or a folder now shows where it will land (a blue line before/after, an outline for "inside this folder", and a dashed "Drop here to take it out of its folder" zone) and can drop a repository anywhere: before or after another one, into any folder, onto a folder header, or out of its folder. Up/down now move a repository among the ones of its own folder, and a folder among folders, instead of swapping with whatever is next in the flat list, which looked like nothing happened when entries of other folders were in between. The button that cannot move is dimmed. A short message says what moved. The hover menu is hidden on the row you are dragging. The destination is chosen by the nearest row to the pointer, so dropping in the gaps and margins between rows lands where the line shows (before, it could file the repository at the end of the folder instead), no line is shown when a drop would change nothing, and a long list scrolls by itself when you drag near its top or bottom edge, so the last rows can be reached.
- Remember which folders are collapsed. The state is saved per folder, so it survives a refresh, moving to another repository and other open tabs. It is screen state, so it is not written to the exported JSON; importing a list keeps the collapsed state of folders that already exist with the same name.
- The sidebar background is `#F6F8FA` in light mode and `#161A22` in dark mode. Rows, fields and hover states use adjusted surface colors so they still stand out against it.
- The footer theme button now shows the mode you will switch to: a moon in light mode and a sun in dark mode. It also no longer stays highlighted without a hover effect in dark mode.
- Row and folder actions (rename, move, delete) are now a floating menu over the name that appears only on hover or keyboard focus. They no longer reserve space, so names are not truncated.
- Add an icon and a color to each folder: a searchable picker with 161 bundled icons (100 generic Lucide icons and 61 outline technology logos from Tabler, including Azure, AWS, Terraform, Docker, Ansible, Python, TypeScript, React, GitLab, Slack, and OpenAI), and a color picker with a saturation/brightness area, a hue bar, nine presets, and a hex field. The color control now has an explicit **Remove color** button instead of a red-slash swatch. They are exported, imported, and validated like the rest of the data.
- Fix the "Create split view" panel that flashed in Comet while dragging a repository. The repository name is a link, and a dragged link tells the browser it can be opened in split view; the link is no longer draggable and the drag carries only the extension's own data. Clicking the name still opens the repository.
- Make the repository hover menu smaller: it no longer has a folder selector (drag a repository onto a folder instead) and is a single row of four buttons (rename, up, down, delete), from 172 px to 104 px wide and about half as tall, so the name remains clickable in a narrow panel. The consequence is that changing a repository's folder now needs a pointer.
- Fix the folder and row hover menu staying open after the pointer left, for example after cancelling a rename or pressing a move button that did nothing. Keyboard navigation of the menu is unchanged. The icon picker now also closes when you click outside it.
- Folders can be renamed with a pencil button in their hover menu. Names are trimmed and must be unique ignoring case.
- Replace the plain "+" next to Saved repositories with a folder-with-plus icon.

## 0.2.0 — 2026-11-19

- Add a footer theme switch (light/dark); Enterprise host settings now use a distinct sliders icon.
- Make the sidebar handle draggable vertically and across the screen to dock on either side.
- Allow renaming saved repositories without changing their identity.
- Add collapsible folders for grouping saved repositories.
- Show the favorite button on more repository headers and pages, including layouts without header markers.

## 0.1.1 — 2026-11-19

- Document architecture, Enterprise onboarding, security, testing, and release workflows with selected mdxcn-compatible Markdown figures.
- Add the project-local mdxcn skill and a pull request documentation template. Extension runtime behavior is unchanged.

## 0.1.0 — 2026-11-19

- Add local repository favorites for GitHub.com and user-approved GitHub Enterprise Server hosts.
- Add integrated sidebar with search, reorder, docking, resizing, pinning, and adaptive themes.
- Add Manifest V3 build, automated unit/browser tests, documentation, and packaged output.
- Add a separate Firefox MV3 build with a background script and an unsigned XPI for temporary installation.

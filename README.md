# GitHub Bookmarks

[Privacy policy](PRIVACY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

A small Chromium and Firefox extension for saving GitHub repositories in an integrated sidebar. Bookmarks are local to this browser profile. It works on `github.com` and on GitHub Enterprise Server (GHES) domains that you explicitly approve. No token, OAuth flow, GitHub API, or backend is involved.

![GitHub Bookmarks on GitHub](screenshots/github-live.png)

## Install

For Chrome 123+ or Edge 123+, install the signed store release once it is approved. For local testing, use the Chromium release ZIP or clone `main`. This quick path uses mdxcn's [Steps Markdown representation](https://mdxcn.dev/docs/steps):

```text
+------------------ [ INSTALL ] -------------------+
|                                                  |
| 1  Get the files                                 |
|    Extract the ZIP, or clone the repository.     |
| │                                                |
| 2  Enable Developer mode                         |
|    Open chrome://extensions.                     |
|    In Edge, open edge://extensions.              |
| │                                                |
| 3  Load unpacked                                 |
|    Choose the ZIP root or the repository's dist. |
| │                                                |
| 4  Open a GitHub repository                      |
|    Use the favorite button or sidebar handle.    |
|                                                  |
+--------------------------------------------------+
```

The committed `dist` folder is ready to load. To rebuild it from source, install Node.js 22+ and run:

```sh
npm ci
npm run build
```

After rebuilding, click **Reload** for the extension on the browser extensions page.

For Firefox 142+, install the signed AMO release once it is approved. The local `dist-firefox` build can be loaded temporarily through `about:debugging` → **This Firefox** → **Load Temporary Add-on**. Firefox removes temporary add-ons when it closes. Permanent installation in Firefox stable requires Mozilla signing. The Firefox build uses a background script instead of a service worker.

## Use

- Click **Add favorite** in a repository header, or open the sidebar and choose **Add current repository**. Click the header button again or use the row's remove control to unsave it.
- The sidebar is available on GitHub repository, organization, and dashboard pages. Open it with the edge handle; close it with the X button or pin it to reserve space beside GitHub content.
- Use the header controls to move the sidebar between left and right. Drag its inner edge to resize it. These preferences persist locally.
- Drag the edge handle up or down to reposition it. Drag it across the middle of the screen to dock the sidebar on the other side.
- Use the pencil on a saved row to give it a custom name; an empty name restores the default.
- Use the folder-with-plus icon in the **Saved repositories** header to create folders. Expand or collapse folders with their arrow: **the state is saved**, so it survives a refresh (F5), moving to another repository, and other open tabs. Use a folder's pencil to rename it.
- Each folder has a palette button in its hover menu to choose an icon (161 bundled icons, searchable, in ten groups, including technology logos such as Azure, AWS, Terraform, Docker, Python and TypeScript) and a color. The picker has two tabs: **Icon** (search and grid) and **Color**, with a draggable saturation/brightness area, a hue bar, nine presets, and a hex field. Arrow keys work on the area and the hue bar (hold Shift for bigger steps). **Remove color** goes back to the default folder color. Icons are bundled, so nothing is downloaded and no extra permission is needed.
- Rename, move, and delete controls appear as a floating menu over a row or folder when you hover it or focus it with the keyboard, so names are shown in full otherwise. On a repository the menu is a single row of four buttons (rename, up, down, delete), about 104 px wide, so most of the name stays clickable even in a narrow panel.
- The interface is available in English and Spanish. Pick **Automatic** (follows the browser), **English**, or **Español** under **Settings & data** in the sidebar or on the options page.
- The footer button switches between light and dark. It shows a moon in light mode and a sun in dark mode, which is the mode you will switch to. The sidebar uses its own palette, so it follows this choice even when GitHub is in the other mode.
- Choose the sidebar background under **Settings & data** or on the options page: **Light default** (`#F6F8FA`), **Dark default** (`#03060A`), **Soft dark** (`#161A22`), or any custom color. A light color switches the sidebar to the light theme and a dark color to the dark theme; each theme remembers its own background, so the footer theme button returns to the last one you chose.
- The sliders button in the footer opens **Settings & data**: export the list as a JSON file, import a JSON file, or edit the whole list as JSON and **Apply (replace)** or **Merge** it. A link there opens Enterprise host settings.
- Search by owner, repository name, or hostname. Links keep normal browser behavior, including open in a new tab.

### Moving repositories and folders

Drag by the dotted grip on the left of a row or folder. While you drag, the destination is shown before you let go:

- a **blue line** above or below a row means "it will land here" (upper half of a row is before it, lower half is after);
- a folder with a **blue outline** means "inside this folder" (on its header it goes first, on its body it goes last);
- the dashed zone at the bottom, **Drop here to take it out of its folder**, appears only while you drag a repository.

Dropping in the gap between two rows, or in the margin next to them, lands next to the nearest row, which is where the line is drawn; a line is only drawn where the drop would actually change the order. With a long list, hold the pointer near the top or bottom edge of the list and it scrolls by itself. You can grab a repository by its dotted grip or by its name. Dragging a folder shows the same line between folders. Without a mouse, each row and folder has **Move up** and **Move down** buttons in its hover menu. They move within the same list: a repository moves among the repositories of its folder (or among the unfiled ones), and a folder moves among folders. The button that cannot move is dimmed and marked as disabled, for example **Move up** on the first item. A repository changes folder by dragging it onto a folder, so that cannot be done from the keyboard alone. A short message tells you what happened, such as "Moved to terraform".

- The extension toolbar icon opens Enterprise host settings, which also has **Export JSON** and **Import & merge / replace** for backups.
- The **Add favorite** button is placed next to GitHub's Star and Fork buttons on a repository's main page. If GitHub's header cannot be found, a floating button appears instead after a short delay.

### Edit the list as JSON

The JSON editor and the exported file share one format. Only `url` is required per bookmark; folders are referenced by name and are created on import when missing. A folder can be a plain name or an object with optional `icon` (a name such as `cloud`, `git-branch`, `shield-check`, or a technology logo such as `brand-azure`, `brand-aws`, `brand-terraform`) and `color` (`#rrggbb`); an unknown icon or malformed color rejects the import. A plain array of URLs also works. Invalid entries are reported with their position and nothing is imported.

```json
{
  "version": 1,
  "folders": [
    { "name": "live-azure", "icon": "cloud", "color": "#0969da" },
    "templates"
  ],
  "bookmarks": [
    {
      "url": "https://github.com/acme/tool",
      "label": "Tool",
      "folder": "live-azure"
    },
    { "url": "https://github.com/acme/other" }
  ]
}
```

**Apply (replace)** makes the list match the JSON exactly and asks before removing saved repositories. **Merge** keeps the current list and adds or updates the entries in the JSON. Enterprise host permissions are not part of the file; add hosts in the options page.

### Add GitHub Enterprise Server

1. Click the extension icon and enter the GHES hostname, such as `github.company.example`. An `https://` prefix is optional. Paths, ports, HTTP, and wildcards are rejected.
2. Click **Add host**. The browser asks for access to that specific HTTPS host. Approve it to enable integration.
3. Reload any tabs already open on that host. New pages then get the sidebar and repository button.
4. Remove a host on the same page to unregister its script and revoke that exact origin permission. Reload any already open pages to remove their existing injected UI.

This does not sign in to GHES. Sign in through your browser as usual. The extension never reads cookies or credentials.

## Privacy and permissions

| Permission             | Why it is used                                                                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `storage`              | Save bookmarks, approved hosts, and sidebar preferences in `chrome.storage.local`.                                                    |
| `scripting`            | Register and unregister a content script for each approved GHES host.                                                                 |
| `https://github.com/*` | Run the sidebar and repository button on GitHub.com.                                                                                  |
| Optional `https://*/*` | Allows the browser to offer an exact HTTPS origin grant for a user-entered GHES host. The extension never requests all hosts at once. |

The extension does not use `tabs`, `cookies`, `identity`, `webRequest`, analytics, external assets, or remote code. It makes no GitHub API calls and sends no bookmarks to other services. It does not synchronize across devices; only tabs in the same browser profile share local state. Browser backup policies may still govern the profile itself.

## Development and verification

```sh
npm ci
npm run check
npx playwright install chromium
npm run test:browser
npx -y web-ext lint --source-dir dist-firefox
```

`npm run check` runs TypeScript, ESLint, Prettier, unit tests, both production builds, and manifest validation. `npm run test:browser` loads the unpacked extension in an isolated Chrome for Testing profile and covers button injection, sidebar interactions, SPA navigation, header replacement, persistence, cross-tab updates, light/dark themes, and a mocked GHES domain. Its GHES fixture uses an exact temporary test permission; the native browser permission prompt still requires a human click in the production flow. Tests never need corporate credentials.

Screenshots: [light theme](screenshots/light.png), [dark theme](screenshots/dark.png), [public GitHub page](screenshots/github-live.png).

## Scope and limits

Repository identity is the HTTPS origin plus owner and repository name. The extension only offers bookmarking when the current page has recognizable repository metadata. An unusual GHES theme that removes those markers can still show the sidebar but may not expose **Add current repository**. Real corporate GHES layouts and SSO were not tested; the Enterprise checks use fixtures. Existing GHES tabs need a reload after granting or removing a host. Disabling the extension may also require a page reload to remove UI already injected into an open tab.

This is a repository bookmark tool. It does not explore code, manage issues or pull requests, mirror GitHub Stars, discover repositories, or use GitHub authentication APIs.

## Documentation

- [Architecture and storage model](docs/architecture.md)
- [GitHub Enterprise setup](docs/GITHUB_ENTERPRISE.md)
- [Security and permissions](docs/SECURITY.md)
- [Development](docs/DEVELOPMENT.md), [testing](docs/TESTING.md), and [releasing](docs/RELEASING.md)
- [Attribution](ATTRIBUTION.md) and [changelog](CHANGELOG.md)

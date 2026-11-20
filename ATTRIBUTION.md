# Attribution

- [GitHub Favorites](https://github.com/emha/chrome-github-favorites) inspired the header favorite action, local storage, and reordering behavior. Its repository currently declares no license; no source code or assets were copied.
- [Codetree](https://github.com/ziqq/Codetree) inspired the concept of an integrated, dockable sidebar. Its source-available license is not used by this project; no source code or assets were copied.
- [GoogleChrome modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) informed extension, accessibility, styling, and security decisions. Guidance was applied as engineering reference; no implementation code or assets were copied.
- [mdxcn](https://github.com/shadcn-labs/mdxcn) supplies the project-local `SKILL.md` and `recipes.md` at revision `884eba5356762cf49f8828db8f861dc2f33d65e4`; its MIT license and copyright notice are preserved in [the skill directory](.agents/skills/mdxcn/LICENSE). Documentation figures adapt its official fenced Markdown examples.
- [Lucide](https://github.com/lucide-icons/lucide) (ISC license, Copyright (c) Lucide Contributors) is the source of the 100 folder icons in [folder-icons.ts](src/folder-icons.ts). They are copied from the `@iconify-json/lucide` package by [generate-folder-icons.mjs](scripts/generate-folder-icons.mjs), which is how [better-icons](https://github.com/better-auth/better-icons) and Iconify distribute the set. The icons are bundled; the extension never fetches icons at runtime.

This project is an independent implementation. Development packages are used for building and testing only; the production extension bundles no third-party runtime library.

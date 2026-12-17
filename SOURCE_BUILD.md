# Reproducing GitHub Bookmarks for AMO review

This source archive contains the TypeScript source, scripts, manifest, icons, locales, third-party notices, `package.json`, and `package-lock.json`. It excludes generated bundles and development screenshots. The version is recorded in `manifest.json` and `package.json`.

Use a supported Node.js 22 or later release and npm. On a clean checkout or extraction with LF text files:

```sh
npm ci
npm run build
npm run validate:manifest
```

The Firefox submission is the contents of `dist-firefox/`, zipped with `manifest.json` at the archive root. `scripts/build.mjs` uses the lockfile-installed esbuild to bundle and minify the three TypeScript entry points; it copies the manifest, options HTML, icons, locales and license notices, and generates the Firefox-specific manifest. No private repository, account, token or network service is required. `npm run check` runs static checks and unit tests as well.

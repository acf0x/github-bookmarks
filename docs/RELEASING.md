# Releasing

For version 1.0.0, upload the Firefox ZIP to AMO for listing and signing. The local ZIP is unsigned until Mozilla accepts and signs it; it is not a permanent Firefox installation package. Publish `PRIVACY.md` at its documented public URL before submitting the Chrome listing.

For store releases, build from a clean checkout and run `npm ci`, `npm run check`, `npm run test:browser`, and `npx web-ext lint --source-dir dist-firefox`. Package only the contents of `dist` and `dist-firefox`, with `manifest.json` at each archive root. The packages must contain `THIRD_PARTY_NOTICES.md` and `third_party/`. Mozilla also needs a separate source ZIP for every version, containing the source, lockfile, build script, assets, and build instructions. See [store submission](STORE_SUBMISSION.md). Verify archives contain no user profile, bookmarks JSON, screenshots, test fixtures, or credentials.

Version 0.1.0 was published from `main` after [PR #1](https://github.com/acf0x/github-bookmarks/pull/1). The process remains manual; there is no release workflow or CI gate to change in this documentation update.

1. Update the version in `package.json`, `manifest.json`, and the changelog for an actual product change. Keep the Chromium and generated Firefox manifest versions aligned.
2. Run the commands in [testing](TESTING.md), including `web-ext lint`. Do not treat synthetic GHES fixtures as evidence of a real Enterprise installation.
3. Build both packages with `npm run build`. Package each directory's **contents** at the archive root, so `manifest.json` is at the root of the Chromium ZIP and Firefox XPI.
4. Inspect the archives and record SHA-256 hashes in the release notes. State explicitly whether the Firefox XPI is unsigned and temporary or Mozilla-signed.
5. Create a PR to `main`, review its documentation and permission impact, merge it, then tag the merged commit and attach both archives to the GitHub release.

The [0.1.0 release](https://github.com/acf0x/github-bookmarks/releases/tag/v0.1.0) contains a Chromium ZIP and an unsigned Firefox XPI. Firefox stable requires Mozilla signing for permanent installation. The mdxcn skill and Markdown figures are source documentation; neither belongs in the extension archives.

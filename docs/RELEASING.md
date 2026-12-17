# Releasing

## First store version

Version 1.0.0 was submitted manually to Chrome Web Store and Firefox Add-ons. Chrome Web Store API v2 cannot create the first item. The original [store submission notes](STORE_SUBMISSION.md) record the first-version requirements. Both stores review submissions before users receive them.

## Future releases

1. Make the product change in a PR. Update `package.json`, `manifest.json`, and `CHANGELOG.md` to the same new version. Review permission and privacy changes, and keep `PRIVACY.md` current.
2. Merge the PR to `main`. The `Store release` workflow runs checks on PRs and can be run manually to verify packaging without contacting either store.
3. Tag the merged commit `vX.Y.Z` and publish a non-prerelease GitHub release. The release tag must match both version fields and point to a commit on `main`.
4. The workflow builds from that tag, checks the extension, packages Chrome and Firefox ZIPs plus a source ZIP, and attaches all three to the GitHub release. It then submits Chrome and Firefox independently.
5. Inspect the Actions run and the two developer dashboards. A successful workflow means both submissions were accepted by the store APIs; it does not mean the stores approved them. Chrome uses `DEFAULT_PUBLISH`, so an approved update becomes public automatically. Mozilla reviews listed versions under its own process.

The Firefox submission uses `web-ext sign --channel listed` with the matching source ZIP and release notes. The Chrome submission uses API v2 `upload`, waits for upload completion, then calls `publish`. The Firefox manifest has the persistent Gecko ID `github-bookmarks@acf0x.github.com`; the Chrome item ID is stored in a repository variable.

## One-time CI credentials

Configure these repository variables in **Settings → Secrets and variables → Actions → Variables**:

| Variable              | Value                                                                               |
| --------------------- | ----------------------------------------------------------------------------------- |
| `CWS_PUBLISHER_ID`    | Publisher UUID from Chrome Web Store Developer Dashboard → Publisher settings       |
| `CWS_EXTENSION_ID`    | Chrome extension ID from the item's Package tab                                     |
| `GCP_WIF_PROVIDER`    | Full Google Cloud Workload Identity Provider resource name                          |
| `GCP_SERVICE_ACCOUNT` | Google Cloud service account email granted access to the Chrome Web Store publisher |

Configure these repository secrets in **Settings → Secrets and variables → Actions → Secrets**:

| Secret           | Value                          |
| ---------------- | ------------------------------ |
| `AMO_JWT_ISSUER` | Mozilla Add-ons API JWT issuer |
| `AMO_JWT_SECRET` | Mozilla Add-ons API JWT secret |

For Chrome, enable Chrome Web Store API in a Google Cloud project, create a service account, add its email to the publisher's account settings, and establish GitHub Actions Workload Identity Federation restricted to this repository. Grant the GitHub principal permission to impersonate that service account. This avoids a persistent Google service-account key in GitHub. See [Google's Chrome service-account guide](https://developer.chrome.com/docs/webstore/service-accounts/) and [GitHub federation guide](https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines).

For Firefox, create API credentials in the [AMO developer credentials page](https://addons.mozilla.org/en-US/developers/addon/api/key/) and add them as GitHub secrets. Never commit tokens, JWT secrets, access tokens, or service-account JSON to this repository or release assets.

If the store credentials are absent, package checks still run, but the corresponding submission job fails visibly. Rotate credentials in the two stores and update GitHub secrets if they are exposed or revoked.

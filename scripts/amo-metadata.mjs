import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";

const eventPath = process.env.GITHUB_EVENT_PATH;
if (!eventPath) throw new Error("GITHUB_EVENT_PATH is required");
const event = JSON.parse(await readFile(eventPath, "utf8"));
const version = event.release?.tag_name?.replace(/^v/, "");
if (!version) throw new Error("Release tag is missing");

const notes = event.release.body?.trim() || `GitHub Bookmarks ${version}`;
const metadata = {
  version: {
    release_notes: { "en-US": notes },
    approval_notes:
      `Source archive: github-bookmarks-source-${version}.zip. ` +
      "Rebuild with Node.js 22+, npm ci, and npm run build (see SOURCE_BUILD.md). " +
      "Test on a public GitHub repository without signing in. " +
      "Bookmarks remain in browser-local storage; GitHub Enterprise access is optional and granted per HTTPS host.",
  },
};
await writeFile("release/amo-metadata.json", JSON.stringify(metadata, null, 2));

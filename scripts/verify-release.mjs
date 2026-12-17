import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import process from "node:process";

const manifest = JSON.parse(await readFile("manifest.json", "utf8"));
const pkg = JSON.parse(await readFile("package.json", "utf8"));
const version = manifest.version;
assert.match(version, /^\d+\.\d+\.\d+$/);
assert.equal(pkg.version, version, "package.json and manifest.json must agree");

const tag = process.argv[2];
if (tag) {
  assert.equal(
    tag,
    `v${version}`,
    "release tag must match the package version",
  );
}

console.log(`Verified release version ${version}${tag ? ` (${tag})` : ""}`);

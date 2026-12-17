import { readFile } from "node:fs/promises";
import process from "node:process";

const required = [
  "CWS_PUBLISHER_ID",
  "CWS_EXTENSION_ID",
  "CWS_ACCESS_TOKEN",
  "RELEASE_VERSION",
];
for (const name of required) {
  if (!process.env[name]) throw new Error(`${name} is required`);
}

const {
  CWS_PUBLISHER_ID,
  CWS_EXTENSION_ID,
  CWS_ACCESS_TOKEN,
  RELEASE_VERSION,
} = process.env;
if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(CWS_PUBLISHER_ID))
  throw new Error("CWS_PUBLISHER_ID must be a UUID");
if (!/^[a-p]{32}$/.test(CWS_EXTENSION_ID))
  throw new Error("CWS_EXTENSION_ID must be a Chrome extension ID");
if (!/^\d+\.\d+\.\d+$/.test(RELEASE_VERSION))
  throw new Error("RELEASE_VERSION must be a release version");
const name = `publishers/${CWS_PUBLISHER_ID}/items/${CWS_EXTENSION_ID}`;
const base = `https://chromewebstore.googleapis.com/v2/${name}`;
const headers = { Authorization: `Bearer ${CWS_ACCESS_TOKEN}` };

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { ...headers, ...options.headers },
  });
  const body = await response.text();
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw new Error(
      `Chrome Web Store returned non-JSON HTTP ${response.status}`,
    );
  }
  if (!response.ok) {
    throw new Error(
      `Chrome Web Store HTTP ${response.status}: ${data.error?.message ?? body}`,
    );
  }
  return data;
}

const zip = await readFile(
  `release/github-bookmarks-chrome-${RELEASE_VERSION}.zip`,
);
const upload = await request(
  `https://chromewebstore.googleapis.com/upload/v2/${name}:upload`,
  {
    method: "POST",
    headers: { "Content-Type": "application/zip" },
    body: zip,
  },
);
let state = upload.uploadState;
if (state === "IN_PROGRESS") {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10_000));
    const status = await request(`${base}:fetchStatus`);
    state = status.lastAsyncUploadState;
    if (state !== "IN_PROGRESS") break;
  }
}
if (state !== "SUCCEEDED") {
  throw new Error(
    `Chrome upload did not succeed (state: ${state ?? "unknown"})`,
  );
}
console.log(`Chrome package ${RELEASE_VERSION} uploaded`);

const publication = await request(`${base}:publish`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    publishType: "DEFAULT_PUBLISH",
    blockOnWarnings: true,
  }),
});
console.log(`Chrome submission state: ${publication.state}`);
if (publication.warningInfo?.warnings?.length) {
  console.log(JSON.stringify(publication.warningInfo.warnings));
}

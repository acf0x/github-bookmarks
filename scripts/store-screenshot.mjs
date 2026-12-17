import { chromium } from "playwright-core";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const profile = await mkdtemp(join(tmpdir(), "ghb-store-shot-"));
const extension = join(profile, "extension");
await cp(resolve("dist"), extension, { recursive: true });
const contentPath = join(extension, "content.js");
const content = await readFile(contentPath, "utf8");
await writeFile(
  contentPath,
  content.replace(
    'attachShadow({mode:"closed"})',
    'attachShadow({mode:"open"})',
  ),
);
const context = await chromium.launchPersistentContext(profile, {
  executablePath: chromium.executablePath(),
  headless: true,
  locale: "en-US",
  viewport: { width: 1280, height: 800 },
  args: [
    `--disable-extensions-except=${extension}`,
    `--load-extension=${extension}`,
  ],
});

try {
  const page = await context.newPage();
  await page.goto("https://github.com/microsoft/vscode", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.locator(".ghb-action").waitFor({ timeout: 30000 });
  await page.locator(".ghb-action").click();
  await page.locator("gh-bookmarks").locator(".edge-handle").click();
  await page.locator("gh-bookmarks").waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "screenshots/github-live.png" });
} finally {
  await context.close();
  await rm(profile, { recursive: true, force: true });
}

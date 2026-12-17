import { chromium } from "playwright-core";
import { readFile, writeFile, cp, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import assert from "node:assert/strict";

const profile = await mkdtemp(join(tmpdir(), "ghb-browser-"));
const extension = join(profile, "extension");
await cp(resolve("dist"), extension, { recursive: true });
const contentPath = join(extension, "content.js");
const content = await readFile(contentPath, "utf8");
// Expose the test copy's shadow tree to Playwright; production keeps it closed.
assert.equal(content.includes('attachShadow({mode:"closed"})'), true);
await writeFile(
  contentPath,
  content.replace(
    'attachShadow({mode:"closed"})',
    'attachShadow({mode:"open"})',
  ),
);
const manifestPath = join(extension, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
// The test profile grants one exact fixture host; the production manifest stays optional.
manifest.host_permissions.push("https://github.company.example/*");
await writeFile(manifestPath, JSON.stringify(manifest));
const context = await chromium.launchPersistentContext(profile, {
  executablePath: chromium.executablePath(),
  headless: true,
  locale: "en-US",
  viewport: { width: 1280, height: 800 },
  args: [
    "--lang=en-US",
    `--disable-extensions-except=${extension}`,
    `--load-extension=${extension}`,
  ],
});

try {
  const worker =
    context.serviceWorkers()[0] ??
    (await context.waitForEvent("serviceworker"));
  const extensionId = new URL(worker.url()).host;
  const repoHtml = await readFile("tests/fixtures/ghes-repo.html", "utf8");
  const fallbackHtml = await readFile(
    "tests/fixtures/ghes-repo-fallback.html",
    "utf8",
  );
  const orgHtml = await readFile("tests/fixtures/ghes-org.html", "utf8");
  const page = await context.newPage();
  await page.route("https://github.com/**", async (route) => {
    await route.fulfill({
      contentType: "text/html",
      body: /\/acme\/(tool|other)/.test(route.request().url())
        ? route.request().url().includes("/acme/other")
          ? repoHtml.replaceAll("acme / tool", "acme / other")
          : repoHtml
        : orgHtml,
    });
  });
  await page.goto("https://github.com/acme/tool");
  await page.locator("gh-bookmarks").waitFor();
  await page.locator(".ghb-action").waitFor();
  assert.equal(await page.locator(".ghb-action").count(), 1);
  await page.locator(".ghb-action").click();
  await page.waitForFunction(
    () =>
      document.querySelector(".ghb-action")?.getAttribute("aria-pressed") ===
      "true",
  );
  await page.locator("gh-bookmarks").locator(".edge-handle").click();
  await page.locator("gh-bookmarks").locator(".repo-link").waitFor();
  await page.waitForFunction(
    () =>
      getComputedStyle(
        document
          .querySelector("gh-bookmarks")
          .shadowRoot.querySelector(".panel"),
      ).transform === "matrix(1, 0, 0, 1, 0, 0)",
  );
  assert.match(
    await page.locator("gh-bookmarks").locator(".repo-link").innerText(),
    /acme \/ tool/,
  );
  await mkdir("screenshots", { recursive: true });
  await page.screenshot({ path: "screenshots/light.png", fullPage: false });
  await page.evaluate(() =>
    document.documentElement.setAttribute("data-color-mode", "dark"),
  );
  await page.waitForFunction(
    () =>
      document.querySelector("gh-bookmarks")?.getAttribute("data-theme") ===
      "dark",
  );
  await page.waitForFunction(
    () =>
      getComputedStyle(
        document
          .querySelector("gh-bookmarks")
          .shadowRoot.querySelector(".bookmark-row"),
      ).backgroundColor === "rgb(31, 35, 43)",
  );
  await page.screenshot({ path: "screenshots/dark.png", fullPage: false });

  const second = await context.newPage();
  await second.route("https://github.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: repoHtml }),
  );
  await second.goto("https://github.com/acme/tool");
  await second.locator(".ghb-action").waitFor();
  assert.equal(
    await second.locator(".ghb-action").getAttribute("aria-pressed"),
    "true",
  );
  await page.locator(".ghb-action").click();
  await second.waitForFunction(
    () =>
      document.querySelector(".ghb-action")?.getAttribute("aria-pressed") ===
      "false",
  );
  await page.locator(".ghb-action").click();
  await second.waitForFunction(
    () =>
      document.querySelector(".ghb-action")?.getAttribute("aria-pressed") ===
      "true",
  );
  await second.close();

  await page.evaluate(() => {
    history.pushState({}, "", "/acme/other");
    document.querySelector("main h1").textContent = "acme / other";
    document.querySelector("#repository-container-header h1").textContent =
      "acme / other";
    dispatchEvent(new Event("soft-nav:end"));
  });
  await page.waitForFunction(
    () =>
      document.querySelector(".ghb-action")?.getAttribute("aria-pressed") ===
      "false",
  );
  await page.evaluate(() => {
    document.querySelector("#repository-container-header").innerHTML =
      '<h1>acme / other</h1><ul class="pagehead-actions"><li><button>Star</button></li></ul>';
  });
  await page.locator(".ghb-action").waitFor();
  assert.equal(await page.locator(".ghb-action").count(), 1);
  await page.evaluate(() => {
    document.querySelector("#repository-container-header").innerHTML =
      "<h1>acme / other</h1><div>Repository actions unavailable</div>";
  });
  await page.locator("#repository-container-header .ghb-action").waitFor();
  assert.equal(await page.locator(".ghb-action").count(), 1);
  await page.locator(".ghb-action").click();
  await page.locator("gh-bookmarks").locator(".bookmark-row").last().waitFor();
  await page.evaluate(() => {
    history.pushState({}, "", "/acme/other/issues/1");
    dispatchEvent(new Event("soft-nav:end"));
  });
  await page.waitForFunction(() => !document.querySelector(".ghb-action"));
  assert.equal(await page.locator("gh-bookmarks").count(), 1);
  await page.evaluate(() => {
    document.querySelector("#repository-container-header").innerHTML =
      '<h1>acme / other</h1><ul class="pagehead-actions"><li><button>Star</button></li></ul>';
  });
  await page.locator("ul.pagehead-actions .ghb-action").waitFor();
  assert.equal(await page.locator(".ghb-action").count(), 1);
  await page.evaluate(() => {
    history.pushState({}, "", "/acme/projects");
    dispatchEvent(new Event("soft-nav:end"));
  });
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        ?.shadowRoot.querySelector(".add-current")?.hidden === true,
  );
  await page.evaluate(() => {
    history.pushState({}, "", "/acme/other");
    dispatchEvent(new Event("soft-nav:end"));
  });
  await page.locator(".ghb-action").waitFor();
  await page.evaluate(() => {
    document.head.insertAdjacentHTML(
      "beforeend",
      '<meta name="octolytics-dimension-repository_nwo" content="acme/other" />',
    );
    document.querySelector("#repository-container-header").remove();
    document.querySelector("main").replaceChildren();
  });
  await page.locator(".ghb-floating .ghb-action").waitFor();
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<header id="repository-container-header"><ul class="pagehead-actions"><li><button>Star</button></li></ul></header>',
    );
  });
  await page.locator("ul.pagehead-actions .ghb-action").waitFor();
  await page.waitForFunction(() => !document.querySelector(".ghb-floating"));
  assert.equal(await page.locator(".ghb-action").count(), 1);
  const search = page.locator("gh-bookmarks").locator('input[type="search"]');
  await search.fill("other");
  assert.equal(
    await page.locator("gh-bookmarks").locator(".bookmark-row:visible").count(),
    1,
  );
  await search.fill("");
  const otherRow = page
    .locator("gh-bookmarks")
    .locator(".bookmark-row")
    .filter({ hasText: "other" });
  await otherRow.hover();
  await otherRow.locator('[data-action="down"]').click();
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.querySelector(".bookmark-row .repo-link strong")
        ?.textContent === "acme / tool",
  );
  await page
    .locator("gh-bookmarks")
    .getByRole("button", { name: "Pin sidebar" })
    .click();
  assert.equal(
    await page.evaluate(() => document.documentElement.style.paddingRight),
    "320px",
  );
  await page
    .locator("gh-bookmarks")
    .getByRole("button", { name: "Move sidebar to left" })
    .click();
  assert.equal(
    await page.evaluate(() => document.documentElement.style.paddingLeft),
    "320px",
  );
  await page
    .locator("gh-bookmarks")
    .getByRole("separator", { name: "Resize bookmarks sidebar" })
    .press("ArrowRight");
  assert.equal(
    await page.evaluate(() => document.documentElement.style.paddingLeft),
    "336px",
  );
  assert.equal(
    await page
      .locator("gh-bookmarks")
      .getByRole("separator")
      .getAttribute("aria-valuenow"),
    "336",
  );
  await page
    .locator("gh-bookmarks")
    .getByRole("button", { name: "Close sidebar" })
    .click();
  assert.equal(
    await page.evaluate(() => document.documentElement.style.paddingLeft),
    "",
  );

  const bar = page.locator("gh-bookmarks");
  const edge = bar.locator(".edge-handle");
  const box = await edge.boundingBox();
  const viewport = page.viewportSize() ?? { width: 1280, height: 720 };
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(viewport.width - 8, box.y + 150, { steps: 8 });
  await page.mouse.up();
  await page.waitForFunction(
    () => document.querySelector("gh-bookmarks").dataset.side === "right",
  );
  assert.equal(await edge.count(), 1);
  assert.equal(
    await page.evaluate(
      () => document.querySelector("gh-bookmarks").dataset.open,
    ),
    "false",
  );
  const themeBefore = await page.evaluate(
    () => document.querySelector("gh-bookmarks").dataset.theme,
  );
  await edge.click();
  await page.addStyleTag({
    content: ":root{--bgColor-default:#ff0000;--fgColor-default:#00ff00}",
  });
  await bar.getByRole("button", { name: "Change theme" }).click();
  assert.notEqual(
    await page.evaluate(
      () => document.querySelector("gh-bookmarks").dataset.theme,
    ),
    themeBefore,
  );
  const panelBackground = () =>
    page.evaluate(
      () =>
        getComputedStyle(
          document
            .querySelector("gh-bookmarks")
            .shadowRoot.querySelector(".panel"),
        ).backgroundColor,
    );
  const palette = { dark: "rgb(22, 26, 34)", light: "rgb(246, 248, 250)" };
  assert.equal(
    await panelBackground(),
    themeBefore === "dark" ? palette.light : palette.dark,
  );
  const themeButton = bar.getByRole("button", { name: "Change theme" });
  const themeState = () =>
    page.evaluate(() => {
      const host = document.querySelector("gh-bookmarks");
      const button = host.shadowRoot.querySelector('[data-action="theme"]');
      return {
        theme: host.dataset.theme,
        pressed: button.getAttribute("aria-pressed"),
        moon: button
          .querySelector("path")
          .getAttribute("d")
          .startsWith("M13.5"),
        background: getComputedStyle(button).backgroundColor,
      };
    });
  const toggled = await themeState();
  assert.equal(toggled.pressed, null);
  assert.equal(toggled.moon, toggled.theme !== "dark");
  await themeButton.hover();
  assert.notEqual((await themeState()).background, "rgba(0, 0, 0, 0)");
  await themeButton.click();
  assert.equal(await panelBackground(), palette[themeBefore]);
  assert.equal((await themeState()).moon, themeBefore !== "dark");
  await bar.getByRole("button", { name: "Change theme" }).click();
  page.once("dialog", (dialog) => dialog.accept("Renamed repo"));
  await bar.locator(".bookmark-row").first().hover();
  await bar
    .getByRole("button", { name: /^Rename/ })
    .first()
    .click();
  await bar.locator(".repo-link strong", { hasText: "Renamed repo" }).waitFor();
  page.once("dialog", (dialog) => dialog.accept("Infra"));
  await bar.getByRole("button", { name: "Create folder" }).click();
  await bar.locator(".folder-toggle", { hasText: "Infra" }).waitFor();
  assert.equal(
    await bar.locator(".bookmark-row select").count(),
    0,
    "there is no folder selector in the row menu",
  );
  const infraHeader = bar.locator(".folder-header", { hasText: "Infra" });
  const firstName = bar.locator(".bookmark-row .repo-link strong").first();
  const nameBox = await firstName.boundingBox();
  const headerBox = await infraHeader.boundingBox();
  await page.mouse.move(nameBox.x + 6, nameBox.y + 4);
  await page.mouse.down();
  await page.mouse.move(nameBox.x + 12, nameBox.y + 10, { steps: 3 });
  await page.mouse.move(headerBox.x + 100, headerBox.y + headerBox.height / 2, {
    steps: 10,
  });
  await page.mouse.move(
    headerBox.x + 101,
    headerBox.y + headerBox.height / 2 + 1,
    { steps: 2 },
  );
  await page.waitForTimeout(120);
  await page.mouse.up();
  await bar.locator(".folder-items .bookmark-row").first().waitFor();
  await bar.locator(".folder-toggle", { hasText: "Infra" }).click();
  assert.equal(await bar.locator(".folder-items .bookmark-row").count(), 0);

  const rowBox = (name) =>
    bar
      .locator(".bookmark-row", { hasText: name })
      .first()
      .evaluate((row) => {
        const link = row.querySelector(".repo-link").getBoundingClientRect();
        const actions = row.querySelector(".row-actions");
        return {
          linkRight: link.right,
          rowRight: row.getBoundingClientRect().right,
          inFlow: getComputedStyle(actions).position,
          visible: getComputedStyle(actions).visibility,
        };
      });
  const idle = await rowBox("acme / other");
  assert.equal(idle.inFlow, "absolute");
  assert.equal(idle.visible, "hidden");
  assert.ok(
    idle.rowRight - idle.linkRight < 16,
    "name uses the full row when idle",
  );
  const hovered = bar.locator(".bookmark-row", { hasText: "acme / other" });
  await hovered.hover();
  assert.equal((await rowBox("acme / other")).visible, "visible");

  const folderPath = await bar
    .getByRole("button", { name: "Create folder" })
    .locator("path")
    .getAttribute("d");
  assert.match(folderPath, /^M2 4\.5A1\.5/);
  assert.match(folderPath, /M8 6\.9v3\.6M6\.2 8\.7h3\.6$/);

  page.once("dialog", (dialog) => dialog.accept("Second"));
  await bar.getByRole("button", { name: "Create folder" }).click();
  await bar.locator(".folder-toggle", { hasText: "Second" }).waitFor();
  const folderNames = () =>
    bar
      .locator(".folder-name")
      .evaluateAll((nodes) => nodes.map((node) => node.textContent));
  assert.deepEqual(await folderNames(), ["Infra", "Second"]);
  await bar
    .locator(".folder", { hasText: "Second" })
    .locator(".folder-header")
    .hover();
  await bar.getByRole("button", { name: "Move folder Second up" }).click();
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.querySelector(".folder-name").textContent === "Second",
  );
  assert.deepEqual(await folderNames(), ["Second", "Infra"]);
  await bar
    .locator(".folder", { hasText: "Infra" })
    .dragTo(bar.locator(".folder", { hasText: "Second" }));
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.querySelector(".folder-name").textContent === "Infra",
  );
  assert.deepEqual(await folderNames(), ["Infra", "Second"]);

  page.once("dialog", (dialog) => dialog.accept("Archive"));
  await bar
    .locator(".folder", { hasText: "Second" })
    .locator(".folder-header")
    .hover();
  await bar.getByRole("button", { name: "Rename folder Second" }).click();
  await bar.locator(".folder-name", { hasText: "Archive" }).waitFor();
  assert.deepEqual(await folderNames(), ["Infra", "Archive"]);

  const archive = bar.locator(".folder", { hasText: "Archive" });
  await archive.locator(".folder-header").hover();
  await archive
    .getByRole("button", { name: "Icon and color of folder Archive" })
    .click();
  const picker = bar.locator(".picker");
  await picker.waitFor();
  await picker.getByLabel("Search folder icons").fill("terraform");
  await picker
    .getByRole("button", { name: "brand-terraform", exact: true })
    .click();
  await picker.getByLabel("Search folder icons").fill("azure");
  await picker
    .getByRole("button", { name: "brand-azure", exact: true })
    .waitFor();
  await picker.getByLabel("Search folder icons").fill("cloud");
  await picker.getByRole("button", { name: "cloud", exact: true }).click();
  assert.equal(
    await picker
      .getByRole("tab", { name: "Icon" })
      .getAttribute("aria-selected"),
    "true",
  );
  assert.equal(await picker.locator(".color-area").isVisible(), false);
  await picker.getByRole("tab", { name: "Color" }).click();
  assert.equal(await picker.locator(".picker-grid").isVisible(), false);
  assert.equal(
    await picker.getByRole("button", { name: "Remove color" }).isDisabled(),
    true,
  );
  await picker.getByRole("button", { name: "Color #e5484d" }).click();
  assert.equal(
    await picker.getByRole("button", { name: "Remove color" }).isDisabled(),
    false,
  );
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.querySelectorAll(".folder")[1]
        .querySelector(".folder-glyph svg")?.style.color === "rgb(229, 72, 77)",
  );
  const cloudShape = await archive
    .locator(".folder-glyph svg")
    .evaluate((svg) => svg.innerHTML);
  assert.match(cloudShape, /<path/);
  assert.equal(
    await archive
      .locator(".folder-glyph svg")
      .evaluate((svg) => getComputedStyle(svg).transform),
    "none",
    "folder icon must not rotate with the chevron",
  );
  assert.equal(
    await archive.locator(".folder-glyph svg").getAttribute("viewBox"),
    "0 0 24 24",
  );
  const hexField = picker.getByLabel("Color (hex)");
  const channels = async () => {
    const hex = await hexField.inputValue();
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  const storedGlyphColor = (expected) =>
    page.waitForFunction(
      (value) =>
        document
          .querySelector("gh-bookmarks")
          .shadowRoot.querySelectorAll(".folder")[1]
          .querySelector(".folder-glyph svg")?.style.color === value,
      expected,
    );
  const area = picker.locator(".color-area");
  const areaBox = await area.boundingBox();
  // Stay clear of the 8px rounded corners, which do not receive pointer events.
  const inArea = (fx, fy) => [
    areaBox.x + Math.max(3, areaBox.width * fx),
    areaBox.y + Math.max(12, Math.min(areaBox.height - 3, areaBox.height * fy)),
  ];
  await page.mouse.click(...inArea(0, 0));
  let [r, g, b] = await channels();
  assert.ok(
    Math.max(r, g, b) - Math.min(r, g, b) <= 8 && Math.max(r, g, b) >= 0xd0,
    `left edge of the area is a light gray, got ${r},${g},${b}`,
  );
  await page.mouse.click(...inArea(0.5, 1));
  [r, g, b] = await channels();
  assert.ok(
    Math.max(r, g, b) <= 0x10,
    `bottom of the area is black, got ${r},${g},${b}`,
  );
  await page.mouse.click(areaBox.x + areaBox.width - 3, areaBox.y + 12);
  [r, g, b] = await channels();
  assert.ok(
    Math.max(r, g, b) >= 0xd0 && Math.min(r, g, b) <= 0x10,
    `right edge of the area is saturated, got ${r},${g},${b}`,
  );
  const hue = picker.locator(".hue-bar");
  const hueBox = await hue.boundingBox();
  await page.mouse.click(hueBox.x + 1, hueBox.y + hueBox.height / 2);
  [r, g, b] = await channels();
  assert.ok(
    r >= 0xd0 && g <= 0x20 && b <= 0x20,
    `hue 0 is red, got ${r},${g},${b}`,
  );
  await page.mouse.click(
    hueBox.x + hueBox.width * 0.667,
    hueBox.y + hueBox.height / 2,
  );
  [r, g, b] = await channels();
  assert.ok(
    b >= 0xd0 && r <= 0x20 && g <= 0x50,
    `hue 240 is blue, got ${r},${g},${b}`,
  );
  const beforeKeys = await hexField.inputValue();
  await picker.getByLabel("Hue").focus();
  await page.keyboard.press("ArrowRight");
  assert.notEqual(await hexField.inputValue(), beforeKeys, "hue keyboard step");
  const beforeArea = await hexField.inputValue();
  await area.focus();
  await page.keyboard.press("Shift+ArrowDown");
  assert.notEqual(
    await hexField.inputValue(),
    beforeArea,
    "area keyboard step",
  );
  await storedGlyphColor(`rgb(${(await channels()).join(", ")})`);

  await picker.getByLabel("Color (hex)").fill("zzz");
  assert.match(await picker.locator(".picker-hint").innerText(), /hex color/);
  await picker.getByLabel("Color (hex)").fill("#1F6FEB");
  await page.waitForFunction(
    () =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.querySelectorAll(".folder")[1]
        .querySelector(".folder-glyph svg")?.style.color ===
      "rgb(31, 111, 235)",
  );
  await page.keyboard.press("Escape");
  await picker.waitFor({ state: "detached" });
  const stored = await worker.evaluate(async () =>
    (await chrome.storage.local.get("folders")).folders.find(
      (folder) => folder.name === "Archive",
    ),
  );
  assert.equal(stored.icon, "cloud");
  assert.equal(stored.color, "#1f6feb");
  await archive.locator(".folder-header").hover();
  await archive
    .getByRole("button", { name: "Icon and color of folder Archive" })
    .click();
  await picker.waitFor();
  await picker.locator(".picker-grid").click({ position: { x: 4, y: 4 } });
  assert.equal(
    await picker.count(),
    1,
    "clicks inside the picker keep it open",
  );
  await page.mouse.click(300, 600);
  await picker.waitFor({ state: "detached" });
  await archive.locator(".folder-header").hover();
  await archive
    .getByRole("button", { name: "Icon and color of folder Archive" })
    .click();
  await bar.locator(".section-header h2").first().click();
  await picker.waitFor({ state: "detached" });
  await archive.locator(".folder-header").hover();
  await archive
    .getByRole("button", { name: "Icon and color of folder Archive" })
    .click();
  await bar.getByRole("tab", { name: "Color" }).click();
  assert.equal(
    await bar.getByLabel("Color (hex)").inputValue(),
    "#1f6feb",
    "reopening shows the stored color",
  );
  await bar.getByRole("button", { name: "Remove color" }).click();
  assert.equal(await bar.getByLabel("Color (hex)").inputValue(), "");
  assert.equal(
    await bar.getByRole("button", { name: "Remove color" }).isDisabled(),
    true,
  );
  await bar.getByRole("tab", { name: "Icon" }).click();
  await bar.getByRole("button", { name: "No icon" }).click();
  await page.keyboard.press("Escape");
  const cleared = await worker.evaluate(async () =>
    (await chrome.storage.local.get("folders")).folders.find(
      (folder) => folder.name === "Archive",
    ),
  );
  assert.equal(cleared.icon, undefined);
  assert.equal(cleared.color, undefined);

  const menuVisibility = () =>
    bar
      .locator(".folder-header .row-actions")
      .evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).visibility));
  const firstFolder = bar.locator(".folder-header").first();
  await firstFolder.hover();
  page.once("dialog", (dialog) => dialog.dismiss());
  await firstFolder.getByRole("button", { name: /^Rename folder/ }).click();
  await page.mouse.move(300, 600);
  assert.ok(
    (await menuVisibility()).every((value) => value === "hidden"),
    "a cancelled rename must not leave the folder menu open",
  );
  await firstFolder.hover();
  const firstUp = firstFolder.getByRole("button", {
    name: /^Move folder .* up$/,
  });
  assert.equal(await firstUp.getAttribute("aria-disabled"), "true");
  await firstUp.click({ force: true });
  await page.mouse.move(300, 600);
  assert.ok(
    (await menuVisibility()).every((value) => value === "hidden"),
    "a no-op move must not leave the folder menu open",
  );
  await bar.locator(".search input").focus();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const onToggle = await page.evaluate(() =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.activeElement?.classList.contains("folder-toggle"),
    );
    if (onToggle) break;
  }
  assert.equal(
    (await menuVisibility())[0],
    "visible",
    "keyboard focus shows the menu",
  );
  await page.keyboard.press("Tab");
  assert.match(
    await page.evaluate(() =>
      document
        .querySelector("gh-bookmarks")
        .shadowRoot.activeElement.getAttribute("aria-label"),
    ),
    /^Icon and color of folder/,
  );
  await page.keyboard.press("Escape");
  await bar.locator(".search input").focus();
  await page.mouse.click(300, 600);

  const arrow = () => bar.locator(".side-toggle path").getAttribute("d");
  const leftArrow = "M13 8H3m4-4L3 8l4 4";
  const rightArrow = "M3 8h10m-4-4 4 4-4 4";
  assert.equal(await arrow(), leftArrow);
  await bar.getByRole("button", { name: "Move sidebar to left" }).click();
  await page.waitForFunction(
    () => document.querySelector("gh-bookmarks").dataset.side === "left",
  );
  assert.equal(await arrow(), rightArrow);
  assert.equal(
    await bar.locator(".side-toggle").getAttribute("title"),
    "Move sidebar to right",
  );
  await bar.getByRole("button", { name: "Move sidebar to right" }).click();
  await page.waitForFunction(
    () => document.querySelector("gh-bookmarks").dataset.side === "right",
  );
  assert.equal(await arrow(), leftArrow);

  await bar.getByRole("button", { name: "Settings and data" }).click();
  const panelColor = () =>
    page.evaluate(() => {
      const host = document.querySelector("gh-bookmarks");
      return {
        theme: host.dataset.theme,
        color: getComputedStyle(host.shadowRoot.querySelector(".panel"))
          .backgroundColor,
      };
    });
  const expectPanel = async (theme, color) => {
    await page.waitForFunction(
      ([wantTheme, wantColor]) => {
        const host = document.querySelector("gh-bookmarks");
        return (
          host.dataset.theme === wantTheme &&
          getComputedStyle(host.shadowRoot.querySelector(".panel"))
            .backgroundColor === wantColor
        );
      },
      [theme, color],
    );
  };
  await bar.getByRole("button", { name: "Dark default" }).click();
  await expectPanel("dark", "rgb(3, 6, 10)");
  assert.equal(
    await bar
      .getByRole("button", { name: "Dark default" })
      .getAttribute("aria-pressed"),
    "true",
  );
  assert.equal(
    await bar
      .getByRole("button", { name: "Soft dark" })
      .getAttribute("aria-pressed"),
    "false",
  );
  await bar.getByRole("button", { name: "Soft dark" }).click();
  await expectPanel("dark", "rgb(22, 26, 34)");
  await bar.getByLabel("Custom color").fill("#102030");
  await expectPanel("dark", "rgb(16, 32, 48)");
  await bar.getByRole("button", { name: "Light default" }).click();
  await expectPanel("light", "rgb(246, 248, 250)");
  assert.equal((await panelColor()).theme, "light");
  await bar.getByLabel("Custom color").fill("#e8f0ff");
  await expectPanel("light", "rgb(232, 240, 255)");
  await bar.getByRole("button", { name: "Light default" }).click();
  await expectPanel("light", "rgb(246, 248, 250)");
  await bar.getByLabel("Interface language").selectOption("es");
  await bar.getByRole("button", { name: "Exportar JSON" }).waitFor();
  assert.equal(
    await bar.locator(".brand-text strong").innerText(),
    "Marcadores",
  );
  assert.match(
    await page.locator(".ghb-action").innerText(),
    /En favoritos|Añadir favorito/,
  );
  assert.equal(
    await page.evaluate(() =>
      document.querySelector("gh-bookmarks").getAttribute("lang"),
    ),
    "es",
  );
  await bar.getByRole("button", { name: "Volver a los marcadores" }).click();
  assert.equal(
    await bar.locator(".section-header h2").first().innerText(),
    "REPOSITORIOS GUARDADOS",
  );
  await bar.getByRole("button", { name: "Crear carpeta" }).waitFor();
  assert.match(
    await bar
      .locator('.bookmark-row [data-action="rename"]')
      .first()
      .getAttribute("aria-label"),
    /^Renombrar /,
  );
  await bar.getByRole("button", { name: "Ajustes y datos" }).click();
  const optionsEs = await context.newPage();
  await optionsEs.goto(`chrome-extension://${extensionId}/options.html`);
  await optionsEs
    .getByRole("heading", { name: "Hosts de Enterprise" })
    .waitFor();
  assert.equal(await optionsEs.locator("#language").inputValue(), "es");
  assert.equal(
    await optionsEs.title(),
    "GitHub Bookmarks · Hosts de Enterprise",
  );
  await optionsEs.close();
  await bar.getByLabel("Idioma de la interfaz").selectOption("en");
  await bar.getByRole("button", { name: "Export JSON" }).waitFor();
  assert.equal(
    await bar.locator(".brand-text strong").innerText(),
    "Bookmarks",
  );
  const editor = bar.getByLabel("Bookmarks as JSON");
  const exported = JSON.parse(await editor.inputValue());
  assert.equal(exported.version, 1);
  assert.equal(
    exported.bookmarks.some((item) => item.url.endsWith("/acme/tool")),
    true,
  );
  await editor.fill("{ not json");
  await bar.getByRole("button", { name: "Merge" }).click();
  assert.match(await bar.locator(".form-status").innerText(), /Invalid JSON/);
  await editor.fill(
    JSON.stringify([
      "https://github.com/acme/imported",
      { url: "https://github.com/acme/second", folder: "Imported" },
    ]),
  );
  await bar.getByRole("button", { name: "Merge" }).click();
  await bar.locator(".form-status", { hasText: "Merged" }).waitFor();
  const merged = JSON.parse(await editor.inputValue());
  assert.deepEqual(
    merged.bookmarks.map((item) => item.url.split("/").pop()).slice(-2),
    ["imported", "second"],
  );
  assert.equal(merged.folders.includes("Imported"), true);
  const download = page.waitForEvent("download");
  await bar.getByRole("button", { name: "Export JSON" }).click();
  assert.match(
    (await download).suggestedFilename(),
    /^github-bookmarks-.*\.json$/,
  );
  const [optionsTab] = await Promise.all([
    context.waitForEvent("page"),
    bar.getByRole("button", { name: "Manage Enterprise hosts" }).click(),
  ]);
  await optionsTab.waitForURL(`chrome-extension://${extensionId}/options.html`);
  await optionsTab.close();
  await bar.getByRole("button", { name: "Back to bookmarks" }).click();
  await bar.locator(".bookmark-row", { hasText: "acme / imported" }).waitFor();
  await bar.getByRole("button", { name: "Close sidebar" }).click();

  await page.reload();
  await page
    .locator("gh-bookmarks")
    .locator(".repo-link")
    .first()
    .waitFor({ state: "attached" });
  assert.equal(
    await page.locator(".ghb-action").getAttribute("aria-pressed"),
    "true",
  );
  await page.goto("https://github.com/acme/projects");
  await page.locator("gh-bookmarks").waitFor();
  assert.equal(await page.locator(".ghb-action").count(), 0);
  await page
    .locator("gh-bookmarks")
    .locator(".repo-link")
    .first()
    .waitFor({ state: "attached" });

  const options = await context.newPage();
  await options.goto(`chrome-extension://${extensionId}/options.html`);
  await options.locator("#host").waitFor();
  await options.getByRole("button", { name: "Dark default" }).click();
  await options
    .getByRole("button", { name: "Dark default" })
    .and(options.locator('[aria-pressed="true"]'))
    .waitFor();
  const storedBackground = await worker.evaluate(async () => {
    const { settings } = await chrome.storage.local.get("settings");
    return [settings.theme, settings.darkBackground];
  });
  assert.deepEqual(storedBackground, ["dark", "#03060a"]);
  await options.getByRole("button", { name: "Soft dark" }).click();
  await options
    .getByRole("button", { name: "Soft dark" })
    .and(options.locator('[aria-pressed="true"]'))
    .waitFor();
  const optionsDownload = options.waitForEvent("download");
  await options.locator("#export").click();
  assert.match((await optionsDownload).suggestedFilename(), /\.json$/);
  await options.locator("#backup-status", { hasText: "Exported" }).waitFor();
  await worker.evaluate(async () => {
    await chrome.storage.local.set({ hosts: ["github.company.example"] });
    await chrome.scripting.registerContentScripts([
      {
        id: "ghb-company-fixture",
        matches: ["https://github.company.example/*"],
        js: ["content.js"],
        runAt: "document_idle",
      },
    ]);
  });
  const enterprise = await context.newPage();
  await enterprise.route("https://github.company.example/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: route.request().url().includes("/acme/fallback")
        ? fallbackHtml
        : repoHtml,
    }),
  );
  await enterprise.goto("https://github.company.example/acme/tool");
  await enterprise.locator("gh-bookmarks").waitFor();
  await enterprise.locator(".ghb-action").waitFor();
  assert.equal(
    await enterprise.locator(".ghb-action").getAttribute("aria-pressed"),
    "false",
  );
  await enterprise.locator(".ghb-action").click();
  await enterprise.locator("gh-bookmarks").locator(".edge-handle").click();
  await enterprise
    .locator("gh-bookmarks")
    .locator(".bookmark-row")
    .filter({ hasText: "github.company.example" })
    .waitFor();
  await enterprise.goto("https://github.company.example/acme/fallback");
  await enterprise.locator("header .ghb-action").waitFor();
  await enterprise.close();

  // ---- moving and collapsing: real mouse drags on a known layout
  const repo = (name, folderId) => ({
    id: `https://github.com/acme/${name}`,
    origin: "https://github.com",
    owner: "acme",
    name,
    url: `https://github.com/acme/${name}`,
    addedAt: 1,
    ...(folderId ? { folderId } : {}),
  });
  const seed = (bookmarks) =>
    worker.evaluate(
      async (data) => {
        await chrome.storage.local.set(data);
      },
      {
        settings: {
          open: true,
          pinned: false,
          side: "right",
          width: 360,
          handleY: 40,
          theme: "light",
          language: "en",
        },
        folders: [
          { id: "f-a", name: "Alpha" },
          { id: "f-b", name: "Beta" },
        ],
        bookmarks,
      },
    );
  const order = async () => {
    const data = await worker.evaluate(() =>
      chrome.storage.local.get(["bookmarks", "folders"]),
    );
    return {
      folders: data.folders.map((folder) => folder.name),
      items: data.bookmarks.map(
        (item) => `${item.name}:${item.folderId?.replace("f-", "") ?? "-"}`,
      ),
    };
  };
  const dnd = await context.newPage();
  await dnd.route("https://github.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: repoHtml }),
  );
  await dnd.goto("https://github.com/acme/tool");
  const side = dnd.locator("gh-bookmarks");
  await side.waitFor();
  const panelOpen = () =>
    dnd.waitForFunction(
      () =>
        getComputedStyle(
          document
            .querySelector("gh-bookmarks")
            .shadowRoot.querySelector(".panel"),
        ).transform === "matrix(1, 0, 0, 1, 0, 0)",
    );
  const row = (name) =>
    side.locator(`.bookmark-row:has(a[href$="/acme/${name}"])`);
  const folderIds = { Alpha: "f-a", Beta: "f-b" };
  const folderBox = (name) =>
    side.locator(`.folder[data-id="folder:${folderIds[name]}"]`);
  const dropMark = async (name, expected) => {
    for (let i = 0; i < 40; i++) {
      const value = await row(name).getAttribute("data-drop");
      if (value === expected) return value;
      await dnd.waitForTimeout(50);
    }
    return row(name).getAttribute("data-drop");
  };
  const settled = async (expected) => {
    for (let i = 0; i < 40; i++) {
      const now = await order();
      if (JSON.stringify(now) === JSON.stringify(expected)) return now;
      await dnd.waitForTimeout(100);
    }
    return order();
  };

  // collapsed folders survive F5, a different repository, and other tabs
  await seed([
    repo("a1", "f-a"),
    repo("a2", "f-a"),
    repo("b1", "f-b"),
    repo("z1"),
  ]);
  await dnd.reload();
  await side.waitFor();
  await panelOpen();
  await folderBox("Alpha").locator(".folder-toggle").click();
  assert.equal(
    await folderBox("Alpha")
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "false",
  );
  assert.equal(await folderBox("Alpha").locator(".bookmark-row").count(), 0);
  const savedFolders = await worker.evaluate(
    async () => (await chrome.storage.local.get("folders")).folders,
  );
  assert.equal(savedFolders.find((f) => f.name === "Alpha").collapsed, true);
  assert.equal(
    savedFolders.find((f) => f.name === "Beta").collapsed,
    undefined,
  );
  await dnd.reload();
  await side.waitFor();
  await panelOpen();
  assert.equal(
    await folderBox("Alpha")
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "false",
    "collapsed folders stay collapsed after F5",
  );
  assert.equal(
    await folderBox("Beta")
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "true",
  );
  await dnd.goto("https://github.com/acme/other");
  await side.waitFor();
  await panelOpen();
  assert.equal(
    await folderBox("Alpha")
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "false",
    "collapsed folders stay collapsed on another repository",
  );
  const sibling = await context.newPage();
  await sibling.route("https://github.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: repoHtml }),
  );
  await sibling.goto("https://github.com/acme/tool");
  await sibling.locator("gh-bookmarks").waitFor();
  assert.equal(
    await sibling
      .locator("gh-bookmarks")
      .locator('.folder[data-id="folder:f-a"]')
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "false",
    "a second tab sees the same state",
  );
  await folderBox("Alpha").locator(".folder-toggle").click();
  await sibling
    .locator("gh-bookmarks")
    .locator('.folder[data-id="folder:f-a"]')
    .locator(".bookmark-row")
    .first()
    .waitFor();
  assert.equal(
    (
      await worker.evaluate(
        async () => (await chrome.storage.local.get("folders")).folders,
      )
    ).find((f) => f.name === "Alpha").collapsed,
    undefined,
    "expanding clears the flag",
  );
  await sibling.close();
  await dnd.goto("https://github.com/acme/tool");
  await side.waitFor();
  await panelOpen();

  // up/down stay inside the folder and say when they cannot move
  await seed([
    repo("a1", "f-a"),
    repo("b1", "f-b"),
    repo("a2", "f-a"),
    repo("z1"),
  ]);
  await row("a1").waitFor();
  await row("a1").hover();
  assert.equal(
    await row("a1")
      .getByRole("button", { name: "Move a1 up" })
      .getAttribute("aria-disabled"),
    "true",
  );
  assert.equal(
    await row("a1")
      .getByRole("button", { name: "Move a1 down" })
      .getAttribute("aria-disabled"),
    "false",
  );
  await row("a1").getByRole("button", { name: "Move a1 down" }).click();
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["b1:b", "a2:a", "a1:a", "z1:-"],
      })
    ).items,
    ["b1:b", "a2:a", "a1:a", "z1:-"],
    "down swaps with the next bookmark of the same folder, not with a neighbour in storage",
  );
  await row("a1").hover();
  assert.equal(
    await row("a1")
      .getByRole("button", { name: "Move a1 down" })
      .getAttribute("aria-disabled"),
    "true",
  );
  await row("z1").hover();
  for (const direction of ["up", "down"])
    assert.equal(
      await row("z1")
        .getByRole("button", { name: `Move z1 ${direction}` })
        .getAttribute("aria-disabled"),
      "true",
      "a lone bookmark cannot move in either direction",
    );

  // drag a bookmark before another one: the target shows where it lands
  await seed([
    repo("a1", "f-a"),
    repo("a2", "f-a"),
    repo("b1", "f-b"),
    repo("z1"),
  ]);
  await row("a2").waitFor();
  const a2Box = await row("a2").boundingBox();
  await row("a1").locator(".grip").hover();
  await dnd.mouse.down();
  const dragTo = async (x, y) => {
    await dnd.mouse.move(x, y, { steps: 6 });
    await dnd.mouse.move(x + 1, y + 1, { steps: 2 });
  };
  await dragTo(a2Box.x + a2Box.width / 2, a2Box.y + a2Box.height - 4);
  assert.equal(
    await dropMark("a2", "after"),
    "after",
    "lower half marks after",
  );
  assert.equal(
    await row("a1")
      .locator(".row-actions")
      .evaluate((node) => getComputedStyle(node).visibility),
    "hidden",
    "the hover menu does not cover the row being dragged",
  );
  await dragTo(a2Box.x + a2Box.width / 2, a2Box.y + 4);
  assert.equal(
    await dropMark("a2", null),
    null,
    "no line where dropping would change nothing",
  );
  assert.equal(
    await dnd.evaluate(
      () =>
        document
          .querySelector("gh-bookmarks")
          .shadowRoot.querySelectorAll("[data-drop]").length,
    ),
    0,
    "no marker anywhere for a no-op position",
  );
  await dnd.mouse.up();
  assert.equal(await dropMark("a2", null), null, "marker is cleared on drop");
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a1:a", "a2:a", "b1:b", "z1:-"],
      })
    ).items,
    ["a1:a", "a2:a", "b1:b", "z1:-"],
    "dropping a1 before a2 keeps the order",
  );
  const a1Box = await row("a1").boundingBox();
  await row("a2").locator(".grip").hover();
  await dnd.mouse.down();
  await dragTo(a1Box.x + a1Box.width / 2, a1Box.y + 4);
  assert.equal(
    await dropMark("a1", "before"),
    "before",
    "upper half of a row above the dragged one marks before",
  );
  await dnd.mouse.up();
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a2:a", "a1:a", "b1:b", "z1:-"],
      })
    ).items,
    ["a2:a", "a1:a", "b1:b", "z1:-"],
    "dropping on the upper half puts it before",
  );

  // across folders, onto a folder header, and out of any folder
  await row("z1")
    .locator(".grip")
    .dragTo(folderBox("Beta").locator(".folder-header"), {
      targetPosition: { x: 80, y: 6 },
    });
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a2:a", "a1:a", "z1:b", "b1:b"],
      })
    ).items,
    ["a2:a", "a1:a", "z1:b", "b1:b"],
    "dropping on a folder header puts it first inside",
  );
  const gripBox = await row("a1").locator(".grip").boundingBox();
  assert.equal(
    await side.locator(".drop-end").isVisible(),
    false,
    "the take-out zone is hidden until something is dragged",
  );
  await row("a1").locator(".grip").hover();
  await dnd.mouse.down();
  await dnd.mouse.move(gripBox.x + 4, gripBox.y + 14, { steps: 4 });
  await side.locator(".drop-end").waitFor({ state: "visible" });
  const endBox = await side.locator(".drop-end").boundingBox();
  await dragTo(endBox.x + endBox.width / 2, endBox.y + endBox.height / 2);
  assert.equal(
    await side.locator(".drop-end").getAttribute("data-drop"),
    "end",
    "the take-out zone is highlighted while hovered",
  );
  await dnd.mouse.up();
  assert.equal(await side.locator(".drop-end").isVisible(), false);
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a2:a", "z1:b", "b1:b", "a1:-"],
      })
    ).items,
    ["a2:a", "z1:b", "b1:b", "a1:-"],
    "dropping on the bottom zone takes it out of its folder",
  );
  await row("a1")
    .locator(".grip")
    .dragTo(row("b1"), { targetPosition: { x: 60, y: 40 } });
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a2:a", "z1:b", "b1:b", "a1:b"],
      })
    ).items,
    ["a2:a", "z1:b", "b1:b", "a1:b"],
    "dropping below a bookmark in another folder moves it there, after it",
  );

  // folders: drag before/after and the buttons
  await folderBox("Beta")
    .locator(".folder-header > .grip")
    .dragTo(folderBox("Alpha").locator(".folder-header"), {
      targetPosition: { x: 80, y: 3 },
    });
  assert.deepEqual(
    (
      await settled({
        folders: ["Beta", "Alpha"],
        items: (await order()).items,
      })
    ).folders,
    ["Beta", "Alpha"],
  );
  assert.equal(
    await folderBox("Beta")
      .locator(".folder-toggle")
      .getAttribute("aria-expanded"),
    "true",
  );
  await folderBox("Beta").locator(".folder-header").hover();
  assert.equal(
    await side
      .getByRole("button", { name: "Move folder Beta up" })
      .getAttribute("aria-disabled"),
    "true",
  );
  await side.getByRole("button", { name: "Move folder Beta down" }).click();
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: (await order()).items,
      })
    ).folders,
    ["Alpha", "Beta"],
  );
  // grabbing by the repository name (a link) works like grabbing the grip, and
  // dropping in the gap or margin between rows lands on the nearest row
  const loose = [
    repo("a1", "f-a"),
    repo("a2", "f-a"),
    repo("a3", "f-a"),
    repo("b1", "f-b"),
    repo("x1"),
    repo("x2"),
    repo("x3"),
  ];
  const grabName = (name) => row(name).locator(".repo-link strong");
  const dragFromName = async (name, point) => {
    const box = await grabName(name).boundingBox();
    await dnd.mouse.move(box.x + 6, box.y + 4);
    await dnd.mouse.down();
    await dnd.mouse.move(box.x + 12, box.y + 10, { steps: 3 });
    await dnd.waitForTimeout(80);
    const [x, y] = await point();
    await dnd.mouse.move(x, y, { steps: 10 });
    await dnd.mouse.move(x + 1, y, { steps: 2 });
    await dnd.waitForTimeout(120);
  };
  const below = (name, gap) => async () => {
    const box = await row(name).boundingBox();
    return [box.x + box.width / 2, box.y + box.height + gap];
  };
  await seed(loose);
  await row("a1").waitFor();
  await dragFromName("a1", below("a2", 1));
  assert.equal(
    await dropMark("a2", "after"),
    "after",
    "the gap under a row marks that row, not the whole folder",
  );
  await dnd.mouse.up();
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a2:a", "a1:a", "a3:a", "b1:b", "x1:-", "x2:-", "x3:-"],
      })
    ).items,
    ["a2:a", "a1:a", "a3:a", "b1:b", "x1:-", "x2:-", "x3:-"],
    "dropping in the gap below a2 puts a1 right after it",
  );
  await seed(loose);
  await row("x1").waitFor();
  await dragFromName("x3", below("x1", 2));
  await dnd.mouse.up();
  assert.deepEqual(
    (
      await settled({
        folders: ["Alpha", "Beta"],
        items: ["a1:a", "a2:a", "a3:a", "b1:b", "x1:-", "x3:-", "x2:-"],
      })
    ).items,
    ["a1:a", "a2:a", "a3:a", "b1:b", "x1:-", "x3:-", "x2:-"],
    "dropping in the gap below an unfiled row lands there, not in the bottom zone",
  );

  // a long list scrolls itself while dragging near its edge, and the last row
  // can be reached
  const long = Array.from({ length: 24 }, (_, index) =>
    repo(`r${String(index + 1).padStart(2, "0")}`),
  );
  await seed(long);
  await row("r01").waitFor();
  const list = side.locator(".bookmark-list");
  assert.equal(
    await list.evaluate((node) => node.scrollHeight > node.clientHeight),
    true,
    "the long list scrolls",
  );
  const listBox = await list.boundingBox();
  const start = await grabName("r01").boundingBox();
  await dnd.mouse.move(start.x + 6, start.y + 4);
  await dnd.mouse.down();
  await dnd.mouse.move(start.x + 12, start.y + 10, { steps: 3 });
  await dnd.mouse.move(listBox.x + 120, listBox.y + listBox.height - 10, {
    steps: 8,
  });
  for (let i = 0; i < 40; i++) {
    await dnd.mouse.move(
      listBox.x + 120 + (i % 2),
      listBox.y + listBox.height - 8,
    );
    await dnd.waitForTimeout(60);
    const atEnd = await list.evaluate(
      (node) => node.scrollTop + node.clientHeight >= node.scrollHeight - 2,
    );
    if (atEnd) break;
  }
  assert.ok(
    (await list.evaluate((node) => node.scrollTop)) > 200,
    "dragging near the bottom edge scrolls the list",
  );
  await dnd.mouse.up();
  const ordered = await worker.evaluate(async () =>
    (await chrome.storage.local.get("bookmarks")).bookmarks.map((b) => b.name),
  );
  assert.equal(
    ordered[ordered.length - 1],
    "r01",
    `dropping at the bottom edge of a scrolled list puts it last, got ${ordered.slice(-3)}`,
  );
  assert.equal(ordered.length, 24);
  await list.evaluate((node) => {
    node.scrollTop = node.scrollHeight;
  });
  const lastBox = await grabName("r01").boundingBox();
  await dnd.mouse.move(lastBox.x + 6, lastBox.y + 4);
  await dnd.mouse.down();
  await dnd.mouse.move(lastBox.x + 12, lastBox.y + 10, { steps: 3 });
  await dnd.mouse.move(listBox.x + 120, listBox.y + 10, { steps: 8 });
  for (let i = 0; i < 60; i++) {
    await dnd.mouse.move(listBox.x + 120 + (i % 2), listBox.y + 8);
    await dnd.waitForTimeout(60);
    if ((await list.evaluate((node) => node.scrollTop)) === 0) break;
  }
  assert.equal(
    await list.evaluate((node) => node.scrollTop),
    0,
    "dragging near the top edge scrolls back up",
  );
  await dnd.mouse.up();
  const top = await worker.evaluate(async () => {
    const { bookmarks } = await chrome.storage.local.get("bookmarks");
    const found = bookmarks.find((b) => b.name === "r01");
    return { folderId: found?.folderId, total: bookmarks.length };
  });
  assert.equal(top.total, 24);
  assert.equal(
    top.folderId,
    "f-a",
    "the top edge of the list is the first folder's header, so dropping there files it inside that folder",
  );

  // the name is a link: dragging it must not carry link data, which browsers
  // such as Comet read as "open in split view"; and the hover menu must stay
  // small enough to leave the name clickable in a narrow panel
  await seed([repo("one"), repo("two")]);
  await row("one").waitFor();
  assert.equal(
    await grabName("one").evaluate((node) => node.closest("a").draggable),
    false,
    "the repository link is not draggable on its own",
  );
  const sampleTypes = () =>
    dnd.evaluate(() => {
      const root = document.querySelector("gh-bookmarks").shadowRoot;
      window.__drag = { start: null, over: [] };
      root.addEventListener(
        "dragstart",
        (event) => {
          window.__drag.start = {
            target: event.target.tagName,
            types: Array.from(event.dataTransfer.types),
          };
        },
        true,
      );
      root.addEventListener(
        "dragover",
        (event) => {
          if (window.__drag.over.length < 4)
            window.__drag.over.push(Array.from(event.dataTransfer.types));
        },
        true,
      );
    });
  await sampleTypes();
  for (const part of [".repo-link strong", ".repo-link small"]) {
    await dnd.evaluate(() => {
      window.__drag.start = null;
      window.__drag.over = [];
    });
    const from = await row("one").locator(part).boundingBox();
    const to = await row("two").boundingBox();
    await dnd.mouse.move(from.x + 4, from.y + 3);
    await dnd.mouse.down();
    await dnd.mouse.move(from.x + 10, from.y + 9, { steps: 3 });
    await dnd.mouse.move(to.x + 100, to.y + to.height - 5, { steps: 8 });
    await dnd.mouse.move(to.x + 101, to.y + to.height - 4, { steps: 2 });
    await dnd.waitForTimeout(120);
    const seen = await dnd.evaluate(() => window.__drag);
    await dnd.mouse.up();
    assert.equal(seen.start.target, "LI", `${part}: the row starts the drag`);
    for (const types of [seen.start.types, ...seen.over])
      for (const link of ["text/uri-list", "text/html", "text/x-moz-url"])
        assert.equal(
          types.includes(link),
          false,
          `${part}: a drag from the name must not carry ${link}, got ${types}`,
        );
    assert.ok(
      seen.over.some((types) =>
        types.includes("application/x-github-bookmarks"),
      ),
      `${part}: the drag still carries its own data`,
    );
    await seed([repo("one"), repo("two")]);
    await dnd.reload();
    await side.waitFor();
    await panelOpen();
    await sampleTypes();
  }
  const navigated = dnd
    .waitForURL("**/acme/two", { timeout: 4000 })
    .then(() => true)
    .catch(() => false);
  await grabName("two").click();
  assert.equal(
    await navigated,
    true,
    "clicking the name still opens the repository",
  );
  await dnd.goto("https://github.com/acme/tool");
  await side.waitFor();

  for (const width of [260, 420]) {
    await worker.evaluate(async (panelWidth) => {
      const { settings } = await chrome.storage.local.get("settings");
      await chrome.storage.local.set({
        settings: { ...settings, width: panelWidth },
      });
    }, width);
    await seed([repo("iac-live-uk-corpo-azure", "f-a"), repo("short")]);
    await worker.evaluate(async (panelWidth) => {
      const { settings } = await chrome.storage.local.get("settings");
      await chrome.storage.local.set({
        settings: { ...settings, width: panelWidth },
      });
    }, width);
    await dnd.reload();
    await side.waitFor();
    await panelOpen();
    const target = row("iac-live-uk-corpo-azure");
    await target.hover();
    const metrics = await target.evaluate((node) => {
      const menu = node.querySelector(".row-actions").getBoundingClientRect();
      const link = node.querySelector(".repo-link").getBoundingClientRect();
      const box = node.getBoundingClientRect();
      return {
        buttons: Array.from(node.querySelectorAll(".row-actions button")).map(
          (button) => button.dataset.action,
        ),
        selects: node.querySelectorAll("select").length,
        menuWidth: menu.width,
        menuHeight: menu.height,
        rowHeight: box.height,
        free: menu.left - link.left,
        clickable: !!document
          .querySelector("gh-bookmarks")
          .shadowRoot.elementFromPoint(
            link.left + 20,
            link.top + link.height / 2,
          )
          ?.closest(".repo-link"),
      };
    });
    assert.ok(
      metrics.menuWidth <= 120,
      `${width}px panel: menu is ${metrics.menuWidth}px wide`,
    );
    assert.ok(
      metrics.menuHeight <= 40 && metrics.menuHeight < metrics.rowHeight,
      `${width}px panel: the menu is one short row, got ${metrics.menuHeight}px`,
    );
    assert.deepEqual(
      metrics.buttons,
      ["rename", "up", "down", "remove"],
      "the row menu has rename, up, down and remove, and nothing else",
    );
    assert.equal(metrics.selects, 0, "no folder selector in the row menu");
    assert.ok(
      metrics.free >= 80,
      `${width}px panel: ${metrics.free}px of the name stay free`,
    );
    assert.ok(
      metrics.clickable,
      "the start of the name is not covered by the menu",
    );
  }
  await worker.evaluate(async () => {
    const { settings } = await chrome.storage.local.get("settings");
    await chrome.storage.local.set({ settings: { ...settings, width: 360 } });
  });

  await dnd.close();
  await seed([]);

  console.log(
    "Browser checks passed: button, sidebar, persistence, themes, org pages, Enterprise fixture.",
  );
} finally {
  await context.close();
  await rm(profile, { recursive: true, force: true });
}

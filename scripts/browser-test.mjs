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
      ).backgroundColor === "rgb(21, 27, 35)",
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
  const palette = { dark: "rgb(1, 4, 9)", light: "rgb(255, 255, 255)" };
  assert.equal(
    await panelBackground(),
    themeBefore === "dark" ? palette.light : palette.dark,
  );
  await bar.getByRole("button", { name: "Change theme" }).click();
  assert.equal(await panelBackground(), palette[themeBefore]);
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
  await bar.locator(".bookmark-row").first().hover();
  await bar
    .locator(".bookmark-row select")
    .first()
    .selectOption({ label: "Infra" });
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
  await firstFolder
    .getByRole("button", { name: /^Move folder .* up$/ })
    .click();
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
      .locator(".bookmark-row select")
      .first()
      .getAttribute("aria-label"),
    /^Carpeta de /,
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
  console.log(
    "Browser checks passed: button, sidebar, persistence, themes, org pages, Enterprise fixture.",
  );
} finally {
  await context.close();
  await rm(profile, { recursive: true, force: true });
}

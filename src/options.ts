import { normalizeHostname } from "./domain";
import { hostPattern } from "./hosts";
import { BACKGROUND_PRESETS, toneOf } from "./background-color";
import { send } from "./client";
import type { Settings, State } from "./domain";
import { MAX_IMPORT_CHARS, formatBackup } from "./transfer";
import type { ImportMode } from "./transfer";
import { downloadText, pickTextFile } from "./ui";
import {
  count,
  errorText,
  resolveLanguage,
  t,
  type Key,
  type Params,
} from "./i18n";

const form = document.querySelector<HTMLFormElement>("#host-form")!;
const input = document.querySelector<HTMLInputElement>("#host")!;
const list = document.querySelector<HTMLUListElement>("#hosts")!;
const status = document.querySelector<HTMLElement>("#status")!;
const backupStatus = document.querySelector<HTMLElement>("#backup-status")!;
const languageSelect = document.querySelector<HTMLSelectElement>("#language")!;

const bgPicker = document.querySelector<HTMLElement>("#bg-picker")!;

let language = resolveLanguage("auto");
const tr = (key: Key, params?: Params) => t(language, key, params);

function translatePage(): void {
  document.documentElement.lang = language;
  for (const element of Array.from(
    document.querySelectorAll<HTMLElement>("[data-i18n]"),
  )) {
    const text = tr(element.dataset.i18n as Key);
    if (element instanceof HTMLTitleElement) document.title = text;
    else element.textContent = text;
  }
  for (const element of Array.from(
    document.querySelectorAll<HTMLElement>("[data-i18n-label]"),
  ))
    element.setAttribute("aria-label", tr(element.dataset.i18nLabel as Key));
  for (const element of Array.from(
    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]"),
  ))
    element.placeholder = tr(element.dataset.i18nPlaceholder as Key);
  const options: [string, Key][] = [
    ["auto", "languageAuto"],
    ["en", "languageEn"],
    ["es", "languageEs"],
  ];
  for (const [value, key] of options) {
    const option = languageSelect.querySelector<HTMLOptionElement>(
      `option[value="${value}"]`,
    );
    if (option) option.textContent = tr(key);
  }
}

function renderBackground(settings: Settings): void {
  const tone =
    settings.theme === "auto"
      ? matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : settings.theme;
  const current =
    tone === "dark" ? settings.darkBackground : settings.lightBackground;
  const choose = (hex: string): Promise<unknown> =>
    send({
      type: "settings",
      patch: {
        theme: toneOf(hex),
        ...(toneOf(hex) === "dark"
          ? { darkBackground: hex }
          : { lightBackground: hex }),
      },
    })
      .then(() => render())
      .catch((error) => {
        status.textContent = errorText(language, error);
      });
  bgPicker.replaceChildren();
  for (const preset of BACKGROUND_PRESETS) {
    const element = document.createElement("button");
    element.type = "button";
    element.setAttribute("aria-pressed", String(preset.hex === current));
    const dot = document.createElement("span");
    dot.className = "bg-dot";
    dot.style.background = preset.hex;
    element.append(dot, document.createTextNode(tr(preset.key)));
    element.addEventListener("click", () => void choose(preset.hex));
    bgPicker.append(element);
  }
  const custom = document.createElement("label");
  const input = document.createElement("input");
  input.type = "color";
  input.value = current;
  input.addEventListener("change", () => void choose(input.value));
  custom.append(input, document.createTextNode(tr("bgCustom")));
  bgPicker.append(custom);
}

async function render(): Promise<void> {
  const state = await send<State>({ type: "state" });
  language = resolveLanguage(state.settings.language);
  languageSelect.value = state.settings.language;
  translatePage();
  renderBackground(state.settings);
  list.replaceChildren();
  for (const host of state.hosts) {
    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = host;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = tr("removeHost");
    remove.setAttribute("aria-label", tr("removeHostLabel", { host }));
    remove.addEventListener("click", async () => {
      try {
        await send({ type: "remove-host", host });
        status.textContent = tr("hostRemoved", { host });
        await render();
      } catch (error) {
        status.textContent = errorText(language, error);
      }
    });
    row.append(name, remove);
    list.append(row);
  }
  if (!state.hosts.length) {
    const empty = document.createElement("li");
    empty.textContent = tr("noHosts");
    list.append(empty);
  }
}

languageSelect.addEventListener("change", async () => {
  try {
    await send({
      type: "settings",
      patch: { language: languageSelect.value as Settings["language"] },
    });
    status.textContent = "";
    backupStatus.textContent = "";
    await render();
  } catch (error) {
    status.textContent = errorText(language, error);
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const host = normalizeHostname(input.value);
  if (!host) {
    status.textContent = tr("hostInvalid");
    return;
  }
  try {
    // This call must be made directly inside the submit gesture before any await.
    const granted = await chrome.permissions.request({
      origins: [hostPattern(host)],
    });
    if (!granted) {
      status.textContent = tr("accessDenied");
      return;
    }
    await send({ type: "add-host", host });
    input.value = "";
    status.textContent = tr("hostAdded", { host });
    await render();
  } catch (error) {
    status.textContent = errorText(language, error);
  }
});

void render().catch((error) => {
  status.textContent = errorText(language, error);
});

document.querySelector("#export")!.addEventListener("click", async () => {
  try {
    const state = await send<State>({ type: "state" });
    downloadText(
      document.body,
      `github-bookmarks-${new Date().toISOString().slice(0, 10)}.json`,
      formatBackup(state.bookmarks, state.folders),
    );
    backupStatus.textContent = tr("exported", {
      items: count(language, "bookmark", state.bookmarks.length),
    });
  } catch (error) {
    backupStatus.textContent = errorText(language, error);
  }
});

async function importFile(mode: ImportMode): Promise<void> {
  try {
    const file = await pickTextFile(document.body);
    if (!file) return;
    if (file.size > MAX_IMPORT_CHARS * 2) {
      backupStatus.textContent = tr("fileTooLarge");
      return;
    }
    if (
      mode === "replace" &&
      !confirm(tr("confirmReplaceFile", { name: file.name }))
    )
      return;
    const result = await send<{ bookmarks: number; folders: number }>({
      type: "import",
      json: await file.text(),
      mode,
    });
    backupStatus.textContent = tr(mode === "merge" ? "merged" : "imported", {
      bookmarks: count(language, "bookmark", result.bookmarks),
      folders: count(language, "folder", result.folders),
    });
  } catch (error) {
    backupStatus.textContent = errorText(language, error);
  }
}

document
  .querySelector("#import-merge")!
  .addEventListener("click", () => void importFile("merge"));
document
  .querySelector("#import-replace")!
  .addEventListener("click", () => void importFile("replace"));

import { FOLDER_ICONS, ICON_GROUPS, type IconGroup } from "./folder-icons";
import { normalizeColor, type Folder } from "./domain";
import { hexToHsv, hsvToHex, hueColor, type Hsv } from "./color";
import { t, type Key, type Language } from "./i18n";
import { button, glyph, icon } from "./ui";

export const COLOR_PRESETS: { name: string; value: string }[] = [
  { name: "Red", value: "#e5484d" },
  { name: "Orange", value: "#f76b15" },
  { name: "Amber", value: "#e5a800" },
  { name: "Green", value: "#30a46c" },
  { name: "Teal", value: "#12a594" },
  { name: "Blue", value: "#0969da" },
  { name: "Purple", value: "#8e4ec6" },
  { name: "Pink", value: "#d6409f" },
  { name: "Gray", value: "#8b949e" },
];

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export interface PickerResult {
  icon: string | null;
  color: string | null;
}

export function folderGlyph(folder: Folder, size = 16): SVGSVGElement {
  const entry = folder.icon ? FOLDER_ICONS[folder.icon] : undefined;
  const svg = entry ? glyph(entry.body, size) : icon("folder", size);
  if (folder.color) svg.style.color = folder.color;
  return svg;
}

export function openFolderPicker(options: {
  parent: ParentNode;
  folder: Folder;
  lang: Language;
  onChange: (value: PickerResult) => void;
  onClose: (restoreFocus: boolean) => void;
}): HTMLElement {
  const { folder, lang } = options;
  const tr = (key: Key, params?: Record<string, string | number>) =>
    t(lang, key, params);
  let chosenIcon: string | null = folder.icon ?? null;
  let chosenColor: string | null = folder.color ?? null;
  let hsv: Hsv = hexToHsv(chosenColor ?? "#0969da");

  const dialog = document.createElement("div");
  dialog.className = "picker";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-label", tr("iconPickerTitle"));

  const emit = () => options.onChange({ icon: chosenIcon, color: chosenColor });

  const header = document.createElement("div");
  header.className = "picker-header";
  const preview = document.createElement("span");
  preview.className = "picker-preview";
  preview.append(icon("folder", 22));
  const title = document.createElement("strong");
  title.textContent = folder.name;
  const close = button(tr("done"), "close");
  close.addEventListener("click", (event) =>
    options.onClose(event.detail === 0),
  );
  header.append(preview, title, close);

  const tabs = document.createElement("div");
  tabs.className = "picker-tabs";
  tabs.setAttribute("role", "tablist");
  const tabIcon = document.createElement("button");
  const tabColor = document.createElement("button");
  for (const [tab, key] of [
    [tabIcon, "tabIcon"],
    [tabColor, "tabColor"],
  ] as const) {
    tab.type = "button";
    tab.className = "picker-tab";
    tab.setAttribute("role", "tab");
    tab.textContent = tr(key);
    tabs.append(tab);
  }

  const iconPane = document.createElement("div");
  iconPane.className = "picker-pane";
  iconPane.setAttribute("role", "tabpanel");
  const search = document.createElement("input");
  search.type = "search";
  search.className = "picker-search";
  search.placeholder = tr("iconSearch");
  search.setAttribute("aria-label", tr("iconSearchLabel"));
  const grid = document.createElement("div");
  grid.className = "picker-grid";
  iconPane.append(search, grid);

  const colorPane = document.createElement("div");
  colorPane.className = "picker-pane";
  colorPane.setAttribute("role", "tabpanel");

  const area = document.createElement("div");
  area.className = "color-area";
  area.tabIndex = 0;
  area.setAttribute("role", "slider");
  area.setAttribute("aria-label", tr("colorAreaLabel"));
  const areaThumb = document.createElement("span");
  areaThumb.className = "color-thumb";
  area.append(areaThumb);

  const hueBar = document.createElement("div");
  hueBar.className = "hue-bar";
  hueBar.tabIndex = 0;
  hueBar.setAttribute("role", "slider");
  hueBar.setAttribute("aria-label", tr("colorHueLabel"));
  hueBar.setAttribute("aria-valuemin", "0");
  hueBar.setAttribute("aria-valuemax", "360");
  const hueThumb = document.createElement("span");
  hueThumb.className = "color-thumb";
  hueBar.append(hueThumb);

  const swatches = document.createElement("div");
  swatches.className = "swatches";

  const hexRow = document.createElement("div");
  hexRow.className = "hex-row";
  const chip = document.createElement("span");
  chip.className = "color-chip";
  const custom = document.createElement("input");
  custom.type = "text";
  custom.className = "picker-hex";
  custom.maxLength = 7;
  custom.placeholder = "#1f6feb";
  custom.spellcheck = false;
  custom.setAttribute("aria-label", tr("colorCustomLabel"));
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "text-button color-clear";
  clear.title = tr("colorClearHint");
  const clearText = document.createElement("span");
  clearText.textContent = tr("colorClear");
  clear.append(icon("close", 14), clearText);
  hexRow.append(chip, custom, clear);

  const status = document.createElement("span");
  status.className = "picker-hint";
  status.setAttribute("role", "status");
  colorPane.append(area, hueBar, swatches, hexRow, status);

  const panes = new Map<HTMLButtonElement, HTMLElement>([
    [tabIcon, iconPane],
    [tabColor, colorPane],
  ]);
  const select = (active: HTMLButtonElement) => {
    for (const [tab, pane] of panes) {
      const on = tab === active;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      pane.hidden = !on;
    }
  };
  tabIcon.addEventListener("click", () => select(tabIcon));
  tabColor.addEventListener("click", () => select(tabColor));
  tabs.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = event.target === tabIcon ? tabColor : tabIcon;
    select(next);
    next.focus();
  });

  const paintColor = () => {
    const hex = hsvToHex(hsv);
    area.style.background = `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hueColor(hsv.h)})`;
    areaThumb.style.left = `${hsv.s * 100}%`;
    areaThumb.style.top = `${(1 - hsv.v) * 100}%`;
    areaThumb.style.background = hex;
    hueThumb.style.left = `${(hsv.h / 360) * 100}%`;
    hueThumb.style.background = hueColor(hsv.h);
    hueBar.setAttribute("aria-valuenow", String(Math.round(hsv.h)));
    area.setAttribute(
      "aria-valuetext",
      `${tr("colorSaturation")} ${Math.round(hsv.s * 100)}%, ${tr("colorBrightness")} ${Math.round(hsv.v * 100)}%`,
    );
    chip.style.background = chosenColor ?? "";
    chip.dataset.empty = String(!chosenColor);
    clear.disabled = !chosenColor;
    area.dataset.active = String(!!chosenColor);
    hueBar.dataset.active = String(!!chosenColor);
  };

  const refresh = (syncHex = true) => {
    for (const element of Array.from(
      dialog.querySelectorAll<HTMLElement>("[data-icon]"),
    ))
      element.setAttribute(
        "aria-pressed",
        String((element.dataset.icon || null) === chosenIcon),
      );
    for (const element of Array.from(
      dialog.querySelectorAll<HTMLElement>("[data-color]"),
    ))
      element.setAttribute(
        "aria-pressed",
        String(element.dataset.color === chosenColor),
      );
    if (syncHex) custom.value = chosenColor ?? "";
    paintColor();
    preview.querySelector("svg")?.replaceWith(
      folderGlyph(
        {
          ...folder,
          icon: chosenIcon ?? undefined,
          color: chosenColor ?? undefined,
        },
        22,
      ),
    );
  };

  const renderGrid = () => {
    grid.replaceChildren();
    const term = search.value.trim().toLocaleLowerCase();
    const none = document.createElement("button");
    none.type = "button";
    none.className = "picker-cell";
    none.dataset.icon = "";
    none.title = tr("iconNone");
    none.setAttribute("aria-label", tr("iconNone"));
    none.append(icon("folder", 18));
    none.addEventListener("click", () => {
      chosenIcon = null;
      refresh();
      emit();
    });
    if (!term) grid.append(none);
    let shown = 0;
    for (const group of ICON_GROUPS as IconGroup[]) {
      const names = Object.entries(FOLDER_ICONS).filter(
        ([name, entry]) =>
          entry.group === group &&
          (!term || name.replaceAll("-", " ").includes(term)),
      );
      if (!names.length) continue;
      const label = document.createElement("span");
      label.className = "picker-group";
      label.textContent = tr(`group${group}` as Key);
      grid.append(label);
      for (const [name, entry] of names) {
        shown++;
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "picker-cell";
        cell.dataset.icon = name;
        cell.title = name;
        cell.setAttribute("aria-label", name);
        cell.append(glyph(entry.body, 18));
        cell.addEventListener("click", () => {
          chosenIcon = name;
          refresh();
          emit();
        });
        grid.append(cell);
      }
    }
    if (!shown) {
      const empty = document.createElement("span");
      empty.className = "picker-hint picker-empty";
      empty.textContent = tr("iconNoMatch");
      grid.append(empty);
    }
    refresh();
  };

  const commitHsv = () => {
    chosenColor = hsvToHex(hsv);
    status.textContent = "";
    refresh();
    emit();
  };

  const drag = (
    element: HTMLElement,
    update: (x: number, y: number) => void,
  ) => {
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      update(
        clamp01((event.clientX - box.left) / box.width),
        clamp01((event.clientY - box.top) / box.height),
      );
    };
    element.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      element.focus();
      element.setPointerCapture(event.pointerId);
      move(event);
      const stop = () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerup", stop);
        element.removeEventListener("pointercancel", stop);
      };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerup", stop);
      element.addEventListener("pointercancel", stop);
    });
  };
  drag(area, (x, y) => {
    hsv = { ...hsv, s: x, v: 1 - y };
    commitHsv();
  });
  drag(hueBar, (x) => {
    hsv = { ...hsv, h: x * 360 };
    commitHsv();
  });
  area.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 0.1 : 0.02;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    hsv = {
      ...hsv,
      s: clamp01(hsv.s + move[0]),
      v: clamp01(hsv.v + move[1]),
    };
    commitHsv();
  });
  hueBar.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 30 : 5;
    const delta =
      event.key === "ArrowLeft" || event.key === "ArrowDown"
        ? -step
        : event.key === "ArrowRight" || event.key === "ArrowUp"
          ? step
          : 0;
    if (!delta) return;
    event.preventDefault();
    hsv = { ...hsv, h: (hsv.h + delta + 360) % 360 };
    commitHsv();
  });

  for (const preset of COLOR_PRESETS) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "swatch";
    swatch.dataset.color = preset.value;
    swatch.style.background = preset.value;
    swatch.title = preset.value;
    swatch.setAttribute(
      "aria-label",
      tr("colorSwatch", { name: preset.value }),
    );
    swatch.addEventListener("click", () => {
      chosenColor = preset.value;
      hsv = hexToHsv(preset.value);
      status.textContent = "";
      refresh();
      emit();
    });
    swatches.append(swatch);
  }
  clear.addEventListener("click", () => {
    chosenColor = null;
    status.textContent = "";
    refresh();
    emit();
  });
  custom.addEventListener("input", () => {
    const text = custom.value.trim();
    if (!text) {
      status.textContent = "";
      return;
    }
    const normalized = normalizeColor(text.startsWith("#") ? text : `#${text}`);
    if (!normalized) {
      status.textContent = tr("colorInvalid");
      return;
    }
    status.textContent = "";
    chosenColor = normalized;
    hsv = hexToHsv(normalized);
    refresh(false);
    emit();
  });

  search.addEventListener("input", renderGrid);
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    options.onClose(true);
  });

  dialog.append(header, tabs, iconPane, colorPane);
  options.parent.append(dialog);
  renderGrid();
  select(tabIcon);
  search.focus();
  return dialog;
}

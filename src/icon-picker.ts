import { FOLDER_ICONS, ICON_GROUPS, type IconGroup } from "./folder-icons";
import { normalizeColor, type Folder } from "./domain";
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

  const dialog = document.createElement("div");
  dialog.className = "picker";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-label", tr("iconPickerTitle"));

  const header = document.createElement("div");
  header.className = "picker-header";
  const title = document.createElement("strong");
  title.textContent = folder.name;
  const close = button(tr("done"), "close");
  close.addEventListener("click", (event) =>
    options.onClose(event.detail === 0),
  );
  header.append(title, close);

  const search = document.createElement("input");
  search.type = "search";
  search.className = "picker-search";
  search.placeholder = tr("iconSearch");
  search.setAttribute("aria-label", tr("iconSearchLabel"));

  const grid = document.createElement("div");
  grid.className = "picker-grid";

  const colors = document.createElement("div");
  colors.className = "picker-colors";
  const colorTitle = document.createElement("span");
  colorTitle.className = "picker-label";
  colorTitle.textContent = tr("colorLabel");
  const swatches = document.createElement("div");
  swatches.className = "swatches";
  const custom = document.createElement("input");
  custom.type = "text";
  custom.className = "picker-hex";
  custom.maxLength = 7;
  custom.placeholder = "#1f6feb";
  custom.spellcheck = false;
  custom.setAttribute("aria-label", tr("colorCustomLabel"));
  const customStatus = document.createElement("span");
  customStatus.className = "picker-hint";
  customStatus.setAttribute("role", "status");

  const emit = () => options.onChange({ icon: chosenIcon, color: chosenColor });

  const refresh = () => {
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
        String((element.dataset.color || null) === chosenColor),
      );
    custom.value = chosenColor ?? "";
    const preview = dialog.querySelector<SVGElement>(".picker-preview svg");
    preview?.replaceWith(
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
      empty.className = "picker-hint";
      empty.textContent = tr("iconNoMatch");
      grid.append(empty);
    }
    refresh();
  };

  const noColor = document.createElement("button");
  noColor.type = "button";
  noColor.className = "swatch swatch-none";
  noColor.dataset.color = "";
  noColor.title = tr("colorNone");
  noColor.setAttribute("aria-label", tr("colorNone"));
  noColor.addEventListener("click", () => {
    chosenColor = null;
    customStatus.textContent = "";
    refresh();
    emit();
  });
  swatches.append(noColor);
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
      customStatus.textContent = "";
      refresh();
      emit();
    });
    swatches.append(swatch);
  }
  custom.addEventListener("input", () => {
    const text = custom.value.trim();
    if (!text) {
      customStatus.textContent = "";
      return;
    }
    const normalized = normalizeColor(text.startsWith("#") ? text : `#${text}`);
    if (!normalized) {
      customStatus.textContent = tr("colorInvalid");
      return;
    }
    customStatus.textContent = "";
    chosenColor = normalized;
    for (const element of Array.from(
      dialog.querySelectorAll<HTMLElement>("[data-color]"),
    ))
      element.setAttribute(
        "aria-pressed",
        String((element.dataset.color || null) === chosenColor),
      );
    const preview = dialog.querySelector<SVGElement>(".picker-preview svg");
    preview?.replaceWith(
      folderGlyph(
        { ...folder, icon: chosenIcon ?? undefined, color: chosenColor },
        22,
      ),
    );
    emit();
  });
  search.addEventListener("input", renderGrid);
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    options.onClose(true);
  });

  const preview = document.createElement("span");
  preview.className = "picker-preview";
  preview.append(icon("folder", 22));
  header.prepend(preview);
  colors.append(colorTitle, swatches, custom, customStatus);
  dialog.append(header, search, grid, colors);
  options.parent.append(dialog);
  renderGrid();
  search.focus();
  return dialog;
}

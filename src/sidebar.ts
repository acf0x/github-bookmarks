import {
  filterBookmarks,
  placeBookmark,
  placeFolder,
  type Bookmark,
  type Folder,
  type Repository,
  type Settings,
  type State,
} from "./domain";
import {
  BACKGROUND_PRESETS,
  surfaces,
  toneOf,
  type Tone,
} from "./background-color";
import { send } from "./client";
import {
  count,
  errorText,
  resolveLanguage,
  t,
  type Key,
  type Language,
  type Params,
} from "./i18n";
import { button, downloadText, icon, pickTextFile, setIcon } from "./ui";
import { MAX_IMPORT_CHARS, formatBackup, parseBackup } from "./transfer";
import { folderGlyph, openFolderPicker } from "./icon-picker";
import type { ImportMode } from "./transfer";
import styleText from "./sidebar.css";

export class Sidebar {
  readonly host: HTMLElement;
  private root: ShadowRoot;
  private panel: HTMLElement;
  private handle: HTMLButtonElement;
  private list: HTMLUListElement;
  private search: HTMLInputElement;
  private searchBox: HTMLLabelElement;
  private favorites: HTMLElement;
  private settingsView: HTMLElement;
  private settingsToggle: HTMLButtonElement;
  private editor: HTMLTextAreaElement;
  private editorStatus: HTMLElement;
  private editorDirty = false;
  private picker: {
    folderId: string;
    element: HTMLElement;
    dismiss: () => void;
  } | null = null;
  private lang: Language = "en";
  private bindings: (() => void)[] = [];
  private languageSelect: HTMLSelectElement;
  private backgroundButtons: { element: HTMLButtonElement; hex: string }[] = [];
  private customBackground!: HTMLInputElement;
  private panelTitle: HTMLElement;
  private count: HTMLElement;
  private addCurrent: HTMLButtonElement;
  private pin: HTMLButtonElement;
  private status: HTMLElement;
  private settings: Settings;
  private bookmarks: Bookmark[] = [];
  private folders: Folder[] = [];
  private drag: { kind: "bookmark" | "folder"; id: string } | null = null;
  private dropMark: { element: HTMLElement; where: string } | null = null;
  private pointerY = 0;
  private scrollTimer = 0;
  private current: Repository | null = null;
  private themeObserver: MutationObserver;
  private colorScheme = matchMedia("(prefers-color-scheme: dark)");
  private resizeCleanup: (() => void) | null = null;
  private oldPadding = { left: "", right: "" };

  private tr(key: Key, params?: Params): string {
    return t(this.lang, key, params);
  }

  private bind(apply: () => void): void {
    this.bindings.push(apply);
    apply();
  }

  private label(
    element: HTMLElement,
    key: Key,
    attr: "text" | "label" | "title" | "both" | "placeholder" = "text",
  ): void {
    this.bind(() => {
      const text = this.tr(key);
      if (attr === "text") element.textContent = text;
      if (attr === "label" || attr === "both")
        element.setAttribute("aria-label", text);
      if (attr === "title" || attr === "both") element.title = text;
      if (attr === "placeholder")
        (element as HTMLInputElement).placeholder = text;
    });
  }

  private applyLanguage(): void {
    const next = resolveLanguage(this.settings.language);
    if (next === this.lang && this.bindings.length) return;
    this.lang = next;
    document.documentElement.dataset.ghbLang = next;
    this.host.lang = next;
    for (const apply of this.bindings) apply();
    if (this.list) {
      this.renderList();
      this.renderSettings();
    }
  }

  constructor(state: State) {
    this.settings = state.settings;
    this.lang = resolveLanguage(state.settings.language);
    this.bookmarks = state.bookmarks;
    this.folders = state.folders;
    this.host = document.createElement("gh-bookmarks");
    this.root = this.host.attachShadow({ mode: "closed" });
    const style = document.createElement("style");
    style.textContent = styleText;
    this.root.append(style);

    this.handle = button("", "bookmark", "edge-handle");
    this.label(this.handle, "openBookmarks", "both");
    this.handle.addEventListener(
      "click",
      () => void this.setSettings({ open: true }, true),
    );
    this.handle.addEventListener("pointerdown", (event) =>
      this.startHandleDrag(event),
    );
    this.root.append(this.handle);

    this.panel = document.createElement("aside");
    this.panel.className = "panel";
    this.label(this.panel, "panelLabel", "label");
    this.panel.id = "bookmarks-panel";
    this.root.append(this.panel);

    const header = document.createElement("header");
    header.className = "panel-header";
    const brand = document.createElement("div");
    brand.className = "brand";
    const mark = document.createElement("span");
    mark.className = "brand-mark";
    mark.append(icon("bookmark", 18));
    const title = document.createElement("div");
    title.className = "brand-text";
    const eyebrow = document.createElement("span");
    eyebrow.className = "eyebrow";
    this.label(eyebrow, "eyebrow");
    const heading = document.createElement("strong");
    this.panelTitle = heading;
    this.label(heading, "title");
    title.append(eyebrow, heading);
    brand.append(mark, title);
    const actions = document.createElement("div");
    actions.className = "header-actions";
    this.pin = button("", "pin");
    this.pin.addEventListener(
      "click",
      () => void this.setSettings({ pinned: !this.settings.pinned }),
    );
    const side = button("", "arrow-left");
    side.classList.add("side-toggle");
    side.addEventListener(
      "click",
      () =>
        void this.setSettings({
          side: this.settings.side === "left" ? "right" : "left",
        }),
    );
    const close = button("", "close");
    this.label(close, "closeSidebar", "both");
    close.addEventListener(
      "click",
      () => void this.setSettings({ open: false }, true),
    );
    actions.append(this.pin, side, close);
    header.append(brand, actions);
    this.panel.append(header);

    this.searchBox = document.createElement("label");
    this.searchBox.className = "search";
    this.searchBox.append(icon("search"));
    this.search = document.createElement("input");
    this.search.type = "search";
    this.label(this.search, "searchPlaceholder", "placeholder");
    this.label(this.search, "searchLabel", "label");
    this.search.addEventListener("input", () => this.filter());
    this.searchBox.append(this.search);
    this.panel.append(this.searchBox);

    const section = document.createElement("section");
    section.className = "favorites";
    this.favorites = section;
    const sectionHeader = document.createElement("div");
    sectionHeader.className = "section-header";
    const sectionTitle = document.createElement("h2");
    this.label(sectionTitle, "savedRepositories");
    this.count = document.createElement("span");
    this.count.className = "count";
    sectionHeader.append(sectionTitle, this.count);
    const addFolder = button("", "folder-plus");
    addFolder.classList.add("push-end");
    this.label(addFolder, "createFolder", "both");
    addFolder.addEventListener("click", () => void this.createFolder());
    sectionHeader.append(addFolder);
    this.list = document.createElement("ul");
    this.list.className = "bookmark-list";
    this.list.addEventListener("dragstart", (event) => this.onDragStart(event));
    this.list.addEventListener("dragenter", (event) => this.onDragOver(event));
    this.list.addEventListener("dragover", (event) => this.onDragOver(event));
    this.list.addEventListener("dragleave", (event) => {
      const box = this.list.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        this.clearDropMark();
    });
    this.list.addEventListener("drop", (event) => this.onDrop(event));
    this.list.addEventListener("dragend", () => this.clearDrag());
    section.append(sectionHeader, this.list);
    this.panel.append(section);

    this.settingsView = document.createElement("section");
    this.settingsView.className = "settings-view";
    this.settingsView.hidden = true;
    this.editor = document.createElement("textarea");
    this.editorStatus = document.createElement("p");
    this.languageSelect = document.createElement("select");
    this.buildSettingsView();
    this.panel.append(this.settingsView);

    const footer = document.createElement("footer");
    this.addCurrent = document.createElement("button");
    this.addCurrent.type = "button";
    this.addCurrent.className = "add-current";
    const addCurrentText = document.createElement("span");
    this.label(addCurrentText, "addCurrent");
    this.addCurrent.append(icon("plus"), addCurrentText);
    this.addCurrent.addEventListener("click", () => void this.toggleCurrent());
    this.settingsToggle = button("", "settings");
    this.label(this.settingsToggle, "settingsAndData", "both");
    this.settingsToggle.addEventListener("click", () =>
      this.showSettings(this.settingsView.hidden),
    );
    const themeButton = button("", "sun");
    this.label(themeButton, "changeTheme", "label");
    themeButton.addEventListener(
      "click",
      () =>
        void this.setSettings({
          theme: this.host.dataset.theme === "dark" ? "light" : "dark",
        }),
    );
    themeButton.dataset.action = "theme";
    footer.append(this.addCurrent, themeButton, this.settingsToggle);
    this.panel.append(footer);

    const resize = document.createElement("div");
    resize.className = "resize";
    resize.setAttribute("role", "separator");
    this.label(resize, "resizeSidebar", "label");
    resize.setAttribute("aria-orientation", "vertical");
    resize.setAttribute("aria-valuemin", "260");
    resize.setAttribute("aria-valuemax", "520");
    resize.tabIndex = 0;
    resize.addEventListener("pointerdown", (event) =>
      this.startResize(event, resize),
    );
    resize.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const sign = this.settings.side === "right" ? -1 : 1;
      void this.setSettings({
        width:
          this.settings.width +
          (event.key === "ArrowRight" ? sign : -sign) * 16,
      });
    });
    this.panel.append(resize);
    for (const type of ["keydown", "keyup", "keypress"])
      this.root.addEventListener(type, (event) => event.stopPropagation());
    this.status = document.createElement("div");
    this.status.className = "sr-only";
    this.status.setAttribute("role", "status");
    this.status.setAttribute("aria-live", "polite");
    this.root.append(this.status);

    this.oldPadding = {
      left: document.documentElement.style.paddingLeft,
      right: document.documentElement.style.paddingRight,
    };
    document.body.append(this.host);
    this.themeObserver = new MutationObserver(() => this.syncTheme());
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-color-mode", "data-dark-theme", "class", "style"],
    });
    this.colorScheme.addEventListener("change", this.syncTheme);
    this.syncTheme();
    this.render();
  }

  setCurrent(repo: Repository | null): void {
    if (this.current?.id === repo?.id) return;
    this.current = repo;
    this.render();
  }

  setState(state: State): void {
    const bookmarksChanged =
      JSON.stringify(this.bookmarks) !== JSON.stringify(state.bookmarks);
    const foldersChanged =
      JSON.stringify(this.folders) !== JSON.stringify(state.folders);
    this.bookmarks = state.bookmarks;
    this.folders = state.folders;
    this.settings = state.settings;
    if (
      this.picker &&
      !this.folders.some((f) => f.id === this.picker?.folderId)
    )
      this.closePicker();
    if (bookmarksChanged || foldersChanged) {
      this.renderList();
      if (!this.settingsView.hidden && !this.editorDirty) this.loadEditor(true);
    }
    this.renderSettings();
    this.renderFooter();
  }

  announce(message: string): void {
    this.status.textContent = message;
  }

  private syncTheme = (): void => {
    const html = document.documentElement;
    const mode = html.getAttribute("data-color-mode");
    const dark =
      mode === "dark" ||
      (mode === "auto" && this.colorScheme.matches) ||
      (!mode &&
        (html.getAttribute("data-dark-theme") !== null ||
          getComputedStyle(html).colorScheme.includes("dark")));
    const tone: Tone =
      this.settings.theme === "auto"
        ? dark
          ? "dark"
          : "light"
        : this.settings.theme;
    this.host.dataset.theme = tone;
    const colors = surfaces(
      tone === "dark"
        ? this.settings.darkBackground
        : this.settings.lightBackground,
      tone,
    );
    this.host.style.setProperty("--bg", colors.bg);
    this.host.style.setProperty("--panel-bg", colors.bg);
    this.host.style.setProperty("--subtle", colors.subtle);
    this.host.style.setProperty("--hover", colors.hover);
    this.syncThemeButton();
    this.syncBackgroundPicker();
  };

  private syncThemeButton(): void {
    const themeButton = this.root.querySelector<HTMLButtonElement>(
      '[data-action="theme"]',
    );
    if (!themeButton) return;
    const isDark = this.host.dataset.theme === "dark";
    themeButton.title = this.tr(isDark ? "themeToLight" : "themeToDark");
    themeButton.replaceChildren(icon(isDark ? "sun" : "moon"));
  }

  private async setSettings(
    patch: Partial<Settings>,
    focus = false,
  ): Promise<void> {
    this.settings = { ...this.settings, ...patch };
    this.renderSettings();
    if (focus) (this.settings.open ? this.search : this.handle).focus();
    try {
      await send({ type: "settings", patch });
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private buildSettingsView(): void {
    const header = document.createElement("div");
    header.className = "section-header";
    const title = document.createElement("h2");
    this.label(title, "settingsTitle");
    const back = button("", "bookmark");
    back.classList.add("push-end");
    this.label(back, "backToBookmarks", "both");
    back.addEventListener("click", () => this.showSettings(false));
    header.append(title, back);

    const body = document.createElement("div");
    body.className = "settings-body";

    const heading = (key: Key): HTMLElement => {
      const element = document.createElement("h3");
      this.label(element, key);
      return element;
    };

    const backupRow = document.createElement("div");
    backupRow.className = "button-row";
    const exportButton = this.textButton("exportJson", "download");
    exportButton.addEventListener("click", () => this.exportJson());
    const importButton = this.textButton("importJson", "upload");
    importButton.addEventListener("click", () => void this.importFile());
    backupRow.append(exportButton, importButton);

    const hint = document.createElement("p");
    hint.className = "hint";
    this.label(hint, "jsonHint");
    this.editor.className = "json-editor";
    this.editor.spellcheck = false;
    this.editor.rows = 14;
    this.editor.wrap = "off";
    this.label(this.editor, "jsonEditorLabel", "label");
    this.editor.addEventListener("input", () => {
      this.editorDirty = true;
      this.setEditorStatus("");
    });
    const editRow = document.createElement("div");
    editRow.className = "button-row";
    const apply = this.textButton("applyReplace");
    apply.classList.add("primary");
    apply.addEventListener("click", () => void this.applyEditor("replace"));
    const merge = this.textButton("merge");
    merge.addEventListener("click", () => void this.applyEditor("merge"));
    const reset = this.textButton("reset");
    reset.addEventListener("click", () => this.loadEditor());
    editRow.append(apply, merge, reset);
    this.editorStatus.className = "form-status";
    this.editorStatus.setAttribute("role", "status");

    const options: [Settings["language"], Key][] = [
      ["auto", "languageAuto"],
      ["en", "languageEn"],
      ["es", "languageEs"],
    ];
    for (const [value] of options)
      this.languageSelect.append(new Option("", value));
    this.languageSelect.className = "language-select";
    this.label(this.languageSelect, "languageLabel", "label");
    this.bind(() => {
      options.forEach(([, key], index) => {
        const option = this.languageSelect.options[index];
        if (option) option.textContent = this.tr(key);
      });
    });
    this.languageSelect.addEventListener("change", () => {
      void this.setSettings({
        language: this.languageSelect.value as Settings["language"],
      });
    });

    const backgroundHint = document.createElement("p");
    backgroundHint.className = "hint";
    this.label(backgroundHint, "bgHint");

    const hosts = this.textButton("manageHosts", "settings");
    hosts.addEventListener("click", () => {
      void send({ type: "open-options" }).catch((error) =>
        this.setEditorStatus(errorText(this.lang, error), true),
      );
    });

    body.append(
      heading("backup"),
      backupRow,
      heading("editAsJson"),
      hint,
      this.editor,
      editRow,
      this.editorStatus,
      heading("background"),
      backgroundHint,
      this.buildBackgroundPicker(),
      heading("language"),
      this.languageSelect,
      heading("githubEnterprise"),
      hosts,
    );
    this.settingsView.append(header, body);
  }

  private buildBackgroundPicker(): HTMLElement {
    const wrap = document.createElement("div");
    wrap.className = "bg-picker";
    for (const preset of BACKGROUND_PRESETS) {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "bg-swatch";
      const dot = document.createElement("span");
      dot.className = "bg-dot";
      dot.style.background = preset.hex;
      const name = document.createElement("span");
      this.label(name, preset.key);
      element.append(dot, name);
      element.addEventListener(
        "click",
        () => void this.chooseBackground(preset.hex),
      );
      this.backgroundButtons.push({ element, hex: preset.hex });
      wrap.append(element);
    }
    const custom = document.createElement("label");
    custom.className = "bg-swatch bg-custom";
    this.customBackground = document.createElement("input");
    this.customBackground.type = "color";
    this.customBackground.addEventListener(
      "change",
      () => void this.chooseBackground(this.customBackground.value),
    );
    const customName = document.createElement("span");
    this.label(customName, "bgCustom");
    custom.append(this.customBackground, customName);
    wrap.append(custom);
    return wrap;
  }

  private async chooseBackground(hex: string): Promise<void> {
    const tone = toneOf(hex);
    await this.setSettings({
      theme: tone,
      ...(tone === "dark" ? { darkBackground: hex } : { lightBackground: hex }),
    });
  }

  private syncBackgroundPicker(): void {
    if (!this.backgroundButtons.length) return;
    const tone = this.host.dataset.theme as Tone;
    const current =
      tone === "dark"
        ? this.settings.darkBackground
        : this.settings.lightBackground;
    for (const { element, hex } of this.backgroundButtons)
      element.setAttribute("aria-pressed", String(hex === current));
    this.customBackground.value = current;
  }

  private textButton(key: Key, iconName?: string): HTMLButtonElement {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "text-button";
    if (iconName) element.append(icon(iconName, 14));
    const text = document.createElement("span");
    this.label(text, key);
    element.append(text);
    return element;
  }

  private showSettings(open: boolean): void {
    this.closePicker();
    this.settingsView.hidden = !open;
    this.favorites.hidden = open;
    this.searchBox.hidden = open;
    this.settingsToggle.setAttribute("aria-pressed", String(open));
    if (!open) return;
    this.loadEditor();
    this.editor.focus();
  }

  private loadEditor(keepStatus = false): void {
    this.editor.value = formatBackup(this.bookmarks, this.folders);
    this.editorDirty = false;
    if (!keepStatus) this.setEditorStatus("");
  }

  private setEditorStatus(message: string, error = false): void {
    this.editorStatus.textContent = message;
    if (error) this.editorStatus.dataset.state = "error";
    else delete this.editorStatus.dataset.state;
  }

  private exportJson(): void {
    const day = new Date().toISOString().slice(0, 10);
    downloadText(
      this.root,
      `github-bookmarks-${day}.json`,
      formatBackup(this.bookmarks, this.folders),
    );
    this.setEditorStatus(
      this.tr("exported", {
        items: count(this.lang, "bookmark", this.bookmarks.length),
      }),
    );
  }

  private async importFile(): Promise<void> {
    const file = await pickTextFile(this.root);
    if (!file) return;
    if (file.size > MAX_IMPORT_CHARS * 2) {
      this.setEditorStatus(this.tr("fileTooLarge"), true);
      return;
    }
    try {
      this.editor.value = await file.text();
      this.editorDirty = true;
      this.setEditorStatus(this.tr("fileLoaded", { name: file.name }));
    } catch (error) {
      this.setEditorStatus(errorText(this.lang, error), true);
    }
  }

  private async applyEditor(mode: ImportMode): Promise<void> {
    try {
      const parsed = parseBackup(this.editor.value);
      const removed = this.bookmarks.filter(
        (item) => !parsed.bookmarks.some((entry) => entry.repo.id === item.id),
      ).length;
      if (
        mode === "replace" &&
        removed > 0 &&
        !confirm(
          this.tr("confirmReplace", {
            items: count(this.lang, "repository", removed),
          }),
        )
      )
        return;
      const result = await send<{ bookmarks: number; folders: number }>({
        type: "import",
        json: this.editor.value,
        mode,
      });
      this.loadEditor(true);
      this.setEditorStatus(
        this.tr(mode === "merge" ? "merged" : "applied", {
          bookmarks: count(this.lang, "bookmark", result.bookmarks),
          folders: count(this.lang, "folder", result.folders),
        }),
      );
    } catch (error) {
      this.setEditorStatus(errorText(this.lang, error), true);
    }
  }

  private render(): void {
    this.renderList();
    this.renderSettings();
    this.renderFooter();
  }

  private renderSettings(): void {
    this.host.dataset.open = String(this.settings.open);
    this.host.dataset.side = this.settings.side;
    this.host.style.setProperty("--panel-width", `${this.settings.width}px`);
    this.host.style.setProperty(
      "--handle-ratio",
      String(this.settings.handleY / 100),
    );
    this.syncTheme();
    this.applyLanguage();
    this.languageSelect.value = this.settings.language;
    const resize = this.root.querySelector<HTMLElement>(".resize");
    resize?.setAttribute("aria-valuenow", String(this.settings.width));
    resize?.setAttribute(
      "aria-valuetext",
      this.tr("pixels", { n: this.settings.width }),
    );
    this.handle.setAttribute("aria-expanded", String(this.settings.open));
    this.handle.setAttribute("aria-controls", this.panel.id);
    this.panel.setAttribute("aria-hidden", String(!this.settings.open));
    this.panel.inert = !this.settings.open;
    this.pin.setAttribute("aria-pressed", String(this.settings.pinned));
    const pinLabel = this.tr(
      this.settings.pinned ? "unpinSidebar" : "pinSidebar",
    );
    this.pin.setAttribute("aria-label", pinLabel);
    this.pin.title = pinLabel;
    const sideButton =
      this.root.querySelector<HTMLButtonElement>(".side-toggle");
    if (sideButton) {
      const target = this.settings.side === "left" ? "right" : "left";
      const sideLabel = this.tr(
        target === "left" ? "moveSidebarLeft" : "moveSidebarRight",
      );
      sideButton.setAttribute("aria-label", sideLabel);
      sideButton.title = sideLabel;
      if (sideButton.dataset.target !== target) {
        sideButton.dataset.target = target;
        setIcon(sideButton, `arrow-${target}`);
      }
    }
    document.documentElement.style.paddingLeft =
      this.settings.open &&
      this.settings.pinned &&
      this.settings.side === "left"
        ? `${this.settings.width}px`
        : this.oldPadding.left;
    document.documentElement.style.paddingRight =
      this.settings.open &&
      this.settings.pinned &&
      this.settings.side === "right"
        ? `${this.settings.width}px`
        : this.oldPadding.right;
  }

  private renderFooter(): void {
    this.addCurrent.hidden =
      !this.current ||
      this.bookmarks.some((item) => item.id === this.current?.id);
  }

  private filter(): void {
    this.renderList();
  }

  private container(item: Bookmark): string | null {
    return item.folderId &&
      this.folders.some((folder) => folder.id === item.folderId)
      ? item.folderId
      : null;
  }

  private siblings(folderId: string | null): Bookmark[] {
    return this.bookmarks.filter((item) => this.container(item) === folderId);
  }

  private renderList(): void {
    this.clearDrag();
    const active = this.root.activeElement as HTMLElement | null;
    const focused = active?.matches(":focus-visible") ? active : null;
    const focusedId = focused?.closest("[data-id]")?.getAttribute("data-id");
    const focusedAction = focused?.dataset.action;
    this.list.replaceChildren();
    this.count.textContent = String(this.bookmarks.length);
    const visible = filterBookmarks(this.bookmarks, this.search.value);
    const order = new Map<string | null, string[]>();
    for (const item of visible) {
      const key = this.container(item);
      const ids = order.get(key) ?? [];
      ids.push(item.id);
      order.set(key, ids);
    }
    this.folders.forEach((folder, index) =>
      this.list.append(this.folderGroup(folder, visible, index, order)),
    );
    for (const item of visible.filter((item) => this.container(item) === null))
      this.list.append(this.row(item, order.get(null) ?? []));
    const dropEnd = document.createElement("li");
    dropEnd.className = "drop-end";
    dropEnd.textContent = this.tr("dropUnfiled");
    this.list.append(dropEnd);
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = this.bookmarks.length
      ? this.tr("emptyNoMatch")
      : this.tr("emptyNone");
    empty.hidden = visible.length > 0;
    this.list.append(empty);
    if (focusedId && focusedAction) {
      const target = this.list.querySelector<HTMLElement>(
        `[data-id="${CSS.escape(focusedId)}"] [data-action="${focusedAction}"]`,
      );
      target?.focus();
    }
  }

  private block(element: HTMLButtonElement, blocked: boolean): void {
    element.setAttribute("aria-disabled", String(blocked));
    element.classList.toggle("is-blocked", blocked);
  }

  private folderGroup(
    folder: Folder,
    visible: Bookmark[],
    index: number,
    order: Map<string | null, string[]>,
  ): HTMLLIElement {
    const group = document.createElement("li");
    group.className = "folder";
    group.dataset.id = `folder:${folder.id}`;
    group.draggable = true;
    const header = document.createElement("div");
    header.className = "folder-header";
    const grip = document.createElement("span");
    grip.className = "grip";
    grip.title = this.tr("dragToMove");
    grip.append(icon("grip"));
    const collapsed = folder.collapsed === true;
    const toggle = button(
      this.tr(collapsed ? "expand" : "collapse", { name: folder.name }),
      "chevron",
    );
    toggle.classList.add("folder-toggle");
    toggle.dataset.action = "toggle";
    toggle.setAttribute("aria-expanded", String(!collapsed));
    const glyphBox = document.createElement("span");
    glyphBox.className = "folder-glyph";
    glyphBox.append(folderGlyph(folder, 16));
    const name = document.createElement("span");
    name.className = "folder-name";
    name.textContent = folder.name;
    toggle.append(glyphBox, name);
    toggle.addEventListener("click", () => void this.toggleFolder(folder));
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const up = button(this.tr("moveFolderUp", { name: folder.name }), "up");
    up.dataset.action = "up";
    this.block(up, index === 0);
    up.addEventListener("click", () => void this.moveFolderBy(folder.id, -1));
    const down = button(
      this.tr("moveFolderDown", { name: folder.name }),
      "down",
    );
    down.dataset.action = "down";
    this.block(down, index === this.folders.length - 1);
    down.addEventListener("click", () => void this.moveFolderBy(folder.id, 1));
    const remove = button(
      this.tr("deleteFolder", { name: folder.name }),
      "trash",
    );
    remove.dataset.action = "remove";
    remove.addEventListener(
      "click",
      () => void send({ type: "remove-folder", id: folder.id }),
    );
    const rename = button(
      this.tr("renameFolder", { name: folder.name }),
      "edit",
    );
    rename.dataset.action = "rename";
    rename.addEventListener("click", () => void this.renameFolder(folder));
    const style = button(
      this.tr("styleFolder", { name: folder.name }),
      "palette",
    );
    style.dataset.action = "style";
    style.addEventListener("click", () => this.openPicker(folder));
    actions.append(style, rename, up, down, remove);
    this.releaseMouseFocus(actions);
    header.append(grip, toggle, actions);
    const children = document.createElement("ul");
    children.className = "folder-items";
    if (!collapsed || this.search.value)
      for (const item of visible.filter(
        (item) => this.container(item) === folder.id,
      ))
        children.append(this.row(item, order.get(folder.id) ?? []));
    group.append(header, children);
    return group;
  }

  private row(item: Bookmark, shown: string[]): HTMLLIElement {
    const row = document.createElement("li");
    row.className = "bookmark-row";
    row.dataset.id = item.id;
    if (item.id === this.current?.id) row.dataset.active = "true";
    row.draggable = true;
    const grip = document.createElement("span");
    grip.className = "grip";
    grip.title = this.tr("dragToMove");
    grip.append(icon("grip"));
    const link = document.createElement("a");
    link.href = item.url;
    link.draggable = false;
    link.className = "repo-link";
    link.dataset.action = "link";
    const name = document.createElement("strong");
    name.textContent = item.label || `${item.owner} / ${item.name}`;
    name.title = name.textContent;
    const host = document.createElement("small");
    host.textContent = new URL(item.origin).hostname;
    link.append(name, host);
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const position = shown.indexOf(item.id);
    const up = button(this.tr("moveUp", { name: item.name }), "up");
    up.dataset.action = "up";
    this.block(up, position <= 0);
    up.addEventListener("click", () => void this.moveBy(item.id, -1));
    const down = button(this.tr("moveDown", { name: item.name }), "down");
    down.dataset.action = "down";
    this.block(down, position < 0 || position >= shown.length - 1);
    down.addEventListener("click", () => void this.moveBy(item.id, 1));
    const remove = button(this.tr("remove", { name: item.name }), "trash");
    remove.dataset.action = "remove";
    remove.addEventListener("click", () => void this.remove(item.id));
    const rename = button(this.tr("rename", { name: item.name }), "edit");
    rename.dataset.action = "rename";
    rename.addEventListener("click", () => void this.rename(item));
    actions.append(rename, up, down, remove);
    this.releaseMouseFocus(actions);
    row.append(grip, link, actions);
    return row;
  }

  private async toggleFolder(folder: Folder): Promise<void> {
    const collapsed = folder.collapsed !== true;
    this.setCollapsed(folder.id, collapsed);
    this.renderList();
    try {
      await send({ type: "collapse-folder", id: folder.id, collapsed });
    } catch (error) {
      this.setCollapsed(folder.id, !collapsed);
      this.renderList();
      this.announce(errorText(this.lang, error));
    }
  }

  private setCollapsed(id: string, collapsed: boolean): void {
    this.folders = this.folders.map((entry) => {
      if (entry.id !== id) return entry;
      const next: Folder = { ...entry };
      if (collapsed) next.collapsed = true;
      else delete next.collapsed;
      return next;
    });
  }

  private onDragStart(event: DragEvent): void {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const row = target.closest<HTMLElement>(".bookmark-row");
    const group = target.closest<HTMLElement>(".folder");
    let drag: NonNullable<Sidebar["drag"]> | null = null;
    let source: HTMLElement | null = null;
    if (row?.dataset.id) {
      drag = { kind: "bookmark", id: row.dataset.id };
      source = row;
    } else if (group?.dataset.id?.startsWith("folder:")) {
      drag = { kind: "folder", id: group.dataset.id.slice(7) };
      source = group;
    }
    if (!drag || !source) return;
    if (event.dataTransfer) {
      event.dataTransfer.clearData();
      event.dataTransfer.setData("application/x-github-bookmarks", drag.id);
      event.dataTransfer.effectAllowed = "move";
    }
    source.classList.add("dragging");
    this.drag = drag;
    window.setTimeout(() => {
      if (this.drag) this.list.dataset.drag = this.drag.kind;
    }, 0);
  }

  private dropAt(y: number): {
    kind: "bookmark" | "folder";
    folderId: string | null;
    beforeId: string | null;
    mark: HTMLElement | null;
    where: "before" | "after" | "into" | "end" | "none";
  } | null {
    const drag = this.drag;
    if (!drag) return null;
    const none = {
      kind: drag.kind,
      folderId: null,
      beforeId: null,
      mark: null,
      where: "none",
    } as const;

    if (drag.kind === "folder") {
      const groups = Array.from(
        this.list.querySelectorAll<HTMLElement>(".folder"),
      ).filter((group) => group.dataset.id !== `folder:${drag.id}`);
      let before: HTMLElement | null = null;
      for (const group of groups) {
        const header = group
          .querySelector<HTMLElement>(".folder-header")
          ?.getBoundingClientRect();
        if (header && y < header.top + header.height / 2) {
          before = group;
          break;
        }
      }
      const beforeId = before?.dataset.id?.slice(7) ?? null;
      if (placeFolder(this.folders, drag.id, beforeId) === this.folders)
        return none;
      const mark = before ?? groups[groups.length - 1] ?? null;
      return {
        kind: "folder",
        folderId: null,
        beforeId,
        mark,
        where: before ? "before" : "after",
      };
    }

    const slots = Array.from(
      this.list.querySelectorAll<HTMLElement>(
        ".bookmark-row, .folder-header, .drop-end",
      ),
    )
      .map((element) => ({ element, box: element.getBoundingClientRect() }))
      .filter((slot) => slot.box.height > 0);
    let best: (typeof slots)[number] | undefined;
    let bestDistance = Infinity;
    for (const slot of slots) {
      const distance =
        y < slot.box.top
          ? slot.box.top - y
          : y > slot.box.bottom
            ? y - slot.box.bottom
            : 0;
      if (distance < bestDistance) {
        best = slot;
        bestDistance = distance;
      }
    }
    if (!best) return none;

    const finish = (
      folderId: string | null,
      beforeId: string | null,
      mark: HTMLElement,
      where: "before" | "after" | "into" | "end",
    ) =>
      placeBookmark(this.bookmarks, drag.id, folderId, beforeId) ===
      this.bookmarks
        ? none
        : { kind: "bookmark" as const, folderId, beforeId, mark, where };

    const { element, box } = best;
    if (element.classList.contains("drop-end"))
      return finish(null, null, element, "end");

    if (element.classList.contains("folder-header")) {
      const group = element.closest<HTMLElement>(".folder");
      const folderId = group?.dataset.id?.slice(7) ?? null;
      if (!group || !folderId) return none;
      const first = this.siblings(folderId).find((item) => item.id !== drag.id);
      return finish(folderId, first?.id ?? null, group, "into");
    }

    const over = this.bookmarks.find((item) => item.id === element.dataset.id);
    if (!over) return none;
    const container = this.container(over);
    const before = y < box.top + box.height / 2;
    const others = this.siblings(container).filter(
      (item) => item.id !== drag.id,
    );
    const next = others[others.findIndex((item) => item.id === over.id) + 1];
    return finish(
      container,
      before ? over.id : (next?.id ?? null),
      element,
      before ? "before" : "after",
    );
  }

  private showDrop(drop: ReturnType<Sidebar["dropAt"]>): void {
    const mark = drop && drop.where !== "none" ? drop.mark : null;
    if (this.dropMark?.element === mark && this.dropMark?.where === drop?.where)
      return;
    this.clearDropMark();
    if (mark && drop) {
      mark.dataset.drop = drop.where;
      this.dropMark = { element: mark, where: drop.where };
    }
  }

  private autoScroll(): void {
    const box = this.list.getBoundingClientRect();
    const edge = 44;
    let step = 0;
    if (this.pointerY < box.top + edge)
      step = -Math.ceil(((box.top + edge - this.pointerY) / edge) * 16);
    else if (this.pointerY > box.bottom - edge)
      step = Math.ceil(((this.pointerY - (box.bottom - edge)) / edge) * 16);
    if (!step) return;
    const before = this.list.scrollTop;
    this.list.scrollTop += step;
    if (this.list.scrollTop !== before)
      this.showDrop(this.dropAt(this.pointerY));
  }

  private onDragOver(event: DragEvent): void {
    if (!this.drag) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    this.pointerY = event.clientY;
    this.showDrop(this.dropAt(event.clientY));
    if (!this.scrollTimer)
      this.scrollTimer = window.setInterval(() => this.autoScroll(), 40);
  }

  private onDrop(event: DragEvent): void {
    const drag = this.drag;
    const drop = this.dropAt(event.clientY);
    this.clearDrag();
    if (!drop || !drag || drop.where === "none") return;
    event.preventDefault();
    if (drag.kind === "bookmark")
      void this.placeBookmark(drag.id, drop.folderId, drop.beforeId);
    else void this.placeFolder(drag.id, drop.beforeId);
  }

  private clearDropMark(): void {
    if (this.dropMark) delete this.dropMark.element.dataset.drop;
    this.dropMark = null;
  }

  private clearDrag(): void {
    this.clearDropMark();
    this.drag = null;
    window.clearInterval(this.scrollTimer);
    this.scrollTimer = 0;
    delete this.list.dataset.drag;
    for (const element of Array.from(this.list.querySelectorAll(".dragging")))
      element.classList.remove("dragging");
  }

  private async placeBookmark(
    id: string,
    folderId: string | null,
    beforeId: string | null,
  ): Promise<void> {
    const item = this.bookmarks.find((entry) => entry.id === id);
    const changedFolder = !!item && this.container(item) !== folderId;
    try {
      await send({ type: "place-bookmark", id, folderId, beforeId });
      const folder = this.folders.find((entry) => entry.id === folderId);
      this.announce(
        changedFolder
          ? folder
            ? this.tr("movedToFolder", { folder: folder.name })
            : this.tr("movedToRoot")
          : this.tr("bookmarkMoved"),
      );
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async placeFolder(
    id: string,
    beforeId: string | null,
  ): Promise<void> {
    try {
      await send({ type: "place-folder", id, beforeId });
      this.announce(this.tr("folderMoved"));
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async moveFolderBy(id: string, offset: -1 | 1): Promise<void> {
    const index = this.folders.findIndex((folder) => folder.id === id);
    const neighbour = this.folders[index + offset];
    if (index < 0 || !neighbour) return;
    const rest = this.folders.filter((folder) => folder.id !== id);
    const at = rest.findIndex((folder) => folder.id === neighbour.id);
    await this.placeFolder(
      id,
      offset < 0 ? neighbour.id : (rest[at + 1]?.id ?? null),
    );
  }

  private async moveBy(id: string, offset: -1 | 1): Promise<void> {
    const item = this.bookmarks.find((entry) => entry.id === id);
    if (!item) return;
    const container = this.container(item);
    const visible = new Set(
      filterBookmarks(this.bookmarks, this.search.value).map((b) => b.id),
    );
    const siblings = this.siblings(container);
    const shown = siblings.filter((entry) => visible.has(entry.id));
    const neighbour =
      shown[shown.findIndex((entry) => entry.id === id) + offset];
    if (!neighbour) return;
    const rest = siblings.filter((entry) => entry.id !== id);
    const at = rest.findIndex((entry) => entry.id === neighbour.id);
    await this.placeBookmark(
      id,
      container,
      offset < 0 ? neighbour.id : (rest[at + 1]?.id ?? null),
    );
  }

  private async remove(id: string): Promise<void> {
    try {
      await send({ type: "remove", id });
      this.announce(this.tr("bookmarkRemoved"));
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async toggleCurrent(): Promise<void> {
    if (!this.current) return;
    try {
      await send({ type: "toggle", url: this.current.url });
      this.announce(this.tr("repositorySaved"));
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async rename(item: Bookmark): Promise<void> {
    const label = prompt(
      this.tr("promptRename"),
      item.label ?? `${item.owner} / ${item.name}`,
    );
    if (label !== null) await send({ type: "rename", id: item.id, label });
  }

  private releaseMouseFocus(actions: HTMLElement): void {
    actions.addEventListener("click", (event) => {
      if (event.detail > 0)
        (event.target as HTMLElement).closest("button")?.blur();
    });
  }

  private closePicker(): void {
    this.picker?.dismiss();
    this.picker?.element.remove();
    this.picker = null;
  }

  private openPicker(folder: Folder): void {
    const previous = this.picker?.folderId;
    this.closePicker();
    if (previous === folder.id) return;
    const element = openFolderPicker({
      parent: this.panel,
      folder,
      lang: this.lang,
      onChange: (value) => {
        void send({ type: "style-folder", id: folder.id, ...value }).catch(
          (error) => this.announce(errorText(this.lang, error)),
        );
      },
      onClose: (restoreFocus) => {
        this.closePicker();
        if (restoreFocus)
          this.root
            .querySelector<HTMLElement>(
              `[data-id="folder:${CSS.escape(folder.id)}"] [data-action="style"]`,
            )
            ?.focus();
      },
    });
    const insidePicker = (event: Event): boolean =>
      event
        .composedPath()
        .some(
          (node) =>
            node === element ||
            (node instanceof HTMLElement && node.dataset.action === "style"),
        );
    const onPanelPointer = (event: Event) => {
      if (!insidePicker(event)) this.closePicker();
    };
    const onPagePointer = (event: Event) => {
      if (event.target !== this.host) this.closePicker();
    };
    this.root.addEventListener("pointerdown", onPanelPointer);
    document.addEventListener("pointerdown", onPagePointer);
    this.picker = {
      folderId: folder.id,
      element,
      dismiss: () => {
        this.root.removeEventListener("pointerdown", onPanelPointer);
        document.removeEventListener("pointerdown", onPagePointer);
      },
    };
  }

  private async renameFolder(folder: Folder): Promise<void> {
    const name = prompt(this.tr("promptRenameFolder"), folder.name);
    if (name === null || !name.trim() || name.trim() === folder.name) return;
    try {
      await send({
        type: "rename-folder",
        id: folder.id,
        name: name.trim().slice(0, 100),
      });
    } catch (error) {
      alert(errorText(this.lang, error));
    }
  }

  private async createFolder(): Promise<void> {
    const name = prompt(this.tr("promptFolder"));
    if (name?.trim())
      await send({ type: "add-folder", name: name.trim().slice(0, 100) });
  }

  private startHandleDrag(event: PointerEvent): void {
    if (event.button !== 0) return;
    const startX = event.clientX;
    const startY = event.clientY;
    let moved = false;
    this.handle.setPointerCapture(event.pointerId);
    const move = (next: PointerEvent) => {
      if (Math.abs(next.clientY - startY) + Math.abs(next.clientX - startX) > 6)
        moved = true;
      if (!moved) return;
      const ratio = (next.clientY - 36) / Math.max(1, innerHeight - 72);
      this.settings.handleY = Math.max(0, Math.min(1, ratio)) * 100;
      this.settings.side = next.clientX < innerWidth / 2 ? "left" : "right";
      this.renderSettings();
    };
    const end = () => {
      this.handle.removeEventListener("pointermove", move);
      this.handle.removeEventListener("pointerup", end);
      this.handle.removeEventListener("pointercancel", end);
      if (moved) {
        const swallow = (click: Event) => click.stopImmediatePropagation();
        this.handle.addEventListener("click", swallow, { capture: true });
        window.setTimeout(
          () => this.handle.removeEventListener("click", swallow, true),
          0,
        );
        void this.setSettings({
          handleY: this.settings.handleY,
          side: this.settings.side,
        });
      }
    };
    this.handle.addEventListener("pointermove", move);
    this.handle.addEventListener("pointerup", end);
    this.handle.addEventListener("pointercancel", end);
  }

  private startResize(event: PointerEvent, grip: HTMLElement): void {
    if (event.button !== 0) return;
    event.preventDefault();
    grip.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    const startWidth = this.settings.width;
    const move = (next: PointerEvent) => {
      const direction = this.settings.side === "right" ? -1 : 1;
      this.settings.width = Math.max(
        260,
        Math.min(520, startWidth + (next.clientX - startX) * direction),
      );
      this.renderSettings();
    };
    const end = () => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", end);
      grip.removeEventListener("pointercancel", end);
      void this.setSettings({ width: this.settings.width });
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", end);
    grip.addEventListener("pointercancel", end);
    this.resizeCleanup = end;
  }

  destroy(): void {
    this.closePicker();
    this.resizeCleanup?.();
    this.themeObserver.disconnect();
    this.colorScheme.removeEventListener("change", this.syncTheme);
    document.documentElement.style.paddingLeft = this.oldPadding.left;
    document.documentElement.style.paddingRight = this.oldPadding.right;
    this.host.remove();
  }
}

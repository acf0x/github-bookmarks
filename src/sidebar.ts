import {
  filterBookmarks,
  type Bookmark,
  type Folder,
  type Repository,
  type Settings,
  type State,
} from "./domain";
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
  private panelTitle: HTMLElement;
  private count: HTMLElement;
  private addCurrent: HTMLButtonElement;
  private pin: HTMLButtonElement;
  private status: HTMLElement;
  private settings: Settings;
  private bookmarks: Bookmark[] = [];
  private folders: Folder[] = [];
  private collapsed = new Set<string>();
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
    this.host.dataset.theme =
      this.settings.theme === "auto"
        ? dark
          ? "dark"
          : "light"
        : this.settings.theme;
  };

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
      heading("language"),
      this.languageSelect,
      heading("githubEnterprise"),
      hosts,
    );
    this.settingsView.append(header, body);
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
    const themeButton = this.root.querySelector<HTMLButtonElement>(
      '[data-action="theme"]',
    );
    if (themeButton) {
      const next = this.host.dataset.theme === "dark" ? "light" : "dark";
      themeButton.title = this.tr(
        next === "dark" ? "themeToDark" : "themeToLight",
      );
      themeButton.setAttribute(
        "aria-pressed",
        String(this.host.dataset.theme === "dark"),
      );
    }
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

  private renderList(): void {
    const active = this.root.activeElement as HTMLElement | null;
    const focused = active?.matches(":focus-visible") ? active : null;
    const focusedId = focused?.closest("[data-id]")?.getAttribute("data-id");
    const focusedAction = focused?.dataset.action;
    this.list.replaceChildren();
    this.count.textContent = String(this.bookmarks.length);
    const visible = filterBookmarks(this.bookmarks, this.search.value);
    for (const folder of this.folders)
      this.list.append(this.folderGroup(folder, visible));
    for (const item of visible.filter(
      (item) =>
        !item.folderId ||
        !this.folders.some((folder) => folder.id === item.folderId),
    ))
      this.list.append(this.row(item));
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

  private folderGroup(folder: Folder, visible: Bookmark[]): HTMLLIElement {
    const group = document.createElement("li");
    group.className = "folder";
    group.dataset.id = `folder:${folder.id}`;
    group.draggable = true;
    const header = document.createElement("div");
    header.className = "folder-header";
    const grip = document.createElement("span");
    grip.className = "grip";
    grip.append(icon("grip"));
    const collapsed = this.collapsed.has(folder.id);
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
    toggle.addEventListener("click", () => {
      if (!this.collapsed.delete(folder.id)) this.collapsed.add(folder.id);
      this.renderList();
    });
    const actions = document.createElement("div");
    actions.className = "row-actions";
    const up = button(this.tr("moveFolderUp", { name: folder.name }), "up");
    up.dataset.action = "up";
    up.addEventListener("click", () => void this.moveFolderBy(folder.id, -1));
    const down = button(
      this.tr("moveFolderDown", { name: folder.name }),
      "down",
    );
    down.dataset.action = "down";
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
      for (const item of visible.filter((item) => item.folderId === folder.id))
        children.append(this.row(item));

    const draggedFolder = (event: DragEvent): string | null => {
      const id = event.dataTransfer?.getData("text/plain") ?? "";
      return id.startsWith("folder:") ? id.slice(7) : null;
    };
    group.addEventListener("dragstart", (event) => {
      if (event.target !== group) return;
      event.dataTransfer?.setData("text/plain", `folder:${folder.id}`);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
      group.classList.add("dragging");
    });
    group.addEventListener("dragend", () => group.classList.remove("dragging"));
    group.addEventListener("dragover", (event) => {
      event.preventDefault();
      group.classList.add("drop-target");
    });
    group.addEventListener("dragleave", (event) => {
      if (!group.contains(event.relatedTarget as Node | null))
        group.classList.remove("drop-target");
    });
    group.addEventListener("drop", (event) => {
      event.preventDefault();
      group.classList.remove("drop-target");
      const folderId = draggedFolder(event);
      if (folderId) {
        if (folderId !== folder.id)
          void this.reorderFolders(folderId, folder.id);
        return;
      }
      const id = event.dataTransfer?.getData("text/plain");
      if (id) void send({ type: "move-folder", id, folderId: folder.id });
    });
    group.append(header, children);
    return group;
  }

  private row(item: Bookmark): HTMLLIElement {
    const row = document.createElement("li");
    row.className = "bookmark-row";
    row.dataset.id = item.id;
    if (item.id === this.current?.id) row.dataset.active = "true";
    row.draggable = true;
    row.addEventListener("dragstart", (event) => {
      event.stopPropagation();
      event.dataTransfer?.setData("text/plain", item.id);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
      row.classList.add("dragging");
    });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
    row.addEventListener("dragover", (event) => {
      if (event.dataTransfer?.types.includes("text/plain"))
        row.classList.add("drop-target");
      event.preventDefault();
    });
    row.addEventListener("dragleave", () =>
      row.classList.remove("drop-target"),
    );
    row.addEventListener("drop", (event) => {
      row.classList.remove("drop-target");
      const id = event.dataTransfer?.getData("text/plain");
      if (!id || id.startsWith("folder:")) return;
      event.preventDefault();
      event.stopPropagation();
      void this.reorder(id, item.id);
    });
    const grip = document.createElement("span");
    grip.className = "grip";
    grip.append(icon("grip"));
    const link = document.createElement("a");
    link.href = item.url;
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
    const display = item.label || item.name;
    const up = button(this.tr("moveUp", { name: item.name }), "up");
    up.dataset.action = "up";
    up.addEventListener("click", () => void this.moveBy(item.id, -1));
    const down = button(this.tr("moveDown", { name: item.name }), "down");
    down.dataset.action = "down";
    down.addEventListener("click", () => void this.moveBy(item.id, 1));
    const remove = button(this.tr("remove", { name: item.name }), "trash");
    remove.dataset.action = "remove";
    remove.addEventListener("click", () => void this.remove(item.id));
    const rename = button(this.tr("rename", { name: item.name }), "edit");
    rename.dataset.action = "rename";
    rename.addEventListener("click", () => void this.rename(item));
    const folder = document.createElement("select");
    folder.setAttribute("aria-label", this.tr("folderFor", { name: display }));
    folder.append(new Option(this.tr("noFolder"), ""));
    for (const entry of this.folders)
      folder.append(new Option(entry.name, entry.id));
    folder.value = item.folderId ?? "";
    folder.addEventListener(
      "change",
      () =>
        void send({
          type: "move-folder",
          id: item.id,
          folderId: folder.value || null,
        }),
    );
    actions.append(folder, rename, up, down, remove);
    this.releaseMouseFocus(actions);
    row.append(grip, link, actions);
    return row;
  }

  private async reorder(id: string, targetId: string): Promise<void> {
    try {
      await send({ type: "reorder", id, targetId });
      this.announce(this.tr("bookmarkMoved"));
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async reorderFolders(id: string, targetId: string): Promise<void> {
    try {
      await send({ type: "reorder-folder", id, targetId });
      this.announce(this.tr("folderMoved"));
    } catch (error) {
      this.announce(errorText(this.lang, error));
    }
  }

  private async moveFolderBy(id: string, offset: number): Promise<void> {
    const index = this.folders.findIndex((item) => item.id === id);
    const target = this.folders[index + offset];
    if (target) await this.reorderFolders(id, target.id);
  }

  private async moveBy(id: string, offset: number): Promise<void> {
    const index = this.bookmarks.findIndex((item) => item.id === id);
    const target = this.bookmarks[index + offset];
    if (target) await this.reorder(id, target.id);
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
    actions.addEventListener("change", (event) => {
      if (event.target instanceof HTMLSelectElement) event.target.blur();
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

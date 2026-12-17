import {
  DEFAULT_SETTINGS,
  placeBookmark,
  placeFolder,
  parseRepository,
  validateBookmarks,
  validateFolders,
  validateSettings,
  type Bookmark,
  type Folder,
  type Settings,
  type State,
} from "./domain";
import { LocalizedError } from "./i18n";
import { normalizeColor, normalizeIcon } from "./domain";
import { applyBackup, parseBackup, type ImportMode } from "./transfer";

export async function readState(): Promise<State> {
  const data = await chrome.storage.local.get([
    "bookmarks",
    "settings",
    "hosts",
    "folders",
  ]);
  return {
    bookmarks: validateBookmarks(data.bookmarks),
    folders: validateFolders(data.folders),
    settings: validateSettings(data.settings),
    hosts: Array.isArray(data.hosts)
      ? data.hosts.filter((host): host is string => typeof host === "string")
      : [],
  };
}

let pending: Promise<unknown> = Promise.resolve();

export function serialize<T>(operation: () => Promise<T>): Promise<T> {
  const next = pending.then(operation, operation);
  pending = next.catch(() => undefined);
  return next;
}

export async function toggleBookmark(url: string): Promise<Bookmark[]> {
  return serialize(async () => {
    const repo = parseRepository(url);
    if (!repo) throw new Error("Invalid repository URL");
    const { bookmarks } = await readState();
    const next = bookmarks.some((item) => item.id === repo.id)
      ? bookmarks.filter((item) => item.id !== repo.id)
      : [{ ...repo, addedAt: Date.now() }, ...bookmarks];
    await chrome.storage.local.set({ bookmarks: next });
    return next;
  });
}

export async function removeBookmark(id: string): Promise<Bookmark[]> {
  return serialize(async () => {
    const { bookmarks } = await readState();
    const next = bookmarks.filter((item) => item.id !== id);
    await chrome.storage.local.set({ bookmarks: next });
    return next;
  });
}

export async function renameBookmark(id: string, label: string): Promise<void> {
  await serialize(async () => {
    const { bookmarks } = await readState();
    const item = bookmarks.find((entry) => entry.id === id);
    if (!item) return;
    const next = bookmarks.map((entry) =>
      entry.id === id
        ? { ...entry, label: label.trim().slice(0, 100) || undefined }
        : entry,
    );
    await chrome.storage.local.set({ bookmarks: next });
  });
}

export async function addFolder(name: string): Promise<void> {
  await serialize(async () => {
    const clean = name.trim().slice(0, 100);
    if (!clean) return;
    const { folders } = await readState();
    if (
      folders.some(
        (folder) =>
          folder.name.toLocaleLowerCase() === clean.toLocaleLowerCase(),
      )
    )
      throw new LocalizedError("errFolderExists");
    await chrome.storage.local.set({
      folders: [...folders, { id: crypto.randomUUID(), name: clean }],
    });
  });
}

export async function removeFolder(id: string): Promise<void> {
  await serialize(async () => {
    const { folders, bookmarks } = await readState();
    await chrome.storage.local.set({
      folders: folders.filter((folder) => folder.id !== id),
      bookmarks: bookmarks.map((item) =>
        item.folderId === id ? { ...item, folderId: undefined } : item,
      ),
    });
  });
}

export async function moveBookmarkTo(
  id: string,
  folderId: string | null,
  beforeId: string | null,
): Promise<void> {
  await serialize(async () => {
    const { bookmarks, folders } = await readState();
    if (folderId && !folders.some((folder) => folder.id === folderId)) return;
    const next = placeBookmark(bookmarks, id, folderId, beforeId);
    if (next !== bookmarks) await chrome.storage.local.set({ bookmarks: next });
  });
}

export async function importBackup(
  json: string,
  mode: ImportMode,
): Promise<{ bookmarks: number; folders: number }> {
  const parsed = parseBackup(json);
  return serialize(async () => {
    const current = await readState();
    const next = applyBackup(current, parsed, mode);
    await chrome.storage.local.set({
      bookmarks: next.bookmarks,
      folders: next.folders,
    });
    return { bookmarks: next.bookmarks.length, folders: next.folders.length };
  });
}

export async function renameFolder(id: string, name: string): Promise<void> {
  await serialize(async () => {
    const clean = name.trim().slice(0, 100);
    if (!clean) return;
    const { folders } = await readState();
    if (!folders.some((folder) => folder.id === id)) return;
    if (
      folders.some(
        (folder) =>
          folder.id !== id &&
          folder.name.toLocaleLowerCase() === clean.toLocaleLowerCase(),
      )
    )
      throw new LocalizedError("errFolderExists");
    await chrome.storage.local.set({
      folders: folders.map((folder) =>
        folder.id === id ? { ...folder, name: clean } : folder,
      ),
    });
  });
}

export interface FolderStyle {
  icon: string | null;
  color: string | null;
}

export async function styleFolder(
  id: string,
  style: FolderStyle,
): Promise<void> {
  await serialize(async () => {
    const { folders } = await readState();
    if (!folders.some((folder) => folder.id === id)) return;
    const icon = style.icon === null ? undefined : normalizeIcon(style.icon);
    const color =
      style.color === null ? undefined : normalizeColor(style.color);
    if (style.icon !== null && !icon) throw new LocalizedError("errBadIcon");
    if (style.color !== null && !color) throw new LocalizedError("errBadColor");
    await chrome.storage.local.set({
      folders: folders.map((folder) => {
        if (folder.id !== id) return folder;
        return {
          id: folder.id,
          name: folder.name,
          ...(icon ? { icon } : {}),
          ...(color ? { color } : {}),
          ...(folder.collapsed ? { collapsed: true } : {}),
        };
      }),
    });
  });
}

export async function moveFolderTo(
  id: string,
  beforeId: string | null,
): Promise<void> {
  await serialize(async () => {
    const { folders } = await readState();
    const next = placeFolder(folders, id, beforeId);
    if (next !== folders) await chrome.storage.local.set({ folders: next });
  });
}

export async function setFolderCollapsed(
  id: string,
  collapsed: boolean,
): Promise<void> {
  await serialize(async () => {
    const { folders } = await readState();
    const folder = folders.find((entry) => entry.id === id);
    if (!folder || (folder.collapsed === true) === collapsed) return;
    await chrome.storage.local.set({
      folders: folders.map((entry) => {
        if (entry.id !== id) return entry;
        const next: Folder = { ...entry };
        if (collapsed) next.collapsed = true;
        else delete next.collapsed;
        return next;
      }),
    });
  });
}

export async function updateSettings(
  patch: Partial<Settings>,
): Promise<Settings> {
  return serialize(async () => {
    const { settings } = await readState();
    const next = validateSettings({ ...settings, ...patch });
    await chrome.storage.local.set({ settings: next });
    return next;
  });
}

export async function initializeStore(): Promise<void> {
  const data = await chrome.storage.local.get(["settings"]);
  if (!data.settings)
    await chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
}

import {
  normalizeColor,
  normalizeIcon,
  parseRepository,
  type Bookmark,
  type Folder,
  type Repository,
} from "./domain";
import { LocalizedError } from "./i18n";

export const MAX_IMPORT_CHARS = 2_000_000;
export const MAX_IMPORT_BOOKMARKS = 5000;
export const MAX_IMPORT_FOLDERS = 500;

export type ImportMode = "merge" | "replace";

export interface BackupBookmark {
  url: string;
  label?: string;
  folder?: string;
  addedAt: number;
}

export interface BackupFolder {
  name: string;
  icon?: string;
  color?: string;
}

export interface BackupDocument {
  version: 1;
  folders: (string | BackupFolder)[];
  bookmarks: BackupBookmark[];
}

export interface ParsedBookmark {
  repo: Repository;
  label?: string;
  folder?: string;
  addedAt?: number;
}

export interface ParsedBackup {
  folders: BackupFolder[];
  bookmarks: ParsedBookmark[];
}

export interface Collection {
  bookmarks: Bookmark[];
  folders: Folder[];
}

const folderKey = (name: string): string => name.toLocaleLowerCase();

export function createBackup(
  bookmarks: Bookmark[],
  folders: Folder[],
): BackupDocument {
  // Older versions allowed duplicate names. Assign distinct export names so a
  // restore never silently merges their bookmarks or folder styles.
  const used = new Set(
    folders.map((folder) => folder.name.toLocaleLowerCase()),
  );
  const names = new Map<string, string>();
  for (const folder of folders) {
    let name = folder.name;
    if (
      names.size &&
      [...names.values()].some(
        (value) => value.toLocaleLowerCase() === name.toLocaleLowerCase(),
      )
    ) {
      let suffix = 2;
      do {
        const tail = ` (${suffix++})`;
        name = `${folder.name.slice(0, 100 - tail.length)}${tail}`;
      } while (used.has(name.toLocaleLowerCase()));
    }
    used.add(name.toLocaleLowerCase());
    names.set(folder.id, name);
  }
  return {
    version: 1,
    folders: folders.map((folder) => {
      const name = names.get(folder.id) ?? folder.name;
      return folder.icon || folder.color
        ? {
            name,
            ...(folder.icon ? { icon: folder.icon } : {}),
            ...(folder.color ? { color: folder.color } : {}),
          }
        : name;
    }),
    bookmarks: bookmarks.map((item) => {
      const folder = item.folderId ? names.get(item.folderId) : undefined;
      return {
        url: item.url,
        ...(item.label ? { label: item.label } : {}),
        ...(folder ? { folder } : {}),
        addedAt: item.addedAt,
      };
    }),
  };
}

export function formatBackup(bookmarks: Bookmark[], folders: Folder[]): string {
  return `${JSON.stringify(createBackup(bookmarks, folders), null, 2)}\n`;
}

function text(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function folderName(value: unknown, where: string): string {
  const name = text(
    value && typeof value === "object"
      ? (value as Record<string, unknown>).name
      : value,
  );
  if (!name) throw new LocalizedError("importFolderName", { where });
  if (name.length > 100)
    throw new LocalizedError("importNameTooLong", { where });
  return name;
}

function style(
  value: unknown,
  normalize: (value: unknown) => string | undefined,
  key: "importBadIcon" | "importBadColor",
  where: string,
): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  const normalized = normalize(value);
  if (!normalized) throw new LocalizedError(key, { where });
  return normalized;
}

export function parseBackup(json: string): ParsedBackup {
  if (json.length > MAX_IMPORT_CHARS)
    throw new LocalizedError("importTooLarge");
  let root: unknown;
  try {
    root = JSON.parse(json);
  } catch (error) {
    throw new LocalizedError("importInvalidJson", {
      detail: error instanceof Error ? error.message : "parse error",
    });
  }
  const data =
    root && typeof root === "object" && !Array.isArray(root)
      ? (root as Record<string, unknown>)
      : null;
  const rawBookmarks = Array.isArray(root) ? root : data?.bookmarks;
  const rawFolders = data?.folders ?? [];
  if (!Array.isArray(rawBookmarks))
    throw new LocalizedError("importNeedBookmarks");
  if (!Array.isArray(rawFolders))
    throw new LocalizedError("importFoldersArray");
  if (rawBookmarks.length > MAX_IMPORT_BOOKMARKS)
    throw new LocalizedError("importTooManyBookmarks", {
      max: MAX_IMPORT_BOOKMARKS,
    });
  if (rawFolders.length > MAX_IMPORT_FOLDERS)
    throw new LocalizedError("importTooManyFolders", {
      max: MAX_IMPORT_FOLDERS,
    });

  const folders = new Map<string, BackupFolder>();
  rawFolders.forEach((entry, index) => {
    const where = `folders[${index}]`;
    const name = folderName(entry, where);
    const fields =
      entry && typeof entry === "object" && !Array.isArray(entry)
        ? (entry as Record<string, unknown>)
        : {};
    const icon = style(fields.icon, normalizeIcon, "importBadIcon", where);
    const color = style(fields.color, normalizeColor, "importBadColor", where);
    const key = folderKey(name);
    folders.set(key, {
      ...folders.get(key),
      name: folders.get(key)?.name ?? name,
      ...(icon ? { icon } : {}),
      ...(color ? { color } : {}),
    });
  });

  const seen = new Set<string>();
  const bookmarks: ParsedBookmark[] = [];
  rawBookmarks.forEach((entry, index) => {
    const where = `bookmarks[${index}]`;
    const fields: Record<string, unknown> =
      entry && typeof entry === "object" && !Array.isArray(entry)
        ? (entry as Record<string, unknown>)
        : { url: entry };
    const url = text(fields.url);
    if (!url) throw new LocalizedError("importMissingUrl", { where });
    const repo = parseRepository(url);
    if (!repo) throw new LocalizedError("importBadUrl", { where, url });
    if (seen.has(repo.id)) return;
    seen.add(repo.id);
    const label = text(fields.label)?.slice(0, 100);
    const folder = fields.folder;
    const name =
      folder === undefined ||
      folder === null ||
      (typeof folder === "string" && !folder.trim())
        ? undefined
        : folderName(folder, `${where}.folder`);
    if (name && !folders.has(folderKey(name)))
      folders.set(folderKey(name), { name });
    const canonicalName = name ? folders.get(folderKey(name))?.name : undefined;
    bookmarks.push({
      repo,
      ...(label ? { label } : {}),
      ...(canonicalName ? { folder: canonicalName } : {}),
      ...(typeof fields.addedAt === "number" &&
      Number.isFinite(fields.addedAt) &&
      fields.addedAt >= 0
        ? { addedAt: fields.addedAt }
        : {}),
    });
  });
  if (folders.size > MAX_IMPORT_FOLDERS)
    throw new LocalizedError("importTooManyFolders", {
      max: MAX_IMPORT_FOLDERS,
    });
  return { folders: [...folders.values()], bookmarks };
}

export function applyBackup(
  current: Collection,
  parsed: ParsedBackup,
  mode: ImportMode,
  now = Date.now(),
  newId: () => string = () => crypto.randomUUID(),
): Collection {
  const reusable = new Map(
    current.folders.map((folder) => [folderKey(folder.name), folder]),
  );
  const folders = mode === "merge" ? [...current.folders] : [];
  const byName = new Map(
    folders.map((folder) => [folderKey(folder.name), folder.id]),
  );
  const ensureFolder = (name: string, look?: BackupFolder): string => {
    const key = folderKey(name);
    const known = byName.get(key);
    if (known) {
      if (look && (look.icon || look.color))
        folders.forEach((folder, index) => {
          if (folder.id === known)
            folders[index] = {
              ...folder,
              ...(look.icon ? { icon: look.icon } : {}),
              ...(look.color ? { color: look.color } : {}),
            };
        });
      return known;
    }
    const previous = reusable.get(key);
    const id = previous?.id ?? newId();
    folders.push({
      id,
      name,
      ...(look?.icon ? { icon: look.icon } : {}),
      ...(look?.color ? { color: look.color } : {}),
      ...(previous?.collapsed ? { collapsed: true } : {}),
    });
    byName.set(key, id);
    return id;
  };
  for (const entry of parsed.folders) ensureFolder(entry.name, entry);

  const existing = new Map(current.bookmarks.map((item) => [item.id, item]));
  const bookmarks: Bookmark[] = mode === "merge" ? [...current.bookmarks] : [];
  const position = new Map(bookmarks.map((item, index) => [item.id, index]));
  for (const entry of parsed.bookmarks) {
    const folderId = entry.folder ? ensureFolder(entry.folder) : undefined;
    const index = position.get(entry.repo.id);
    if (index !== undefined) {
      const kept = bookmarks[index];
      if (kept)
        bookmarks[index] = {
          ...kept,
          ...(entry.label ? { label: entry.label } : {}),
          ...(folderId ? { folderId } : {}),
        };
      continue;
    }
    position.set(entry.repo.id, bookmarks.length);
    bookmarks.push({
      ...entry.repo,
      addedAt: entry.addedAt ?? existing.get(entry.repo.id)?.addedAt ?? now,
      ...(entry.label ? { label: entry.label } : {}),
      ...(folderId ? { folderId } : {}),
    });
  }
  return { bookmarks, folders };
}

import {
  DEFAULT_DARK_BACKGROUND,
  DEFAULT_LIGHT_BACKGROUND,
  normalizeHexColor,
} from "./background-color";
import { FOLDER_ICONS } from "./folder-icons";

export interface Repository {
  id: string;
  origin: string;
  owner: string;
  name: string;
  url: string;
}

export interface Bookmark extends Repository {
  addedAt: number;
  label?: string;
  folderId?: string;
}

export interface Folder {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  collapsed?: boolean;
}

export interface Settings {
  open: boolean;
  pinned: boolean;
  side: "left" | "right";
  width: number;
  handleY: number;
  theme: "auto" | "light" | "dark";
  lightBackground: string;
  darkBackground: string;
  language: "auto" | "en" | "es";
}

export interface State {
  bookmarks: Bookmark[];
  settings: Settings;
  hosts: string[];
  folders: Folder[];
}

export const DEFAULT_SETTINGS: Settings = {
  open: false,
  pinned: false,
  side: "right",
  width: 320,
  handleY: 40,
  theme: "auto",
  lightBackground: DEFAULT_LIGHT_BACKGROUND,
  darkBackground: DEFAULT_DARK_BACKGROUND,
  language: "auto",
};

const reservedOwners = new Set([
  "about",
  "account",
  "apps",
  "codespaces",
  "collections",
  "dashboard",
  "enterprises",
  "events",
  "explore",
  "features",
  "gist",
  "issues",
  "login",
  "logout",
  "marketplace",
  "new",
  "notifications",
  "organizations",
  "orgs",
  "pricing",
  "pulls",
  "search",
  "security",
  "sessions",
  "settings",
  "signup",
  "sponsors",
  "stars",
  "team",
  "topics",
  "trending",
  "users",
]);
const part = /^[A-Za-z0-9_.-]+$/;

export function parseRepository(input: string): Repository | null {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port)
    return null;
  const segments = url.pathname.split("/").filter(Boolean);
  const owner = segments[0];
  const name = segments[1];
  if (!owner || !name || !part.test(owner) || !part.test(name)) return null;
  if (reservedOwners.has(owner.toLowerCase())) return null;
  if (name === "." || name === "..") return null;
  const origin = url.origin.toLowerCase();
  const id = `${origin}/${owner.toLowerCase()}/${name.toLowerCase()}`;
  return { id, origin, owner, name, url: `${origin}/${owner}/${name}` };
}

export function isRepositoryDocument(doc: Document, repo: Repository): boolean {
  const nwo = doc.querySelector<HTMLMetaElement>(
    'meta[name="octolytics-dimension-repository_nwo"]',
  )?.content;
  if (nwo)
    return (
      nwo.trim().toLocaleLowerCase() ===
      `${repo.owner}/${repo.name}`.toLocaleLowerCase()
    );
  const marker = doc.querySelector(
    'meta[name="octolytics-dimension-repository_id"], #repository-container-header, [data-testid="repository-container-header"], [data-testid="repo-header-actions"]',
  );
  if (!marker) return false;
  if (
    doc.querySelector(
      '[data-testid="repo-header-actions"], #repository-container-header',
    )
  )
    return true;
  return Array.from(
    doc.querySelectorAll(
      "header h1, .repohead h1, .pagehead h1, #repository-container-header h1",
    ),
  ).some((heading) =>
    heading.textContent
      ?.toLocaleLowerCase()
      .includes(repo.name.toLocaleLowerCase()),
  );
}

export function normalizeHostname(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed || /[\s/@?#]/.test(trimmed.replace(/^https:\/\//i, "")))
    return null;
  let url: URL;
  try {
    url = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }
  if (
    url.protocol !== "https:" ||
    url.port ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  )
    return null;
  const host = url.hostname.toLowerCase();
  if (
    host === "github.com" ||
    host === "localhost" ||
    !host
      .split(".")
      .every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
    !host.includes(".") ||
    host.includes("..")
  )
    return null;
  return host;
}

export function filterBookmarks(
  bookmarks: Bookmark[],
  query: string,
): Bookmark[] {
  const term = query.trim().toLocaleLowerCase();
  return term
    ? bookmarks.filter((item) =>
        `${item.owner} ${item.name} ${item.label ?? ""} ${new URL(item.origin).hostname}`
          .toLocaleLowerCase()
          .includes(term),
      )
    : bookmarks;
}

function insertAt<T>(items: T[], index: number, item: T): T[] {
  const result = [...items];
  result.splice(index, 0, item);
  return result;
}

export function placeFolder(
  folders: Folder[],
  id: string,
  beforeId: string | null,
): Folder[] {
  const moving = folders.find((folder) => folder.id === id);
  if (!moving || beforeId === id) return folders;
  const rest = folders.filter((folder) => folder.id !== id);
  const index =
    beforeId === null
      ? rest.length
      : rest.findIndex((folder) => folder.id === beforeId);
  if (index < 0) return folders;
  const result = insertAt(rest, index, moving);
  return result.every((folder, i) => folder === folders[i]) ? folders : result;
}

export function placeBookmark(
  bookmarks: Bookmark[],
  id: string,
  folderId: string | null,
  beforeId: string | null,
): Bookmark[] {
  const moving = bookmarks.find((item) => item.id === id);
  if (!moving || beforeId === id) return bookmarks;
  const rest = bookmarks.filter((item) => item.id !== id);
  const moved: Bookmark = { ...moving };
  delete moved.folderId;
  if (folderId) moved.folderId = folderId;
  let index: number;
  if (beforeId === null) {
    let last = -1;
    rest.forEach((item, i) => {
      if ((item.folderId ?? null) === folderId) last = i;
    });
    index = last < 0 ? rest.length : last + 1;
  } else {
    index = rest.findIndex((item) => item.id === beforeId);
    if (index < 0) return bookmarks;
  }
  const result = insertAt(rest, index, moved);
  const same = result.every(
    (item, i) =>
      item.id === bookmarks[i]?.id &&
      (item.folderId ?? null) === (bookmarks[i]?.folderId ?? null),
  );
  return same ? bookmarks : result;
}

export function validateSettings(value: unknown): Settings {
  const data =
    value && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};
  return {
    open: typeof data.open === "boolean" ? data.open : DEFAULT_SETTINGS.open,
    pinned:
      typeof data.pinned === "boolean" ? data.pinned : DEFAULT_SETTINGS.pinned,
    side: data.side === "left" ? "left" : "right",
    width:
      typeof data.width === "number" && Number.isFinite(data.width)
        ? Math.max(260, Math.min(520, Math.round(data.width)))
        : DEFAULT_SETTINGS.width,
    handleY:
      typeof data.handleY === "number" && Number.isFinite(data.handleY)
        ? Math.max(0, Math.min(100, data.handleY))
        : DEFAULT_SETTINGS.handleY,
    theme:
      data.theme === "dark" || data.theme === "light" ? data.theme : "auto",
    lightBackground:
      normalizeHexColor(data.lightBackground) ??
      DEFAULT_SETTINGS.lightBackground,
    darkBackground:
      normalizeHexColor(data.darkBackground) ?? DEFAULT_SETTINGS.darkBackground,
    language:
      data.language === "en" || data.language === "es" ? data.language : "auto",
  };
}

export function validateBookmarks(value: unknown): Bookmark[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: Bookmark[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object" || typeof entry.url !== "string")
      continue;
    const repo = parseRepository(entry.url);
    if (!repo || seen.has(repo.id) || typeof entry.addedAt !== "number")
      continue;
    seen.add(repo.id);
    result.push({
      ...repo,
      addedAt: entry.addedAt,
      ...(typeof entry.label === "string" && entry.label.trim()
        ? { label: entry.label.trim().slice(0, 100) }
        : {}),
      ...(typeof entry.folderId === "string"
        ? { folderId: entry.folderId }
        : {}),
    });
  }
  return result;
}

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export function normalizeColor(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  if (/^#[0-9a-f]{3}$/i.test(text))
    return `#${[...text.slice(1)].map((char) => char + char).join("")}`.toLowerCase();
  return HEX_COLOR.test(text) ? text.toLowerCase() : undefined;
}

export function normalizeIcon(value: unknown): string | undefined {
  return typeof value === "string" && Object.hasOwn(FOLDER_ICONS, value)
    ? value
    : undefined;
}

export function validateFolders(value: unknown): Folder[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: Folder[] = [];
  for (const entry of value) {
    if (
      !entry ||
      typeof entry.id !== "string" ||
      typeof entry.name !== "string" ||
      !entry.id ||
      !entry.name.trim() ||
      seen.has(entry.id)
    )
      continue;
    seen.add(entry.id);
    const icon = normalizeIcon(entry.icon);
    const color = normalizeColor(entry.color);
    result.push({
      id: entry.id,
      name: entry.name.trim().slice(0, 100),
      ...(icon ? { icon } : {}),
      ...(color ? { color } : {}),
      ...(entry.collapsed === true ? { collapsed: true } : {}),
    });
  }
  return result;
}

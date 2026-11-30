import { normalizeHexColor } from "./background-color";
import type { Settings } from "./domain";
import { MAX_IMPORT_CHARS, type ImportMode } from "./transfer";

export type Message =
  | { type: "state" }
  | { type: "toggle"; url: string }
  | { type: "remove"; id: string }
  | { type: "rename"; id: string; label: string }
  | { type: "add-folder"; name: string }
  | { type: "remove-folder"; id: string }
  | {
      type: "place-bookmark";
      id: string;
      folderId: string | null;
      beforeId: string | null;
    }
  | { type: "place-folder"; id: string; beforeId: string | null }
  | { type: "collapse-folder"; id: string; collapsed: boolean }
  | { type: "rename-folder"; id: string; name: string }
  | {
      type: "style-folder";
      id: string;
      icon: string | null;
      color: string | null;
    }
  | { type: "settings"; patch: Partial<Settings> }
  | { type: "import"; json: string; mode: ImportMode }
  | { type: "open-options" }
  | { type: "add-host"; host: string }
  | { type: "remove-host"; host: string };

export function validateMessage(value: unknown): Message | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  switch (data.type) {
    case "state":
      return { type: "state" };
    case "toggle":
      return typeof data.url === "string" && data.url.length < 2048
        ? { type: "toggle", url: data.url }
        : null;
    case "remove":
      return typeof data.id === "string" && data.id.length < 2048
        ? { type: "remove", id: data.id }
        : null;
    case "rename":
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        typeof data.label === "string" &&
        data.label.length <= 100
        ? { type: "rename", id: data.id, label: data.label }
        : null;
    case "add-folder":
      return typeof data.name === "string" &&
        !!data.name.trim() &&
        data.name.length <= 100
        ? { type: "add-folder", name: data.name }
        : null;
    case "remove-folder":
      return typeof data.id === "string" && data.id.length < 2048
        ? { type: "remove-folder", id: data.id }
        : null;
    case "rename-folder":
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        typeof data.name === "string" &&
        !!data.name.trim() &&
        data.name.length <= 100
        ? { type: "rename-folder", id: data.id, name: data.name }
        : null;
    case "style-folder":
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        (data.icon === null ||
          (typeof data.icon === "string" && data.icon.length <= 64)) &&
        (data.color === null ||
          (typeof data.color === "string" && data.color.length <= 16))
        ? {
            type: "style-folder",
            id: data.id,
            icon: data.icon,
            color: data.color,
          }
        : null;
    case "place-bookmark": {
      const ref = (value: unknown) =>
        value === null || (typeof value === "string" && value.length < 2048);
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        ref(data.folderId) &&
        ref(data.beforeId)
        ? {
            type: "place-bookmark",
            id: data.id,
            folderId: data.folderId as string | null,
            beforeId: data.beforeId as string | null,
          }
        : null;
    }
    case "place-folder":
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        (data.beforeId === null ||
          (typeof data.beforeId === "string" && data.beforeId.length < 2048))
        ? { type: "place-folder", id: data.id, beforeId: data.beforeId }
        : null;
    case "collapse-folder":
      return typeof data.id === "string" &&
        data.id.length < 2048 &&
        typeof data.collapsed === "boolean"
        ? { type: "collapse-folder", id: data.id, collapsed: data.collapsed }
        : null;
    case "settings": {
      if (
        !data.patch ||
        typeof data.patch !== "object" ||
        Array.isArray(data.patch)
      )
        return null;
      const patch = data.patch as Record<string, unknown>;
      if (
        Object.keys(patch).some(
          (key) =>
            ![
              "open",
              "pinned",
              "side",
              "width",
              "handleY",
              "theme",
              "lightBackground",
              "darkBackground",
              "language",
            ].includes(key),
        )
      )
        return null;
      if ("open" in patch && typeof patch.open !== "boolean") return null;
      if ("pinned" in patch && typeof patch.pinned !== "boolean") return null;
      if ("side" in patch && patch.side !== "left" && patch.side !== "right")
        return null;
      if (
        "width" in patch &&
        (typeof patch.width !== "number" || !Number.isFinite(patch.width))
      )
        return null;
      if (
        "handleY" in patch &&
        (typeof patch.handleY !== "number" || !Number.isFinite(patch.handleY))
      )
        return null;
      if (
        "theme" in patch &&
        !["auto", "light", "dark"].includes(String(patch.theme))
      )
        return null;
      for (const key of ["lightBackground", "darkBackground"] as const)
        if (key in patch && normalizeHexColor(patch[key]) === null) return null;
      if (
        "language" in patch &&
        !["auto", "en", "es"].includes(String(patch.language))
      )
        return null;
      return { type: "settings", patch: patch as Partial<Settings> };
    }
    case "import":
      return typeof data.json === "string" &&
        data.json.length <= MAX_IMPORT_CHARS &&
        (data.mode === "merge" || data.mode === "replace")
        ? { type: "import", json: data.json, mode: data.mode }
        : null;
    case "open-options":
      return { type: "open-options" };
    case "add-host":
    case "remove-host":
      return typeof data.host === "string" && data.host.length < 254
        ? { type: data.type, host: data.host }
        : null;
    default:
      return null;
  }
}

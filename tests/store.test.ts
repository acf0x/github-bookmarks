import { beforeEach, expect, it, vi } from "vitest";
import { parseRepository } from "../src/domain";
import {
  addFolder,
  importBackup,
  moveToFolder,
  readState,
  removeFolder,
  renameBookmark,
  renameFolder,
  styleFolder,
  removeBookmark,
  reorderBookmark,
  reorderFolder,
  toggleBookmark,
  updateSettings,
} from "../src/store";

let data: Record<string, unknown>;
let writes: unknown[];

beforeEach(() => {
  data = {};
  writes = [];
  vi.stubGlobal("chrome", {
    storage: {
      local: {
        get: vi.fn(async () => ({ ...data })),
        set: vi.fn(async (patch: Record<string, unknown>) => {
          await new Promise((resolve) => setTimeout(resolve, 2));
          Object.assign(data, patch);
          writes.push(patch);
        }),
      },
    },
  });
});

it("serializes concurrent toggles without losing updates", async () => {
  const url = "https://github.company.example/acme/tool";
  await Promise.all([
    toggleBookmark(url),
    toggleBookmark(url),
    toggleBookmark(url),
  ]);
  expect((await readState()).bookmarks).toHaveLength(1);
  expect(writes).toHaveLength(3);
});

it("prevents duplicates, removes, reorders, and persists settings", async () => {
  const first = "https://github.company.example/acme/tool";
  const second = "https://github.company.example/acme/other";
  await toggleBookmark(first);
  await toggleBookmark(second);
  await reorderBookmark(
    parseRepository(first)!.id,
    parseRepository(second)!.id,
  );
  expect((await readState()).bookmarks[0]?.name).toBe("tool");
  await removeBookmark(parseRepository(first)!.id);
  expect((await readState()).bookmarks.map((item) => item.name)).toEqual([
    "other",
  ]);
  await updateSettings({ side: "left", width: 340 });
  expect((await readState()).settings).toMatchObject({
    side: "left",
    width: 340,
  });
});

it("renames bookmarks and restores the default name when empty", async () => {
  const url = "https://github.company.example/acme/tool";
  const id = parseRepository(url)!.id;
  await toggleBookmark(url);
  await renameBookmark(id, "  My tool  ");
  expect((await readState()).bookmarks[0]?.label).toBe("My tool");
  await renameBookmark(id, "   ");
  expect((await readState()).bookmarks[0]?.label).toBeUndefined();
});

it("groups bookmarks in folders and ungroups them on folder removal", async () => {
  const url = "https://github.company.example/acme/tool";
  const id = parseRepository(url)!.id;
  await toggleBookmark(url);
  await addFolder("  Infra  ");
  const folder = (await readState()).folders[0]!;
  expect(folder.name).toBe("Infra");
  await moveToFolder(id, "missing");
  expect((await readState()).bookmarks[0]?.folderId).toBeUndefined();
  await moveToFolder(id, folder.id);
  expect((await readState()).bookmarks[0]?.folderId).toBe(folder.id);
  await removeFolder(folder.id);
  const state = await readState();
  expect(state.folders).toEqual([]);
  expect(state.bookmarks[0]?.folderId).toBeUndefined();
});

it("persists handle position and theme", async () => {
  await updateSettings({ handleY: 72, theme: "dark" });
  expect((await readState()).settings).toMatchObject({
    handleY: 72,
    theme: "dark",
  });
  await updateSettings({ handleY: 500 });
  expect((await readState()).settings.handleY).toBe(100);
});

it("imports a JSON list in replace and merge modes", async () => {
  await toggleBookmark("https://github.com/acme/old");
  const json = JSON.stringify({
    folders: ["live"],
    bookmarks: [
      { url: "https://github.com/acme/tool", label: "Tool", folder: "live" },
    ],
  });
  expect(await importBackup(json, "merge")).toEqual({
    bookmarks: 2,
    folders: 1,
  });
  expect((await readState()).bookmarks.map((item) => item.name)).toEqual([
    "old",
    "tool",
  ]);
  expect(await importBackup(json, "replace")).toEqual({
    bookmarks: 1,
    folders: 1,
  });
  const state = await readState();
  expect(state.bookmarks).toHaveLength(1);
  expect(state.bookmarks[0]).toMatchObject({
    label: "Tool",
    folderId: state.folders[0]?.id,
  });
});

it("rejects invalid imports without touching stored data", async () => {
  await toggleBookmark("https://github.com/acme/old");
  const before = writes.length;
  await expect(importBackup("{nope", "replace")).rejects.toThrow(
    /Invalid JSON/,
  );
  await expect(importBackup("[42]", "replace")).rejects.toThrow(
    /bookmarks\[0\]/,
  );
  expect(writes).toHaveLength(before);
  expect((await readState()).bookmarks).toHaveLength(1);
});

it("reorders folders and ignores unknown ids", async () => {
  await addFolder("A");
  await addFolder("B");
  await addFolder("C");
  const [a, , c] = (await readState()).folders;
  await reorderFolder(c!.id, a!.id);
  expect((await readState()).folders.map((item) => item.name)).toEqual([
    "C",
    "A",
    "B",
  ]);
  const before = writes.length;
  await reorderFolder("missing", a!.id);
  await reorderFolder(a!.id, a!.id);
  expect(writes).toHaveLength(before);
});

it("persists the interface language and defaults to auto", async () => {
  expect((await readState()).settings.language).toBe("auto");
  await updateSettings({ language: "es" });
  expect((await readState()).settings.language).toBe("es");
  await updateSettings({ language: "xx" as never });
  expect((await readState()).settings.language).toBe("auto");
});

it("renames folders, trims, ignores unknown ids and rejects duplicates", async () => {
  await addFolder("Infra");
  await addFolder("Apps");
  const [infra, apps] = (await readState()).folders;
  await renameFolder(infra!.id, "  Platform  ");
  expect((await readState()).folders.map((item) => item.name)).toEqual([
    "Platform",
    "Apps",
  ]);
  await expect(renameFolder(apps!.id, "platform")).rejects.toThrow(
    /already exists/,
  );
  await renameFolder(apps!.id, "APPS");
  expect((await readState()).folders[1]?.name).toBe("APPS");
  const before = writes.length;
  await renameFolder("missing", "x");
  await renameFolder(infra!.id, "   ");
  expect(writes).toHaveLength(before);
  expect((await readState()).folders[0]?.id).toBe(infra!.id);
});

it("styles folders with an icon and color and clears them", async () => {
  await addFolder("Infra");
  const id = (await readState()).folders[0]!.id;
  await styleFolder(id, { icon: "cloud", color: "#ABCDEF" });
  expect((await readState()).folders[0]).toEqual({
    id,
    name: "Infra",
    icon: "cloud",
    color: "#abcdef",
  });
  await renameFolder(id, "Platform");
  expect((await readState()).folders[0]).toMatchObject({
    name: "Platform",
    icon: "cloud",
    color: "#abcdef",
  });
  await styleFolder(id, { icon: null, color: "#112233" });
  expect((await readState()).folders[0]).toEqual({
    id,
    name: "Platform",
    color: "#112233",
  });
  await styleFolder(id, { icon: null, color: null });
  expect((await readState()).folders[0]).toEqual({ id, name: "Platform" });
});

it("rejects unknown icons and invalid colors without writing", async () => {
  await addFolder("Infra");
  const id = (await readState()).folders[0]!.id;
  const before = writes.length;
  await expect(
    styleFolder(id, { icon: "<script>", color: null }),
  ).rejects.toThrow(/icon/);
  await expect(
    styleFolder(id, { icon: null, color: "url(x)" }),
  ).rejects.toThrow(/color/i);
  await styleFolder("missing", { icon: "cloud", color: null });
  expect(writes).toHaveLength(before);
});

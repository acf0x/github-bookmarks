import { expect, it } from "vitest";
import { parseRepository, type Bookmark } from "../src/domain";
import {
  applyBackup,
  createBackup,
  formatBackup,
  parseBackup,
} from "../src/transfer";

function bookmark(url: string, extra: Partial<Bookmark> = {}): Bookmark {
  const repo = parseRepository(url);
  if (!repo) throw new Error("bad url");
  return { ...repo, addedAt: 1, ...extra };
}

const folders = [{ id: "f1", name: "live" }];
const bookmarks = [
  bookmark("https://github.com/acme/tool", { label: "Tool", folderId: "f1" }),
  bookmark("https://github.com/acme/other"),
];

it("exports folder names, labels and timestamps", () => {
  expect(createBackup(bookmarks, folders)).toEqual({
    version: 1,
    folders: ["live"],
    bookmarks: [
      {
        url: "https://github.com/acme/tool",
        label: "Tool",
        folder: "live",
        addedAt: 1,
      },
      { url: "https://github.com/acme/other", addedAt: 1 },
    ],
  });
  expect(formatBackup(bookmarks, folders).endsWith("}\n")).toBe(true);
});

it("round-trips an export through parse and replace", () => {
  const parsed = parseBackup(formatBackup(bookmarks, folders));
  const result = applyBackup({ bookmarks: [], folders: [] }, parsed, "replace");
  expect(result.folders).toHaveLength(1);
  expect(result.bookmarks.map((item) => item.id)).toEqual(
    bookmarks.map((item) => item.id),
  );
  expect(result.bookmarks[0]).toMatchObject({
    label: "Tool",
    folderId: result.folders[0]?.id,
    addedAt: 1,
  });
});

it("keeps legacy duplicate folders separate in an exported backup", () => {
  const legacyFolders = [
    { id: "one", name: "Infra" },
    { id: "two", name: "Infra", icon: "cloud" },
    { id: "three", name: "Infra (2)" },
  ];
  const saved = [
    bookmark("https://github.com/acme/one", { folderId: "one" }),
    bookmark("https://github.com/acme/two", { folderId: "two" }),
    bookmark("https://github.com/acme/three", { folderId: "three" }),
  ];
  const exported = createBackup(saved, legacyFolders);
  expect(exported.folders).toEqual([
    "Infra",
    { name: "Infra (3)", icon: "cloud" },
    "Infra (2)",
  ]);
  const restored = applyBackup(
    { bookmarks: [], folders: [] },
    parseBackup(JSON.stringify(exported)),
    "replace",
  );
  expect(restored.folders).toHaveLength(3);
  expect(new Set(restored.bookmarks.map((item) => item.folderId)).size).toBe(3);
});

it("imports folder names without creating case-only duplicates", () => {
  const parsed = parseBackup(
    JSON.stringify({
      folders: ["Infra", "infra"],
      bookmarks: [{ url: "https://github.com/acme/tool", folder: "INFRA" }],
    }),
  );
  expect(parsed.folders).toEqual([{ name: "Infra" }]);
  const restored = applyBackup(
    { bookmarks: [], folders: [] },
    parsed,
    "replace",
  );
  expect(restored.folders).toHaveLength(1);
  expect(restored.bookmarks[0]?.folderId).toBe(restored.folders[0]?.id);
});

it("accepts hand written lists of URLs, bare arrays and implicit folders", () => {
  const plain = parseBackup(
    JSON.stringify([
      "https://github.com/a/b",
      { url: "https://github.com/c/d" },
    ]),
  );
  expect(plain.bookmarks.map((item) => item.repo.name)).toEqual(["b", "d"]);
  const result = applyBackup(
    { bookmarks: [], folders: [] },
    parseBackup(
      JSON.stringify({
        bookmarks: [{ url: "https://github.com/a/b", folder: "Infra" }],
      }),
    ),
    "replace",
    50,
    () => "new-id",
  );
  expect(result.folders).toEqual([{ id: "new-id", name: "Infra" }]);
  expect(result.bookmarks[0]).toMatchObject({
    folderId: "new-id",
    addedAt: 50,
  });
});

it("reports invalid input with a position", () => {
  expect(() => parseBackup("{nope")).toThrow(/Invalid JSON/);
  expect(() => parseBackup("{}")).toThrow(/"bookmarks" array/);
  expect(() =>
    parseBackup('{"bookmarks":["https://github.com/a/b","x"]}'),
  ).toThrow(/bookmarks\[1\]/);
  expect(() =>
    parseBackup('{"bookmarks":[{"url":"https://github.com/a/b","folder":5}]}'),
  ).toThrow(/bookmarks\[0\]\.folder/);
  expect(() => parseBackup('{"bookmarks":[],"folders":[""]}')).toThrow(
    /folders\[0\]/,
  );
});

it("deduplicates repositories regardless of case and ignores blank folders", () => {
  const parsed = parseBackup(
    JSON.stringify([
      { url: "https://github.com/Acme/Tool", label: "first", folder: "" },
      { url: "https://github.com/acme/tool", label: "second" },
    ]),
  );
  expect(parsed.bookmarks).toHaveLength(1);
  expect(parsed.bookmarks[0]).toMatchObject({ label: "first" });
  expect(parsed.bookmarks[0]?.folder).toBeUndefined();
});

it("replaces the whole list but keeps folder identities by name", () => {
  const parsed = parseBackup(
    JSON.stringify({
      folders: ["live", "new"],
      bookmarks: [{ url: "https://github.com/acme/tool", folder: "live" }],
    }),
  );
  const result = applyBackup(
    { bookmarks, folders },
    parsed,
    "replace",
    9,
    () => "n",
  );
  expect(result.bookmarks).toHaveLength(1);
  expect(result.folders).toEqual([
    { id: "f1", name: "live" },
    { id: "n", name: "new" },
  ]);
  expect(result.bookmarks[0]).toMatchObject({ folderId: "f1", addedAt: 1 });
});

it("merges without losing existing bookmarks and updates labels", () => {
  const parsed = parseBackup(
    JSON.stringify({
      bookmarks: [
        {
          url: "https://github.com/acme/other",
          label: "Renamed",
          folder: "live",
        },
        { url: "https://github.com/acme/added" },
      ],
    }),
  );
  const result = applyBackup({ bookmarks, folders }, parsed, "merge", 7);
  expect(result.bookmarks.map((item) => item.name)).toEqual([
    "tool",
    "other",
    "added",
  ]);
  expect(result.bookmarks[1]).toMatchObject({
    label: "Renamed",
    folderId: "f1",
  });
  expect(result.bookmarks[2]).toMatchObject({ addedAt: 7 });
  expect(result.folders).toEqual(folders);
});

it("exports folder icon and color only when set and round-trips them", () => {
  const styled = [
    { id: "f1", name: "live", icon: "cloud", color: "#aabbcc" },
    { id: "f2", name: "plain" },
  ];
  const backup = createBackup([], styled);
  expect(backup.folders).toEqual([
    { name: "live", icon: "cloud", color: "#aabbcc" },
    "plain",
  ]);
  const result = applyBackup(
    { bookmarks: [], folders: [] },
    parseBackup(formatBackup([], styled)),
    "replace",
    1,
    (() => {
      let n = 0;
      return () => `id${++n}`;
    })(),
  );
  expect(result.folders).toEqual([
    { id: "id1", name: "live", icon: "cloud", color: "#aabbcc" },
    { id: "id2", name: "plain" },
  ]);
});

it("accepts string and object folders, merges styles and rejects bad ones", () => {
  const parsed = parseBackup(
    JSON.stringify({
      folders: ["a", { name: "b", icon: "git-branch", color: "#FFF" }],
      bookmarks: [],
    }),
  );
  expect(parsed.folders).toEqual([
    { name: "a" },
    { name: "b", icon: "git-branch", color: "#ffffff" },
  ]);
  const current = {
    bookmarks: [],
    folders: [{ id: "f", name: "b", icon: "cloud", color: "#000000" }],
  };
  expect(applyBackup(current, parsed, "merge", 1, () => "n").folders).toEqual([
    { id: "f", name: "b", icon: "git-branch", color: "#ffffff" },
    { id: "n", name: "a" },
  ]);
  expect(() =>
    parseBackup('{"folders":[{"name":"x","icon":"nope"}],"bookmarks":[]}'),
  ).toThrow(/folders\[0\]: unknown folder icon/);
  expect(() =>
    parseBackup('{"folders":[{"name":"x","color":"red"}],"bookmarks":[]}'),
  ).toThrow(/folders\[0\]: color must be a hex/);
});

it("keeps collapsed state out of the export and across an import by name", () => {
  const current = {
    bookmarks: [],
    folders: [
      { id: "f1", name: "live", collapsed: true },
      { id: "f2", name: "plain" },
    ],
  };
  const backup = createBackup([], current.folders);
  expect(JSON.stringify(backup)).not.toContain("collapsed");
  const replaced = applyBackup(
    current,
    parseBackup(
      JSON.stringify({ folders: ["live", "plain", "new"], bookmarks: [] }),
    ),
    "replace",
    1,
    () => "n",
  );
  expect(replaced.folders).toEqual([
    { id: "f1", name: "live", collapsed: true },
    { id: "f2", name: "plain" },
    { id: "n", name: "new" },
  ]);
  const merged = applyBackup(
    current,
    parseBackup(
      JSON.stringify({
        folders: [{ name: "live", color: "#ffffff" }],
        bookmarks: [],
      }),
    ),
    "merge",
    1,
    () => "n",
  );
  expect(merged.folders[0]).toEqual({
    id: "f1",
    name: "live",
    collapsed: true,
    color: "#ffffff",
  });
});

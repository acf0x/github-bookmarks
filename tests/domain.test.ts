import { describe, expect, it } from "vitest";
import {
  filterBookmarks,
  isRepositoryDocument,
  placeBookmark,
  placeFolder,
  normalizeColor,
  normalizeIcon,
  validateFolders,
  normalizeHostname,
  parseRepository,
  validateBookmarks,
  validateSettings,
  type Bookmark,
} from "../src/domain";

const make = (url: string): Bookmark => ({
  ...parseRepository(url)!,
  addedAt: 1,
});

describe("repository identity", () => {
  it("normalizes repository roots and keeps hosts distinct", () => {
    const one = parseRepository(
      "https://github.com/Acme/Tool/issues/12?tab=all#top",
    )!;
    const two = parseRepository("https://github.company.example/Acme/Tool/")!;
    expect(one.url).toBe("https://github.com/Acme/Tool");
    expect(one.id).toBe("https://github.com/acme/tool");
    expect(two.id).not.toBe(one.id);
    expect(parseRepository("https://github.com/acme/tool")).toEqual({
      ...one,
      owner: "acme",
      name: "tool",
      url: "https://github.com/acme/tool",
    });
  });

  it("rejects dashboards and malformed URLs while allowing valid repository names", () => {
    expect(
      parseRepository("https://github.com/orgs/acme/repositories"),
    ).toBeNull();
    expect(parseRepository("https://github.com/settings/profile")).toBeNull();
    expect(parseRepository("http://github.com/acme/tool")).toBeNull();
    expect(parseRepository("https://github.com/acme")).toBeNull();
    expect(parseRepository("https://github.com/acme/settings")?.name).toBe(
      "settings",
    );
  });

  it("requires repository DOM evidence before offering bookmark actions", () => {
    const doc = new DOMParser().parseFromString(
      "<main><h1>User profile</h1></main>",
      "text/html",
    );
    const repo = parseRepository("https://github.company.example/acme/tool")!;
    expect(isRepositoryDocument(doc, repo)).toBe(false);
    doc.head.innerHTML =
      '<meta name="octolytics-dimension-repository_id" content="42">';
    doc.body.innerHTML = "<header><h1>acme / tool</h1></header>";
    expect(isRepositoryDocument(doc, repo)).toBe(true);
    doc.head.innerHTML +=
      '<meta name="octolytics-dimension-repository_nwo" content="acme/other">';
    expect(isRepositoryDocument(doc, repo)).toBe(false);
  });
});

describe("bookmark state", () => {
  const items = [
    make("https://github.com/a/one"),
    make("https://github.com/b/two"),
    make("https://github.company.example/a/one"),
  ];

  it("deduplicates and validates stored bookmarks", () => {
    expect(
      validateBookmarks([
        items[0],
        items[0],
        { url: "javascript:alert(1)", addedAt: 1 },
      ]),
    ).toEqual([items[0]]);
  });

  it("filters by owner, repository, and host", () => {
    expect(filterBookmarks(items, "company")).toEqual([items[2]]);
    expect(filterBookmarks(items, " TWO ")).toEqual([items[1]]);
  });

  it("clamps and validates settings", () => {
    expect(
      validateSettings({ width: 900, side: "left", pinned: true }).width,
    ).toBe(520);
    expect(validateSettings({ width: 100 }).width).toBe(260);
    expect(validateSettings({ language: "es" }).language).toBe("es");
    expect(validateSettings({ language: "de" }).language).toBe("auto");
  });
});

describe("enterprise hostname", () => {
  it("normalizes HTTPS hostnames and rejects paths or other schemes", () => {
    expect(normalizeHostname(" GITHUB.Company.Example ")).toBe(
      "github.company.example",
    );
    expect(normalizeHostname("https://github.company.example")).toBe(
      "github.company.example",
    );
    for (const value of [
      "http://github.company.example",
      "https://github.company.example/path",
      "github.com",
      "github.company.example:8080",
      "example.com/evil",
      "https://user@example.com",
    ]) {
      expect(normalizeHostname(value)).toBeNull();
    }
  });
});

describe("folder appearance", () => {
  it("normalizes colors and icons", () => {
    expect(normalizeColor("#ABC")).toBe("#aabbcc");
    expect(normalizeColor(" #1F6FEB ")).toBe("#1f6feb");
    expect(normalizeColor("red")).toBeUndefined();
    expect(normalizeColor("#12345")).toBeUndefined();
    expect(normalizeColor("javascript:alert(1)")).toBeUndefined();
    expect(normalizeColor(5)).toBeUndefined();
    expect(normalizeIcon("cloud")).toBe("cloud");
    expect(normalizeIcon("nope")).toBeUndefined();
    expect(normalizeIcon("__proto__")).toBeUndefined();
    expect(normalizeIcon("constructor")).toBeUndefined();
  });

  it("keeps valid icon and color and drops invalid ones", () => {
    expect(
      validateFolders([
        { id: "a", name: "A", icon: "cloud", color: "#ABC" },
        { id: "b", name: "B", icon: "bad", color: "blue" },
        { id: "c", name: "C" },
      ]),
    ).toEqual([
      { id: "a", name: "A", icon: "cloud", color: "#aabbcc" },
      { id: "b", name: "B" },
      { id: "c", name: "C" },
    ]);
  });
});

describe("placing folders and bookmarks", () => {
  const folder = (id: string) => ({ id, name: id.toUpperCase() });
  const names = (list: { id: string }[]) => list.map((item) => item.id);
  const id = (name: string) => `https://github.com/o/${name}`;
  const bm = (name: string, folderId?: string): Bookmark => ({
    ...make(id(name)),
    ...(folderId ? { folderId } : {}),
  });
  const summary = (list: Bookmark[]) =>
    list.map((item) => `${item.name}:${item.folderId ?? "-"}`).join(" ");

  it("places a folder before another or at the end", () => {
    const folders = [folder("a"), folder("b"), folder("c")];
    expect(names(placeFolder(folders, "c", "a"))).toEqual(["c", "a", "b"]);
    expect(names(placeFolder(folders, "a", "c"))).toEqual(["b", "a", "c"]);
    expect(names(placeFolder(folders, "a", null))).toEqual(["b", "c", "a"]);
  });

  it("returns the same array when nothing moves or ids are unknown", () => {
    const folders = [folder("a"), folder("b")];
    expect(placeFolder(folders, "a", "a")).toBe(folders);
    expect(placeFolder(folders, "a", "b")).toBe(folders);
    expect(placeFolder(folders, "b", null)).toBe(folders);
    expect(placeFolder(folders, "z", "a")).toBe(folders);
    expect(placeFolder(folders, "a", "z")).toBe(folders);
  });

  it("places a bookmark before another one inside a folder", () => {
    const list = [bm("a1", "A"), bm("b1", "B"), bm("a2", "A"), bm("x")];
    expect(summary(placeBookmark(list, id("a2"), "A", id("a1")))).toBe(
      "a2:A a1:A b1:B x:-",
    );
    expect(summary(placeBookmark(list, id("a1"), "A", null))).toBe(
      "b1:B a2:A a1:A x:-",
    );
  });

  it("moves between folders, keeping the other folders untouched", () => {
    const list = [bm("a1", "A"), bm("b1", "B"), bm("a2", "A"), bm("x")];
    expect(summary(placeBookmark(list, id("x"), "B", id("b1")))).toBe(
      "a1:A x:B b1:B a2:A",
    );
    expect(summary(placeBookmark(list, id("a1"), "B", null))).toBe(
      "b1:B a1:B a2:A x:-",
    );
  });

  it("takes a bookmark out of its folder, to the end of the unfiled ones", () => {
    const list = [bm("x"), bm("a1", "A"), bm("y"), bm("a2", "A")];
    const next = placeBookmark(list, id("a1"), null, null);
    expect(summary(next)).toBe("x:- y:- a1:- a2:A");
    expect(next.find((item) => item.name === "a1")).not.toHaveProperty(
      "folderId",
    );
    expect(summary(placeBookmark(list, id("a2"), null, id("x")))).toBe(
      "a2:- x:- a1:A y:-",
    );
  });

  it("appends to an empty folder and ignores unknown ids and no-ops", () => {
    const list = [bm("x"), bm("y")];
    expect(summary(placeBookmark(list, id("x"), "A", null))).toBe("y:- x:A");
    expect(placeBookmark(list, id("z"), "A", null)).toBe(list);
    expect(placeBookmark(list, id("x"), null, id("z"))).toBe(list);
    expect(placeBookmark(list, id("x"), null, id("x"))).toBe(list);
    expect(placeBookmark(list, id("y"), null, null)).toBe(list);
  });

  it("does not mutate its input", () => {
    const list = [bm("a1", "A"), bm("x")];
    const snapshot = JSON.stringify(list);
    placeBookmark(list, id("a1"), null, null);
    expect(JSON.stringify(list)).toBe(snapshot);
  });
});

describe("collapsed folders", () => {
  it("keeps collapsed only when it is exactly true", () => {
    expect(
      validateFolders([
        { id: "a", name: "A", collapsed: true },
        { id: "b", name: "B", collapsed: "yes" },
        { id: "c", name: "C", collapsed: false },
      ]),
    ).toEqual([
      { id: "a", name: "A", collapsed: true },
      { id: "b", name: "B" },
      { id: "c", name: "C" },
    ]);
  });
});

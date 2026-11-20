import { describe, expect, it } from "vitest";
import {
  filterBookmarks,
  isRepositoryDocument,
  moveBookmark,
  moveItem,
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

  it("moves bookmarks and clamps settings", () => {
    expect(
      moveBookmark(items, items[0]!.id, items[2]!.id).map((x) => x.name),
    ).toEqual(["two", "one", "one"]);
    expect(
      validateSettings({ width: 900, side: "left", pinned: true }).width,
    ).toBe(520);
    expect(validateSettings({ width: 100 }).width).toBe(260);
    expect(validateSettings({ language: "es" }).language).toBe("es");
    expect(validateSettings({ language: "de" }).language).toBe("auto");
    const folders = [{ id: "a" }, { id: "b" }, { id: "c" }];
    expect(moveItem(folders, "c", "a").map((x) => x.id)).toEqual([
      "c",
      "a",
      "b",
    ]);
    expect(moveItem(folders, "a", "a")).toBe(folders);
    expect(moveItem(folders, "z", "a")).toBe(folders);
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

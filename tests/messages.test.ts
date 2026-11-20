import { expect, it } from "vitest";
import { validateMessage } from "../src/messages";

it("validates message shape and settings patches", () => {
  expect(
    validateMessage({ type: "toggle", url: "https://github.com/a/b" }),
  ).toEqual({ type: "toggle", url: "https://github.com/a/b" });
  expect(
    validateMessage({ type: "settings", patch: { width: 310, pinned: true } }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "settings", patch: { evil: true } }),
  ).toBeNull();
  expect(
    validateMessage({ type: "settings", patch: { open: "yes" } }),
  ).toBeNull();
  expect(validateMessage({ type: "remove", id: 7 })).toBeNull();
});

it("validates rename, folder and appearance messages", () => {
  expect(
    validateMessage({ type: "rename", id: "a", label: "x" }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "rename", id: "a", label: "x".repeat(101) }),
  ).toBeNull();
  expect(validateMessage({ type: "add-folder", name: "  " })).toBeNull();
  expect(validateMessage({ type: "add-folder", name: "Infra" })).not.toBeNull();
  expect(validateMessage({ type: "remove-folder", id: 3 })).toBeNull();
  expect(
    validateMessage({ type: "move-folder", id: "a", folderId: null }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "move-folder", id: "a", folderId: 1 }),
  ).toBeNull();
  expect(
    validateMessage({
      type: "settings",
      patch: { handleY: 50, theme: "dark" },
    }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "settings", patch: { theme: "neon" } }),
  ).toBeNull();
});

it("validates import and open-options messages", () => {
  expect(validateMessage({ type: "open-options" })).toEqual({
    type: "open-options",
  });
  expect(
    validateMessage({ type: "import", json: "[]", mode: "merge" }),
  ).toEqual({ type: "import", json: "[]", mode: "merge" });
  expect(
    validateMessage({ type: "import", json: "[]", mode: "wipe" }),
  ).toBeNull();
  expect(
    validateMessage({ type: "import", json: [], mode: "replace" }),
  ).toBeNull();
  expect(
    validateMessage({
      type: "import",
      json: "x".repeat(2_000_001),
      mode: "replace",
    }),
  ).toBeNull();
});

it("validates folder reorder and language messages", () => {
  expect(
    validateMessage({ type: "reorder-folder", id: "a", targetId: "b" }),
  ).toEqual({ type: "reorder-folder", id: "a", targetId: "b" });
  expect(validateMessage({ type: "reorder-folder", id: "a" })).toBeNull();
  expect(
    validateMessage({ type: "settings", patch: { language: "es" } }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "settings", patch: { language: "fr" } }),
  ).toBeNull();
});

it("validates folder rename messages", () => {
  expect(
    validateMessage({ type: "rename-folder", id: "a", name: "Infra" }),
  ).toEqual({ type: "rename-folder", id: "a", name: "Infra" });
  expect(
    validateMessage({ type: "rename-folder", id: "a", name: "  " }),
  ).toBeNull();
  expect(
    validateMessage({ type: "rename-folder", id: "a", name: "x".repeat(101) }),
  ).toBeNull();
});

it("validates folder style messages", () => {
  expect(
    validateMessage({
      type: "style-folder",
      id: "a",
      icon: "cloud",
      color: "#fff",
    }),
  ).toEqual({ type: "style-folder", id: "a", icon: "cloud", color: "#fff" });
  expect(
    validateMessage({ type: "style-folder", id: "a", icon: null, color: null }),
  ).not.toBeNull();
  expect(
    validateMessage({ type: "style-folder", id: "a", icon: 3, color: null }),
  ).toBeNull();
  expect(
    validateMessage({ type: "style-folder", id: "a", icon: null }),
  ).toBeNull();
  expect(
    validateMessage({
      type: "style-folder",
      id: "a",
      icon: null,
      color: "x".repeat(17),
    }),
  ).toBeNull();
});

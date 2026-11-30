import { expect, it } from "vitest";
import {
  BACKGROUND_PRESETS,
  normalizeHexColor,
  surfaces,
  toneOf,
} from "../src/background-color";

it("defines the three default backgrounds", () => {
  expect(BACKGROUND_PRESETS.map((preset) => [preset.key, preset.hex])).toEqual([
    ["bgLightDefault", "#f6f8fa"],
    ["bgDarkDefault", "#03060a"],
    ["bgSoftDark", "#161a22"],
  ]);
  for (const preset of BACKGROUND_PRESETS)
    expect(toneOf(preset.hex)).toBe(preset.tone);
});

it("normalizes hex colors and rejects anything else", () => {
  expect(normalizeHexColor(" #03060A ")).toBe("#03060a");
  for (const value of ["03060a", "#fff", "#gggggg", "red", 5, null])
    expect(normalizeHexColor(value)).toBeNull();
});

it("derives surface colors that stand out from the background", () => {
  expect(surfaces("#f6f8fa", "light")).toEqual({
    bg: "#f6f8fa",
    subtle: "#ffffff",
    hover: "#eaecee",
  });
  const dark = surfaces("#161a22", "dark");
  expect(dark.bg).toBe("#161a22");
  expect(dark.subtle).not.toBe(dark.bg);
  expect(dark.hover).not.toBe(dark.subtle);
});

import { expect, it } from "vitest";
import { hexToHsv, hsvToHex, hueColor } from "../src/color";

it("converts the primary colors", () => {
  expect(hsvToHex({ h: 0, s: 1, v: 1 })).toBe("#ff0000");
  expect(hsvToHex({ h: 120, s: 1, v: 1 })).toBe("#00ff00");
  expect(hsvToHex({ h: 240, s: 1, v: 1 })).toBe("#0000ff");
  expect(hsvToHex({ h: 60, s: 1, v: 1 })).toBe("#ffff00");
  expect(hsvToHex({ h: 180, s: 1, v: 1 })).toBe("#00ffff");
  expect(hsvToHex({ h: 300, s: 1, v: 1 })).toBe("#ff00ff");
});

it("handles black, white and gray", () => {
  expect(hsvToHex({ h: 200, s: 0, v: 0 })).toBe("#000000");
  expect(hsvToHex({ h: 200, s: 0, v: 1 })).toBe("#ffffff");
  expect(hsvToHex({ h: 200, s: 0, v: 0.5 })).toBe("#808080");
  expect(hexToHsv("#000000")).toEqual({ h: 0, s: 0, v: 0 });
  expect(hexToHsv("#ffffff")).toEqual({ h: 0, s: 0, v: 1 });
});

it("round-trips arbitrary colors within one unit per channel", () => {
  for (const hex of [
    "#e5484d",
    "#f76b15",
    "#e5a800",
    "#30a46c",
    "#12a594",
    "#0969da",
    "#8e4ec6",
    "#d6409f",
    "#8b949e",
    "#1f6feb",
    "#010409",
  ]) {
    const back = hsvToHex(hexToHsv(hex));
    for (const i of [1, 3, 5])
      expect(
        Math.abs(
          parseInt(hex.slice(i, i + 2), 16) -
            parseInt(back.slice(i, i + 2), 16),
        ),
        `${hex} -> ${back}`,
      ).toBeLessThanOrEqual(1);
  }
});

it("wraps and clamps out-of-range input", () => {
  expect(hsvToHex({ h: 360, s: 1, v: 1 })).toBe("#ff0000");
  expect(hsvToHex({ h: -120, s: 1, v: 1 })).toBe("#0000ff");
  expect(hsvToHex({ h: 0, s: 5, v: 9 })).toBe("#ff0000");
  expect(hsvToHex({ h: 0, s: -1, v: -1 })).toBe("#000000");
  expect(hueColor(0)).toBe("#ff0000");
  expect(hueColor(240)).toBe("#0000ff");
});

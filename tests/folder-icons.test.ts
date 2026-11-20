import { expect, it } from "vitest";
import { FOLDER_ICONS, ICON_GROUPS } from "../src/folder-icons";
import { dictionaries } from "../src/i18n";

it("only uses safe SVG elements and attributes", () => {
  const elements = new Set(["g", "path", "circle", "rect", "ellipse"]);
  const attributes = new Set([
    "fill",
    "stroke",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-width",
    "d",
    "cx",
    "cy",
    "r",
    "width",
    "height",
    "x",
    "y",
    "rx",
    "ry",
  ]);
  for (const [name, entry] of Object.entries(FOLDER_ICONS)) {
    for (const [, tag] of entry.body.matchAll(/<\/?(\w+)/g))
      expect(elements.has(tag!), `${name}: <${tag}>`).toBe(true);
    for (const [, attr] of entry.body.matchAll(/\s([\w:-]+)=/g))
      expect(attributes.has(attr!), `${name}: ${attr}`).toBe(true);
    expect(entry.body).not.toMatch(/script|on\w+=|href/i);
  }
});

it("has a translation for every icon group", () => {
  expect(Object.keys(FOLDER_ICONS).length).toBeGreaterThan(150);
  for (const group of ICON_GROUPS)
    expect(`group${group}` in dictionaries.en, group).toBe(true);
});

it("includes the cloud and infrastructure brands and keeps brands outlined", () => {
  for (const name of [
    "brand-azure",
    "brand-aws",
    "brand-terraform",
    "brand-docker",
    "brand-ansible",
  ])
    expect(FOLDER_ICONS[name]?.group, name).toBe("platforms");
  for (const [name, entry] of Object.entries(FOLDER_ICONS))
    if (name.startsWith("brand-")) {
      expect(entry.body, name).toMatch(/stroke="currentColor"/);
      expect(entry.body, name).not.toMatch(/fill="(?!none)/);
    }
});

const paths: Record<string, string> = {
  bookmark:
    "M5 3.5A1.5 1.5 0 0 1 6.5 2h5A1.5 1.5 0 0 1 13 3.5V15l-4-2.8L5 15V3.5Z",
  close: "M4 4l8 8m0-8-8 8",
  search: "M11.5 11.5 15 15M13 7.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0Z",
  pin: "M5 2h6l-1 4 2 2v1H4V8l2-2-1-4ZM8 9v5",
  chevron: "m5 3 5 5-5 5",
  settings:
    "M2 4h7m3 0h2M2 12h2m3 0h7M9 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM4 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z",
  sun: "M8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  moon: "M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z",
  edit: "M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z",
  trash: "M3 4h9m-7-2h5m1 2-.5 10h-6L4 4m2 2v6m3-6v6",
  up: "m3 10 4.5-5L12 10",
  down: "m3 5 4.5 5L12 5",
  grip: "M5 4h.01M10 4h.01M5 8h.01M10 8h.01M5 12h.01M10 12h.01",
  plus: "M8 2v12M2 8h12",
  palette:
    "M8 2a6 6 0 1 0 0 12c1 0 1.3-.7.9-1.4-.4-.7-.1-1.6.9-1.6H11a3 3 0 0 0 3-3C14 4.6 11.3 2 8 2ZM5 8.2h.01M6.4 5.6h.01M9.4 5.4h.01",
  folder:
    "M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7Z",
  "folder-plus":
    "M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5v-7ZM8 6.9v3.6M6.2 8.7h3.6",
  download: "M8 2v8m-3-3 3 3 3-3M3 13h10",
  upload: "M8 10V2M5 5l3-3 3 3M3 13h10",
  "arrow-left": "M13 8H3m4-4L3 8l4 4",
  "arrow-right": "M3 8h10m-4-4 4 4-4 4",
};

export function icon(name: string, size = 16): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", paths[name] ?? paths.bookmark ?? "");
  svg.append(path);
  return svg;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_ELEMENTS = new Set(["g", "path", "circle", "rect", "ellipse"]);
const SVG_ATTRIBUTES = new Set([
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

function copySvg(source: Element, target: Element): void {
  for (const attribute of Array.from(source.attributes))
    if (SVG_ATTRIBUTES.has(attribute.name))
      target.setAttribute(attribute.name, attribute.value);
  for (const child of Array.from(source.children)) {
    const name = child.localName;
    if (!SVG_ELEMENTS.has(name)) continue;
    const copy = document.createElementNS(SVG_NS, name);
    copySvg(child, copy);
    target.append(copy);
  }
}

export function glyph(body: string, size = 16): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  const parsed = new DOMParser().parseFromString(
    `<svg xmlns="${SVG_NS}">${body}</svg>`,
    "image/svg+xml",
  );
  const root = parsed.documentElement;
  if (root.localName === "svg" && !parsed.querySelector("parsererror"))
    copySvg(root, svg);
  return svg;
}

export function setIcon(target: HTMLElement, name: string): void {
  target.querySelector("svg")?.replaceWith(icon(name));
}

export function button(
  label: string,
  iconName: string,
  className = "icon-button",
): HTMLButtonElement {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  element.setAttribute("aria-label", label);
  element.title = label;
  element.append(icon(iconName));
  return element;
}

export function downloadText(
  parent: ParentNode,
  filename: string,
  text: string,
): void {
  const url = URL.createObjectURL(
    new Blob([text], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  parent.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function pickTextFile(parent: ParentNode): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.hidden = true;
    const done = (file: File | null) => {
      input.remove();
      resolve(file);
    };
    input.addEventListener("change", () => done(input.files?.[0] ?? null));
    input.addEventListener("cancel", () => done(null));
    parent.append(input);
    input.click();
  });
}

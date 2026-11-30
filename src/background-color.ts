export type Tone = "light" | "dark";

export interface BackgroundPreset {
  hex: string;
  tone: Tone;
  key: "bgLightDefault" | "bgDarkDefault" | "bgSoftDark";
}

export const BACKGROUND_PRESETS: readonly BackgroundPreset[] = [
  { hex: "#f6f8fa", tone: "light", key: "bgLightDefault" },
  { hex: "#03060a", tone: "dark", key: "bgDarkDefault" },
  { hex: "#161a22", tone: "dark", key: "bgSoftDark" },
];

export const DEFAULT_LIGHT_BACKGROUND = "#f6f8fa";
export const DEFAULT_DARK_BACKGROUND = "#161a22";

export function normalizeHexColor(value: unknown): string | null {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value.trim())
    ? value.trim().toLowerCase()
    : null;
}

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((index) =>
    parseInt(hex.slice(index, index + 2), 16),
  ) as [number, number, number];
}

function toHex(values: number[]): string {
  return `#${values
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")}`;
}

function mix(hex: string, target: number, amount: number): string {
  return toHex(channels(hex).map((value) => value + (target - value) * amount));
}

export function toneOf(hex: string): Tone {
  const [r, g, b] = channels(hex);
  return (r * 299 + g * 587 + b * 114) / 255000 < 0.5 ? "dark" : "light";
}

export interface Surfaces {
  bg: string;
  subtle: string;
  hover: string;
}

export function surfaces(hex: string, tone: Tone): Surfaces {
  return tone === "dark"
    ? { bg: hex, subtle: mix(hex, 255, 0.04), hover: mix(hex, 255, 0.09) }
    : { bg: hex, subtle: "#ffffff", hover: mix(hex, 0, 0.05) };
}

import { expect, it } from "vitest";
import {
  LocalizedError,
  count,
  dictionaries,
  errorText,
  resolveLanguage,
  t,
} from "../src/i18n";
import { parseBackup } from "../src/transfer";

it("has the same keys and placeholders in every language", () => {
  const en = Object.keys(dictionaries.en).sort();
  expect(Object.keys(dictionaries.es).sort()).toEqual(en);
  const placeholders = (text: string) =>
    (text.match(/\{\w+\}/g) ?? []).sort().join(",");
  for (const key of en as (keyof typeof dictionaries.en)[]) {
    expect(dictionaries.es[key].trim(), key).not.toBe("");
    expect(placeholders(dictionaries.es[key]), key).toBe(
      placeholders(dictionaries.en[key]),
    );
  }
});

it("translates with parameters and keeps unknown placeholders", () => {
  expect(t("es", "rename", { name: "x" })).toBe("Renombrar x");
  expect(t("en", "rename")).toBe("Rename {name}");
});

it("resolves the interface language", () => {
  expect(resolveLanguage("es", "en-US")).toBe("es");
  expect(resolveLanguage("en", "es-ES")).toBe("en");
  expect(resolveLanguage("auto", "es-MX")).toBe("es");
  expect(resolveLanguage("auto", "fr-FR")).toBe("en");
});

it("pluralizes nouns", () => {
  expect(count("es", "bookmark", 1)).toBe("1 marcador");
  expect(count("es", "folder", 2)).toBe("2 carpetas");
  expect(count("en", "repository", 0)).toBe("0 saved repositories");
});

it("localizes import and known runtime errors", () => {
  let error: unknown;
  try {
    parseBackup('{"bookmarks":["x"]}');
  } catch (caught) {
    error = caught;
  }
  expect(error).toBeInstanceOf(LocalizedError);
  expect(errorText("en", error)).toMatch(
    /bookmarks\[0\]: not a repository URL/,
  );
  expect(errorText("es", error)).toMatch(
    /bookmarks\[0\]: no es una URL de repositorio/,
  );
  expect(errorText("es", new Error("Unauthorized sender"))).toBe(
    "Remitente no autorizado",
  );
  expect(errorText("es", new Error("something else"))).toBe("something else");
});

import { describe, expect, it } from "bun:test";
import { LANGUAGES, isLanguageCode, translate } from "../src/i18n";

describe("WildQuest language support", () => {
  it("offers English, Afrikaans, isiZulu, isiXhosa and widely used world languages", () => {
    expect(LANGUAGES.map((language) => language.code)).toEqual([
      "en", "af", "zu", "xh", "es", "fr", "pt", "de", "zh", "ja",
    ]);
  });

  it("translates the primary navigation and falls back to English for untranslated copy", () => {
    expect(translate("af", "Home")).toBe("Tuis");
    expect(translate("zu", "Collection")).toBe("Iqoqo");
    expect(translate("es", "Join Game")).toBe("Unirse a una partida");
    expect(translate("ja", "A new untranslated label")).toBe("A new untranslated label");
  });

  it("accepts only supported language codes", () => {
    expect(isLanguageCode("af")).toBe(true);
    expect(isLanguageCode("it")).toBe(false);
  });
});
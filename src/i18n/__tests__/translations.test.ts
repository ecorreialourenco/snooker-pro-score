import { enGB } from "../translations/en-GB";
import { ptPT } from "../translations/pt-PT";

const collectKeys = (value: object, prefix = ""): string[] => {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      return collectKeys(entry as object, path);
    }
    return [path];
  });
};

describe("i18n translations", () => {
  it("exposes the same keys in en-GB and pt-PT", () => {
    const enKeys = collectKeys(enGB).sort();
    const ptKeys = collectKeys(ptPT).sort();

    expect(ptKeys).toEqual(enKeys);
  });

  it("includes core home and navigation labels", () => {
    expect(enGB.home.title).toBeDefined();
    expect(ptPT.home.title).toBeDefined();
    expect(enGB.navigation.game).toBeDefined();
    expect(ptPT.navigation.game).toBeDefined();
  });
});

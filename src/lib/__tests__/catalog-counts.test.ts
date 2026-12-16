// A felületen és a dokumentációban szereplő darabszámok regressziós őre:
// teljes készlet 156 látható blokk, egyszerű módban 43 kurált blokk,
// sprite-nál 16 paraméterből 8 látszik alapból. Ha a katalógus változik,
// ez a teszt szól, hogy a számokat mindenhol frissíteni kell.

import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { BLOCK_TYPES, CATEGORY_ORDER, ESSENTIAL_BLOCK_IDS, BASIC_PARAM_KEYS } from "../blocks";

describe("blokk-katalógus darabszámai", () => {
  it("156 látható blokk van 7 kategóriában", () => {
    expect(BLOCK_TYPES.filter((t) => !t.hidden)).toHaveLength(156);
    expect(CATEGORY_ORDER).toHaveLength(7);
  });

  it("az egyszerű mód kurált készlete 43 létező, látható blokk", () => {
    expect(ESSENTIAL_BLOCK_IDS.size).toBe(43);
    const visibleIds = new Set(BLOCK_TYPES.filter((t) => !t.hidden).map((t) => t.id));
    for (const id of ESSENTIAL_BLOCK_IDS) {
      expect(visibleIds.has(id), `hiányzó kurált blokk: ${id}`).toBe(true);
    }
  });

  it("sprite-nál 16 paraméterből 8 látszik alapból, 8 haladó alatt", () => {
    const cat = BLOCK_TYPES.find((t) => t.id === "gfx.sprite.cat");
    expect(cat).toBeDefined();
    expect(cat!.params).toHaveLength(16);
    const basic = cat!.params.filter((pd) => BASIC_PARAM_KEYS.has(pd.key));
    expect(basic.map((pd) => pd.key)).toEqual([
      "style", "size", "color", "role", "value", "move", "speed", "count",
    ]);
    expect(cat!.params.length - basic.length).toBe(8);
  });

  it("a favicon helyi fájl, nem külső CDN", () => {
    const layout = readFileSync(new URL("../../app/layout.tsx", import.meta.url), "utf8");
    expect(layout).toContain('icon: "/favicon.svg"');
    expect(layout).not.toContain("chatglm");
    const favicon = readFileSync(new URL("../../../public/favicon.svg", import.meta.url), "utf8");
    expect(favicon).toContain("<svg");
  });
});

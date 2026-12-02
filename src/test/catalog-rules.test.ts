import { describe, expect, it } from "vitest";

import { ALL_CATEGORIES, products, productsByCategory, testimonials } from "@/data/catalog";
import { HELP_POPUP_DELAY_MS, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site";

describe("WhatsApp links", () => {
  it("opens the official number with the general message", () => {
    expect(whatsappLink(WHATSAPP_MESSAGES.general)).toBe(
      "https://wa.me/5511927313654?text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20os%20produtos%20do%20Cantinho%20Garden.",
    );
  });

  it("pre-fills the product name in the product message", () => {
    expect(WHATSAPP_MESSAGES.product("Cesta Romântica")).toBe(
      "Olá! Vi o produto Cesta Romântica no site Cantinho Garden e gostaria de mais informações.",
    );
  });

  it("uses the help message for the online pop-up", () => {
    expect(WHATSAPP_MESSAGES.help).toBe(
      "Olá! Entrei no site Cantinho Garden e gostaria de atendimento.",
    );
  });
});

describe("Help pop-up", () => {
  it("appears after 15 seconds", () => {
    expect(HELP_POPUP_DELAY_MS).toBe(15_000);
  });
});

describe("Catalog", () => {
  it("filters products by category and falls back to all for unknown ones", () => {
    const cestas = productsByCategory("cestas");
    expect(cestas.length).toBeGreaterThan(0);
    expect(cestas.every((p) => p.category === "cestas")).toBe(true);
    expect(productsByCategory(ALL_CATEGORIES)).toHaveLength(products.length);
    expect(productsByCategory("nao-existe")).toHaveLength(products.length);
  });

  it("ships no invented prices or testimonials", () => {
    expect(products.filter((p) => p.price !== undefined)).toHaveLength(0);
    expect(testimonials).toHaveLength(0);
  });
});

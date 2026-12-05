import { expect, test } from "bun:test";
import { ventures } from "./ventures.ts";

const brandVenture = ventures.find((venture) => venture.slug === "brand");

test("Brand Venture toont de Nederlandse vanafprijs en combinatieprijs", () => {
  expect(brandVenture?.nl.price).toBe("Vanaf €1.250. Samen met Web Venture vanaf €2.950.");
});

test("Brand Venture shows the English starting price and bundle price", () => {
  expect(brandVenture?.en.price).toBe("From €1,250. Together with Web Venture from €2,950.");
});

test("Alle vier Venture-pagina's staan vol inhoud in beide talen", () => {
  expect(ventures.length).toBe(4);
  for (const venture of ventures) {
    for (const language of ["nl", "en"]) {
      const content = venture[language];
      expect(content.painPoints?.length).toBeGreaterThanOrEqual(3);
      expect(content.deliverables?.length).toBeGreaterThanOrEqual(5);
      expect(content.steps?.length).toBe(4);
      expect(content.next).toBeTruthy();
      expect(content.closing).toBeTruthy();
    }
  }
});

test("Geen enkele Venture-pagina toont nog een binnenkortmelding", () => {
  for (const venture of ventures) {
    expect(venture.nl.comingSoon).toBeUndefined();
    expect(venture.en.comingSoon).toBeUndefined();
  }
});

test("Venture-pagina's noemen nooit het uurtarief of geschatte uren", () => {
  const banned = /€\s?100|100\s?euro|per uur|\buur\b|\buren\b|uurtarief|per hour|hourly|\bhour\b|\bhours\b/i;
  for (const venture of ventures) {
    for (const language of ["nl", "en"]) {
      expect(banned.test(JSON.stringify(venture[language]))).toBe(false);
    }
  }
});

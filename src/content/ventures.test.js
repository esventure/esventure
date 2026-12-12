import { test, expect } from "bun:test";
import { offers, getOffer, formatOffer, aiHoursPerYear, PRICE_NOTE, ventureSummaries } from "./ventures.ts";

const table = {
  "brand-basis": [1250, "vanaf €1.250", "2 tot 3 weken"],
  "brand-compleet": [2450, "vanaf €2.450", "3 tot 4 weken"],
  "brand-web": [250, "€250 korting", "op het totaal"],
  "web-onepager": [1950, "vanaf €1.950", "2 tot 3 weken"],
  "web-website": [2950, "vanaf €2.950", "3 tot 6 weken"],
  "web-review": [195, "€195 vast", "binnen een week"],
  "app-prototype": [1500, "vanaf €1.500", "2 tot 4 weken"],
  "app-webapp": [4500, "vanaf €4.500", "vanaf 6 weken"],
  "app-stores": [9500, "vanaf €9.500", "vanaf 10 weken"],
  "ai-check": [495, "€495 vast", "1 week"],
  "ai-first": [2500, "vanaf €2.500", "2 tot 4 weken"],
  "ai-support": [null, "optioneel", "per maand"],
};

for (const [id, [amount, label, duration]] of Object.entries(table)) {
  test(`${id} kost ${label} en duurt ${duration}`, () => {
    const o = getOffer(id);
    expect(o.amount).toBe(amount);
    expect(formatOffer(o, "nl")).toBe(label);
    expect(o.duration.nl).toBe(duration);
  });
}

test("Er staan precies de prijzen uit de tabel op de site", () => {
  expect(offers.map((o) => o.id).sort()).toEqual(Object.keys(table).sort());
});

test("Prijzen staan exclusief btw met vaste prijs na kennismaking", () => {
  expect(PRICE_NOTE.nl).toBe("Alle prijzen exclusief btw. Na de kennismaking krijg je een vaste prijs.");
});

test("Geen uurtarief of uren in de prijzen", () => {
  const all = JSON.stringify(offers) + JSON.stringify(ventureSummaries);
  expect(all).not.toMatch(/uurtarief|per uur|per hour|hourly|€100\b/i);
});

test("AI-rekenvoorbeeld: 46 werkweken, AI neemt een derde over", () => {
  expect(aiHoursPerYear(8, 3)).toBe(368);
  expect(aiHoursPerYear(3, 1)).toBe(46);
});

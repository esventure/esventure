import { expect, test } from "bun:test";
import { ventures } from "./ventures.ts";

const brandVenture = ventures.find((venture) => venture.slug === "brand");

test("Brand Venture toont de Nederlandse vanafprijs en combinatieprijs", () => {
  expect(brandVenture?.nl.price).toBe("Vanaf €1.250. Samen met Web Venture vanaf €2.950.");
});

test("Brand Venture shows the English starting price and bundle price", () => {
  expect(brandVenture?.en.price).toBe("From €1,250. Together with Web Venture from €2,950.");
});

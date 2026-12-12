// Single source for every public price, lead time and Venture summary.
// Visible prices and structured data are derived from these values.
export const VENTURE_BOOKING_URL = "https://calendar.app.google/5GxNAzn7W3FJNMrh8";
export const CONTACT_EMAIL = "esther@esventure.nl";

export type VentureSlug = "brand" | "web" | "app" | "ai";
export type Lang = "nl" | "en";
type Text = Record<Lang, string>;

export interface Offer {
  id: string;
  venture: VentureSlug;
  label: Text;
  /** Euro amount excluding VAT; null when there is no fixed amount. */
  amount: number | null;
  kind: "from" | "fixed" | "discount" | "optional";
  duration: Text;
}

export const offers: Offer[] = [
  { id: "brand-basis", venture: "brand", label: { nl: "Brand Basis", en: "Brand Basic" }, amount: 1250, kind: "from", duration: { nl: "2 tot 3 weken", en: "2 to 3 weeks" } },
  { id: "brand-compleet", venture: "brand", label: { nl: "Brand Compleet", en: "Brand Complete" }, amount: 2450, kind: "from", duration: { nl: "3 tot 4 weken", en: "3 to 4 weeks" } },
  { id: "brand-web", venture: "brand", label: { nl: "Samen met Web", en: "Together with Web" }, amount: 250, kind: "discount", duration: { nl: "op het totaal", en: "on the total" } },
  { id: "web-onepager", venture: "web", label: { nl: "Onepager", en: "One-pager" }, amount: 1950, kind: "from", duration: { nl: "2 tot 3 weken", en: "2 to 3 weeks" } },
  { id: "web-website", venture: "web", label: { nl: "Website", en: "Website" }, amount: 2950, kind: "from", duration: { nl: "3 tot 6 weken", en: "3 to 6 weeks" } },
  { id: "web-review", venture: "web", label: { nl: "Websitereview", en: "Website review" }, amount: 195, kind: "fixed", duration: { nl: "binnen een week", en: "within a week" } },
  { id: "app-prototype", venture: "app", label: { nl: "Klikbaar prototype", en: "Clickable prototype" }, amount: 1500, kind: "from", duration: { nl: "2 tot 4 weken", en: "2 to 4 weeks" } },
  { id: "app-webapp", venture: "app", label: { nl: "Werkende webapp", en: "Working web app" }, amount: 4500, kind: "from", duration: { nl: "vanaf 6 weken", en: "from 6 weeks" } },
  { id: "app-stores", venture: "app", label: { nl: "App in de stores (iOS en Android)", en: "App in the stores (iOS and Android)" }, amount: 9500, kind: "from", duration: { nl: "vanaf 10 weken", en: "from 10 weeks" } },
  { id: "ai-check", venture: "ai", label: { nl: "AI-check", en: "AI check" }, amount: 495, kind: "fixed", duration: { nl: "1 week", en: "1 week" } },
  { id: "ai-first", venture: "ai", label: { nl: "Eerste automatisering", en: "First automation" }, amount: 2500, kind: "from", duration: { nl: "2 tot 4 weken", en: "2 to 4 weeks" } },
  { id: "ai-support", venture: "ai", label: { nl: "Bijsturing", en: "Ongoing tuning" }, amount: null, kind: "optional", duration: { nl: "per maand", en: "per month" } },
];

export const PRICE_NOTE: Text = {
  nl: "Alle prijzen exclusief btw. Na de kennismaking krijg je een vaste prijs.",
  en: "All prices exclude VAT. After our first talk you get a fixed price.",
};

export const euro = (amount: number, lang: Lang) =>
  `€${amount.toLocaleString(lang === "nl" ? "nl-NL" : "en-GB")}`;

export const formatOffer = (offer: Offer, lang: Lang) => {
  const nl = lang === "nl";
  if (offer.kind === "optional") return nl ? "optioneel" : "optional";
  const value = euro(offer.amount as number, lang);
  if (offer.kind === "from") return nl ? `vanaf ${value}` : `from ${value}`;
  if (offer.kind === "discount") return nl ? `${value} korting` : `${value} off`;
  return nl ? `${value} vast` : `${value} fixed`;
};

export const getOffer = (id: string) => {
  const offer = offers.find((o) => o.id === id);
  if (!offer) throw new Error(`Unknown offer ${id}`);
  return offer;
};
export const offersFor = (venture: VentureSlug) => offers.filter((o) => o.venture === venture);

export interface VentureSummary {
  slug: VentureSlug;
  name: string;
  path: string;
  line: Text;
  headlineOffer: string;
  tone: "yellow" | "purple" | "lilac" | "white";
}

export const ventureSummaries: VentureSummary[] = [
  { slug: "brand", name: "Brand", path: "/brand", line: { nl: "Logo en huisstijl laten maken.", en: "Get a logo and brand identity." }, headlineOffer: "brand-basis", tone: "purple" },
  { slug: "web", name: "Web", path: "/web", line: { nl: "Website laten maken of verbeteren.", en: "Get a website built or improved." }, headlineOffer: "web-onepager", tone: "yellow" },
  { slug: "app", name: "App", path: "/app", line: { nl: "App of tool laten bouwen.", en: "Get an app or tool built." }, headlineOffer: "app-prototype", tone: "lilac" },
  { slug: "ai", name: "AI", path: "/ai", line: { nl: "AI inzetten in je bedrijf.", en: "Put AI to work in your business." }, headlineOffer: "ai-check", tone: "white" },
];

/** Hours a year AI could take over: weekly dull hours × people × 46 working weeks, assuming AI takes a third. */
export const WORK_WEEKS = 46;
export const AI_SHARE = 1 / 3;
export const aiHoursPerYear = (dullHoursPerWeek: number, people: number) =>
  Math.round(dullHoursPerWeek * people * WORK_WEEKS * AI_SHARE);

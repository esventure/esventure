import { caseMedia } from "@/components/work/caseMedia";
import type { Lang } from "./ventures";

export type CaseTag = "Brand" | "Web" | "App";
type Text = Record<Lang, string>;
export interface SiteCase {
  slug: string;
  name: string;
  tags: CaseTag[];
  image?: string;
  imageAlt?: Text;
  url?: string;
  urlLabel?: string;
  wanted: Text;
  did: Text;
}

const m = caseMedia;
export const cases: SiteCase[] = [
  {
    slug: "dennis-gerrits", name: "Dennis Gerrits", tags: ["Brand", "Web"],
    image: m["dennis-gerrits"].screens[0].src, imageAlt: { nl: "Website van Dennis Gerrits, privégids in Amsterdam", en: "Website of Dennis Gerrits, private guide in Amsterdam" },
    url: m["dennis-gerrits"].liveUrl, urlLabel: m["dennis-gerrits"].liveLabel,
    wanted: { nl: "Een merk en site die net zo persoonlijk voelen als zijn rondleidingen.", en: "A brand and site that feel as personal as his tours." },
    did: { nl: "Merk, brandbook en website voor een Private Guide, Storyteller and Host in Amsterdam.", en: "Brand, brandbook and website for a Private Guide, Storyteller and Host in Amsterdam." },
  },
  {
    slug: "studio-ingrid-de-reuver", name: "Studio Ingrid de Reuver", tags: ["Brand", "Web"],
    image: m["studio-ingrid-de-reuver"].screens[1].src, imageAlt: { nl: "Portfolio van fotograaf Studio Ingrid de Reuver", en: "Portfolio of photographer Studio Ingrid de Reuver" },
    url: m["studio-ingrid-de-reuver"].liveUrl, urlLabel: m["studio-ingrid-de-reuver"].liveLabel,
    wanted: { nl: "Een plek waar haar foto's de hoofdrol spelen en boeken makkelijk is.", en: "A place where her photos take the lead and booking is easy." },
    did: { nl: "Merk, brandbook en website voor een fotograaf.", en: "Brand, brandbook and website for a photographer." },
  },
  {
    slug: "school-of-dutch-language", name: "The School of Dutch Language", tags: ["Brand", "Web"],
    wanted: { nl: "Een school die er net zo uitnodigend uitziet als de lessen zijn.", en: "A school that looks as welcoming as its lessons." },
    did: { nl: "Logo en website voor een Nederlandse taalschool voor expats.", en: "Logo and website for a Dutch language school for expats." },
  },
  {
    slug: "aniq-design", name: "ANIQ Design", tags: ["Web"],
    wanted: { nl: "Haar eigen ontwerp, precies zo online.", en: "Her own design, online exactly as drawn." },
    did: { nl: "Haar eigen ontwerp, precies zo gebouwd in WordPress. Met SEO en vindbaarheid in AI.", en: "Her own design, built exactly like that in WordPress. With SEO and findability in AI." },
  },
  {
    slug: "hap", name: "HAP", tags: ["App"],
    image: m.hap.screens[0].src, imageAlt: { nl: "Startscherm van de recepten-app HAP", en: "Start screen of the recipe app HAP" },
    url: m.hap.liveUrl, urlLabel: m.hap.liveLabel,
    wanted: { nl: "Mijn eigen idee: een app die je helpt kiezen wat je vanavond eet.", en: "My own idea: an app that helps you pick what to eat tonight." },
    did: { nl: "UX en klikbaar prototype. Vroeg getest met echte gebruikers.", en: "UX and clickable prototype. Tested early with real users." },
  },
];
export const getCase = (slug: string) => cases.find((c) => c.slug === slug)!;
export const clientLogos = ["VanMoof", "Landal", "Prioticket", "Rainforest Alliance", "Attractionworld", "Lovens"];

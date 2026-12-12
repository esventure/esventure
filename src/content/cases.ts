import { caseMedia, hostedAsset } from "@/components/work/caseMedia";
import aniqHome from "@/assets/work/aniq/home.webp.asset.json";
import aniqServices from "@/assets/work/aniq/services.webp.asset.json";
import schoolHome from "@/assets/work/school/home.webp.asset.json";
import schoolCourses from "@/assets/work/school/courses.webp.asset.json";
import type { Lang } from "./ventures";

export type CaseTag = "Brand" | "Web" | "App";
type Text = Record<Lang, string>;
export interface SiteCase {
  slug: string;
  name: string;
  tags: CaseTag[];
  image?: string;
  imageAlt?: Text;
  screens?: { src: string; alt: Text }[];
  status?: Text;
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
    image: hostedAsset(schoolHome.url), imageAlt: { nl: "Homepage van The School of Dutch Language", en: "Homepage of The School of Dutch Language" },
    url: "https://theschoolofdutchlanguage.nl/", urlLabel: "theschoolofdutchlanguage.nl",
    screens: [
      { src: hostedAsset(schoolHome.url), alt: { nl: "Homepage van The School of Dutch Language", en: "Homepage of The School of Dutch Language" } },
      { src: hostedAsset(schoolCourses.url), alt: { nl: "Cursusoverzicht van The School of Dutch Language", en: "Course overview of The School of Dutch Language" } },
    ],
    wanted: { nl: "Een school die er net zo uitnodigend uitziet als de lessen zijn.", en: "A school that looks as welcoming as its lessons." },
    did: { nl: "Logo en website voor een Nederlandse taalschool voor expats.", en: "Logo and website for a Dutch language school for expats." },
  },
  {
    slug: "aniq-design", name: "ANIQ Design", tags: ["Web"],
    image: hostedAsset(aniqHome.url), imageAlt: { nl: "Homepage van ANIQ Design in aanbouw", en: "ANIQ Design homepage in progress" },
    status: { nl: "In aanbouw", en: "In progress" },
    screens: [
      { src: hostedAsset(aniqHome.url), alt: { nl: "Homepage van ANIQ Design in aanbouw", en: "ANIQ Design homepage in progress" } },
      { src: hostedAsset(aniqServices.url), alt: { nl: "Dienstenpagina van ANIQ Design in aanbouw", en: "ANIQ Design services page in progress" } },
    ],
    wanted: { nl: "Haar eigen ontwerp, precies zo online.", en: "Her own design, online exactly as drawn." },
    did: { nl: "Ik bouw haar eigen ontwerp in WordPress, met SEO en vindbaarheid in AI. De website is nog in aanbouw.", en: "I'm building her own design in WordPress, with SEO and findability in AI. The website is still in progress." },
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

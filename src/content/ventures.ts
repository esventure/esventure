export const VENTURE_BOOKING_URL = "https://calendar.app.google/5GxNAzn7W3FJNMrh8";

export type VentureSlug = "brand" | "web" | "app" | "ai";
export type VentureAccent = VentureSlug;
export type VentureLanguage = "nl" | "en";

export interface VentureStep {
  title: string;
  description: string;
}

export interface VentureCase {
  name: string;
  slug: "dennis-gerrits" | "studio-ingrid-de-reuver" | "hap";
  description: string;
}

export interface VentureLocalizedContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  promise: string;
  subtext: string;
  cta: string;
  comingSoon?: string;
  painPoints?: string[];
  deliverables?: string[];
  steps?: VentureStep[];
  cases?: VentureCase[];
  price?: string;
  next?: {
    text: string;
    label: string;
    slug: VentureSlug;
  };
  closing?: {
    question: string;
    cta: string;
  };
}

export interface VentureDefinition {
  slug: VentureSlug;
  accent: VentureAccent;
  nl: VentureLocalizedContent;
  en: VentureLocalizedContent;
}

export const venturePageCopy: Record<VentureLanguage, {
  back: string;
  painTitle: string;
  deliverablesTitle: string;
  processTitle: string;
  casesTitle: string;
  caseLink: string;
  priceTitle: string;
  nextTitle: string;
}> = {
  nl: {
    back: "Terug naar Ventures",
    painTitle: "Herken je dit?",
    deliverablesTitle: "Wat je krijgt",
    processTitle: "Zo werk ik",
    casesTitle: "Voorbeeldwerk",
    caseLink: "Bekijk de case",
    priceTitle: "Prijsindicatie",
    nextTitle: "Volgende Venture",
  },
  en: {
    back: "Back to Ventures",
    painTitle: "Sound familiar?",
    deliverablesTitle: "What you get",
    processTitle: "How I work",
    casesTitle: "Selected work",
    caseLink: "View the case",
    priceTitle: "Price indication",
    nextTitle: "Next Venture",
  },
};

export const ventures: VentureDefinition[] = [
  {
    slug: "brand",
    accent: "brand",
    nl: {
      metaTitle: "Brand Venture: logo en huisstijl laten maken | Es Venture",
      metaDescription: "Logo, kleuren, typografie en tone of voice in één online brandbook. Voor ondernemers die er professioneel uit willen zien.",
      title: "Brand Venture",
      promise: "Een merk dat klopt. Overal.",
      subtext: "Ik leg je merk vast in één online brandbook. Zo voelen je website, socials en offertes altijd als hetzelfde bedrijf.",
      cta: "Plan een kennismaking",
      painPoints: [
        "Je logo is ooit snel gemaakt en past niet meer bij wie je nu bent.",
        "Elke flyer, post of offerte ziet er net anders uit.",
        "Je weet wat je doet, maar niet hoe je het moet laten zien.",
      ],
      deliverables: [
        "Een logo in elke vorm die je nodig hebt: kleur, zwart, wit en icoon",
        "Een kleurpalet met codes voor web en print",
        "Typografie voor koppen en gewone tekst",
        "Tone of voice met voorbeelden, zodat je weet hoe je klinkt",
        "Een beeldstijl met praktische do's en don'ts",
        "Een online brandbook op je eigen link, altijd actueel",
      ],
      steps: [
        {
          title: "Kennismaking",
          description: "Wie ben je, wie is je klant en waar wil je naartoe? Ik begin met luisteren.",
        },
        {
          title: "Richting",
          description: "Je krijgt twee of drie stijlrichtingen te zien. Jij kiest wat bij je past.",
        },
        {
          title: "Uitwerking",
          description: "Ik werk je complete merk uit, van logo tot tone of voice.",
        },
        {
          title: "Oplevering",
          description: "Je krijgt het brandbook en alle bestanden. Daarna kun je er zelf mee aan de slag.",
        },
      ],
      cases: [
        {
          name: "Dennis Gerrits",
          slug: "dennis-gerrits",
          description: "Een persoonlijk merk voor een Amsterdamse gids, met een getekend portret, eigen kleuren, typografie en een uitgebreid brandbook.",
        },
        {
          name: "Studio Ingrid de Reuver",
          slug: "studio-ingrid-de-reuver",
          description: "Een warme en persoonlijke uitstraling voor een fotograaf, met opvallend roze, editorial typografie en haar eigen werk centraal.",
        },
      ],
      price: "Vanaf €1.250. Samen met Web Venture vanaf €2.950.",
      next: {
        text: "Je merk staat. Tijd voor een website die het laat zien.",
        label: "Naar Web Venture",
        slug: "web",
      },
      closing: {
        question: "Klaar voor een merk dat klopt?",
        cta: "Plan een kennismaking",
      },
    },
    en: {
      metaTitle: "Brand Venture: logo and brand identity design | Es Venture",
      metaDescription: "Logo, colours, typography and tone of voice in one online brandbook. For entrepreneurs who want to look professional.",
      title: "Brand Venture",
      promise: "A brand that feels right. Everywhere.",
      subtext: "I bring your brand together in one online brandbook. So your website, socials and proposals always feel like the same business.",
      cta: "Book an intro call",
      painPoints: [
        "Your logo was made in a hurry and no longer fits who you are today.",
        "Every flyer, post or proposal looks slightly different.",
        "You know what you do, but not how to show it.",
      ],
      deliverables: [
        "A logo in every version you need: colour, black, white and icon",
        "A colour palette with codes for web and print",
        "Typography for headings and body text",
        "Tone of voice with examples, so you know how you sound",
        "An imagery style with practical do's and don'ts",
        "An online brandbook on your own link, always up to date",
      ],
      steps: [
        {
          title: "Intro call",
          description: "Who are you, who is your customer and where do you want to go? I start by listening.",
        },
        {
          title: "Direction",
          description: "I show you two or three visual directions. You choose what feels right.",
        },
        {
          title: "Design",
          description: "I develop your complete brand, from logo to tone of voice.",
        },
        {
          title: "Handover",
          description: "You receive the brandbook and every file, ready for you to work with.",
        },
      ],
      cases: [
        {
          name: "Dennis Gerrits",
          slug: "dennis-gerrits",
          description: "A personal brand for an Amsterdam guide, with a drawn portrait, distinctive colours, typography and a detailed brandbook.",
        },
        {
          name: "Studio Ingrid de Reuver",
          slug: "studio-ingrid-de-reuver",
          description: "A warm and personal identity for a photographer, with striking pink, editorial typography and her own work at the centre.",
        },
      ],
      price: "From €1,250. Together with Web Venture from €2,950.",
      next: {
        text: "Your brand is in place. Time for a website that shows it off.",
        label: "Go to Web Venture",
        slug: "web",
      },
      closing: {
        question: "Ready for a brand that feels right?",
        cta: "Book an intro call",
      },
    },
  },
  {
    slug: "web",
    accent: "web",
    nl: {
      metaTitle: "Web Venture: website laten maken of verbeteren | Es Venture",
      metaDescription: "Een website die laat zien wat je doet. Ontwerp, bouw en vindbaarheid in Google en AI-zoekmachines voor ondernemers.",
      title: "Web Venture",
      promise: "Een website die laat zien wat je doet.",
      subtext: "Ontwerp, bouw en goed gevonden worden. In Google en in AI-zoekmachines.",
      cta: "Plan een kennismaking",
      comingSoon: "Hier wordt nog aan gebouwd. Kom snel terug.",
    },
    en: {
      metaTitle: "Web Venture: website design and improvement | Es Venture",
      metaDescription: "A website that shows what you do. Design, development and visibility in Google and AI search for entrepreneurs.",
      title: "Web Venture",
      promise: "A website that shows what you do.",
      subtext: "Design, build and getting found. In Google and in AI search.",
      cta: "Book an intro call",
      comingSoon: "Still being built. Check back soon.",
    },
  },
  {
    slug: "app",
    accent: "app",
    nl: {
      metaTitle: "App Venture: app of tool laten bouwen | Es Venture",
      metaDescription: "Een app of tool op maat voor ondernemers. Voor processen die nu nog in Excel en losse mails zitten.",
      title: "App Venture",
      promise: "Een app of tool op maat.",
      subtext: "Voor alles wat nu nog in Excel en losse mailtjes rondzwerft.",
      cta: "Plan een kennismaking",
      comingSoon: "Hier wordt nog aan gebouwd. Kom snel terug.",
    },
    en: {
      metaTitle: "App Venture: custom app and tool development | Es Venture",
      metaDescription: "A custom app or tool for entrepreneurs. For processes still scattered across Excel and separate emails.",
      title: "App Venture",
      promise: "An app or tool made to fit.",
      subtext: "For everything still floating around in Excel and loose emails.",
      cta: "Book an intro call",
      comingSoon: "Still being built. Check back soon.",
    },
  },
  {
    slug: "ai",
    accent: "ai",
    nl: {
      metaTitle: "AI Venture: AI inzetten in je bedrijf | Es Venture",
      metaDescription: "AI die echt meewerkt in je bedrijf. Agents en automatiseringen die passen bij hoe jij al werkt.",
      title: "AI Venture",
      promise: "AI die écht meewerkt in je bedrijf.",
      subtext: "Agents en automatiseringen die passen bij hoe jij al werkt.",
      cta: "Plan een kennismaking",
      comingSoon: "Hier wordt nog aan gebouwd. Kom snel terug.",
    },
    en: {
      metaTitle: "AI Venture: AI for your business | Es Venture",
      metaDescription: "AI that genuinely helps your business. Agents and automations that fit the way you already work.",
      title: "AI Venture",
      promise: "AI that actually pitches in.",
      subtext: "Agents and automations that fit the way you already work.",
      cta: "Book an intro call",
      comingSoon: "Still being built. Check back soon.",
    },
  },
];

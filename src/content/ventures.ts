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
      painPoints: [
        "Je site zegt niets meer over wie je nu bent.",
        "Bezoekers lezen één scherm en vertrekken.",
        "Je bent niet te vinden. Niet in Google, niet in AI-antwoorden.",
      ],
      deliverables: [
        "Een website die klopt met je merk, van eerste scherm tot voetnoot",
        "Een structuur die in één scherm uitlegt wat je aanbiedt",
        "Routes naar contact, boeking of bestelling",
        "Snelle techniek die goed werkt op telefoon en desktop",
        "Titels, teksten en data die Google en AI-zoekmachines kunnen lezen",
        "Een live site op je eigen domein, met alle bestanden erbij",
      ],
      steps: [
        {
          title: "Kennismaking",
          description: "Wat je doet, wie je klant is en wat de site voor je moet doen.",
        },
        {
          title: "Richting",
          description: "Ik zet de structuur en de stijl op een rij. Jij kiest wat bij je past.",
        },
        {
          title: "Bouw",
          description: "Ik ontwerp en bouw de site, van eerste scherm tot contactformulier.",
        },
        {
          title: "Lancering",
          description: "De site gaat live op je eigen domein, met alles wat erbij hoort.",
        },
      ],
      cases: [
        {
          name: "Studio Ingrid de Reuver",
          slug: "studio-ingrid-de-reuver",
          description: "Een warme, persoonlijke site voor een fotograaf, met haar eigen werk centraal en een route naar boeken.",
        },
        {
          name: "Dennis Gerrits",
          slug: "dennis-gerrits",
          description: "Een site voor een Amsterdamse gids, gebouwd op zijn merk: rustig, persoonlijk en vertrouwd.",
        },
      ],
      next: {
        text: "Je site staat. Nu iets dat je dagelijkse werk makkelijker maakt.",
        label: "Naar App Venture",
        slug: "app",
      },
      closing: {
        question: "Klaar voor een website die klopt?",
        cta: "Plan een kennismaking",
      },
    },
    en: {
      metaTitle: "Web Venture: website design and improvement | Es Venture",
      metaDescription: "A website that shows what you do. Design, development and visibility in Google and AI search for entrepreneurs.",
      title: "Web Venture",
      promise: "A website that shows what you do.",
      subtext: "Design, build and getting found. In Google and in AI search.",
      cta: "Book an intro call",
      painPoints: [
        "Your site no longer says who you are today.",
        "Visitors read one screen and leave.",
        "You are nowhere to find. Not in Google, not in AI answers.",
      ],
      deliverables: [
        "A website that matches your brand, from first screen to footer",
        "A structure that explains what you offer in one screen",
        "Routes to contact, booking or ordering",
        "Fast tech that works well on phone and desktop",
        "Titles, texts and data Google and AI search can read",
        "A live site on your own domain, with every file included",
      ],
      steps: [
        {
          title: "Intro call",
          description: "What you do, who your customer is and what the site should do for you.",
        },
        {
          title: "Direction",
          description: "I lay out the structure and the style. You choose what feels right.",
        },
        {
          title: "Build",
          description: "I design and build the site, from first screen to contact form.",
        },
        {
          title: "Launch",
          description: "The site goes live on your own domain, with everything that comes with it.",
        },
      ],
      cases: [
        {
          name: "Studio Ingrid de Reuver",
          slug: "studio-ingrid-de-reuver",
          description: "A warm, personal site for a photographer, with her own work at the centre and a clear route to booking.",
        },
        {
          name: "Dennis Gerrits",
          slug: "dennis-gerrits",
          description: "A site for an Amsterdam guide, built on his brand: calm, personal and trustworthy.",
        },
      ],
      next: {
        text: "Your site is up. Now something that makes daily work easier.",
        label: "Go to App Venture",
        slug: "app",
      },
      closing: {
        question: "Ready for a website that shows what you do?",
        cta: "Book an intro call",
      },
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
      painPoints: [
        "Je werk loopt vast op losse sheetjes, mailtjes en geheugen.",
        "Iedere dag dezelfde handelingen, met de hand gedaan.",
        "Je hebt een idee voor een app, maar weet niet waar je begint.",
      ],
      deliverables: [
        "Een scherp concept: wat de tool doet en voor wie",
        "De kernjourney van de gebruiker uitgetekend",
        "Wireframes en een visuele interfacerichting",
        "Een klikbaar prototype dat je zelf kunt testen",
        "Een bouwroute die je kunt voorleggen aan een ontwikkelaar",
      ],
      steps: [
        {
          title: "Kennismaking",
          description: "Waar het vastloopt en wat de tool voor je moet doen.",
        },
        {
          title: "Concept",
          description: "Ik scherp het idee aan: voor wie, welke kern, welke route.",
        },
        {
          title: "Ontwerp",
          description: "Wireframes en een visuele richting, zodat je ziet hoe het werkt.",
        },
        {
          title: "Prototype",
          description: "Je krijgt een klikbaar prototype dat je zelf kunt testen.",
        },
      ],
      cases: [
        {
          name: "HAP",
          slug: "hap",
          description: "Van een los receptidee naar een klikbaar prototype dat je op je telefoon kunt testen.",
        },
      ],
      next: {
        text: "Een tool die werkt, wordt nog sterker met AI erin.",
        label: "Naar AI Venture",
        slug: "ai",
      },
      closing: {
        question: "Klaar om je eigen tool te bouwen?",
        cta: "Plan een kennismaking",
      },
    },
    en: {
      metaTitle: "App Venture: custom app and tool development | Es Venture",
      metaDescription: "A custom app or tool for entrepreneurs. For processes still scattered across Excel and separate emails.",
      title: "App Venture",
      promise: "An app or tool made to fit.",
      subtext: "For everything still floating around in Excel and loose emails.",
      cta: "Book an intro call",
      painPoints: [
        "Your work runs on loose spreadsheets, emails and memory.",
        "The same tasks every day, done by hand.",
        "You have an app idea but no idea where to start.",
      ],
      deliverables: [
        "A sharp concept: what the tool does and for whom",
        "The core journey drawn out from start to finish",
        "Wireframes and a visual interface direction",
        "A clickable prototype you can test yourself",
        "A build route you can hand to a developer",
      ],
      steps: [
        {
          title: "Intro call",
          description: "Where things get stuck and what the tool should do for you.",
        },
        {
          title: "Concept",
          description: "I sharpen the idea: for whom, what core, which route.",
        },
        {
          title: "Design",
          description: "Wireframes and a visual direction, so you can see how it works.",
        },
        {
          title: "Prototype",
          description: "You get a clickable prototype you can test yourself.",
        },
      ],
      cases: [
        {
          name: "HAP",
          slug: "hap",
          description: "From a loose recipe idea to a clickable prototype you can test on your phone.",
        },
      ],
      next: {
        text: "A tool that works gets even better with AI inside.",
        label: "Go to AI Venture",
        slug: "ai",
      },
      closing: {
        question: "Ready to build your own tool?",
        cta: "Book an intro call",
      },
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
      painPoints: [
        "Je hoort dat AI alles makkelijker maakt, maar snapt niet waar het bij jou past.",
        "Je hebt een tool geprobeerd en na twee weken is er niets veranderd.",
        "De handelingen die je elke dag doet, doen nog steeds jij.",
      ],
      deliverables: [
        "Een nuchtere kijk op waar AI bij jou iets oplevert en waar niet",
        "Een lijstje met wat je zelf houdt en wat AI overneemt",
        "Automatiseringen die handwerk uit je dag halen",
        "Een agent die jouw eigen teksten, data en stijl gebruikt",
        "Uitleg in gewone taal, zodat je weet wat er draait",
      ],
      steps: [
        {
          title: "Kennismaking",
          description: "We lopen je dagelijkse werk langs en zoeken waar het knelt.",
        },
        {
          title: "Kans",
          description: "Ik wijs uit waar AI je tijd oplevert en waar je het beter niet kunt gebruiken.",
        },
        {
          title: "Bouw",
          description: "Ik zet de eerste automatisering of agent op, klein en werkend.",
        },
        {
          title: "Overdracht",
          description: "Je weet hoe je het gebruikt en hoe je het zelf aanpast.",
        },
      ],
      next: {
        text: "AI klinkt pas overtuigend met een merk dat klopt.",
        label: "Naar Brand Venture",
        slug: "brand",
      },
      closing: {
        question: "Klaar om AI aan het werk te zetten?",
        cta: "Plan een kennismaking",
      },
    },
    en: {
      metaTitle: "AI Venture: AI for your business | Es Venture",
      metaDescription: "AI that genuinely helps your business. Agents and automations that fit the way you already work.",
      title: "AI Venture",
      promise: "AI that actually pitches in.",
      subtext: "Agents and automations that fit the way you already work.",
      cta: "Book an intro call",
      painPoints: [
        "You keep hearing AI makes everything easier, but not where it fits you.",
        "You tried a tool and two weeks later nothing had changed.",
        "The tasks you do every day are still done by you.",
      ],
      deliverables: [
        "A level-headed look at where AI saves you time and where it does not",
        "A short list of what you keep and what AI takes over",
        "Automations that remove handwork from your day",
        "An agent that uses your own texts, data and style",
        "An explanation in plain language, so you know what runs",
      ],
      steps: [
        {
          title: "Intro call",
          description: "We walk through your daily work and look for what slows you down.",
        },
        {
          title: "Opportunity",
          description: "I show where AI saves you time and where you are better off without it.",
        },
        {
          title: "Build",
          description: "I set up the first automation or agent, small and working.",
        },
        {
          title: "Handover",
          description: "You know how to use it and how to adjust it yourself.",
        },
      ],
      next: {
        text: "AI sounds convincing only with a brand that feels right.",
        label: "Go to Brand Venture",
        slug: "brand",
      },
      closing: {
        question: "Ready to put AI to work?",
        cta: "Book an intro call",
      },
    },
  },
];

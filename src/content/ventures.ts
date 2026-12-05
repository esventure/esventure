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
  offers?: { label: string; amount: number; starting: boolean }[];
  examples?: { title: string; description: string }[];
  review?: { text: string; cta: string; amount: number };
  next?: {
    text: string;
    label: string;
    slug?: VentureSlug;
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
  vat: string;
  examplesTitle: string;
}> = {
  nl: {
    back: "Terug naar Ventures",
    painTitle: "Herken je dit?",
    deliverablesTitle: "Wat je krijgt",
    processTitle: "Zo werk ik",
    casesTitle: "Voorbeeldwerk",
    caseLink: "Bekijk de case",
    priceTitle: "Prijsindicatie",
    nextTitle: "Ook iets voor jou?",
    vat: "Alle bedragen zijn exclusief btw. De prijs voor jouw project spreken we vooraf af.",
    examplesTitle: "Wat AI voor je kan doen",
  },
  en: {
    back: "Back to Ventures",
    painTitle: "Sound familiar?",
    deliverablesTitle: "What you get",
    processTitle: "How I work",
    casesTitle: "Selected work",
    caseLink: "View the case",
    priceTitle: "Price indication",
    nextTitle: "Something else you need?",
    vat: "All prices exclude VAT. We agree the price for your project upfront.",
    examplesTitle: "What AI could do for you",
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
      offers: [
        {
          "label": "Brand Venture",
          "amount": 1250,
          "starting": true
        },
        {
          "label": "Brand + Web Venture",
          "amount": 2950,
          "starting": true
        }
      ],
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
      offers: [
        {
          "label": "Brand Venture",
          "amount": 1250,
          "starting": true
        },
        {
          "label": "Brand + Web Venture",
          "amount": 2950,
          "starting": true
        }
      ],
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
      metaTitle: "Web Venture: website laten maken | Es Venture",
      metaDescription: "Een website die gevonden wordt in Google en AI-zoekmachines. Ontwerp, bouw en SEO in één traject voor ondernemers en MKB.",
      title: "Web Venture",
      promise: "Een website die voor je werkt.",
      subtext: "Van ontwerp tot livegang. Ik bouw een site die laat zien wat je doet, en help je gevonden worden in Google en AI-zoekmachines.",
      price: "Vanaf €1.950. Samen met Brand Venture vanaf €2.950.",
      offers: [
        {
          "label": "Web Venture",
          "amount": 1950,
          "starting": true
        },
        {
          "label": "Brand + Web Venture",
          "amount": 2950,
          "starting": true
        }
      ],
      review: {
        "text": "Heb je al een website, maar twijfel je of hij goed werkt? Ik geef je een eerlijke review met concrete verbeterpunten. Vaste prijs: €195, exclusief btw.",
        "cta": "Vraag een review aan",
        "amount": 195
      },
      cta: "Plan een kennismaking",
      painPoints: [
        "Je website is verouderd en je deelt de link liever niet.",
        "Je hebt een mooie site, maar niemand vindt hem.",
        "Elke kleine aanpassing kost je een mail en een week wachten."
      ],
      deliverables: [
        "Een ontwerp dat past bij je merk",
        "Bouw in WordPress of op maat, afhankelijk van wat je nodig hebt",
        "Een snelle website die ook op je telefoon goed werkt",
        "Een goede basis voor Google: structuur, paginatitels en sitemap",
        "Teksten en informatie die ook AI-zoekmachines kunnen lezen",
        "Google Search Console en Analytics ingericht met aandacht voor privacy",
        "Uitleg zodat je zelf teksten en foto’s kunt aanpassen"
      ],
      steps: [
        {
          "title": "Kennismaking",
          "description": "Je doelen, je klanten en wat de site voor je moet doen."
        },
        {
          "title": "Ontwerp",
          "description": "Ik ontwerp de belangrijkste pagina’s. Jij kijkt mee en geeft feedback."
        },
        {
          "title": "Bouw",
          "description": "Ik bouw de site, vul de inhoud en test of alles werkt."
        },
        {
          "title": "Livegang",
          "description": "Domein, vindbaarheid en metingen geregeld. Je site staat online."
        }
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
        "text": "Je site draait. Wil je klanten ook laten boeken of inloggen?",
        "label": "Naar App Venture",
        "slug": "app"
      },
      closing: {
        "question": "Klaar voor een site die werkt?",
        "cta": "Plan een kennismaking"
      },
    },
    en: {
      metaTitle: "Web Venture: website design and development | Es Venture",
      metaDescription: "A website people can find in Google and AI search. Design, build and SEO in one project for small businesses and SMEs.",
      title: "Web Venture",
      promise: "A website that works for you.",
      subtext: "From design to launch. I build a site that shows what you do and help you get found in Google and AI search.",
      price: "From €1,950. Together with Brand Venture from €2,950.",
      offers: [
        {
          "label": "Web Venture",
          "amount": 1950,
          "starting": true
        },
        {
          "label": "Brand + Web Venture",
          "amount": 2950,
          "starting": true
        }
      ],
      review: {
        "text": "Already have a website, but not sure it’s working well? I give you an honest review with specific improvements. Fixed price: €195, excluding VAT.",
        "cta": "Request a review",
        "amount": 195
      },
      cta: "Book an intro call",
      painPoints: [
        "Your website is outdated and you’d rather not share the link.",
        "You have a good-looking site, but nobody finds it.",
        "Every small change takes an email and a week of waiting."
      ],
      deliverables: [
        "A design that fits your brand",
        "WordPress or a custom build, depending on what you need",
        "A fast website that works well on your phone too",
        "A good foundation for Google: structure, page titles and sitemap",
        "Content and information AI search engines can read too",
        "Google Search Console and Analytics set up with privacy in mind",
        "Guidance so you can change your own text and photos"
      ],
      steps: [
        {
          "title": "Intro call",
          "description": "Your goals, your customers and what the site needs to do."
        },
        {
          "title": "Design",
          "description": "I design the main pages. You take a look and give feedback."
        },
        {
          "title": "Build",
          "description": "I build the site, add the content and test that everything works."
        },
        {
          "title": "Launch",
          "description": "Domain, search basics and measurement sorted. Your site is online."
        }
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
        "text": "Your site is up. Want customers to book or sign in too?",
        "label": "Go to App Venture",
        "slug": "app"
      },
      closing: {
        "question": "Ready for a site that works?",
        "cta": "Book an intro call"
      },
    },
  },
  {
    slug: "app",
    accent: "app",
    nl: {
      metaTitle: "App Venture: eigen app of tool laten bouwen | Es Venture",
      metaDescription: "Een klantportaal, boekingssysteem of interne tool. Van idee tot werkend product, zonder groot IT-traject.",
      title: "App Venture",
      promise: "Je eigen tool. Voor hoe jij werkt.",
      subtext: "Een klantportaal, boekingssysteem of interne tool. Ik breng je van idee naar een werkend product, zonder groot IT-traject.",
      price: "Klikbaar prototype vanaf €1.500. Werkende webapp vanaf €4.500.",
      offers: [
        {
          "label": "Klikbaar prototype",
          "amount": 1500,
          "starting": true
        },
        {
          "label": "Werkende webapp",
          "amount": 4500,
          "starting": true
        }
      ],
      cta: "Bespreek je idee",
      painPoints: [
        "Je proces zit in Excel, WhatsApp en losse mails.",
        "Standaardsoftware doet net niet wat jij nodig hebt.",
        "Je hebt een idee voor een app, maar geen idee waar je begint."
      ],
      deliverables: [
        "Een afgebakend plan: wat bouw ik eerst, wat kan later",
        "Een klikbaar ontwerp voordat ik ga bouwen",
        "Een werkende webapp voor mobiel en desktop",
        "Koppelingen met je bestaande tools, zoals je agenda of betalingen",
        "Hosting en livegang geregeld",
        "Onderhoud en doorontwikkeling als je dat wilt"
      ],
      steps: [
        {
          "title": "Idee aanscherpen",
          "description": "Welk probleem moet de app aanpakken, en voor wie? Ik bepaal samen met jou de eerste versie."
        },
        {
          "title": "Ontwerp",
          "description": "Je klikt door het ontwerp voordat ik bouw. Zo kun je vroeg bijsturen."
        },
        {
          "title": "Bouw",
          "description": "Ik bouw in korte rondes. Je ziet elke week de voortgang."
        },
        {
          "title": "Livegang",
          "description": "Ik zet de app online en laat je zien hoe je ermee werkt."
        }
      ],
      cases: [
        {
          "name": "HAP",
          "slug": "hap",
          "description": "Een klikbaar prototype voor een recepten-app. Eerst de belangrijkste stappen zien en proberen, vóór een grotere investering in de bouw."
        }
      ],
      next: {
        "text": "Je tool draait. Laat AI het terugkerende werk overnemen.",
        "label": "Naar AI Venture",
        "slug": "ai"
      },
      closing: {
        "question": "Heb je een idee voor een app?",
        "cta": "Bespreek je idee"
      },
    },
    en: {
      metaTitle: "App Venture: custom apps and tools | Es Venture",
      metaDescription: "A client portal, booking system or internal tool. From idea to working product, without a big IT project.",
      title: "App Venture",
      promise: "Your own tool. Built for how you work.",
      subtext: "A client portal, booking system or internal tool. I take you from idea to working product, without a big IT project.",
      price: "Clickable prototype from €1,500. Working web app from €4,500.",
      offers: [
        {
          "label": "Clickable prototype",
          "amount": 1500,
          "starting": true
        },
        {
          "label": "Working web app",
          "amount": 4500,
          "starting": true
        }
      ],
      cta: "Discuss your idea",
      painPoints: [
        "Your process lives in Excel, WhatsApp and separate emails.",
        "Off-the-shelf software doesn’t quite do what you need.",
        "You have an app idea, but no idea where to start."
      ],
      deliverables: [
        "A focused plan: what to build first, what can wait",
        "A clickable design before development starts",
        "A working web app for mobile and desktop",
        "Connections to your existing tools, such as your calendar or payments",
        "Hosting and launch taken care of",
        "Optional maintenance and further development"
      ],
      steps: [
        {
          "title": "Sharpen the idea",
          "description": "What problem should the app tackle, and for whom? I define the first version with you."
        },
        {
          "title": "Design",
          "description": "You click through the design before I build. That makes it easier to adjust early."
        },
        {
          "title": "Build",
          "description": "I build in short rounds. You see progress every week."
        },
        {
          "title": "Launch",
          "description": "I put the app online and show you how to work with it."
        }
      ],
      cases: [
        {
          "name": "HAP",
          "slug": "hap",
          "description": "A clickable prototype for a recipe app. See and try the main steps before a bigger investment in development."
        }
      ],
      next: {
        "text": "Your tool is up. Let AI take care of the repetitive work.",
        "label": "Go to AI Venture",
        "slug": "ai"
      },
      closing: {
        "question": "Have an idea for an app?",
        "cta": "Discuss your idea"
      },
    },
  },
  {
    slug: "ai",
    accent: "ai",
    nl: {
      metaTitle: "AI Venture: AI-agents en automatisering voor MKB | Es Venture",
      metaDescription: "AI die echt werk uit handen neemt. Van AI-check tot werkende agents en automatiseringen in jouw bedrijf.",
      title: "AI Venture",
      promise: "AI die echt werk uit handen neemt.",
      subtext: "Geen hype of losse experimenten. Ik bouw agents en automatiseringen die passen in hoe jouw bedrijf nu werkt.",
      examples: [
        {
          "title": "Je mailbox, een stap voor",
          "description": "Een agent die klantvragen sorteert en een conceptantwoord klaarzet. Jij controleert en verstuurt."
        },
        {
          "title": "Van gesprek naar offerte",
          "description": "Een tool die je gespreksnotities omzet naar een offertevoorstel. Jij houdt de laatste check."
        },
        {
          "title": "Zoeken zonder spitten",
          "description": "Een assistent waarmee je team in gewone taal zoekt in je eigen documenten."
        }
      ],
      price: "AI-check: €495. Eerste automatisering vanaf €2.500.",
      offers: [
        {
          "label": "AI-check",
          "amount": 495,
          "starting": false
        },
        {
          "label": "Eerste automatisering",
          "amount": 2500,
          "starting": true
        }
      ],
      cta: "Plan een AI-check",
      painPoints: [
        "Je weet dat AI iets kan betekenen, maar niet wat precies.",
        "Je team is veel tijd kwijt aan mails, offertes en invoerwerk.",
        "Je hebt ChatGPT geprobeerd, maar het is bij losse vragen gebleven."
      ],
      deliverables: [
        "Een AI-check: waar kan AI in jouw bedrijf het meeste werk overnemen",
        "Een concreet plan met de eerste twee of drie toepassingen",
        "Werkende AI-agents, bijvoorbeeld voor mail, offertes of klantvragen",
        "Automatiseringen tussen je bestaande tools",
        "Uitleg en instructie voor je team",
        "Maandelijkse bijsturing als je dat wilt"
      ],
      steps: [
        {
          "title": "AI-check",
          "description": "Ik bekijk je processen en kies samen met jou waar de grootste winst zit."
        },
        {
          "title": "Plan",
          "description": "Per toepassing weet je wat het doet, wat het kost en wat je ervan kunt verwachten."
        },
        {
          "title": "Bouw en test",
          "description": "Ik bouw en test met echte voorbeelden uit jouw praktijk."
        },
        {
          "title": "Aan de slag",
          "description": "Je team gaat ermee werken. Ik kijk mee en stuur bij."
        }
      ],
      next: {
        "text": "Ook een merk, website of app nodig?",
        "label": "Terug naar alle Ventures"
      },
      closing: {
        "question": "Benieuwd wat AI voor jou kan doen?",
        "cta": "Plan een AI-check"
      },
    },
    en: {
      metaTitle: "AI Venture: AI agents and automation for SMEs | Es Venture",
      metaDescription: "AI that takes work off your hands. From an AI check to working agents and automations in your business.",
      title: "AI Venture",
      promise: "AI that takes work off your hands.",
      subtext: "No hype or disconnected experiments. I build agents and automations that fit the way your business works today.",
      examples: [
        {
          "title": "One step ahead of your inbox",
          "description": "An agent that sorts customer questions and prepares a draft reply. You review and send it."
        },
        {
          "title": "From conversation to quote",
          "description": "A tool that turns meeting notes into a draft quote. You keep the final check."
        },
        {
          "title": "Find it without digging",
          "description": "An assistant your team can ask about your own documents in everyday language."
        }
      ],
      price: "AI check: €495. First automation from €2,500.",
      offers: [
        {
          "label": "AI check",
          "amount": 495,
          "starting": false
        },
        {
          "label": "First automation",
          "amount": 2500,
          "starting": true
        }
      ],
      cta: "Book an AI check",
      painPoints: [
        "You know AI could help, but not with what exactly.",
        "Your team spends too much time on emails, quotes and data entry.",
        "You tried ChatGPT, but it stopped at the occasional question."
      ],
      deliverables: [
        "An AI check: where AI could take the most work off your hands",
        "A specific plan for the first two or three applications",
        "Working AI agents, for example for emails, quotes or customer questions",
        "Automations connecting your existing tools",
        "Guidance and training for your team",
        "Optional monthly adjustments"
      ],
      steps: [
        {
          "title": "AI check",
          "description": "I look at your processes and choose the biggest opportunity with you."
        },
        {
          "title": "Plan",
          "description": "For each application you know what it does, what it costs and what to expect."
        },
        {
          "title": "Build and test",
          "description": "I build and test using real examples from your business."
        },
        {
          "title": "Put it to work",
          "description": "Your team starts using it. I follow along and make adjustments."
        }
      ],
      next: {
        "text": "Need a brand, website or app too?",
        "label": "Back to all Ventures"
      },
      closing: {
        "question": "Curious what AI could do for you?",
        "cta": "Book an AI check"
      },
    },
  },
];

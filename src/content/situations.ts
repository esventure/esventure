import type { Lang } from "./ventures";

type Text = Record<Lang, string>;
export interface Situation {
  id: string;
  label: Text;
  /** Esther's first take on this question. */
  approach: Text;
  /** Offer ids from ventures.ts; prices are always derived from there. */
  offers: string[];
  to: string;
  linkLabel: Text;
}

export const situations: Situation[] = [
  {
    id: "start",
    label: { nl: "Ik start net met mijn bedrijf", en: "I'm just starting my business" },
    approach: {
      nl: "Dan begin ik bij wie je bent en voor wie je er bent. Eerst een merk dat klopt, daarna een onepager waarmee je gevonden wordt. Meer heb je in het begin vaak niet nodig.",
      en: "Then I start with who you are and who you're here for. First a brand that fits, then a one-pager that gets you found. That's often all you need at the start.",
    },
    offers: ["brand-basis", "web-onepager"], to: "/brand", linkLabel: { nl: "Bekijk Brand", en: "See Brand" },
  },
  {
    id: "website",
    label: { nl: "Mijn website past niet meer bij me", en: "My website no longer fits me" },
    approach: {
      nl: "Ik kijk eerst wat er nog goed aan is. Soms is opfrissen genoeg, soms is opnieuw beginnen slimmer. Dat zeg ik je eerlijk, met een vaste prijs erbij.",
      en: "First I look at what still works. Sometimes a refresh is enough, sometimes starting over is smarter. I'll tell you honestly, with a fixed price.",
    },
    offers: ["web-review", "web-website"], to: "/web", linkLabel: { nl: "Bekijk Web", en: "See Web" },
  },
  {
    id: "app",
    label: { nl: "We hebben een idee voor een app of tool", en: "We have an idea for an app or tool" },
    approach: {
      nl: "Ik bouw eerst een klikbaar prototype. Zo zie en test je je idee voordat je er groot in investeert. Werkt het? Dan bouwen we door naar een werkende versie.",
      en: "I build a clickable prototype first. You see and test your idea before investing heavily. Does it work? Then we build on to a working version.",
    },
    offers: ["app-prototype", "app-webapp"], to: "/app", linkLabel: { nl: "Bekijk App", en: "See App" },
  },
  {
    id: "handwerk",
    label: { nl: "We zijn te veel tijd kwijt aan handwerk", en: "We lose too much time on manual work" },
    approach: {
      nl: "Ik loop met je door wat er elke week terugkomt. Uit de AI-check komt wat je kunt automatiseren. Daarna zet ik de eerste automatisering op en draag ik die aan je over.",
      en: "We walk through what comes back every week. The AI check shows what you can automate. Then I set up the first automation and hand it over to you.",
    },
    offers: ["ai-check", "ai-first"], to: "/ai", linkLabel: { nl: "Bekijk AI", en: "See AI" },
  },
  {
    id: "gevonden",
    label: { nl: "We willen beter gevonden worden", en: "We want to be found more easily" },
    approach: {
      nl: "Ik begin met een review van je website: wat zien zoekmachines en AI nu, en wat missen ze? Je krijgt concrete verbeterpunten. Die pak ik op, of je doet het zelf.",
      en: "I start with a review of your website: what do search engines and AI see now, and what do they miss? You get concrete improvements. I pick them up, or you do it yourself.",
    },
    offers: ["web-review"], to: "/web#check", linkLabel: { nl: "Meer over de review", en: "More about the review" },
  },
  {
    id: "weet-niet",
    label: { nl: "Ik weet het nog niet precies", en: "I'm not quite sure yet" },
    approach: {
      nl: "Dat hoeft ook niet. Vertel me in een belletje waar je tegenaan loopt. Ik stel de vragen en kom met een voorstel dat past bij je bedrijf en je budget.",
      en: "You don't have to be. Tell me on a call what's getting in your way. I ask the questions and come back with a proposal that fits your business and budget.",
    },
    offers: [], to: "/kennismaken", linkLabel: { nl: "Zo werkt kennismaken", en: "How the intro works" },
  },
];

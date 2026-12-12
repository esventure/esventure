import { FormEvent, useState } from "react";
import { cn } from "@/lib/utils";
import { PageShell, H2, Eyebrow, Section, Card, Star, Btn, useLang, PriceTable } from "@/components/site/Site";
import { Compare } from "@/components/site/Compare";
import { Polaroid } from "@/components/site/Polaroid";
import { getCase } from "@/content/cases";
import { getOffer, formatOffer } from "@/content/ventures";

type Kind = "me" | "product" | "place";

const Browser = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div className="overflow-hidden rounded-[1.25rem] ev-border ev-shadow bg-ev-white">
    <div className="flex items-center gap-2 border-b-[3px] border-ev-ink bg-ev-paper px-4 py-2.5">
      <span className="h-3 w-3 rounded-full border-2 border-ev-ink bg-ev-purple" /><span className="h-3 w-3 rounded-full border-2 border-ev-ink bg-ev-yellow" />
      <span className="ml-2 rounded-full border-2 border-ev-ink bg-ev-white px-3 text-xs font-semibold">{url}</span>
    </div>
    <div className="aspect-[16/11]">{children}</div>
  </div>
);
const Mock = ({ tone, title, sub, label }: { tone: string; title: string; sub: string; label: string }) => (
  <div className={cn("flex h-full flex-col justify-between p-6", tone)}>
    <div><p className="font-display text-2xl font-semibold ev-tight md:text-3xl">{title}</p><p className="mt-2">{sub}</p></div>
    <div className="flex items-end justify-between gap-3"><span className="rounded-full border-[3px] border-ev-ink bg-ev-white px-4 py-1.5 font-display text-sm font-semibold">{label}</span></div>
  </div>
);

const WebPage = () => {
  const { t, lang } = useLang();
  const [route, setRoute] = useState<"none" | "design">("none");
  const [kind, setKind] = useState<Kind>("me");
  const [url, setUrl] = useState("");
  const [checked, setChecked] = useState("");
  const review = getOffer("web-review");
  const dennis = getCase("dennis-gerrits");
  const school = getCase("school-of-dutch-language");
  const aniq = getCase("aniq-design");
  const chip = (a: boolean) => cn("min-h-[48px] rounded-full border-[3px] border-ev-ink px-5 font-display font-semibold text-left", a ? "bg-ev-ink text-ev-white" : "bg-ev-white");
  const kinds: Record<Kind, { label: string; text: string; example: string; url: string; view: React.ReactNode }> = {
    me: { label: t("Ik bén mijn bedrijf", "I am my business"), text: t("Bij jou draait het om jou. Dus jouw gezicht, jouw verhaal en jouw toon staan vooraan.", "With you, it's about you. So your face, your story and your voice come first."), example: t("Zoals bij Dennis Gerrits, privégids in Amsterdam.", "Like Dennis Gerrits, private guide in Amsterdam."), url: "dennisgerrits.com",
      view: <img src={dennis.image} alt={dennis.imageAlt?.[lang]} className="h-full w-full object-cover object-top" /> },
    product: { label: t("Ik verkoop een product", "I sell a product"), text: t("Bij jou draait het om wat je maakt. Dus je product staat groot in beeld en bestellen is makkelijk. Een kleine webshop kan ook, eventueel met Shopify.", "With you, it's about what you make. So your product is big and centre and ordering is easy. A small web shop works too, Shopify if you like."), example: t("Voorbeeld: een kleine webshop.", "Example: a small web shop."), url: "jouwwinkel.nl",
      view: <Mock tone="bg-ev-yellow" title={t("Handgemaakt, in kleine oplage.", "Handmade, in small batches.")} sub={t("[Foto product]", "[Product photo]")} label={t("In winkelmand", "Add to cart")} /> },
    place: { label: t("Ik heb een plek of school", "I have a place or school"), text: t("Bij jou draait het om de plek en de mensen. Dus je laat zien hoe het voelt om binnen te stappen, en aanmelden is één klik.", "With you, it's about the place and the people. So you show what it feels like to walk in, and signing up is one click."), example: t("Zoals bij The School of Dutch Language.", "Like The School of Dutch Language."), url: school.urlLabel!,
      view: <img src={school.image} alt={school.imageAlt?.[lang]} className="h-full w-full object-cover object-top" /> },
  };
  const onCheck = (e: FormEvent) => { e.preventDefault(); if (url.trim()) setChecked(url.trim().replace(/^https?:\/\//, "").slice(0, 80)); };

  return (
    <PageShell tone="purple" path="/web" current="web"
      title={t("Website laten maken | Web Venture | Es Venture", "Get a website built | Web Venture | Es Venture")}
      description={t("Website laten maken die laat zien wie je bent en die gevonden wordt in Google én AI-zoekmachines. Onepager vanaf €1.950, website vanaf €2.950.", "A website that shows who you are and gets found in Google and AI search. One-pager from €1,950, website from €2,950.")}
      cta={{ title: t("Klaar voor een site die werkt?", "Ready for a site that works?") }}>
      <section className="relative overflow-hidden bg-ev-purple pb-16 pt-10 md:pb-20 md:pt-16">
        <Star className="absolute right-6 top-6 h-24 w-24 text-ev-yellow md:h-36 md:w-36" spin />
        <div className="container relative mx-auto px-4 md:px-8">
          <Eyebrow>Web Venture · {t("Website laten maken of verbeteren", "Get a website built or improved")}</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-6xl font-semibold leading-[0.95] text-ev-white ev-tight md:text-8xl">{t("Jij, precies in beeld.", "You, right in the picture.")}</h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl">{t("Een website die laat zien wie je bent en wat je verkoopt. En die gevonden wordt, in Google én in AI-zoekmachines zoals ChatGPT.", "A website that shows who you are and what you sell. And that gets found, in Google and in AI search like ChatGPT.")}</p>
        </div>
      </section>

      <Section tone="white" id="route">
        <h2 className="font-display text-2xl font-semibold">{t("Waar sta je nu?", "Where are you now?")}</h2>
        <div role="tablist" aria-label={t("Kies je route", "Pick your route")} className="mt-4 inline-flex flex-wrap gap-2 rounded-full border-[3px] border-ev-ink bg-ev-paper p-1">
          {([["none", t("Ik heb nog niets", "I have nothing yet")], ["design", t("Ik heb al een ontwerp", "I already have a design")]] as const).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={route === k} type="button" onClick={() => setRoute(k)} className={cn("min-h-[44px] rounded-full px-5 font-display font-semibold", route === k ? "bg-ev-purple" : "")}>{l}</button>
          ))}
        </div>
        {route === "none" ? (
          <div className="mt-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div>
              <H2 className="md:text-5xl">{t("Eerst snap ik wie je bent.", "First I get who you are.")}</H2>
              <p className="mt-4 text-lg">{t("Wat wil je uitstralen, en waar draait het bij jou om? Daar begint je site. Kies wat het best bij je past.", "What do you want to project, and what's it all about for you? That's where your site starts. Pick what fits best.")}</p>
              <div role="radiogroup" className="mt-6 flex flex-col gap-3">
                {(Object.keys(kinds) as Kind[]).map((k) => <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={chip(kind === k)}>{kinds[k].label}</button>)}
              </div>
              <p className="mt-6 text-lg" aria-live="polite">{kinds[kind].text}</p>
              <p className="mt-2 font-semibold text-ev-grape">{kinds[kind].example}</p>
            </div>
            <div className="md:rotate-1"><Browser url={kinds[kind].url}>{kinds[kind].view}</Browser></div>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <H2 className="md:text-5xl">{t("Ik bouw het precies na.", "I build it exactly as drawn.")}</H2>
              <p className="mt-4 text-lg">{t("Heb je al een ontwerp, van jezelf of van een ontwerper? Dan bouw ik het pixel voor pixel, met SEO en vindbaarheid erbij. Bekijk de homepage en dienstenpagina van ANIQ Design met het schuifje.", "Already have a design, your own or from a designer? I build it pixel for pixel, with SEO and findability included. Use the slider to explore the homepage and services page of ANIQ Design.")}</p>
              <p className="mt-2 font-semibold text-ev-grape">{t("ANIQ Design · In aanbouw. Dit zijn twee pagina's van de website, geen ontwerpvergelijking.", "ANIQ Design · In progress. These are two website pages, not a design comparison.")}</p>
            </div>
            <Compare label={t("Schuif tussen homepage en dienstenpagina van ANIQ Design", "Slide between the ANIQ Design homepage and services page")}
              before={<img src={aniq.screens![0].src} alt={aniq.screens![0].alt[lang]} className="h-full w-full object-cover object-top" />}
              after={<img src={aniq.screens![1].src} alt={aniq.screens![1].alt[lang]} className="h-full w-full object-cover object-top" />} />
          </div>
        )}
      </Section>

      <Section tone="lilac">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <H2>{t("Voor en na.", "Before and after.")}</H2>
            <p className="mt-4 text-lg">{t("Soms is iets nieuws bouwen nodig. Soms is slim verbeteren genoeg. Schuif en zie het verschil.", "Sometimes you need something new. Sometimes smart improvements are enough. Slide and see the difference.")}</p>
          </div>
          <Compare label={t("Schuif tussen oude en nieuwe site", "Slide between old and new site")}
            before={<div className="flex h-full flex-col gap-2 bg-ev-paper p-6 text-ev-ink/70"><p className="font-serif text-2xl">{t("Welkom op onze website", "Welcome to our website")}</p><p className="text-sm">{t("[Voor: oude site] Lange lappen tekst, kleine knoppen, niet te vinden op mobiel.", "[Before: old site] Walls of text, tiny buttons, lost on mobile.")}</p></div>}
            after={<Mock tone="bg-ev-yellow" title={t("Hoi, ik help je verder.", "Hi, I'll help you along.")} sub={t("[Na: nieuwe site]", "[After: new site]")} label={t("Boek direct", "Book now")} />} />
        </div>
      </Section>

      <Section tone="white" id="check">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <H2>{t("Hoe vindbaar is jouw site?", "How findable is your site?")}</H2>
            <p className="mt-4 text-lg">{t(`Plak je adres en zie hoe ik ernaar kijk. Wil je het precies weten? Een eerlijke review met concrete verbeterpunten kost ${formatOffer(review, lang).replace(" vast", "")}.`, `Paste your address and see how I'd look at it. Want the full picture? An honest review with concrete improvements costs ${formatOffer(review, lang).replace(" fixed", "")}.`)}</p>
          </div>
          <Card tone="yellow">
            <form onSubmit={onCheck} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="site-url" className="sr-only">{t("Jouw website", "Your website")}</label>
              <input id="site-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t("jouwwebsite.nl", "yourwebsite.com")} maxLength={120}
                className="min-h-[48px] flex-1 rounded-full border-[3px] border-ev-ink bg-ev-white px-5 focus:outline-none focus:ring-4 focus:ring-ev-purple/50" />
              <Btn type="submit" variant="purple">Check</Btn>
            </form>
            {checked && (
              <div className="mt-5 rounded-[1rem] border-[3px] border-ev-ink bg-ev-white p-5" aria-live="polite">
                <p className="text-xs font-semibold uppercase tracking-widest text-ev-grape">{t("Voorbeeld", "Example")}</p>
                <p className="mt-2 font-display text-lg font-semibold">{checked}</p>
                <p className="mt-2">{t("Dit is nog geen echte meting. In de review kijk ik naar snelheid, vindbaarheid in Google en AI, en of bezoekers snappen wat je doet.", "This isn't a real measurement yet. In the review I look at speed, findability in Google and AI, and whether visitors get what you do.")}</p>
                <Btn to="/kennismaken" variant="yellow" className="mt-4">{t(`Vraag de review aan (${formatOffer(review, lang).replace(" vast", "")})`, `Request the review (${formatOffer(review, lang).replace(" fixed", "")})`)}</Btn>
              </div>
            )}
          </Card>
        </div>
      </Section>

      <Section tone="paper">
        <H2>{t("Wat je krijgt.", "What you get.")}</H2>
        <div className="mt-10 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          {[["Onepager", "One-pager", "white", [t("Eén pagina, mobiel en snel", "One page, mobile and fast"), t("SEO-basis", "SEO basics"), t("Contactformulier", "Contact form")]],
            ["Website", "Website", "yellow", [t("Tot zes pagina's, ontworpen op basis van je merk", "Up to six pages, designed from your brand"), t("Zelf teksten en foto's aanpassen", "Edit your own text and photos"), t("SEO en vindbaarheid in AI-zoekmachines", "SEO and findability in AI search"), t("Gekoppeld aan Search Console en Analytics", "Connected to Search Console and Analytics"), t("Een kleine webshop kan ook, eventueel met Shopify", "A small web shop works too, Shopify if you like")]]].map(([nl, en, tone, items]) => (
            <Card key={nl as string} tone={tone as "white"}>
              <h3 className="font-display text-3xl font-semibold ev-tight">{t(nl as string, en as string)}</h3>
              <ul className="mt-5 space-y-3">{(items as string[]).map((i) => <li key={i} className="flex gap-3 text-lg"><Star className="mt-1 h-5 w-5 shrink-0 text-ev-grape" />{i}</li>)}</ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <H2>{t("Gebouwd.", "Built.")}</H2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["school-of-dutch-language", "studio-ingrid-de-reuver", "dennis-gerrits", "aniq-design"].map((s, i) => <Polaroid key={s} item={getCase(s)} rotate={[-2, 1.5, -1, 2][i]} />)}
        </div>
      </Section>
      <PriceTable venture="web" />
    </PageShell>
  );
};
export default WebPage;

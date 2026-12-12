import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageShell, H2, Eyebrow, Section, Card, Star, useLang, PriceTable } from "@/components/site/Site";
import { caseMedia } from "@/components/work/caseMedia";

type Mood = "warm" | "strak" | "speels";
const moods: Record<Mood, { colors: string[]; font: string; radius: string; tone: { nl: string; en: string } }> = {
  warm: { colors: ["#E8885C", "#FFF1E0", "#7A3B2E"], font: "Georgia, serif", radius: "1.5rem", tone: { nl: "Fijn dat je er bent. Vertel, waar kan ik je mee helpen?", en: "Lovely to have you here. Tell me, how can I help?" } },
  strak: { colors: ["#1F3A5F", "#F2F4F7", "#121212"], font: "'Poppins', sans-serif", radius: "0.25rem", tone: { nl: "Welkom. Waarmee kunnen we je helpen?", en: "Welcome. How can we help you?" } },
  speels: { colors: ["#BF5AF2", "#EDF0A3", "#2BB673"], font: "'Poppins', sans-serif", radius: "999px", tone: { nl: "Hoi! Leuk dat je langskomt. Waar gaan we mee aan de slag?", en: "Hi! Great you dropped by. What are we getting into?" } },
};

const BrandPage = () => {
  const { t, lang } = useLang();
  const [name, setName] = useState("");
  const [mood, setMood] = useState<Mood>("warm");
  const [toneView, setToneView] = useState<Mood>("warm");
  const [book, setBook] = useState<"dennis" | "ingrid">("dennis");
  const [page, setPage] = useState(0);
  const brand = name.trim() || t("Jouw bedrijf", "Your business");
  const m = moods[mood];
  const moodLabel: Record<Mood, string> = { warm: "Warm", strak: t("Strak", "Clean"), speels: t("Speels", "Playful") };
  const toneLabel: Record<Mood, string> = { warm: "Warm", strak: t("Zakelijk", "Business"), speels: t("Speels", "Playful") };
  const dennisBook = caseMedia["dennis-gerrits"].brandbook ?? [];
  const ingridBook = caseMedia["studio-ingrid-de-reuver"].screens;
  const pages = book === "dennis" ? dennisBook : ingridBook;
  const chip = (active: boolean) => cn("min-h-[44px] rounded-full border-[3px] border-ev-ink px-5 font-display font-semibold", active ? "bg-ev-ink text-ev-white" : "bg-ev-white");

  const Chapter = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
    <div className="grid gap-6 border-t-[3px] border-ev-ink py-10 md:grid-cols-[0.6fr_1.4fr]">
      <div><Eyebrow className="text-ev-grape">{t("Hoofdstuk", "Chapter")} {n}</Eyebrow><h3 className="mt-2 font-display text-4xl font-semibold ev-tight md:text-5xl">{title}</h3></div>
      <div>{children}</div>
    </div>
  );

  return (
    <PageShell tone="purple" path="/brand" current="brand"
      title={t("Logo en huisstijl laten maken | Brand Venture | Es Venture", "Get a logo and brand identity | Brand Venture | Es Venture")}
      description={t("Logo en huisstijl laten maken in Amsterdam. Een merk dat klopt, vastgelegd in een helder brandbook. Vanaf €1.250.", "Get a logo and brand identity made in Amsterdam. A brand that fits, captured in a clear brandbook. From €1,250.")}
      cta={{ title: t("Klaar voor een merk dat klopt?", "Ready for a brand that fits?") }}>
      <section className="relative overflow-hidden bg-ev-purple pb-16 pt-10 md:pb-24 md:pt-16">
        <Star className="absolute -left-12 bottom-0 h-40 w-40 text-ev-yellow" spin />
        <div className="container relative mx-auto grid gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <Eyebrow>Brand Venture · {t("Logo en huisstijl laten maken", "Logo and brand identity")}</Eyebrow>
            <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] text-ev-white ev-tight md:text-8xl">{t("Een merk dat klopt. Overal.", "A brand that fits. Everywhere.")}</h1>
            <p className="mt-6 max-w-lg text-lg">{t("Ik leg je merk vast in één helder brandbook. Zodat je website, socials en offertes er altijd uitzien alsof ze bij elkaar horen.", "I capture your brand in one clear brandbook. So your website, socials and quotes always look like they belong together.")}</p>
            <div className="mt-8 rounded-[1.25rem] ev-border bg-ev-white p-5 ev-shadow-sm">
              <label htmlFor="brand-name" className="font-display font-semibold">{t("Probeer het: hoe heet je bedrijf?", "Try it: what's your business called?")}</label>
              <input id="brand-name" value={name} maxLength={28} onChange={(e) => setName(e.target.value)} placeholder={t("Jouw bedrijf", "Your business")}
                className="mt-3 min-h-[48px] w-full rounded-full border-[3px] border-ev-ink px-5 text-lg focus:outline-none focus:ring-4 focus:ring-ev-purple/50" />
              <div role="radiogroup" aria-label={t("Kies een sfeer", "Pick a mood")} className="mt-4 flex flex-wrap gap-2">
                {(Object.keys(moods) as Mood[]).map((k) => <button key={k} type="button" role="radio" aria-checked={mood === k} onClick={() => setMood(k)} className={chip(mood === k)}>{moodLabel[k]}</button>)}
              </div>
            </div>
          </div>
          <div className="rotate-2 self-center rounded-[1.25rem] ev-border ev-shadow p-8" style={{ background: m.colors[1] }} aria-live="polite">
            <Eyebrow className="text-ev-ink">{t("Jouw merk · voorproefje", "Your brand · preview")}</Eyebrow>
            <p className="mt-6 break-words text-5xl font-semibold" style={{ fontFamily: m.font, color: m.colors[2] }}>{brand}</p>
            <div className="mt-8 flex gap-3">
              {m.colors.map((c) => <span key={c} className="h-14 w-14 border-[3px] border-ev-ink" style={{ background: c, borderRadius: m.radius }} />)}
            </div>
            <p className="mt-6 text-sm text-ev-ink">{t("Dit is een speels voorproefje. Je echte merk ontwerp ik samen met jou.", "This is a playful preview. Your real brand I design together with you.")}</p>
          </div>
        </div>
      </section>

      <Section tone="white">
        <Chapter n="01" title={t("Kern.", "Core.")}>
          <p className="font-display text-2xl font-semibold">{t("Wie ben je, wie is je klant, en waar wil je heen?", "Who are you, who's your customer, and where are you heading?")}</p>
          <p className="mt-3 text-lg">{t("Een goed merk begint niet bij een logo, maar bij een gesprek. Daaruit volgen je kleuren, je letters en hoe je klinkt.", "A good brand doesn't start with a logo but with a conversation. Your colours, type and voice follow from that.")}</p>
        </Chapter>
        <Chapter n="02" title="Logo.">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[{ bg: m.colors[1], fg: m.colors[2] }, { bg: "#121212", fg: "#FFFFFF" }, { bg: "#FFFFFF", fg: "#121212" }].map((v, i) => (
              <div key={i} className="flex aspect-square items-center justify-center rounded-[1rem] border-[3px] border-ev-ink p-3 text-center" style={{ background: v.bg }}>
                <span className="break-words text-xl font-semibold leading-tight" style={{ fontFamily: m.font, color: v.fg }}>{brand}</span>
              </div>
            ))}
            <div className="flex aspect-square items-center justify-center rounded-[1rem] border-[3px] border-ev-ink" style={{ background: m.colors[0] }}>
              <span className="flex h-20 w-20 items-center justify-center text-5xl font-semibold text-ev-white" style={{ fontFamily: m.font, borderRadius: m.radius, background: m.colors[2] }}>{brand.charAt(0).toUpperCase()}</span>
            </div>
          </div>
          <p className="mt-4 text-lg">{t("In kleur, zwart, wit en als icoon. Voor je website, je visitekaartje en je profielfoto.", "In colour, black, white and as an icon. For your website, business card and profile picture.")}</p>
        </Chapter>
        <Chapter n="03" title={t("Kleur en letters.", "Colour and type.")}>
          <div className="flex flex-wrap items-end gap-4">
            {m.colors.map((c) => (
              <div key={c} className="w-28"><div className="h-24 rounded-[1rem] border-[3px] border-ev-ink" style={{ background: c }} /><p className="mt-2 font-mono text-sm font-semibold">{c}</p></div>
            ))}
            <p className="ml-2 text-7xl font-semibold" style={{ fontFamily: m.font, color: m.colors[2] }}>Aa</p>
          </div>
          <p className="mt-4 text-lg">{t("Eén letter voor koppen, één voor tekst. Leesbaar op een telefoon en mooi op een poster.", "One typeface for headings, one for text. Readable on a phone and lovely on a poster.")}</p>
        </Chapter>
        <Chapter n="04" title={t("Toon.", "Voice.")}>
          <p className="text-lg">{t("Dezelfde welkomstzin, drie keer anders. Klik maar.", "The same welcome line, three ways. Go on, click.")}</p>
          <div role="radiogroup" aria-label={t("Kies een toon", "Pick a voice")} className="mt-4 flex flex-wrap gap-2">
            {(Object.keys(moods) as Mood[]).map((k) => <button key={k} type="button" role="radio" aria-checked={toneView === k} onClick={() => setToneView(k)} className={chip(toneView === k)}>{toneLabel[k]}</button>)}
          </div>
          <Card tone="yellow" className="mt-5"><p className="font-display text-2xl font-semibold" aria-live="polite">{moods[toneView].tone[lang]}</p></Card>
        </Chapter>
        <Chapter n="05" title={t("Blader door een echt brandbook.", "Flip through a real brandbook.")}>
          <div role="tablist" className="flex flex-wrap gap-2">
            <button role="tab" aria-selected={book === "dennis"} type="button" className={chip(book === "dennis")} onClick={() => { setBook("dennis"); setPage(0); }}>Dennis Gerrits</button>
            <button role="tab" aria-selected={book === "ingrid"} type="button" className={chip(book === "ingrid")} onClick={() => { setBook("ingrid"); setPage(0); }}>Studio Ingrid de Reuver</button>
          </div>
          <div className="mt-5 overflow-hidden rounded-[1.25rem] ev-border ev-shadow bg-ev-paper">
            {pages[page] && <img src={pages[page].src} alt={`${book === "dennis" ? "Brandbook Dennis Gerrits" : "Studio Ingrid de Reuver"}, ${t("pagina", "page")} ${page + 1}`} className="aspect-[16/10] w-full object-contain" />}
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="font-semibold">{book === "dennis" ? "Dennis Gerrits · Private Guide, Storyteller and Host" : t("Studio Ingrid de Reuver · Fotograaf", "Studio Ingrid de Reuver · Photographer")}</p>
            <div className="flex gap-2">
              <button type="button" aria-label={t("Vorige pagina", "Previous page")} disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="h-12 w-12 rounded-full border-[3px] border-ev-ink bg-ev-white font-display text-xl disabled:opacity-40">←</button>
              <button type="button" aria-label={t("Volgende pagina", "Next page")} disabled={page >= pages.length - 1} onClick={() => setPage((p) => p + 1)} className="h-12 w-12 rounded-full border-[3px] border-ev-ink bg-ev-yellow font-display text-xl disabled:opacity-40">→</button>
            </div>
          </div>
          <p className="mt-3">{t("Elk brandbook staat online op een eigen link. Altijd up-to-date, makkelijk te delen met je drukker of webbouwer.", "Every brandbook lives online at its own link. Always current, easy to share with your printer or web builder.")}</p>
        </Chapter>
      </Section>

      <Section tone="lilac">
        <H2>{t("Twee niveaus.", "Two levels.")}</H2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            ["Brand Basis", "Brand Basic", "white", [t("Logo in alle varianten", "Logo in every variant"), t("Kleuren met codes voor web en print", "Colours with codes for web and print"), t("Typografie", "Typography"), t("Korte online stijlgids", "Short online style guide")]],
            ["Brand Compleet", "Brand Complete", "yellow", [t("Alles van Basis", "Everything in Basic"), t("Tone of voice, met voorbeelden", "Tone of voice, with examples"), t("Beeldstijl en do's en don'ts", "Image style and do's and don'ts"), t("Visitekaartje, mailhandtekening en social templates", "Business card, email signature and social templates"), t("Online brandbook met downloads", "Online brandbook with downloads")]],
          ].map(([nl, en, tone, items]) => (
            <Card key={nl as string} tone={tone as "white"} className={tone === "yellow" ? "md:rotate-1" : ""}>
              <h3 className="font-display text-3xl font-semibold ev-tight">{t(nl as string, en as string)}</h3>
              <ul className="mt-5 space-y-3">{(items as string[]).map((i) => <li key={i} className="flex gap-3 text-lg"><Star className="mt-1 h-5 w-5 shrink-0 text-ev-grape" />{i}</li>)}</ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <H2>{t("Zo werk ik.", "How I work.")}</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {[[t("Kennismaking.", "Intro."), t("Wie ben je, wie is je klant, waar wil je heen.", "Who you are, who your customer is, where you're heading.")],
            [t("Richting.", "Direction."), t("Ik laat je twee of drie stijlrichtingen zien. Jij kiest.", "I show you two or three style directions. You choose.")],
            [t("Uitwerking.", "Build-out."), t("Ik werk het complete merk uit.", "I work out the complete brand.")],
            [t("Oplevering.", "Delivery."), t("Je krijgt je brandbook en alle bestanden.", "You get your brandbook and all the files.")]].map(([a, b], i) => (
            <li key={a} className="rounded-[1.25rem] ev-border p-6"><p className="font-display text-4xl font-semibold text-ev-grape">0{i + 1}</p><p className="mt-3"><strong className="font-display">{a}</strong> {b}</p></li>
          ))}
        </ol>
      </Section>
      <PriceTable venture="brand" />
    </PageShell>
  );
};
export default BrandPage;

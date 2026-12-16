import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell, Btn, H2, Eyebrow, Section, Star, useLang, offerLine, toneBg } from "@/components/site/Site";
import { ClientLogos, clientRowTitle } from "@/components/site/ClientRow";
import { ventureSummaries, getOffer, formatOffer, PRICE_NOTE } from "@/content/ventures";
import { situations } from "@/content/situations";
import { getCase } from "@/content/cases";
import estherPhoto from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";

const proof = ["dennis-gerrits", "school-of-dutch-language", "hap"].map(getCase);
const ventureSpan = ["md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-3"];

const Index = () => {
  const { t, lang } = useLang();
  const [picked, setPicked] = useState<string | null>(null);
  const situation = situations.find((s) => s.id === picked);
  const review = getOffer("web-review");
  const book = t("Plan een belletje", "Book a call");
  const steps = [
    [t("Ik zoek de beste oplossing", "I find the best solution"), t("Jij legt je vraag neer, ik zoek uit welke aanpak het beste past. Bij je bedrijf, je doel en je budget.", "You bring your question, I work out which approach fits best. For your business, your goal and your budget.")],
    [t("Ik houd de regie", "I stay in charge"), t("Ik bouw het meeste zelf. Is er iemand beter in, dan haal ik die erbij. De regie blijft bij mij, jij hebt één aanspreekpunt.", "I build most of it myself. If someone is better at it, I bring them in. I stay in charge, you have one person to talk to.")],
    [t("Jij kunt daarna verder", "You can take it from there"), t("Ik zet het op en neem je mee, zodat je het daarna zelf kunt. Wil je verder? Dan ben ik er voor de volgende stap.", "I set it up and show you how it works, so you can run it yourself. Want more? I'm there for the next step.")],
  ];
  return (
    <PageShell tone="purple" path="/" className="ev-home"
      title={t("Es Venture: digitaal aanspreekpunt voor kleine ondernemers en MKB", "Es Venture: your digital partner for small businesses and SMEs")}
      description={t("Leg je digitale vraag bij mij neer. Eén persoon die meedenkt en bouwt, van merk en website tot app en AI. Voor kleine ondernemers en MKB, voor een eerlijke prijs.", "Bring me your digital question. One person who thinks along and builds, from brand and website to app and AI. For small businesses and SMEs, at a fair price.")}
      cta={{ title: t("Leg je vraag bij mij neer.", "Bring me your question."), note: t("Een kennismaking is gratis. Je spreekt mij direct.", "The intro call is free. You talk to me directly."), button: book }}>
      <section className="relative z-10 mb-8 bg-ev-purple pt-6 md:mb-12 md:pt-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow className="text-ev-lilac">{t("Voor kleine ondernemers en MKB", "For small businesses and SMEs")}</Eyebrow>
            <h1 className="mt-4 font-display text-ev-lilac text-[clamp(1.8rem,8.5vw,4rem)] font-semibold leading-[1.04] ev-tight md:text-[clamp(3.5rem,6vw,5rem)]">
              {t("Je digitale", "Your digital")}<br /><span className="whitespace-nowrap text-ev-yellow">{t("aanspreekpunt.", "go-to.")}</span>
            </h1>
          </div>
          <div className="mx-auto mt-6 grid grid-cols-1 items-center gap-6 text-center lg:mt-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:items-end lg:gap-x-12 lg:text-left">
            <div className="mx-auto w-full max-w-xl lg:col-start-2 lg:row-start-1 lg:max-w-none lg:pb-10">
              <div className="text-lg text-ev-lilac">
                <p className="font-display text-xl font-semibold leading-snug md:text-2xl">{t("Leg je vraag bij mij neer.", "Bring me your question.")}</p>
                <p className="mt-2 leading-relaxed">{t("Jij weet wat je wilt bereiken, ik zoek uit hoe. Samen kiezen we de beste aanpak voor jouw bedrijf en budget.", "You know what you want to achieve, I work out how. Together we pick the best approach for your business and budget.")}</p>
              </div>

              <div className="mt-7">
                <h2 id="situatie" className="font-display text-lg font-semibold text-ev-yellow">{t("Waar sta je nu?", "Where are you now?")}</h2>
                <div role="group" aria-labelledby="situatie" className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {situations.map((s) => (
                    <button key={s.id} type="button" aria-pressed={picked === s.id} onClick={() => setPicked(s.id)}
                      className={cn("min-h-[44px] rounded-full border px-4 py-2 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ev-yellow/60 motion-reduce:transition-none",
                        picked === s.id ? "border-ev-lilac bg-ev-lilac text-ev-grape" : "border-ev-lilac/50 text-ev-lilac hover:border-ev-lilac hover:bg-ev-lilac/15")}>
                      {s.label[lang]}
                    </button>
                  ))}
                </div>
                <div aria-live="polite" className="mt-4 text-left">
                  {situation ? (
                    <div data-testid="approach" className="rounded-[1.25rem] bg-ev-white p-5 text-ev-ink md:p-6 lg:min-h-[16.5rem]">
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ev-grape">{t("Zo zou ik het aanpakken", "How I'd approach it")}</p>
                      <p className="mt-3 text-lg leading-relaxed">{situation.approach[lang]}</p>
                      {situation.offers.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {situation.offers.map((id) => (
                            <li key={id} className="rounded-full bg-ev-lilac px-3 py-1.5 text-sm font-semibold">{getOffer(id).label[lang]} · {offerLine(id, lang)}</li>
                          ))}
                        </ul>
                      )}
                      <Link to={situation.to} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-display font-semibold text-ev-grape underline underline-offset-4">{situation.linkLabel[lang]} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                    </div>
                  ) : (
                    <p className="flex items-center justify-center rounded-[1.25rem] border border-dashed border-ev-lilac/60 p-5 text-center text-ev-lilac lg:min-h-[16.5rem]">
                      {t("Klik op wat bij je past. Dan zie je hoe ik het zou aanpakken.", "Pick what fits you. You'll see how I'd approach it.")}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
                <Btn to="/kennismaken" variant="yellow" className="ev-book">{book}</Btn>
                <Link to="/werk" className="inline-flex min-h-[48px] items-center gap-2 font-display font-semibold text-ev-lilac underline underline-offset-4">{t("Bekijk mijn werk", "See my work")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md translate-y-8 md:translate-y-12 lg:col-start-1 lg:row-start-1 lg:max-w-[31rem]">
              <Star className="absolute -right-2 -top-5 z-10 h-16 w-16 text-ev-yellow md:h-20 md:w-20" />
              <div className="overflow-hidden rounded-[1.25rem] bg-ev-lilac">
                <img src={estherPhoto} alt={t("Esther Woerdman van Es Venture", "Esther Woerdman of Es Venture")} className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="white" id="zo-werk-ik">
        <H2>{t("Zo werk ik.", "How I work.")}</H2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-ev-purple pt-5">
              <p className="font-display text-4xl font-semibold text-ev-purple">0{i + 1}</p>
              <p className="mt-3 font-display text-xl font-semibold">{title}</p>
              <p className="mt-2 text-lg">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 inline-flex items-center gap-3 rounded-full bg-ev-yellow px-5 py-3 font-display font-semibold">
          <Star className="h-7 w-7 shrink-0 text-ev-purple" />
          {t("Altijd met een vaste prijs vooraf. Geen verrassingen.", "Always a fixed price upfront. No surprises.")}
        </p>
      </Section>

      <Section tone="paper" id="wie">
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.25rem] bg-ev-yellow">
            <img src={estherStudio} alt={t("Esther aan het werk in haar studio", "Esther at work in her studio")} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div>
            <H2>{t("Wie is dat dan?", "So who is that?")}</H2>
            <p className="mt-6 max-w-2xl text-lg">{t("Ik ben Esther. Jarenlang werkte ik tussen business en techniek in, bij grotere organisaties. Ik vertaalde wat een bedrijf wilde naar wat er gebouwd moest worden, en zorgde dat het er kwam.", "I'm Esther. For years I worked between business and tech at larger organisations. I translated what a company wanted into what needed to be built, and made sure it got there.")}</p>
            <p className="mt-4 max-w-2xl text-lg">{t("Die ervaring zet ik nu in voor ondernemers. Voor wie geen eigen digitale afdeling heeft, maar wel wil dat het goed geregeld is.", "Now I bring that experience to business owners. For those without a digital department who still want it done properly.")}</p>
            <p className="mt-8 font-display text-sm font-semibold">{clientRowTitle(t)}</p>
            <ClientLogos className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-5" />
            <Link to="/over-mij" className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline underline-offset-4">{t("Meer over mij", "More about me")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </div>
        </div>
      </Section>

      <Section tone="white" id="ventures">
        <H2>{t("Weet je al wat je zoekt?", "Already know what you need?")}</H2>
        <p className="mt-4 max-w-2xl text-lg">{t("Dan ga je hier direct naar de juiste plek. Met de prijs erbij.", "Then head straight to the right place. Prices included.")}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-5">
          {ventureSummaries.map((v, i) => (
            <Link key={v.slug} to={v.path} className={cn("group flex min-h-[240px] flex-col justify-between gap-7 rounded-[1.25rem] border border-ev-ink/15 p-7 transition-transform duration-150 hover:-translate-y-1 hover:border-ev-ink/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0", toneBg[v.tone], ventureSpan[i])}>
              <p className="font-display text-5xl font-semibold ev-tight md:text-7xl">{v.name}.</p>
              <div>
                <p className="font-display text-lg font-semibold">{v.line[lang]}</p>
                <p className="mt-2 flex items-center justify-between gap-3 text-sm">
                  <span>{v.slug === "ai" ? `${getOffer(v.headlineOffer).label[lang]} ${offerLine(v.headlineOffer, lang).replace(lang === "nl" ? " vast" : " fixed", "")}` : offerLine(v.headlineOffer, lang)}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                </p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-lg">
          {t(`Heb je al een website? Een eerlijke review met concrete verbeterpunten kost ${formatOffer(review, lang).replace(" vast", "")}.`, `Already have a website? An honest review with concrete improvements costs ${formatOffer(review, lang).replace(" fixed", "")}.`)}{" "}
          <Link to="/web#check" className="font-semibold text-ev-grape underline underline-offset-4">{t("Meer over de review", "More about the review")}</Link>
        </p>
        <p className="mt-2 text-sm">{PRICE_NOTE[lang]}</p>
      </Section>

      <Section tone="lilac" id="werk">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <H2 className="max-w-3xl">{t("Het wordt ook echt gebouwd.", "It actually gets built.")}</H2>
          <Link to="/werk" className="inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline underline-offset-4">{t("Bekijk al mijn werk", "See all my work")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {proof.map((c) => (
            <Link key={c.slug} to="/werk" data-testid="proof-card" className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-ev-white transition-transform duration-150 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <div className="aspect-[4/3] overflow-hidden bg-ev-paper">
                {c.image && <img src={c.image} alt={c.imageAlt?.[lang] ?? c.name} loading="lazy" className={cn("h-full w-full", c.slug === "hap" ? "object-contain p-4" : "object-cover object-top")} />}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-ev-grape">{c.tags.join(" · ")}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold ev-tight">{c.name}</h3>
                <p className="mt-2">{c.did[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </PageShell>
  );
};

export default Index;

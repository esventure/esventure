import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell, Btn, H2, Eyebrow, Section, Star, useLang, offerLine, toneBg } from "@/components/site/Site";
import { Polaroid } from "@/components/site/Polaroid";
import { ClientRow } from "@/components/site/ClientRow";
import { ventureSummaries, getOffer, formatOffer } from "@/content/ventures";
import { getCase } from "@/content/cases";
import estherPhoto from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";

const Index = () => {
  const { t, lang } = useLang();
  const review = getOffer("web-review");
  const steps = [
    [t("Kennismaken", "Intro"), t("Je hoeft nog niet te weten wat je nodig hebt.", "You don't need to know what you need yet.")],
    [t("Vaste prijs", "Fixed price"), t("Een helder voorstel, zonder verrassingen.", "A clear proposal, no surprises.")],
    [t("Bouwen", "Build"), t("Klein en snel. Je ziet steeds waar we staan.", "Small and fast. You always see where we are.")],
    [t("Live, en daarna", "Live, and after"), t("Ik blijf je vaste aanspreekpunt.", "I stay your go-to person.")],
  ];
  return (
    <PageShell tone="yellow" path="/"
      title={t("Es Venture: je digitale aanspreekpunt voor ondernemers", "Es Venture: your digital go-to for entrepreneurs")}
      description={t("Logo en huisstijl, website laten maken, app laten bouwen of AI inzetten in je bedrijf. Eén aanspreekpunt in Amsterdam, van A tot Z.", "Logo and identity, a website, an app or AI in your business. One person in Amsterdam who handles it from A to Z.")}
      cta={{ title: t("Wat mag ik van je bord nemen?", "What can I take off your plate?") }}>
      <section className="relative overflow-hidden bg-ev-yellow pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-[1.25fr_0.75fr] md:px-8">
          <div>
            <Eyebrow>{t("Digitale studio voor ondernemers", "Digital studio for entrepreneurs")}</Eyebrow>
            <h1 className="mt-4 font-display text-[2.75rem] font-semibold leading-[0.95] ev-tight sm:text-7xl lg:text-[6.5rem]">
              {t("Je digitale", "Your digital")}<br /><span className="text-ev-grape">{t("aanspreek\u00ADpunt.", "go-to.")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">
              {t("Zoek je een logo en huisstijl, wil je een website laten maken, een app laten bouwen of AI slim inzetten in je bedrijf? Ik denk met je mee en regel het van A tot Z.",
                "Need a logo and identity, a new website, an app, or a smart way to use AI in your business? I think along and handle it from A to Z.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn to="/kennismaken" variant="purple">{t("Plan een gratis kennismaking", "Book a free intro")}</Btn>
              <Btn to="/brand" variant="white">{t("Bekijk de Ventures", "See the Ventures")}</Btn>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Star className="absolute -right-6 -top-10 z-10 h-24 w-24 text-ev-purple md:h-32 md:w-32" spin />
            <div className="rotate-3 overflow-hidden rounded-[1.25rem] ev-border ev-shadow bg-ev-lilac">
              <img src={estherPhoto} alt={t("Esther Woerdman van Es Venture", "Esther Woerdman of Es Venture")} className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <div className="-mt-6 -rotate-2 overflow-hidden border-y-[3px] border-ev-ink bg-ev-purple py-3" aria-label="Brand, Web, App, AI">
        <div className="ev-marquee flex w-max whitespace-nowrap font-display text-3xl font-semibold text-ev-white md:text-4xl" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => <span key={i} className="px-3">Brand · Web · App · AI ·</span>)}
        </div>
      </div>

      <ClientRow />

      <Section tone="white" id="ventures">
        <H2>{t("Waar kan ik je mee helpen?", "What can I help you with?")}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ventureSummaries.map((v, i) => (
            <Link key={v.slug} to={v.path} className={cn("group flex min-h-[260px] flex-col justify-between rounded-[1.25rem] ev-border ev-shadow p-7 transition-transform hover:-translate-y-1 motion-reduce:transition-none md:min-h-[320px]", toneBg[v.tone], i % 3 === 0 && "md:-rotate-[0.6deg]")}>
              <p className="font-display text-6xl font-semibold ev-tight md:text-8xl">{v.name}.</p>
              <div>
                <p className="font-display text-xl font-semibold">{v.line[lang]}</p>
                <p className="mt-2 font-semibold">
                  {v.slug === "ai" ? `${getOffer(v.headlineOffer).label[lang]} ${offerLine(v.headlineOffer, lang).replace(lang === "nl" ? " vast" : " fixed", "")}` : offerLine(v.headlineOffer, lang)}
                  <ArrowRight className="ml-1 inline h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-lg">
          {t(`Heb je al een website? Een eerlijke review met concrete verbeterpunten kost ${formatOffer(review, lang).replace(" vast", "")}.`, `Already have a website? An honest review with concrete improvements costs ${formatOffer(review, lang).replace(" fixed", "")}.`)}{" "}
          <Link to="/web#check" className="font-semibold text-ev-grape underline underline-offset-4">{t("Meer over de review", "More about the review")}</Link>
        </p>
      </Section>

      <Section tone="lilac">
        <H2 className="max-w-3xl">{t("Geen groot traject. Wel goed geregeld.", "No big project. Just well arranged.")}</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-[1.25rem] ev-border bg-ev-white p-6 ev-shadow-sm">
              <p className="font-display text-4xl font-semibold text-ev-grape">0{i + 1}</p>
              <p className="mt-3 font-display text-xl font-semibold">{title}</p>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <H2>{t("Niet alleen een goed verhaal.", "Not just a good story.")}</H2>
            <Link to="/werk" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline decoration-[3px] underline-offset-4">
              {t("Bekijk al het werk", "See all work")} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            <Polaroid item={getCase("dennis-gerrits")} rotate={-3} className="col-span-2 md:col-span-1" />
            <Polaroid item={getCase("aniq-design")} rotate={2} />
            <Polaroid item={getCase("hap")} rotate={-1.5} tall />
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-xs -rotate-2 overflow-hidden rounded-[1.25rem] ev-border ev-shadow">
            <img src={estherStudio} alt={t("Esther aan het werk in haar studio", "Esther at work in her studio")} loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <div>
            <H2>{t("Korte lijnen. Groot betrokken.", "Short lines. Fully involved.")}</H2>
            <p className="mt-6 max-w-2xl text-lg">{t("Je werkt direct met mij. Geen accountmanager ertussen. Goed digitaal werk is niet alleen voor grote bedrijven met grote budgetten. Daarom zoek ik altijd de route met de beste prijs-kwaliteitverhouding.", "You work with me directly. No account manager in between. Good digital work isn't only for big companies with big budgets. So I always look for the route with the best value for money.")}</p>
            <p className="mt-4 max-w-2xl text-lg">{t("Jarenlang maakte ik digitale projecten waar binnen bedrijven. Nu werk ik direct voor jou.", "For years I delivered digital projects inside companies. Now I work directly for you.")}</p>
            <Link to="/over-mij" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline decoration-[3px] underline-offset-4">{t("Meer over mij", "More about me")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
};

export default Index;

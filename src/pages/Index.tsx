import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell, Btn, H2, Eyebrow, Section, Star, useLang, offerLine, toneBg } from "@/components/site/Site";
import { ClientRow } from "@/components/site/ClientRow";
import { ventureSummaries, getOffer, formatOffer } from "@/content/ventures";
import estherPhoto from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";

const Index = () => {
  const { t, lang } = useLang();
  const review = getOffer("web-review");
  const steps = [
    [t("Kennismaken", "Intro"), t("Vertel waar je tegenaan loopt en wat je wilt bereiken. Ik denk mee over de volgende stap.", "Tell me what's getting in your way and what you want to achieve. I'll help you find the next step.")],
    [t("Vaste prijs", "Fixed price"), t("Je weet vooraf wat ik ga maken, wat het kost en wanneer het er staat.", "You know what I'll make, what it costs and when it will be ready.")],
    [t("Bouwen", "Build"), t("Ik ontwerp en bouw. Jij kijkt onderweg mee, zodat het past bij jouw bedrijf.", "I design and build. You see it take shape, so it fits your business.")],
    [t("Live, en daarna", "Live, and after"), t("Ook na de lancering weet je bij wie je moet zijn. Ik blijf je aanspreekpunt.", "After launch, you still know who to turn to. I stay your go-to person.")],
  ];
  return (
    <PageShell tone="purple" path="/" className="ev-home"
      title={t("Es Venture: digitaal aanspreekpunt voor kleine ondernemers en MKB", "Es Venture: your digital partner for small businesses and SMEs")}
      description={t("Eén persoon die meedenkt en bouwt, van merk en website tot app en AI. Es Venture is het digitale aanspreekpunt voor kleine ondernemers en MKB, voor een eerlijke prijs.", "One person who thinks along and builds, from brand and website to app and AI. Es Venture is the digital partner for small businesses and SMEs, at a fair price.")}
      cta={{ title: t("Wat mag ik van je bord nemen?", "What can I take off your plate?") }}>
      <section className="relative z-10 mb-8 bg-ev-purple pt-6 md:mb-12 md:pt-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow className="text-ev-lilac">{t("Voor kleine ondernemers en MKB", "For small businesses and SMEs")}</Eyebrow>
            <h1 className="mt-4 font-display text-ev-lilac text-[clamp(1.8rem,8.5vw,4rem)] font-semibold leading-[1.04] ev-tight md:text-[clamp(3.5rem,6vw,5rem)]">
              {t("Je digitale", "Your digital")}<br /><span className="whitespace-nowrap text-ev-yellow">{t("aanspreekpunt.", "go-to.")}</span>
            </h1>
          </div>
          <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 items-center gap-5 text-center lg:mt-7 lg:grid-cols-[1fr_1.65fr_1fr] lg:gap-x-10 lg:gap-y-0 lg:text-left">
            <div className="order-1 mx-auto max-w-sm text-lg text-ev-lilac lg:order-2 lg:col-start-1 lg:row-start-2 lg:pb-10">
              <p className="font-display text-xl font-semibold leading-snug">{t("Eén persoon die meedenkt én bouwt.", "One person who thinks along and builds.")}</p>
              <p className="mt-3 leading-relaxed">{t("Van je merk en website tot een app of AI in je bedrijf. Voor een eerlijke prijs.", "From your brand and website to an app or AI in your business. At a fair price.")}</p>
            </div>
            <p className="order-2 mx-auto max-w-sm text-lg leading-relaxed text-ev-lilac lg:order-4 lg:col-start-3 lg:row-start-2 lg:pb-10">
              <span className="mb-3 block font-display text-xl font-semibold">{t("Ik ben Esther.", "I'm Esther.")}</span>
              {t("Vertel wat je nodig hebt, dan zoeken we samen de beste route.", "Tell me what you need and we'll find the best way forward together.")}
            </p>
            <div className="order-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:order-1 lg:col-span-3 lg:row-start-1">
              <Btn to="/kennismaken" variant="yellow" className="!border-0 bg-ev-lilac text-ev-grape">Plan een belletje</Btn>
              <Link to="/werk" className="inline-flex min-h-[48px] items-center gap-2 font-display font-semibold text-ev-lilac underline underline-offset-4">{t("Bekijk mijn werk", "See my work")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="relative order-4 mx-auto w-full max-w-md translate-y-8 md:translate-y-12 lg:order-3 lg:col-start-2 lg:row-start-2">
              <Star className="absolute -right-2 -top-5 z-10 h-16 w-16 text-ev-yellow md:h-20 md:w-20" />
              <div className="overflow-hidden rounded-[1.25rem] bg-ev-lilac">
                <img src={estherPhoto} alt={t("Esther Woerdman van Es Venture", "Esther Woerdman of Es Venture")} className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClientRow />

      <Section tone="white" id="ventures">
        <H2>{t("Waar kan ik je mee helpen?", "What can I help you with?")}</H2>
        <p className="mt-4 max-w-2xl text-lg">{t("Een nieuw begin of verder met wat er al is. Ik denk mee over wat jouw bedrijf nodig heeft en maak het ook.", "A fresh start or building on what you already have. I help work out what your business needs, then make it happen.")}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ventureSummaries.map((v) => (
            <Link key={v.slug} to={v.path} className={cn("group flex min-h-[220px] flex-col justify-between gap-7 rounded-[1.25rem] border border-ev-ink/15 p-7 transition-colors hover:border-ev-ink/50 motion-reduce:transition-none", toneBg[v.tone])}>
              <p className="font-display text-4xl font-semibold ev-tight md:text-5xl">{v.name}.</p>
              <div>
                <p className="font-display text-lg font-semibold">{v.line[lang]}</p>
                <p className="mt-2 flex items-center justify-between gap-3 text-sm">
                  <span>{v.slug === "ai" ? `${getOffer(v.headlineOffer).label[lang]} ${offerLine(v.headlineOffer, lang).replace(lang === "nl" ? " vast" : " fixed", "")}` : offerLine(v.headlineOffer, lang)}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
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
        <H2 className="max-w-3xl">{t("Van eerste gesprek tot live.", "From first conversation to launch.")}</H2>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t border-ev-ink/20 pt-5">
              <p className="font-display text-2xl font-semibold text-ev-grape">0{i + 1}</p>
              <p className="mt-3 font-display text-xl font-semibold">{title}</p>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-[1.25rem]">
            <img src={estherStudio} alt={t("Esther aan het werk in haar studio", "Esther at work in her studio")} loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <div>
            <H2>{t("Je spreekt mij. Ik maak het.", "You talk to me. I build it.")}</H2>
            <p className="mt-6 max-w-2xl text-lg">{t("Je hoeft niet te schakelen tussen een ontwerper, een bouwer en iemand die de planning doet. Ik denk met je mee, maak het werk en houd je op de hoogte. Van je eerste vraag tot na de lancering.", "You don't need to juggle a designer, a developer and someone managing the schedule. I think along, do the work and keep you updated. From your first question to after launch.")}</p>
            <p className="mt-4 max-w-2xl text-lg">{t("Jarenlang werkte ik aan digitale projecten binnen grotere bedrijven. Die ervaring zet ik nu in voor kleine ondernemers en MKB. Met korte lijnen en een eerlijke prijs.", "For years I worked on digital projects inside larger companies. Now I bring that experience to small businesses and SMEs. With direct contact and a fair price.")}</p>
            <Link to="/over-mij" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline underline-offset-4">{t("Meer over mij", "More about me")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
};

export default Index;

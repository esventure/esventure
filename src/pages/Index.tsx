import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell, Btn, H2, Eyebrow, Section, Star, useLang, offerLine, toneBg } from "@/components/site/Site";
import { ClientRow } from "@/components/site/ClientRow";
import { ventureSummaries, getOffer, formatOffer } from "@/content/ventures";
import { getCase } from "@/content/cases";
import estherPhoto from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";

const Index = () => {
  const { t, lang } = useLang();
  const review = getOffer("web-review");
  const selectedWork = ["dennis-gerrits", "aniq-design", "school-of-dutch-language", "hap"].map(getCase);
  const steps = [
    [t("Kennismaken", "Intro"), t("Vertel waar je tegenaan loopt en wat je wilt bereiken. Ik denk mee over de volgende stap.", "Tell me what's getting in your way and what you want to achieve. I'll help you find the next step.")],
    [t("Vaste prijs", "Fixed price"), t("Je weet vooraf wat ik ga maken, wat het kost en wanneer het er staat.", "You know what I'll make, what it costs and when it will be ready.")],
    [t("Bouwen", "Build"), t("Ik ontwerp en bouw. Jij kijkt onderweg mee, zodat het past bij jouw bedrijf.", "I design and build. You see it take shape, so it fits your business.")],
    [t("Live, en daarna", "Live, and after"), t("Ook na de lancering weet je bij wie je moet zijn. Ik blijf je aanspreekpunt.", "After launch, you still know who to turn to. I stay your go-to person.")],
  ];
  return (
    <PageShell tone="yellow" path="/" className="ev-home"
      title={t("Es Venture: digitaal aanspreekpunt voor kleine ondernemers en MKB", "Es Venture: your digital partner for small businesses and SMEs")}
      description={t("Eén persoon die meedenkt en bouwt, van merk en website tot app en AI. Es Venture is het digitale aanspreekpunt voor kleine ondernemers en MKB, voor een eerlijke prijs.", "One person who thinks along and builds, from brand and website to app and AI. Es Venture is the digital partner for small businesses and SMEs, at a fair price.")}
      cta={{ title: t("Wat mag ik van je bord nemen?", "What can I take off your plate?") }}>
      <section className="relative overflow-hidden bg-ev-yellow pb-14 pt-10 md:pb-20 md:pt-16">
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-[1.4fr_0.8fr] md:px-8">
          <div className="min-w-0">
            <Eyebrow>{t("Voor kleine ondernemers en MKB", "For small businesses and SMEs")}</Eyebrow>
            <h1 className="mt-5 font-display text-[clamp(1.9rem,8.7vw,4rem)] font-semibold leading-[1.04] ev-tight md:text-[clamp(2.6rem,5.2vw,4.6rem)]">
              {t("Je digitale", "Your digital")}<br /><span className="whitespace-nowrap text-ev-grape">{t("aanspreekpunt.", "go-to.")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">
              {t("Eén persoon die meedenkt én bouwt. Van je merk en website tot een app of AI in je bedrijf. Voor een eerlijke prijs.", "One person who thinks along and builds. From your brand and website to an app or AI in your business. At a fair price.")}
            </p>
            <p className="mt-3 max-w-xl text-lg">{t("Ik ben Esther. Vertel wat je nodig hebt, dan zoeken we samen de beste route.", "I'm Esther. Tell me what you need and we'll find the best way forward together.")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Btn to="/kennismaken" variant="purple">{t("Plan een gratis kennismaking", "Book a free intro")}</Btn>
              <a href="#werk" className="inline-flex min-h-[48px] items-center gap-2 font-display font-semibold underline underline-offset-4">{t("Bekijk mijn werk", "See my work")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Star className="absolute -right-3 -top-6 z-10 h-16 w-16 text-ev-purple md:h-20 md:w-20" />
            <div className="overflow-hidden rounded-[1.25rem] bg-ev-lilac">
              <img src={estherPhoto} alt={t("Esther Woerdman van Es Venture", "Esther Woerdman of Es Venture")} className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <ClientRow />

      <Section tone="paper" id="werk">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="text-ev-grape">{t("Geselecteerd werk", "Selected work")}</Eyebrow>
            <H2 className="mt-3 max-w-3xl">{t("Ander bedrijf. Eigen verhaal.", "Different business. Its own story.")}</H2>
          </div>
          <Link to="/werk" className="inline-flex min-h-[44px] items-center gap-2 font-display font-semibold underline underline-offset-4">{t("Bekijk al het werk", "See all work")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {selectedWork.map((item) => (
            <article key={item.slug}>
              <div className={cn("overflow-hidden rounded-[1rem] border border-ev-ink/10", item.slug === "hap" ? "bg-ev-lilac" : "bg-ev-white")}>
                <img src={item.image} alt={item.imageAlt?.[lang] ?? item.name} loading="lazy" className={cn("aspect-[4/3] w-full", item.slug === "hap" ? "object-contain p-5 md:p-6" : "object-cover object-top")} />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold md:text-2xl">{item.name}</h3>
                <span className="text-sm font-semibold text-ev-grape">{item.tags.join(" + ")}</span>
              </div>
              <p className="mt-2 max-w-xl text-lg">{item.wanted[lang]}</p>
              {item.status && <p className="mt-2 text-sm font-semibold text-ev-grape">{item.status[lang]}</p>}
              <Link to={`/werk?filter=${item.tags[0]}`} aria-label={t(`Meer over ${item.name}`, `More about ${item.name}`)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-display font-semibold underline underline-offset-4">{t("Meer over dit project", "More about this project")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </Section>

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

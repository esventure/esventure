import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Head } from "vite-react-ssg";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import VentureGrid from "@/components/ventures/VentureGrid";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import CaseGrid from "@/components/work/CaseGrid";
import { hostedAsset } from "@/components/work/caseMedia";
import { analytics } from "@/lib/analytics";
import estherYellow from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";
import estherFinalCtaAsset from "@/assets/esther-final-cta.jpg.asset.json";
import logoEV from "@/assets/logo-ev.svg";
import vanmoofLogo from "@/assets/clients/vanmoof.png";
import lovensLogo from "@/assets/clients/lovens.png";
import prioticketLogo from "@/assets/clients/prioticket.png";
import rainforestLogo from "@/assets/clients/rainforest-alliance.png";
import attractionworldLogo from "@/assets/clients/attractionworld.png";
import landalLogo from "@/assets/clients/landal.png";

const BOOKING_URL = "https://calendar.app.google/5GxNAzn7W3FJNMrh8";

const clients = [
  { src: vanmoofLogo, alt: "VanMoof" },
  { src: lovensLogo, alt: "Lovens" },
  { src: prioticketLogo, alt: "Prioticket" },
  { src: rainforestLogo, alt: "Rainforest Alliance" },
  { src: attractionworldLogo, alt: "Attractionworld" },
  { src: landalLogo, alt: "Landal" },
];

const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`font-sans text-xs font-semibold uppercase tracking-normal ${className}`}>{children}</p>
);

type HeroPortraitProps = {
  reduce: boolean | null;
  t: (key: string) => string;
  className: string;
  boxClassName: string;
  imgClassName: string;
  from?: { opacity: number; x?: number; y?: number };
};

const HeroPortrait = ({ reduce, t, className, boxClassName, imgClassName, from }: HeroPortraitProps) => (
  <motion.div
    initial={reduce ? false : from ?? { opacity: 0, y: 24 }}
    animate={{ opacity: 1, x: 0, y: 0 }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    <div className={boxClassName}>
      <img
        src={estherYellow}
        alt={t("hero.portraitAlt")}
        width={900}
        height={1200}
        loading="eager"
        decoding="async"
        className={imgClassName}
      />
    </div>
  </motion.div>
);

const Index = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  React.useEffect(() => analytics.initScrollTracking(), []);
  const working = t("working.items", { returnObjects: true }) as Array<{ title: string; text: string }>;
  const questions = t("faq.items", { returnObjects: true }) as Array<{ question: string; answer: string; link?: string; to?: string }>;
  const studioParagraphs = t("studio.paragraphs", { returnObjects: true }) as string[];
  const studioTitleRaw = t("studio.title") as string;
  const titleBreak = studioTitleRaw.indexOf(". ");
  const studioTitleFirst = titleBreak === -1 ? studioTitleRaw : studioTitleRaw.slice(0, titleBreak + 1);
  const studioTitleRest = titleBreak === -1 ? "" : studioTitleRaw.slice(titleBreak + 2);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "smooth" });
  };

  const openBooking = () => {
    analytics.bookCallClick();
    window.open(BOOKING_URL, "_blank", "noopener");
  };

  return (
    <>
      <Head>
        <title>{t("meta.title")}</title>
        <meta
          name="description"
          content={t("meta.description")}
        />
        <link rel="canonical" href="https://esventure.nl/" />
        <link rel="alternate" hrefLang="nl" href="https://esventure.nl/" />
        <link rel="alternate" hrefLang="en" href="https://esventure.nl/?lang=en" />
        <link rel="alternate" hrefLang="x-default" href="https://esventure.nl/" />
        <meta property="og:title" content={t("meta.title")} />
        <meta property="og:description" content={t("meta.description")} />
        <meta property="og:url" content="https://esventure.nl/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://esventure.lovable.app/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={t("meta.title")} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://esventure.lovable.app/og-image.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Es Venture",
            url: "https://esventure.nl",
              description: t("meta.description"),
            founder: { "@type": "Person", name: "Esther Woerdman" },
            sameAs: ["https://www.linkedin.com/in/estherwoerdman/"],
            address: { "@type": "PostalAddress", addressCountry: "NL" },
          })}
        </script>
      </Head>

      <div className="min-h-screen bg-paper text-paper-foreground font-sans">
        <Navigation />

        <main>
          <section id="hero" className="relative overflow-hidden bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 pt-28 pb-8 md:pt-24 md:pb-8">
              <div className="grid gap-12 md:grid-cols-[1fr_0.9fr] md:items-end">
                <div className="relative z-10 min-w-0">
                  <Reveal>
                    <Eyebrow className="text-secondary mb-4">{t("hero.eyebrow")}</Eyebrow>
                  </Reveal>
                  <Reveal delay={0.05}>
                    <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-normal min-[375px]:text-4xl md:text-5xl lg:text-6xl">
                      {t("hero.titleStart")}
                      {t("hero.titleHighlight") ? <span className="block whitespace-nowrap text-secondary">{t("hero.titleHighlight")}</span> : null}
                    </h1>
                  </Reveal>
                  <HeroPortrait
                    reduce={reduce}
                    t={t}
                    className="relative mx-auto mt-8 w-full max-w-[32rem] md:hidden"
                    boxClassName="overflow-hidden rounded-[2rem] bg-secondary ring-1 ring-primary-foreground/25"
                    imgClassName="aspect-[5/4] w-full object-cover object-[center_25%]"
                    from={{ opacity: 0, y: 24 }}
                  />
                  <Reveal delay={0.1}>
                    <p className="mt-5 max-w-[39ch] text-lg leading-relaxed text-primary-foreground/85">
                      {t("hero.lead")}
                    </p>
                    <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-primary-foreground/85">{t("hero.audience")}</p>
                  </Reveal>
                  <Reveal delay={0.15}>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Button
                        size="lg"
                        className="rounded-full bg-secondary px-8 py-6 text-base font-semibold text-secondary-foreground hover:bg-secondary/90"
                        onClick={() => {
                          analytics.ctaClick("hero_see_work");
                          scrollTo("ventures");
                        }}
                      >
                        {t("hero.ctaPrimary")}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="rounded-full border-2 border-primary-foreground/45 bg-transparent px-8 py-6 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                      >
                        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => analytics.bookCallClick()}>
                          {t("hero.ctaSecondary")}
                        </a>
                      </Button>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>

            <HeroPortrait
              reduce={reduce}
              t={t}
              className="absolute bottom-0 right-[-4rem] top-0 hidden w-[44%] max-w-[42rem] md:block lg:right-[-6rem] lg:w-[40%]"
              boxClassName="h-full overflow-hidden rounded-bl-[2rem] bg-secondary ring-1 ring-primary-foreground/25"
              imgClassName="h-full w-full object-cover object-top"
              from={{ opacity: 0, x: 64 }}
            />
          </section>


          <section id="ventures" className="bg-paper py-12 text-paper-foreground md:py-16">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow className="text-primary mb-5">{t("ventures.eyebrow")}</Eyebrow>
                <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-tight tracking-normal md:text-5xl">
                  {t("ventures.title")}
                </h2>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-plum/75">{t("ventures.lead")}</p>
              </Reveal>

              <VentureGrid />

              <Reveal delay={0.08}>
                <div className="mt-10 flex flex-col items-start gap-4 border-t border-plum/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-display text-2xl font-bold">{t("ventures.unsure")}</p>
                  <Button onClick={openBooking} className="rounded-full bg-primary text-primary-foreground hover:bg-coral hover:text-coral-foreground">
                    {t("ventures.cta")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>

          <section id="work" className="relative overflow-hidden border-t-8 border-secondary bg-plum py-12 text-plum-foreground md:py-16">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow className="text-coral mb-5">{t("work.eyebrow")}</Eyebrow>
                <h2 className="max-w-[16ch] font-display text-4xl font-bold leading-tight tracking-normal md:text-6xl">
                  {t("work.title")}
                </h2>
                <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-plum-foreground/70">{t("work.lead")}</p>
              </Reveal>
              <CaseGrid />
            </div>
          </section>

          <section id="approach" className="bg-secondary py-12 text-secondary-foreground md:py-16">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow className="mb-4">{t("working.eyebrow")}</Eyebrow>
                <h2 className="max-w-[22ch] font-display text-4xl font-bold leading-tight md:text-5xl">{t("working.title")}</h2>
                <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">{t("working.lead")}</p>
              </Reveal>
              <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {working.map((item, index) => <Reveal key={item.title} delay={index * 0.05}>
                  <div className="border-t border-secondary-foreground/25 pt-5">
                    <span className="text-sm font-bold">0{index + 1}</span>
                    <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-secondary-foreground/80">{item.text}</p>
                  </div>
                </Reveal>)}
              </div>
            </div>
          </section>

          <section id="studio" className="bg-paper text-paper-foreground py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="grid max-w-6xl gap-12 md:grid-cols-12 md:gap-16">
                <div className="self-start md:sticky md:top-24 md:col-span-5">
                  <Reveal>
                    <div className="relative group">
                      <div className="absolute -inset-3 -rotate-2 rounded-[1.25rem] bg-secondary transition-transform duration-500 group-hover:rotate-0 md:-inset-4" aria-hidden="true" />
                      <div className="relative overflow-hidden rounded-[1rem] bg-muted shadow-xl">
                        <img
                          src={estherStudio}
                          alt={t("studio.portraitAlt")}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover grayscale transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  </Reveal>
                </div>
                <Reveal delay={0.08} className="md:col-span-7">
                  <div>
                    <span aria-hidden="true" className="mb-5 block h-1 w-16 rounded-full bg-coral" />
                    <Eyebrow className="text-coral mb-5">{t("studio.eyebrow")}</Eyebrow>
                    <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-tight tracking-normal md:text-6xl">
                      {studioTitleFirst}
                      {studioTitleRest ? <span className="text-primary"> {studioTitleRest}</span> : null}
                    </h2>
                    <div className="mt-8 max-w-[64ch] space-y-6 text-base leading-relaxed md:text-lg">
                      {studioParagraphs.map((paragraph) => (
                        <p key={paragraph} className="text-plum/80">{paragraph}</p>
                      ))}
                    </div>
                    <Button asChild className="mt-8 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-primary/90">
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">{t("studio.link")}</a>
                    </Button>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section id="trust" className="bg-paper text-paper-foreground py-12 md:py-16">
            <div className="container mx-auto px-4">
              <Reveal>
                <Eyebrow className="text-plum/55 text-center">{t("trust.eyebrow")}</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                  <div className="flex w-max animate-marquee items-center gap-14 pr-14 hover:[animation-play-state:paused] md:gap-20 md:pr-20">
                    {[...clients, ...clients].map((client, i) => (
                      <div
                        key={`${client.alt}-${i}`}
                        className="flex h-14 w-36 shrink-0 items-center justify-center md:h-16 md:w-44"
                      >
                        <img
                          src={client.src}
                          alt={client.alt}
                          loading="lazy"
                          className={`max-w-full w-auto object-contain opacity-70 grayscale contrast-125 transition-opacity duration-300 hover:opacity-95 ${client.alt === "Landal" ? "h-16 md:h-20" : "h-10"}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mx-auto mt-10 max-w-[60ch] text-center text-base leading-relaxed text-plum/70 md:text-lg">
                  {t("trust.copy")}
                </p>
              </Reveal>
            </div>
          </section>

          <section id="faq" className="border-t border-border bg-background py-12 text-foreground md:py-16">
            <div className="container mx-auto grid gap-8 px-4 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div><Eyebrow className="mb-4 text-primary">{t("faq.eyebrow")}</Eyebrow><h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">{t("faq.title")}</h2></div>
              <Accordion type="single" collapsible>
                {questions.map((item, index) => <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger className="gap-4 py-5 text-left text-lg font-semibold">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    <p>{item.answer}</p>
                    {item.to && <Button asChild variant="link" className="mt-3 h-auto p-0 text-foreground"><Link to={item.to}>{item.link}<ArrowUpRight /></Link></Button>}
                  </AccordionContent>
                </AccordionItem>)}
              </Accordion>
            </div>
          </section>

          <section
            id="final-cta"
            className="relative overflow-hidden bg-primary pb-52 pt-20 text-primary-foreground md:pb-32 md:pt-32"
          >
            <img
              src={hostedAsset(estherFinalCtaAsset.url)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] object-cover object-[45%_center] [mask-image:linear-gradient(to_top,black_18%,transparent_88%)] md:hidden"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(to_top,hsl(var(--primary)/0)_0%,hsl(var(--primary)/0.3)_26%,hsl(var(--primary)/0.68)_56%,hsl(var(--primary)/0.92)_82%,hsl(var(--primary))_100%)] md:hidden"
              aria-hidden="true"
            />
            <img
              src={hostedAsset(estherFinalCtaAsset.url)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[34%] object-cover object-[35%_center] [mask-image:linear-gradient(to_right,transparent_0%,black_48%)] md:block"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,hsl(var(--primary))_0%,hsl(var(--primary))_26%,hsl(var(--primary)/0.95)_42%,hsl(var(--primary)/0.8)_58%,hsl(var(--primary)/0.58)_72%,hsl(var(--primary)/0.36)_85%,hsl(var(--primary)/0.14)_100%)] md:block"
              aria-hidden="true"
            />

            <div className="container relative mx-auto px-4">
              <div className="max-w-4xl">
                <Reveal>
                  <h2 className="font-display text-5xl font-bold leading-none tracking-normal md:text-7xl">
                    {t("finalCta.title")}
                  </h2>
                </Reveal>
                <Reveal delay={0.06}>
                  <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
                    {t("finalCta.copy")}
                  </p>
                </Reveal>
                <Reveal delay={0.12}>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" className="rounded-full bg-secondary px-8 py-6 text-base font-semibold text-secondary-foreground hover:bg-secondary/90">
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => analytics.bookCallClick()}>
                        {t("finalCta.primary")}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </a>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="rounded-full border-2 border-primary-foreground/45 bg-transparent px-8 py-6 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                      <Link to="/start-a-project">{t("finalCta.secondary")}</Link>
                    </Button>
                  </div>
                </Reveal>
              </div>

            </div>
          </section>
        </main>

        <footer id="footer" className="border-t border-plum-foreground/15 bg-plum py-14 text-plum-foreground">
          <div className="container mx-auto px-4">
            <div className="grid gap-10 md:grid-cols-3">
              <div>
                <img src={logoEV} alt="Es Venture" className="mb-4 h-10 brightness-0 invert" />
                <p className="max-w-xs text-sm leading-relaxed text-plum-foreground/70">{t("footer.tagline")}</p>
              </div>
              <div>
                <Eyebrow className="text-plum-foreground/50 mb-3">{t("footer.getInTouch")}</Eyebrow>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="mailto:esther@esventure.nl" className="text-plum-foreground/80 hover:text-secondary transition-colors">
                      esther@esventure.nl
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/estherwoerdman/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-plum-foreground/80 hover:text-secondary transition-colors"
                    >
                      {t("footer.linkedin")}
                    </a>
                  </li>
                  <li>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-plum-foreground/80 hover:text-secondary transition-colors">
                      {t("footer.bookCall")}
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <Eyebrow className="text-plum-foreground/50 mb-3">{t("footer.more")}</Eyebrow>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/start-a-project" className="text-plum-foreground/80 hover:text-secondary transition-colors">
                      {t("nav.startProject")}
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="text-plum-foreground/80 hover:text-secondary transition-colors">
                      {t("footer.privacy")}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-plum-foreground/15 pt-6">
              <p className="text-xs text-plum-foreground/70">{t("footer.rights")}</p>
            </div>
          </div>
        </footer>

        <CustomCursor />
      </div>
    </>
  );
};

export default Index;

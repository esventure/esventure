import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { useTranslation } from "react-i18next";
import { AppWindow, ArrowLeft, ArrowRight, ArrowUpRight, Check, Globe, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import { caseMedia } from "@/components/work/caseMedia";
import {
  VENTURE_BOOKING_URL,
  venturePageCopy,
  ventures,
  type VentureAccent,
  type VentureLanguage,
  type VentureSlug,
} from "@/content/ventures";

const ventureIcons = {
  brand: Palette,
  web: Globe,
  app: AppWindow,
  ai: Sparkles,
};

const accentStyles: Record<VentureAccent, {
  text: string;
  softBg: string;
  solidBg: string;
  onSolid: string;
  button: string;
}> = {
  brand: {
    text: "text-venture-brand",
    softBg: "bg-venture-brand/10",
    solidBg: "bg-venture-brand",
    onSolid: "text-primary-foreground",
    button: "bg-venture-brand text-primary-foreground hover:bg-venture-brand/90",
  },
  web: {
    text: "text-venture-web",
    softBg: "bg-venture-web/10",
    solidBg: "bg-venture-web",
    onSolid: "text-coral-foreground",
    button: "bg-venture-web text-coral-foreground hover:bg-venture-web/90",
  },
  app: {
    text: "text-venture-app",
    softBg: "bg-venture-app/10",
    solidBg: "bg-venture-app",
    onSolid: "text-primary-foreground",
    button: "bg-venture-app text-primary-foreground hover:bg-venture-app/90",
  },
  ai: {
    text: "text-venture-ai",
    softBg: "bg-venture-ai/10",
    solidBg: "bg-venture-ai",
    onSolid: "text-primary-foreground",
    button: "bg-venture-ai text-primary-foreground hover:bg-venture-ai/90",
  },
};

const VenturePage = ({ slug }: { slug: VentureSlug }) => {
  const { i18n } = useTranslation();
  const language: VentureLanguage = i18n.language.toLowerCase().startsWith("nl") ? "nl" : "en";
  const definition = ventures.find((venture) => venture.slug === slug) ?? ventures[0];
  const content = definition[language];
  const labels = venturePageCopy[language];
  const accent = accentStyles[definition.accent];
  const Icon = ventureIcons[definition.slug];
  const canonical = `https://esventure.nl/ventures/${definition.slug}`;
  const isComplete = Boolean(content.painPoints && content.deliverables && content.steps && content.next && content.closing);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.title,
    description: content.metaDescription,
    serviceType: content.title,
    url: canonical,
    inLanguage: language,
    provider: {
      "@type": "Organization",
      name: "Es Venture",
      url: "https://esventure.nl/",
    },
  };

  return (
    <>
      <Head>
        <title>{content.metaTitle}</title>
        <meta name="description" content={content.metaDescription} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="nl" href={canonical} />
        <link rel="alternate" hrefLang="en" href={`${canonical}?lang=en`} />
        <link rel="alternate" hrefLang="x-default" href={canonical} />
        <meta property="og:title" content={content.metaTitle} />
        <meta property="og:description" content={content.metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={language === "nl" ? "nl_NL" : "en_US"} />
        <meta property="og:image" content="https://esventure.lovable.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://esventure.lovable.app/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Head>

      <div className="min-h-screen bg-paper font-sans text-paper-foreground">
        <Navigation />
        <main>
          <section className="overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
            <div className="container mx-auto px-4">
              <Link to="/#ventures" className={`inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70 ${accent.text}`}>
                <ArrowLeft className="h-4 w-4" />
                {labels.back}
              </Link>
              <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                <div>
                  <p className={`label-eyebrow ${accent.text}`}>{content.title}</p>
                  <h1 className="mt-5 max-w-[12ch] font-display text-5xl font-bold leading-[1.02] tracking-normal md:text-7xl">
                    {content.promise}
                  </h1>
                  <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-plum/75 md:text-xl">{content.subtext}</p>
                  <Button asChild size="lg" className={`mt-8 rounded-full px-7 font-semibold ${accent.button}`}>
                    <a href={VENTURE_BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      {content.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <div className={`relative flex min-h-[19rem] items-center justify-center overflow-hidden rounded-[2rem] ${accent.softBg} md:min-h-[25rem]`} aria-hidden="true">
                  <span className={`absolute -right-10 -top-10 h-44 w-44 rounded-full ${accent.solidBg} opacity-20`} />
                  <span className={`absolute -bottom-16 -left-12 h-56 w-56 rounded-full border-[2rem] ${accent.solidBg} border-current opacity-10`} />
                  <div className="relative text-center">
                    <span className={`mx-auto flex h-28 w-28 rotate-3 items-center justify-center rounded-[2rem] shadow-xl ${accent.solidBg} ${accent.onSolid}`}>
                      <Icon className="h-14 w-14" strokeWidth={1.6} />
                    </span>
                    <p className="mt-7 font-display text-2xl font-bold md:text-3xl">{content.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {!isComplete ? (
            <section className="border-t border-plum/10 py-16 md:py-24">
              <div className="container mx-auto px-4">
                <p className="max-w-[46ch] font-display text-3xl font-bold leading-tight md:text-4xl">{content.comingSoon}</p>
              </div>
            </section>
          ) : (
            <>
              <section className="bg-plum py-16 text-plum-foreground md:py-24">
                <div className="container mx-auto px-4">
                  <h2 className="font-display text-4xl font-bold tracking-normal md:text-5xl">{labels.painTitle}</h2>
                  <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {content.painPoints!.map((point, index) => (
                      <article key={point} className="rounded-[1.5rem] border border-plum-foreground/15 p-6 md:p-7">
                        <span className="font-display text-sm font-bold text-secondary">0{index + 1}</span>
                        <p className="mt-5 text-lg font-medium leading-relaxed text-plum-foreground/85">{point}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="py-16 md:py-24">
                <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                  <div>
                    <p className={`label-eyebrow ${accent.text}`}>{content.title}</p>
                    <h2 className="mt-4 font-display text-4xl font-bold tracking-normal md:text-5xl">{labels.deliverablesTitle}</h2>
                  </div>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {content.deliverables!.map((deliverable) => (
                      <li key={deliverable} className="flex gap-4 border-t border-plum/15 py-5">
                        <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${accent.softBg} ${accent.text}`}>
                          <Check className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        <span className="leading-relaxed text-plum/80">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="bg-secondary py-16 text-secondary-foreground md:py-24">
                <div className="container mx-auto px-4">
                  <h2 className="font-display text-4xl font-bold tracking-normal md:text-5xl">{labels.processTitle}</h2>
                  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {content.steps!.map((step, index) => (
                      <article key={step.title} className="rounded-[1.5rem] bg-paper p-6 text-paper-foreground shadow-sm md:p-7">
                        <span className={`font-display text-sm font-bold ${accent.text}`}>0{index + 1}</span>
                        <h3 className="mt-5 font-display text-2xl font-bold">{step.title}</h3>
                        <p className="mt-3 leading-relaxed text-plum/75">{step.description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              {content.cases && (
                <section className="py-16 md:py-24">
                  <div className="container mx-auto px-4">
                    <h2 className="font-display text-4xl font-bold tracking-normal md:text-5xl">{labels.casesTitle}</h2>
                    <div className="mt-10 grid gap-7 md:grid-cols-2">
                      {content.cases.map((caseItem) => {
                        const image = caseMedia[caseItem.slug]?.screens[0]?.src;
                        return (
                          <Link key={caseItem.slug} to={`/work/${caseItem.slug}`} className="group overflow-hidden rounded-[1.75rem] border border-plum/15 bg-paper transition-transform duration-300 hover:-translate-y-1">
                            <div className="aspect-[16/9] overflow-hidden bg-muted">
                              {image && <img src={image} alt={caseItem.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />}
                            </div>
                            <div className="p-6 md:p-8">
                              <h3 className="font-display text-3xl font-bold">{caseItem.name}</h3>
                              <p className="mt-3 leading-relaxed text-plum/75">{caseItem.description}</p>
                              <span className={`mt-6 inline-flex items-center gap-2 font-semibold ${accent.text}`}>
                                {labels.caseLink}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </section>
              )}

              {content.price && (
                <section className={`border-y border-plum/10 py-10 ${accent.softBg}`}>
                  <div className="container mx-auto flex flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="label-eyebrow">{labels.priceTitle}</h2>
                    <p className="font-display text-3xl font-bold md:text-4xl">{content.price}</p>
                  </div>
                </section>
              )}

              <section className="py-14 md:py-20">
                <div className="container mx-auto px-4">
                  <p className="label-eyebrow text-plum/55">{labels.nextTitle}</p>
                  <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <p className="max-w-[24ch] font-display text-3xl font-bold leading-tight md:text-5xl">{content.next!.text}</p>
                    <Button asChild variant="outline" size="lg" className={`w-fit rounded-full border-plum/20 px-7 font-semibold hover:bg-muted ${accent.text}`}>
                      <Link to={`/ventures/${content.next!.slug}`}>
                        {content.next!.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </section>

              <section className={`${accent.solidBg} ${accent.onSolid} py-16 md:py-24`}>
                <div className="container mx-auto flex flex-col items-start gap-8 px-4 md:flex-row md:items-center md:justify-between">
                  <h2 className="max-w-[16ch] font-display text-4xl font-bold leading-tight tracking-normal md:text-6xl">{content.closing!.question}</h2>
                  <Button asChild size="lg" className="rounded-full bg-secondary px-7 font-semibold text-secondary-foreground hover:bg-secondary/85">
                    <a href={VENTURE_BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      {content.closing!.cta}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </section>
            </>
          )}
        </main>
        <CustomCursor />
      </div>
    </>
  );
};

export default VenturePage;

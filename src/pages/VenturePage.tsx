import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { caseMedia } from "@/components/work/caseMedia";
import { VENTURE_BOOKING_URL, venturePageCopy, ventures, type VentureAccent, type VentureLanguage, type VentureSlug } from "@/content/ventures";

const accents: Record<VentureAccent, { text: string; rule: string; soft: string }> = {
  brand: { text: "text-venture-brand", rule: "border-venture-brand", soft: "bg-venture-brand/10" },
  web: { text: "text-venture-web", rule: "border-venture-web", soft: "bg-venture-web/10" },
  app: { text: "text-venture-app", rule: "border-venture-app", soft: "bg-venture-app/10" },
  ai: { text: "text-venture-ai", rule: "border-venture-ai", soft: "bg-venture-ai/10" },
};

export default function VenturePage({ slug }: { slug: VentureSlug }) {
  const { i18n } = useTranslation();
  const language: VentureLanguage = i18n.language.toLowerCase().startsWith("nl") ? "nl" : "en";
  const definition = ventures.find((item) => item.slug === slug);
  if (!definition) return null;
  const content = definition[language];
  const labels = venturePageCopy[language];
  const accent = accents[slug];
  const canonical = `https://esventure.nl/ventures/${slug}`;
  const image = slug === "brand" ? caseMedia["dennis-gerrits"].brandbook?.[0] : slug === "web" ? caseMedia["studio-ingrid-de-reuver"].screens[0] : slug === "app" ? caseMedia.hap.screens[0] : undefined;
  const formatPrice = (amount: number) => new Intl.NumberFormat(language === "nl" ? "nl-NL" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(amount);
  const serviceSchema = {
    "@context": "https://schema.org", "@type": "Service", name: content.title,
    description: content.metaDescription, serviceType: content.title, url: canonical, inLanguage: language,
    provider: { "@type": "Organization", name: "Es Venture", url: "https://esventure.nl/" },
    offers: content.offers?.map((offer) => ({ "@type": "Offer", name: offer.label, priceCurrency: "EUR", price: offer.amount,
      priceSpecification: { "@type": "PriceSpecification", price: offer.amount, priceCurrency: "EUR", valueAddedTaxIncluded: false, ...(offer.starting ? { minPrice: offer.amount } : {}) } })),
  };
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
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
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      </Head>
      <Navigation />
      <main>
        <section className="overflow-hidden pb-12 pt-28 md:pb-16 md:pt-32">
          <div className="container mx-auto px-4">
            <Button asChild variant="link" className="h-auto p-0 text-muted-foreground"><Link to="/ventures"><ArrowLeft />{labels.back}</Link></Button>
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <p className={`text-sm font-bold ${accent.text}`}>{content.title}</p>
                <h1 className="mt-4 max-w-[19ch] font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">{content.promise}</h1>
                <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{content.subtext}</p>
                <Button asChild size="lg" className="mt-7 rounded-full bg-secondary px-7 font-semibold text-secondary-foreground hover:bg-secondary/80"><a href={VENTURE_BOOKING_URL} target="_blank" rel="noopener noreferrer">{content.cta}<ArrowUpRight /></a></Button>
              </div>
              {image ? <figure className={`overflow-hidden rounded-2xl border ${accent.rule} ${accent.soft}`}>
                {slug === "app" && caseMedia.hap.video ? <video controls playsInline preload="none" poster={caseMedia.hap.video.poster} aria-label={language === "nl" ? "HAP: opname van het klikbare prototype" : "HAP: clickable prototype recording"} className="aspect-[4/3] w-full object-contain"><source src={caseMedia.hap.video.src} type="video/mp4" /></video> : <img src={image.src} alt={language === "nl" ? `${content.title}: ${slug === "brand" ? "brandbook Dennis Gerrits" : "website Studio Ingrid de Reuver"}` : `${content.title}: ${slug === "brand" ? "Dennis Gerrits brandbook" : "Studio Ingrid de Reuver website"}`} className="aspect-[4/3] w-full object-contain" loading="eager" />}
              </figure> : <div className="border-l-4 border-primary pl-6">
                <p className="text-sm font-semibold text-muted-foreground">{language === "nl" ? "Van eerste vraag naar dagelijks gebruik" : "From first question to everyday use"}</p>
                <ol className="mt-5 divide-y divide-border">{content.steps?.map((step, index) => <li key={step.title} className="flex items-center gap-5 py-4"><span className="text-sm font-semibold text-primary">0{index + 1}</span><span className="font-display text-xl font-semibold">{step.title}</span></li>)}</ol>
              </div>}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/40 py-12 md:py-16"><div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{labels.painTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{content.painPoints?.map((point, index) => <div key={point} className="border-t border-border pt-5"><span className={`text-sm font-bold ${accent.text}`}>0{index + 1}</span><p className="mt-4 text-lg leading-relaxed">{point}</p></div>)}</div>
        </div></section>

        <section className="py-12 md:py-16"><div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{labels.deliverablesTitle}</h2>
          <ul className="grid gap-x-8 sm:grid-cols-2">{content.deliverables?.map((item) => <li key={item} className="flex gap-3 border-t border-border py-4"><Check className={`mt-1 h-5 w-5 shrink-0 ${accent.text}`} /><span className="leading-relaxed">{item}</span></li>)}</ul>
        </div></section>

        <section className="bg-secondary py-12 text-secondary-foreground md:py-16"><div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{labels.processTitle}</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{content.steps?.map((step, index) => <div key={step.title} className="border-t border-secondary-foreground/25 pt-5"><span className="text-sm font-bold">0{index + 1}</span><h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3><p className="mt-3 leading-relaxed text-secondary-foreground/80">{step.description}</p></div>)}</div>
        </div></section>

        {content.cases && <section className="py-12 md:py-16"><div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{labels.casesTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">{content.cases.map((item) => {
            const media = caseMedia[item.slug];
            const screen = slug === "brand" ? media?.brandbook?.[0] ?? media?.screens[0] : media?.screens[0];
            return <Link key={item.slug} to={`/work/${item.slug}`} className="group overflow-hidden rounded-2xl border border-border transition-colors hover:border-primary">
              {screen && <div className="aspect-[16/9] overflow-hidden bg-muted"><img src={screen.src} alt={item.name} loading="lazy" className={screen.ratio === "tall" ? "h-full w-full object-contain" : "h-full w-full object-cover object-top"} /></div>}
              <div className="p-6"><h3 className="font-display text-2xl font-bold">{item.name}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p><span className="mt-5 inline-flex items-center gap-2 font-semibold">{labels.caseLink}<ArrowRight className={`h-4 w-4 ${accent.text}`} /></span></div>
            </Link>;
          })}</div>
        </div></section>}

        {content.examples && <section className="py-12 md:py-16"><div className="container mx-auto px-4"><h2 className="font-display text-3xl font-bold md:text-4xl">{labels.examplesTitle}</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{content.examples.map((example) => <article key={example.title} className="rounded-2xl border border-border p-6"><h3 className="font-display text-xl font-bold">{example.title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{example.description}</p></article>)}</div></div></section>}

        {content.offers && <section className={`${accent.soft} border-y border-border py-10`}><div className="container mx-auto px-4">
          <h2 className="text-sm font-semibold">{labels.priceTitle}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">{content.offers.map((offer) => <div key={offer.label}><p className="font-semibold">{offer.label}</p><p className="mt-2 font-display text-3xl font-bold md:text-4xl">{offer.starting ? (language === "nl" ? "Vanaf " : "From ") : ""}{formatPrice(offer.amount)}</p></div>)}</div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{labels.vat}</p>
        </div></section>}

        {content.review && <section className="border-b border-border py-8"><div className="container mx-auto flex flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between"><p className="max-w-[75ch] leading-relaxed text-muted-foreground">{content.review.text}</p><Button asChild variant="outline" className="w-fit shrink-0 rounded-full"><a href={`mailto:esther@esventure.nl?subject=${encodeURIComponent(language === "nl" ? "Websitereview aanvragen" : "Website review request")}`}>{content.review.cta}<ArrowUpRight /></a></Button></div></section>}

        {content.next && <section className="py-12 md:py-16"><div className="container mx-auto px-4"><p className="text-sm font-semibold text-muted-foreground">{labels.nextTitle}</p><div className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><p className="max-w-[32ch] font-display text-2xl font-bold leading-tight md:text-3xl">{content.next.text}</p><Button asChild variant="outline" className="w-fit rounded-full"><Link to={content.next.slug ? `/ventures/${content.next.slug}` : "/ventures"}>{content.next.label}<ArrowRight /></Link></Button></div></div></section>}

        {content.closing && <section className="bg-primary py-12 text-primary-foreground md:py-16"><div className="container mx-auto flex flex-col items-start gap-7 px-4 md:flex-row md:items-center md:justify-between"><h2 className="max-w-[22ch] font-display text-3xl font-bold leading-tight md:text-5xl">{content.closing.question}</h2><Button asChild size="lg" className="shrink-0 rounded-full bg-secondary font-semibold text-secondary-foreground hover:bg-secondary/80"><a href={VENTURE_BOOKING_URL} target="_blank" rel="noopener noreferrer">{content.closing.cta}<ArrowUpRight /></a></Button></div></section>}
      </main>
      <footer className="border-t border-border py-8"><div className="container mx-auto flex flex-wrap justify-between gap-4 px-4 text-sm text-muted-foreground"><Link to="/">Es Venture</Link><a href="mailto:esther@esventure.nl">esther@esventure.nl</a><Link to="/privacy">{language === "nl" ? "Privacybeleid" : "Privacy policy"}</Link></div></footer>
    </div>
  );
}

import { ReactNode, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { useTranslation } from "react-i18next";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import logoPrimary from "@/assets/brand/logo-primary.svg";
import logoWhite from "@/assets/brand/logo-white.svg";
import {
  CONTACT_EMAIL, VENTURE_BOOKING_URL, PRICE_NOTE, ventureSummaries, offersFor, formatOffer, getOffer,
  type Lang, type VentureSlug,
} from "@/content/ventures";

export const useLang = () => {
  const { i18n } = useTranslation();
  const lang: Lang = (i18n.language || "nl").startsWith("en") ? "en" : "nl";
  const t = (nl: string, en: string) => (lang === "nl" ? nl : en);
  return { lang, t, setLang: (l: Lang) => i18n.changeLanguage(l) };
};

export type Tone = "yellow" | "purple" | "lilac" | "paper" | "white";
export const toneBg: Record<Tone, string> = {
  yellow: "bg-ev-yellow text-ev-ink",
  purple: "bg-ev-purple text-ev-ink",
  lilac: "bg-ev-lilac text-ev-ink",
  paper: "bg-ev-paper text-ev-ink",
  white: "bg-ev-white text-ev-ink",
};

/** Original star geometry and placement extracted from public/favicon.svg. */
export const Star = ({ className, spin }: { className?: string; spin?: boolean }) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" className={cn(spin && "ev-spin", className)}>
    <g transform="translate(8.182 12.416) scale(0.8640)">
      <g transform="rotate(4 48.4 43.5)" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M50.1181 3.7758 C48.1697 42.4905 48.1697 42.4905 85.0687 46.8697 C48.7335 42.6221 48.7264 42.7037 43.7298 83.3714 C47.7576 43.4411 47.7433 43.6043 3.48108 39.758 C48.7939 41.6944 48.734 41.6768 50.1048 3.77474 Z" fill="currentColor" stroke="none" />
        <path d="M50.1181 3.7758C48.1697 42.4905 48.1697 42.4905 85.0687 46.8697" fill="none" />
        <path d="M43.7298 83.3714C48.7264 42.7037 48.7335 42.6221 85.0636 46.9265" fill="none" />
        <path d="M43.7298 83.3715C47.7576 43.4411 47.7433 43.6043 3.48108 39.758" fill="none" />
        <path d="M50.1048 3.77474C48.734 41.6768 48.7939 41.6944 3.48324 39.732" fill="none" />
      </g>
    </g>
  </svg>
);

export const Logo = ({ white, className }: { white?: boolean; className?: string }) => (
  <img src={white ? logoWhite : logoPrimary} alt="Es Venture" width={148} height={50} className={cn("h-9 w-auto md:h-10", className)} />
);

type BtnProps = { children: ReactNode; to?: string; href?: string; variant?: "purple" | "yellow" | "white" | "ghost"; className?: string; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean };
export const btnClass = (variant: BtnProps["variant"] = "purple") =>
  cn(
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-[3px] border-ev-ink px-6 py-2.5 font-display text-base font-semibold transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ev-ink/40 disabled:opacity-50 disabled:pointer-events-none motion-reduce:transition-none",
    variant === "purple" && "bg-ev-purple text-ev-ink ev-shadow-sm",
    variant === "yellow" && "bg-ev-yellow text-ev-ink ev-shadow-sm",
    variant === "white" && "bg-ev-white text-ev-ink ev-shadow-sm",
    variant === "ghost" && "bg-transparent text-ev-ink",
  );
export const Btn = ({ children, to, href, variant, className, onClick, type = "button", disabled }: BtnProps) => {
  const cls = cn(btnClass(variant), className);
  if (to) return <Link to={to} className={cls} onClick={onClick}>{children}</Link>;
  if (href) return <a href={href} className={cls} onClick={onClick} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{children}</a>;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled}>{children}</button>;
};

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("font-display text-xs font-semibold uppercase tracking-[0.18em]", className)}>{children}</p>
);
export const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn("font-display text-4xl font-semibold leading-[1.02] ev-tight md:text-6xl", className)}>{children}</h2>
);
export const Section = ({ children, tone = "white", className, id }: { children: ReactNode; tone?: Tone; className?: string; id?: string }) => (
  <section id={id} className={cn(toneBg[tone], "py-14 md:py-20", className)}>
    <div className="container mx-auto px-4 md:px-8">{children}</div>
  </section>
);
export const Card = ({ children, className, tone = "white" }: { children: ReactNode; className?: string; tone?: Tone }) => (
  <div className={cn("rounded-[1.25rem] ev-border ev-shadow p-6", toneBg[tone], className)}>{children}</div>
);

const LangSwitch = () => {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t("Taal", "Language")} className="inline-flex rounded-full border-[3px] border-ev-ink bg-ev-white p-0.5">
      {(["nl", "en"] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
          className={cn("min-h-[36px] min-w-[40px] rounded-full px-2 font-display text-xs font-semibold uppercase", lang === l ? "bg-ev-ink text-ev-white" : "text-ev-ink")}>
          {l}
        </button>
      ))}
    </div>
  );
};

export const navLinks = (t: (nl: string, en: string) => string) => [
  { to: "/brand", label: "Brand" }, { to: "/web", label: "Web" }, { to: "/app", label: "App" }, { to: "/ai", label: "AI" },
  { to: "/werk", label: t("Werk", "Work") }, { to: "/over-mij", label: t("Over mij", "About") },
];

export const SiteHeader = ({ tone }: { tone: Tone }) => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const cta = tone === "purple" ? "yellow" : "purple";
  return (
    <header className={cn("sticky top-0 z-50 border-b-[3px] border-ev-ink", toneBg[tone])}>
      <div className="container mx-auto flex h-[72px] items-center justify-between gap-4 px-4 md:px-8">
        <Link to="/" aria-label="Es Venture, home" className="shrink-0"><Logo white={tone === "purple"} /></Link>
        <nav aria-label={t("Hoofdmenu", "Main menu")} className="hidden items-center gap-2 lg:flex">
          {navLinks(t).map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => cn("inline-flex min-h-[44px] items-center rounded-full border-[3px] border-ev-ink px-4 font-display text-sm font-semibold transition-colors", isActive ? "bg-ev-ink text-ev-white" : "bg-ev-white text-ev-ink hover:bg-ev-lilac")}>
              {l.label}
            </NavLink>
          ))}
          <LangSwitch />
          <Btn to="/kennismaken" variant={cta} className="ev-header-cta ml-1 min-h-[44px] px-5 text-sm">{t("Plan een belletje", "Book a call")}</Btn>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch />
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t("Menu sluiten", "Close menu") : t("Menu openen", "Open menu")}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-ev-ink bg-ev-white">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t("Mobiel menu", "Mobile menu")} className="border-t-[3px] border-ev-ink bg-ev-white px-4 py-5 lg:hidden">
          <div className="grid grid-cols-2 gap-3">
            {navLinks(t).map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="flex min-h-[52px] items-center justify-center rounded-full border-[3px] border-ev-ink font-display font-semibold">{l.label}</Link>
            ))}
          </div>
          <Btn to="/kennismaken" variant="purple" className="ev-header-cta mt-4 w-full" onClick={() => setOpen(false)}>{t("Plan een belletje", "Book a call")}</Btn>
        </nav>
      )}
    </header>
  );
};

const seeAlsoTone: Record<VentureSlug, Tone> = { brand: "purple", web: "yellow", app: "lilac", ai: "white" };
export const SeeAlso = ({ current }: { current: VentureSlug }) => {
  const { t, lang } = useLang();
  return (
    <section className="bg-ev-paper py-12 md:py-16" aria-labelledby="see-also">
      <div className="container mx-auto px-4 md:px-8">
        <h2 id="see-also" className="font-display text-2xl font-semibold ev-tight md:text-3xl">{t("Bekijk ook", "See also")}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {ventureSummaries.filter((v) => v.slug !== current).map((v, i) => (
            <Link key={v.slug} to={v.path} className={cn("group rounded-[1.25rem] ev-border ev-shadow-sm p-6 transition-transform hover:-translate-y-1 motion-reduce:transition-none", toneBg[seeAlsoTone[v.slug]], i === 1 && "md:rotate-1")}>
              <p className="font-display text-3xl font-semibold ev-tight">{v.name} <ArrowRight className="inline h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
              <p className="mt-2 font-semibold">{v.line[lang]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CtaBand = ({ title, button, note, to = "/kennismaken" }: { title: string; button?: string; note?: string; to?: string }) => {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden border-y-[3px] border-ev-ink bg-ev-purple py-16 text-ev-ink md:py-24">
      <Star className="absolute -right-10 -top-10 h-52 w-52 text-ev-yellow md:h-72 md:w-72" spin />
      <div className="container relative mx-auto px-4 md:px-8">
        <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-ev-white ev-tight md:text-7xl">{title}</h2>
        {note && <p className="mt-5 max-w-xl text-lg font-semibold text-ev-lilac">{note}</p>}
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Btn to={to} variant="yellow">{button ?? t("Plan een gratis kennismaking", "Book a free intro")}</Btn>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-display text-lg font-semibold underline decoration-[3px] underline-offset-4">{CONTACT_EMAIL}</a>
        </div>
      </div>
    </section>
  );
};

export const SiteFooter = () => {
  const { t } = useLang();
  const link = "inline-flex min-h-[44px] items-center font-semibold underline-offset-4 hover:underline";
  return (
    <footer className="bg-ev-purple text-ev-ink">
      <div className="container mx-auto flex flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <Link to="/" aria-label="Es Venture, home"><Logo white className="h-12 md:h-14" /></Link>
        <nav aria-label="Footer" className="flex max-w-xl flex-wrap gap-x-6 gap-y-1">
          {navLinks(t).map((l) => <Link key={l.to} to={l.to} className={link}>{l.label}</Link>)}
          <Link to="/kennismaken" className={link}>{t("Kennismaken", "Intro")}</Link>
          <a href="https://www.linkedin.com/in/estherwoerdman/" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
          <Link to="/privacy" className={link}>Privacy</Link>
        </nav>
      </div>
      <div className="container mx-auto px-4 pb-8 font-semibold md:px-8">© Es Venture 2026 · Amsterdam</div>
    </footer>
  );
};

export const PriceTable = ({ venture, title }: { venture: VentureSlug; title?: string }) => {
  const { t, lang } = useLang();
  return (
    <Section tone="paper" id="prijs">
      <H2>{title ?? t("Prijs en doorlooptijd", "Price and timing")}</H2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {offersFor(venture).map((o, i) => (
          <Card key={o.id} tone={i === 0 ? "yellow" : "white"}>
            <h3 className="font-display text-xl font-semibold">{o.label[lang]}</h3>
            <p className="mt-3 font-display text-3xl font-semibold ev-tight">{formatOffer(o, lang)}</p>
            <p className="mt-1">{o.duration[lang]}</p>
          </Card>
        ))}
      </div>
      <p className="mt-6 font-semibold">{PRICE_NOTE[lang]}</p>
    </Section>
  );
};

export const offerLine = (id: string, lang: Lang) => {
  const o = getOffer(id);
  return `${formatOffer(o, lang)} · ${o.duration[lang]}`;
};

interface ShellProps {
  tone: Tone; path: string; title: string; description: string; children: ReactNode;
  className?: string;
  current?: VentureSlug; cta?: { title: string; button?: string; note?: string; to?: string };
}
export const PageShell = ({ tone, path, title, description, children, className, current, cta }: ShellProps) => {
  const { lang } = useLang();
  const url = `https://esventure.nl${path === "/" ? "/" : path}`;
  useEffect(() => { document.title = title; }, [title]);
  return (
    <>
      <Head>
        <html lang={lang} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="nl" href={url} />
        <link rel="alternate" hrefLang="en" href={`${url}?lang=en`} />
        <link rel="alternate" hrefLang="x-default" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://esventure.lovable.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org", "@type": "ProfessionalService", name: "Es Venture", url: "https://esventure.nl",
          email: CONTACT_EMAIL, description, founder: { "@type": "Person", name: "Esther Woerdman" },
          address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" }, areaServed: "NL",
          sameAs: ["https://www.linkedin.com/in/estherwoerdman/"],
        })}</script>
      </Head>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ev-white focus:px-4 focus:py-2">Skip</a>
      <div className={cn("min-h-screen overflow-x-clip bg-ev-white font-sans text-ev-ink", className)}>
        <SiteHeader tone={tone} />
        <main id="main">{children}</main>
        {current && <SeeAlso current={current} />}
        {cta && <CtaBand {...cta} />}
        <SiteFooter />
      </div>
    </>
  );
};

export { VENTURE_BOOKING_URL, CONTACT_EMAIL };

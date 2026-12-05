import React from "react";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoEV from "@/assets/logo-ev.svg";
import { analytics } from "@/lib/analytics";
import { useTranslation } from "react-i18next";
import LanguageToggle from "@/components/LanguageToggle";

type NavZone = "hero" | "paper" | "ink" | "purple" | "yellow" | "orange";

interface ZoneStyle {
  bg: string;
  text: string;
  textHover: string;
  logoInvert: boolean;
  button: string;
  mobileBg: string;
  langVariant: "light" | "dark";
}

const zoneStyles: Record<NavZone, ZoneStyle> = {
  hero: {
    bg: "bg-primary/70 backdrop-blur-md",
    text: "text-primary-foreground/85",
    textHover: "hover:text-secondary",
    logoInvert: true,
    button: "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-transparent",
    mobileBg: "bg-primary/98",
    langVariant: "light",
  },

  paper: {
    bg: "bg-paper/95 backdrop-blur-md border-b border-plum/10",
    text: "text-plum/75",
    textHover: "hover:text-primary",
    logoInvert: false,
    button: "bg-plum text-paper hover:bg-primary hover:text-primary-foreground border-transparent",
    mobileBg: "bg-paper/98",
    langVariant: "dark",
  },
  ink: {
    bg: "bg-plum/95 backdrop-blur-md",
    text: "text-plum-foreground/80",
    textHover: "hover:text-secondary",
    logoInvert: true,
    button: "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-transparent",
    mobileBg: "bg-plum/98",
    langVariant: "light",
  },
  purple: {
    bg: "bg-primary/95 backdrop-blur-md",
    text: "text-primary-foreground/85",
    textHover: "hover:text-secondary",
    logoInvert: true,
    button: "bg-secondary text-secondary-foreground hover:bg-secondary/90 border-transparent",
    mobileBg: "bg-primary/98",
    langVariant: "light",
  },
  yellow: {
    bg: "bg-secondary/95 backdrop-blur-md",
    text: "text-plum/80",
    textHover: "hover:text-primary",
    logoInvert: false,
    button: "bg-plum text-paper hover:bg-primary hover:text-primary-foreground border-transparent",
    mobileBg: "bg-secondary/98",
    langVariant: "dark",
  },
  orange: {
    bg: "bg-coral/95 backdrop-blur-md",
    text: "text-coral-foreground/85",
    textHover: "hover:text-primary",
    logoInvert: false,
    button: "bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground border-transparent",
    mobileBg: "bg-coral/98",
    langVariant: "dark",
  },
};

const trackedSections: Array<{ id: string; zone: NavZone }> = [
  { id: "hero", zone: "hero" },
  { id: "work", zone: "ink" },
  { id: "ventures", zone: "paper" },
  { id: "approach", zone: "yellow" },
  { id: "studio", zone: "paper" },
  { id: "faq", zone: "paper" },
  { id: "trust", zone: "paper" },
  { id: "final-cta", zone: "purple" },
  { id: "footer", zone: "ink" },
];


const Navigation = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [zone, setZone] = useState<NavZone>(isHome ? "hero" : "paper");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setZone("paper");
      return;
    }
    const navHeight = 80;

    const updateZone = () => {
      const probe = window.scrollY + navHeight + 1;
      let active: NavZone = "hero";
      for (const { id, zone } of trackedSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (probe >= top && probe < top + el.offsetHeight) {
          active = zone;
          break;
        }
      }
      setZone(active);
    };

    window.addEventListener("scroll", updateZone, { passive: true });
    updateZone();
    return () => window.removeEventListener("scroll", updateZone);
  }, [isHome]);

  const goToSection = (id: string) => {
    analytics.navClick(id);
    setIsMobileMenuOpen(false);
    if (!isHome) {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: t("nav.ventures"), id: "ventures" },
    { label: t("nav.work"), id: "work" },
    { label: t("nav.approach"), id: "approach" },
    { label: t("nav.studio"), id: "studio" },
  ];
  const ventureItems = (t("ventures.items", { returnObjects: true }) as Array<{ name: string }>).map((v, i) => ({
    name: v.name,
    to: `/ventures/${["brand", "web", "app", "ai"][i]}`,
  }));

  const current = zoneStyles[zone];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300 py-3",
        current.bg
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link
            to="/"
            onClick={() => isHome && window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:opacity-80 transition-opacity"
            aria-label="Es Venture home"
          >
            <span className="flex flex-col items-start gap-1">
              <img
                src={logoEV}
                alt="Es Venture"
                className={cn("h-8 transition-all", current.logoInvert && "brightness-0 invert")}
              />
              <span className={cn("max-w-[15rem] text-[10px] font-medium leading-tight sm:text-xs", current.text)}>
                {t("nav.tagline")}
              </span>
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) =>
              link.id === "ventures" ? (
                <div key={link.id} className="group relative">
                  <Button
                    variant="ghost"
                    onClick={() => goToSection(link.id)}
                    className={cn("h-auto gap-1 bg-transparent p-0 text-[15px] font-medium hover:bg-transparent hover:text-current", current.text, current.textHover)}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </Button>
                  <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="min-w-[13rem] rounded-2xl border border-plum/10 bg-paper p-2 text-paper-foreground shadow-lg">
                      <Link to="/ventures" className="block rounded-xl px-4 py-2.5 text-[15px] font-semibold hover:bg-muted">{t("ventures.overview")}</Link>
                      {ventureItems.map((v) => (
                        <Link key={v.to} to={v.to} className="block rounded-xl px-4 py-2.5 text-[15px] font-medium hover:bg-muted hover:text-primary">
                          {v.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  key={link.id}
                  onClick={() => goToSection(link.id)}
                  className={cn("h-auto bg-transparent p-0 text-[15px] font-medium hover:bg-transparent hover:text-current", current.text, current.textHover)}
                >
                  {link.label}
                </Button>
              )
            )}
            <Button
              asChild
              className={cn("rounded-full font-semibold px-5 text-[15px] border transition-colors", current.button)}
            >
              <a href="https://calendar.app.google/5GxNAzn7W3FJNMrh8" target="_blank" rel="noopener noreferrer">{t("nav.startProject")}</a>
            </Button>
            <LanguageToggle variant={current.langVariant} />
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageToggle variant={current.langVariant} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn("p-2 transition-colors", current.text, current.textHover)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden backdrop-blur-md transition-all duration-300 overflow-hidden",
          current.mobileBg,
          isMobileMenuOpen ? "max-h-[36rem]" : "max-h-0"
        )}
      >
        <div className="container mx-auto px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <React.Fragment key={link.id}>
            <Button
              variant="ghost"
              onClick={() => goToSection(link.id)}
              className={cn(
                "h-auto w-full justify-start bg-transparent py-3 text-left text-lg font-medium hover:bg-transparent hover:text-current",
                current.text,
                current.textHover
              )}
            >
              {link.label}
            </Button>
            {link.id === "ventures" && (
              <div className="mb-2 space-y-1 border-l border-current/20 pl-4">
                <Link to="/ventures" onClick={() => setIsMobileMenuOpen(false)} className={cn("block py-1.5 font-semibold", current.text)}>{t("ventures.overview")}</Link>
                {ventureItems.map((v) => (
                  <Link
                    key={v.to}
                    to={v.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn("block py-1.5 text-base transition-colors", current.text, current.textHover)}
                  >
                    {v.name}
                  </Link>
                ))}
              </div>
            )}
            </React.Fragment>
          ))}
          <Button
            asChild
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn("w-full rounded-full font-semibold text-base py-3 border transition-colors", current.button)}
          >
            <a href="https://calendar.app.google/5GxNAzn7W3FJNMrh8" target="_blank" rel="noopener noreferrer">{t("nav.startProject")}</a>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

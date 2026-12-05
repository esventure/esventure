import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import VentureGrid from "@/components/ventures/VentureGrid";
import { Button } from "@/components/ui/button";
import { VENTURE_BOOKING_URL } from "@/content/ventures";

export default function VenturesOverview() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Head>
        <title>{t("ventures.metaTitle")}</title>
        <meta name="description" content={t("ventures.lead")} />
        <meta property="og:title" content={t("ventures.metaTitle")} />
        <meta property="og:description" content={t("ventures.lead")} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://esventure.nl/ventures" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://esventure.nl/ventures" />
        <link rel="alternate" hrefLang="nl" href="https://esventure.nl/ventures" />
        <link rel="alternate" hrefLang="en" href="https://esventure.nl/ventures?lang=en" />
        <link rel="alternate" hrefLang="x-default" href="https://esventure.nl/ventures" />
      </Head>
      <Navigation />
      <main className="container mx-auto px-4 pb-16 pt-32">
        <Button asChild variant="link" className="h-auto p-0 text-muted-foreground"><Link to="/"><ArrowLeft />{t("startPage.back")}</Link></Button>
        <p className="mt-10 text-sm font-semibold text-primary">{t("ventures.eyebrow")}</p>
        <h1 className="mt-4 max-w-[22ch] font-display text-4xl font-bold leading-tight md:text-6xl">{t("ventures.title")}</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{t("ventures.lead")}</p>
        <VentureGrid />
        <div className="mt-12 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl font-semibold">{t("ventures.unsure")}</p>
          <Button asChild size="lg" className="w-fit rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80"><a href={VENTURE_BOOKING_URL} target="_blank" rel="noopener noreferrer">{t("ventures.cta")}<ArrowUpRight /></a></Button>
        </div>
      </main>
    </div>
  );
}

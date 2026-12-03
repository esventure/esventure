import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";

const order = ["brand", "web", "app", "ai"];

const VenturePage = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const items = t("ventures.items", { returnObjects: true }) as Array<{ name: string; bold: string }>;
  const item = items[order.indexOf(slug)] ?? items[0];
  return (
    <>
      <Head>
        <title>{`${item.name} | Es Venture`}</title>
        <meta name="description" content={item.bold} />
        <link rel="canonical" href={`https://esventure.nl/ventures/${slug}`} />
      </Head>
      <Navigation />
      <main className="min-h-screen bg-paper pt-36 pb-24 text-paper-foreground">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-5xl font-bold md:text-7xl">{item.name}</h1>
          <p className="mt-5 text-xl font-semibold">{item.bold}</p>
          <p className="mt-3 text-plum/70">{t("ventures.comingSoon")}</p>
          <Link to="/#ventures" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> {t("ventures.back")}
          </Link>
        </div>
      </main>
    </>
  );
};

export default VenturePage;

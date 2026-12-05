import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AppWindow, ArrowUpRight, Globe, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const accents = [
  { slug: "brand", icon: Palette, rule: "border-t-venture-brand", text: "text-venture-brand" },
  { slug: "web", icon: Globe, rule: "border-t-venture-web", text: "text-venture-web" },
  { slug: "app", icon: AppWindow, rule: "border-t-venture-app", text: "text-venture-app" },
  { slug: "ai", icon: Sparkles, rule: "border-t-venture-ai", text: "text-venture-ai" },
];

export default function VentureGrid() {
  const { t } = useTranslation();
  const items = t("ventures.items", { returnObjects: true }) as Array<{ name: string; bold: string; text: string; link: string }>;
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const accent = accents[index];
        if (!accent) return null;
        const Icon = accent.icon;
        return (
          <article key={accent.slug} className={`group flex h-full flex-col rounded-2xl border border-border border-t-4 bg-background p-6 transition-colors hover:bg-muted/40 ${accent.rule}`}>
            <div className="flex items-center justify-between">
              <Icon className={`h-7 w-7 ${accent.text}`} strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold">{item.name}</h3>
            <p className="mt-4 font-semibold leading-snug">{item.bold}</p>
            <p className="mb-6 mt-3 flex-1 leading-relaxed text-muted-foreground">{item.text}</p>
            <Button asChild variant="link" className="h-auto justify-start whitespace-normal p-0 text-left font-semibold text-foreground">
              <Link to={`/ventures/${accent.slug}`}>{item.link}<ArrowUpRight className={`shrink-0 ${accent.text}`} /></Link>
            </Button>
          </article>
        );
      })}
    </div>
  );
}

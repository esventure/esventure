import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { caseMedia } from "./caseMedia";
import type { CaseStory } from "./caseContent";

export default function CaseGrid() {
  const { t } = useTranslation();
  const items = (t("work.items", { returnObjects: true }) as CaseStory[]).filter((item) => item.slug !== "rainforest-alliance").slice(0, 3);
  return (
    <div className="mt-10 grid gap-8 md:grid-cols-3">
      {items.map((item) => {
        const media = caseMedia[item.slug];
        const screen = media?.screens[0];
        return <article key={item.slug} className="flex flex-col border-t border-plum-foreground/25 pt-5">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-paper">
            {media?.video ? <video controls playsInline preload="none" poster={media.video.poster} aria-label={`${item.client} prototype`} className="h-full w-full object-contain"><source src={media.video.src} type="video/mp4" /></video> : screen && <Link to={`/work/${item.slug}`} aria-label={item.client}><img src={screen.src} alt={`${item.client} website`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]" /></Link>}
          </div>
          <p className="mt-6 text-xs font-semibold text-secondary">{item.scope}</p>
          <h3 className="mt-3 font-display text-2xl font-bold">{item.client}</h3>
          <p className="mb-5 mt-3 flex-1 leading-relaxed text-plum-foreground/75">{item.cardCopy ?? item.title}</p>
          <Button asChild variant="link" className="h-auto justify-start p-0 text-plum-foreground"><Link to={`/work/${item.slug}`}>{t("work.cue")}<ArrowUpRight className="text-coral" /></Link></Button>
        </article>;
      })}
    </div>
  );
}

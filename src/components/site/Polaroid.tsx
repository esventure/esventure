import { cn } from "@/lib/utils";
import type { SiteCase } from "@/content/cases";
import { useLang } from "./Site";

export const Polaroid = ({ item, rotate = 0, className, tall }: { item: SiteCase; rotate?: number; className?: string; tall?: boolean }) => {
  const { lang } = useLang();
  return (
    <figure className={cn("rounded-[1rem] ev-border ev-shadow bg-ev-white p-3 pb-4 transition-transform hover:rotate-0 motion-reduce:transition-none", className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <div className={cn("overflow-hidden rounded-[0.6rem] border-[3px] border-ev-ink bg-ev-lilac", tall ? "aspect-[3/4]" : "aspect-[4/3]")}>
        {item.image ? (
          <img src={item.image} alt={item.imageAlt?.[lang] ?? item.name} loading="lazy" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-center font-display font-semibold">[{lang === "nl" ? "Beeld" : "Image"}: {item.name}]</div>
        )}
      </div>
      <figcaption className="mt-3 font-display font-semibold">{item.name} · <span className="text-ev-grape">{item.tags.join(" + ")}</span></figcaption>
      {item.status && <p className="mt-1 text-sm font-semibold text-ev-grape">{item.status[lang]}</p>}
    </figure>
  );
};

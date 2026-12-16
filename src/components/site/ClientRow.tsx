import vanmoof from "@/assets/clients/vanmoof.png";
import landal from "@/assets/clients/landal.png";
import prioticket from "@/assets/clients/prioticket.png";
import rainforest from "@/assets/clients/rainforest-alliance.png";
import attractionworld from "@/assets/clients/attractionworld.png";
import lovens from "@/assets/clients/lovens.png";
import { useLang } from "./Site";

const logos = [
  ["VanMoof", vanmoof], ["Landal", landal], ["Prioticket", prioticket],
  ["Rainforest Alliance", rainforest], ["Attractionworld", attractionworld], ["Lovens", lovens],
] as const;

export const clientRowTitle = (t: (nl: string, en: string) => string) => t("Eerder gewerkt voor teams bij", "Previously worked with teams at");

export const ClientLogos = ({ className }: { className?: string }) => (
  <ul className={className ?? "flex flex-wrap items-center gap-x-10 gap-y-6"}>
    {logos.map(([name, src]) => (
      <li key={name}><img src={src} alt={name} loading="lazy" className="h-7 w-auto max-w-[130px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-8" /></li>
    ))}
  </ul>
);

export const ClientRow = () => {
  const { t } = useLang();
  return (
    <section className="bg-ev-white py-12" aria-labelledby="clients">
      <div className="container mx-auto flex flex-col gap-6 px-4 md:flex-row md:items-center md:px-8">
        <h2 id="clients" className="shrink-0 font-display text-sm font-semibold">{clientRowTitle(t)}</h2>
        <ClientLogos />
      </div>
    </section>
  );
};

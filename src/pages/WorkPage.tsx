import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PageShell, H2, Section, useLang } from "@/components/site/Site";
import { Polaroid } from "@/components/site/Polaroid";
import { cases, type CaseTag } from "@/content/cases";

const filters: (CaseTag | "all")[] = ["all", "Brand", "Web", "App"];

const WorkPage = () => {
  const { t, lang } = useLang();
  const [params, setParams] = useSearchParams();
  const active = (filters.find((f) => f === params.get("filter")) ?? "all") as CaseTag | "all";
  const list = active === "all" ? cases : cases.filter((c) => c.tags.includes(active));
  return (
    <PageShell tone="yellow" path="/werk"
      title={t("Werk: merken, websites en apps | Es Venture", "Work: brands, websites and apps | Es Venture")}
      description={t("Bekijk merken, websites en apps die ik maakte voor ondernemers, zoals Dennis Gerrits, Studio Ingrid de Reuver en HAP.", "See brands, websites and apps I made for entrepreneurs, like Dennis Gerrits, Studio Ingrid de Reuver and HAP.")}
      cta={{ title: t("Jouw project hierbij?", "Your project next?") }}>
      <Section tone="yellow">
        <h1 className="font-display text-6xl font-semibold leading-[0.95] ev-tight md:text-8xl">{t("Niet alleen een goed verhaal.", "Not just a good story.")}</h1>
        <div role="group" aria-label={t("Filter op Venture", "Filter by Venture")} className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={active === f} onClick={() => setParams(f === "all" ? {} : { filter: f }, { replace: true })}
              className={cn("min-h-[44px] rounded-full border-[3px] border-ev-ink px-5 font-display font-semibold", active === f ? "bg-ev-ink text-ev-white" : "bg-ev-white")}>
              {f === "all" ? t("Alles", "All") : f}
            </button>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <li key={c.slug}>
              <Polaroid item={c} rotate={[-2, 1.5, -1, 2, -1.5][i % 5]} />
              <div className="mt-5 space-y-2">
                <p><strong className="font-display">{t("Wat de klant wilde:", "What the client wanted:")}</strong> {c.wanted[lang]}</p>
                <p><strong className="font-display">{t("Wat ik deed:", "What I did:")}</strong> {c.did[lang]}</p>
                {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-display font-semibold text-ev-grape underline underline-offset-4">{c.urlLabel} ↗</a>}
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <H2>{t("Nog niets in deze categorie.", "Nothing here yet.")}</H2>}
      </Section>
    </PageShell>
  );
};
export default WorkPage;

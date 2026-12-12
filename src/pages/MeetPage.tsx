import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageShell, Section, Card, Btn, Star, useLang, VENTURE_BOOKING_URL, CONTACT_EMAIL } from "@/components/site/Site";
import { offersFor, formatOffer, PRICE_NOTE, ventureSummaries, type VentureSlug } from "@/content/ventures";

const MeetPage = () => {
  const { t, lang } = useLang();
  const [need, setNeed] = useState<VentureSlug | "unknown" | null>(null);
  const [stage, setStage] = useState<number | null>(null);
  const [when, setWhen] = useState<number | null>(null);
  const needs: [VentureSlug | "unknown", string][] = [["brand", t("Een merk", "A brand")], ["web", t("Een website", "A website")], ["app", t("Een app of tool", "An app or tool")], ["ai", t("AI in mijn bedrijf", "AI in my business")], ["unknown", t("Weet ik nog niet", "Not sure yet")]];
  const stages = [t("Ik begin net", "I'm just starting"), t("Ik heb al iets", "I already have something"), t("Ik wil groeien", "I want to grow")];
  const whens = [t("Zo snel mogelijk", "As soon as possible"), t("Binnen drie maanden", "Within three months"), t("Ik oriënteer me", "Just exploring")];
  const chip = (a: boolean) => cn("min-h-[48px] w-full rounded-full border-[3px] border-ev-ink px-5 text-left font-display font-semibold", a ? "bg-ev-purple ev-shadow-sm" : "bg-ev-white");
  const Q = ({ n, title, options, value, onPick }: { n: number; title: string; options: string[]; value: number | null; onPick: (i: number) => void }) => (
    <fieldset><legend className="font-display text-xl font-semibold">{n}. {title}</legend>
      <div className="mt-4 space-y-2">{options.map((o, i) => <button key={o} type="button" aria-pressed={value === i} onClick={() => onPick(i)} className={chip(value === i)}>{o}</button>)}</div>
    </fieldset>
  );
  const advice = () => {
    if (!need) return null;
    const existing = stage === 1;
    if (need === "unknown") return { title: t("We beginnen met een gesprek.", "We start with a talk."), text: t("Geen probleem. In twintig minuten zoeken we samen uit waar je het meeste aan hebt.", "No problem. In twenty minutes we work out together what helps you most."), venture: null };
    const map: Record<VentureSlug, [string, string]> = {
      brand: [t("We beginnen bij je merk.", "We start with your brand."), existing ? t("Je hebt al iets. Dan kijken we wat blijft en wat scherper kan.", "You already have something. We look at what stays and what can be sharper.") : t("Eerst je kern, daarna je logo, kleuren en toon.", "First your core, then your logo, colours and voice.")],
      web: [t("We beginnen bij je website.", "We start with your website."), existing ? t("Je hebt al een site. Een websitereview is vaak de slimste eerste stap.", "You already have a site. A website review is often the smartest first step.") : t("Eerst snap ik wie je bent, dan bouwen we je site.", "First I get who you are, then we build your site.")],
      app: [t("We beginnen met een prototype.", "We start with a prototype."), t("Klikbaar en getest voordat er iets gebouwd wordt.", "Clickable and tested before anything is built.")],
      ai: [t("We beginnen met een AI-check.", "We start with an AI check."), t("Een week kijk ik mee en breng ik in kaart waar AI de meeste tijd scheelt.", "For a week I look along and map where AI saves the most time.")],
    };
    return { title: map[need][0], text: map[need][1], venture: need };
  };
  const a = advice();
  const summary = [need && needs.find(([k]) => k === need)?.[1], stage !== null && stages[stage], when !== null && whens[when]].filter(Boolean).join(" · ");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("Kennismaken", "Intro"))}&body=${encodeURIComponent(summary)}`;
  return (
    <PageShell tone="yellow" path="/kennismaken"
      title={t("Plan een gratis kennismaking | Es Venture", "Book a free intro | Es Venture")}
      description={t("Klik drie keer en zie waar we zouden beginnen, met passende prijzen. Plan daarna een gratis gesprek van 20 minuten.", "Click three times and see where we'd start, with matching prices. Then book a free 20-minute call.")}
      cta={{ title: t("Liever eerst rondkijken?", "Rather look around first?"), button: t("Terug naar home", "Back to home"), to: "/" }}>
      <Section tone="yellow">
        <h1 className="font-display text-6xl font-semibold leading-[0.95] ev-tight md:text-8xl">{t("Wat mag ik van je bord nemen?", "What can I take off your plate?")}</h1>
        <p className="mt-6 max-w-xl text-lg">{t("Klik drie keer, en je ziet waar we zouden beginnen. Geen formulier, geen verplichtingen.", "Click three times and you'll see where we'd start. No form, no strings.")}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <fieldset><legend className="font-display text-xl font-semibold">1. {t("Wat heb je nodig?", "What do you need?")}</legend>
            <div className="mt-4 space-y-2">{needs.map(([k, l]) => <button key={k} type="button" aria-pressed={need === k} onClick={() => setNeed(k)} className={chip(need === k)}>{l}</button>)}</div>
          </fieldset>
          <Q n={2} title={t("Waar sta je nu?", "Where are you now?")} options={stages} value={stage} onPick={setStage} />
          <Q n={3} title={t("Wanneer wil je starten?", "When do you want to start?")} options={whens} value={when} onPick={setWhen} />
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-6 md:grid-cols-2">
          <Card tone={a ? "lilac" : "paper"}>
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-ev-grape">{t("Jouw startpunt", "Your starting point")}</p>
            <div aria-live="polite">
              {a ? (<>
                <h2 className="mt-3 font-display text-3xl font-semibold ev-tight">{a.title}</h2>
                <p className="mt-3 text-lg">{a.text}</p>
                {a.venture && (
                  <ul className="mt-5 space-y-2">{offersFor(a.venture).map((o) => <li key={o.id} className="flex justify-between gap-4 border-b-2 border-ev-ink/20 pb-2"><span className="font-semibold">{o.label[lang]}</span><span className="font-display font-semibold">{formatOffer(o, lang)}</span></li>)}</ul>
                )}
                {!a.venture && <p className="mt-4">{ventureSummaries.map((v) => v.name).join(" · ")}</p>}
                <p className="mt-4 text-sm font-semibold">{PRICE_NOTE[lang]}</p>
              </>) : (<>
                <h2 className="mt-3 font-display text-3xl font-semibold ev-tight">{t("Klik hierboven", "Click above")}</h2>
                <p className="mt-3 text-lg">{t("Kies wat je nodig hebt, dan zie je hier waar we beginnen.", "Pick what you need and you'll see where we start.")}</p>
              </>)}
            </div>
          </Card>
          <Card tone="purple" className="relative overflow-hidden">
            <Star className="absolute -right-6 -top-6 h-28 w-28 text-ev-yellow" spin />
            <h2 className="relative font-display text-3xl font-semibold text-ev-white ev-tight">{t("Plan een gratis gesprek van 20 minuten", "Book a free 20-minute call")}</h2>
            <p className="relative mt-3 text-lg">{t("Neem je keuzes mee, of mail ze me alvast. Dan komen we meteen ter zake.", "Bring your choices along, or email them ahead. Then we get straight to the point.")}</p>
            {summary && <p className="relative mt-3 font-semibold">{summary}</p>}
            <Btn href={VENTURE_BOOKING_URL} variant="yellow" className="relative mt-6">{t("Kies een moment", "Pick a time")}</Btn>
            <p className="relative mt-4"><a href={mailto} className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">{t(`of mail ${CONTACT_EMAIL}`, `or email ${CONTACT_EMAIL}`)}</a></p>
          </Card>
        </div>
      </Section>
    </PageShell>
  );
};
export default MeetPage;

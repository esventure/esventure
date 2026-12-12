import { useState } from "react";
import { cn } from "@/lib/utils";
import { PageShell, H2, Eyebrow, Section, Card, Star, useLang, PriceTable } from "@/components/site/Site";
import { caseMedia } from "@/components/work/caseMedia";
import { getOffer, formatOffer } from "@/content/ventures";

const Phone = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("mx-auto w-[260px] rounded-[2.5rem] ev-border ev-shadow bg-ev-ink p-2.5", className)}>
    <div className="h-[500px] overflow-hidden rounded-[2rem] bg-ev-white">{children}</div>
  </div>
);

const StampCard = () => {
  const { t } = useLang();
  const [stamps, setStamps] = useState(3);
  const left = 8 - stamps;
  return (
    <div className="flex h-full flex-col bg-ev-yellow p-5">
      <p className="font-display text-xs font-semibold uppercase tracking-widest">{t("Voorbeeld", "Example")}</p>
      <p className="mt-1 font-display text-2xl font-semibold ev-tight">{t("Koffiebar [jouw naam]", "Coffee bar [your name]")}</p>
      <div className="mt-5 grid grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <button key={i} type="button" aria-label={t(`Stempel ${i + 1}`, `Stamp ${i + 1}`)} aria-pressed={i < stamps} onClick={() => setStamps(Math.max(stamps, i + 1))}
            className={cn("flex aspect-square items-center justify-center rounded-full border-[3px] border-ev-ink text-xl", i < stamps ? "bg-ev-purple" : "bg-ev-white")}>
            {i < stamps ? "☕" : ""}
          </button>
        ))}
      </div>
      <p className="mt-5 font-display text-lg font-semibold" aria-live="polite">{left > 0 ? t(`Nog ${left} stempel${left === 1 ? "" : "s"} tot een gratis koffie`, `${left} more stamp${left === 1 ? "" : "s"} to a free coffee`) : t("Je koffie is gratis!", "Your coffee is free!")}</p>
      <button type="button" onClick={() => setStamps(0)} className="mt-auto min-h-[44px] rounded-full border-[3px] border-ev-ink bg-ev-white font-display font-semibold">Reset</button>
    </div>
  );
};

const AppPage = () => {
  const { t, lang } = useLang();
  const [mode, setMode] = useState<"sketch" | "design" | "app">("app");
  const [tapped, setTapped] = useState(false);
  const [step, setStep] = useState(0);
  const [tile, setTile] = useState(3);
  const hap = caseMedia.hap;
  const chip = (a: boolean) => cn("min-h-[44px] rounded-full border-[3px] border-ev-ink px-4 font-display text-sm font-semibold", a ? "bg-ev-ink text-ev-white" : "bg-ev-white");
  const hapSteps = [
    [t("Idee", "Idea"), t("Een app die je helpt kiezen wat je vanavond eet.", "An app that helps you pick what to eat tonight."), hap.screens[0]],
    [t("Schets", "Sketch"), t("Eerst op papier: welke vragen stel je, en in welke volgorde?", "On paper first: which questions do you ask, and in what order?"), hap.screens[1]],
    [t("Prototype", "Prototype"), t("Een klikbaar ontwerp om echt doorheen te tikken.", "A clickable design you can really tap through."), hap.screens[2]],
    [t("Testen", "Test"), t("Getest met echte gebruikers voordat er gebouwd werd.", "Tested with real users before anything was built."), hap.screens[3]],
    [t("Bouwen", "Build"), t("Pas als het klopt, wordt het gebouwd.", "Only once it works does it get built."), hap.screens[4]],
  ] as const;
  const tiles = [
    [t("Klantportaal", "Client portal"), [[t("Offerte website", "Website quote"), t("Getekend", "Signed")], [t("Ontwerp homepage", "Homepage design"), "Feedback"], [t("Factuur december", "December invoice"), "Open"]]],
    [t("Boekingssysteem", "Booking system"), [["Di 10:00", t("Vrij", "Free")], ["Di 11:30", t("Geboekt", "Booked")], ["Wo 09:00", t("Vrij", "Free")]]],
    [t("Interne tool", "Internal tool"), [[t("Order #214", "Order #214"), t("Inpakken", "Pack")], [t("Order #215", "Order #215"), t("Verzonden", "Shipped")], [t("Voorraad koffiebonen", "Coffee bean stock"), t("Bijna op", "Low")]]],
    [t("Een app voor je klanten", "An app for your customers"), []],
  ] as const;

  return (
    <PageShell tone="lilac" path="/app" current="app"
      title={t("App laten maken of bouwen | App Venture | Es Venture", "Get an app built | App Venture | Es Venture")}
      description={t("App laten maken of bouwen: van klikbaar prototype tot werkende webapp of app in de App Store en Google Play. Prototype vanaf €1.500.", "Get an app built: from clickable prototype to working web app or an app in the App Store and Google Play. Prototype from €1,500.")}
      cta={{ title: t("Heb je een idee voor een app?", "Got an idea for an app?"), button: t("Bespreek je idee", "Talk through your idea") }}>
      <section className="relative overflow-hidden bg-ev-lilac pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <Eyebrow className="text-ev-grape">App Venture · {t("App of tool laten bouwen", "Get an app or tool built")}</Eyebrow>
            <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] ev-tight md:text-8xl">{t("Van schets naar scherm.", "From sketch to screen.")}</h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">{t("Een klantportaal, boekingssysteem of interne tool. Van idee tot app die je kunt aanraken, zonder groot IT-traject.", "A client portal, booking system or internal tool. From idea to an app you can touch, without a big IT project.")}</p>
            <div role="radiogroup" aria-label={t("Kies een stand", "Pick a stage")} className="mt-8 flex flex-wrap gap-2">
              {([["sketch", t("Schets", "Sketch")], ["design", t("Ontwerp", "Design")], ["app", "App"]] as const).map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => { setMode(k); setTapped(false); }} className={chip(mode === k)}>{l}</button>
              ))}
            </div>
          </div>
          <div className="relative">
            <Star className="absolute -left-4 top-6 h-20 w-20 text-ev-purple" spin />
            <Phone className="rotate-2">
              {mode === "sketch" && (
                <div className="flex h-full flex-col gap-4 bg-ev-paper p-5" aria-label={t("Schets van een app", "Sketch of an app")}>
                  {[40, 24, 60, 60, 24].map((h, i) => <div key={i} className="rounded-lg border-[2px] border-dashed border-ev-ink" style={{ height: h }} />)}
                  <p className="mt-auto text-center font-display text-sm">{t("Pen, papier, idee.", "Pen, paper, idea.")}</p>
                </div>
              )}
              {mode === "design" && (
                <div className="flex h-full flex-col gap-3 bg-ev-white p-5">
                  <div className="h-10 rounded-lg bg-ev-lilac" /><div className="h-6 w-2/3 rounded bg-ev-paper" />
                  <div className="h-28 rounded-xl bg-ev-yellow" /><div className="h-28 rounded-xl bg-ev-lilac" />
                  <div className="mt-auto h-12 rounded-full bg-ev-purple" />
                </div>
              )}
              {mode === "app" && (
                <button type="button" onClick={() => setTapped((v) => !v)} className="relative block h-full w-full text-left" aria-label={t("Tik op de app", "Tap the app")}>
                  <img src={hap.screens[tapped ? 1 : 0].src} alt={t("HAP-app op een telefoon", "HAP app on a phone")} className="h-full w-full object-cover object-top" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border-[3px] border-ev-ink bg-ev-yellow px-4 py-1 font-display text-sm font-semibold">{t("Tik!", "Tap!")}</span>
                </button>
              )}
            </Phone>
          </div>
        </div>
      </section>

      <Section tone="white">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <H2>{t("Zo ontstond HAP.", "How HAP came to be.")}</H2>
            <p className="mt-4 text-lg">{t("HAP is mijn eigen recepten-app. Van een idee naar een klikbaar prototype, getest met echte gebruikers voordat er gebouwd werd.", "HAP is my own recipe app. From idea to clickable prototype, tested with real users before anything was built.")}</p>
            <ol className="mt-6 flex flex-wrap gap-2">
              {hapSteps.map(([l], i) => <li key={l}><button type="button" aria-pressed={step === i} onClick={() => setStep(i)} className={chip(step === i)}>{i + 1}. {l}</button></li>)}
            </ol>
            <p className="mt-6 font-display text-2xl font-semibold" aria-live="polite">{hapSteps[step][1]}</p>
          </div>
          <Phone className="-rotate-2"><img src={hapSteps[step][2].src} alt={`HAP: ${hapSteps[step][0]}`} className="h-full w-full object-cover object-top" /></Phone>
        </div>
      </Section>

      <Section tone="paper">
        <H2>{t("Wat kan het voor jou zijn?", "What could it be for you?")}</H2>
        <p className="mt-4 max-w-2xl text-lg">{t("Zit je proces nu in Excel, losse mails en appjes? Of wil je juist iets moois voor je klanten? Klik een voorbeeld en zie hoe het eruit kan zien.", "Is your process stuck in spreadsheets, loose emails and chats? Or do you want something lovely for your customers? Click an example and see how it could look.")}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div className="grid grid-cols-2 gap-3">
            {tiles.map(([l], i) => (
              <button key={l} type="button" aria-pressed={tile === i} onClick={() => setTile(i)} className={cn("relative min-h-[96px] rounded-[1rem] border-[3px] border-ev-ink p-4 text-left font-display text-lg font-semibold", tile === i ? "bg-ev-purple ev-shadow-sm" : "bg-ev-white")}>
                {l}{i === 3 && <span className="absolute -right-2 -top-3 rotate-6 rounded-full border-[3px] border-ev-ink bg-ev-yellow px-2 text-xs">{t("probeer!", "try it!")}</span>}
              </button>
            ))}
          </div>
          <Phone>
            {tile === 3 ? <StampCard /> : (
              <div className="flex h-full flex-col bg-ev-white p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-widest text-ev-grape">{t("Voorbeeld", "Example")}</p>
                <p className="mt-1 font-display text-xl font-semibold">{tiles[tile][0]}</p>
                <ul className="mt-5 space-y-3">
                  {tiles[tile][1].map(([a, b]) => <li key={a} className="flex items-center justify-between rounded-xl border-[3px] border-ev-ink p-3 text-sm font-semibold">{a}<span className="rounded-full bg-ev-lilac px-2 py-0.5">{b}</span></li>)}
                </ul>
              </div>
            )}
          </Phone>
        </div>
      </Section>

      <Section tone="white">
        <H2>{t("Ook in de App Store en Google Play.", "Also in the App Store and Google Play.")}</H2>
        <p className="mt-4 max-w-2xl text-lg">{t("Wil je dat klanten je app downloaden, met een icoon op hun telefoon? Dan bouw ik een echte app voor iPhone en Android tegelijk, vanuit één basis.", "Want customers to download your app, with an icon on their phone? Then I build a real app for iPhone and Android at once, from one base.")}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[["Webapp", "Web app", "lilac", "app-webapp", t("Werkt in de browser, op elk apparaat.", "Works in the browser, on any device."), [t("Geen download nodig", "No download needed"), t("Sneller live en voordeliger", "Live sooner and cheaper"), t("Ideaal voor portalen, boekingen en interne tools", "Ideal for portals, bookings and internal tools")]],
            ["App in de stores", "App in the stores", "yellow", "app-stores", t("Te downloaden voor iPhone en Android.", "Downloadable for iPhone and Android."), [t("Een eigen icoon op de telefoon van je klant", "Its own icon on your customer's phone"), t("Pushmeldingen, zoals \"je stempelkaart is vol\"", "Push notifications, like \"your stamp card is full\""), t("Gebruik van camera of locatie", "Use of camera or location"), t("Hulp bij plaatsing in de App Store en Google Play", "Help getting into the App Store and Google Play")]]].map(([nl, en, tone, id, sub, items]) => (
            <Card key={nl as string} tone={tone as "white"}>
              <h3 className="font-display text-3xl font-semibold ev-tight">{t(nl as string, en as string)}</h3>
              <p className="mt-2 font-semibold">{sub as string}</p>
              <ul className="mt-5 space-y-3">{(items as string[]).map((i) => <li key={i} className="flex gap-3 text-lg"><Star className="mt-1 h-5 w-5 shrink-0 text-ev-grape" />{i}</li>)}</ul>
              <p className="mt-6 font-display text-2xl font-semibold">{formatOffer(getOffer(id as string), lang)}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-lg font-semibold">{t("Twijfel je? Vaak begin je met een webapp en maak je er later een app voor de stores van.", "Not sure? Often you start with a web app and turn it into a store app later.")}</p>
      </Section>

      <Section tone="lilac">
        <div className="grid gap-8 md:grid-cols-[0.6fr_1.4fr]">
          <H2>{t("Wat je krijgt.", "What you get.")}</H2>
          <ul className="space-y-3">
            {[t("Scherpe scope: wat bouwen we eerst, wat later", "Sharp scope: what we build first, what later"), t("Klikbaar ontwerp voordat er gebouwd wordt", "Clickable design before anything is built"), t("Werkende webapp, op mobiel en desktop", "Working web app, on mobile and desktop"), t("Koppelingen met tools die je al gebruikt, zoals agenda, betaling en boekhouding", "Connections with tools you already use, like calendar, payments and bookkeeping"), t("Hosting en livegang geregeld", "Hosting and launch sorted"), t("Optioneel: onderhoud en doorontwikkeling", "Optional: maintenance and further development")].map((i) => (
              <li key={i} className="flex gap-3 text-lg"><Star className="mt-1 h-5 w-5 shrink-0 text-ev-grape" />{i}</li>
            ))}
          </ul>
        </div>
      </Section>
      <PriceTable venture="app" />
    </PageShell>
  );
};
export default AppPage;

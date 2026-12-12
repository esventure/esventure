import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { PageShell, H2, Eyebrow, Section, Card, Star, Btn, useLang, PriceTable } from "@/components/site/Site";
import { getOffer, formatOffer, aiHoursPerYear, WORK_WEEKS, type Lang } from "@/content/ventures";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type T = (nl: string, en: string) => string;

const Inbox = () => {
  const { t } = useLang();
  const mails = [
    [t("Kunnen jullie dinsdag leveren in Utrecht?", "Can you deliver in Utrecht on Tuesday?"), t("Levering", "Delivery"), "bg-ev-lilac"],
    [t("Wat kost 40 stuks met ons logo?", "What do 40 pieces with our logo cost?"), t("Offerte", "Quote"), "bg-ev-yellow"],
    [t("Factuur maart in de bijlage", "March invoice attached"), t("Administratie", "Admin"), "bg-ev-paper"],
    [t("Mijn pakket is beschadigd aangekomen", "My parcel arrived damaged"), t("Vandaag oppakken", "Handle today"), "bg-ev-purple"],
  ];
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(mails.length + 1); return; }
    const id = window.setInterval(() => setShown((s) => (s > mails.length + 3 ? 0 : s + 1)), 900);
    return () => window.clearInterval(id);
  }, [mails.length]);
  return (
    <div className="rotate-1 rounded-[1.25rem] ev-border ev-shadow bg-ev-white p-5" aria-label={t("Voorbeeld: AI sorteert een inbox", "Example: AI sorting an inbox")}>
      <div className="flex items-center justify-between border-b-[3px] border-ev-ink pb-3 font-display text-sm font-semibold">
        <span>{t("Inbox · maandag 08:00", "Inbox · Monday 08:00")}</span><span className="text-ev-grape">● {t("AI sorteert", "AI sorting")}</span>
      </div>
      <ul className="mt-3 space-y-2.5">
        {mails.map(([subject, label, tone], i) => (
          <li key={subject} className="flex items-center justify-between gap-3 rounded-xl border-[3px] border-ev-ink px-3 py-2.5">
            <span className="text-sm font-semibold">{subject}</span>
            <span className={cn("shrink-0 rounded-full border-2 border-ev-ink px-2.5 py-0.5 text-xs font-semibold transition-opacity duration-300", tone, shown > i ? "opacity-100" : "opacity-0")}>{label}</span>
          </li>
        ))}
      </ul>
      <p className={cn("mt-4 font-display font-semibold transition-opacity duration-300", shown > mails.length ? "opacity-100" : "opacity-0")} aria-live="polite">
        {t("4 mails gesorteerd. 3 concept-antwoorden klaar voor jouw check.", "4 emails sorted. 3 draft replies ready for your check.")}
      </p>
    </div>
  );
};

const jobs = (t: T) => [
  { icon: "✉", label: t("Mails beantwoorden", "Answering emails"), manual: [t("Inbox openen en alles lezen", "Open the inbox and read everything"), t("Uitzoeken wie wat wil", "Work out who wants what"), t("Antwoord typen", "Type a reply"), t("Doorsturen naar een collega", "Forward to a colleague")], ai: [t("AI leest elke nieuwe mail", "AI reads every new email"), t("Geeft een label: offerte, levering, klacht", "Labels it: quote, delivery, complaint"), t("Schrijft een concept-antwoord in jouw toon", "Drafts a reply in your voice"), t("Zet het klaar voor jouw check", "Queues it for your check")], result: t("Je opent je inbox en de antwoorden staan klaar.", "You open your inbox and the replies are ready.") },
  { icon: "€", label: t("Offertes maken", "Making quotes"), manual: [t("Aanvraag lezen", "Read the request"), t("Prijzen opzoeken", "Look up prices"), t("Offerte in Word zetten", "Put the quote in Word"), t("Mailen en opvolgen", "Email and follow up")], ai: [t("AI haalt de vraag uit de mail", "AI pulls the request from the email"), t("Zoekt de juiste prijzen erbij", "Finds the right prices"), t("Maakt een conceptofferte in je huisstijl", "Drafts a quote in your house style"), t("Herinnert je aan opvolgen", "Reminds you to follow up")], result: t("Een conceptofferte binnen een paar minuten, klaar om te checken.", "A draft quote within minutes, ready to check.") },
  { icon: "▤", label: t("Facturen verwerken", "Processing invoices"), manual: [t("Bijlage openen", "Open the attachment"), t("Bedragen overtypen", "Retype the amounts"), t("Inboeken", "Book it"), t("Bewaren in de juiste map", "File it in the right folder")], ai: [t("AI leest de factuur uit", "AI reads the invoice"), t("Zet de bedragen klaar in je boekhouding", "Prepares the amounts in your bookkeeping"), t("Markeert wat afwijkt", "Flags anything unusual"), t("Archiveert het bestand", "Archives the file")], result: t("Je checkt alleen nog wat AI heeft gemarkeerd.", "You only check what AI flagged.") },
  { icon: "?", label: t("Vragen op je website", "Questions on your website"), manual: [t("Chat of mail binnenkrijgen", "Receive a chat or email"), t("Steeds dezelfde vraag beantwoorden", "Answer the same question again"), t("Buiten werktijd blijft het liggen", "Out of hours it waits")], ai: [t("Een assistent op je site kent je info", "An assistant on your site knows your info"), t("Beantwoordt de vaste vragen direct", "Answers the regular questions straight away"), t("Stuurt lastige vragen door naar jou", "Passes tricky ones on to you")], result: t("Bezoekers krijgen direct antwoord, ook 's avonds.", "Visitors get an answer straight away, evenings too.") },
  { icon: "✎", label: t("Verslag na een gesprek", "Notes after a meeting"), manual: [t("Aantekeningen maken tijdens het gesprek", "Take notes during the meeting"), t("Uitwerken", "Write them up"), t("Actiepunten mailen", "Email the action points")], ai: [t("AI maakt een samenvatting van het gesprek", "AI summarises the meeting"), t("Zet de actiepunten op een rij", "Lists the action points"), t("Maakt een conceptmail voor de deelnemers", "Drafts an email to everyone")], result: t("Het verslag staat klaar voordat je koffie op is.", "The notes are ready before your coffee's gone.") },
  { icon: "◷", label: t("Afspraken plannen", "Scheduling appointments"), manual: [t("Heen en weer mailen", "Email back and forth"), t("Agenda checken", "Check the calendar"), t("Uitnodiging sturen", "Send an invite"), t("Herinnering sturen", "Send a reminder")], ai: [t("AI stelt tijden voor uit je agenda", "AI suggests times from your calendar"), t("Zet de afspraak vast", "Books the appointment"), t("Stuurt zelf een herinnering", "Sends the reminder itself")], result: t("Geen gemail meer over wanneer het uitkomt.", "No more emailing about when suits.") },
];

const Week = () => {
  const { t, lang } = useLang();
  const [hours, setHours] = useState(8);
  const [people, setPeople] = useState(3);
  const [withAi, setWithAi] = useState(true);
  const perDay = 8;
  const dullPerDay = Array.from({ length: 5 }, (_, d) => Math.floor(hours / 5) + (d < hours % 5 ? 1 : 0));
  const aiTotal = Math.round(hours / 3);
  let aiLeft = withAi ? aiTotal : 0;
  const days = [t("Ma", "Mon"), t("Di", "Tue"), t("Wo", "Wed"), t("Do", "Thu"), t("Vr", "Fri")];
  const total = aiHoursPerYear(hours, people);
  return (
    <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
      <div>
        <H2>{t("Hoe ziet jouw week eruit?", "What does your week look like?")}</H2>
        <p className="mt-4 text-lg">{t("Elk blokje is een uur. Hoeveel uur per week gaat er naar mails, offertes en invoerwerk?", "Every block is an hour. How many hours a week go into email, quotes and data entry?")}</p>
        <label className="mt-8 block font-display font-semibold" htmlFor="dull">{t("Saaie uren per week", "Dull hours per week")}: {hours}</label>
        <input id="dull" type="range" min={1} max={20} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-2 h-11 w-full accent-[hsl(var(--ev-grape))]" />
        <label className="mt-4 block font-display font-semibold" htmlFor="people">{t("Mensen in je team", "People on your team")}: {people}</label>
        <input id="people" type="range" min={1} max={25} value={people} onChange={(e) => setPeople(Number(e.target.value))} className="mt-2 h-11 w-full accent-[hsl(var(--ev-grape))]" />
        <div role="radiogroup" aria-label="AI" className="mt-6 inline-flex rounded-full border-[3px] border-ev-ink bg-ev-white p-1">
          {[[false, t("Zonder AI", "Without AI")], [true, t("Met AI ✦", "With AI ✦")]].map(([v, l]) => (
            <button key={String(v)} type="button" role="radio" aria-checked={withAi === v} onClick={() => setWithAi(v as boolean)} className={cn("min-h-[44px] rounded-full px-5 font-display font-semibold", withAi === v && "bg-ev-purple")}>{l as string}</button>
          ))}
        </div>
      </div>
      <Card tone="white">
        <div className="space-y-2" aria-hidden="true">
          {days.map((d, di) => (
            <div key={d} className="flex items-center gap-2">
              <span className="w-8 font-display text-sm font-semibold">{d}</span>
              <div className="grid flex-1 grid-cols-8 gap-1">
                {Array.from({ length: perDay }).map((_, h) => {
                  const dull = h >= perDay - dullPerDay[di];
                  const ai = dull && aiLeft > 0 && h === perDay - dullPerDay[di] ? (aiLeft--, true) : false;
                  return <span key={h} className={cn("h-6 rounded-md border-2 border-ev-ink", ai ? "bg-ev-yellow" : dull ? "bg-ev-purple" : "bg-ev-lilac")} />;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
          <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded border-2 border-ev-ink bg-ev-lilac" />{t("Jouw vak", "Your craft")}</span>
          <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded border-2 border-ev-ink bg-ev-purple" />{t("Saai werk", "Dull work")}</span>
          <span className="flex items-center gap-1.5"><span className="h-4 w-4 rounded border-2 border-ev-ink bg-ev-yellow" />{t("Terug voor jou", "Back for you")}</span>
        </div>
        <p className="mt-6 font-display font-semibold">{people > 1 ? t("Met je team krijg je per jaar terug", "With your team you get back per year") : t("Je krijgt per jaar terug", "You get back per year")}</p>
        <p className="font-display text-6xl font-semibold ev-tight" aria-live="polite">{withAi ? total.toLocaleString(lang === "nl" ? "nl-NL" : "en-GB") : 0} {t("uur", "hours")}</p>
        <p className="mt-3 text-sm">{t(`Rekenvoorbeeld: ${WORK_WEEKS} werkweken, en de aanname dat AI een derde van het saaie werk overneemt. Wat het bij jou echt oplevert, zie je na de AI-check.`, `Worked example: ${WORK_WEEKS} working weeks, assuming AI takes over a third of the dull work. What it really saves you, you'll see after the AI check.`)}</p>
      </Card>
    </div>
  );
};

const AiPage = () => {
  const { t, lang } = useLang();
  const list = jobs(t);
  const [job, setJob] = useState(0);
  const [done, setDone] = useState(0);
  const [step, setStep] = useState(0);
  const j = list[job];
  useEffect(() => { setDone(0); }, [job]);
  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(j.ai.length + 1); return; }
    let n = 0;
    const id = window.setInterval(() => { n += 1; setDone(n); if (n > j.ai.length) window.clearInterval(id); }, 450);
  };
  const steps = [
    ["AI-check", t("Ik kijk een week mee in je bedrijf en breng in kaart waar AI de meeste tijd scheelt.", "I spend a week looking at your business and map where AI saves the most time."), "ai-check"],
    [t("Plan", "Plan"), t("Je krijgt een plan met de eerste automatisering, wat het kost en wat het oplevert.", "You get a plan with the first automation, what it costs and what it delivers."), null],
    [t("Bouw", "Build"), t("Ik bouw de eerste automatisering, passend bij hoe je nu al werkt.", "I build the first automation, fitting how you already work."), "ai-first"],
    [t("Livegang", "Launch"), t("We zetten het live, je team leert ermee werken en ik stuur bij waar nodig.", "We go live, your team learns to use it and I fine-tune where needed."), "ai-support"],
  ] as const;
  const chip = (a: boolean) => cn("flex min-h-[56px] items-center gap-3 rounded-[1rem] border-[3px] border-ev-ink px-4 text-left font-display font-semibold", a ? "bg-ev-purple ev-shadow-sm" : "bg-ev-white");
  return (
    <PageShell tone="yellow" path="/ai" current="ai"
      title={t("AI inzetten in je bedrijf | AI-automatisering voor het MKB | Es Venture", "Put AI to work in your business | AI automation for SMEs | Es Venture")}
      description={t("AI inzetten in je bedrijf zonder hype. AI-automatisering voor het MKB die past bij hoe je nu werkt. AI-check €495, eerste automatisering vanaf €2.500.", "Put AI to work in your business without the hype. AI automation for SMEs that fits how you work. AI check €495, first automation from €2,500.")}
      cta={{ title: t("Wat mag AI van je bord nemen?", "What can AI take off your plate?"), button: t("Plan een AI-check", "Book an AI check") }}>
      <section className="bg-ev-yellow pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div>
            <Eyebrow>AI Venture · {t("AI inzetten in je bedrijf", "Put AI to work in your business")}</Eyebrow>
            <h1 className="mt-4 font-display text-6xl font-semibold leading-[0.95] ev-tight md:text-8xl">{t("Het saaie werk? Dat doet AI.", "The dull work? AI does it.")}</h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">{t("Jij houdt tijd over voor je klanten en je ideeën. Ik bouw AI-assistenten die passen bij hoe jouw bedrijf nu al werkt.", "You keep time for your customers and your ideas. I build AI assistants that fit how your business already works.")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Btn to="/kennismaken" variant="purple">{t("Plan een AI-check", "Book an AI check")}</Btn>
              <a href="#klus" className="inline-flex min-h-[44px] items-center font-display font-semibold underline decoration-[3px] underline-offset-4">{t("Of probeer het hieronder ↓", "Or try it below ↓")}</a>
            </div>
          </div>
          <Inbox />
        </div>
      </section>

      <Section tone="white" id="klus">
        <H2>{t("Kies een klus. Kijk wat AI ermee doet.", "Pick a task. See what AI does with it.")}</H2>
        <p className="mt-4 text-lg">{t("Welke klus kost jou nu de meeste tijd? Klik er een aan en laat AI het overnemen.", "Which task eats most of your time? Click one and let AI take over.")}</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x, i) => <button key={x.label} type="button" aria-pressed={job === i} onClick={() => setJob(i)} className={chip(job === i)}><span aria-hidden="true" className="text-xl">{x.icon}</span>{x.label}</button>)}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card tone="paper">
            <Eyebrow className="text-ev-grape">{t("Nu doe jij dit", "Right now you do this")}</Eyebrow>
            <ol className="mt-4 space-y-2 text-lg">{j.manual.map((m, i) => <li key={m} className={cn(done > 0 && "line-through decoration-[3px] opacity-60")}>{i + 1}. {m}</li>)}</ol>
            <p className="mt-4 font-semibold">{t("Elke keer opnieuw. Met de hand.", "Every time. By hand.")}</p>
          </Card>
          <Card tone={done > 0 ? "lilac" : "white"}>
            <Eyebrow className="text-ev-grape">{t("Met AI", "With AI")}</Eyebrow>
            {done === 0 ? (
              <div className="mt-4"><p className="text-lg">{t("Klaar om deze klus over te dragen?", "Ready to hand this task over?")}</p><Btn variant="yellow" className="mt-4" onClick={run}>{t("Laat AI het doen ✦", "Let AI do it ✦")}</Btn></div>
            ) : (
              <div aria-live="polite">
                <ol className="mt-4 space-y-2 text-lg">{j.ai.slice(0, done).map((m, i) => <li key={m} className="flex gap-2"><Star className="mt-1 h-5 w-5 shrink-0 text-ev-grape" />{i + 1}. {m}</li>)}</ol>
                {done > j.ai.length && <p className="mt-4 rounded-xl border-[3px] border-ev-ink bg-ev-yellow p-3 font-display font-semibold">{j.result}</p>}
              </div>
            )}
          </Card>
        </div>
        <p className="mt-5 text-sm font-semibold">{t("Voorbeelden. AI maakt het voorwerk, jij of je team checkt altijd voordat er iets de deur uitgaat.", "Examples. AI does the groundwork, you or your team always check before anything goes out.")}</p>
      </Section>

      <Section tone="lilac"><Week /></Section>

      <Section tone="white">
        <H2>{t("Zo pak ik het aan.", "How I go about it.")}</H2>
        <p className="mt-4 text-lg">{t("Klein beginnen, snel resultaat. Klik op een stap.", "Start small, quick results. Click a step.")}</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {steps.map(([l], i) => <button key={l} type="button" aria-pressed={step === i} onClick={() => setStep(i)} className={chip(step === i)}><span className="text-ev-grape">0{i + 1}</span>{l}</button>)}
        </div>
        <Card tone="yellow" className="mt-6">
          <p className="text-lg" aria-live="polite">{steps[step][1]}</p>
          {steps[step][2] && <p className="mt-3 font-display text-xl font-semibold">{formatOffer(getOffer(steps[step][2] as string), lang as Lang)} · {getOffer(steps[step][2] as string).duration[lang]}</p>}
        </Card>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <H2>{t("Geen lock-in.", "No lock-in.")}</H2>
            <p className="mt-4 text-lg">{t("Jij bent eigenaar van wat ik bouw. Ik leg alles vast en leer je team ermee werken, zodat een collega het kan overnemen. Je zit niet vast aan mijn systeem of aan mij.", "You own what I build. I document everything and teach your team to use it, so a colleague can take over. You're not tied to my system, or to me.")}</p>
            <p className="mt-4"><strong>{t("Ervaring binnen grotere organisaties:", "Experience inside larger organisations:")}</strong> VanMoof, Landal, Rainforest Alliance, Prioticket.</p>
          </div>
          <Accordion type="single" collapsible className="rounded-[1.25rem] ev-border bg-ev-white px-5">
            {[[t("Wat gebeurt er met onze data?", "What happens to our data?"), t("Je data blijft van jou. In de AI-check bespreken we welke gegevens AI mag zien en welke niet, en ik kies tools die daarbij passen. Dat leg ik vast.", "Your data stays yours. In the AI check we agree what AI may and may not see, and I pick tools that fit. I put that in writing.")],
              [t("Wat kost het na de livegang?", "What does it cost after launch?"), t("De tools zelf hebben vaak een klein maandbedrag, dat zie je vooraf in het plan. Bijsturing door mij is optioneel, per maand.", "The tools often have a small monthly fee, which you see upfront in the plan. Tuning by me is optional, per month.")],
              [t("Kan ons team het daarna zelf?", "Can our team run it afterwards?"), t("Ja. Ik leer je team ermee werken en leg alles vast, zodat je niet van mij afhankelijk bent.", "Yes. I teach your team to use it and document everything, so you don't depend on me.")]].map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-b-[3px] border-ev-ink last:border-b-0">
                <AccordionTrigger className="min-h-[56px] text-left font-display text-lg font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-base">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
      <PriceTable venture="ai" />
    </PageShell>
  );
};
export default AiPage;

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell, Btn, H2, Eyebrow, Section, Star, useLang, offerLine, toneBg } from "@/components/site/Site";
import { ClientRow } from "@/components/site/ClientRow";
import { CONTACT_EMAIL, PRICE_NOTE, ventureSummaries, getOffer, formatOffer } from "@/content/ventures";
import estherPhoto from "@/assets/esther-yellow.jpg";
import estherStudio from "@/assets/esther-studio.jpg";

const Index = () => {
  const { t, lang } = useLang();
  const review = getOffer("web-review");
  const [selectedSituation, setSelectedSituation] = useState(0);
  const situations = [
    {
      question: t("Ons bedrijf is gegroeid, maar onze uitstraling niet.", "Our business has grown, but our brand hasn't."),
      title: t("Eerst kijken wat nog bij je past.", "First, let's see what still fits."),
      answer: t("Ik wil weten wie je nu wilt bereiken en wat je wilt uitstralen. Daarna kijk ik naar je merk en website: wat werkt nog, en waar wringt het? Misschien is aanscherpen genoeg. Misschien hebben ze samen aandacht nodig.", "I want to understand who you want to reach now and how you want to come across. Then I look at your brand and website: what still works, and what doesn't? A few changes might be enough. Or they might need attention together."),
      start: t("Wat is er veranderd in je bedrijf?", "What's changed in your business?"),
    },
    {
      question: t("Mijn website werkt niet meer voor me.", "My website isn't working for me anymore."),
      title: t("Niet meteen een nieuwe website.", "Not straight to a new website."),
      answer: t("Ik kijk eerst wat je bezoekers moeten kunnen vinden of doen, en waar het nu vastloopt. Ligt het aan je verhaal, de indeling of de techniek? We verbeteren wat er is als dat genoeg is. Opnieuw bouwen is geen doel op zich.", "I first look at what your visitors need to find or do, and where they're getting stuck. Is it your message, the layout or the technology? We'll improve what you have if that's enough. Starting over isn't a goal in itself."),
      start: t("Wat zou je website beter voor je moeten doen?", "What should your website do better for you?"),
    },
    {
      question: t("We zijn te veel tijd kwijt aan terugkerend werk.", "We're spending too much time on repetitive work."),
      title: t("Beginnen bij je werk, niet bij AI.", "Start with your work, not with AI."),
      answer: t("Laat me zien wat je steeds opnieuw doet. Ik kijk waar je tijd verliest en wat eenvoudiger kan. Soms helpt een betere werkwijze. Soms een automatisering, een eigen tool of AI. We kiezen wat echt helpt, niet wat het nieuwste klinkt.", "Show me what you keep doing over and over. I'll look at where you lose time and what could be simpler. Sometimes a better process helps. Sometimes an automation, a custom tool or AI. We choose what actually helps, not what sounds newest."),
      start: t("Welk klusje zou je het liefst niet meer zelf doen?", "Which task would you love to stop doing yourself?"),
    },
    {
      question: t("Ik heb een idee, maar weet niet waar ik moet beginnen.", "I have an idea, but don't know where to start."),
      title: t("Je idee tastbaar maken.", "Make your idea tangible."),
      answer: t("We kijken voor wie je idee is en welk probleem het oplost. Daarna bepalen we wat je als eerste moet kunnen uitproberen. Dat kan een klikbaar prototype zijn of een eerste werkende versie. Niet alles tegelijk: eerst ontdekken wat werkt.", "We'll look at who your idea is for and what problem it solves. Then we decide what you need to try first. That could be a clickable prototype or a first working version. Not everything at once: first, find out what works."),
      start: t("Wie zou je met je idee willen helpen?", "Who would you like your idea to help?"),
    },
    {
      question: t("Ik wil iets met AI", "I want to do something with AI"),
      title: t("Samen ontdekken waar AI je helpt.", "Let's find out where AI can help you."),
      answer: t("Je hoeft nog geen concreet plan te hebben. Ik kijk met je mee naar je bedrijf: waar zit veel uitzoekwerk, waar blijft kennis liggen en wat zou makkelijker kunnen? We kiezen één kans om klein uit te proberen. En als iets zonder AI beter werkt, zeg ik dat ook.", "You don't need a concrete plan yet. I'll look at your business with you: what takes a lot of research, what knowledge goes unused, and what could be easier? We choose one opportunity to try on a small scale. And if something works better without AI, I'll say so."),
      start: t("Wat zou je met AI makkelijker willen maken in je bedrijf?", "What would you like AI to make easier in your business?"),
    },
  ];
  const situation = situations[selectedSituation];
  return (
    <PageShell tone="purple" path="/" className="ev-home"
      title={t("Es Venture: digitaal aanspreekpunt voor kleine ondernemers en MKB", "Es Venture: your digital partner for small businesses and SMEs")}
      description={t("Eén persoon die meedenkt en bouwt, van merk en website tot app en AI. Es Venture is het digitale aanspreekpunt voor kleine ondernemers en MKB, voor een eerlijke prijs.", "One person who thinks along and builds, from brand and website to app and AI. Es Venture is the digital partner for small businesses and SMEs, at a fair price.")}>
      <section className="relative z-10 mb-8 bg-ev-purple pt-6 md:mb-12 md:pt-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow className="text-ev-lilac">{t("Voor kleine ondernemers en MKB", "For small businesses and SMEs")}</Eyebrow>
            <h1 className="mt-4 font-display text-ev-lilac text-[clamp(1.8rem,8.5vw,4rem)] font-semibold leading-[1.04] ev-tight md:text-[clamp(3.5rem,6vw,5rem)]">
              {t("Je digitale", "Your digital")}<br /><span className="whitespace-nowrap text-ev-yellow">{t("aanspreekpunt.", "go-to.")}</span>
            </h1>
          </div>
          <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 items-center gap-6 text-center lg:mt-8 lg:grid-cols-2 lg:gap-x-16 lg:text-left">
            <div className="mx-auto w-full max-w-md lg:col-start-2 lg:row-start-1 lg:py-12">
            <div className="text-lg text-ev-lilac">
              <p className="font-display text-xl font-semibold leading-snug">{t("Ik denk mee. En ik maak het ook.", "I think it through. And I build it too.")}</p>
              <p className="mt-3 leading-relaxed">{t("Ik help kleine ondernemers en MKB met hun merk, website, app en AI. Ik ontwerp en bouw de oplossing en houd de regie. Voor een eerlijke prijs.", "I help small businesses and SMEs with their brand, website, app and AI. I design and build the solution and keep things on track. At a fair price.")}</p>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-ev-lilac">
              <span className="mb-3 block font-display text-xl font-semibold">{t("Ik ben Esther.", "I'm Esther.")}</span>
              {t("Jij hoeft nog niet te weten wat de beste oplossing is. Daar komen we samen achter.", "You don't need to know the best solution yet. We'll work that out together.")}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
              <Btn to="/kennismaken" variant="yellow" className="!border-0 bg-ev-lilac text-ev-grape">Plan een belletje</Btn>
              <Link to="/werk" className="inline-flex min-h-[48px] items-center gap-2 font-display font-semibold text-ev-lilac underline underline-offset-4">{t("Bekijk mijn werk", "See my work")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            </div>
            <div className="relative mx-auto w-full max-w-md translate-y-8 md:translate-y-12 lg:col-start-1 lg:row-start-1">
              <Star className="absolute -right-2 -top-5 z-10 h-16 w-16 text-ev-yellow md:h-20 md:w-20" />
              <div className="overflow-hidden rounded-[1.25rem] bg-ev-lilac">
                <img src={estherPhoto} alt={t("Esther Woerdman van Es Venture", "Esther Woerdman of Es Venture")} className="aspect-[4/5] w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="white" id="jouw-vraag" className="pt-16 md:pt-20">
        <Eyebrow className="text-ev-grape">{t("Begin bij jouw vraag", "Start with your question")}</Eyebrow>
        <H2 className="mt-4 max-w-3xl">{t("Waar loop jij tegenaan?", "What's getting in your way?")}</H2>
        <p className="mt-5 max-w-2xl text-lg">{t("Je hoeft je vraag niet in een dienst te passen. Kies wat je herkent en lees hoe ik met je mee zou denken.", "You don't need to fit your question into a service. Choose what sounds familiar and see how I'd think it through with you.")}</p>
        <div className="mt-9 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div role="group" aria-label={t("Kies jouw situatie", "Choose your situation")} className="flex flex-col gap-3">
            {situations.map((item, i) => (
              <button key={i} id={`situation-${i}`} type="button" aria-pressed={selectedSituation === i} aria-controls="situation-answer" onClick={() => setSelectedSituation(i)}
                className={cn("flex min-h-[88px] items-center justify-between gap-5 rounded-2xl border p-5 text-left font-display text-lg font-semibold transition-colors motion-reduce:transition-none md:p-6", selectedSituation === i ? "border-ev-lilac bg-ev-lilac text-ev-ink" : "border-ev-ink/15 bg-ev-white text-ev-ink hover:border-ev-grape hover:bg-ev-lilac/30")}>
                <span>{item.question}</span><ArrowRight className={cn("h-5 w-5 shrink-0 text-ev-grape transition-transform motion-reduce:transition-none", selectedSituation === i && "rotate-45")} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div id="situation-answer" role="region" aria-labelledby={`situation-${selectedSituation}`} aria-live="polite" aria-atomic="true" className="flex flex-col justify-between rounded-2xl bg-ev-yellow p-6 md:p-9">
            <div>
              <Eyebrow className="text-ev-grape">{t("Zo zou ik met je meedenken", "Here's how I'd think it through")}</Eyebrow>
              <h3 className="mt-5 font-display text-3xl font-semibold leading-tight ev-tight md:text-4xl">{situation.title}</h3>
              <p className="mt-5 text-lg leading-relaxed">{situation.answer}</p>
            </div>
            <div className="mt-8 border-t border-ev-ink/20 pt-5">
              <p className="text-sm">{t("Mijn eerste vraag aan jou:", "My first question for you:")}</p>
              <p className="mt-2 font-display text-xl font-semibold">{situation.start}</p>
            </div>
          </div>
        </div>
        <p className="mt-7 text-lg">{t("Staat jouw vraag er niet tussen?", "Don't see your question here?")} <Link to="/kennismaken" className="font-semibold text-ev-grape underline underline-offset-4">{t("Vertel het me gewoon.", "Just tell me about it.")}</Link></p>
      </Section>

      <Section tone="lilac" id="aanpak">
        <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow className="text-ev-grape">{t("Zo werk ik met je", "How I work with you")}</Eyebrow>
            <H2 className="mt-4">{t("Je vraag is het begin. Niet mijn dienstenlijst.", "Your question comes first. Not my list of services.")}</H2>
            <p className="mt-6 max-w-md font-display text-xl font-semibold leading-relaxed">{t("Ik wil niet zomaar iets voor je maken. Ik wil dat je ermee verder kunt.", "I don't just want to make something for you. I want it to help you move forward.")}</p>
          </div>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>{t("Stel: je belt omdat je een nieuwe website wilt. Dan wil ik eerst weten waarom. Wat lukt er nu niet? Wie wil je bereiken? En wat heb je al? Misschien heb je geen nieuwe site nodig, maar een duidelijker verhaal. Dat zeg ik dan ook.", "Say you call because you want a new website. First, I want to know why. What isn't working? Who do you want to reach? And what do you already have? Maybe you don't need a new site, just a clearer message. I'll tell you that too.")}</p>
            <p>{t("Samen kiezen we wat je echt verder helpt en wat past bij je budget. Ik maak concreet wat ik ga opleveren, wat het kost en wanneer het klaar is. Een vaste prijs vooraf, zodat jij weet waar je aan toe bent.", "Together, we choose what really helps and fits your budget. I spell out what I'll deliver, what it costs and when it'll be ready. A fixed price upfront, so you know where you stand.")}</p>
            <p>{t("Daarna ga ik ontwerpen en bouwen. Je kijkt onderweg mee en hoeft niet zelf achter verschillende mensen aan. Is er een specialist nodig? Dan betrek ik die erbij en houd ik de regie. Jij blijft met mij schakelen.", "Then I get to work designing and building. You see it take shape without having to chase different people. Need a specialist? I'll bring them in and keep things on track. You keep talking to me.")}</p>
            <p className="border-t border-ev-ink/20 pt-6 font-semibold">{t("Als het staat, laat ik je zien hoe je ermee werkt. Geen oplossing waar je voor elke aanpassing mij voor nodig hebt. Jij kunt zelf verder. En als er een volgende vraag is, weet je me te vinden.", "Once it's ready, I'll show you how to use it. Not a solution that needs me for every change. You can carry on yourself. And when the next question comes up, you know where to find me.")}</p>
          </div>
        </div>
      </Section>

      <Section tone="white" id="esther">
        <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-[1.25rem]">
            <img src={estherStudio} alt={t("Esther aan het werk in haar studio", "Esther at work in her studio")} loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <div>
            <Eyebrow className="text-ev-grape">{t("Wie je aan de lijn krijgt", "Who's on the other end")}</Eyebrow>
            <H2 className="mt-4">{t("Ik ben Esther. Aangenaam.", "I'm Esther. Nice to meet you.")}</H2>
            <p className="mt-6 max-w-2xl text-lg">{t("Jarenlang werkte ik tussen business en techniek aan digitale projecten bij grotere organisaties. Ik leerde de juiste vragen stellen, keuzes concreet maken en zorgen dat er ook echt iets komt te staan.", "For years, I worked between business and technology on digital projects at larger organisations. I learned to ask the right questions, make decisions concrete and get things delivered.")}</p>
            <p className="mt-4 max-w-2xl text-lg">{t("Die ervaring zet ik nu in voor kleine ondernemers en MKB. Niet als bureau, maar als iemand die met je meedenkt én bouwt. Direct contact, korte lijnen en een oplossing waar jij iets aan hebt.", "Now I bring that experience to small businesses and SMEs. Not as an agency, but as someone who thinks with you and builds. Direct contact and a solution that's useful to you.")}</p>
            <Link to="/over-mij" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-semibold underline underline-offset-4">{t("Meer over mij", "More about me")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
          </div>
        </div>
      </Section>

      <ClientRow />

      <Section tone="white" id="ventures">
        <H2>{t("Dit kan ik voor je maken.", "Here's what I can make for you.")}</H2>
        <p className="mt-4 max-w-2xl text-lg">{t("Van een merk dat bij je past tot een tool die je werk makkelijker maakt. Dit zijn de mogelijkheden, met een prijsindicatie. Wat jij nodig hebt, bepalen we samen.", "From a brand that fits you to a tool that makes work easier. Here are the possibilities, with an indication of price. We'll decide what you need together.")}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {ventureSummaries.map((v) => (
            <Link key={v.slug} to={v.path} className={cn("group flex min-h-[220px] flex-col justify-between gap-7 rounded-[1.25rem] border border-ev-ink/15 p-7 transition-colors hover:border-ev-ink/50 motion-reduce:transition-none", toneBg[v.tone])}>
              <p className="font-display text-4xl font-semibold ev-tight md:text-5xl">{v.name}.</p>
              <div>
                <p className="font-display text-lg font-semibold">{v.line[lang]}</p>
                <p className="mt-2 flex items-center justify-between gap-3 text-sm">
                  <span>{v.slug === "ai" ? `${getOffer(v.headlineOffer).label[lang]} ${offerLine(v.headlineOffer, lang)}` : offerLine(v.headlineOffer, lang)}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm font-semibold">{PRICE_NOTE[lang]}</p>
        <p className="mt-8 text-lg">
          {t(`Heb je al een website? Een eerlijke review met concrete verbeterpunten kost ${formatOffer(review, lang).replace(" vast", "")}.`, `Already have a website? An honest review with concrete improvements costs ${formatOffer(review, lang).replace(" fixed", "")}.`)}{" "}
          <Link to="/web#check" className="font-semibold text-ev-grape underline underline-offset-4">{t("Meer over de review", "More about the review")}</Link>
        </p>
      </Section>

      <Section tone="paper">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <H2 className="text-3xl md:text-4xl">{t("Zien wat ik maak?", "Want to see what I make?")}</H2>
            <p className="mt-3 text-lg">{t("Bekijk mijn werk voor andere ondernemers.", "Take a look at my work for other businesses.")}</p>
          </div>
          <Link to="/werk" className="inline-flex min-h-[48px] items-center gap-3 font-display text-lg font-semibold text-ev-grape underline underline-offset-4">{t("Bekijk mijn werk", "See my work")} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
      </Section>

      <Section tone="purple" className="relative overflow-hidden">
        <Star className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-ev-yellow opacity-30 md:h-72 md:w-72" />
        <div className="relative max-w-3xl">
          <H2 className="text-ev-lilac">{t("Je hoeft je vraag nog niet helemaal scherp te hebben.", "You don't need to have it all figured out.")}</H2>
          <p className="mt-6 max-w-xl text-lg text-ev-lilac">{t("Vertel waar je tegenaan loopt. Dan kijken we samen wat een goede volgende stap is.", "Tell me what's getting in your way. We'll work out a good next step together.")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Btn to="/kennismaken" variant="yellow" className="!border-0 bg-ev-lilac text-ev-grape">{t("Plan een belletje", "Book a call")}</Btn>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-[48px] items-center font-semibold text-ev-lilac underline underline-offset-4">{CONTACT_EMAIL}</a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
};

export default Index;

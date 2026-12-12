import { PageShell, H2, Section, Card, Star, useLang } from "@/components/site/Site";
import { ClientRow } from "@/components/site/ClientRow";
import estherPhoto from "@/assets/esther-phone.jpg";

const AboutPage = () => {
  const { t } = useLang();
  return (
    <PageShell tone="lilac" path="/over-mij"
      title={t("Over Esther Woerdman | Es Venture, Amsterdam", "About Esther Woerdman | Es Venture, Amsterdam")}
      description={t("Hoi, ik ben Esther. Je digitale aanspreekpunt voor je merk, website, app of AI. Zeven jaar ervaring in tech, nu direct voor ondernemers.", "Hi, I'm Esther. Your digital go-to for brand, website, app or AI. Seven years in tech, now working directly for entrepreneurs.")}
      cta={{ title: t("Zullen we kennismaken?", "Shall we meet?") }}>
      <section className="bg-ev-lilac pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <h1 className="font-display text-6xl font-semibold leading-[0.95] ev-tight md:text-8xl">{t("Hoi, ik ben Esther.", "Hi, I'm Esther.")}</h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">{t("Ik ben je digitale aanspreekpunt. Voor je merk, je website, je app of AI in je bedrijf. Ik denk met je mee en regel het van A tot Z.", "I'm your digital go-to. For your brand, your website, your app or AI in your business. I think along and handle it from A to Z.")}</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <Star className="absolute -right-6 -top-8 z-10 h-24 w-24 text-ev-purple" spin />
            <img src={estherPhoto} alt={t("Portret van Esther Woerdman", "Portrait of Esther Woerdman")} className="aspect-[4/5] w-full -rotate-2 rounded-[1.25rem] ev-border ev-shadow object-cover" />
          </div>
        </div>
      </section>
      <Section tone="white">
        <div className="grid gap-8 md:grid-cols-[0.6fr_1.4fr]">
          <H2>{t("Waar ik voor sta.", "What I stand for.")}</H2>
          <p className="text-xl">{t("Goed digitaal werk is niet alleen voor grote bedrijven met grote budgetten. Het hoort er voor iedereen te zijn. Daarom zoek ik altijd de route met de beste prijs-kwaliteitverhouding. Soms is dat iets nieuws bouwen. Soms is het slim verbeteren wat er al staat.", "Good digital work isn't only for big companies with big budgets. It should be there for everyone. So I always look for the route with the best value for money. Sometimes that's building something new. Sometimes it's smartly improving what's already there.")}</p>
        </div>
      </Section>
      <Section tone="paper">
        <H2>{t("Waarom ik.", "Why me.")}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[[t("Ik ken beide kanten.", "I know both sides."), t("Zeven jaar maakte ik digitale projecten waar binnen grotere organisaties: boekingssystemen, platforms, migraties. Nu werk ik direct voor jou.", "For seven years I delivered digital projects inside larger organisations: booking systems, platforms, migrations. Now I work directly for you."), "yellow"],
            [t("Ik vertaal jou.", "I translate you."), t("Naar een merk en website die laten zien wie je bent.", "Into a brand and website that show who you are."), "white"],
            [t("Flexibel en vol energie.", "Flexible and full of energy."), t("Ik denk mee als het schuurt en schakel snel.", "I think along when things get bumpy and move fast."), "lilac"],
            [t("Snel en betaalbaar.", "Fast and affordable."), t("Zonder groot traject. Je betaalt niet voor uren die niet nodig zijn.", "No big project. You don't pay for hours you don't need."), "white"]].map(([a, b, tone], i) => (
            <Card key={a} tone={tone as "white"} className={i % 2 ? "md:rotate-1" : ""}><h3 className="font-display text-2xl font-semibold ev-tight">{a}</h3><p className="mt-3">{b}</p></Card>
          ))}
        </div>
      </Section>
      <Section tone="white">
        <H2>{t("Hoe ik werk.", "How I work.")}</H2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {[[t("Eerlijk advies.", "Honest advice."), t("Ik zeg het ook als je iets niet nodig hebt.", "I'll tell you when you don't need something.")],
            [t("Klein en snel.", "Small and fast."), t("We beginnen met een gesprek en pakken eerst aan wat het meeste oplevert.", "We start with a talk and tackle what pays off most first.")],
            [t("Eén aanspreekpunt.", "One point of contact."), t("Fotograaf, developer of copywriter nodig? Die haal ik erbij.", "Need a photographer, developer or copywriter? I bring them in.")],
            [t("Ook na de livegang.", "After launch too."), t("Ik blijf je vaste sparringpartner op digitaal vlak.", "I stay your regular sparring partner on all things digital.")]].map(([a, b]) => (
            <li key={a} className="flex gap-4 rounded-[1.25rem] ev-border p-6"><Star className="h-7 w-7 shrink-0 text-ev-grape" /><p className="text-lg"><strong className="font-display">{a}</strong> {b}</p></li>
          ))}
        </ul>
      </Section>
      <ClientRow />
    </PageShell>
  );
};
export default AboutPage;

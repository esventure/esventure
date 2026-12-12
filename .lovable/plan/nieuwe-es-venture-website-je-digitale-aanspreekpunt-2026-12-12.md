# Nieuwe Es Venture-website: je digitale aanspreekpunt

Je prompt en het PDF-ontwerp zijn de nieuwe basis. De kleuren en fonts blijven zoals we ze hebben: paars #BF5AF2, geel #EDF0A3, lila #F4D9FF, inkt #121212, papier #F6F5F1, donkerpaars #8B2DBF alleen voor kleine tekst. Koppen in Poppins 600, tekst in Nunito Sans. Geen oranje meer in de site zelf. NL blijft de standaard en EN blijft beschikbaar.

## Logo, favicon en brandguide
Ik gebruik je nieuwe logobestanden en de brandguide als basis:
- In de header op licht staat het primaire logo: wit met de lijnster op een paars vlak, of de versie voor op paars. Op paars staat de witte variant.
- In de footer staat het witte logo op paars.
- Het favicon en het app-icoon komen uit je nieuwe set, ook voor het icoon op het beginscherm van een telefoon.
- De variant met de paarse ster op geel is een speels accent. De feestelijke sterrenhemel gebruik ik alleen voor bijzondere momenten, zoals het bedankscherm van Kennismaken.
- De brandguide noemt alleen Poppins. Nunito Sans blijft de lettertekst, zoals je eerder koos.

## Stijl
Een bold studio-look: dikke inktranden van 3px, ronde pill-knoppen, harde schaduwen, blokken in een mozaïek, licht gedraaide foto's en kaarten. De vierpuntige ster uit het logo komt overal terug en draait soms langzaam. Bewegingen zijn subtiel en staan uit voor wie minder beweging wil.

## Oplevering per pagina (jij kijkt na elke stap mee)

1. **Basis**: header met pill-links (Brand, Web, App, AI, Werk, Over mij) en de knop "Plan een kennismaking", die paars is op geel en geel op paars. Op mobiel een menuknop. Verder een "Bekijk ook"-rij met de andere drie Ventures, een grote paarse slot-CTA met een gele knop en je mailadres, en een footer met het witte logo, alle links, LinkedIn, Instagram, Privacy en "© Es Venture 2026 · Amsterdam".
2. **Home**: gele hero "Je digitale aanspreekpunt." met een gedraaide fotoplek en de ster, een schuine paarse band "Brand · Web · App · AI", de rij "Eerder gewerkt voor teams bij", het mozaïek met de vier Ventures (vanafprijs en doorlooptijd), een regel over de websitereview van €195, vier stappen werkwijze, polaroid-cases (Dennis Gerrits, ANIQ Design, HAP), "Korte lijnen. Groot betrokken." en de CTA.
3. **Brand**: een merkbouwer waarin je je bedrijfsnaam typt en Warm, Strak of Speels kiest. De pagina toont dan live vijf hoofdstukken: Kern, Logo, Kleur en letters, Toon en een echt brandbook om door te bladeren (Dennis en Ingrid). Daarna Basis en Compleet, Zo werk ik, prijzen, Bekijk ook en de CTA.
4. **Web**: paarse hero "Jij, precies in beeld." met de keuze "Ik heb nog niets" of "Ik heb al een ontwerp". Bij "Ik heb nog niets" wisselen drie voorbeeldsites in een browservenster. Bij "Ik heb al een ontwerp" schuif je het ontwerp over de gebouwde site (ANIQ). Verder een voor-en-na-schuifje, "Check je site" (een voorbeeldmelding met een link naar de review), het mozaïek Onepager en Website, een grid met gebouwde sites, prijzen en de CTA.
5. **App**: lila hero "Van schets naar scherm." met een telefoon die wisselt tussen Schets, Ontwerp en App. Dan "Zo ontstond HAP" in vijf klikbare stappen en tegels met mini-voorbeelden, waaronder een tikbare stempelkaart "Koffiebar [jouw naam]" met reset. Verder webapp en app in de stores naast elkaar met de tip, wat je krijgt, prijzen en de CTA "Bespreek je idee".
6. **AI**: gele hero met een bewegende inbox waarin mails labels krijgen. Dan "Kies een klus" met zes klussen: de knop "Laat AI het doen" streept de handmatige stappen door en laat de AI-stappen verschijnen. Daarna een weekrooster met schuifjes en een knop Zonder AI / Met AI, plus een rekenvoorbeeld in uren per jaar. Daarbij staat duidelijk de aanname: 46 werkweken en AI neemt een derde over. Verder vier klikbare stappen met prijs, geen lock-in, ervaring, drie vragen in een uitklaplijst en de CTA "Plan een AI-check". Overal staat de regel dat het voorbeelden zijn en dat jij of je team altijd checkt.
7. **Werk**: filter op Alles, Brand, Web of App, met vijf cases. Per case staat wat de klant wilde, wat jij deed en een link. Ik verzin geen resultaten.
8. **Over mij**: "Hoi, ik ben Esther." met foto, waar je voor staat, waarom jij, hoe je werkt, de ervaringsrij en de CTA "Zullen we kennismaken?".
9. **Kennismaken**: drie klikvragen (waarmee, waar sta je, wanneer). Daarna volgt een kort advies met de passende prijzen, een knop om een moment te kiezen en je mailadres. De aanvraag komt net als nu bij jou binnen via esther@esventure.nl.

## Prijzen
Ik gebruik precies de tabel uit je prompt, overal met de regel "Alle prijzen exclusief btw. Na de kennismaking krijg je een vaste prijs." Er komt nergens een uurtarief op de site.

## Vindbaarheid en toegankelijkheid
Elke pagina krijgt een eigen title, omschrijving en hoofdkop met de zoekwoorden uit je prompt. Verder: gegevens voor Google als studio in Amsterdam, een bijgewerkte sitemap, alt-teksten, voldoende contrast, knoppen van minimaal 44px, alles bruikbaar met het toetsenbord en met je duim op mobiel.

## Punten waar ik bewust van je prompt afwijk
- In je missie staat "oplossingen". Dat staat op je lijst met woorden die je niet wilt. Ik schrijf het daarom anders, bijvoorbeeld "goed digitaal werk is er voor iedereen".
- Hosting blijft zoals nu, ook op Vercel. Alle tekst staat vooraf klaar voor Google en AI-zoekmachines.
- ANIQ Design en The School of Dutch Language staan nog niet in de site. Ze krijgen een fotoplek en een linkplek tot ik hun websiteadressen en beelden van je heb. Dennis, Ingrid en HAP krijgen hun echte beelden.
- "Check je site" doet geen echte meting. Het toont een duidelijk gelabelde voorbeeldmelding en verwijst naar de review van €195.
- De oude casepagina's en Start a project gaan op in Werk en Kennismaken. Oude adressen sturen door, zodat links blijven werken.

## Technische details
- Nieuwe vaste onderdelen: `SiteHeader` (variant per headerkleur), `SeeAlso`, `CtaBand`, `SiteFooter`, `Star`. Tokens voor lila, papier en donkerpaars komen in `index.css` en de Tailwind-config. De oranje token gaat weg uit de site (de styleguide wordt bijgewerkt).
- Elke Venture krijgt een eigen paginabestand (`BrandPage`, `WebPage`, `AppPage`, `AiPage`) in plaats van het gedeelde `VenturePage`-template. De regel in AGENTS.md wordt hierop aangepast. Prijzen blijven op één plek in `src/content/ventures.ts`, en zichtbare prijzen en JSON-LD worden daaruit afgeleid.
- De tests in `ventures.test.js` worden bijgewerkt naar de nieuwe prijstabel, inclusief Brand Compleet, Onepager, webapp, app in de stores en de AI-check van €495 vast. Er komt ook een test voor de AI-urenberekening (uren × mensen × 46 ÷ 3).
- Routes: `/`, `/brand`, `/web`, `/app`, `/ai`, `/werk`, `/over-mij`, `/kennismaken`, met doorverwijzingen vanaf `/ventures/*`, `/work/*` en `/start-project`. De vooraf klaargezette pagina's (SSG), de sitemap en llms.txt worden bijgewerkt.
- Kennismaken hergebruikt de bestaande veilige opslag en de mailmelding. Er komt geen nieuwe database-structuur bij.

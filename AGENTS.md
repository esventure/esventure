# Project architecture

- Each Venture has its own page under `src/pages/ventures/` with its own layout and interactive centrepiece, to show range; shared chrome (header, Bekijk ook, CTA, footer, PageShell SEO) lives in `src/components/site/Site.tsx`.

- All prices, lead times and the AI hours formula live in `src/content/ventures.ts` and are covered by `ventures.test.js`; cases live in `src/content/cases.ts`.
- Old URLs (/ventures/*, /work/*, /start-a-project) redirect to the new Dutch paths so shared links keep working.
- Public Venture offers store numeric amounts and starting-price flags in the bilingual content source; visible prices and structured data derive from those values to prevent mismatches.
- Unconfirmed case studies and demos are excluded; AI examples are hypothetical applications, not claimed client outcomes.
- Case screenshots and publication status are shared through `src/content/cases.ts`; never treat two page screenshots as a design-versus-build comparison.
- Scope calm homepage styling through PageShell's optional className and `.ev-home`; shared studio styling must remain unchanged on other pages.
- Shared decorative Star uses the original geometry from public/favicon.svg with currentColor, so brand marks remain consistent across pages.
- Keep the hero composition local to Index.tsx; its centred heading sits above the desktop photo-left/copy-right row, with copy and actions before the photo on mobile to avoid face overlays.
- Keep the homepage situation selector local to Index.tsx with bilingual copy and one selected answer; it illustrates Esther's thinking without collecting data or generating an assessment.
- Keep Vercel's Git integration connected but set git.deploymentEnabled to false in vercel.json, so saved changes do not automatically deploy.

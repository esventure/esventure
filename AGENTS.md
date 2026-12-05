# Project architecture

- Venture pages share `src/pages/VenturePage.tsx` and read bilingual content from `src/content/ventures.ts`, so layout changes stay consistent and content edits have one home.

- Homepage and Ventures overview share `VentureGrid`, keeping all four entry points equal and navigation consistent.
- Public Venture offers store numeric amounts and starting-price flags in the bilingual content source; visible prices and structured data derive from those values to prevent mismatches.
- Unconfirmed case studies and demos are excluded; AI examples are hypothetical applications, not claimed client outcomes.

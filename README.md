# AI HelpDesk
En porteføljeprototype utviklet med AI-assistanse. Prosjektet demonstrerer en kunnskapsbasert kundeserviceassistent på norsk, med en ekte skybasert AI-integrasjon når den er publisert.

## Hva den gjør
- Brukeren skriver inn et fiktivt kundespørsmål, eller velger et eksempel.
- Frontend sender en HTTP POST med JSON til `/api/ask`.
- Backend søker etter relevante artikler i en lokal, fiktiv kunnskapsbase.
- Cloudflare Workers AI genererer et kort svar med de valgte artiklene som kontekst.
- Brukeren ser svaret, kildegrunnlaget og den faktiske JSON-responsen.
- Spørsmål uten relevante artikler besvares uten AI-kall.
- Ingen e-post sendes, ingen kundesaker opprettes, og ingen refusjoner eller garantier avgjøres.

Kildegrunnlaget viser artiklene som ble gitt til AI-modellen, ikke en automatisk verifisering av at hver påstand er korrekt. AI kan hallusinere. Søket er enkel nøkkelordmatching, ikke embeddings eller vektorsøk.

## Teknologi
HTML, CSS, JavaScript, Cloudflare Workers, Workers AI (Google Gemma 4 26B A4B), HTTP og JSON.
Frontend og backend kjører på samme Cloudflare-adresse. Det betyr at ingen offentlig API-nøkkel er nødvendig, og PC-en din kan være avslått. GitHub brukes til å vise kildekoden og til automatisk publisering. Det er ikke nødvendig å aktivere GitHub Pages for dette prosjektet.

## Publisering: gratis Cloudflare Workers
1. Opprett en Cloudflare-konto på https://dash.cloudflare.com/sign-up. Behold Workers Free og ikke aktiver et betalt abonnement.
2. Kildekoden ligger i det offentlige GitHub-repositoryet `ai-deskhelp`. Last inn hele prosjektets innhold i roten (ikke en ekstra undermappe). 
3. Åpne Workers & Pages i Cloudflare: https://dash.cloudflare.com/.
4. Velg Create application, og importer GitHub-repoet. Gi Cloudflare kun tilgang til dette repoet dersom du får velge.
5. Bruk prosjektnavn `ai-helpdesk`, produksjonsbranch `main`, root directory `/` (repoets rot), la build command stå tom hvis mulig, og deploy command `npx wrangler deploy`. Wrangler leser `wrangler.jsonc`. Ikke legg til betalingskort eller aktiver Workers Paid.
6. Publiser og åpne Workerens egen `workers.dev`-adresse som Cloudflare viser.
7. Velg «Leveringstid» og trykk Send spørsmål. Kontroller at "AI-generert svar" vises, og trykk «Vis siste JSON-response». Kontroller deretter retur, passord, et spørsmål utenfor kunnskapsbasen og mobilvisning.

AI-bindingen og to rate-limit-bindinger defineres i Wrangler-konfigurasjonen. Ved eventuell deploy-feil, les byggeloggen før du endrer konfigurasjonen. Modelltilgjengelighet og gratisgrenser kan endres; kontroller gratisplanen og modellkatalogen før publisering. Dersom Cloudflare krever betaling, stopp.

## Kostnad og sikkerhet
- Gratisplanen gir 100 000 Worker-requests per dag og 10 000 AI Neurons per dag, i henhold til Cloudflare-dokumentasjonen lest 18. desember 2026. AI-kvoten er beregningsenheter, ikke antall spørsmål; gratis kvote er ikke ubegrenset.
- Når gratisgrensen nås, stoppes AI-kall. Ikke oppgrader til Workers Paid.
- Omtrentlig rate limiting: 4 AI-kall per minutt per IP-adresse og 12 per minutt per Cloudflare-lokasjon for demoen. Grensene er ikke globale, strikte garantier; IP kan deles av flere brukere.
- Begrenset spørsmålslengde og maks antall genererte tokens. Ingen hemmelige nøkler i repoet. Ingen egen lagring av chatlogger.
- Bruk bare oppdiktede testdata. En enkel filterregel fanger opp noen e-postadresser og lange nummerserier; den kan ikke garantere anonymisering.
- Offentlig demo er ikke et produksjonssystem, og skal ikke motta virkelige kundeopplysninger.

## Tester
Kjør `npm test` (Node.js 20+) fra repoets rot. Testene bruker en simulert AI-binding, og tester API-validering, treff og manglende treff, kilder, rate limits, kvotefeil, personopplysninger og statiske filer. Full live AI-test må utføres etter publisering. For lokal utvikling med Wrangler: `npm install`, deretter `npm run dev`. Bruk av ekte AI krever en aktiv Cloudflare-konto.

## Forklar prosjektet på jobbintervju
- **Request:** nettleseren sender en forespørsel til backend.
- **JSON:** et strukturert format for spørsmål og svar.
- **API:** avtalen om hvordan frontend kommuniserer med backend.
- **Prompt:** backend gir modellen en rolle, regelsett og relevant kunnskap.
- **Kildebasert svar:** modellen får utdrag fra kjente artikler, i stedet for å måtte gjette.
- **Rate limit:** backend reduserer misbruk og sparer gratis AI-kvote.

CV-formulering før live-test: «AI HelpDesk – prototype for kildebasert kundeservice, med HTTP/JSON-API, Cloudflare Workers AI-integrasjon og automatiserte tester. Utarbeidet med AI-assistanse. Publisering under arbeid.»
Etter verifisert publisering kan live demo-lenke legges til.

## Offisiell dokumentasjon
- https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers/ci-cd/builds/
- https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- https://developers.cloudflare.com/workers/static-assets/binding/

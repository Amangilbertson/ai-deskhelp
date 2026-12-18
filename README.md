# AI HelpDesk

**[Live demo](https://ai-deskhelp.amanmahammed06.workers.dev/)**

En fullstack-prototype for kunnskapsbasert kundeservice på norsk. Assistenten kombinerer et HTTP/JSON-API, en fiktiv kunnskapsbase og Cloudflare Workers AI for å formulere relevante svar. Prosjektet er utviklet med AI-assistanse.

## Funksjoner

- Spørsmål i et mobiltilpasset chatgrensesnitt med eksempelforespørsler.
- Nøkkelordbasert søk i en avgrenset kunnskapsbase.
- Svar generert med Google Gemma 4 via Workers AI, når AI-bindingen er konfigurert.
- Visning av kildegrunnlag og JSON-response.
- Validering av forespørsler, feilhåndtering og begrensning av API-bruk.

## Arkitektur

```text
Nettleser → POST /api/ask → Cloudflare Worker
                              ├─ Kunnskapsbase
                              └─ Workers AI
          ← JSON-response ←
```

Frontend og backend kjører på samme Cloudflare-adresse. AI-bindingen brukes på serversiden, uten hemmelige API-nøkler i frontend-koden.

| Komponent | Teknologi |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | JavaScript, Cloudflare Workers |
| AI | Workers AI, Google Gemma 4 |
| Dataformat | JSON |
| Kunnskapsbase | Lokale fiktive artikler |
| Testing | Node.js test runner |

## API

| Metode | Endepunkt | Formål |
| --- | --- | --- |
| GET | `/api/health` | Status for AI-binding |
| GET | `/api/knowledge` | Henter kunnskapsartikler |
| POST | `/api/ask` | Behandler et kundespørsmål |

Eksempel på JSON-request:

```json
{
  "question": "Hvor lang tid tar leveringen?"
}
```

## Lokal utvikling og testing

Krever Node.js 20 eller nyere.

```bash
npm install
npm test
npm run dev
```

De automatiserte API-testene bruker en simulert AI-binding. De dekker blant annet validering, kildegrunnlag, manglende treff, rate limiting og kvotefeil. Ekte AI-inferens krever en aktiv Cloudflare AI-binding. En manuell live-test av leveringsspørsmål ga HTTP 200, et kildebasert AI-svar og en JSON-response.

## Publisering

Prosjektet kan distribueres med Cloudflare Workers og Wrangler:

```bash
npx wrangler deploy
```

Konfigurasjonen ligger i `wrangler.jsonc`. Behold Workers Free dersom prosjektet skal kjøres uten betalt abonnement. Modelltilgjengelighet og gratisgrenser kan endres.

## Avgrensninger og personvern

- Kunnskapsbasen er fiktiv og søket er nøkkelordbasert.
- AI-genererte svar kan inneholde feil. Kildegrunnlaget viser artiklene modellen fikk tilgang til, ikke en verifisering av alle påstander.
- Demoen bruker ingen reelle kundedata og skal ikke benyttes til behandling av personopplysninger.
- Ingen e-post sendes, ingen kundesaker opprettes og ingen returkrav avgjøres automatisk.
- Rate limiting og svarlengde begrenser ressursbruk. Gratis AI-kvote kan når som helst bli oppbrukt.

## Dokumentasjon

- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)
- [Workers AI-priser](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
- [Rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

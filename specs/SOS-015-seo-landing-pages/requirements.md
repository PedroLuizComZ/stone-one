# SOS-015 — SEO Landing Pages · Requirements

Status: APPROVED 2026-10-13 (approved by Pedro)

The site has three pages — `/`, `/about`, `/contact` — and a solid SEO foundation under them:
`metadataBase`, a title template, hreflang alternates, OpenGraph, a `ProfessionalService` JSON-LD
carrying the Jundiaí address, `sitemap.ts`, `robots.ts` and Google Analytics. What it does not have
is content that answers a search.

Six services exist only as cards on the home page. Each of them is a query someone types. A card
cannot rank; a page can.

The goal stated by the owner is **brand visibility**, not leads this month. That changes what
"done" means: the measure is how often Stone One appears in a result, not how many people clicked.

## Definitions

- **Service page** — a page about one thing Stone One sells, written to answer a buying question.
- **Orphan page** — a page no other page links to. It is found late and treated as peripheral.
- **pt-only page** — a page that exists in Portuguese and has **no** English counterpart.
- **Impressions** — how often a site appeared in a search result, with or without a click. This is
  the brand-visibility number, and it lives in Google Search Console, not Analytics.

## Prerequisite — content the owner supplies (R0)

The introduction to rev 1 said "the copy already exists". That was wrong, and it hid the largest
piece of work in this delivery. The service cards carry roughly forty words each; R1 asks for
eight hundred, including real timeframes and an explicit "what is not included". Nobody can invent
those.

- **R0.1** — BEFORE a page is written THE owner SHALL supply, per service: two or three real
  examples of the problem in a customer's words; what a project typically includes and explicitly
  excludes; a realistic range for duration; and the four to six questions customers actually ask.
- **R0.2** — THE spec SHALL NOT proceed to writing a page whose inputs are missing. A page
  invented from the card is a page that says nothing, and it is worse than no page.

## Requirements

### R1 — Two service pages (AC-1)

- **R1.1** — THE site SHALL gain `/sistemas-sob-medida` and `/integracao-de-sistemas`.
- **R1.2** — EACH page SHALL carry, in this order: an H1 containing the term people search; the
  problem in the customer's words before any solution; what is included and what is not; how the
  work runs, with a real timeframe; a FAQ of four to six questions; and a closing call to action.
- **R1.3** — EACH page SHALL carry at least 800 words of real content. This is **our own ruler**,
  not a published rule: it is the length below which a page tends to say nothing a reader could not
  get from the card. It is a floor on substance, not a guarantee of ranking.
- **R1.4** — NO copy SHALL be hardcoded in the component; all text lives in the message files, as
  the rest of the site already does.
- **R1.5** — THE pages SHALL be **pt-only**. English doubles the writing for an audience the
  company does not currently serve.

### R2 — pt-only pages, end to end (AC-2)

Rev 1 only said the alternates must not advertise English. That left three visible ways to reach a
page that does not exist.

- **R2.1** — `pageAlternates` SHALL support a pt-only page, emitting a canonical and **no** `en`
  hreflang for it.
- **R2.2** — THE existing pages SHALL keep emitting exactly the alternates they emit today.
- **R2.3** — `/en/sistemas-sob-medida` and `/en/integracao-de-sistemas` SHALL answer **404**.
  Pages live under `src/app/[locale]/`, so without this they render in English with missing
  message keys — which is worse than a 404 for both the reader and the crawler.
- **R2.4** — THE `LanguageSwitcher` SHALL NOT offer English on a pt-only page. Today it links
  `usePathname()` in the other locale, so on these pages it would point at the 404 of R2.3.
  Hiding it is acceptable; linking to the English home is acceptable; leaving it is not.
- **R2.5** — NO navigation, footer or sitemap entry SHALL point at an English URL for a pt-only
  page.

### R3 — Structured data per page (AC-3)

- **R3.1** — EACH service page SHALL emit a `Service` schema naming the service, its provider and
  its `areaServed`, referencing the organisation by `@id`.
- **R3.2** — THE organisation JSON-LD SHALL gain an `@id` so R3.1 can reference it. This is an
  intentional change to `JsonLd.tsx`; rev 1's "unchanged" contradicted R3.1 and is withdrawn. No
  other field of it changes, and it keeps rendering on every page.
- **R3.3** — EACH service page SHALL emit a `FAQPage` schema built from the **same source** as the
  FAQ it renders. `src/components/FAQ/index.tsx` already does exactly this — one list of keys
  feeding both the markup and the schema — and that is the pattern to reuse, not a new one to
  invent. A FAQ in the schema that is not on the page is a guideline violation; a FAQ on the page
  that is not in the schema throws away the main reason to write the section.
- **R3.4** — THE emitted JSON-LD SHALL validate against Google's Rich Results test.

### R4 — Discoverable, not orphaned (AC-4)

- **R4.1** — `sitemap.ts` SHALL include the new pages with the pt-only shape of R2.1.
- **R4.2** — BOTH pages SHALL be reachable from the site navigation and the footer.
- **R4.3** — THE "Sistemas Personalizados" card on the home page SHALL link to
  `/sistemas-sob-medida`. The other five cards stay as they are.
- **R4.4** — `/integracao-de-sistemas` has **no card of its own** — the six cards are sites,
  systems, mobile, ai, design and support, and integration appears only inside the systems
  paragraph. It SHALL therefore be reached from the navigation, the footer, and a contextual link
  inside `/sistemas-sob-medida`, where it is the natural next question. **No new card is added**;
  see Non-goals.

### R5 — One voice (AC-5)

Rev 2 listed bare nouns — `orçamento`, `especialista`, `inovadoras` — and that was wrong in kind.
The brandbook forbids **four phrases**, not the words inside them:

> `solicite orçamento` · `somos especialistas` · `soluções inovadoras` · `transformação digital`

Banning the noun would make the pricing FAQ of R1.2 unwritable: "trabalhamos com orçamento sob
consulta" is the correct sentence, and it is not what the brandbook objects to. What it objects to
is the sales register — demanding a quote, claiming to be specialists, promising innovation.

| pattern                                                        | pt-BR | en  | where                                                                                 |
| -------------------------------------------------------------- | ----- | --- | ------------------------------------------------------------------------------------- |
| the CTA form — `Solicitar Orçamento`, `solicitar um orçamento` | 6     | 6   | Header, Hero, Pricing ×2, CtaSection, Footer, Metadata.contact, ContactPage, WhatsApp |
| the claim — `Somos especialistas`, `especialistas em`          | 3     | 2   | Metadata.about, AboutOne, AboutPage                                                   |
| the hype — `soluções digitais inovadoras`                      | 3     | 3   | AboutOne, Footer.tagline, AboutPage                                                   |

- **R5.1** — EVERY occurrence of a pattern in the table SHALL be replaced, in both locales. The
  CTA pattern SHALL match the **imperative** too: `ContactPage.description` says "solicite um
  orçamento", which is the brandbook's forbidden phrase word for word, and a pattern written only
  for "solicitar" lets it through.
- **R5.2** — THE noun `orçamento` SHALL remain permitted in prose. It is the right word for the
  pricing question every service page has to answer; only the CTA form is banned.
- **R5.3** — REPLACEMENTS SHALL use the voice the brand already enforces elsewhere. The brandbook
  supplies the closings: **"Vamos conversar."** and **"Vamos construir juntos."** — the CTA buttons
  take the first.
- **R5.4** — `WhatsApp.message` SHALL change too: it is copy the customer sends in the company's
  name, and it currently asks for a quote.
- **R5.5** — `AISection.cta` ("Fale com um especialista") is **kept**. It offers access to a
  person; it does not claim the company _is_ a specialist, which is what `somos especialistas`
  bans. Recorded as a decision so the next reader does not re-litigate it — flip it if you
  disagree, it is one string.
- **R5.6** — `soluções digitais inovadoras` does **not** literally contain `soluções inovadoras`
  — the word `digitais` splits it, so the brandbook's own substring check would pass it. It is
  banned here anyway: it is the same claim wearing one extra word.

### R6 — Measuring visibility (AC-6)

- **R6.1** — THE site SHALL be verified in Google Search Console.
- **R6.2** — VERIFICATION SHALL be done by **DNS**, which needs no code and covers the apex and
  `www` together. IF a meta tag is used instead, the token SHALL come from an environment
  variable, never committed.
- **R6.3** — COMPLETING the verification inside Google's console is the **owner's step**. This
  spec delivers the mechanism and the sitemap; it does not claim the verification.

### R7 — Something to verify with (AC-7)

- **R7.1** — THE repository has no test runner — `package.json` has only `dev`, `build`, `start`
  and `lint`. E1, E4, E5 and E6 cannot be checked without one, so **adding a minimal runner is in
  scope**.
- **R7.2** — THE setup SHALL stay minimal: enough to assert on message files, the sitemap and
  rendered metadata. This spec does not introduce a testing culture to the site; it introduces the
  checks its own edge cases require.

## Edge cases (must be tested)

- **E1** — `/about` and `/contact` emit the same metadata and alternates they emit today.
- **E2** — A pt-only page emits a canonical and **no** `en` alternate.
- **E3** — `/en/sistemas-sob-medida` answers 404 (R2.3).
- **E4** — On a pt-only page the `LanguageSwitcher` offers no link to that page in English (R2.4).
- **E5** — The FAQ rendered on the page and the FAQ in the `FAQPage` schema contain the same
  questions and answers, because they are built from one source. _Structural, not tested: proving
  it needs a render with a next-intl provider, which is not the minimal runner R7.2 allows. The
  single array is the guarantee and R3.4 confirms the output (design, D9)._
- **E6** — No **pattern** from the R5 table remains in either message file. The bare noun
  `orçamento` is allowed and SHALL NOT fail this test (R5.2).
- **E7** — The sitemap lists every page that exists and no page that does not, and no English URL
  for a pt-only page.
- **E8** — `next build` passes and `next lint` is clean.

## Non-goals

- **A new service card for integration.** It would mean redesigning the home grid, and R4.4 gives
  the page three ways in without it. If the card is wanted later, it is a decision about the home
  page, not about this spec.
- Local pages for Jundiaí and the region. Next spec.
- **Google Business Profile** — out of scope only because it needs **no code at all**. It is the
  highest return available for local visibility and the owner can create it today, in parallel.
- The article layer built from the Instagram topics. Next spec.
- The remaining four service pages. Two written well beat six written thin.
- Rewriting the home page. This spec adds pages, links one card, and fixes vocabulary.
- Any promise about ranking. What a spec can deliver is pages worth ranking and a way to see
  whether they do.

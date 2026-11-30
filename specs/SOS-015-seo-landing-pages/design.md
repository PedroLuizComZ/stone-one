# SOS-015 — SEO Landing Pages · Design

Status: APPROVED 2026-10-13 (approved by Pedro)

Requirements: `./requirements.md`

## Overview

Three facts about the current code shape the whole design.

1. `localePrefix` is `as-needed`: pt-BR lives at the bare path, English at `/en/…`.
2. The catch-all `[locale]/[...rest]/page.tsx` already answers 404 — but it will **not** catch
   `/en/sistemas-sob-medida`, because that URL matches `[locale]/sistemas-sob-medida` perfectly.
   English is `[locale]`. Without an explicit guard the page renders in English with missing
   message keys.
3. `FAQ/index.tsx` already builds its markup and its `FAQPage` schema from one list of keys. The
   pattern R3.3 asks for exists; it needs extracting, not inventing.

The spine of the design is a **single route table**. Which paths exist, and which are pt-only, is
decided in one place and read by everything that could otherwise disagree: the sitemap, the
alternates and the language switcher.

## Decisions

### D1 — One route table (satisfies R2.1, R2.5, R4.1, E7)

`src/lib/seo.ts` gains the table and everything derives from it:

```ts
export interface SiteRoute {
  path: string; // "" | "/about" | "/sistemas-sob-medida"
  ptOnly?: boolean;
}

export const SITE_ROUTES: SiteRoute[] = [
  { path: "" },
  { path: "/about" },
  { path: "/contact" },
  { path: "/sistemas-sob-medida", ptOnly: true },
  { path: "/integracao-de-sistemas", ptOnly: true },
];
```

Today `sitemap.ts` keeps its own `paths` array and `pageAlternates` takes a path with no knowledge
of whether English exists. Three consumers each holding their own opinion is how a sitemap ends up
listing a URL the alternates deny and the switcher links anyway. One table, three readers.

### D2 — pt-only is enforced in the page, not inferred (satisfies R2.3, E3)

Each pt-only page opens with:

```ts
if (locale !== routing.defaultLocale) notFound();
```

The same guard opens `generateMetadata`. It runs **before** the component, so without it every
`/en/…` request calls `getTranslations` on a namespace `en.json` does not have, filling the log
with next-intl errors before the 404 it was going to produce anyway.

`generateStaticParams` on the page can narrow the build to pt-BR, but it does not stop a request:
`dynamicParams` still renders `/en/…`. The explicit `notFound()` is what makes R2.3 true for a
visitor and a crawler alike, and it is one line at the top of each export.

### D3 — Alternates read the table (satisfies R2.1, R2.2, E1, E2)

`pageAlternates(locale, path)` keeps its signature and looks the path up:

- a pt-only route returns `{ canonical: ptUrl }` with **no** `languages`
- every other route returns exactly what it returns today

Keeping the signature is deliberate: `/about` and `/contact` call it unchanged, which is what makes
E1 cheap to hold. An unknown path falls back to today's behaviour rather than throwing — a missing
table entry should not take the site down.

### D4 — The switcher asks the table (satisfies R2.4, E4)

`LanguageSwitcher` links `usePathname()` in the other locale. On a pt-only page that is a visible
link to the 404 of D2.

It gains one check: if the current path is pt-only, **render nothing**. Hiding beats linking to the
English home — a toggle that silently sends you somewhere else is worse than a toggle that is not
there. It is a client component and `usePathname()` already gives it the unprefixed path, so the
lookup is local and needs no new plumbing.

### D5 — One FAQ, two outputs (satisfies R3.3, E5)

`FAQ/index.tsx` is generalised into a `FaqSection` taking a namespace and a list of keys, and
emitting both the accordion and the `FAQPage` JSON-LD from that one list — which is what it already
does for the home page's `FAQ` namespace.

The home page keeps its current behaviour by passing `FAQ` and its seven keys. Each service page
passes its own namespace. The guarantee R3.3 asks for is then structural: there is no way to add a
question to the schema without adding it to the page, because there is one array.

### D6 — Service schema, referencing the organisation (satisfies R3.1, R3.2, R3.4)

`JsonLd.tsx` gains `"@id": `${SITE_URL}/#organization`` on the organisation object. Nothing else
about it changes and it keeps rendering globally.

A new `ServiceJsonLd` component takes the service name, description and `areaServed`, and sets
`provider: { "@id": `${SITE_URL}/#organization` }`. Referencing by `@id` rather than repeating the
organisation inline keeps one description of the company in the graph; duplicating it is how the
two drift apart after the first address change.

### D7 — Vocabulary, as a replacement table (satisfies R5)

The R5 table is the work list, and after rev 3 it holds **patterns, not nouns**: the CTA form, the
`somos especialistas` claim and the `soluções digitais inovadoras` hype. The bare noun `orçamento`
stays legal, which is what lets each service page answer "quanto custa" in the only word that fits.

The CTA buttons take **"Vamos conversar."** (en: "Let's talk."). The remaining prose is rewritten
per occurrence — these are sentences, not tokens, and a blind find-and-replace would leave
sentences like "Entre em contato para Vamos conversar." The test of E6 is the guard that the pass
was complete; the writing is per line.

### D8 — Search Console by DNS (satisfies R6)

DNS verification needs no code, covers the apex and `www` in one property, and survives a hosting
change. The repository therefore gains **no verification artefact** — only a note in the README
recording which method was used and that the sitemap is submitted at `/sitemap.xml`.

If a meta tag is ever preferred, it reads `process.env.GOOGLE_SITE_VERIFICATION` through Next's
`verification.google` metadata field, and the token is never committed.

The owner's step needs one piece of information this design cannot supply: **where the DNS for
`stoneoneti.com` is hosted** — the registrar, or Cloudflare, or the hosting panel — because that is
where the TXT record goes. The task that asks for the verification asks for that first.

### D9 — A minimal runner (satisfies R7)

Vitest, because it needs no extra config to read TypeScript in this project and the assertions are
plain data checks:

| test       | asserts                                                                            |
| ---------- | ---------------------------------------------------------------------------------- |
| messages   | no term from the R5 table remains, in either locale (E6)                           |
| routes     | the sitemap lists exactly `SITE_ROUTES`, with no `en` URL for a pt-only route (E7) |
| alternates | a pt-only path has no `languages`; `/about` is unchanged (E1, E2)                  |
| routes×fs  | every route in the table has a `page.tsx`, and every page is in the table (E7)     |

**E5 has no test, by decision.** Proving that the markup and the schema come from one array means
rendering the component with a next-intl provider and React Testing Library — which is not a plain
data check and contradicts "minimal runner". The guarantee is instead **structural**: `FaqSection`
takes one array and emits both, so there is no code path that adds a question to one and not the
other. R3.4's Rich Results check is what confirms the output is valid. Recorded here so nobody
later reads E5 as an untested requirement by accident.

The `routes×fs` test closes the other half of E7: the sitemap matching the table proves they agree
with each other, not that either agrees with the filesystem. Asserting both directions against
`src/app/[locale]/` is cheap and catches the page that was created and never registered.

`next build` and `next lint` cover E8. E3 and E4 are behavioural and are checked in the live QA
task rather than mocked — a test that renders Next's routing to prove a 404 costs more than it
proves.

### D10 — Links, filtered by the same table (satisfies R4)

R4 had no decision in rev 1 of this design. It is not trivial: the header menu is a local array of
three items inside `Header/index.tsx`, the `Feature` type carries no `href`, and R2.5 forbids
showing a pt-only page in the English menu or footer.

Three changes, all reading `SITE_ROUTES` from D1:

- **Menu and footer** gain the two pages and **filter by locale**: an entry whose route is
  `ptOnly` renders only when the active locale is pt-BR. `Header` is already a client component
  with `useLocale()`, and `Footer` can take the locale the same way. Keeping one list filtered
  beats two lists per locale, which drift the first time someone adds a page to only one of them.
- **`Feature` gains `href?: string`.** The systems card renders as a link when it has one and
  stays a plain card when it does not — so the other five are untouched, and the type change is
  additive. This is the whole of R4.3; no grid, layout or copy changes.
- **The contextual link** of R4.4 lives in the body of `/sistemas-sob-medida`, in the section that
  explains what a custom system has to talk to. It is a sentence with a link, authored in the
  message file like the rest of the copy — not a component.

`/integracao-de-sistemas` therefore has three ways in and still no card, which is what R4.4 asked
for and what keeps the home page out of this spec.

## Content model

Each page's copy is one namespace in `src/messages/pt-BR.json`, mirroring the page order of R1.2:

```
SistemasSobMedida: {
  metaTitle, metaDescription,
  h1, problem1, problem2, problem3,
  included1..included5, excluded1..excluded3,
  how1Title, how1Text, how2Title, how2Text, how3Title, how3Text,
  timeframe,
  q1..q6, a1..a6,
  ctaText, ctaLabel
}
```

Flat numbered keys rather than arrays, because that is what the rest of the file already does
(`item1Title`, `q1..q7`) and because `t()` does not read arrays — only `t.raw` does, which would
make these namespaces the only ones in the project needing a different accessor.

`en.json` gains nothing for these namespaces. The pages never read them in English (D2), so an
empty English side is correct rather than incomplete.

## Risks

- **The content is the critical path.** R0 makes the inputs a prerequisite, and nothing in this
  design removes that: the code can be finished in a day and the pages still not exist, because
  what they need is eight hundred words each that only the owner can source.
- **`localePrefix: "as-needed"` plus a hard 404.** Someone linking `/en/sistemas-sob-medida` from
  outside gets a dead end rather than a fallback. That is the intended trade (R2.3), but it is a
  real behaviour change and the live QA should confirm the 404 is the styled `not-found`, not a
  stack trace.
- **One table, many readers.** D1 is only a safeguard while every reader uses it. The routes test
  of D9 exists to fail the moment the sitemap grows a path the table does not have.
- **A test runner in a repo with none.** Four small test files will not create a testing habit, and
  the next feature will arrive with no tests. That is acceptable here — the runner exists to check
  this spec's edge cases, not to change how the site is built.

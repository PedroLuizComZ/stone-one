# SOS-015 — SEO Landing Pages · Tasks

Status: APPROVED 2026-10-13 (approved by Pedro)

Requirements: `./requirements.md` · Design: `./design.md`

This repository has no test runner and no spec history; T1 creates the first. Tasks are still
RED → GREEN → REFACTOR where a test exists, and build-and-look where one does not.

**The invariant that governs the order:** `/`, `/about` and `/contact` must emit the metadata and
alternates they emit today, at every green state (E1). T1 writes that regression guard **before**
anything touches `lib/seo.ts`, so every later task is measured against it rather than hoping.

**Two tasks are blocked on someone other than the developer.** T10 cannot start without the
content inputs of R0, and T11 cannot finish without the owner acting in Google's console. Both say
so where they sit; neither blocks the rest.

- [x] **T0 — The owner delivers the R0 inputs** — **DONE 2026-10-13**
      Per service: the problem in two or three customers' own words; what a project includes and
      explicitly excludes; a realistic duration range; and the four to six questions customers
      actually ask. T10 cannot start without these and they are the longest lead time in the
      spec — which is why this is a line with a checkbox and not a paragraph inside T10.
      Everything from T1 to T9 runs in parallel with it.
      **2026-10-13** — the owner did not have the material and asked for help, so
      `content-inputs.md` holds a draft and two facts settled with him that change R1.3:
      (a) **no sentence came from a real customer** — every one was written by him for the
      Instagram posts, so they go on the page as description in the third person, never as a
      quote, a testimonial or "nossos clientes dizem"; (b) **there is no case study and none will
      be invented** — a fabricated client case published as real is misleading advertising under
      CDC art. 37 and collapses on the first "which client was that?". PARTE 3 of
      `content-inputs.md` replaces it with a reader-facing calculation drawn from post 05, which
      is concrete, numeric and needs no client.
      _Closed the same day:_ the owner picked "first usable delivery in 4 to 6 weeks" for custom
      systems — asking for the estimate to be labelled an estimate, which became the argument
      rather than a disclaimer — and the two-tier figure for integration (2–4 weeks with a
      documented API, 6+ for a legacy ERP without one). He had no view on the exclusions and
      delegated them; they were decided on the rule that **excluding is the safe direction**, and
      that the exclusion list may not smuggle in a promise (which is why "suporte 24×7 — o padrão
      é horário comercial" became just "suporte 24×7").

- [x] **T1 — A runner, and the regression guard** (D9; R7, E1, E8)
      Vitest with the smallest config that reads this project's TypeScript. One test file:
      **`pageAlternates` for `""`, `/about` and `/contact`, in both locales**, snapshotted
      **before** any change to `lib/seo.ts`. That snapshot is the contract the whole spec is held
      to. `npm test` joins `build` and `lint` as the gate.
      _Not `generateMetadata`:_ it calls `getTranslations`, which resolves its config through the
      `next-intl/config` alias that `createNextIntlPlugin` creates at build time. Vitest has no
      such alias, so the call fails before the first assert — and T1 is the foundation, so that is
      an hour lost on day one. Aliasing `next-intl/config` to `src/i18n/request.ts` would work and
      would stop being a minimal config. Alternates are what this spec actually changes; the title
      and description are touched by no task, so snapshotting them would guard nothing.

- [x] **T2 — The route table** (D1, D3; R2.1, R2.2, E2)
      `SITE_ROUTES` in `src/lib/seo.ts` with `path` and `ptOnly`. `pageAlternates` keeps its
      signature and looks the path up: a pt-only route returns a canonical and **no** `languages`;
      everything else returns what it returns today; an unknown path falls back to today's shape
      rather than throwing. Spec asserts both branches, and T1's snapshot must still pass
      untouched — that is the point of writing it first.

- [x] **T3 — Sitemap and filesystem agree** (D1, D9; R4.1, E7)
      `sitemap.ts` derives from `SITE_ROUTES` instead of its own `paths` array, emitting no `en`
      URL for a pt-only route. Plus the `routes×fs` test: every route has a
      `src/app/[locale]<path>/page.tsx` and every such page is in the table. Sitemap matching the
      table only proves they agree with each other; this is the half that catches a page nobody
      registered.

- [x] **T4 — The two pages, guarded** (D2; R1.1, R2.3, E3)
      `src/app/[locale]/sistemas-sob-medida/page.tsx` and `…/integracao-de-sistemas/page.tsx`,
      following the `/about` pattern. **Both `generateMetadata` and the component open with
      `if (locale !== routing.defaultLocale) notFound()`** — the metadata guard matters because it
      runs first, and without it every `/en/…` request calls `getTranslations` on a namespace
      `en.json` does not have and floods the log before the 404 it was always going to give.
      Structure only at this stage; the words arrive in T10.

- [x] **T5 — The switcher stops lying** (D4; R2.4, E4)
      `LanguageSwitcher` renders nothing when the current path is pt-only in `SITE_ROUTES`. It
      already has `usePathname()` from next-intl, which gives the unprefixed path, so the lookup
      is local. Hiding beats linking to the English home: a toggle that silently sends you
      somewhere else is worse than a toggle that is not there.

- [x] **T6 — One FAQ, two outputs** (D5; R3.3, E5)
      Generalise `FAQ/index.tsx` into a `FaqSection` taking a namespace and a key list, emitting
      the accordion and the `FAQPage` JSON-LD from that one list — which is what it already does
      for the home page. The home page passes `FAQ` and its seven keys and renders identically.
      _E5 has no test by decision (design, D9): the guarantee is structural, and R3.4 confirms the
      output._

- [x] **T7 — Service schema** (D6; R3.1, R3.2, R3.4)
      `JsonLd.tsx` gains `"@id": "${SITE_URL}/#organization"` on the organisation and changes in
      no other way. New `ServiceJsonLd` takes name, description and `areaServed` and sets
      `provider: { "@id": … }`. Referencing rather than repeating keeps one description of the
      company in the graph.

- [x] **T8 — Three ways in** (D10; R4.2, R4.3, R4.4, R2.5)
      Header menu and Footer links read `SITE_ROUTES` and **filter by locale**, so a `ptOnly`
      entry never appears in English. `Feature` gains `href?: string`; the "Sistemas
      Personalizados" card renders as a link, the other five are untouched. The contextual link to
      `/integracao-de-sistemas` goes in the body copy of `/sistemas-sob-medida`, authored in the
      message file.
      _Done:_ the live check caught the Features card linking `/en/sistemas-sob-medida` — a 404 by
      design — from the English home. The Header and Footer filtered by locale; the card did not.
      The rule moved into `isLinkableIn(locale, path)` in `seo.ts`, which all three now call, with
      unit tests covering both locales.

- [x] **T9 — One voice** (D7; R5, E6)
      Replace every **pattern** in the R5 table, in both locales, per occurrence — these are
      sentences, not tokens, and a blind replace produces "Entre em contato para Vamos conversar."
      CTA buttons take "Vamos conversar." / "Let's talk.". `WhatsApp.message` included.
      The E6 test lands in this task: it must go red against today's files and green when the pass
      is done, and it must **not** flag the bare noun `orçamento` (R5.2) — assert that explicitly,
      or the next person reintroduces the over-reach rev 2 had.

- [x] **T10 — The words** (R0, R1.2, R1.3)
      Write both pages into `src/messages/pt-BR.json` using the flat numbered keys of the design's
      content model. Cannot start before R0.1 delivers, per service: the problem in a customer's
      words, what is and is not included, a realistic duration, and the four to six questions
      customers actually ask. A page invented from the card is worse than no page (R0.2), so this
      task waits rather than guesses. It is the largest piece of the delivery.

- [x] **T11 — Search Console** (D8; R6) — **DONE 2026-11-30** by the owner: domain property verified by DNS
      TXT on Vercel, `sitemap.xml` submitted, indexing requested for both service pages and `/contato`.
      Keep the TXT record — removing it un-verifies the property. Originally: **needs the owner** · passo a passo em
      `./search-console.md`, com o dado que faltava em D8: o DNS de stoneoneti.com é da **Vercel**
      (`ns1/ns2.vercel-dns.com`), então o TXT entra no painel da Vercel e não no registrador.
      Verify by DNS: no code, covers apex and `www`, survives a hosting change. First find **where
      the DNS for `stoneoneti.com` is hosted** — registrar, Cloudflare, or hosting panel — because
      that is where the TXT goes. The repository gains only a README note recording the method and
      that the sitemap is submitted at `/sitemap.xml`. Completing it inside Google's console is
      the owner's step and this task does not claim it.

- [x] **T12 — Quality pass**: `next build`, `next lint`, `npm test` all clean.

- [x] **T13 — Live QA** — **DONE 2026-11-30** on www.stoneoneti.com: sitemap 8 URLs, both pages 200 with
      Service + FAQPage JSON-LD, canonical on the apex and no `en` hreflang, `/en/…` gives the styled 404,
      no switcher on the service pages. Rich Results test still to run by hand. The same pass found and
      fixed a site-wide client crash on navigation (Chrome's `scrollTo()` now returns a Promise).
      : with the site running, confirm what no test covers —
      `/en/sistemas-sob-medida` returns the **styled** 404 and not a stack trace (design, Risks);
      the language switcher is absent on both new pages and present everywhere else; the English
      menu and footer show neither page; both pages' JSON-LD passes Google's Rich Results test
      (R3.4); and the pages read as Stone One — same voice as the Instagram, which is the reason
      R5 is in this spec at all.

## Out of scope, recorded

**Google Business Profile.** It needs no code, which is the only reason it is not a task here, and
it is the highest-return item available for local visibility. It can be created today, in
parallel, by the owner — and if it is, T13 is a good moment to check the profile and the site
agree on name, address and services.

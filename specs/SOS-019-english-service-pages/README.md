# SOS-019 — The service pages in English

Status: IMPLEMENTED 2026-12-04, awaiting Pedro's review of the copy and the go-ahead to deploy.
Asked by Pedro in chat after seeing a lot of US traffic in the analytics.

## Why

SOS-015 made `/sistemas-sob-medida` and `/integracao-de-sistemas` Portuguese only. US visits are now
a large share of the traffic. Part of that is probably bots (new sites get crawler and datacenter
hits from the US), but pages in English cost little and give real US visitors something to read.

## What changed

| page                  | Portuguese (unchanged)    | English (new)                       |
| --------------------- | ------------------------- | ----------------------------------- |
| custom software       | `/sistemas-sob-medida`    | `/en/custom-software-development`   |
| systems integration   | `/integracao-de-sistemas` | `/en/systems-integration`           |

- **R1** — `SiteRoute` gains an optional `en` slug (the mirror of SOS-018's `pt`). `publicUrl`,
  `localizedPathnames`, the sitemap and hreflang read it, so they cannot disagree.
- **R2** — the two routes lose `ptOnly`: the pages render in English, the header, footer and home
  "Custom Systems" card link them in English, and the language switcher shows on them. The
  `ptOnly` mechanism stays for a future Portuguese-only page.
- **R3** — the copy is adapted, not literal: no "Jundiaí e região"; "nearshore software house from
  Brazil" plus "business hours that overlap the US workday" instead; Brazilian examples swapped for
  US ones (invoicing/payroll, phone tree, `month-end_v2.xlsx`). Same claims, same numbers, same
  no-price rule as the Portuguese pages.
- **R4** — the Service JSON-LD uses the page's own URL; `areaServed` is Jundiaí in Portuguese and
  the United States in English (the organisation already lists `BR` and `US`).
- **R5** — the calculator formats numbers in the page's locale (it was hard-coded `pt-BR`).
- **R6** — `/en/sistemas-sob-medida` redirects to the English slug (next-intl). `/llms.txt` stays
  Portuguese.

## Checked

- 52 tests green (pt-only tests replaced by SOS-019 ones); `tsc`, lint, build clean.
- Local server: both English URLs 200, `lang="en"`, canonical and hreflang pairs right, Service
  JSON-LD with the English URL; sitemap has 10 URLs; `/en` links both pages; no console errors.

## For Pedro to confirm

- "We work remotely, with business hours that overlap the US workday" — true, and are calls in
  English OK? If not, drop the sentence.

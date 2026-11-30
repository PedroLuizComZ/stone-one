# SOS-018 — Portuguese URLs in Portuguese

Status: APPROVED and IMPLEMENTED 2026-11-30 (approved by Pedro in chat). Small enough that
requirements, design and tasks live in this one file.

## Why

The Portuguese site served `/contact` and `/about` — English words on a Portuguese page — while the
SOS-015 service pages were already `/sistemas-sob-medida` and `/integracao-de-sistemas`.

The ranking weight of words in a URL is small; content matters far more. It is done anyway because
the URL is shown in the result and `/contato` reads as local to a Brazilian searcher, because it
makes the site consistent, and above all because **this is the cheapest moment**: the site is barely
indexed and Search Console (SOS-015 T11) is not set up yet. Changing later means waiting for Google
to reprocess redirects.

## What changed

| page    | Portuguese (before → after) | English (unchanged) |
| ------- | --------------------------- | ------------------- |
| contact | `/contact` → `/contato`     | `/en/contact`       |
| about   | `/about` → `/sobre`         | `/en/about`         |

- **R1** — `SiteRoute` gains an optional `pt` slug. The internal path (the folder under
  `src/app/[locale]`, and what `Link`/`usePathname` use) does not change, so no page moves and no
  component that links by internal path needs editing.
- **R2** — next-intl's `pathnames` is **derived** from `SITE_ROUTES` (`localizedPathnames()`), as
  are the sitemap, hreflang and `/llms.txt` (`publicUrl()`). Router and sitemap cannot disagree.
- **R3** — `/contact` and `/about` answer **308 (permanent)** to the new URLs, from
  `next.config.js`, ahead of the next-intl middleware (which would redirect temporarily). Links
  already out there keep working and pass their signal on.
- **R4** — hreflang pairs `/contato` ↔ `/en/contact` and `/sobre` ↔ `/en/about`; `x-default` is
  the Portuguese URL, as before.
- **R5** — the SOS-015 regression snapshot changed **on purpose** and was re-recorded: only the
  Portuguese URLs differ, English is byte-identical.

## Checked

- Unit: `publicUrl`, `localizedPathnames`, no two routes share a Portuguese URL, sitemap and
  `/llms.txt` use the new URLs — 53 tests green; `tsc`, lint and build clean.
- Local server: `/contato` and `/sobre` 200; `/contact` and `/about` 308 to them; `/en/contact`
  200; `/en/contato` redirects to `/en/contact`; every internal link on the home page is the new
  URL; the canonical and hreflang on `/contato` are right; sitemap lists the new URLs.
- Browser: language switch both ways lands on the matching URL (`/contato` ↔ `/en/contact`,
  `/en/about` → `/sobre`); a click-through of every page raised no error; the WhatsApp message on
  `/contato` is still the contact-page one (it keys on the internal path).

## Not changed, recorded

- The service pages have no English version, so nothing to localise there.
- The language switcher links to `/pt-BR/<slug>`, which the middleware redirects to `/<slug>`. It
  was already like that before this spec and works; left alone.

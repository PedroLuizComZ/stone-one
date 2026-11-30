# SOS-017 — Measurement and AI readability · Tasks

Requirements: `./requirements.md` (APPROVED rev 2.1, 2026-11-30). Small enough that the design
lives in this file and in the code comments; no separate `design.md`.

- [x] **T1 — One sender for contact events** (R1.4–R1.6, E3) — `src/lib/analytics.ts`:
      `trackContact(event, source, extras)` adds `page_path`, no-ops without `NEXT_PUBLIC_GA_ID`,
      never throws. `contactEventParams` is an **allow-list** (source, page_path, project_type,
      heard_from), so a form field added later cannot reach GA.
- [x] **T2 — Every contact sends** (R1.1–R1.3) — floating button and CTA section →
      `whatsapp_click` (`floating_button` / `cta_section`); contact-page phone → `phone_click`
      (`contact_info`); the form keeps `contact_form_submit` + `project_type`, now with
      `source: contact_form`. The `CtaSection` lives on the home page only; the service pages' CTA
      goes to `/contact`, so it is measured by the form.
- [x] **T3 — GA step-by-step** (R2.3) — `./ga-setup.md`. R2.1/R2.2 themselves are the owner's.
- [x] **T4 — `sameAs`** (R3.1, R3.2) — 2026-11-30: Instagram only; no LinkedIn yet (add it, and the Google Business Profile, when they exist). Was: `SAME_AS` in `JsonLd.tsx`, empty and omitted until the
      owner sends the profile URLs (R0). **Blocked on R0.**
- [x] **T5 — Description** (R3.3, R3.4) — `ORGANIZATION_DESCRIPTION` in `seo.ts`, read by the
      JSON-LD and `/llms.txt`; `@id` unchanged.
- [x] **T6 — `/llms.txt`** (R4) — `src/lib/llms.ts` builds it from `SITE_ROUTES` + `PAGE_META`
      (each page's own meta title/description, so no new claim — R4.3); `src/app/llms.txt/route.ts`
      serves it static. Not in the sitemap (E4).
- [x] **T7 — "Como conheceu?"** (R5) — optional select in the form, both locales; the label goes
      in the e-mail ("Como conheceu"), the key goes as `heard_from` (`not_selected` when empty).
- [x] **T8 — WhatsApp per page** (R6) — `src/lib/whatsapp.ts` maps the unprefixed path to a
      message key, falling back to the generic `message` (R6.2). Home, about, contact and both
      service pages have their own text; English has home, about and contact.
- [x] **T9 — Tests** — `src/lib/sos017.test.ts`: allow-list drops form fields; every route has its
      own WhatsApp message in every locale it exists in; unknown page falls back; `/llms.txt` lists
      every route, fails loudly on a missing message, never an `/en` URL. 50 tests green.
- [x] **T10 — Quality and local QA** — build, lint, tests clean. In the browser, with GA sending
      disabled (`ga-disable-…`) and the form's fetch intercepted: phone, floating WhatsApp, CTA
      WhatsApp and form each push one event with `source` + `page_path` and no personal data; a
      failed submission pushes none (E1); an empty "Como conheceu" still submits.
- [ ] **T11 — Deploy and live check** — needs Pedro's go-ahead. Then: `/llms.txt` live, JSON-LD
      through Google's Rich Results test, one real event visible in GA DebugView/Realtime.

## Owner

- R0 — Instagram and LinkedIn URLs (and Google Business Profile once it exists) → unblocks T4.
- ~~R2 — `ga-setup.md`~~ — **DONE 2026-11-30** by the owner: the three key events, and the "Canais com IA"
  group with the "IA" channel at position 1.
- Off-site list in `requirements.md` (Bing Webmaster + Places, Google Business Profile, LinkedIn,
  directories, monthly assistant check).
- ~~2027-01-04 — decide price ranges~~ — decided 2026-11-30: no numbers; FAQ answers explain how pricing works.

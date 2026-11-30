# SOS-017 — Measurement and AI readability · Requirements

Status: APPROVED rev 2 2026-11-30 (approved by Pedro) — rev 2.1 folds in the five approval notes

_rev 2 (after review):_ rev 1 said the contact form sends no event — wrong, it sends
`contact_form_submit` (`Contact/index.tsx:63`); R1.1 now keeps that event instead of inventing
`generate_lead`. Added R5 ("Como conheceu?") and R6 (WhatsApp message per page), because the GA
channel alone undercounts AI: most people an assistant recommends type the name into Google or open
WhatsApp directly, and arrive as organic or direct.

SOS-015 made Stone One findable. This spec answers the next two questions: **is it producing
contacts**, and **can an AI assistant describe and recommend the company correctly**.

The second question comes from the owner: a peer gets leads because ChatGPT and similar tools
recommend him. That channel is real, but most of it is decided **off** the site, by what third
parties say (Google Business Profile, Bing, LinkedIn, directories, reviews). This spec covers only
the part that lives in this repository; the off-site part is listed under _Owner actions_ and is
what moves the needle most.

## What exists today (checked 2026-11-30)

- Google Analytics 4 is installed (`@next/third-parties`, `NEXT_PUBLIC_GA_ID`) and live.
- **Two** contacts are tracked: the floating WhatsApp button sends `whatsapp_click` with
  `source: "floating_button"`, and a successful form submission sends `contact_form_submit` with
  `project_type`. The WhatsApp button in `CtaSection` and the `tel:` link on the contact page send
  nothing, and no event carries the page it came from.
- Every WhatsApp link opens with the same prefilled message, so a conversation does not say which
  page started it.
- Both service pages already have a six-question FAQ (SOS-015), including price and timeframe.
  The price answers say "depende" and give no range — see _Out of scope_.
- `robots.txt` allows every crawler, AI crawlers included (GPTBot, OAI-SearchBot, PerplexityBot,
  Google-Extended). Nothing to change there.
- The organisation JSON-LD (`JsonLd.tsx`) carries name, address, phone and a one-line description,
  and **no `sameAs`** — nothing tells a machine that the site, the Instagram and the LinkedIn are
  the same company.
- `/llms.txt` returns 404.

## Definitions

- **Contact** — any of: a successful contact form submission, a click on a WhatsApp link, a click
  on the phone link. This is what the business calls a lead at the top of the funnel.
- **Key event** — GA4's name for an event marked as a conversion. Marking is done in the GA admin,
  not in code.
- **AI referral** — a visit whose referrer or `utm_source` is an AI assistant (ChatGPT, Perplexity,
  Gemini, Copilot, Claude).
- **Entity** — the company as search engines and AI models model it: one thing with one name,
  address and set of profiles. `sameAs` is how a page says "these profiles are this entity".

## Prerequisite — inputs the owner supplies (R0)

- **R0.1** — BEFORE R3 is implemented THE owner SHALL supply the public URLs of every profile
  that should be linked: Instagram and LinkedIn at minimum, and the Google Business Profile once it
  exists.
- **R0.2** — ONLY profiles the owner confirms SHALL go in `sameAs`. A guessed or stale URL tells
  the machine the wrong thing, which is worse than saying nothing.
- Only R3 depends on R0. R1, R2, R4, R5 and R6 can start immediately.

## Requirements

### R1 — Every contact is measured (AC-1)

- **R1.1** — THE existing `contact_form_submit` event SHALL keep its name and its `project_type`
  parameter, so the history already in GA stays comparable. It keeps firing only on a successful
  response; a failed or rejected submission SHALL NOT send it.
- **R1.2** — WHEN any WhatsApp link is clicked THE site SHALL send `whatsapp_click` with a
  `source` naming where the link sits (`floating_button`, `cta_section`, …). The existing
  floating-button event keeps its name and parameters, so the history already in GA stays
  comparable.
- **R1.3** — WHEN the phone link is clicked THE site SHALL send `phone_click` with its `source`.
- **R1.4** — EVERY event SHALL carry the page path and a `source` naming the placement
  (`contact_form` for the form), so a contact can be attributed to the page
  that produced it — in particular, to the two SOS-015 service pages.
- **R1.5** — NO event SHALL carry personal data: no name, e-mail, phone or message text from the
  form. Project type, "how did you hear" (R5), placement and page are not personal data and may go.
- **R1.6** — WHEN `NEXT_PUBLIC_GA_ID` is not set THE site SHALL send nothing and SHALL NOT error,
  as the floating button already does. One helper owns that check so it is not repeated per call
  site.

### R2 — AI referrals are visible (AC-2)

This is GA configuration, not code; it is a requirement here because without it R1 cannot answer
the owner's question ("do leads come from AI?").

- **R2.1** — THE GA property SHALL have a custom channel group with an **"IA"** channel, matched
  on source by the pattern
  `chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|copilot\.com|claude\.ai|chat\.deepseek\.com|grok\.com`,
  ordered **above** "Referral" so those visits are not swallowed by it.
- **R2.2** — `contact_form_submit`, `whatsapp_click` and `phone_click` SHALL be marked as key
  events.
- **R2.3** — THE spec folder SHALL carry a step-by-step for R2.1–R2.2 (`ga-setup.md`), in the
  form of SOS-015's `search-console.md`, because these are the owner's clicks.
- **R2.4** — **Known limit, recorded:** this channel counts only visits that _click through_ from an
  assistant. Someone told about Stone One by ChatGPT who then searches the name or opens WhatsApp
  arrives as organic or direct, and is invisible here. R5 and R6 exist to cover that gap.

### R3 — The entity is linked (AC-3)

- **R3.1** — THE organisation JSON-LD SHALL gain `sameAs` with exactly the URLs from R0.
- **R3.2** — IF the list is empty THE property SHALL be omitted rather than emitted as `[]`.
- **R3.3** — THE organisation description SHALL name the city and the services in one plain
  sentence — what an assistant would quote when asked "who does X in Jundiaí". It SHALL match the
  wording already on the site; this is not a new claim.
- **R3.4** — THE `@id` from SOS-015 SHALL NOT change; the service pages reference it.

### R4 — A summary written for machines (AC-4)

- **R4.1** — THE site SHALL serve `/llms.txt` (Markdown, per the llmstxt.org proposal): the
  company name, a one-paragraph summary, and a list of the pages that matter, each with one line
  saying what it answers.
- **R4.2** — THE page list SHALL derive from `SITE_ROUTES`, the same table the sitemap reads, so a
  page added later appears without anyone remembering this file. A test SHALL assert that every
  Portuguese route is listed.
- **R4.3** — THE text SHALL be in Portuguese and SHALL make no claim the site does not already make
  (timeframes, scope, location).
- **R4.4** — **Expectation, recorded honestly:** as of this date no major assistant has confirmed it
  reads `llms.txt`. It is in scope because it is small and costs nothing to maintain once derived
  from the route table — not because it is known to work. If it ever needs hand maintenance, drop
  it.

### R5 — Ask how they found us (AC-5)

The only direct measure of a recommendation that never clicked a link.

- **R5.1** — THE contact form SHALL gain an **optional** field "Como conheceu a Stone One?" with
  the options: Google; ChatGPT / outra IA; Instagram; LinkedIn; Indicação; Outro.
- **R5.2** — IT SHALL be optional. A required question costs submissions, and a lost lead is worth
  more than a labelled one.
- **R5.3** — THE answer SHALL go in the e-mail the form already sends, and as `heard_from` on
  `contact_form_submit` (`not_selected` when left empty, as `project_type` already does).
- **R5.4** — THE English form SHALL carry the same field, translated.

### R6 — Every WhatsApp conversation says where it started (AC-6)

GA sees a click on a WhatsApp link, never the conversation. The owner sees the conversation, never
the click. The prefilled text is the one thing both share.

- **R6.1** — THE prefilled WhatsApp message SHALL name the page it was opened from — e.g.
  "Olá! Vi a página de integração de sistemas no site da Stone One e queria conversar." — for the
  home, each service page, about and contact.
- **R6.2** — A page with no specific message SHALL fall back to today's generic one; no page may
  produce an empty or broken link.
- **R6.3** — THE messages SHALL live in the message files (SOS-015 R1.4) and read as Stone One
  (SOS-015 R5 vocabulary test applies).
- **R6.4** — THE visitor can edit or delete the text before sending; the spec does not rely on it
  arriving intact, only on it usually doing so.

## Edge cases

- **E1** — A double-click on submit SHALL NOT produce two `contact_form_submit` events; the event follows
  the response, and the button is already disabled while sending.
- **E2** — The English pages send the same events; `source` and path tell them apart.
- **E3** — An ad blocker that drops GA SHALL NOT break the form, the WhatsApp link or the phone
  link. Tracking never sits between the user and the action.
- **E4** — `/llms.txt` SHALL NOT appear in the sitemap; it is not a page for people.

## Owner actions (no code — where most of the AI effect comes from)

Recorded here so they are not lost; none blocks this spec.

1. **Bing Webmaster Tools** — verify the site and submit the sitemap. ChatGPT's web search relies
   heavily on Bing's index.
2. **Bing Places** and **Google Business Profile** — same name, address and phone as the site, and
   ask the first clients for a review.
3. **LinkedIn company page** with the same description, linking the site.
4. Two or three directories (Clutch, GoodFirms, a Jundiaí business listing) — consistency across
   them is what makes an assistant confident enough to name the company.
5. **IndexNow** — Bing (and through it ChatGPT) picks up new pages faster when told directly. It
   needs a key file hosted on the site and a ping after each deploy, so it is a small code task;
   it is left for a later spec, and submitting the sitemap in Bing Webmaster Tools covers most of
   it meanwhile.
6. **Monthly check:** ask ChatGPT, Gemini and Perplexity "software house em Jundiaí" and
   "integração de ERP em Jundiaí"; note whether Stone One appears. The only direct measure of this
   channel.

## Out of scope

- **Price ranges — DECIDED 2026-11-30: no numbers.** Every project is priced case by case, and the
  real floor (a simple landing page) would anchor the systems pages as cheap. The answers already
  explain what drives the price and that it is fixed per scope; they gained one line on what comes
  after delivery, and the home FAQ dropped "orçamento sob consulta" for the same explanation.
  _Original note:_ Both service pages answer "quanto custa?" with "depende" and no number. A
  realistic range — in the FAQ answer first, then a dedicated "quanto custa um sistema sob medida"
  page — is the strongest content bet for AI citation, because assistants quote numbers and almost
  no competitor publishes one. It needs the owner's numbers, not code. **Decision date: 2027-01-04**,
  about four weeks after Search Console is live. When decided, the **home page FAQ** changes with it:
  "Quanto custa um projeto?" currently answers "orçamento sob consulta".
- **Client cases.** Valuable to people and to assistants, but SOS-015 settled that none exists and
  none will be invented. Only with a real client and their written permission to be named.
- A cookie-consent banner. GA was already running before this spec; whether the site needs one
  under LGPD is a separate decision for the owner.
- Changing `robots.txt`: it already allows AI crawlers.

## Acceptance

- **AC-1** — In GA DebugView, a form success, a CTA-section WhatsApp click and a phone click each
  appear once, each with `source` (the form's is `contact_form`) and page path, and no personal data.
- **AC-2** — The GA "IA" channel exists and the three events are key events (owner confirms).
- **AC-3** — The live organisation JSON-LD has `sameAs` with the confirmed URLs and passes
  Google's Rich Results test.
- **AC-4** — `https://stoneoneti.com/llms.txt` lists every Portuguese page, and the route test
  fails if one is missing.
- **AC-5** — A form sent with "ChatGPT / outra IA" shows it in the e-mail and as `heard_from` in
  DebugView; a form sent without it still goes through.
- **AC-6** — The WhatsApp link on each service page opens with a message naming that page.

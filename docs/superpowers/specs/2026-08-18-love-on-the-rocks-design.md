# Love on the Rocks — Design Spec

- **Date:** 2026-08-18
- **Owner:** Chris (cmk09007) — building for his sister & brother-in-law
- **Status:** Approved, in build
- **Repo:** `github.com/cmk09007/love-on-the-rocks`
- **Live:** `https://cmk09007.github.io/love-on-the-rocks/`

> **THIS FILE IS THE SHARED CONTRACT.** Every agent working on this project reads
> this file first and follows it exactly. Do not invent tokens, fonts, colors,
> section names, or placeholder syntax that is not defined here.

---

## 1. The business

Mobile bartending service run by Chris's sister and her husband — both working
bartenders with a network of other pro bartenders they can staff events from.
Based in **Orlando, FL** and **Tampa, FL**; will travel further when the event
justifies the cost.

The name — *Love on the Rocks* — is wedding-forward by construction. Weddings
and upscale private events are the highest-margin lane and the primary target.

**Chris's arrangement:** building the site and brand at no up-front charge, and
working events alongside them. Compensation to be structured later. See §9.

### Alcohol model (decided)

Both models are documented; only one launches.

- **Phase 1 — Dry hire (LAUNCH MODEL).** The client buys the alcohol. Love on
  the Rocks provides the bar, staff, mixers, garnish, ice, glassware, tools, and
  a precise shopping list. No Florida liquor license required. This is the
  standard mobile-bartending structure and the fastest path to first revenue.
- **Phase 2 — Licensed (COSTED, NOT LAUNCHED).** Supplying alcohol directly
  requires FL DBPR licensing / a caterer's arrangement. Higher revenue per
  event, materially higher legal and capital barrier. Documented with real
  numbers so the decision can be made on facts later. Flagged for attorney
  review; nothing in this repo is legal advice.

### Launch blocker (non-negotiable)

**Liquor liability insurance + general liability, with certificate-of-insurance
(COI) capability.** Venues in Orlando and Tampa will not allow a mobile bar to
operate without naming them as additional insured on a COI. This gates the first
booking, not the website. It appears in the business plan as a blocker, and the
site says "fully insured" ONLY as placeholder copy to be switched on once the
policy is bound.

---

## 2. Architecture

Plain HTML + CSS + vanilla JS. No framework, no build step, no dependencies,
no `node_modules`. Push to `main`, GitHub Pages serves it. Nothing between the
repo and the live link can break.

```
/index.html            variant chooser — the single link Chris texts his sister
/v1/index.html + style.css + app.js     Midnight Velvet
/v2/index.html + style.css + app.js     Coastal Citrus
/v3/index.html + style.css + app.js     Neon Social
/assets/               shared images, favicons, logo marks
/docs/business-plan.md
/docs/menu-and-margins.md
/docs/cost-model.csv
/docs/CONTACT.md       every placeholder token and its file:line
/.nojekyll
/README.md
```

Each variant is **self-contained** — its own CSS and JS, no shared stylesheet.
Agents build in parallel and must never edit another variant's files.

After she picks a winner: promote that variant's files to root, delete the other
two, one commit. That promotion is a main-loop task, not an agent task.

### Hard constraints

- No external JS libraries. No CDN scripts. Google Fonts is the only permitted
  external origin.
- Total CSS + JS per variant under 60KB uncompressed.
- Every page works with JS disabled except the mobile nav toggle.
- No horizontal scroll at 320px. Test at 320 / 375 / 768 / 1280 / 1920.
- WCAG AA: body text contrast >= 4.5:1, large text >= 3:1, visible focus rings
  on every interactive element, semantic landmarks (`header/nav/main/section/footer`),
  every form input has a real `<label>`.
- `@media (prefers-reduced-motion: reduce)` disables all transitions/animations.
- Images: `loading="lazy"`, explicit `width`/`height`, real `alt` text.
- One `<h1>` per page. Heading levels never skip.

---

## 3. Brand directions

Three genuinely distinct systems — not one layout in three palettes. Each must
feel like a different studio made it. Layout structure, type scale, spacing
rhythm, and motion character all differ.

### v1 — Midnight Velvet
**Target:** weddings, upscale private events. The flagship direction.
**Feel:** candlelit, restrained, expensive. Slow. Lots of negative space.

| Token | Value |
|---|---|
| `--bg` | `#0F0E0C` |
| `--surface` | `#17150F` |
| `--ink` | `#F5F1E8` |
| `--muted` | `#A79E8C` |
| `--accent` | `#C9A227` (brass) |
| `--accent-hi` | `#E3C46A` |
| `--line` | `rgba(201,162,39,0.22)` |

- **Display:** Cormorant Garamond 600 — large, tight leading (0.95–1.05), generous letter-spacing on small-caps eyebrows (0.18em).
- **Body:** Inter 400/500, 17px base, 1.7 line-height.
- **Motion:** 600–800ms ease-out fades and 12px rises on scroll. Nothing bounces.
- **Signature:** thin brass hairlines, small-caps eyebrow labels above every section heading, a full-bleed dark hero with a single centered wordmark.

### v2 — Coastal Citrus
**Target:** backyard parties, showers, daytime Florida events.
**Feel:** sunlit, warm, friendly, approachable. Rounded, generous, human.

| Token | Value |
|---|---|
| `--bg` | `#FDF8F0` |
| `--surface` | `#FFFFFF` |
| `--ink` | `#2A2118` |
| `--muted` | `#7A6A57` |
| `--accent` | `#C4623C` (terracotta) |
| `--accent-2` | `#E8A33D` (citrus) |
| `--accent-3` | `#7C8B6F` (sage) |
| `--line` | `rgba(42,33,24,0.10)` |

- **Display:** Fraunces 600–700, soft optical sizing.
- **Body:** DM Sans 400/500, 17px base, 1.65 line-height.
- **Motion:** 300–400ms, gentle scale (1.02) on card hover.
- **Signature:** large border-radius (18–28px), soft layered shadows, asymmetric two-column sections, hand-drawn-feeling inline SVG citrus/leaf accents, warm off-white ground.

### v3 — Neon Social
**Target:** corporate activations, birthdays, brand pop-ups.
**Feel:** loud, editorial, nightlife. High contrast, oversized type, glow.

| Token | Value |
|---|---|
| `--bg` | `#08080A` |
| `--surface` | `#111114` |
| `--ink` | `#FAFAFA` |
| `--muted` | `#8E8E99` |
| `--accent` | `#FF2E63` (hot pink) |
| `--accent-2` | `#00E5FF` (cyan) |
| `--line` | `rgba(255,255,255,0.10)` |

- **Display:** Anton 400 — enormous, uppercase, tight (0.88 line-height), `clamp()` down to mobile.
- **Body:** Space Grotesk 400/500, 16px base, 1.6 line-height.
- **Motion:** fast 150–200ms, snappy. Subtle neon glow via `text-shadow`/`box-shadow` on accents only — never on body text.
- **Signature:** oversized numbered section markers, marquee-style service strip, hard-edged full-bleed color blocks, retro bar-sign glow on the wordmark.

---

## 4. Site structure (identical IA, different execution per variant)

1. **Header** — wordmark, nav (Services, How It Works, Packages, Menu, FAQ), CTA button. Mobile: hamburger toggle (the only required JS).
2. **Hero** — business name, one-line positioning, service area line ("Serving Orlando, Tampa & Central Florida"), primary CTA *Request a Quote*, secondary CTA *See Packages*.
3. **Trust bar** — 4 items: Fully insured · Orlando + Tampa · Pro bartender network · Custom menus. (Insurance claim is placeholder-gated — see §5.)
4. **Services** — three cards: *Weddings*, *Private Parties*, *Corporate & Brand Events*. Each with a short benefit-led paragraph.
5. **How it works** — 4 steps: (1) Tell us about your event → (2) We design your bar and custom menu → (3) You buy the alcohol — we send an exact shopping list → (4) We arrive early, set up, and run your bar. This section is where the dry-hire model is explained plainly so it reads as a feature ("you keep the savings"), not a limitation.
6. **Packages** — 3 tiers, per-guest pricing, what's included in each. Pricing values come from `docs/menu-and-margins.md` and ship as `{{TIER_N_PRICE}}` placeholders.
7. **Signature menu** — 6 cocktails with name + one-line description. Note that menus are fully customizable.
8. **Gallery** — 6 image slots. Until real photos exist, use variant-appropriate CSS/SVG treatments with a `REPLACE WITH REAL PHOTO` HTML comment — never visible on the rendered page.
9. **About** — `{{SISTER_NAME}}` and `{{PARTNER_NAME}}`, both working bartenders, plus the bartender network as the staffing advantage.
10. **FAQ** — 6 questions: Do you provide the alcohol? · Do you travel outside Orlando/Tampa? · How far in advance should we book? · Are you insured / can you provide a COI? · How many bartenders do we need? · What's included in the bar setup?
11. **Quote form** — name, email, phone, event date, event type (select), guest count, city/venue, message. `action="https://formspree.io/f/{{FORMSPREE_ID}}"` `method="POST"`. Client-side required-field validation, accessible inline errors, honeypot field for spam.
12. **Footer** — contact block, Instagram, service area, copyright.

### Copy rules

Write real, specific, confident copy. No lorem ipsum, no `[placeholder text]` in
body copy. Copy is benefit-led and concrete; avoid generic vendor filler ("we are
passionate about excellence"). Every variant gets its own voice matching its
brand direction — v1 restrained and elegant, v2 warm and conversational, v3
punchy and direct. Do not reuse the same sentences across variants.

---

## 5. Placeholder tokens

Contact details are NOT known. Ship every one as a literal double-brace token so
nothing fake goes live and every one is greppable:

```
{{SISTER_NAME}}  {{PARTNER_NAME}}  {{PHONE}}  {{PHONE_E164}}  {{EMAIL}}
{{INSTAGRAM_HANDLE}}  {{INSTAGRAM_URL}}  {{FORMSPREE_ID}}
{{TIER_1_PRICE}}  {{TIER_2_PRICE}}  {{TIER_3_PRICE}}
```

Rules:
- Tokens appear verbatim in rendered output. That is intentional and correct.
- `tel:` links use `{{PHONE_E164}}`, display text uses `{{PHONE}}`.
- The "Fully insured" trust item must carry an HTML comment:
  `<!-- GATED: only true once the liquor liability policy is bound -->`
- `docs/CONTACT.md` lists every token, what it means, and every `file:line` it
  appears at, so swapping them is a 5-minute find-and-replace.

---

## 6. Chooser page (`/index.html`)

The single link Chris texts his sister. Neutral — must not bias toward any
variant. Business name, one line of context ("Three directions. Tell me which one
feels like your business."), then three equal cards: direction name, a
one-sentence description of who it's aimed at, a small live preview rendered in
that variant's own palette, and a "View this version" link. Plus a short note
that contact details and pricing are placeholders. Neutral system typography and
a neutral ground so it doesn't compete with the variants.

---

## 7. Menu & margins (`docs/menu-and-margins.md` + `cost-model.csv`)

Real arithmetic, not aspiration. Every number carries its source or is labeled
`[ASSUMPTION]`.

- Per-drink cost build-up: spirit cost/oz × pour size, mixer, garnish, ice, cup,
  straw/napkin → landed cost per drink.
- Consumption model: drinks per guest per hour by event type (industry standard
  ~2 first hour, ~1/hr after), used to size shopping lists.
- **Dry-hire economics:** revenue is service, not liquor. Per-guest package
  pricing tiers; mixer/garnish kit as a separately-priced add-on with its own
  margin; bartender cost per hour vs. billed rate; travel fee formula with a
  breakeven radius from Orlando and Tampa; per-event P&L at 50 / 100 / 150 guests.
- **Licensed path (Phase 2):** what changes — licensing cost, added insurance,
  inventory capital, storage, revenue lift per event, and the guest-count
  threshold where it starts paying for itself.
- Signature cocktail menu (10–12 drinks) with per-drink cost and margin, plus a
  4-drink "wedding standard" package.
- `cost-model.csv` — one row per line item with a cost column the sister can edit
  to re-run the math herself.

---

## 8. Business plan (`docs/business-plan.md`)

Executive summary · service area (Orlando + Tampa, travel-fee breakeven radius) ·
services & packages · the bartender network as the actual competitive moat (they
can staff a 200-guest event on short notice; solo operators can't) · target
segments and seasonality (FL wedding season, corporate Q4) · competitive
landscape and pricing position · **launch blockers: liquor liability insurance +
COI capability, business entity, FL sales tax registration** · startup capital
and equipment list · 12-month revenue model at conservative / expected / strong
booking rates · marketing & lead-generation funnel (site → Instagram →
wedding-venue and planner referrals → The Knot / WeddingWire listings) · Phase 2
licensed-model decision criteria · risks.

Not legal or financial advice. Insurance, licensing, and entity items are flagged
for professional review.

---

## 9. Deal structure (§ inside `business-plan.md`)

A short, plain-language section titled **"Partnership & Deal Structure — To Be
Formalized"**. Purpose: record the facts now so nothing is reconstructed from
memory a year from now.

Contents: what each party contributes (sister & husband: the trade, the license
path, the bartender network, event execution; Chris: website, brand, marketing
assets, lead-gen systems, event labor) · that no fee was charged up front and
compensation is deferred by mutual agreement · three structures to choose from
(flat build fee paid out of revenue once bookings clear a threshold; a per-event
rate for Chris's event work; or an equity / profit-share if he stays
operationally involved) with a plain-English trade-off for each · a recommendation
to put whichever is chosen in writing before the first paid event · a note that
this section is a factual record, not an agreement, and that a Florida attorney
should paper the final structure.

Neutral tone. Do not draft contract language. Do not state legal conclusions.

---

## 10. Vault

`Second-Brain/Projects/Love-on-the-Rocks/_overview.md`, following the existing
`_overview.md` pattern plus ai-first rules (`## For future Claude` preamble,
frontmatter with `type` / `date` / `tags` / `ai-first: true`, `[[wikilinks]]`).
Written but NEVER auto-committed — vault commits are owner-gated.

---

## 11. Acceptance criteria

A variant is done when:

1. All 12 sections present, real copy, no lorem, voice matches its direction.
2. No horizontal scroll at 320px; layout holds at 320 / 375 / 768 / 1280 / 1920.
3. Every text/background pair meets WCAG AA. Verified, not assumed.
4. Visible focus ring on every link, button, and input.
5. Form posts to the Formspree token URL, validates required fields accessibly,
   has a honeypot.
6. `prefers-reduced-motion` disables all motion.
7. No external JS. No console errors.
8. All contact placeholders are `{{TOKEN}}` form — zero invented phone numbers,
   emails, or handles anywhere in the repo.
9. CSS + JS under 60KB per variant.
10. Opens correctly as a `file://` URL (relative paths only, no leading `/`).

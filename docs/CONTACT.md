# CONTACT.md — placeholder swap list

Every real contact detail and price in this repo ships as a literal `{{TOKEN}}`
(spec §5). They render visibly on the page on purpose — nothing fake goes live,
and every one is greppable.

Swapping them is a find-and-replace. Do all of them before the site goes public.

**Verify nothing is left:**

```bash
grep -rno "{{[A-Z0-9_]*}}" --include="*.html" --include="*.md" --include="*.csv" . | grep -v docs/superpowers
```

Line numbers below are current as of 2026-08-18. If a file has been edited since,
re-run the grep above — the token names are stable, the line numbers are not.

---

## The tokens

### `{{SISTER_NAME}}`
First name of the owner (Chris's sister). Used in the About section and throughout
the business plan.
**Example:** `Jess`

| File | Lines |
|---|---|
| `v1/index.html` | 366 |
| `v2/index.html` | 468, 472 |
| `v3/index.html` | 310 |
| `docs/business-plan.md` | 4, 23, 31, 217, 293, 556, 729 |

### `{{PARTNER_NAME}}`
First name of her husband / co-owner.
**Example:** `Mike`

| File | Lines |
|---|---|
| `v1/index.html` | 366 |
| `v2/index.html` | 468, 472 |
| `v3/index.html` | 310 |
| `docs/business-plan.md` | 4, 23, 32, 217, 293, 557, 729 |

### `{{PHONE}}`
Phone number as it should read on screen — human formatting.
**Example:** `(407) 555-0134`

| File | Lines |
|---|---|
| `index.html` | 155 (chooser page — explains the placeholders; can stay as-is or be dropped) |
| `v1/index.html` | 431 (quote section), 532 (footer) |
| `v2/index.html` | 575 (quote section), 688 (footer) |
| `v3/index.html` | 366 (quote section), 463 (footer) |

### `{{PHONE_E164}}`
The same number in dial format for `href="tel:…"`. Country code, no spaces,
no punctuation.
**Example:** `+14075550134`

| File | Lines |
|---|---|
| `v1/index.html` | 431, 532 |
| `v2/index.html` | 575, 688 |
| `v3/index.html` | 366, 463 |

> Always paired with `{{PHONE}}` on the same line: `<a href="tel:{{PHONE_E164}}">{{PHONE}}</a>`.

### `{{EMAIL}}`
Business email. Appears twice per line — once in `mailto:` and once as the visible
text — so a plain find-and-replace handles both.
**Example:** `hello@loveontherocksbar.com`

| File | Lines |
|---|---|
| `index.html` | 155 (chooser page) |
| `v1/index.html` | 432 (quote section), 533 (footer) |
| `v2/index.html` | 576 (quote section), 690 (footer) |
| `v3/index.html` | 366 (quote section), 464 (footer) |

### `{{INSTAGRAM_HANDLE}}`
Visible handle, including the `@`.
**Example:** `@loveontherocks.fl`

| File | Lines |
|---|---|
| `v1/index.html` | 433 (quote section), 534 (footer) |
| `v2/index.html` | 692 (footer) |
| `v3/index.html` | 465 (footer) |

### `{{INSTAGRAM_URL}}`
Full profile URL for the `href`.
**Example:** `https://instagram.com/loveontherocks.fl`

| File | Lines |
|---|---|
| `v1/index.html` | 433, 534 |
| `v2/index.html` | 692 |
| `v3/index.html` | 465 |

> Always paired with `{{INSTAGRAM_HANDLE}}` on the same line.

### `{{FORMSPREE_ID}}`
The form ID from a free Formspree account — the 8-character string at the end of
the endpoint Formspree gives you. Without this, the quote form does not deliver.
**Example:** `xayzbwqd` → form posts to `https://formspree.io/f/xayzbwqd`

| File | Lines |
|---|---|
| `v1/index.html` | 437 |
| `v2/index.html` | 579 |
| `v3/index.html` | 369 |

Setup: create a free account at formspree.io, add a new form, point it at
`{{EMAIL}}`, copy the ID out of the endpoint URL, paste it here, then submit the
live form once to confirm the email arrives.

### `{{TIER_1_PRICE}}`
Per-guest price for the entry package. Include the dollar sign — the markup does
not add one.
**Recommended value:** `$13` (from `docs/menu-and-margins.md` §6)

| File | Lines |
|---|---|
| `v1/index.html` | 218 |
| `v2/index.html` | 319 |
| `v3/index.html` | 184 |
| `docs/menu-and-margins.md` | 23, 778 |
| `docs/business-plan.md` | 149 |

### `{{TIER_2_PRICE}}`
Per-guest price for the middle package. Include the dollar sign.
**Recommended value:** `$16` (from `docs/menu-and-margins.md` §6)

| File | Lines |
|---|---|
| `v1/index.html` | 234 |
| `v2/index.html` | 335 |
| `v3/index.html` | 200 |
| `docs/menu-and-margins.md` | 24, 779 |
| `docs/business-plan.md` | 149 |

### `{{TIER_3_PRICE}}`
Per-guest price for the top package. Include the dollar sign.
**Recommended value:** `$21` (from `docs/menu-and-margins.md` §6)

| File | Lines |
|---|---|
| `v1/index.html` | 250 |
| `v2/index.html` | 351 |
| `v3/index.html` | 216 |
| `docs/menu-and-margins.md` | 25, 780 |
| `docs/business-plan.md` | 149 |

`docs/menu-and-margins.md` §6 already recommends all three values with the margin
math behind them, plus display rules: always show the event minimum next to the
per-guest price, and always say "everything except the alcohol" right after it.

---

## Not tokens — don't replace these

| Match | Where | What it is |
|---|---|---|
| `{{TIER_N_PRICE}}` | `docs/menu-and-margins.md:323` | Prose reference to the token family, not a placeholder to fill. |
| `{{TOKEN}}` | `v2/style.css:88` | A CSS comment explaining that token text is a long unbreakable word and must wrap. |

---

## One more thing before launch: the insurance claim

"Fully insured" is **not a token** — it is real copy that is currently untrue.
Each occurrence carries this HTML comment:

```html
<!-- GATED: only true once the liquor liability policy is bound -->
```

| File | Lines |
|---|---|
| `v1/index.html` | 94, 209, 403 |
| `v2/index.html` | 180, 532 |
| `v3/index.html` | 93, 345 |

Bind the liquor liability + general liability policy (with COI capability) before
that copy goes public, or delete the claim. Venues in Orlando and Tampa will ask
for a COI naming them as additional insured — this gates the first booking either
way. See `docs/business-plan.md` launch blockers.

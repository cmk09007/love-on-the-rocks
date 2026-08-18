# Love on the Rocks

Website and business docs for **Love on the Rocks**, a mobile bartending service
serving Orlando, Tampa and Central Florida.

**Live:** https://cmk09007.github.io/love-on-the-rocks/

The live link is the **chooser page** — three complete design directions, built
so the owners can look at all three and pick one. Once a direction is chosen, the
winner is promoted to the root of the site and the other two are deleted.

Plain HTML + CSS + a few lines of vanilla JS. No build step, no dependencies, no
`node_modules`. Push to `main` and GitHub Pages serves it.

## The three directions

| | Direction | Aimed at |
|---|---|---|
| `v1/` | **Midnight Velvet** | Weddings and upscale private evenings. Dark, candlelit, restrained. |
| `v2/` | **Coastal Citrus** | Backyard weddings, showers, daytime Florida parties. Sunlit and warm. |
| `v3/` | **Neon Social** | Corporate activations, birthdays, brand pop-ups. Loud, high-contrast, nightlife. |

Same 12 sections and the same information in all three — only the design and the
wording change. Each variant is self-contained (`index.html` + `style.css` +
`app.js`) and shares nothing with the others.

## Layout

```
index.html              chooser page — the link Chris sends
v1/ v2/ v3/             the three variants
docs/CONTACT.md         every {{TOKEN}} in the repo and where it lives
```

## View it locally

Open `index.html` in a browser — everything uses relative paths, so `file://`
works. Or serve the folder if you prefer real URLs:

```bash
python -m http.server 8000
# http://localhost:8000
```

## Going live after she picks

1. **Fill in the placeholders.** Every contact detail and price ships as a literal
   `{{TOKEN}}` and renders visibly on the page — that is deliberate, so nothing
   fake ever goes live. `docs/CONTACT.md` lists all 11 tokens, what each one means,
   an example value, and every file and line it appears at. Find-and-replace, then
   confirm none are left:
   ```bash
   grep -rno "{{[A-Z0-9_]*}}" --include="*.html" . | grep -v docs/superpowers
   ```
2. **Create the Formspree form.** Free account at formspree.io → new form →
   deliver to the business email → copy the ID out of the endpoint URL → that is
   `{{FORMSPREE_ID}}`. Submit the live form once and confirm the email arrives.
3. **Bind the insurance before the "Fully insured" copy goes public.** Liquor
   liability + general liability with certificate-of-insurance capability. Every
   occurrence is marked in the HTML with
   `<!-- GATED: only true once the liquor liability policy is bound -->` and listed
   in `docs/CONTACT.md`. Bind it or cut the claim.
4. **Promote the winner.** Move the chosen variant's `index.html`, `style.css` and
   `app.js` to the repo root, replacing the chooser page, then delete `v1/`, `v2/`
   and `v3/`. One commit. Confirm the site still loads and the form still posts.
5. **Real photos.** Gallery slots currently use CSS/SVG treatments marked
   `<!-- REPLACE WITH REAL PHOTO -->`. Swap them as soon as there are event photos.

## Business docs

The business plan, margin model, cost inputs and market research are **deliberately
not in this repo**. This repo is public so GitHub Pages can serve the site on a free
account, and the pricing strategy, per-drink margins and partnership terms should not
be publicly searchable.

They live in the Second-Brain vault instead:

```
Second-Brain/Projects/Love-on-the-Rocks/
  _overview.md          the project record
  business-plan.md      launch blockers, 12-month model, deal structure
  menu-and-margins.md   per-drink costs, package margins, per-event P&L
  cost-model.csv        editable cost inputs
  research/             Orlando/Tampa market + FL legal & insurance
```

`docs/CONTACT.md` — the placeholder swap list — stays here, since it holds no
financials and is needed to take the site live.

Nothing in this repo is legal, tax or financial advice. Insurance, licensing and
entity questions are flagged for professional review.

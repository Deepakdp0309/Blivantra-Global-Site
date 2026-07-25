# Blivantra Global — website

React + Vite site for Blivantra Global Private Limited, an India-based
exporter of dehydrated food products (onion powder and related lines),
shipping to Japan, Africa, Australia and Europe.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/` — deploy to Netlify, Vercel, or your host of choice.

## Structure

```
src/
  components/
    Nav.jsx           top navigation
    Footer.jsx
    OnionMark.jsx      hero illustration (onion cross-section line art)
    TradeRouteMap.jsx  animated export trade-route diagram
    Swatch.jsx         small line icons for product cards
  pages/
    Home.jsx
    About.jsx
    Products.jsx
    ExportTerms.jsx    pricing/terms page (FOB, sample, private label)
    Contact.jsx        enquiry form + real embedded map (Mumbai)
    Insights.jsx       blog/journal
  App.jsx              routes
  styles.css           all design tokens (colors, type, layout)
```

## Design tokens (src/styles.css)

- `--bg` ivory linen, `--surface` card white, `--ink` deep botanical green
- `--gold` onion-powder accent, `--paprika` sparing accent red, `--navy` used for the trade-route section
- Display type: Fraunces (italic for elegance) · Body: Inter

## Product photography

`src/components/ProductPhoto.jsx` currently uses free, commercially-licensed
stock photos (Unsplash License — no ownership issue, but also not actually
your product) as placeholders on the homepage, the featured product cards,
and some catalogue category headers. Swap the URLs in that file for your
own factory/product photography whenever you have it — that will look far
more credible to buyers than any stock photo.

## To confirm / replace before going live

1. **Contact details** — email, phone, and exact office address are
   placeholders. Update `src/pages/Contact.jsx`.
2. **Certifications** — FSSAI / APEDA / ISO badges on the homepage are
   listed as typical for Indian food exporters; confirm your actual
   certificate numbers and update `src/pages/Home.jsx`.
3. **Map pin** — currently centered on Mumbai city; give me (or add) a
   precise office address to narrow the pin.
4. **Product specs** — mesh sizes, moisture %, and pack sizes on the
   Products page are placeholders — replace with your real specification
   sheet.

Keep going with Claude for further edits — swap copy, add a product detail
page, connect the contact form to email, or refine the map further.

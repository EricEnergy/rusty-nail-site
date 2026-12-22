# The Rusty Nail — Hermitage, TN

**Live site: https://ericenergy.github.io/rusty-nail-site/**

Website for The Rusty Nail Bar & Grill, 4054 Andrew Jackson Way, Hermitage, TN 37076.
React + Vite, hash routing (`#/`, `#/staff`, `#/contact`) so it works on GitHub Pages
without rewrites. Design: slightly darker cream background, white cards, black text.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Where things live

- `src/data.js` — ALL bar facts in one place: address, phone, hours, weekly lineup,
  offerings, staff list. Edit here first.
- `src/App.jsx` — Home / Staff / Contact pages.
- `src/styles.css` — cream/white/black theme.

## Before launch — Eric's fill-in list

1. **Staff photos:** real staff are in `src/data.js` (`STAFF`) in Eric's order —
   Tommy (Owner), Anna (Bartender & GM), Danny, Paige, Sara, Lola, Eric, Frank
   (The Cook), Theo (Bouncer) — with generic role-based blurbs Eric can edit.
   Photos are initials-avatar placeholders for now. To add a real photo, drop it
   at `public/staff/<firstname-lowercase>.jpg` (e.g. `public/staff/tommy.jpg`,
   `anna.jpg`, `danny.jpg`, `paige.jpg`, `sara.jpg`, `lola.jpg`, `eric.jpg`,
   `frank.jpg`, `theo.jpg`) and set that person's `photo` in `src/data.js` to
   `'staff/tommy.jpg'` (etc.).
2. **Verify facts:** hours, specials, happy hour, and volleyball league details
   came from web listings on 2026-12-20. Confirm with the bar. Karaoke/live-band
   schedule intentionally points to Instagram (@therustynailtn) instead of
   printing specific nights.
3. **Contact form:** front-end placeholder only. Wire it to an email service
   (e.g. Formspree) or remove it before launch.
4. **Photos:** hero/bar/tiki/volleyball photos would sell it. Drop images in `public/`
   and reference them in `App.jsx`. (Note: June's GitHub connection can't upload JPGs —
   Eric uploads images, June pushes code.)
5. **Social links:** Instagram (@therustynailtn) is linked in the Home banner,
   Contact page, and footer. Add Facebook too if the bar has one.
6. **Deploy:** create a GitHub repo, add a Pages deploy workflow, enable
   Settings → Pages → Source: GitHub Actions. Not done yet — local only.

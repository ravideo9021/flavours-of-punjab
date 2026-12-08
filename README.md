# Flavours Of Punjab

Website for **Flavours Of Punjab**, an authentic Punjabi family restaurant in Old
Rajinder Nagar, New Delhi — dine-in, takeaway, home delivery, parties and
outdoor catering.

Built with **Next.js 16** (App Router, static pages) and **React 19**, plain CSS,
pre-optimised AVIF/WebP images, and GSAP + Lenis for the scroll motion.

## What's new in version 3.1

A premium redesign, built on the sites the owner admires (Chande Bootcamp,
PTSD HQ, Polpharma Biologics): confident condensed type, flat colour and
paper, small monospace details, and fewer effects.

**Type**

- **Anek**, a variable family from the Indian foundry Ek Type, drawn for Latin
  and Gurmukhi together. Headings are its condensed capitals, set tight; text
  is the same family at normal width; the Punjabi words (ਜੀ ਆਇਆਂ ਨੂੰ, ਪੰਜਾਬ,
  ਤੰਦੂਰ) come from its Gurmukhi half, so English and Punjabi match.
- **Geist Mono** for the small print: section labels, times, prices, notes.
- It replaces Gloock, Schibsted Grotesk and Tiro Gurmukhi from version 3.0.

**Colour**

- Every section is one flat colour: ink, warm paper, tandoor red or sarson
  (mustard-field yellow). No gradients, glows, glass or smoke.
- Tandoor red is the one action colour (Order, Add, Send); mustard marks
  highlights on dark sections; the golden rings are flat brass.
- The gold WebGL smoke behind the page and the ember sparks in Order online
  are gone (the page is calmer and loads less JavaScript).

**Signature details**

- **Hero:** "FLAVOURS of PUNJAB" across the screen, the plate of the moment in
  its brass ring of text just over the name, a mustard sticker saying ਜੀ ਆਇਆਂ
  ਨੂੰ ("welcome"), and the live time in Delhi. The name still flies into the
  header logo as you scroll.
- **Header:** a capsule of numbered links, the live open / closed status and
  one red Order button.
- **Section labels** are numbered (01 —— Our story, 02 —— Chef's
  recommendations …) and one phrase per heading is boxed like a marker.
- **Our story:** the first paragraph is set large and fills in word by word as
  it scrolls past.
- **Signature dishes:** each plate is a flat-colour poster (red, mustard,
  paper, green) in the sideways-sliding row.
- **Ready-made meals** look like paper receipts with a torn edge.
- **Cursor:** on a computer, a mustard dot follows the mouse and turns into a
  disc that says "Add", "Order" or "Menu" over those buttons.
- **Order bar:** the running total is an ink pill along the bottom of the
  screen; the order dialogs are paper sheets.
- **Footer:** tandoor red, ending in "FLAVOURS OF PUNJAB" across the full
  width.
- The share image for WhatsApp and Instagram links is redrawn in the new
  style.

**Speed and access**

- Mobile Lighthouse in testing: Performance about 87 on the home page and 93
  on the menu page (version 3.0: about 79 and 76); Accessibility 100. Every
  text colour pairing meets WCAG AA contrast.

## What's new in version 3.0

An easier way to order (the look from 3.0 was replaced in 3.1, above).

**Ordering is quicker**

- **Order from the menu.** Every price on the site is a button: tap it to add
  that portion (Qtr, Half or Full) to your order. A bar at the bottom shows how
  many dishes and the running total. **Review & send** lists the order, lets
  you change quantities and add a note ("less spicy", "no onion"), then opens
  WhatsApp with the whole order written out. The order is kept if you reload
  or go to the menu page, and prices are always taken from `data/menu.js`.
- **One "Order now" button everywhere** (header, phone bar, quick actions,
  footer) opens a sheet with every way to order, side by side: WhatsApp,
  Swiggy, Zomato or a call, with the live open / closed status. On phones it
  slides up from the bottom.
- **Quick actions** under the hero: order online, see the menu, book a table
  (WhatsApp with the day, time and number of guests to fill in) and directions.
- The Swiggy and Zomato buttons stay on the hero, as before.

**Speed, access and security**

- The motion library loads after the page is on screen and is set up in small
  steps, so it never holds up the first paint or a tap. With "reduce motion"
  none of it runs and the page is complete as it is.
- Mobile Lighthouse stays in line with version 2.2 (Performance about 80,
  depending on the run) with Accessibility 100 on the home and menu pages.
- Next.js 16.5 and React 19.3, which fix the published Next.js security
  advisories; `npm audit` reports no known vulnerabilities.
- Extra security headers: `upgrade-insecure-requests` in the Content Security
  Policy and `Cross-Origin-Opener-Policy: same-origin`.

## What's new in version 2.2

Based on what the best restaurant sites do: make ordering and practical
answers easy, and let real guests do the talking.

- **Ready-made meals** in the Order online section: dinner for two, a veg
  feast for two and a family feast for four, priced from the menu with the
  cost per person. One tap sends the order on WhatsApp with every dish and the
  total filled in (direct orders pay no app commission). Edit them in
  `data/meals.js`.
- **Questions, answered**: delivery, hours, vegetarian food, what Qtr / Half /
  Full mean, booking a table, parties and how to find us. Also published as
  FAQ structured data for Google and AI assistants.
- **Guest reviews**: six real Google reviews, word for word, in a wall of
  cards (a swipeable row on phones). Long reviews open with "Read more". Add
  or change them in `data/reviews.js`.
- Fixed: on phones the menu page's Swiggy and Zomato buttons were squeezed
  until their names were cut off ("SWIGG", "ZOMAT").
- Fixed: on phones the page could slide sideways a few pixels, because the
  turning "FOP" seal poked past the screen edge.
- Smooth fades where the gold smoke background meets the signature dishes and
  the gallery, instead of hard edges.
- Ember sparks only fly when you tap the open background, not when you tap a
  card or button.

## What's new in version 2.1

- **Hero**: a slowly turning ring of text around the dish.
- **About**: the photo sits in a gold frame, with a paneer tikka bowl and a
  turning "FOP" seal. The old ring used to cover the signboard.
- **Dish cards** have a phulkari stripe under the photo.
- **Rice & biryani band** now lists every rice dish and biryani with its price,
  straight from the menu file.
- **New section: Breads & kulchas.** Garlic naan fresh from the tandoor, with
  eight breads and their prices and a link to the full list.
- **Order online**: you can stir the tandoor embers with the mouse. A click or
  tap throws sparks, and **Stoke** sends up a shower. It can be paused, and it
  stays still for "reduce motion".
- **Event form** fixed: the boxes no longer overlap, and the date field is wide
  enough to show the whole date, even with large phone text. The drop-downs
  have a gold arrow.
- Tablets: the hero stacks and signature dishes become a swipeable row. Phones
  get smaller dish photos.

The new sections are below the first screen and their photos load lazily, so
the first screen is as fast as before.

## What's in version 2

**Speed**

- Every photo is pre-optimised into responsive **AVIF + WebP** sizes
  (`npm run images`), so phones download a 30–70 KB image instead of a 3–10 MB
  PNG. Media went from 58 MB to what a visitor actually needs (~0.5 MB for the
  first screen on a phone).
- Hero backdrops are pre-blurred for a depth-of-field look (and ~8x smaller);
  only the first slide loads up front, the next one is fetched in the background.
- Fonts are self-hosted, subset and preloaded (one ~12 KB file per weight).
- No runtime image optimiser, no middleware: nothing that can hit a hosting
  quota. (Version 2 had no animation library either; version 3 adds GSAP and
  Lenis, loaded only after the page is on screen.)
- Animations pause when off-screen or in a background tab and respect
  "reduce motion". Scroll reveals use CSS scroll-driven animations (no JS).

Lighthouse (mobile, simulated slow 4G) before → after: **Performance 42 → 92**,
LCP 86 s → ~3.3 s (0.3 s on the actual trace), page weight 47 MB → 0.4 MB,
Accessibility 89 → 99. Desktop: Performance 100.

**For guests**

- Live **open / closed** status in Indian time, hours, directions, call and
  WhatsApp one tap away (sticky action bar on phones).
- **Menu** with search (understands "chicken" for *murg*, "potato" for *aloo*…),
  Veg / Non-veg filter with **FSSAI-style marks**, Qtr / Half / Full price labels
  and a printable full-menu page at `/menu`.
- **Order online** via WhatsApp/phone (direct), Swiggy or Zomato.
- **Events & catering** enquiry form that opens WhatsApp with the details filled in.
- Gallery, reviews (links to your real Google / Zomato reviews), map that loads
  on demand, storefront photo so people recognise the place.

**Behind the scenes**

- `Restaurant` + `Menu` structured data, sitemap, robots, web app manifest,
  proper favicon / app icons and a share image for WhatsApp/Instagram links.
- Security headers (CSP, HSTS, frame protection) from `next.config.mjs`.
- Accessible: one `h1` per page, skip link, keyboard-friendly carousels with
  pause controls, visible focus, WCAG-checked contrast.

## Editing content

| What | Where |
|---|---|
| Phone, WhatsApp, address, **opening hours**, Swiggy/Zomato/Instagram links | `data/site.js` |
| Menu items, prices, veg / non-veg | `data/menu.js` |
| Ready-made meals (dishes, portions, how many) | `data/meals.js` |
| Guest reviews shown on the site | `data/reviews.js` (real reviews only) |
| Signature dishes (which seven, their photos and lines) | `DISHES` in `components/SignatureDishes.jsx` |
| Dishes in the hero slideshow | `SLIDES` in `components/Hero.jsx` |
| Words in the scrolling marquees | `app/page.js` |
| The WhatsApp order message | `cartMessage` in `lib/cart.js` |
| Photos | `assets/photos/` then `npm run images` |

Signature dishes, the hero, the rice and bread bands, the platters and the
order buttons read their names, prices and veg/non-veg marks from
`data/menu.js`, so a price change only needs to be made once.

### Adding or replacing a photo

1. Put the image in `assets/photos/` named like `paneer-butter-masala.webp`
   (PNG/JPG work too; transparent cut-outs look best for dishes).
2. Add it to the `IMAGES` list in `scripts/optimize-images.mjs` with a preset
   (`cutout`, `photo`, `background` or `backdrop`).
3. Run `npm run images` — it writes the responsive files to `public/media/` and
   updates `data/images.json`. Unchanged photos are skipped.
4. Use it: `<Picture name="paneer-butter-masala" alt="…" sizes="…" />`.

## Development

```bash
npm install
npm run dev        # http://localhost:4173
npm run lint
npm run build && npm start
```

Requires Node.js 20.9 or newer.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.yourdomain.in`) in your hosting
provider when you move to a custom domain; canonical URLs, the sitemap and
structured data use it.

## Project structure

```
app/
  layout.js          fonts, metadata, structured data, header/footer
  page.js            home page sections
  menu/page.js       full menu page (+ Menu structured data)
  globals.css        design system and all styles
  icon.svg, apple-icon.png, opengraph-image.jpg, manifest.js, robots.js, sitemap.js
components/          one file per section / UI piece (Hero, MenuExplorer, Events…)
                     Motion.jsx: all scroll motion (GSAP, ScrollTrigger, SplitText, Lenis)
                     OrderSheet.jsx, OrderCart.jsx, AddToOrder.jsx: ordering
data/                site facts, menu, reviews, generated image manifest
lib/                 opening-hours logic, the WhatsApp order (cart.js), media-query hook
assets/photos/       high-quality master photos (not served directly)
assets/fonts/        self-hosted Anek (Latin and Gurmukhi) and Geist Mono subsets (OFL)
scripts/             image pipeline and brand-asset generator
public/media/        generated AVIF/WebP files (content-hashed, cached forever)
```

## Restaurant info

- **Address:** 3/16, Shankar Road, Block 3, Old Rajinder Nagar, New Delhi 110060
- **Phone:** +91 99102 97708 · **WhatsApp:** +91 82527 34533
- **Order online:** [Swiggy](https://www.swiggy.com/city/delhi/flavours-of-punjab-shankar-main-road-rajinder-nagar-rest9826) · [Zomato](https://zomato.onelink.me/xqzv/5ynak9ns)

## License

All rights reserved. This website and its content are the property of
Flavours Of Punjab. Anek Latin, Anek Gurmukhi and Geist Mono are used under
the SIL Open Font License (`assets/fonts/OFL.txt`); brand icons are from Simple
Icons (CC0). GSAP is used under its standard no-charge license and Lenis under
the MIT license.

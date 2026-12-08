# Design references for the Flavours of Punjab redesign

These are captures of three websites the owner likes for their design, typography and motion. They are reference material only. Nothing in the site's code was changed.

## How the captures were made

- Headless Chromium through `playwright-core`. Desktop viewport 1440×900. Phone viewport 390×844 (`isMobile`, `hasTouch`, deviceScaleFactor 2).
- Desktop runs: load the page, wait 4 s, take the first screen. Then 16 mouse-wheel steps of 450 px. Each step has two frames: `NNa-mid` 120 ms after the scroll (motion caught mid-way) and `NNb-settled` 900 ms after it. Then hover the nav links, the first two buttons and the first card or image (`desktop-hover-*`).
- Phone runs: first screen plus 6 settled scroll steps (`mobile-*`).
- 16 steps × 450 px covers only the first ~7,200 px of each page. None of the three pages reached its footer.
- Each folder holds `data.json` (failed requests, computed type styles, fonts, scripts, globals, canvases, @keyframes, html/body classes, generator tag) and `dom-structure.json` (section classes, heading outline, `data-*` animation hooks, video sources).
- All screenshots are JPEG at quality 60. The whole folder is about 9 MB.

| Folder | Site |
|---|---|
| `polpharma/` | https://www.polpharmabiologics.com/ |
| `chande/` | https://www.chandebootcamp.com/ |
| `ptsd/` | https://ptsd-hq.vercel.app/ |

---

## 1. Polpharma Biologics: www.polpharmabiologics.com

**Important: this site could not be seen as designed.** The sandbox network only allows the site's own domain. All of its CSS, JS, fonts and videos come from other hosts, so the page rendered as unstyled HTML (Times New Roman, blue links, no layout). The screenshots only show the raw document order, the large inline-SVG logo and a faint grey circle graphic. Everything below the logo comes from the HTML (`dom-structure.json`, `data.json`), not from seeing the site. Look at the live site in a normal browser before borrowing anything from it.

### Blocked hosts (all `net::ERR_TUNNEL_CONNECTION_FAILED`, desktop and mobile)
- `cdn.prod.website-files.com`: Webflow CSS, JS and images (7 requests)
- `cdn.jsdelivr.net`: GSAP, ScrollTrigger, SplitText, CustomEase, Flip, Barba, Lenis, Swiper, Unicorn Studio (11)
- `unpkg.com`: `smooothy` slider (1)
- `cdn.odyn.dev`: a custom bundle, `bundle.js` and `bundle.css` (2)
- `d3e54v103j8qbb.cloudfront.net`: jQuery for Webflow (1)
- `polpharma.fra1.digitaloceanspaces.com` and `polpharma.fra1.cdn.digitaloceanspaces.com`: hero and section videos (5)
- `snap.licdn.com`: LinkedIn analytics (1)

### What the site is
The corporate site of a biosimilar drug developer and manufacturer. It is built in Webflow (`meta generator = Webflow`, html class `w-mod-js`). Hero headline: "Biosimilarity isn't discovered. It's engineered." Subline: "Precision in every molecule."

### Layout (from the HTML, not seen)
Section order: `is-home-hero` → `is-home-how-it-works` (full-bleed background video with overlay) → `is-home-we-know` → `is-home-key-pillars-intro` (4 numbered steps with `data-step` and `data-dot` progress dots, which suggests a pinned, stepped section) → `supply-section_parallax-wrapper` → `is-home-concept` → `is-dark is-100dvh` (full-height dark section with an "Autoinject_deepgreen.webm" product video) → pipeline → `is-meet` (team) → `is-insights` (Swiper carousel) → `is-join` → `is-home-cta` → `is-footer-bottle-reveal` (footer with a bottle reveal). The page alternates light and dark themes (`data-page-theme=dark`).

### Typography and colour
Not visible, because the font CSS was blocked. `document.fonts` was empty. The only visible brand element is the inline SVG logo: a wordmark "POLPHARMA BIOLOGICS" in a geometric grotesk, next to a rounded square with a circle cut out and a solid circle. It rendered in exactly `#0000EE`, but that is the browser's default link colour inherited through `currentColor`, **not** the brand colour. The real palette is unknown. The Webflow stylesheet is named `polpharmaxwidehue…`, which hints at a wide typeface. That is unconfirmed.

### Motion (inferred from scripts and attributes, not seen)
- **Page transitions:** Barba.js (`data-barba=wrapper/container`, `data-transition-wrap`, `data-transition-dark`).
- **Smooth scroll:** Lenis 1.0.23 (`data-lenis-scroll-to="#section-hiw"` on the scroll cue).
- **Text reveals:** GSAP SplitText (`data-split=heading`, `data-hiw-split`, `data-reveal=ui | our-goal | pillars`), with CustomEase curves.
- **Parallax:** `data-parallax=trigger`, start 0 to end 40 (%) from "top top". Also `data-footer-parallax` for the footer reveal.
- **Clip and divider reveals:** `data-bracket-clip`, `data-hor-divider-reveal`, `data-img-scale` (images scale on scroll), `data-square-opacity`.
- **WebGL:** two Unicorn Studio scenes (`data-us-project=…`). This is a no-code WebGL effects tool. Only the `UnicornStudio` global existed, because GSAP etc. never loaded.
- **Scroll-scrubbed video:** a file named `Hero_vertical-scrub-mobile.mp4` suggests the hero video plays as you scroll.
- **Carousels:** Swiper, autoplay 3 s, 1.8 s slide speed, centred, draggable, looping.
- `@keyframes dotPulse` (inline CSS): a pulsing dot.
- `Flip` plugin is loaded, probably for layout morphs (e.g. nav or filters).

### Data collected
- Fonts loaded: none (blocked). Computed styles are browser defaults: h1 32px/700 Times New Roman, and so on.
- Globals present: `UnicornStudio` only. Canvases: 0. Keyframes: `dotPulse`.
- Scroll height unstyled: 119,037 px. This is meaningless without CSS.

### Ideas for Flavours of Punjab
These are inferred, so check them on the live site first.
1. A short, confident two-sentence hero claim in the "isn't X. It's Y." form, e.g. "Butter chicken isn't made. It's slow-cooked for 12 hours."
2. A numbered, pinned "how it works" sequence with progress dots for the kitchen story: tandoor → marinade → dum → plate.
3. A full-height dark section with a looping close-up food video (`100dvh`) as a pause between light sections.
4. A footer "reveal": the last section lifts away to uncover the footer, with a dish or lassi glass instead of the bottle.
5. Barba-style page transitions between Menu, About and Reservations so the site feels like one continuous app.

---

## 2. Chande Bootcamp 2026: www.chandebootcamp.com

### What the site is
The event site for a three-day retreat for Vietnamese designers (2–4 October, KE Retreat, Hanoi), run by the "Mingg Patreon" design community. It shows an Awwwards "Site of the Day" ribbon. It is hand-built: no CMS generator tag, and around 32 custom `chande-*.js` modules on top of GSAP, Lenis and Barba. No requests were blocked, so everything rendered as designed.

### Layout and grid
- **Header:** a full-width segmented bar 60 px tall, made of colour blocks that line up with the page columns. A cream logo block with a live clock ("HANOI 23:55 GMT+7"), a black block, a slate block "01 GALLERY", a forest-green block "02 ABOUT", and a lime square with a 4-dot menu icon. The header blocks sit on the same column lines as the content below, so the grid is visible.
- **Grid:** about 6 columns of 240 px at 1440 wide. A narrow left column (~190 px) is **sticky** for the whole first part of the page. It holds the event dates, the one-line description and a "VIDEO RECAP" thumbnail. It stays in place from frame 01b to frame 08.
- **Hero (frame 01b):** the left half is a dark panel with staggered portrait tiles of speakers. The tiles have different heights, each with a "01 KENNY HO"-style caption tab in dark/forest/lime. The right half has a huge black uppercase stack "CHANDE / BOOTCAMP / BY. MINGG" with "(©26)" right-aligned. Below it is a canvas "field" of square tiles shading from pale to lime to near-black green, like a pixel mosaic dissolving. Under that is a row of pill/capsule shapes in cream and lime (`data-marquee`, a marquee strip).
- **Sections (top to bottom):** manifesto headline with inline icon pills → large photo with "06 YEARS" / "CHANDE." text in the right column → invitation-card photo → layered stripe transition → full-bleed workshop photo with a scrapbook collage pinned over it → cream manifesto with scroll-filled text → giant circle "eyes" → roles list → agenda (dark, "04 OCT" with a day counter "D-8-1" and prev/next arrows) → more beyond the captured range.

### Typography
- **Phudu** (weights 500, 600, 700): a condensed, heavy display sans used for almost everything, always UPPERCASE.
  - h1: 80px, weight 700, letter-spacing −3.2px (−0.04em), line-height 57.6px (0.72, so the lines overlap and touch).
  - h2: 79.5px, weight 700, −0.04em, line-height 0.78.
  - h3: 36px, weight 700, −0.02em, line-height 0.78, colour slate `rgb(92,97,97)`.
  - Body p: 12px, weight 500, uppercase, −0.02em, line-height 0.98. Colour `rgb(16,42,25)`, a very dark green.
- **Geist Mono 500:** nav labels and small "terminal" paragraphs. 12px uppercase, −0.24px. Long body copy in the dark columns is set in mono, inside `[ BRACKETS ]` for labels.
- **Google Sans Flex 700:** used in a few places.
- **Herr Von Muellerhoff:** a handwriting script for signatures on the ticket card. It was "unloaded" at capture time.
- Mobile h1 is 58px with the same proportions.

### Colours (sampled from screenshots)
- Cream page `#F5F2ED` (body `rgb(244,243,235)`, html `rgb(245,240,227)`). Header cream `#E5DFD3`.
- Near-black green `#0F1513` and dark panels `#131313`.
- Slate `#2B3939`. Forest green `#236D3C`. Electric lime `#65F323`. Text dark green `rgb(16,42,25)`.
- Small accent outlines in orange and yellow on the inline icon pills. A red rubber-stamp colour on the ticket card.

### Motion and interaction (seen in frames and named in the scripts)
- **Loader / intro:** at 4 s the page is still in its loading state (html class `cl-loading`). It shows a cream screen with a faint dot-grid in two blocks and a dark band at the bottom with a noise texture. In frame 01a (mid-scroll) the dot-grid is still breaking up, so the loader dissolves into the hero as a pixel/dot transition. The phone first screen at 4 s is still a dark loader.
- **Film grain:** html class `film-on` and `chande-film.js` add a grain overlay. You can see the noise in the dark band of the first screen.
- **Smooth scroll:** Lenis (html class `lenis`). Scroll moved by exactly 450 px per step, so there is no scroll-jacking.
- **Pixel field:** a canvas tile mosaic (`data-field-tiles=41`, `data-field-flip=y`) under the hero title. Tiles flip and shade in a green gradient.
- **Pixelated portrait reveals:** small canvases 176×225 match the speaker tiles. `data-levels=6/4` means the images resolve from coarse pixels to sharp (`chande-imgtiles.js`).
- **Section colour switch:** between 02a and 02b the background under "AN EVENT FOR ALL DESIGNERS…" flips from cream to near-black as the section takes over.
- **Image wipes:** 04b shows a lime block sliding over the hill-road photo. 05a (mid) shows nested concentric rectangles in lime, forest and cream closing in like a frame-in-frame wipe, and 05b has settled on the next photo (invitation card). 07a and 08a show horizontal bands of greens and creams stacking (a "blinds" transition) before the full-bleed workshop photo.
- **Pinned scrapbook:** frames 09–14. The workshop photo stays fixed while collage items appear one by one with each scroll step: a boarding-pass ticket "03 DAYS / WORKJAM CHILL & FUN (CHAN)" with red stamps and a signature (10b) → a "46 DESIGNERS JOINED CHAN" postage stamp (11b) → "IMMERSED IN NATURE" photo with tape, "CHILL" sticker, "SHARE TO UNDERSTAND" photo (13). The items are slightly rotated like stickers.
- **Section sliding over:** in 14a/14b the cream manifesto section slides up over the pinned photo.
- **Scroll-scrubbed text colour fill:** in "AMID THE RELENTLESS (RISE OF AI). WE LONG FOR A SPACE ROOTED IN NATURE…" each word goes from pale grey to lime to black as you scroll. The mid frames (14a, 15a) show the fill front moving through the paragraph.
- **Circles / eyes:** large ring shapes (lime ring on dark, forest ring on cream, dark ring on lime) appear in frame 16. `chande-eye.js` suggests they track the cursor. That could not be confirmed with a static pointer.
- **Text scramble:** `data-scramble` and `chande-scramble.js` mean some labels scramble through characters before settling. This was not caught in frames.
- **Other scripts with no visible capture:** `chande-tilt.js` (tilt on hover), `chande-bubble.js`, `chande-koi.js`, `chande-sign.js` (animated signature), `chande-chips.js`, `chande-steps.js`, `chande-poster.js`, `chande-flyer.js`, `chande-titlefx.js`, `chande-parallax.js`.
- **Hover:**
  - "EXPLORE GALLERY" and "ABOUT US" pill buttons switch between lime and dark fills (compare `desktop-hover-01` with `desktop-hover-02`).
  - A small green butterfly sprite appears near the pointer in several hover frames. This is probably the custom cursor follower (`chande-cursor.js`).
  - The agenda prev/next arrows showed no visible change.
  - The hovered hero portrait (`desktop-hover-05-card`) showed no visible change in the settled frame.
- **Page transitions:** Barba with `data-transition-label` and `data-slot=name/order`, which suggests a labelled overlay on page change. Not captured.

### Data collected
- Globals: `gsap`, `Lenis`, `barba`. ScrollTrigger and SplitText are not used: the motion is custom code plus CustomEase.
- Canvases: 17, including 1440×988 and 1440×900 full-screen overlays, 4 portrait tiles, 760×112 strips and 351×351 circles.
- @keyframes: `hero-dot`, `cmenu-ln`, `hs-pills`, `hs-pills-m`, `hs-pills-sm`, `hs-pills-ag`, `hs-dots`, `hs-line-grow`, `hs-line-in`, `hs-line-out`, `hs-bar`, `ab-journey`.
- html classes: `film-on cl-loading lenis`. Body has no class. No generator tag. Page height 15,611 px.
- Scripts are all first-party: Vercel Insights, Barba, Lenis, GSAP, CustomEase and the `chande-*.js` modules.
- Blocked hosts: **none**.

### Ideas for Flavours of Punjab
1. **A segmented colour-block header** that lines up with the page grid, using the restaurant's palette (e.g. cream / tandoor black / saffron / mustard-field green). Include a live clock "AMRITSAR 19:30 IST · Kitchen open".
2. **A pinned scrapbook moment:** one full-bleed photo of a busy table, with items appearing as you scroll: a menu card, a "since 19xx" stamp, a handwritten chef's note, Polaroids of dishes, a review sticker.
3. **A scroll-filled manifesto paragraph** (words fill from grey to saffron to black) for the restaurant's story. It is cheap to build and very effective.
4. **Pixel-to-sharp image reveals** for dish photos, and a tiled "field" texture inspired by phulkari embroidery instead of plain pixels.
5. **Condensed uppercase display type with very tight leading (~0.75)** for section titles, set against a small mono for prices and details, e.g. `[ ₹ 420 · SERVES 2 ]`.

---

## 3. PTSD HQ: ptsd-hq.vercel.app

### What the site is
A small agency that runs the online side of local Indian businesses: Instagram, Google Maps, websites, WhatsApp and GST/licences. The joke name is "Posts. Traffic. Sales. Delivered." and "Not that PTSD. The good one." The whole site is a drone food-delivery metaphor: pre-flight checks, an "Order #PTSD" tracker, and pricing that reads "Start with the thali. Add extras when you're hungry."

**Note:** the site's "Work · The receipts" list names **Flavours of Punjab** as client 02 ("A restaurant website that takes hungry people from search to the table"), alongside Ballu's Resort, Kerala Coastal and Laundry Express.

It is a Vite bundle (`assets/main-*.js`) on Vercel. It uses three.js r187 (`data-engine="three.js r187"`), bundled, so there is no `THREE` global. No requests were blocked.

### Layout and grid
- **Gate (first screen, before entering):** a near-black page with a giant cream "PTSD" centred. Under it is the tagline with each word in its own colour (coral, periwinkle, yellow, mint) and a yellow tilted sticker-pill "Not that PTSD. The good one." Bottom left: a pre-flight checklist with green dots "PROPS · BATTERY · GPS LOCK · PARCEL LOADED". Top right: "CLEARED FOR TAKE-OFF 100" (a load counter in yellow mono). Bottom right: two pills, "Enter with sound" (mustard) and "Silent mode" (outline). Scroll is locked (`lenis-stopped`) until you choose. These captures used "Silent mode".
- **Header after entering:** "PTSD [HQ]" logo on the left. In the centre, a capsule nav with numbered items "01 Services 02 Work 03 Price 04 Free check". On the right, the pills "Sound off", "Ask us" (green live dot) and "Menu". On phones the centre nav collapses to "…", a green dot and "Menu".
- **Hero:** "PTSD" in black at full width (~680px letters) on paper. A 3D drone carrying a cardboard parcel hovers in front. A red circular sticker reads "Not that PTSD. THE GOOD ONE." Below: the tagline, a short intro, the CTAs "Free check on WhatsApp" (black pill with WhatsApp icon) and "See the problem ↓" (outline pill), and a "What else could PTSD stand for?" re-roll link.
- **Fixed bottom HUD:** drone telemetry on the left in mono ("DRN-01 ALT 68 m SPD 0.0 m/s BAT 98%"). In the centre, a pill order tracker: "Order #PTSD • Posts • Traffic • Sales • Delivered" plus a status ("Packing your order" → "Traffic on the way" → "Sales on the way" → "Out for delivery" → "Delivered. All four."). The dots turn green as you pass each section.
- **Section sequence and background colours:** paper (hero) → ink "Red flags" problem list → **red** "P · Posts" → **blue** "T · Traffic" → **yellow** "S · Sales" → **green** "D · Delivered" → paper "Lowkey or highkey" comparison → ink "Work · The receipts" → (beyond capture) pricing thali, quiz, FAQ "Asked before every order.", "PLACE YOUR ORDER."
- **Service sections:** a two-column layout. Copy on the left: kicker "01 / 04 · POSTS", headline, chips list, and a quote box in a contrasting colour. A product mock on the right or left: an Instagram reel phone card, a Google Maps card with pin and an "Ads reach people within 1 km" slider, two phone mockups "FRESH FROM THE TANDOOR", or a fan of GST/FSSAI/Udyam forms. A huge **outline-only letter** (P/T/S/D) with a thin vertical guide line sits at the far side.

### Typography
- **Mona Sans Variable** (weights 200–900) only. It is a variable sans with a width axis. The display text looks strongly condensed, while body copy is normal width.
  - Section h2: 89px, weight 720, −3.57px (−0.04em), line-height 0.96, sentence case.
  - Big row titles (h3, e.g. "BALLU'S RESORT", "NOT ON GOOGLE MAPS"): 109px, weight 860, uppercase, −0.012em, line-height 0.84.
  - Hero letters: 518–680px, weight 860, uppercase, line-height 0.76–0.84.
  - Body and nav: 17px, weight 450, line-height 1.5. Buttons: 14–15px, weight 650–700. Labels: small uppercase kickers with a leading em-rule ("— THE PROBLEM · RED FLAGS").
- **Highlight device:** a key phrase in each headline sits in a solid inverted box, like a marker highlight: "**Online, it's a ghost town.**", "walk **in.**", "**searches for you.**", "**order placed**", "**Pick one.**", "**already delivered for.**".

### Colours (sampled)
- Paper `#EEE8D8` (computed `rgb(238,232,218)`). Ink `#15110E` (computed text `rgb(18,17,16)`).
- Section colours: red `#D0351F`, blue `#2442B0`, yellow `#F3D22B`, green `#0E5D3E`.
- The tagline words reuse those four colours on the paper hero. On the dark gate they are lighter (coral, periwinkle, yellow, mint).
- Accents: WhatsApp-style green dots and yellow "Fixed by" badges.

### Motion and interaction
- **Gate → site transition:** frames `00b` (250 ms after click) and `00c` (1250 ms) show the cream PTSD letters scaling and the dark gate giving way to the paper hero. By 1.25 s the hero is settled. The gate has its own keyframes: `gate-fade`, `gate-rise`, `gate-up`, `gate-wrong-out`, `gate-strike`, `gate-right`, `gate-sorry`. That suggests the "PTSD" meaning is struck out and corrected ("wrong" → "right", "sorry"). Only the end state was captured.
- **Sound design:** an opt-in "Enter with sound" mode and a persistent "Sound off" toggle. Not tested, because headless has no audio.
- **3D drone (three.js, 518×632 canvas):** it flies to a new position for every section (`data-drone="x y scale rot"` per section, separate `data-drone-m` for mobile). Between mid and settled frames it moves across the screen with its parcel swinging below. It follows the scroll the whole way down and "delivers" to each letter section (`data-deliver=P`).
- **Hero exit:** on the first scroll the giant PTSD letters fade to grey and slide up behind the drone (01a).
- **Background colour transitions:** the page background changes colour per section (`data-bg=red/blue/yellow/green/ink/paper`). Mid frames (05a, 07a, 09a) show the new colour already in place while the next section's content is still fading or sliding in.
- **Strike-through reveal:** in the Red flags list, rows start as dim grey text and brighten as they enter. A red line then draws through each one ("NOT ON GOOGLE MAPS", "LAST POST: DIWALI 2022", "LEFT ON READ", "GST NOTICE IN A DRAWER") and a yellow "Fixed by [P/T/S/D]" badge pops in on the right (03a vs 03b).
- **Outline letter → solid letter:** the big P is outline-only at section start (05b) and solid cream later (06b), so it appears to fill as the section progresses.
- **Delivery toasts:** after each section a small dark toast slides in under the header ("POSTS DELIVERED: The algorithm finally knows your name.", "TRAFFIC DELIVERED: You're on the map. Literally.", "SALES DELIVERED", "DELIVERED: GST sorted. All four letters, one team.").
- **Card stacks:** reel cards fan out at an angle in 06b, and the GST forms fan out in 12. They spread from a stack as they settle.
- **Lowkey/Highkey toggle:** a segmented switch flips between two "timelines" of the same shop. The rows (Google, Instagram, WhatsApp, Paperwork) change text and the giant word changes from grey "GHOST TOWN." to red "MAIN CHARACTER." The "MAIN CHARACTER." headline then stays pinned at the top while the Work section scrolls under it (16b).
- **Count-ups:** `data-count=2140 / 18400 / 960` are numbers that count up. They were beyond the captured range.
- **Custom cursor:** html class `has-cursor` and `data-cursor` labels. Hovering any nav item puts a ~80px cream circle over it with a one-word label ("HQ", "Go", "Sound", "Ask"); see `desktop-hover-01…07`. Other labels exist for "WhatsApp", "Scroll", "Reroll" and "Menu".
- **Hover on the map card (`desktop-hover-08`):** the card shows a red location pin, a pulsing radius, a "Your Business ★ 4.8 · 312 reviews · Open now" listing, and buttons Directions/Call/Website. The "within 4 km" slider value changed (1 km → 4 km) between frames, so it is live or animated.
- **Other keyframes:** `live` (pulsing status dot), `bar`, `scrollcue`, `marquee`.
- **Phone:** the same story. The gate stacks vertically, the drone and sticker stay, the bottom order tracker stays as a pill, and the outline letters and colour sections carry over.

### Data collected
- Globals: `lenis` only (instance). GSAP and three.js are bundled, so they are not exposed. Canvas: 1 (518×632, the drone).
- @keyframes: `gate-fade gate-rise gate-up gate-wrong-out gate-strike gate-right gate-sorry live bar scrollcue marquee`.
- html classes after entering: `has-cursor lenis lenis-scrolling lenis-smooth past-hero`. Body class `is-loading` while on the gate.
- Scripts: `assets/main-DtD-oEpC.js`, Vercel Insights, Vercel Speed Insights. No generator tag. Page height 14,616 px.
- Blocked hosts: **none**.

### Ideas for Flavours of Punjab
1. **One narrative metaphor for the whole site,** like PTSD's drone delivery. For example "From tandoor to table": a fixed bottom order tracker "Order #FOP • Marinated • Tandoor • Plated • Served" that fills in as you scroll the menu story.
2. **A flat colour per menu section:** e.g. turmeric yellow for Starters, tandoor red for Mains, deep green for Vegetarian, ink for Bar, paper for About. The background switches as each section enters.
3. **Marker-box highlights** on one phrase per headline ("Butter chicken that **people drive across town for.**"). It's cheap and gives a strong, consistent voice.
4. **A cursor circle with one-word labels** on links and dishes ("Order", "Book", "Menu", "WhatsApp"). Add a small hovering 3D or illustrated object, e.g. a steaming handi or a delivery bike, that travels down the page with the reader.
5. **A playful "thali" pricing or combo builder** ("Start with the thali. Add extras when you're hungry.") and a Lowkey/Highkey-style toggle, e.g. "Weeknight dinner / Big Punjabi party", that swaps the content to show catering vs à-la-carte.

---

## Cross-site takeaways

- Two of the three sites (Chande, PTSD) use **condensed, heavy, tightly-leaded display type (line-height ~0.75–0.85, −0.04em tracking)** paired with a small mono or plain sans for detail.
- All three use **Lenis smooth scroll**. Two use **Barba page transitions** and **GSAP**.
- Both visible sites rely on **strong flat colour blocks** rather than gradients, on a **warm off-white "paper" base** (`#F5F2ED` / `#EEE8D8`), not pure white. That fits a warm, earthy Punjabi palette.
- Both visible sites have **one memorable signature device**: Chande's pinned scrapbook and pixel field, and PTSD's drone, gate and order tracker. Both add **custom cursors** and **small sticker/stamp graphics**.
- **Polpharma needs a manual look** in a normal browser. Its styling, video and WebGL were all blocked here.

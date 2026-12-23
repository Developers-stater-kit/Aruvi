# Aruvi House

A responsive Next.js build of the approved Aruvi House design: a **fictional** boutique stay in Wayanad, Kerala, made as a portfolio concept. Every picture is a computer-made render and every rate is a sample. The booking flow is a prototype: it never takes payment, never asks for card details and never sends a booking anywhere.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | `tsc --noEmit`, strict mode |
| `npm test` | Unit tests (Vitest): prices, seasons, dates, booking rules |
| `npm run check:lines` | Fails if any source file is over 400 lines |
| `npm run assets` | Rebuilds `public/images` (WebP) and the icons from `assets/source` |

Copy `.env.example` to `.env.local` to set the site address, allow indexing, or pretend today is another date (`NEXT_PUBLIC_ARUVI_TODAY=2027-11-01`) to check seasons and the calendar. None of these are secrets. The repository holds no keys.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), CSS Modules over global design tokens. One runtime library: [Lenis](https://github.com/darkroomengineering/lenis) for eased wheel scrolling (about 5 KB gzipped). No UI, animation, icon or date libraries: the stepped stream line, the Season Dial, the calendar, the gallery, the reveals and the parallax are written here.

## Motion: changed at the client's request

The brief allowed only M1 to M5 and ruled out a preloader, page transitions, scroll reveals and parallax. After the first build the client asked for a richer, cinematic feel and chose all four, so these now override the brief:

| What | Where | Notes |
| --- | --- | --- |
| Intro curtain | `components/motion/Preloader.tsx` | First page of a visit only. The lockup wipes in, അരുവി rises, then the forest curtain lifts on the stepped line. 1.9 s at least, 4.2 s at most. |
| Cinematic hero | `components/home/Hero.module.css` | The picture fills the screen below the header and settles from a slow zoom, with the headline in ivory over it and the booking bar on its lower edge. M1 (the hero line) was removed along with the stepped edges. |
| Page transitions | `app/(site)/template.tsx`, `styles/motion.css` | React `<ViewTransition>`: the old page lifts and blurs away, and the new one rises through an opening clip. The room-picture morph (M3) still runs inside it. |
| Scroll reveals | `components/motion/ScrollMotion.tsx` | Headings rise out of a mask, text lifts in, pictures open upward and settle from a zoom. Classes are removed once each element has arrived. |
| Parallax | same | Pictures 320 px or taller drift about 7% slower than the page. |
| Smooth scroll | `components/motion/SmoothScroll.tsx` | Mouse wheel only; touch scrolling stays native. Stops while the menu or the intro holds the page. |
| Film grain | `styles/motion.css` | A still noise layer at 6%, which also softens the concept renders. |

Every item is off for `prefers-reduced-motion` and in print. Without JavaScript nothing is hidden, and the curtain hides itself after 5 s if scripts fail. `/book` has no reveals or page transitions, so the booking flow stays immediate.

Reveals read element positions on each scroll frame instead of using an `IntersectionObserver`, because Chromium applies a target's own `clip-path`: a fully clipped heading is never reported as visible and would stay hidden.

## Straight picture edges and page scale: changed at the client's request

**No stepped crops.** The handoff cut pictures along the stepped stream line (3.5): notched heroes, a four-step Season Dial, room cards hanging at three heights. The client found the crops odd, so every picture is now a plain rectangle:

- `SteppedEdge` is kept as a mask: a shape with one level, or with `t: 0` (a square corner), and `stroke: 0` gives a straight edge and no line.
- The Season Dial's seasons sit in one row along a straight line (`--step: 0px`).
- The homepage room cards are three equal cards in a row, and the Dining menu columns share one straight rule.

The stepped line now appears only in the logo, the intro, the route climb drawing, the house plan and the booking progress line.

**Page scale.** At 100% the 1:1 boards felt too big, so `body` is zoomed by `--zoom` (tokens.css):

| Screen | Zoom |
| --- | --- |
| Phones | 0.92 |
| Tablets | 0.9 |
| Laptops, 1200–1599 | 0.85 |
| 1600 and up | 0.9 |

- Media queries still use the real screen width.
- Anything sized to the screen must divide by the zoom, e.g. `calc(100svh / var(--zoom))`.
- The zoom sits on `body`, not `html`, so page height and scroll position are both in screen pixels, which smooth scrolling relies on.
- `--content` now runs margin to margin (up to the 1920 page cap), so every section shares one left edge at every width.
- Checked in Chromium. CSS `zoom` is supported in current Chrome, Edge, Safari and Firefox (126+).

**Layout clean-up after the straight edges.** Without the stepped cuts, a few sections collided or drifted:

- **Architecture (home):** now a two-column grid on forest. A full-bleed facade picture comes first, then the copy on the left, with the wall photo and its caption on the right. On tablet and phone the wall photo is hidden.
- **Dining band (home):** the picture runs full width. Below it, the title sits on the left, and the text and link sit on the right.
- **A day in season (home):** the picture stretches to the panel's height, so neither side has an empty foot.
- **Rooms (home):** the three cards line up evenly, with no staggered offsets at any width.
- **Condensed header:** has a hairline and a soft shadow, so it no longer merges into forest sections.
- **Season details:** aligned to the page margins like every other section.
- **House host:** the laterite rule is removed.
- **Page and gallery heroes:** cut about 40 px higher so titles have room, with the gallery arrows moved to match.
- **`<body suppressHydrationWarning>`:** silences warnings caused by browser extensions (such as Grammarly) adding attributes to `body`.

**Logo.** The ARUVI wordmark from the handoff stays the logo, unchanged. `Lockup` in `components/brand/Wordmark.tsx` sets the stepped-stream symbol beside it, in the header, mobile menu, booking header, footer and intro.

## Layout of the code

```
src/
  app/                 routes. (site)/ has the header, footer and mobile booking bar;
                       book/ has its own header (notice, wordmark, progress line)
  components/
    brand/             Wordmark, StreamSymbol, Lockup, SteppedEdge (the stream line and edges)
    motion/            Preloader, SmoothScroll, ScrollMotion
    ui/                Button, TextLink, Picture, ArtPicture, Field, Icons
    layout/            SiteHeader, MainNav, MobileMenu, SiteFooter, FixedBookingBar,
                       PageIntro, ForestSplit, ThreeNotes, RowsPage, NotFoundView
    home/ season/ rooms/ experiences/ travel/ journal/ contact/
    booking/           BookingProvider (state, address, storage), BookingHeader,
                       BookingProgress, Calendar, GuestSteppers, StepDates, StepRoom,
                       StepExtras, PreferencesForm, StepDetails, Summary, Confirmation
  data/
    data-constant.js   the single entry for all content and configuration
    content/*.js       the modules it re-exports
  lib/                 dates, season, pricing, availability, validation, format,
                       stepped (line paths), intro, hooks, booking/* (rules, reducer, init)
  styles/              tokens.css, base.css, type.css, motion.css
  types/content.ts     types for every content record
tests/unit/            Vitest suites
scripts/               build-assets.mjs, check-lines.mjs
```

### `data-constant.js`, split into modules

All copy, prices, seasons, rooms, experiences, availability and image records are read through `src/data/data-constant.js`. It is one import for every component, as the brief asks, but it re-exports smaller files in `src/data/content/` instead of holding everything itself.

The trade-off: a single file would exceed the 400-line rule several times over and would be hard to review. Split modules keep each part short and let client bundles take only what they use, because the bundler tree-shakes named re-exports (the travel and journal copy, for example, never reaches `/book`). The cost is one more hop when looking for a string. Search `src/data/content/` by page name.

## Decisions where the handoff left room ([R])

- **The M1 hero line** was removed with the stepped edges (see above). The tablet edges on Dining, Experiences and the room gallery follow the handoff's [R] shapes, scaled to the 820 board.
- **Room panel price** shows the next season's sample rate until dates are chosen, then the real per-night total for the stored dates.
- **The climb drawing on tablet** keeps the drawing but moves its labels into a four-column list underneath, because at 820 px the drawing's own labels would be about 10 px.
- **House plan on tablet and phone** side-scrolls as specified, but is drawn at least 1000 px wide instead of 720, so room labels stay about 12 px.
- **/book on phones** keeps the menu button shown on the ReserveMobile board; desktop has no navigation, as on the Reserve board.
- **Step 4 labels**: required fields keep the board's plain labels; optional fields add "(optional)".
- **Loading state (M5j)** is not shown: availability comes from a local sample file and the search is synchronous, and the handoff forbids adding a false delay.
- **Contact details** are placeholders in the approved copy (`[Phone number]` and so on) and are shown as text, not as links, because there is nothing real to call.
- **Links kept where a board omits them** (for example the FAQ link on Contact) follow the handoff's "Leads to" lines.

## What is real and what is not

- No booking is made, no payment is taken, no card is asked for. The confirmation shows a **sample** reference (`ARV-` and four random digits, made in the browser) and says "This is a prototype. Nothing has been booked."
- The contact form checks its fields in the browser and then says "Thank you. This is a prototype, so nothing was sent." It does not pretend to deliver anything.
- Availability, rates, tax (18%) and extras are samples from `src/data/content/`.
- Dates, guests, room and extras are kept in `sessionStorage` for the visit. Guest name, phone and email stay in memory only and never go into the address or storage.
- Search engines are told not to index the site unless `NEXT_PUBLIC_ALLOW_INDEXING=true`. There is no hotel structured data.

## Hooking up real services later

These need a real backend and are deliberately not faked: availability and inventory, payment, sending enquiries and booking emails, and real contact numbers. Each has one place to plug in: `lib/availability.ts`, the `confirm` action in `components/booking/StepDetails.tsx`, `components/contact/ContactForm.tsx`, and `data/content/site.js`.

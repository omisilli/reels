# reels

Shoppable reels for a store: a strip of video cards on the page — each card
a group of clips, each clip with its own product — that opens into a full
view. No dependencies.

```sh
npm install @plusguard/reels
```

```ts
import { initReels, forgetReelsSeen } from "@plusguard/reels";
import "@plusguard/reels/index.css";

initReels(); // every reels section on the page, those rendered later too
// forgetReelsSeen(); — every ring bright again
```

### Without a build step

From npm, through jsDelivr — the npm package is the code alone (about
36 KB); the examples' videos stay in the GitHub repo, which is too big for
jsDelivr's GitHub route.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@plusguard/reels@1.12.0/index.css" />
<script type="module">
    import { initReels } from "https://cdn.jsdelivr.net/npm/@plusguard/reels@1.12.0/dist/index.js";
    initReels();
</script>
```

## The markup

```html
<section data-pg-reels>
    <button data-pg-reels-prev aria-controls="strip" aria-label="Previous">‹</button>
    <div data-pg-reels-strip id="strip">
        <article data-pg-reels-group data-pg-reels-id="enginar">
            <div data-pg-reels-card>
                <figure data-pg-reels-clip>
                    <video src="a.mp4" poster="a.jpg" muted playsinline preload="none"></video>
                    <figcaption><small>Kitchen</small>Blown by hand</figcaption>
                </figure>
                <figure data-pg-reels-clip data-pg-reels-duration="5s">
                    <img src="b.jpg" alt="" />
                    <figcaption>Morning in the studio</figcaption>
                </figure>
                <header data-pg-reels-head><!-- avatar, name, a Follow link --></header>
                <button data-pg-reels-sound aria-pressed="false" aria-label="Sound">…</button>
                <button data-pg-reels-open aria-label="Enlarge">…</button>
            </div>
            <div data-pg-reels-bars></div>
            <div data-pg-reels-products>
                <a data-pg-reels-product href="/carafe">
                    <!-- picture, name, price, an arrow -->
                    <template data-pg-reels-detail>
                        <h2 data-pg-reels-title>Glass pour-over carafe</h2>
                        <div class="pg-imageGroup" data-pg-reels-big><img src="carafe-1.jpg" alt="" /></div>
                        <button type="button" class="pg-imageGroup" data-pg-reels-thumb="carafe-1.jpg"><img src="carafe-1.jpg" alt="" /></button>
                        <button type="button" class="pg-imageGroup" data-pg-reels-thumb="carafe-2.jpg"><img src="carafe-2.jpg" alt="" /></button>
                        <p>$34</p>
                        <a href="/carafe" data-pg-reels-foot>Go to product</a>
                    </template>
                </a>
                <a data-pg-reels-product href="/throw">…</a>
            </div>
        </article>
        <!-- more groups -->
    </div>
    <button data-pg-reels-next aria-controls="strip" aria-label="Next">›</button>
</section>
```

A group is a card and what is under it: its clips, one bar a clip, one
product a clip, in the same order. A clip is a video — with its `poster` —
or a picture shown for a while. The header, the buttons, the caption and
the product's look are yours; the package only marks and moves. The
`<template data-pg-reels-detail>` in a product is its details for the full
view — not shown on the page. It may be any element instead, in the
product or in the clip — `<div data-pg-reels-detail hidden>`; `index.css`
keeps it hidden and the full view copies what is inside. React's way (see
below).

## What it does

- **Every card in sight plays** — at least 60% of it on the screen —
  muted. Its clips play one after another, round and round, as stories
  do: a video to its end, a picture for its time —
  `data-pg-reels-duration="4s"` on the clip, or `--pg-reels-duration` on
  the group or above (5s by default). The bars under the card fill as each
  plays; a bar pressed is that clip at once — one bar even for a card of
  one clip. Under the mouse they thicken, to be pressed easily. Out of sight it stops and waits on its poster; a hidden tab
  stops them all.
- **Only what plays loads.** Write each video `preload="none"` with a
  `poster`: the page fetches the posters, and a video only when its clip
  plays — the playing clip of each card in sight. The other clips, and the
  cards out of sight, cost nothing but their poster until their turn. The
  full view fetches its own clip, and ahead of time only the stills of the
  groups beside it and of the clip after it, so a slide is never blank.
- **The product is the clip's.** The products under a card are one a clip;
  the playing one's shows (`data-pg-reels-current`).
- **Sound is one card's.** A sound button pressed gives the sound to its
  card — every other card is muted; pressed again, off. The card going out
  of sight takes the sound with it. The full view takes
  it over while open — from the card it opened on, if that one had it —
  and keeps it: closed, every card is muted again.
- **The strip scrolls sideways** — a finger, a wheel, its arrows, one card
  a press. It never moves by itself. `data-pg-reels-start` / `-end` on the
  section while it stands at either end, for the arrows.
- **A card pressed** — anywhere but its own links and buttons — or its
  `data-pg-reels-open`: the full view, on that group and clip. First the
  event `pg-reels:open` on the section, with `detail.group` and
  `detail.clip`; `preventDefault()` on it and the site opens its own.
- **Watched.** A clip that has played **3 seconds** — or half of it, if it
  is shorter than 6 — on a card or in the full view: the event
  `pg-reels:watched` on the section, once a clip a page visit, with
  `detail.group`, `detail.clip`, `detail.id` (the group's
  `data-pg-reels-id`) and `detail.where` (`"card"` or `"full"`). The
  package counts nothing: the site sends it on — to its own server, which
  counts and leaves out the same visitor twice a day — and writes the
  number back in `data-pg-reels-views`.

  - **Once a page visit.** The same clip is not told twice while the page
    stays open — a card going round, the full view opened again. A visit
    later (the page opened again, or reloaded), it is told again, however
    long since.
  - **The server decides what counts.** Its rule is its own — the same
    visitor and clip once a day, say: watched again the next day, counted
    again; five reloads in a day, counted once. Once an hour, every time,
    or never twice: the site's to choose.
  - **Not the rings.** The seen rings (below) and their
    `--pg-reels-seen-for` are only how the avatars look: a ring bright
    again changes no count, and a count changes no ring.

```js
section.addEventListener("pg-reels:watched", (e) => {
    const { id, clip, where } = e.detail;
    navigator.sendBeacon("/api/reels/watched", JSON.stringify({ id, clip, where }));
});
```
- **Reduced motion:** nothing plays by itself; a bar pressed shows its clip.
- **Seen.** A group is seen once **every one of its clips** has been shown
  in the full view — one clip watched, and it is not; the rest watched
  later in the same visit, and it is: `data-pg-reels-seen="true"` on it
  (`"false"` until then), for the ring round its avatar to go pale —
  stories' rings, in the site's CSS. It stays seen for
  `--pg-reels-seen-for` (`24h` by default; `1h`, `30m`, `7d`, or `forever`)
  and is bright again after; `--pg-reels-seen: off` and the rings never go
  pale. With a `data-pg-reels-id` it is remembered in this browser
  (`localStorage`, `pg-reels-seen`, with the time); without, for this
  visit. In the full view the head's
  copy keeps the ring as it was when the group came in, through all its
  clips. `forgetReelsSeen()` forgets it all — every ring bright again, at
  once, no reload.

```css
.avatar { position: relative; padding: 4px; border-radius: 50%; }
.avatar::before {
    content: ""; position: absolute; inset: 0; padding: 2px; border-radius: 50%;
    background: linear-gradient(45deg, #f9c20c, #f95e1a, #f30863, #cc02c1);
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
}
[data-pg-reels-seen="true"] .avatar::before { background: rgb(255 255 255 / 0.5); }
```

**From the first paint.** `initReels()` marks what was seen once the module
has loaded — a moment after the page is drawn, so a ring seen before
would show bright for that moment, then go pale. `early.js`, a small
classic script in `<head>` after the stylesheets, marks each group as the
browser reads it, before anything is drawn:

```html
<script src="https://cdn.jsdelivr.net/npm/@plusguard/reels@1.12.0/early.js"></script>
```

No dependencies, nothing to call; `initReels()` takes over after. It reads
`--pg-reels-seen` and `--pg-reels-seen-for` from the stylesheets; set by a
script later, they are `initReels()`'s alone. In React no script is
needed: start the package in a layout effect (below), which runs before
the page is drawn.

## A video on its way

Clips change by themselves, and by a press on a bar — quickly, sometimes, and
faster than a slow line brings them. Two things then:

- **`data-pg-reels-loading`** is written on the clip — on its card, and in the
  full view — and on a flow's card, from the moment its video is to play until
  it plays. It comes back if the video stops short for more than 0.3 seconds. The
  package only says so; what shows is the site's: a shine over the cover, a
  spinner. The example with [our `skeleton`](#in-practice-with-our-other-packages)
  has the shine.
- **The next clip is made ready** once the one playing is there: its cover, its
  product's picture and the start of its video — enough to play at once. In the
  full view too, where after a group's last clip it is the next group's first.
  A clip gone past before it was there is no longer loaded, so the one shown
  does not wait behind it.

## The full view

A `<dialog>` the package builds on `<body>` — its own buttons and icons;
in it, copies of the site's markup: the clip, the group's
`data-pg-reels-head`, the clip's product and its details.

- **Within a group:** the bars on top (none for a single clip), a press on
  the video's right or left third, the ‹ › on a computer — outside the video
  and its panel, small and see-through, white under the mouse; none
  before the very first clip, none after the very last — → and ←. Its clips play on, a video to
  its end, a picture for its time; after the group's last clip, the next
  group — after the last group, the first.
- **Between groups:** a finger — or the mouse — dragging the video up or
  down, at once or after holding it: it follows, the next group coming in under it (the one before
  above it), and let go it goes on if pulled a fifth of its height or
  flicked, or back if not; past the first or the last it gives a little
  and comes back. The ↑ ↓ buttons left of the video (round, their name
  beside them under the mouse), a wheel or a trackpad, ↑ and ↓ slide it
  the same way. On a computer the next group's top shows under the video
  (`--pg-reels-peek`); pressed, it is the next. The product panel changes
  once the slide has landed. `data-pg-reels-sliding` on the view while
  it moves.
- **The clip's own links** — a category's tag on the video — are pressed as
  links; the rest of the clip passes presses to the taps under it.
- **Held down** — a finger, the mouse — it stands still, the controls
  out of the way; let go and it goes on. Its play / pause button, Space.
- **Its corner:** the sound, play / pause and close at the video's top
  right, the playing clip's view count under them — the card's
  `data-pg-reels-views` element, copied, so it looks as in the card. The
  number is the site's (from its own counting); the package shows it. On
  a computer a second close, a plain ✕, at the window's top right, and
  the ↑ ↓ at the window's left, their names on their right under the
  mouse.
- **The product:** on a computer, a panel beside the video, touching it
  as a post opened on Instagram (no corners where they meet, rounded ones
  outside), as tall as the video, about a third of the
  window wide: a head — the template's `data-pg-reels-title`, moved there
  (the example puts the product's name there) — a line under it; at the
  bottom a foot — the template's `data-pg-reels-foot`, the link to the
  product, always in sight; and between them the rest of the template,
  scrolling.
  The template is the product's `data-pg-reels-detail`, the site's markup: a
  `data-pg-reels-thumb` pressed puts its picture (the attribute's value, or
  its own `<img>`) into `data-pg-reels-big`, and is
  `data-pg-reels-current`. The big one can be a `<picture>`, or have a
  `srcset`: leave the attribute's value empty, and the small one's own
  sources and `srcset` go into it, at the big one's `sizes` — so write the
  same files on both, each at its own `sizes`. With a value it shows that one
  file. Below 1024px (Tailwind's `lg`) — a phone, a
  tablet, a narrow window — the video fills the screen; the
  product, as on the card, is a band at its foot, and a Details button
  above the band's right opens the template under it. A clip without a
  product: no panel.
- **Variants** — 1 kg, 500 g; a colour — in the template: buttons with
  `data-pg-reels-variant="1kg"`, each with its `data-pg-reels-variant-price`
  and `-href`. Pressed, it is `data-pg-reels-current` (and `aria-pressed`);
  the `data-pg-reels-gallery="1kg"` of the same name shows — its big
  picture and small ones — the others hide; `data-pg-reels-price` shows
  its price; the foot's link goes to its page. The one marked current in
  the markup, or the first, is chosen when the clip shows.

```html
<div data-pg-reels-gallery="1kg" data-pg-reels-current>…big, thumbs…</div>
<div data-pg-reels-gallery="500g">…big, thumbs…</div>
<p data-pg-reels-price>₺850</p>
<button type="button" data-pg-reels-variant="1kg" data-pg-reels-variant-price="₺850" data-pg-reels-variant-href="/kahve?g=1kg" data-pg-reels-current>1 Kg</button>
<button type="button" data-pg-reels-variant="500g" data-pg-reels-variant-price="₺450" data-pg-reels-variant-href="/kahve?g=500g">500 Gr</button>
```

- **A category instead of a product:** the clip's "product" is the
  site's markup, so it can be a category — its picture and name under the
  card, and in the template a few of its products and a foot link to the
  category. Nothing changes in the package.
- **Closing:** its ✕, Esc, the dark around it, the browser's Back (opened,
  it adds a step to the history). The card it came from shows the clip
  last seen; the strip plays again.
- **The page under it** does not scroll (`overflow: clip` on `<html>`
  while it is open); `data-lenis-prevent` on the view for Lenis.
- **Reduced motion:** it opens still, for its play button.

## The flow — reels that go by by themselves

A second way to show reels: a strip that moves on its own, never ending —
the videos of people who use the shop, as user-generated content. No
products, no full view: a card is a video, its view count, a link to the
original and a sound button. `initReels()` runs it too.

```html
<section data-pg-reels-flow>
    <button data-pg-reels-flow-pause aria-pressed="false">Pause reel strip</button>
    <div data-pg-reels-flow-track tabindex="0" aria-label="Reels by our customers">
        <div data-pg-reels-flow-list>
            <article>
                <div class="pg-imageGroup">
                    <video src="a.mp4" poster="a.jpg" muted loop playsinline preload="none"></video>
                </div>
                <span>124,091 views</span>
                <a href="https://www.instagram.com/reel/…" target="_blank" rel="nofollow noopener">Watch original</a>
                <button data-pg-reels-flow-sound aria-pressed="false">Tap for sound</button>
            </article>
            …
        </div>
        <div data-pg-reels-flow-copies></div>
    </div>
</section>
```

- **It goes** by itself, `--pg-reels-flow-speed` px a second (22) — by
  time, not frames, so a slow screen goes as far. The list's copies — in
  the empty `data-pg-reels-flow-copies`, `aria-hidden`, nothing in them
  focusable — follow it, as many as the width needs; past a turn it is back
  at the same cards, unseen.
- **A list that comes later** — empty until the server answers, a card added
  or taken away — is taken up as it changes: copied anew, and set going.
  Paused before it came, it stays still.
- **By hand** too: a finger, a sideways wheel, ← and → on the focused
  track.
- **It stands still** while the mouse is over it, a finger is on it, the
  focus is in it, a card has the sound, its pause button is pressed
  (`aria-pressed`), it is out of sight, the tab hidden or the reels' full
  view open — and 2.5 seconds after it was scrolled by hand.
  `data-pg-reels-flow-moving` is on the section while it goes.
- **The videos:** those in sight play, muted, while the strip is in sight;
  the rest are paused.
- **The sound** is one card's: its button gives it the sound — the strip
  stands, `aria-pressed="true"` — pressed again, or another's, it goes.
  Out of sight, the tab hidden, the pause pressed: gone. The page has one
  sound: a reels card's sound turns the strip's off and the other way
  round (`pg-reels:sound` on the document, `detail.source` the button —
  a site's own player can say it too, or listen).
- **Reduced motion:** it doesn't go and nothing plays by itself, no copies;
  scrolled by hand, a card's sound button plays it.

The look — the edges, the tilt, the pause button — is the site's; the
example's is in `examples/static/example.css` (`.ugc`).

## Behind the full view

`--pg-reels-theme`, on the section or above, as `stories`' own:

| Value            | Behind the full view                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| `dark` (default) | Near black                                                               |
| `light-blur`     | The page itself, blurred under a light veil; the ✕ and the arrows dark   |

```css
:root {
    --pg-reels-theme: light-blur;
}
```

For a colour of your own, in either: `--pg-reels-backdrop`, on `:root` — the
full view is on `<body>`, out of the section. On a phone the video fills the
screen and nothing shows behind it.

## CSS

| Variable | Default | What |
| -------- | ------- | ---- |
| `--pg-reels-show` | `4` | Cards across the strip; a fraction shows part of the next — `1.5` on a phone: one card and half the next |
| `--pg-reels-gap` | `1rem` | Between the cards |
| `--pg-reels-ratio` | `9 / 16` | The card's shape |
| `--pg-reels-duration` | `5s` | A picture's time |
| `--pg-reels-panel` | `30vw`, 21–31rem | The full view: the product panel's width on a computer |
| `--pg-reels-seen` | `all` | `all`: a group is seen once all its clips have been shown in the full view · `off`: never |
| `--pg-reels-seen-for` | `24h` | How long a group stays seen — `1h`, `30m`, `7d`, `forever` — then its ring is bright again |
| `--pg-reels-peek` | `2rem` | The full view: how much of the next group shows under the video on a computer |
| `--pg-reels-theme` | `dark` | Behind the full view: `dark` or `light-blur` — see above |
| `--pg-reels-backdrop` | — | Behind the full view: a colour of your own, on `:root` |
| `--pg-reels-band` | — | Written by the script on the view: the band's height at a phone's foot (0 on a computer) — to keep a caption above it |
| `--pg-reels-flow-speed` | `22` | The flow: px a second |
| `--pg-reels-flow-width` | `13.75rem` | The flow: a card's width |
| `--pg-reels-flow-gap` | `1.25rem` | The flow: between the cards |

The card holds the shape, the clip fills it — the house way for pictures
and videos: the box has the shape, what is inside is 100% of it.

## Attributes

| Attribute | On | |
| --------- | -- | --- |
| `data-pg-reels` | the section | |
| `data-pg-reels-strip` | the row | Scrolls sideways |
| `data-pg-reels-group` | each group | A card and what is under it |
| `data-pg-reels-id` | a group | Its name, for what was seen to be remembered in this browser |
| `data-pg-reels-views` | in the card | A clip's view count, the site's (counted from `pg-reels:watched`) — one a clip, in order, as the products: only the playing clip's shows, and it is copied into the full view, under the close. Only one in the card: the group's, always shown |
| `data-pg-reels-seen` | a group, the full view's head | Written: `"true"` once seen in the full view, `"false"` before |
| `data-pg-reels-card` | the card | The shape; its clips fill it |
| `data-pg-reels-clip` | each clip | A video with its poster, or a picture |
| `data-pg-reels-duration` | a clip | A picture's time — `5s`, `4000ms` |
| `data-pg-reels-head` | in the card | Copied to the full view's top |
| `data-pg-reels-bars` | under the card, empty | Its bars are written here, one a clip |
| `data-pg-reels-product` | one a clip | The clip's product |
| `data-pg-reels-detail` | a `<template>` in a product — or any element, hidden, in the product or the clip | Its details, for the full view |
| `data-pg-reels-title` | in the template | What heads the panel — the category in the example; the product's name under the price |
| `data-pg-reels-foot` | in the template | The link to the product: pinned to the panel's foot; on a phone, under the opened details |
| `data-pg-reels-variant`, `-variant-price`, `-variant-href` | buttons in the template | A variant: chosen, its gallery, price and link |
| `data-pg-reels-gallery` | in the template | A variant's pictures: shown while its variant is chosen |
| `data-pg-reels-price` | in the template | The price, written with the chosen variant's |
| `data-pg-reels-big`, `-thumb` | in the template | The big picture; the small ones that switch it — the value the file to show, or empty for its own `<img>`, with its sources and `srcset`; pressed, a small one is scrolled into sight |
| `data-pg-reels-sound` | a button | Sound on and off, for the page |
| `data-pg-reels-open` | a button | The full view |
| `data-pg-reels-prev`, `-next` | buttons, `aria-controls` | The strip, a card back or on |
| `data-pg-reels-current` | a clip, a product, a bar, a thumb | Written: the one showing |
| `data-pg-reels-playing` | a group | Written: the one playing |
| `data-pg-reels-loading` | a clip, a flow's card | Written: its video is to play and is not there yet |
| `data-pg-reels-start`, `-end` | the section | Written: the strip at either end |
| `data-pg-reels-sound-on` | the section | Written: sound is on |
| `data-pg-reels-viewer` | the `<dialog>` | The full view, built by the script; `-paused`, `-held`, `-sliding`, `-details` (phone: details open) and `-no-product` on it, `data-pg-reels-theme` what is behind it |
| `data-pg-reels-flow` | a section | The flow: a strip that goes by by itself |
| `data-pg-reels-flow-track` | in it | Scrolls sideways, goes by; `tabindex="0"` for the arrow keys |
| `data-pg-reels-flow-list` | in the track | The cards; empty until they come, if they come later |
| `data-pg-reels-flow-copies` | in the track, empty | The copies are written here |
| `data-pg-reels-flow-sound` | a button in a card | The card's sound |
| `data-pg-reels-flow-pause` | a button | Stops and starts it — `aria-pressed` |
| `data-pg-reels-flow-moving` | the section | Written: while it goes |

## React (Next)

```tsx
"use client";

import { useLayoutEffect } from "react";
import { initReels } from "@plusguard/reels";

export function ReelsInit() {
    // Before the page is drawn: a ring seen before is pale from the start.
    useLayoutEffect(() => initReels(), []);
    return null;
}
```

Mount it once, high in the tree; sections and groups rendered later —
a route change, a list that arrives — are taken up too. React's markup is
never moved: the package writes its marks as attributes, fills the empty
`data-pg-reels-bars` that React renders, and builds the full view on
`<body>` from copies. If `initReels` is called again before the first
cleanup runs (React remounting in development), only the newest call
answers.

The details: React does not hydrate what is inside a `<template>`, and the
details' own link cannot sit inside the product's link but in a template.
So in React they go in the clip, as an element kept hidden:

```tsx
<figure data-pg-reels-clip>
    <video src={clip.video} poster={clip.poster} muted playsInline preload="none" />
    <figcaption>{clip.caption}</figcaption>
    <div data-pg-reels-detail hidden>
        {/* title, data-pg-reels-big, data-pg-reels-thumb buttons, price, link */}
    </div>
</figure>
```

Give its pictures `loading="lazy"`: hidden, they load when the full view
shows them. See [`examples/react/Example.tsx`](examples/react/Example.tsx)
— the section from data (variants and categories too), and
`pg-reels:open` and `pg-reels:watched` sent on to the site's server.

### The React example, running

[`examples/react`](examples/react) is a small Vite app: the static
example's six groups ([`data.ts`](examples/react/data.ts)) rendered with
`Example.tsx`, the static example's look
([`examples/static/example.css`](examples/static/example.css)) and its
media. It imports the package from its source (`../../index.ts`), so an
edit to the package shows at once — no build, no release.

```sh
cd examples/react
npm install
npm run dev   # http://localhost:5110
```

## Example

[`examples/static/index.html`](examples/static/index.html) — six groups of
three to five clips, videos (`?duration=2s` sets a picture's time; the
switches at the top for the rings — pale once seen or always bright, and
bright again after a minute, an hour, a day or never: `?seen=off`,
`?seen-for=1h`), each clip with a product and its
details: its name heading the panel, a big picture at 16:9, small ones
— nine for the first product, a row that scrolls — the price, variants
as pills where there are some, a line about it, the post's text with its
#tags — links to them where the post is: Instagram, TikTok or YouTube —
a link. Every link out of the site (the profiles, the tags) is
`rel="nofollow noopener"`. Under the card the product
shows "In the video" over its name, the name in two lines' room (longer
ends in "…"), so every row is as tall — no price: it is one press away,
in the full view; over each clip's caption its category, a link to it
in a new tab — a dark pill, on the card and in the full view. The first group is
three clips from a food shop, the second five from a scarf shop, the
third four from a pasta and mantı maker, the fourth four from a
jeweller, the fifth four from a nut and sweet shop — a coffee with four
weights (variants, each its pictures and price) and three categories,
each listing a few of its products — the sixth three from a pastırma and
sucuk shop — each with its product. The food products'
further photos are from [Unsplash](https://unsplash.com/license) (free to
use).

## In practice, with our other packages

The same page once more, the way we would build it on a site — start from
this one: [`examples/in-practice/static`](examples/in-practice/static/index.html),
[`examples/in-practice/react`](examples/in-practice/react/Example.tsx), and
the look they share, [`example.css`](examples/in-practice/example.css).

| Package            | What it does there                                                        |
| ------------------ | ------------------------------------------------------------------------- |
| `skeleton`         | Grey until the server answers; then a picture's shine until its file is there, in the full view too |
| `loading-progress` | The line along the top, until nothing on the page is `aria-busy`          |
| `image`            | Every picture, the clips' covers too: AVIF or JPEG, as wide as it is drawn |
| `scrollbar`, Lenis | The page's scroll and its bar; the open full view holds both              |

- **The section is the page's; the groups are the server's.** Until they come,
  skeleton's grey stands in the strip, as tall as a group will be. Put in,
  reels finds them, writes their bars, marks the rings seen before and plays
  those in sight — nothing to call. The flow is the same: its list is empty,
  the grey beside it, still.
- **`early.js` is not needed there.** It is for groups written in the page's
  HTML; those that come later have their rings marked before they are drawn.
- **A clip's cover** is a `<picture>` under the video, in place of `poster`,
  which takes one file only. The video is clear until its first frame:

  ```html
  <figure data-pg-reels-clip>
      <div class="cover pg-imageGroup" data-pg-image-frame data-pg-skeleton>
          <picture>
              <source type="image/avif" srcset="a-360.avif 360w, a-540.avif 540w" sizes="(min-width: 48rem) 23vw, 62vw" />
              <img data-pg-image loading="lazy" src="a-540.jpg" srcset="a-360.jpg 360w, a-540.jpg 540w" sizes="(min-width: 48rem) 23vw, 62vw" alt="" />
          </picture>
      </div>
      <video src="a.mp4" muted playsinline preload="none"></video>
  </figure>
  ```

  The clips lie one over another, so to a lazy picture all of them are in
  sight. Only the playing one's is laid out; the next one's reels loads once
  that clip is there:

  ```css
  .cover { position: absolute; inset: 0; }
  .cover + video { position: relative; }
  [data-pg-reels-card] [data-pg-reels-clip]:not([data-pg-reels-current]) .cover { display: none; }
  ```
- **The shine stops when the picture is there**, or could not be — image marks
  it either way:

  ```css
  [data-pg-skeleton]:has([data-pg-image-state]) { background-image: none; animation: none; }
  ```
- **The shine goes on until the video plays.** The cover there and the video
  still on its way, a second skeleton passes over it — a clip changed quickly
  on a slow line is never a still picture with nothing said. It stands after
  the video, and shows by reels' mark:

  ```html
  <video src="a.mp4" muted playsinline preload="none"></video>
  <div class="wait" data-pg-skeleton></div>
  ```

  ```css
  .wait {
      position: absolute;
      inset: 0;
      pointer-events: none;
      --pg-skeleton-color: rgb(0 0 0 / 0.25);
      --pg-skeleton-shine: rgb(255 255 255 / 0.4);
      --pg-skeleton-radius: 0px;
  }
  .wait:not([data-pg-reels-loading] .cover:has([data-pg-image-state]) ~ .wait) { display: none; }
  ```
- **The details load when the full view is opened**: lazy pictures, in a
  `<template>` — in React in a hidden element. The small ones have every size
  of their picture and `data-pg-reels-thumb` with no value, so the big one
  takes the size it needs.
- **Lenis with `autoToggle: true`** stops while the full view is open.
- **Serve the videos over HTTP/2 or 3**, as any CDN does. Over HTTP/1.1 a
  browser opens six connections to a host; the clips in sight hold them, and
  pictures wait behind.

Lenis with our own bar is what we recommend, and what the page opens with; two
switches show it without either, in the address like the others: `?lenis=0`,
`?bar=0`. It stands on the skeleton every site of ours has — the page in
`.pg-bodyUp`, the footer in `.pg-bodyDown`, both in `.pg-body`.

The box at the top left is the example's, not the page's: how long the
made-up server takes, from 0 to 5 seconds. On a site, leave out its files —
`demo.css`, `static/demo.js` and `react/DemoWait.tsx`.

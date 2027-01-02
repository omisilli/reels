/*
 * reels — shoppable reels for a store: a strip of video cards on the page,
 * each card a group of clips, each clip with its own product.
 *
 *   <section data-pg-reels>
 *       <button data-pg-reels-prev aria-controls="strip">‹</button>
 *       <div data-pg-reels-strip id="strip">
 *           <article data-pg-reels-group>
 *               <div data-pg-reels-card>               the 9:16 card
 *                   <figure data-pg-reels-clip>        a clip: a video…
 *                       <video src="a.mp4" poster="a.jpg" muted playsinline preload="none"></video>
 *                   </figure>
 *                   <figure data-pg-reels-clip data-pg-reels-duration="5s">
 *                       <img src="b.jpg" alt="" />      …or a picture, for a while
 *                   </figure>
 *                   <button data-pg-reels-sound aria-pressed="false">…</button>
 *                   <button data-pg-reels-open>…</button>
 *               </div>
 *               <div data-pg-reels-bars></div>          filled here: a bar per clip
 *               <div data-pg-reels-products>            one per clip, in order
 *                   <a data-pg-reels-product href="/a">…</a>
 *                   <a data-pg-reels-product href="/b">…</a>
 *               </div>
 *           </article>
 *       </div>
 *       <button data-pg-reels-next aria-controls="strip">›</button>
 *   </section>
 *
 * On the page: every card in sight plays, muted until its sound button is
 * pressed (sound is one card's alone: another card's button pressed gives
 * it to that card; the card going out of sight takes it away) — its clips
 * one after another, round and round, as stories do, a picture for its
 * data-pg-reels-duration;
 * the bars under it fill as each plays. A bar pressed is that clip at
 * once. The clip playing shows its product: the products under the card
 * are one per clip, and only the playing one's shows. So with view
 * counts: one data-pg-reels-views a clip, in order, and only the playing
 * clip's shows — or one for the whole group, always shown. The others wait
 * on their posters. Out of sight, nothing plays — and with each video
 * written preload="none", nothing loads but its poster until its turn.
 *
 * The strip scrolls sideways — a finger, a wheel, its arrows; it never
 * moves by itself. data-pg-reels-start / -end on the section while it
 * stands at either end (the arrows' to hide or dim).
 *
 * A card pressed — anywhere but its own buttons and links — or its
 * data-pg-reels-open: the full view opens on that group and clip. First
 * the event pg-reels:open on the section (detail: group, clip); a site
 * that calls preventDefault() on it opens its own.
 *
 * Watched: a clip that has played 3 seconds — or half of it, if it is
 * shorter than 6 — on a card or in the full view, sends pg-reels:watched
 * on the section (detail: group, clip, id — its group's data-pg-reels-id —
 * and where: "card" or "full"), once a clip a page visit — a visit later
 * (opened again, reloaded) it is told again. The package only says so;
 * counting — what counts, the same visitor once a day, say — and the
 * number shown in data-pg-reels-views, are the site's server's. The seen
 * rings are apart from it: a ring bright again changes no count.
 *
 * The full view — a <dialog>, built here on <body>, its contents copies:
 * the clip playing, the group's data-pg-reels-head, the clip's product.
 * Within a group: the bars on top, a press on the video's right or left,
 * the ‹ › on either side of the video and its panel (none before the
 * first clip or after the last), → and ←. Between groups: a finger (or the mouse) dragging the video up
 * or down — it follows, the next group coming in under it, and let go
 * goes on or back — its ↑ and ↓ buttons, a wheel, ↑ and ↓; after a
 * group's last clip, the next group. The product changes once it has
 * landed. Held
 * down — a finger, the mouse — it stands still; its sound, play / pause
 * and close at the video's top right, the clip's view count under them
 * (its data-pg-reels-views, the site's); a close at the window's top
 * right too, on a computer.
 * Esc, Back, the dark around it close it too. The
 * product: on a computer a panel beside the video — the product's
 * <template data-pg-reels-detail>, the site's markup: a title (its
 * data-pg-reels-title goes to the panel's head, beside the close), a big
 * picture (data-pg-reels-big), small ones (data-pg-reels-thumb, a press
 * shows it big), variants (data-pg-reels-variant buttons: each its
 * price, its gallery — data-pg-reels-gallery of the same name — and its
 * link), the price, a link (its data-pg-reels-foot is pinned to
 * the panel's foot, the rest scrolling above it) — on a phone under the
 * video, the product as on the card, and its details opened by a button.
 *
 * Marks written here: data-pg-reels-current on the playing clip and its
 * product, on each group's own clip and product too; data-pg-reels-playing
 * on the group that plays; aria-current on its bar, data-pg-reels-done on
 * the bars before it, and --pg-reels-progress (0 to 1) on the bar playing.
 *
 * Loading: a clip — on a card, in the full view — or a flow's card whose
 * video is to play and is not there yet has data-pg-reels-loading, until it
 * plays: for a shine over its cover, say. Once a clip is there, the next
 * one's pictures and video load, its product's picture too.
 *
 * Seen: a group whose every clip has been shown in the full view is seen —
 * data-pg-reels-seen="true" on it ("false" before), for its ring to go
 * pale as stories' do; for --pg-reels-seen-for (24h by default), then
 * bright again; --pg-reels-seen: off and never. With a data-pg-reels-id on
 * the group it is remembered in this browser; forgetReelsSeen() forgets it
 * all — every ring bright again, at once.
 *
 * CSS, per screen size: --pg-reels-show (cards across: 4; 1.5 on a phone
 * shows one and half the next), --pg-reels-gap, --pg-reels-duration (a
 * picture's time, 5s), --pg-reels-theme (behind the full view: dark, or
 * light-blur) — see index.css.
 *
 * With reduced motion asked for, nothing plays by itself: the posters, and
 * a bar pressed shows its clip. React's markup is never moved: the bars go
 * into the empty data-pg-reels-bars; everything else only gets marks.
 *
 * The flow — data-pg-reels-flow: a strip that goes by by itself, never
 * ending; its cards a video, a sound button each. See "The flow" further
 * down, and the README.
 *
 * No dependencies.
 */

const ROOT = "data-pg-reels";
const STRIP = "data-pg-reels-strip";
const GROUP = "data-pg-reels-group";
const CARD = "data-pg-reels-card";
const CLIP = "data-pg-reels-clip";
const BARS = "data-pg-reels-bars";
const BAR = "data-pg-reels-bar";
const PRODUCT = "data-pg-reels-product";
const CURRENT = "data-pg-reels-current";
const PLAYING = "data-pg-reels-playing";
const DONE = "data-pg-reels-done";
const DURATION = "data-pg-reels-duration";
const SOUND = "data-pg-reels-sound";
const SOUND_ON = "data-pg-reels-sound-on";
const OPEN = "data-pg-reels-open";
const PREV = "data-pg-reels-prev";
const NEXT = "data-pg-reels-next";
const START = "data-pg-reels-start";
const END = "data-pg-reels-end";
const PROGRESS = "--pg-reels-progress";
const HEAD = "data-pg-reels-head";
const DETAIL = "data-pg-reels-detail";
const BIG = "data-pg-reels-big";
const THUMB = "data-pg-reels-thumb";
const VIEWER = "data-pg-reels-viewer";
const VIEW_BAR = "data-pg-reels-view-bar";
const PAUSED = "data-pg-reels-paused";
const HELD = "data-pg-reels-held";
const DETAILS = "data-pg-reels-details";
const NO_PRODUCT = "data-pg-reels-no-product";
const TITLE = "data-pg-reels-title";
const FOOT = "data-pg-reels-foot";
const ID = "data-pg-reels-id";
const VIEWS = "data-pg-reels-views";
const VARIANT = "data-pg-reels-variant";
const VARIANT_PRICE = "data-pg-reels-variant-price";
const VARIANT_HREF = "data-pg-reels-variant-href";
const GALLERY = "data-pg-reels-gallery";
const PRICE = "data-pg-reels-price";
const THEME = "data-pg-reels-theme";
const SEEN = "data-pg-reels-seen";
const SEEN_KEY = "pg-reels-seen";
const SLIDING = "data-pg-reels-sliding";
const LOADING = "data-pg-reels-loading";

/* A finger this far up or down, more than across: the video follows it. */
const DRAG_PX = 10;
/* Let go this fast (px a ms) the way it was going: on, however short. */
const FLICK = 0.45;
/* Held this long, a press stops it — not a tap. */
const HOLD_MS = 220;
/* A wheel's turn this far is a step; then a pause before the next. */
const WHEEL_PX = 60;
const WHEEL_REST_MS = 700;

/* A picture's time when nothing says. */
const PICTURE_MS = 5000;
/* In sight enough to play: this much of the card. */
const IN_SIGHT = 0.6;

type Group = {
    el: HTMLElement;
    root: HTMLElement;
    clips: HTMLElement[];
    products: HTMLElement[];
    views: HTMLElement[];
    bars: HTMLElement[];
    at: number;
    ratio: number;
    // A picture's time: how long it has shown, ms, and since when.
    shown: number;
    since: number;
};

const px = (value: string): number => parseFloat(value) || 0;

/* A time — seconds or ms written — in ms. */
function timeOf(raw: string | null | undefined, fallback: number): number {
    const text = (raw ?? "").trim();
    const n = Number.parseFloat(text);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(0, text.endsWith("ms") ? n : n * 1000);
}

const reduced = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
const videoOf = (clip: HTMLElement | undefined): HTMLVideoElement | null => clip?.querySelector("video") ?? null;

/* A picture's time: its own data-pg-reels-duration, or the page's
   --pg-reels-duration, or 5s. */
function pictureTime(g: Group, clip: HTMLElement): number {
    const own = clip.getAttribute(DURATION);
    if (own) return timeOf(own, PICTURE_MS);
    return timeOf(getComputedStyle(g.el).getPropertyValue("--pg-reels-duration"), PICTURE_MS);
}

/* ---------- Sound ----------
   One sound at a time: the playing card's, or the full view's. */

let sound = false;

/* ---------- Pictures of more than one file ---------- */

/* A <picture> with sources, or a srcset: the browser chooses the file, and
   src alone says nothing about it. */
const sourcesOf = (img: HTMLImageElement): HTMLSourceElement[] =>
    img.parentElement instanceof HTMLPictureElement ? [...img.parentElement.querySelectorAll("source")] : [];
const hasChoice = (img: HTMLImageElement): boolean => img.hasAttribute("srcset") || sourcesOf(img).some((x) => x.hasAttribute("srcset"));

/* The big picture now shows the one of a small one: `src` alone, or, with
   none, the small one's own — its sources and srcset too, at the big one's
   own sizes. */
function showBig(big: HTMLImageElement, src: string | null, from: HTMLImageElement | null): void {
    if (hasChoice(big)) {
        const own = sourcesOf(big);
        const sizes = big.getAttribute("sizes") ?? own[0]?.getAttribute("sizes") ?? null;
        own.forEach((x) => x.remove());
        big.removeAttribute("srcset");
        if (!src && from) {
            if (big.parentElement instanceof HTMLPictureElement) {
                big.before(
                    ...sourcesOf(from).map((x) => {
                        const copy = x.cloneNode() as HTMLSourceElement;
                        if (sizes) copy.setAttribute("sizes", sizes);
                        else copy.removeAttribute("sizes");
                        return copy;
                    }),
                );
            }
            const srcset = from.getAttribute("srcset");
            if (srcset) big.setAttribute("srcset", srcset);
        }
    }
    const file = src || from?.src;
    if (file) big.src = file;
}

/* ---------- A video on its way ---------- */

/* The next clip's video ahead of its turn: its start, enough to play at once.
   The whole of it ("auto") would keep a connection — over HTTP/1.1 a browser
   has six to a host — and pictures would wait behind. */
const AHEAD = "metadata";

/* Stopped short in the middle, it is loading only after this long. */
const STALL_MS = 300;

/* data-pg-reels-loading, on the clip or the flow's card: from the moment its
   video is to play until it does. The browser's own events say so, on the
   page and in the full view alike. */
function startLoading(): () => void {
    const timers = new Map<HTMLVideoElement, ReturnType<typeof setTimeout>>();
    const holderOf = (v: HTMLVideoElement): Element | null => v.closest(`[${CLIP}], [${FLOW_LIST}] > *, [${FLOW_COPIES}] > *`);
    const onWaiting = (event: Event): void => {
        const v = event.target;
        if (!(v instanceof HTMLVideoElement) || timers.has(v)) return;
        const holder = holderOf(v);
        if (!holder || v.paused) return;
        // No frame yet: at once. One is showing — a stall, a loop's turn.
        if (v.readyState < 2) return holder.setAttribute(LOADING, "");
        timers.set(
            v,
            setTimeout(() => {
                timers.delete(v);
                if (!v.paused && v.readyState < 3) holder.setAttribute(LOADING, "");
            }, STALL_MS),
        );
    };
    const onOver = (event: Event): void => {
        const v = event.target;
        if (!(v instanceof HTMLVideoElement)) return;
        clearTimeout(timers.get(v));
        timers.delete(v);
        holderOf(v)?.removeAttribute(LOADING);
    };
    const over = ["playing", "pause", "error"];
    document.addEventListener("waiting", onWaiting, true);
    over.forEach((name) => document.addEventListener(name, onOver, true));
    return () => {
        document.removeEventListener("waiting", onWaiting, true);
        over.forEach((name) => document.removeEventListener(name, onOver, true));
        timers.forEach((t) => clearTimeout(t));
        document.querySelectorAll(`[${LOADING}]`).forEach((el) => el.removeAttribute(LOADING));
    };
}

/* `run` once this picture or video is there — a video: enough of it to play
   to its end — or could not be; at once with neither. */
function onceThere(media: HTMLImageElement | HTMLVideoElement | null, run: () => void): void {
    const video = media instanceof HTMLVideoElement;
    if (!media || (video ? !!media.error || media.readyState === 4 : media.complete)) return run();
    const events = [video ? "canplaythrough" : "load", "error"];
    const done = (): void => {
        events.forEach((name) => media.removeEventListener(name, done));
        run();
    };
    events.forEach((name) => media.addEventListener(name, done));
}

/* Lazy pictures that load now — not a clip's or a product's details: they
   load when the full view shows them. */
function loadPictures(el: Element | undefined): void {
    el?.querySelectorAll("img").forEach((img) => {
        if (!img.closest(`[${DETAIL}]`)) img.loading = "eager";
    });
}

/* ---------- Copies for the full view ---------- */

/* A copy of the site's markup for the full view: no ids — they stay
   unique — and none of this file's marks. */
function copyOf(el: Element): HTMLElement {
    const copy = el.cloneNode(true) as HTMLElement;
    [copy, ...copy.querySelectorAll<HTMLElement>("*")].forEach((x) => {
        x.removeAttribute("id");
        [CURRENT, PLAYING, DONE, LOADING].forEach((name) => x.removeAttribute(name));
    });
    copy.querySelectorAll(`[${DETAIL}]`).forEach((t) => t.remove());
    return copy;
}

const svg = (paths: string): string =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const ICONS = {
    soundOff: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>',
    soundOn: '<path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="M7 5v14l12-7z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    chevron: '<path d="m6 15 6-6 6 6"/>',
    prev: '<path d="m15 6-6 6 6 6"/>',
    next: '<path d="m9 6 6 6-6 6"/>',
};

/* ---------- One group ---------- */

function partsOf(el: HTMLElement, root: HTMLElement): Group {
    const own = (x: Element): boolean => x.closest(`[${GROUP}]`) === el;
    const clips = [...el.querySelectorAll<HTMLElement>(`[${CLIP}]`)].filter(own);
    const products = [...el.querySelectorAll<HTMLElement>(`[${PRODUCT}]`)].filter(own);
    // A view count a clip, in order — or one, the group's.
    const views = [...el.querySelectorAll<HTMLElement>(`[${VIEWS}]`)].filter(own);
    const holder = [...el.querySelectorAll<HTMLElement>(`[${BARS}]`)].find(own);
    // One bar a clip — made here, in the empty holder, once.
    let bars: HTMLElement[] = [];
    if (holder) {
        if (holder.children.length !== clips.length) {
            holder.replaceChildren(
                ...clips.map((_, i) => {
                    const bar = document.createElement("button");
                    bar.type = "button";
                    bar.setAttribute(BAR, "");
                    bar.setAttribute("aria-label", `Clip ${i + 1} of ${clips.length}`);
                    bar.append(document.createElement("span"));
                    return bar;
                }),
            );
        }
        bars = [...holder.children] as HTMLElement[];
    }
    const current = clips.findIndex((c) => c.hasAttribute(CURRENT));
    return { el, root, clips, products, views, bars, at: Math.max(0, current), ratio: 0, shown: 0, since: 0 };
}

/* Show clip `i` of the group: its clip, its product, its bar. */
function show(g: Group, i: number): void {
    const n = g.clips.length;
    if (!n) return;
    const was = g.clips[g.at];
    if (was && g.at !== i) {
        const v = videoOf(was);
        if (v) {
            v.pause();
            v.currentTime = 0;
        }
    }
    g.at = ((i % n) + n) % n;
    // A clip gone past before it was there: no longer loaded, so the one
    // shown does not wait behind it.
    g.clips.forEach((c, k) => {
        const v = videoOf(c);
        if (k === g.at || !v || v.preload === "none" || v.readyState === 4) return;
        v.preload = "none";
        v.load();
    });
    g.shown = 0;
    g.since = performance.now();
    g.clips.forEach((c, k) => c.toggleAttribute(CURRENT, k === g.at));
    g.products.forEach((p, k) => p.toggleAttribute(CURRENT, k === g.at));
    g.views.forEach((v, k) => v.toggleAttribute(CURRENT, g.views.length === 1 || k === g.at));
    g.bars.forEach((b, k) => {
        b.toggleAttribute(DONE, k < g.at);
        if (k === g.at) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
        b.style.setProperty(PROGRESS, k < g.at ? "1" : "0");
    });
}

/* ---------- Seen, kept in this browser ----------
   A group is seen once every one of its clips has been shown in the full
   view. Set on the section or above:
     --pg-reels-seen       all (default) · off: the rings never go pale
     --pg-reels-seen-for   how long it stays seen: 24h (default), 1h, 30m,
                           7d — then bright again; forever: until forgotten */

// Groups with a data-pg-reels-id: in localStorage, as { id: when }.
// Without: this visit only.
const seenHere = new WeakMap<Element, number>();
const SEEN_FOR_DEFAULT = 24 * 60 * 60 * 1000;

function seenMap(): Record<string, number> {
    try {
        const kept = JSON.parse(localStorage.getItem(SEEN_KEY) || "{}") as unknown;
        // An older list of ids: seen now.
        if (Array.isArray(kept)) return Object.fromEntries(kept.map((id) => [String(id), Date.now()]));
        return kept && typeof kept === "object" ? (kept as Record<string, number>) : {};
    } catch {
        return {};
    }
}

/* "24h", "30m", "90s", "500ms", "7d" → ms; "forever" → Infinity. */
function spanOf(raw: string): number {
    const text = raw.trim().toLowerCase();
    if (!text) return SEEN_FOR_DEFAULT;
    if (text === "forever" || text === "none") return Infinity;
    const m = /^(-?[\d.]+)\s*(ms|s|m|h|d)?$/.exec(text);
    if (!m) return SEEN_FOR_DEFAULT;
    const n = Number(m[1]);
    const unit = { ms: 1, s: 1000, m: 60000, h: 3600000, d: 86400000 }[(m[2] ?? "ms") as "ms" | "s" | "m" | "h" | "d"];
    return Number.isFinite(n) ? Math.max(0, n * unit) : SEEN_FOR_DEFAULT;
}

function seenRules(el: Element): { off: boolean; span: number } {
    const cs = getComputedStyle(el);
    return {
        off: cs.getPropertyValue("--pg-reels-seen").trim() === "off",
        span: spanOf(cs.getPropertyValue("--pg-reels-seen-for")),
    };
}

function isSeen(el: Element, map = seenMap()): boolean {
    const { off, span } = seenRules(el);
    if (off) return false;
    const id = el.getAttribute(ID);
    const when = id ? map[id] : seenHere.get(el);
    return typeof when === "number" && Date.now() - when < span;
}

function markSeen(el: Element): void {
    if (seenRules(el).off) return;
    const id = el.getAttribute(ID);
    if (!id) seenHere.set(el, Date.now());
    else {
        const map = seenMap();
        map[id] = Date.now();
        try {
            localStorage.setItem(SEEN_KEY, JSON.stringify(map));
        } catch {
            // Private mode, or storage full: seen for this visit only.
            seenHere.set(el, Date.now());
        }
    }
    paintSeen();
}

function paintSeen(): void {
    const map = seenMap();
    document.querySelectorAll<HTMLElement>(`[${GROUP}]`).forEach((el) => {
        const value = String(isSeen(el, map));
        if (el.getAttribute(SEEN) !== value) el.setAttribute(SEEN, value);
    });
}

/* Forget what was seen, in this browser: every ring bright again, at once
   — no reload. */
export function forgetReelsSeen(): void {
    try {
        localStorage.removeItem(SEEN_KEY);
    } catch {
        // Storage blocked: nothing kept, nothing to forget.
    }
    document.querySelectorAll(`[${GROUP}]`).forEach((el) => seenHere.delete(el));
    watched = new WeakMap();
    paintSeen();
}

/* ---------- Watched, said to the site ----------
   A clip that has played long enough: 3 seconds, or half of it if it is
   shorter — once a clip a page visit. The site counts. */

const WATCHED_MS = 3000;
const told = new WeakMap<Element, Set<number>>();

function watchedIf(g: Group, clip: number, playedMs: number, totalMs: number, where: "card" | "full"): void {
    if (!(totalMs > 0) || playedMs < Math.min(WATCHED_MS, totalMs / 2)) return;
    const said = told.get(g.el) ?? new Set<number>();
    if (said.has(clip)) return;
    said.add(clip);
    told.set(g.el, said);
    g.root.dispatchEvent(new CustomEvent("pg-reels:watched", { bubbles: true, detail: { group: g.el, clip, id: g.el.getAttribute(ID), where } }));
}

// The clips of each group shown in the full view so far, this visit.
let watched = new WeakMap<Element, Set<number>>();

/* ---------- Everything on the page ---------- */

/* ---------- The flow: a strip that goes by by itself ----------

   <section data-pg-reels-flow>
       <button data-pg-reels-flow-pause aria-pressed="false">Pause</button>
       <div data-pg-reels-flow-track tabindex="0">
           <div data-pg-reels-flow-list>
               <article>
                   <video src="a.mp4" poster="a.jpg" muted loop playsinline preload="none"></video>
                   <button data-pg-reels-flow-sound aria-pressed="false">Tap for sound</button>
               </article>
               …
           </div>
           <div data-pg-reels-flow-copies></div>
       </div>
   </section>

   The track scrolls across — a finger, a wheel, the arrow keys — and goes
   by itself, --pg-reels-flow-speed (px a second), never ending: the list's
   copies, in the empty data-pg-reels-flow-copies, follow it. It stands
   still while the mouse is over it, a finger on it, the focus in it, a card
   has the sound, its pause button is pressed, it is out of sight, the tab
   hidden, the reels' full view open — and for a moment after it was
   scrolled by hand. The cards in sight play, muted; a card's sound button
   gives it the sound — one card's, and none of a reels card's. With reduced
   motion asked for it doesn't go and nothing plays by itself.
*/
const FLOW = "data-pg-reels-flow";
const FLOW_TRACK = "data-pg-reels-flow-track";
const FLOW_LIST = "data-pg-reels-flow-list";
const FLOW_COPIES = "data-pg-reels-flow-copies";
const FLOW_SOUND = "data-pg-reels-flow-sound";
const FLOW_PAUSE = "data-pg-reels-flow-pause";

/* After a hand's scroll — a wheel, a finger let go — this long before it goes on. */
const FLOW_REST_MS = 2500;
/* px a second, when the CSS doesn't say. */
const FLOW_SPEED = 22;

/* The sound is one thing's on the page: whoever takes it says so, the rest
   go quiet. A site's own player can listen, or say it too. */
const SOUND_EVENT = "pg-reels:sound";
const tookSound = (source: Element): void => {
    document.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: { source } }));
};

type Flow = {
    root: HTMLElement;
    track: HTMLElement;
    list: HTMLElement;
    items: Element[];
    copies: HTMLElement;
    pos: number;
    cycle: number;
    last: number;
    paused: boolean;
    hovered: boolean;
    touching: boolean;
    restUntil: number;
    inView: boolean;
    audible: HTMLVideoElement | null;
    seen: Set<Element>;
    moving: boolean;
};

function startFlows(): { stop: () => void; refresh: () => void } {
    const flows = new Map<HTMLElement, Flow>();
    let frame = 0;

    const viewerOpen = (): boolean => !!document.querySelector<HTMLDialogElement>(`dialog[${VIEWER}]`)?.open;
    const speedOf = (f: Flow): number => {
        const raw = getComputedStyle(f.root).getPropertyValue("--pg-reels-flow-speed").trim();
        const n = parseFloat(raw);
        return Number.isFinite(n) ? n : FLOW_SPEED;
    };
    const cards = (f: Flow): HTMLElement[] => [...f.list.children, ...f.copies.children] as HTMLElement[];
    const wants = (f: Flow, now: number): boolean =>
        f.inView &&
        !document.hidden &&
        !f.paused &&
        !reduced() &&
        !f.audible &&
        !f.hovered &&
        !f.touching &&
        now >= f.restUntil &&
        !f.track.matches(":focus-within") &&
        !viewerOpen();

    // Which videos play: the cards in sight, while the strip is in sight and
    // nothing has stopped it — with reduced motion, only the one with sound.
    const videos = (f: Flow): void => {
        const open = viewerOpen();
        cards(f).forEach((card) => {
            const v = card.querySelector("video");
            if (!v) return;
            const on = f.inView && !document.hidden && !f.paused && !open && f.seen.has(card) && (!reduced() || v === f.audible);
            if (on) {
                if (v.paused) v.play().catch(() => {});
            } else if (!v.paused) v.pause();
        });
    };

    const quiet = (f: Flow): void => {
        f.audible = null;
        cards(f).forEach((card) => {
            const v = card.querySelector("video");
            if (v) v.muted = true;
            card.querySelectorAll(`[${FLOW_SOUND}]`).forEach((b) => b.setAttribute("aria-pressed", "false"));
        });
    };

    // The list once more, and again, until the track is full past a turn.
    const fill = (f: Flow): void => {
        const items = [...f.list.children] as HTMLElement[];
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const gap = parseFloat(getComputedStyle(f.track).columnGap) || 0;
        f.cycle = last.offsetLeft + last.offsetWidth + gap - first.offsetLeft;
        if (f.cycle <= 0) return;
        const sets = reduced() ? 0 : Math.ceil(f.track.clientWidth / f.cycle) + 1;
        while (f.copies.children.length < items.length * sets) {
            items.forEach((item) => {
                const copy = item.cloneNode(true) as HTMLElement;
                copy.removeAttribute("id");
                copy.removeAttribute(LOADING);
                copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
                copy.setAttribute("aria-hidden", "true");
                copy.querySelectorAll<HTMLElement>("a, button, [tabindex]").forEach((el) => (el.tabIndex = -1));
                copy.querySelectorAll("video").forEach((v) => (v.muted = true));
                f.copies.append(copy);
                sights.observe(copy);
            });
        }
        while (f.copies.children.length > items.length * sets) f.copies.lastElementChild!.remove();
        if (f.pos >= f.cycle) f.pos %= f.cycle;
    };

    const loop = (now: number): void => {
        frame = 0;
        let any = false;
        flows.forEach((f) => {
            if (!f.inView || document.hidden) {
                f.last = 0;
                return;
            }
            any = true;
            const go = wants(f, now);
            if (go !== f.moving) {
                f.moving = go;
                f.root.toggleAttribute(`${FLOW}-moving`, go);
                videos(f);
            }
            // Time, not frames: a slow frame goes as far — up to a second.
            const dt = f.last ? Math.min(1000, now - f.last) : 0;
            f.last = now;
            if (go && f.cycle > 0) {
                f.pos += (dt * speedOf(f)) / 1000;
                if (f.pos >= f.cycle) f.pos -= f.cycle;
                f.track.scrollLeft = f.pos;
            } else f.pos = f.track.scrollLeft;
        });
        if (any) frame = requestAnimationFrame(loop);
    };
    const run = (): void => {
        if (!frame) frame = requestAnimationFrame(loop);
    };

    const flowOf = (el: EventTarget | null): Flow | undefined => {
        const root = el instanceof Element ? el.closest<HTMLElement>(`[${FLOW}]`) : null;
        return root ? flows.get(root) : undefined;
    };

    const sights =
        typeof IntersectionObserver === "undefined"
            ? null!
            : new IntersectionObserver(
                  (entries) => {
                      const touched = new Set<Flow>();
                      entries.forEach((e) => {
                          const f = flowOf(e.target);
                          if (!f) return;
                          touched.add(f);
                          if (e.isIntersecting) f.seen.add(e.target);
                          else {
                              f.seen.delete(e.target);
                              // Its sound goes with it.
                              if (f.audible && e.target.contains(f.audible)) quiet(f);
                          }
                      });
                      touched.forEach(videos);
                  },
                  { threshold: 0.1 },
              );
    const roots =
        typeof IntersectionObserver === "undefined"
            ? null
            : new IntersectionObserver((entries) => {
                  entries.forEach((e) => {
                      const f = flows.get(e.target as HTMLElement);
                      if (!f) return;
                      f.inView = e.isIntersecting;
                      if (!f.inView) quiet(f);
                      videos(f);
                  });
                  run();
              });
    const sizes = new ResizeObserver((entries) => entries.forEach((e) => {
        const f = flowOf(e.target);
        if (f) fill(f);
    }));

    const set = (root: HTMLElement): void => {
        if (flows.has(root)) return;
        const track = root.querySelector<HTMLElement>(`[${FLOW_TRACK}]`);
        const list = track?.querySelector<HTMLElement>(`[${FLOW_LIST}]`);
        const copies = track?.querySelector<HTMLElement>(`[${FLOW_COPIES}]`);
        if (!track || !list || !copies) return;
        const f: Flow = { root, track, list, items: [], copies, pos: track.scrollLeft, cycle: 0, last: 0, paused: false, hovered: false, touching: false, restUntil: 0, inView: !roots, audible: null, seen: new Set(), moving: false };
        flows.set(root, f);
        copies.setAttribute("aria-hidden", "true");
        root.querySelectorAll(`[${FLOW_PAUSE}]`).forEach((b) => b.setAttribute("aria-pressed", "false"));
        roots?.observe(root);
        sizes.observe(track);
        relist(f);
    };
    // Its cards, those the site has written now: watched, and copied anew.
    const relist = (f: Flow): void => {
        cards(f).concat(f.items as HTMLElement[]).forEach((c) => {
            sights?.unobserve(c);
            f.seen.delete(c);
        });
        f.copies.replaceChildren();
        f.items = [...f.list.children];
        f.cycle = 0;
        quiet(f);
        f.items.forEach((c) => sights?.observe(c));
        fill(f);
        run();
    };
    const unset = (f: Flow): void => {
        roots?.unobserve(f.root);
        sizes.unobserve(f.track);
        cards(f).forEach((c) => sights?.unobserve(c));
        f.copies.replaceChildren();
        f.root.removeAttribute(`${FLOW}-moving`);
        flows.delete(f.root);
    };
    const look = (): void => {
        flows.forEach((f) => {
            if (!f.root.isConnected || !f.track.contains(f.list) || !f.track.contains(f.copies)) unset(f);
            else if (f.items.length !== f.list.children.length || f.items.some((x, i) => x !== f.list.children[i])) relist(f);
        });
        document.querySelectorAll<HTMLElement>(`[${FLOW}]`).forEach(set);
    };

    const onClick = (event: MouseEvent): void => {
        if (!(event.target instanceof Element)) return;
        const f = flowOf(event.target);
        if (!f) return;
        const pause = event.target.closest(`[${FLOW_PAUSE}]`);
        if (pause) {
            f.paused = !f.paused;
            f.root.querySelectorAll(`[${FLOW_PAUSE}]`).forEach((b) => b.setAttribute("aria-pressed", String(f.paused)));
            if (f.paused) quiet(f);
            videos(f);
            run();
            return;
        }
        const button = event.target.closest<HTMLElement>(`[${FLOW_SOUND}]`);
        const v = button?.closest(`[${FLOW_LIST}] > *, [${FLOW_COPIES}] > *`)?.querySelector("video");
        if (!button || !v) return;
        const had = f.audible === v;
        flows.forEach(quiet);
        if (had) return videos(f);
        // The sound is this card's: the strip stands, it plays.
        f.audible = v;
        f.paused = false;
        f.root.querySelectorAll(`[${FLOW_PAUSE}]`).forEach((b) => b.setAttribute("aria-pressed", "false"));
        v.muted = false;
        button.closest(`[${FLOW_LIST}] > *, [${FLOW_COPIES}] > *`)!.querySelectorAll(`[${FLOW_SOUND}]`).forEach((b) => b.setAttribute("aria-pressed", "true"));
        tookSound(button);
        v.play().catch(() => quiet(f));
        videos(f);
    };
    const onSound = (event: Event): void => {
        const source = (event as CustomEvent<{ source: Element }>).detail?.source;
        flows.forEach((f) => {
            if (f.audible && !(source instanceof Element && f.root.contains(source))) {
                quiet(f);
                videos(f);
            }
        });
    };
    const onPointer = (event: PointerEvent): void => {
        if (!(event.target instanceof Element)) return;
        const f = flowOf(event.target);
        if (!f || !f.track.contains(event.target)) return;
        if (event.pointerType === "mouse") f.hovered = true;
    };
    const onOut = (event: PointerEvent): void => {
        const f = flowOf(event.target);
        if (f && event.pointerType === "mouse" && !(event.relatedTarget instanceof Node && f.track.contains(event.relatedTarget))) f.hovered = false;
    };
    const onTouch = (event: TouchEvent): void => {
        if (!(event.target instanceof Element)) return;
        const f = flowOf(event.target);
        if (!f) return;
        f.touching = event.type === "touchstart";
        if (!f.touching) f.restUntil = performance.now() + FLOW_REST_MS;
    };
    const onWheel = (event: WheelEvent): void => {
        if (!(event.target instanceof Element)) return;
        const f = flowOf(event.target);
        if (f && f.track.contains(event.target) && Math.abs(event.deltaX) > Math.abs(event.deltaY)) f.restUntil = performance.now() + FLOW_REST_MS;
    };
    const onScroll = (event: Event): void => {
        const f = flowOf(event.target);
        if (!f || event.target !== f.track) return;
        // Scrolled past a turn by hand: back by a turn, the same cards.
        if (f.cycle > 0 && f.track.scrollLeft >= f.cycle + 1) f.track.scrollLeft -= f.cycle;
        if (Math.abs(f.track.scrollLeft - f.pos) > 1.5) f.pos = f.track.scrollLeft;
    };
    const onKey = (event: KeyboardEvent): void => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const f = flowOf(event.target);
        if (!f || event.target !== f.track) return;
        event.preventDefault();
        const first = f.list.firstElementChild as HTMLElement | null;
        const step = (first?.offsetWidth ?? 200) + (parseFloat(getComputedStyle(f.track).columnGap) || 0);
        f.track.scrollBy({ left: event.key === "ArrowRight" ? step : -step, behavior: reduced() ? "auto" : "smooth" });
        f.restUntil = performance.now() + FLOW_REST_MS;
    };
    const onHidden = (): void => {
        flows.forEach((f) => {
            if (document.hidden) quiet(f);
            videos(f);
        });
        run();
    };
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = (): void => flows.forEach((f) => {
        fill(f);
        videos(f);
    });

    const mo = new MutationObserver((records) => {
        // A flow, its list, or a card of the list: put on the page, or taken
        // away. (The copies are this file's own.)
        const parts = `[${FLOW}], [${FLOW_LIST}]`;
        if (records.some((r) => (r.target as Element).matches(`[${FLOW_LIST}]`) || [...r.addedNodes, ...r.removedNodes].some((n) => n instanceof Element && (n.matches(parts) || !!n.querySelector(parts))))) look();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    document.addEventListener("click", onClick);
    document.addEventListener(SOUND_EVENT, onSound);
    document.addEventListener("pointerover", onPointer);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("touchstart", onTouch, { passive: true });
    document.addEventListener("touchend", onTouch, { passive: true });
    document.addEventListener("touchcancel", onTouch, { passive: true });
    document.addEventListener("wheel", onWheel, { passive: true });
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onHidden);
    motion.addEventListener("change", onMotion);

    look();

    // The reels' full view opened or closed: it has the sound, the strip stands.
    const refresh = (): void => {
        if (viewerOpen()) flows.forEach(quiet);
        flows.forEach(videos);
        run();
    };
    const stop = (): void => {
        mo.disconnect();
        sights?.disconnect();
        roots?.disconnect();
        sizes.disconnect();
        if (frame) cancelAnimationFrame(frame);
        flows.forEach(unset);
        document.removeEventListener("click", onClick);
        document.removeEventListener(SOUND_EVENT, onSound);
        document.removeEventListener("pointerover", onPointer);
        document.removeEventListener("pointerout", onOut);
        document.removeEventListener("touchstart", onTouch);
        document.removeEventListener("touchend", onTouch);
        document.removeEventListener("touchcancel", onTouch);
        document.removeEventListener("wheel", onWheel);
        document.removeEventListener("scroll", onScroll, true);
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("visibilitychange", onHidden);
        motion.removeEventListener("change", onMotion);
    };
    return { stop, refresh };
}

let live: object | null = null;

/* Start watching every reels section on the page, those rendered later
   too; returns the cleanup for a React effect. Only the newest call
   answers. */
export function initReels(): () => void {
    if (typeof document === "undefined") return () => {};
    const self = {};
    live = self;

    const groups = new Map<HTMLElement, Group>();
    // The strips that go by by themselves: their own.
    const flow = startFlows();
    const stopLoading = startLoading();
    // The sound taken by something else — a strip's card, a site's player.
    const onSoundTaken = (event: Event): void => {
        const source = (event as CustomEvent<{ source: Element }>).detail?.source;
        if (!sound || !(source instanceof Element)) return;
        if (!source.closest(`[${FLOW}]`) && (source.closest(`[${ROOT}]`) || dialog.contains(source))) return;
        sound = false;
        applySound();
    };
    // The groups playing: every one in sight.
    const playing = new Set<Group>();
    let frame = 0;

    // Which groups play: every one at least IN_SIGHT in sight.
    const sights =
        typeof IntersectionObserver === "undefined"
            ? null
            : new IntersectionObserver(
                  (entries) => {
                      entries.forEach((e) => {
                          const g = groups.get(e.target.closest<HTMLElement>(`[${GROUP}]`)!);
                          if (g) g.ratio = e.isIntersecting ? e.intersectionRatio : 0;
                      });
                      choose();
                  },
                  { threshold: [0, 0.25, 0.5, 0.6, 0.75, 0.9, 1] },
              );

    const choose = (): void => {
        if (live !== self || view.open) return;
        let changed = false;
        groups.forEach((g) => {
            const on = g.ratio >= IN_SIGHT;
            if (on === playing.has(g)) return;
            changed = true;
            if (on) {
                playing.add(g);
                start(g);
            } else {
                playing.delete(g);
                stop(g);
            }
        });
        // The card with the sound gone out of sight: the sound goes too.
        if (sound && (!owner || !playing.has(owner))) {
            sound = false;
            changed = true;
        }
        if (changed) applySound();
    };
    const stopAll = (): void => {
        playing.forEach(stop);
        playing.clear();
    };

    // The group whose sound button turned it on — or the one last seen in
    // the full view.
    let owner: Group | null = null;
    const applySound = (): void => {
        groups.forEach((g) => {
            const on = sound && !view.open && g === owner && playing.has(g);
            g.clips.forEach((c) => {
                const v = videoOf(c);
                if (v) v.muted = !on;
            });
            g.el.querySelectorAll<HTMLElement>(`[${SOUND}]`).forEach((b) => b.setAttribute("aria-pressed", String(on)));
        });
        document.querySelectorAll<HTMLElement>(`[${ROOT}]`).forEach((r) => r.toggleAttribute(SOUND_ON, sound && !view.open && !!owner && playing.has(owner) && owner.root === r));
        const v = viewVideo();
        if (v) v.muted = !sound;
        dialog.querySelector(`[${SOUND}]`)?.setAttribute("aria-pressed", String(sound && view.open));
    };

    const start = (g: Group): void => {
        g.el.setAttribute(PLAYING, "");
        if (reduced()) return;
        const clip = g.clips[g.at];
        const v = videoOf(clip);
        g.since = performance.now();
        if (v) {
            v.muted = !(sound && g === owner);
            v.preload = "auto";
            v.play().catch(() => {});
        }
        // This clip there: the next one, while it plays.
        const at = g.at;
        onceThere(v ?? clip?.querySelector("img") ?? null, () => {
            if (live !== self || view.open || g.at !== at || !playing.has(g) || g.clips.length < 2) return;
            const to = (at + 1) % g.clips.length;
            loadPictures(g.clips[to]);
            loadPictures(g.products[to]);
            const ahead = videoOf(g.clips[to]);
            if (ahead) ahead.preload = AHEAD;
        });
        tick();
    };
    const stop = (g: Group): void => {
        g.el.removeAttribute(PLAYING);
        const clip = g.clips[g.at];
        videoOf(clip)?.pause();
        // A picture keeps the time it has shown.
        g.shown += performance.now() - g.since;
    };

    // One frame loop for every group that plays: its bar fills; a picture
    // whose time is up — data-pg-reels-duration, --pg-reels-duration — or
    // a video ended, is the next clip.
    const tick = (): void => {
        if (frame) return;
        frame = requestAnimationFrame(function step(now) {
            frame = 0;
            if (live !== self || !playing.size || reduced()) return;
            const due: Group[] = [];
            playing.forEach((g) => {
                const clip = g.clips[g.at];
                const v = videoOf(clip);
                let progress: number;
                if (v) {
                    progress = v.duration ? v.currentTime / v.duration : 0;
                    watchedIf(g, g.at, v.currentTime * 1000, v.duration * 1000, "card");
                } else {
                    const time = pictureTime(g, clip);
                    const played = g.shown + now - g.since;
                    progress = played / Math.max(1, time);
                    watchedIf(g, g.at, played, time, "card");
                }
                g.bars[g.at]?.style.setProperty(PROGRESS, String(Math.min(1, progress)));
                if (!v && progress >= 1) due.push(g);
            });
            // The loop goes on first: next() asks for it too, and is
            // answered by this one.
            frame = requestAnimationFrame(step);
            due.forEach(next);
        });
    };

    const next = (g: Group): void => {
        show(g, g.at + 1);
        if (playing.has(g)) start(g);
    };

    // A video that ends: the next clip.
    const onEnded = (event: Event): void => {
        const clip = (event.target as Element).closest<HTMLElement>(`[${CLIP}]`);
        const g = clip && groups.get(clip.closest<HTMLElement>(`[${GROUP}]`)!);
        if (g && g.clips[g.at] === clip) next(g);
    };

    // The strip's ends: data-pg-reels-start / -end on the section.
    const ends = (root: HTMLElement): void => {
        const strip = root.querySelector<HTMLElement>(`[${STRIP}]`);
        if (!strip) return;
        root.toggleAttribute(START, strip.scrollLeft <= 1);
        root.toggleAttribute(END, strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1);
    };
    const onScroll = (event: Event): void => {
        const strip = event.target as HTMLElement;
        if (strip instanceof HTMLElement && strip.hasAttribute(STRIP)) ends(strip.closest<HTMLElement>(`[${ROOT}]`)!);
    };

    // Look round the page: every group, its parts.
    const look = (): void => {
        if (live !== self) return;
        const now = new Set<HTMLElement>();
        document.querySelectorAll<HTMLElement>(`[${ROOT}]`).forEach((root) => {
            root.querySelectorAll<HTMLElement>(`[${GROUP}]`).forEach((el) => {
                if (el.closest(`[${ROOT}]`) !== root) return;
                now.add(el);
                if (groups.has(el)) return;
                const g = partsOf(el, root);
                groups.set(el, g);
                show(g, g.at);
                const card = el.querySelector<HTMLElement>(`[${CARD}]`) ?? el;
                sights?.observe(card);
            });
            ends(root);
        });
        paintSeen();
        groups.forEach((g, el) => {
            if (now.has(el)) return;
            if (playing.has(g)) {
                stop(g);
                playing.delete(g);
            }
            groups.delete(el);
        });
        applySound();
        if (!sights) {
            // No observer: the first plays.
            const first = groups.values().next().value as Group | undefined;
            if (first && !playing.size) {
                first.ratio = 1;
                choose();
            }
        }
    };

    // Presses: a bar, the sound, the arrows, the card.
    const onClick = (event: MouseEvent): void => {
        if (live !== self || !(event.target instanceof Element)) return;
        const t = event.target;

        const bar = t.closest<HTMLElement>(`[${BAR}]`);
        if (bar) {
            const g = groups.get(bar.closest<HTMLElement>(`[${GROUP}]`)!);
            if (!g) return;
            const was = playing.has(g);
            show(g, g.bars.indexOf(bar));
            if (was) start(g);
            return;
        }

        const soundButton = t.closest<HTMLElement>(`[${SOUND}]`);
        if (soundButton) {
            const g = groups.get(soundButton.closest<HTMLElement>(`[${GROUP}]`)!);
            if (!g || view.open) sound = !sound;
            // The card with the sound: off. Another card's: the sound is
            // that card's — it plays, the others are muted.
            else if (g === owner && sound) sound = false;
            else {
                if (!playing.has(g)) {
                    playing.add(g);
                    start(g);
                }
                sound = true;
                owner = g;
            }
            if (sound) tookSound(soundButton);
            applySound();
            return;
        }

        const arrow = t.closest<HTMLElement>(`[${PREV}], [${NEXT}]`);
        if (arrow) {
            const id = arrow.getAttribute("aria-controls");
            const strip = (id ? document.getElementById(id) : null) ?? arrow.closest(`[${ROOT}]`)?.querySelector<HTMLElement>(`[${STRIP}]`);
            const first = strip?.querySelector<HTMLElement>(`[${GROUP}]`);
            if (!strip || !first) return;
            const gap = px(getComputedStyle(strip).columnGap);
            const by = first.getBoundingClientRect().width + gap;
            strip.scrollBy({ left: arrow.hasAttribute(NEXT) ? by : -by, behavior: reduced() ? "instant" : "smooth" });
            return;
        }

        // The card — not a link or a button of its own — or its open
        // button: the full view's to show.
        const openButton = t.closest(`[${OPEN}]`);
        const card = t.closest<HTMLElement>(`[${CARD}]`);
        if (!openButton && (!card || t.closest("a, button, input, select, textarea"))) return;
        const groupEl = (openButton ?? card)!.closest<HTMLElement>(`[${GROUP}]`);
        const g = groupEl && groups.get(groupEl);
        if (!g) return;
        const asked = new CustomEvent("pg-reels:open", { bubbles: true, cancelable: true, detail: { group: g.el, clip: g.at } });
        if (g.root.dispatchEvent(asked)) openView(g, g.at);
    };

    /* ---------- The full view ---------- */

    const dialog = document.createElement("dialog");
    dialog.setAttribute(VIEWER, "");
    dialog.setAttribute("aria-label", "Reels");
    dialog.setAttribute("data-lenis-prevent", "");
    // Opened, the focus is the view's own — not its first button's: the
    // keys work at once, no ring on a button nobody chose.
    dialog.tabIndex = -1;
    dialog.innerHTML = `
        <button type="button" data-pg-reels-close aria-label="Close">${svg(ICONS.close)}</button>
        <div data-pg-reels-stage>
            <div data-pg-reels-view-steps>
                <button type="button" data-pg-reels-view-up aria-label="Previous reel">${svg(ICONS.up)}</button>
                <button type="button" data-pg-reels-view-down aria-label="Next reel">${svg(ICONS.down)}</button>
            </div>
            <div data-pg-reels-pair>
            <button type="button" data-pg-reels-view-side="prev" aria-label="Previous">${svg(ICONS.prev)}</button>
            <div data-pg-reels-column>
            <div data-pg-reels-feed>
            <div data-pg-reels-view-peek="before" aria-hidden="true" hidden></div>
            <div data-pg-reels-screen>
                <div data-pg-reels-view-media></div>
                <button type="button" data-pg-reels-view-back tabindex="-1" aria-label="Previous clip"></button>
                <button type="button" data-pg-reels-view-on tabindex="-1" aria-label="Next clip"></button>
                <div data-pg-reels-view-top>
                    <div data-pg-reels-view-bars></div>
                    <div data-pg-reels-view-row>
                        <div data-pg-reels-view-head></div>
                        <div data-pg-reels-view-tools>
                            <button type="button" ${SOUND} aria-pressed="false" aria-label="Sound">${svg(ICONS.soundOff)}${svg(ICONS.soundOn)}</button>
                            <button type="button" data-pg-reels-view-play aria-label="Pause">${svg(ICONS.pause)}${svg(ICONS.play)}</button>
                            <button type="button" data-pg-reels-view-close aria-label="Close">${svg(ICONS.close)}</button>
                            <div data-pg-reels-view-views></div>
                        </div>
                    </div>
                </div>
            </div>
            <button type="button" data-pg-reels-view-peek="after" tabindex="-1" aria-label="Next reel" hidden></button>
            </div>
            </div>
            <aside data-pg-reels-panel>
                <div data-pg-reels-panel-head>
                    <div data-pg-reels-panel-title></div>
                </div>
                <div data-pg-reels-panel-band>
                    <div data-pg-reels-panel-summary></div>
                    <button type="button" data-pg-reels-panel-toggle aria-expanded="false">Details ${svg(ICONS.chevron)}</button>
                </div>
                <div data-pg-reels-panel-detail></div>
                <div data-pg-reels-panel-foot></div>
            </aside>
            <button type="button" data-pg-reels-view-side="next" aria-label="Next">${svg(ICONS.next)}</button>
            </div>
        </div>`;
    const part = (name: string): HTMLElement => dialog.querySelector<HTMLElement>(`[data-pg-reels-${name}]`)!;
    const media = part("view-media");
    const feed = part("feed");
    const screen = part("screen");
    const before = dialog.querySelector<HTMLElement>('[data-pg-reels-view-peek="before"]')!;
    const after = dialog.querySelector<HTMLElement>('[data-pg-reels-view-peek="after"]')!;
    const viewBars = part("view-bars");
    const playButton = part("view-play");
    const upButton = part("view-up") as HTMLButtonElement;
    const sidePrev = dialog.querySelector<HTMLElement>('[data-pg-reels-view-side="prev"]')!;
    const sideNext = dialog.querySelector<HTMLElement>('[data-pg-reels-view-side="next"]')!;
    const downButton = part("view-down") as HTMLButtonElement;
    const toggle = part("panel-toggle");
    document.body.append(dialog);

    // The band at a phone's foot, its height for the site:
    // --pg-reels-band on the view, 0 where the product is beside it.
    const band = part("panel-band");
    const panel = part("panel");
    const bandSize = new ResizeObserver(() => {
        const cs = getComputedStyle(panel);
        const h = band.offsetHeight ? band.offsetHeight + px(cs.paddingTop) + px(cs.paddingBottom) : 0;
        dialog.style.setProperty("--pg-reels-band", `${h}px`);
    });
    bandSize.observe(band);

    const view = {
        open: false,
        list: [] as Group[],
        gi: 0,
        ci: 0,
        paused: false,
        // Held down, dragged, sliding: standing still for now.
        held: false,
        shown: 0,
        since: 0,
        pushed: false,
        frame: 0,
    };
    const viewVideo = (): HTMLVideoElement | null => media.querySelector("video");
    const current = (): Group => view.list[view.gi];
    let headOf: Group | null = null;

    // A clip's still: a video's poster, or its picture — of several files,
    // the one the browser chose; none chosen yet, none.
    const stillOf = (clip: HTMLElement | undefined): string => {
        const poster = clip?.querySelector("video")?.getAttribute("poster");
        if (poster) return poster;
        const img = clip?.querySelector("img");
        if (!img) return "";
        return hasChoice(img) ? img.currentSrc : img.getAttribute("src") || "";
    };
    // The stills shown next — the groups beside the one shown, the ones
    // beside those, the clip after this one — fetched and decoded ahead: a
    // group sliding in, the one coming in under it, the next clip, are
    // never blank first.
    const warmed = new Set<string>();
    const warm = (clip: HTMLElement | undefined): void => {
        const src = stillOf(clip);
        // A lazy picture of several files, not come to yet: the page's own
        // loads now — the file its copy here will show.
        if (!src) clip?.querySelector("img")?.setAttribute("loading", "eager");
        if (!src || warmed.has(src)) return;
        warmed.add(src);
        const img = new Image();
        img.src = src;
        img.decode?.().catch(() => {});
    };
    // Its still behind it too, painted at once from the cache, until the
    // video's own poster and frames are there.
    const backed = (holder: HTMLElement, clip: HTMLElement | undefined): void => {
        const src = stillOf(clip);
        holder.style.background = src ? `#000 url(${JSON.stringify(src)}) center / cover no-repeat` : "";
    };

    // The clip after the one shown — the next group's first, after the last —
    // made ready once the one shown is there: its video loads off the page.
    let ahead: { clip: HTMLElement; copy: HTMLElement } | null = null;
    // A copy's video, done with: what is left of it is not loaded.
    const letVideoGo = (v: HTMLVideoElement | null): void => {
        if (!v) return;
        v.removeAttribute("src");
        v.querySelectorAll("source").forEach((x) => x.remove());
        v.load();
    };
    const dropAhead = (): void => {
        const copy = ahead?.copy;
        ahead = null;
        letVideoGo(videoOf(copy));
    };
    const readyNext = (): void => {
        const g = current();
        const clip = g.clips[view.ci + 1] ?? view.list[view.gi + 1]?.clips[0];
        const product = g.clips[view.ci + 1] ? g.products[view.ci + 1] : view.list[view.gi + 1]?.products[0];
        if (!clip || ahead?.clip === clip) return;
        dropAhead();
        loadPictures(clip);
        loadPictures(product);
        const copy = copyOf(clip);
        const v = videoOf(copy);
        if (!v) return;
        v.muted = true;
        v.preload = AHEAD;
        v.load();
        ahead = { clip, copy };
    };

    // A group's first clip, for the video above or under the one shown:
    // a picture, or a video on its poster — never playing.
    const peekOf = (holder: HTMLElement, g: Group | undefined): void => {
        backed(holder, g?.clips[0]);
        holder.replaceChildren(...(g ? [copyOf(g.clips[0])] : []));
        holder.hidden = !g;
        holder.querySelectorAll("video").forEach((x) => {
            x.muted = true;
            x.preload = "none";
            x.removeAttribute("autoplay");
        });
    };

    // Show the view's clip, with its head, its bars, its product — and the
    // groups above and under it, ready to slide in.
    const render = (): void => {
        const g = current();
        const n = g.clips.length;
        const clip = g.clips[view.ci];
        const was = viewVideo();
        was?.pause();

        const head = g.el.querySelector(`[${HEAD}]`);
        part("view-head").replaceChildren(...(head ? [copyOf(head)] : []));
        // The clip's view count — the site's, written in its card — under
        // the close; the group's, when the card has only one.
        const views = g.views.length === 1 ? g.views[0] : g.views[view.ci];
        part("view-views").replaceChildren(...(views ? [copyOf(views)] : []));
        // The head as it was before this group was looked at — its ring
        // bright the first time, through all its clips — and from now on,
        // seen.
        if (headOf !== g) {
            headOf = g;
            part("view-head").setAttribute(SEEN, String(isSeen(g.el)));
        }
        // This clip shown; every clip of the group shown: seen.
        const shown = watched.get(g.el) ?? new Set<number>();
        shown.add(view.ci);
        watched.set(g.el, shown);
        if (shown.size >= n) markSeen(g.el);

        viewBars.replaceChildren(
            ...g.clips.map((_, i) => {
                const bar = document.createElement("button");
                bar.type = "button";
                bar.setAttribute(VIEW_BAR, "");
                bar.setAttribute("aria-label", `Clip ${i + 1} of ${n}`);
                bar.append(document.createElement("span"));
                bar.toggleAttribute(DONE, i < view.ci);
                if (i === view.ci) bar.setAttribute("aria-current", "true");
                bar.style.setProperty(PROGRESS, i < view.ci ? "1" : "0");
                return bar;
            }),
        );
        viewBars.hidden = n < 2;

        // The one made ready, if this is it.
        const ready = ahead?.clip === clip ? ahead.copy : null;
        if (ready) ahead = null;
        else dropAhead();
        const copy = ready ?? copyOf(clip);
        const v = copy.querySelector("video");
        if (v) {
            v.muted = !sound;
            v.preload = "auto";
            v.loop = false;
        }
        backed(media, clip);
        media.replaceChildren(copy);
        letVideoGo(was);
        peekOf(before, view.list[view.gi - 1]);
        peekOf(after, view.list[view.gi + 1]);
        [-2, -1, 1, 2].forEach((d) => warm(view.list[view.gi + d]?.clips[0]));
        warm(g.clips[view.ci + 1]);

        const product = g.products[view.ci];
        part("panel-summary").replaceChildren(...(product ? [copyOf(product)] : []));
        // The details: in the product, or in the clip — a <template>, or
        // any element kept hidden (React: a <template>'s markup is not
        // hydrated, and a link cannot sit inside the product's link but
        // in a template). A template parsed from HTML keeps its markup in
        // .content; one rendered by script holds it as children. Its
        // data-pg-reels-title goes to the panel's head, beside the close.
        const detail = product?.querySelector(`[${DETAIL}]`) ?? clip.querySelector(`[${DETAIL}]`);
        const from: ParentNode | null = detail instanceof HTMLTemplateElement && detail.content.childNodes.length ? detail.content : detail;
        const holder = document.createElement("div");
        holder.append(...(from ? [...from.childNodes].map((x) => x.cloneNode(true)) : []));
        const title = holder.querySelector(`[${TITLE}]`);
        part("panel-title").replaceChildren(...(title ? [title] : []));
        // Its data-pg-reels-foot — the link to the product — to the
        // panel's foot, always in sight under what scrolls.
        const foot = holder.querySelector(`[${FOOT}]`);
        part("panel-foot").replaceChildren(...(foot ? [foot] : []));
        part("panel-detail").replaceChildren(...holder.childNodes);
        part("panel-detail").scrollTop = 0;
        // Its variants: the one marked current, or the first, chosen.
        const variants = panel.querySelectorAll<HTMLElement>(`[${VARIANT}]`);
        if (variants.length) chooseVariant([...variants].find((x) => x.hasAttribute(CURRENT)) ?? variants[0]);
        dialog.toggleAttribute(NO_PRODUCT, !product);

        upButton.disabled = view.gi === 0;
        downButton.disabled = view.gi === view.list.length - 1;
        // The arrows beside the video: none before the very first clip,
        // none after the very last.
        sidePrev.hidden = view.gi === 0 && view.ci === 0;
        sideNext.hidden = view.gi === view.list.length - 1 && view.ci === n - 1;
        view.shown = 0;
        view.since = performance.now();
        playView();
        onceThere(v ?? copy.querySelector("img"), () => {
            if (live === self && view.open && copy.isConnected) readyNext();
        });
    };

    const playView = (): void => {
        const v = viewVideo();
        const still = view.paused || view.held;
        dialog.toggleAttribute(PAUSED, view.paused);
        playButton.setAttribute("aria-label", view.paused ? "Play" : "Pause");
        if (still) {
            v?.pause();
            return;
        }
        view.since = performance.now();
        v?.play().catch(() => {});
        tickView();
    };
    // Still for now — held, dragged, sliding — its time kept.
    const holdView = (): void => {
        if (view.held) return;
        if (!view.paused) view.shown += performance.now() - view.since;
        view.held = true;
        viewVideo()?.pause();
    };
    const letGo = (): void => {
        view.held = false;
        playView();
    };
    const tickView = (): void => {
        if (view.frame) return;
        view.frame = requestAnimationFrame(function step(now) {
            view.frame = 0;
            if (!view.open || view.paused || view.held) return;
            const g = current();
            const clip = g.clips[view.ci];
            const v = viewVideo();
            const time = v ? v.duration * 1000 : pictureTime(g, clip);
            const played = v ? v.currentTime * 1000 : view.shown + now - view.since;
            const progress = v ? (v.duration ? v.currentTime / v.duration : 0) : played / Math.max(1, time);
            watchedIf(g, view.ci, played, time, "full");
            viewBars.children[view.ci]?.setAttribute("style", `${PROGRESS}: ${Math.min(1, progress)}`);
            if (!v && progress >= 1) {
                nextClip(true);
                return;
            }
            view.frame = requestAnimationFrame(step);
        });
    };

    /* Between groups: the video and the one above or under it move
       together — after a finger, or by themselves — by a video and its
       gap; landed, the one that came in is the one shown, its product in
       the panel. */
    let sliding = false;
    const shift = (): number => screen.offsetHeight + px(getComputedStyle(feed).rowGap);
    const setY = (y: number): void => {
        feed.style.transform = y ? `translateY(${y}px)` : "";
    };
    const can = (dir: number): boolean => view.gi + dir >= 0 && view.gi + dir < view.list.length;
    const EASE = "cubic-bezier(0.2, 0, 0, 1)";
    // `last`: land on the group's last clip — going back from a first clip.
    const slide = (dir: 1 | -1, from = 0, last = false): void => {
        if (sliding) return;
        const land = (): void => {
            view.gi += dir;
            view.ci = last ? current().clips.length - 1 : 0;
            view.held = false;
            dialog.removeAttribute(SLIDING);
            render();
        };
        if (!can(dir)) return settle(from);
        if (reduced()) {
            setY(0);
            return land();
        }
        sliding = true;
        holdView();
        dialog.setAttribute(SLIDING, "");
        const by = shift();
        const to = -dir * by;
        setY(0);
        const run = feed.animate({ transform: [`translateY(${from}px)`, `translateY(${to}px)`] }, { duration: Math.max(140, (340 * Math.abs(to - from)) / by), easing: EASE, fill: "forwards" });
        run.onfinish = () => {
            land();
            run.cancel();
            sliding = false;
        };
    };
    // Not far enough: back where it was.
    const settle = (from: number): void => {
        const done = (): void => {
            dialog.removeAttribute(SLIDING);
            letGo();
        };
        setY(0);
        if (!from || reduced()) return done();
        sliding = true;
        const run = feed.animate({ transform: [`translateY(${from}px)`, "none"] }, { duration: 220, easing: EASE });
        run.onfinish = () => {
            sliding = false;
            done();
        };
    };

    // Within a group, and on to the next — after the last group, the first.
    const nextClip = (auto = false): void => {
        if (view.ci < current().clips.length - 1) {
            view.ci += 1;
            render();
        } else if (can(1)) slide(1);
        else if (auto && view.list.length > 1) {
            view.gi = 0;
            view.ci = 0;
            render();
        } else {
            view.ci = 0;
            render();
        }
    };
    const prevClip = (): void => {
        if (view.ci > 0) {
            view.ci -= 1;
            render();
        } else if (can(-1)) slide(-1, 0, true);
        else render();
    };
    const nextGroup = (): void => slide(1);
    const prevGroup = (): void => slide(-1);

    const openView = (g: Group, clip: number): void => {
        // Opened from a card the sound was not on: none.
        if (g !== owner) sound = false;
        stopAll();
        // Every group of its section, in the page's order.
        headOf = null;
        view.list = [...groups.values()].filter((x) => x.root === g.root).sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        view.gi = view.list.indexOf(g);
        view.ci = clip;
        view.open = true;
        // Reduced motion: it waits for its play button.
        view.paused = reduced();
        view.held = false;
        dialog.removeAttribute(DETAILS);
        dialog.removeAttribute(SLIDING);
        setY(0);
        toggle.setAttribute("aria-expanded", "false");
        // What is behind it, index.css's to draw: dark, or light-blur.
        const theme = getComputedStyle(g.root).getPropertyValue("--pg-reels-theme").trim();
        dialog.setAttribute(THEME, theme === "light-blur" ? "light-blur" : "dark");
        if (!dialog.open) dialog.showModal();
        dialog.focus({ preventScroll: true });
        try {
            history.pushState({ ...(history.state ?? {}), pgReels: true }, "");
            view.pushed = true;
        } catch {
            view.pushed = false;
        }
        render();
        applySound();
        flow.refresh();
    };

    // Closed: the card it came from shows the clip last seen; the strip
    // plays again. A Back step of its own is taken back — unless Back
    // closed it.
    const closeView = (byBack = false): void => {
        if (!view.open) return;
        view.open = false;
        viewVideo()?.pause();
        if (view.frame) cancelAnimationFrame(view.frame);
        view.frame = 0;
        feed.getAnimations().forEach((a) => a.cancel());
        sliding = false;
        press = null;
        const g = current();
        if (g) show(g, view.ci);
        // Closed, the cards are all muted again — the full view's sound
        // stays in it, whichever card it came from.
        sound = false;
        owner = null;
        if (dialog.open) dialog.close();
        dropAhead();
        media.replaceChildren();
        if (view.pushed && !byBack) history.back();
        view.pushed = false;
        choose();
        applySound();
        paintSeen();
        flow.refresh();
    };

    const onViewClick = (event: MouseEvent): void => {
        if (!(event.target instanceof Element)) return;
        const t = event.target;
        if (swallow) {
            swallow = false;
            event.preventDefault();
            return;
        }
        // The dark around it.
        if (t === dialog || t.hasAttribute("data-pg-reels-stage")) return closeView();
        if (t.closest("[data-pg-reels-view-close], [data-pg-reels-close]")) return closeView();
        if (sliding) return;
        if (t.closest('[data-pg-reels-view-on], [data-pg-reels-view-side="next"]')) return nextClip();
        if (t.closest('[data-pg-reels-view-back], [data-pg-reels-view-side="prev"]')) return prevClip();
        if (t.closest("[data-pg-reels-view-up]")) return prevGroup();
        if (t.closest('[data-pg-reels-view-down], [data-pg-reels-view-peek="after"]')) return nextGroup();
        const bar = t.closest<HTMLElement>(`[${VIEW_BAR}]`);
        if (bar) {
            view.ci = [...viewBars.children].indexOf(bar);
            return render();
        }
        if (t.closest("[data-pg-reels-view-play]")) return togglePause();
        if (t.closest("[data-pg-reels-panel-toggle]")) {
            const open = !dialog.hasAttribute(DETAILS);
            dialog.toggleAttribute(DETAILS, open);
            toggle.setAttribute("aria-expanded", String(open));
            return;
        }
        // A variant pressed: its price, its pictures, its link.
        const variant = t.closest<HTMLElement>(`[${VARIANT}]`);
        if (variant && panel.contains(variant)) return chooseVariant(variant);
        // A small picture of the product, pressed: shown big — in its own
        // gallery, when each variant has one — and brought into sight,
        // when the row of them scrolls.
        const thumb = t.closest<HTMLElement>(`[${THUMB}]`);
        if (thumb) {
            const detail = thumb.closest(`[${GALLERY}]`) ?? thumb.closest("[data-pg-reels-panel-detail]");
            const big = detail?.querySelector<HTMLImageElement>(`[${BIG}] img, img[${BIG}]`);
            if (big) showBig(big, thumb.getAttribute(THUMB), thumb.querySelector("img"));
            detail?.querySelectorAll(`[${THUMB}]`).forEach((x) => x.toggleAttribute(CURRENT, x === thumb));
            thumb.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduced() ? "instant" : "smooth" });
        }
    };
    /* A variant chosen — 1 kg, 500 g; a colour — in the panel: it is
       data-pg-reels-current (aria-pressed too); the gallery of the same
       name shows, the others hide; data-pg-reels-price shows its price;
       the foot's link goes to its page. */
    const chooseVariant = (variant: HTMLElement): void => {
        const name = variant.getAttribute(VARIANT);
        panel.querySelectorAll<HTMLElement>(`[${VARIANT}]`).forEach((x) => {
            x.toggleAttribute(CURRENT, x === variant);
            if (x.tagName === "BUTTON") x.setAttribute("aria-pressed", String(x === variant));
        });
        const galleries = panel.querySelectorAll<HTMLElement>(`[${GALLERY}]`);
        if ([...galleries].some((x) => x.getAttribute(GALLERY) === name)) galleries.forEach((x) => x.toggleAttribute(CURRENT, x.getAttribute(GALLERY) === name));
        const price = variant.getAttribute(VARIANT_PRICE);
        if (price !== null) panel.querySelectorAll(`[${PRICE}]`).forEach((x) => (x.textContent = price));
        const href = variant.getAttribute(VARIANT_HREF);
        if (href) panel.querySelectorAll<HTMLAnchorElement>(`a[${FOOT}]`).forEach((x) => (x.href = href));
    };
    const togglePause = (): void => {
        if (!view.paused && !view.held) view.shown += performance.now() - view.since;
        view.paused = !view.paused;
        playView();
    };
    dialog.addEventListener("click", onViewClick);
    dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        closeView();
    });
    // A video that ends in the view: the next clip.
    media.addEventListener("ended", () => nextClip(true), true);

    /* A press on the video. Held: still, the controls out of the way.
       Dragged up or down — at once, or after holding it: the video follows the finger — the next group
       coming in under it, or the one before above it — and let go, goes
       on to it if pulled far enough or flicked, or back if not. A press
       that was either is no tap. */
    let press: { id: number; x: number; y: number; timer: number; drag: boolean; lastY: number; lastT: number; speed: number } | null = null;
    let swallow = false;
    const noTap = (): void => {
        swallow = true;
        setTimeout(() => (swallow = false));
    };
    // How far the video moves for a finger's `dy`: past the first or the
    // last group, a quarter — it gives, and comes back.
    const pulled = (dy: number): number => (can(dy < 0 ? 1 : -1) ? dy : dy / 4);
    screen.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || sliding || (event.target as Element).closest("button:not([data-pg-reels-view-on]):not([data-pg-reels-view-back]), a")) return;
        const timer = window.setTimeout(() => {
            if (!press || press.drag) return;
            dialog.setAttribute(HELD, "");
            holdView();
        }, HOLD_MS);
        press = { id: event.pointerId, x: event.clientX, y: event.clientY, timer, drag: false, lastY: event.clientY, lastT: event.timeStamp, speed: 0 };
    });
    screen.addEventListener("pointermove", (event) => {
        if (!press || press.id !== event.pointerId) return;
        const dx = event.clientX - press.x;
        const dy = event.clientY - press.y;
        if (!press.drag) {
            if (Math.hypot(dx, dy) > 10) clearTimeout(press.timer);
            if (Math.abs(dy) < DRAG_PX || Math.abs(dy) < Math.abs(dx)) return;
            // Held first, then dragged: a drag all the same.
            press.drag = true;
            dialog.removeAttribute(HELD);
            screen.setPointerCapture(event.pointerId);
            holdView();
            dialog.setAttribute(SLIDING, "");
        }
        // The finger's speed, px a ms, smoothed.
        const dt = Math.max(1, event.timeStamp - press.lastT);
        press.speed = press.speed * 0.6 + ((event.clientY - press.lastY) / dt) * 0.4;
        press.lastY = event.clientY;
        press.lastT = event.timeStamp;
        setY(pulled(dy));
    });
    const release = (event: PointerEvent): void => {
        if (!press || press.id !== event.pointerId) return;
        const p = press;
        press = null;
        clearTimeout(p.timer);
        if (p.drag) {
            noTap();
            const dy = event.clientY - p.y;
            const dir = dy < 0 ? 1 : -1;
            const far = Math.abs(dy) > shift() * 0.2;
            const flick = Math.abs(p.speed) > FLICK && Math.sign(p.speed) === Math.sign(dy);
            if (event.type === "pointerup" && can(dir) && (far || flick)) slide(dir, pulled(dy));
            else settle(pulled(dy));
            return;
        }
        if (dialog.hasAttribute(HELD)) {
            dialog.removeAttribute(HELD);
            noTap();
            letGo();
        }
    };
    screen.addEventListener("pointerup", release);
    screen.addEventListener("pointercancel", release);

    // A wheel, a trackpad: a step per turn, then a rest.
    let wheelSum = 0;
    let wheelRest = 0;
    dialog.addEventListener(
        "wheel",
        (event) => {
            if ((event.target as Element).closest("[data-pg-reels-panel]")) return;
            event.preventDefault();
            if (event.timeStamp < wheelRest || sliding || press) return;
            wheelSum += event.deltaY;
            if (Math.abs(wheelSum) < WHEEL_PX) return;
            if (wheelSum > 0) nextGroup();
            else prevGroup();
            wheelSum = 0;
            wheelRest = event.timeStamp + WHEEL_REST_MS;
        },
        { passive: false },
    );

    dialog.addEventListener("keydown", (event) => {
        if (!view.open || event.altKey || event.ctrlKey || event.metaKey) return;
        const onControl = (event.target as Element).closest("button, a, input, textarea, select");
        if (sliding && event.key.startsWith("Arrow")) return event.preventDefault();
        if (event.key === "ArrowDown" || event.key === "PageDown") nextGroup();
        else if (event.key === "ArrowUp" || event.key === "PageUp") prevGroup();
        else if (event.key === "ArrowRight") nextClip();
        else if (event.key === "ArrowLeft") prevClip();
        else if ((event.key === " " || event.key === "k") && !onControl) togglePause();
        else return;
        event.preventDefault();
    });

    // Back closes it.
    const onPop = (): void => {
        if (view.open) {
            view.pushed = false;
            closeView(true);
        }
    };
    addEventListener("popstate", onPop);

    // Rendered later — React, a list that arrives — or taken away.
    const mo = new MutationObserver((records) => {
        if (records.some((r) => [...r.addedNodes, ...r.removedNodes].some((n) => n instanceof Element && (n.matches(`[${ROOT}], [${GROUP}]`) || !!n.querySelector(`[${GROUP}]`))))) look();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    document.addEventListener("click", onClick);
    document.addEventListener("ended", onEnded, true);
    document.addEventListener("scroll", onScroll, true);
    const onResize = (): void => document.querySelectorAll<HTMLElement>(`[${ROOT}]`).forEach(ends);
    addEventListener("resize", onResize);
    const onHidden = (): void => {
        if (view.open) {
            if (document.hidden) holdView();
            else if (!press && !sliding) letGo();
            return;
        }
        playing.forEach(document.hidden ? stop : start);
        // Back after a while: what was seen may have run out.
        if (!document.hidden) paintSeen();
    };
    document.addEventListener("visibilitychange", onHidden);
    document.addEventListener(SOUND_EVENT, onSoundTaken);

    look();

    return () => {
        mo.disconnect();
        sights?.disconnect();
        document.removeEventListener("click", onClick);
        document.removeEventListener("ended", onEnded, true);
        document.removeEventListener("scroll", onScroll, true);
        removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onHidden);
        document.removeEventListener(SOUND_EVENT, onSoundTaken);
        flow.stop();
        stopLoading();
        if (frame) cancelAnimationFrame(frame);
        stopAll();
        removeEventListener("popstate", onPop);
        if (view.open) closeView();
        bandSize.disconnect();
        dialog.remove();
        if (live === self) live = null;
    };
}

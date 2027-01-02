"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { initReels, forgetReelsSeen } from "@plusguard/reels";
import { initImage } from "@plusguard/image";
import { initLoadingProgress } from "@plusguard/loading-progress";
import { initScrollbar } from "@plusguard/scrollbar";
import "lenis/dist/lenis.css";
import "@plusguard/reels/index.css";
import "@plusguard/image/index.css";
import "@plusguard/skeleton/index.css";
import "@plusguard/loading-progress/index.css";
import "@plusguard/scrollbar/index.css";
import "../example.css";
import { PICTURES, reels as REELS, ugc as UGC } from "./data";
// Demo only: the box at the top left. On a site, leave both out.
import { DemoWait, readWait } from "./DemoWait";
import "../demo.css";

/*
 * reels, in practice: the same page as examples/react, the way we would build
 * it on a site — with our other packages doing their part.
 *
 *   skeleton           the cards' and the reels' grey until the server answers;
 *                      then a picture's shine until its file is there — in the
 *                      full view too
 *   loading-progress   the line along the top meanwhile
 *   image              every picture, the clips' covers too: AVIF or JPEG, as
 *                      wide as it is drawn
 *   scrollbar, Lenis   Plus Scroll: the page's scroll and its bar — what we
 *                      recommend; the page works the same without them
 *
 * On the skeleton every site of ours has: .pg-body > .pg-bodyUp +
 * .pg-bodyDown. The pictures (../images) are served at /images, the clips
 * (../../static/media) at /media.
 *
 * Next (App Router). Mount once, high in the tree — the root layout:
 *
 *   <body>
 *       <LoadingLine />
 *       <PlusGuard />
 *       <SmoothScroll />
 *       <PageBar />
 *       <div className="pg-body">…</div>
 *   </body>
 *
 * On Next, loading-progress wants to hear of a route change as well:
 * doneLoading(), in its README.
 *
 * React's markup is never moved: reels writes its marks as attributes, fills
 * the empty data-pg-reels-bars, and builds the full view on <body> from copies.
 */
export function PlusGuard() {
    // A layout effect: it runs before the page is drawn, so nothing comes in
    // before the packages are there to see it.
    useLayoutEffect(() => {
        const stops = [initLoadingProgress(), initImage(), initReels(), initScrollbar()];
        return () => stops.reverse().forEach((stop) => stop());
    }, []);

    // The full view about to open: here, counted. preventDefault() on it
    // and the package opens nothing — the site's own view instead.
    useEffect(() => {
        const onOpen = (e: Event) => {
            const { group, clip } = (e as CustomEvent<{ group: HTMLElement; clip: number }>).detail;
            navigator.sendBeacon?.("/api/reels/opened", JSON.stringify({ reel: group.dataset.reel, clip }));
        };
        document.addEventListener("pg-reels:open", onOpen);
        return () => document.removeEventListener("pg-reels:open", onOpen);
    }, []);

    // A clip watched — 3 seconds, or half of a short one — once a clip a
    // page visit: sent on to the server, which counts (the same visitor
    // once a day) and gives the number back for data-pg-reels-views.
    useEffect(() => {
        const onWatched = (e: Event) => {
            const { id, clip, where } = (e as CustomEvent<{ id: string | null; clip: number; where: "card" | "full" }>).detail;
            navigator.sendBeacon?.("/api/reels/watched", JSON.stringify({ id, clip, where }));
        };
        document.addEventListener("pg-reels:watched", onWatched);
        return () => document.removeEventListener("pg-reels:watched", onWatched);
    }, []);

    return null;
}

/* Written "loading": it runs from the first paint, and fills once the page has
   loaded and nothing on it is aria-busy any more. */
export function LoadingLine() {
    return <div data-pg-loading-progress="" data-pg-loading-progress-state="loading" suppressHydrationWarning />;
}

/* Plus Scroll, recommended: Lenis and our own bar. Either works without the
   other. autoToggle: Lenis is still while the full view is open. */
export function SmoothScroll() {
    return (
        <ReactLenis root options={{ autoToggle: true }}>
            <BarStops />
        </ReactLenis>
    );
}

/* The bar taken hold of: a glide still running stops there. */
function BarStops() {
    const lenis = useLenis();
    useEffect(() => {
        if (!lenis) return;
        const onPress = (e: PointerEvent) => {
            if ((e.target as Element).closest('[data-pg-scrollbar=""]')) lenis.scrollTo(lenis.scroll, { immediate: true });
        };
        addEventListener("pointerdown", onPress, true);
        return () => removeEventListener("pointerdown", onPress, true);
    }, [lenis]);
    return null;
}

/* Left out, the browser's own bar shows. */
export function PageBar() {
    return (
        <div data-pg-scrollbar="">
            <div data-pg-scrollbar-grip="">
                <div data-pg-scrollbar-thumb="" />
            </div>
        </div>
    );
}

/* The server, played by a timer: on a site, a fetch — or, on Next, a server
   component in a <Suspense>, with the same grey as its fallback. It takes as
   long as the box at the top left says. */
function useLater<T>(answer: T): T | null {
    const [here, setHere] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setHere(true), readWait());
        return () => clearTimeout(timer);
    }, []);
    return here ? answer : null;
}
const times = (n: number, draw: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => draw(i));

/* A picture: AVIF where the browser takes it, JPEG where not, and of either the
   file as wide as the picture is on this screen — lazy, so one hidden loads when
   it is shown. In its box: image's ground, and skeleton's shine until it is
   there. */
const BOX = { "data-pg-image-frame": "", "data-pg-skeleton": "" };
function Picture({ name, sizes }: { name: string; sizes: string }) {
    const { widths, width, height } = PICTURES[name];
    const files = (type: string) => widths.map((w) => `/images/${name}-${w}.${type} ${w}w`).join(", ");
    return (
        <picture>
            <source type="image/avif" srcSet={files("avif")} sizes={sizes} />
            <img
                data-pg-image=""
                loading="lazy"
                src={`/images/${name}-${widths[widths.length - 1]}.jpg`}
                srcSet={files("jpg")}
                sizes={sizes}
                width={width}
                height={height}
                alt=""
                suppressHydrationWarning
            />
        </picture>
    );
}

/* Every ring bright again, at once — no reload. */
export function ForgetSeen({ className }: { className?: string }) {
    return (
        <button type="button" className={className} onClick={forgetReelsSeen}>
            Forget what was seen
        </button>
    );
}

/*
 * The data — from your CMS, say (see data.ts). A reel is a group of clips;
 * each clip a video (with its cover) or a picture shown for `duration` ms,
 * and each clip with its own product — or a category in its place. A picture
 * is its name: see Photo.
 */
export type Variant = { id: string; label: string; price: string; href: string; images: string[] };
export type Product = {
    name: string; // under the card; "Marinated Artichoke Salad, 425 g"
    fullName?: string; // under the price, when it differs from the name
    category: { name: string; href: string }; // the group's: on the video, heading the panel
    href: string;
    image: string; // under the card
    price?: string;
    about?: string;
    images?: string[]; // the details' pictures, the first shown big
    // Weights, colours: each its own pictures, price and page.
    variants?: Variant[];
    // A category in the product's place: a few of its products.
    list?: { count: string; items: { name: string; price: string; image: string; href: string }[] };
};
export type Platform = "instagram" | "tiktok" | "youtube";
export type Clip = ({ video: string; cover: string } | { image: string; duration?: number }) & {
    caption: string;
    post?: string; // the post's text, in the panel: paragraphs by blank lines, #tags linked
    postFrom?: Platform; // where the post is: its #tags link there (Instagram by default)
    views: { short: string; full: string }; // "12.4K", "12,400" — this clip's, your own count
    product: Product;
};
export type Reel = {
    id: string;
    account: { name: string; avatar: string; profile: string; verified?: boolean }; // verified: the blue tick
    clips: Clip[];
};

/* Settings are CSS variables: a style prop here, a class or a media query
   in a stylesheet just the same — --pg-reels-show: 1.5 on a phone. */
export type Vars = CSSProperties & Record<`--pg-reels${string}`, string | number>;

/* The section, its arrows and its settings are the page's; the groups are the
   server's, grey until they are here. On the strip, reels finds them, marks the
   rings seen before, and plays those in sight. */
export function Reels({ label = "Reels", style }: { label?: string; style?: Vars }) {
    const reels = useLater(REELS);
    return (
        <section data-pg-reels className="reels" aria-label={label} style={style}>
            <button type="button" className="arrow" data-pg-reels-prev aria-controls="reels-strip" aria-label="Previous">
                <Icon d="m15 5-7 7 7 7" />
            </button>
            <div data-pg-reels-strip id="reels-strip" aria-busy={!reels}>
                {!reels && times(6, (i) => <ReelGrey key={i} />)}
                {reels?.map((reel) => (
                    // data-pg-reels-id: what was seen is remembered by it.
                    <article key={reel.id} data-pg-reels-group data-pg-reels-id={reel.id} data-reel={reel.id}>
                        <div data-pg-reels-card>
                            {reel.clips.map((clip, i) => (
                                <ClipView key={i} clip={clip} />
                            ))}
                            <header className="reel-head" data-pg-reels-head>
                                {/* The picture, the name and Follow: each the profile, in a new tab. */}
                                <a className="pg-imageGroup avatar" href={reel.account.profile} target="_blank" rel="nofollow noopener" aria-label={`${reel.account.name} on Instagram`}>
                                    <Picture name={reel.account.avatar} sizes="2.25rem" />
                                </a>
                                <span className="who">
                                    <a className="name" href={reel.account.profile} target="_blank" rel="nofollow noopener">
                                        <b>{reel.account.name}</b>
                                        {reel.account.verified && (
                                            <svg className="verified" viewBox="0 0 40 40" role="img" aria-label="Verified">
                                                {/* White under the tick's cut-out. */}
                                                <circle cx="20" cy="20" r="13" fill="#fff" />
                                                <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fillRule="evenodd" />
                                            </svg>
                                        )}
                                    </a>
                                    <a href={reel.account.profile} target="_blank" rel="nofollow noopener" className="follow">
                                        Follow
                                    </a>
                                </span>
                            </header>
                            {/* The top right: the sound and the full view's button, the view
                                count under them — one a clip, in order: the playing clip's shows. */}
                            <div className="reel-tools">
                                {reel.clips.map(({ views }, i) => (
                                    <span key={i} className="views" data-pg-reels-views aria-label={`${views.full} views`}>
                                        {views.short}
                                        {/* The view count's eye, after the number — Instagram's icon. */}
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M23.441 11.819C23.413 11.74 20.542 4 12 4S.587 11.74.559 11.819a1 1 0 0 0 1.881.677 10.282 10.282 0 0 1 19.12 0 1 1 0 0 0 1.881-.677Zm-7.124 2.368a3.359 3.359 0 0 1-1.54-.1 3.56 3.56 0 0 1-2.365-2.362 3.35 3.35 0 0 1-.103-1.542.99.99 0 0 0-1.134-1.107 5.427 5.427 0 0 0-3.733 2.34 5.5 5.5 0 0 0 8.446 6.97 5.402 5.402 0 0 0 1.536-3.09.983.983 0 0 0-1.107-1.109Z" fillRule="evenodd" />
                                        </svg>
                                    </span>
                                ))}
                                <button type="button" data-pg-reels-open aria-label="Enlarge">
                                    <Icon d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                                </button>
                                <button type="button" data-pg-reels-sound aria-pressed="false" aria-label="Sound">
                                    <Icon className="is-off" d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6" />
                                    <Icon className="is-on" d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />
                                </button>
                            </div>
                        </div>
                        {/* Empty: the package writes a bar a clip. */}
                        <div data-pg-reels-bars />
                        <div data-pg-reels-products>
                            {reel.clips.map(({ product }, i) => (
                                <a key={i} data-pg-reels-product href={product.href} target="_blank" rel="noopener">
                                    <span className="pg-imageGroup" {...BOX}>
                                        <Picture name={product.image} sizes="5rem" />
                                    </span>
                                    <span>
                                        <span className="label">In the video</span>
                                        {/* Two lines' room for the name in the site's CSS (line-clamp: 2). */}
                                        <b>{product.name}</b>
                                    </span>
                                    <span className="go" aria-hidden="true">
                                        →
                                    </span>
                                </a>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
            <button type="button" className="arrow" data-pg-reels-next aria-controls="reels-strip" aria-label="Next">
                <Icon d="m9 5 7 7-7 7" />
            </button>
        </section>
    );
}

/* A group on its way: the card, its bars' row, its product — as tall as they will
   be, so nothing moves. */
function ReelGrey() {
    return (
        <article className="reel-grey">
            <div className="card-grey" data-pg-skeleton="" />
            <div className="product-grey">
                <div className="thumb" data-pg-skeleton="" />
                <div className="words">
                    <div className="label" data-pg-skeleton="text" />
                    <div className="name" data-pg-skeleton="text" />
                </div>
            </div>
        </article>
    );
}

/*
 * A clip, and its product's details for the full view. In plain HTML the
 * details are a <template data-pg-reels-detail> in the product; in React
 * they are an element kept hidden, in the clip — a <template>'s markup is
 * not hydrated by React, and the details' own link cannot sit inside the
 * product's link. index.css keeps it hidden; the full view copies what is
 * inside it.
 */
function ClipView({ clip }: { clip: Clip }) {
    const { product } = clip;
    return (
        <figure data-pg-reels-clip data-pg-reels-duration={"image" in clip && clip.duration ? `${clip.duration}ms` : undefined}>
            {/* The cover, loaded when the clip's turn comes, and over it the video,
                clear until its first frame — meanwhile, .wait shines. */}
            <div className="cover pg-imageGroup" {...BOX}>
                <Picture name={"video" in clip ? clip.cover : clip.image} sizes="(min-width: 80rem) 18rem, (min-width: 64rem) 23vw, (min-width: 48rem) 31vw, 62vw" />
            </div>
            {"video" in clip && (
                <>
                    <video src={clip.video} muted playsInline preload="none" />
                    <div className="wait" data-pg-skeleton="" />
                </>
            )}
            <figcaption>
                {/* The category, a link to it in a new tab: a dark pill over the
                    caption, on the card and in the full view (the site's CSS). */}
                <a className="tag" href={product.category.href} target="_blank" rel="noopener">
                    {/* A category: four squares, as a shop's categories menu draws it. */}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
                        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
                        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
                        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
                    </svg>
                    {product.category.name}
                </a>
                {clip.caption}
            </figcaption>
            <div data-pg-reels-detail hidden>
                <Detail product={product} post={clip.post} postFrom={clip.postFrom} />
            </div>
        </figure>
    );
}

/* The details: the panel beside the video, the sheet under it on a phone. */
function Detail({ product, post, postFrom }: { product: Product; post?: string; postFrom?: Platform }) {
    const { variants, list } = product;
    return (
        <div className="detail">
            {/* Heads the panel: the product's name — a category clip's own
                name, a link to it, for one. */}
            {list ? (
                <a className="detail-cat" data-pg-reels-title href={product.href} target="_blank" rel="noopener">
                    {product.name}
                </a>
            ) : (
                <a className="detail-name" data-pg-reels-title href={product.href} target="_blank" rel="noopener">
                    {product.fullName ?? product.name}
                </a>
            )}
            {list && <p className="detail-count">{list.count}</p>}
            {variants ? (
                // One gallery a variant; the package shows the chosen one's.
                variants.map((v, i) => (
                    <div key={v.id} data-pg-reels-gallery={v.id} data-pg-reels-current={i === 0 ? "" : undefined}>
                        <Gallery images={v.images} />
                    </div>
                ))
            ) : list ? (
                <div className="pg-imageGroup detail-big" {...BOX}>
                    <Picture name={product.image} sizes={BIG} />
                </div>
            ) : (
                <Gallery images={product.images ?? [product.image]} />
            )}
            {variants ? (
                <>
                    <p className="detail-price" data-pg-reels-price>
                        {variants[0].price}
                    </p>
                    <div className="detail-variants" role="group" aria-label="Variant">
                        {variants.map((v, i) => (
                            <button
                                key={v.id}
                                type="button"
                                data-pg-reels-variant={v.id}
                                data-pg-reels-variant-price={v.price}
                                data-pg-reels-variant-href={v.href}
                                data-pg-reels-current={i === 0 ? "" : undefined}
                            >
                                {v.label}
                            </button>
                        ))}
                    </div>
                </>
            ) : (
                product.price && <p className="detail-price">{product.price}</p>
            )}
            {product.about && <p className="detail-blurb">{product.about}</p>}
            {list && (
                <div className="detail-list">
                    {list.items.map((item) => (
                        <a key={item.name} href={item.href} target="_blank" rel="noopener">
                            <span className="pg-imageGroup" {...BOX}>
                                <Picture name={item.image} sizes="(min-width: 64rem) 20rem, 65vw" />
                            </span>
                            <b>{item.name}</b>
                            <small>{item.price}</small>
                        </a>
                    ))}
                </div>
            )}
            {post && <Post text={post} from={postFrom} />}
            {/* Pinned to the panel's foot, under what scrolls. */}
            <a className="detail-go" data-pg-reels-foot href={product.href} target="_blank" rel="noopener">
                {list ? "Go to category" : "Go to product"}{" "}
                <span className="go-arrow" aria-hidden="true">
                    →
                </span>
            </a>
        </div>
    );
}

/* A #tag's page, where the post is. */
const TAG_PAGE: Record<Platform, (tag: string) => string> = {
    instagram: (tag) => `https://www.instagram.com/explore/tags/${encodeURIComponent(tag)}/`,
    tiktok: (tag) => `https://www.tiktok.com/tag/${encodeURIComponent(tag)}`,
    youtube: (tag) => `https://www.youtube.com/hashtag/${encodeURIComponent(tag)}`,
};

/* The post's text, as on Instagram but without its head: a paragraph a
   block, each #tag a link to its page where the post is — Instagram,
   TikTok or YouTube — in a new tab, nofollow: a link out of the site. */
function Post({ text, from = "instagram" }: { text: string; from?: Platform }) {
    return (
        <div className="detail-post">
            {text.split("\n\n").map((block, i) => (
                <p key={i}>
                    {block.split(/(#[\p{L}\p{N}_]+)/u).map((part, j) =>
                        part.startsWith("#") ? (
                            <a key={j} href={TAG_PAGE[from](part.slice(1))} target="_blank" rel="nofollow noopener">
                                {part}
                            </a>
                        ) : (
                            part
                        ),
                    )}
                </p>
            ))}
        </div>
    );
}

/* A big picture and the small ones that switch it. A small one has every size
   of its picture, so pressed, it is the big one's too: data-pg-reels-thumb
   needs no address. */
const BIG = "(min-width: 64rem) 28.5rem, (min-width: 42rem) 40rem, calc(100vw - 2rem)";

function Gallery({ images }: { images: string[] }) {
    return (
        <>
            <div className="pg-imageGroup detail-big" data-pg-reels-big {...BOX}>
                <Picture name={images[0]} sizes={BIG} />
            </div>
            {images.length > 1 && (
                <div className="detail-thumbs">
                    {images.map((name, i) => (
                        <button
                            key={name}
                            type="button"
                            className="pg-imageGroup"
                            data-pg-reels-thumb=""
                            data-pg-reels-current={i === 0 ? "" : undefined}
                            aria-label={`Picture ${i + 1}`}
                            {...BOX}
                        >
                            <Picture name={name} sizes="5.25rem" />
                        </button>
                    ))}
                </div>
            )}
        </>
    );
}

function Icon({ d, className }: { d: string; className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}

/* The flow: reels that go by by themselves — people who love the shop,
   their own videos. initReels() runs it too; the copies are the package's, in
   the empty data-pg-reels-flow-copies. The list is empty until the server
   answers, the grey in its place: with no cards there is nothing to move. */
export function Flow() {
    const reels = useLater(UGC);
    return (
        <section className="ugc" data-pg-reels-flow aria-labelledby="ugc-title">
            <div className="ugc-head">
                <div>
                    <p className="ugc-kicker">From their camera roll to your feed</p>
                    <h2 id="ugc-title">
                        They talk about us.<span>And it shows.</span>
                    </h2>
                    <p className="ugc-lede">
                        Ten reels by people who love what we make.
                        <br />
                        Watch the originals. Find something you love.
                    </p>
                </div>
                <div className="ugc-side">
                    <p className="ugc-note" aria-hidden="true">
                        yes, these are real customers{" "}
                        <svg viewBox="0 0 24 24">
                            <path d="M19 4 6 17M6 9v8h8" />
                        </svg>
                    </p>
                    <button type="button" className="ugc-pause" data-pg-reels-flow-pause aria-pressed="false">
                        <span className="is-off">Pause reel strip</span>
                        <span className="is-on">Play reel strip</span>
                    </button>
                </div>
            </div>
            <div className="ugc-track" data-pg-reels-flow-track tabIndex={0} aria-label="Reels by our customers" aria-busy={!reels}>
                <div data-pg-reels-flow-list>
                    {reels?.map((r, i) => (
                        <article key={i} className="ugc-card" data-edge={r.edge} style={{ "--tilt": r.tilt } as CSSProperties}>
                            <div className="pg-imageGroup ugc-video">
                                <div className="cover pg-imageGroup" {...BOX}>
                                    <Picture name={r.cover} sizes="(min-width: 48rem) 13rem, 10.25rem" />
                                </div>
                                <video src={r.video} muted loop playsInline preload="none" aria-label={`A reel by ${r.who}`} />
                                <div className="wait" data-pg-skeleton="" />
                            </div>
                            <span className="ugc-views" aria-label={`${r.views} views`}>
                                <b>{r.views}</b> views
                            </span>
                            <a className="pg-imageGroup ugc-who" href={`https://www.instagram.com/${r.who}/`} target="_blank" rel="nofollow noopener" aria-label={`${r.who} on Instagram`}>
                                <Picture name={`avatar-${r.who}`} sizes="2rem" />
                            </a>
                            <a className="ugc-original" href={`https://www.instagram.com/${r.who}/`} target="_blank" rel="nofollow noopener">
                                Watch original
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M7 17 17 7M8 7h9v9" />
                                </svg>
                            </a>
                            <button type="button" className="ugc-sound" data-pg-reels-flow-sound aria-pressed="false">
                                <svg className="is-off" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6" />
                                </svg>
                                <svg className="is-on" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />
                                </svg>
                                <span className="is-off">Tap for sound</span>
                                <span className="is-on">Sound on</span>
                            </button>
                        </article>
                    ))}
                </div>
                <div className="ugc-greys">
                    {!reels &&
                        UGC_GREYS.map(([edge, tilt], i) => (
                            <div key={i} className="ugc-card" data-edge={edge} style={{ "--tilt": tilt } as CSSProperties}>
                                <div className="ugc-video" data-pg-skeleton="" />
                            </div>
                        ))}
                </div>
                <div data-pg-reels-flow-copies />
            </div>
        </section>
    );
}

/* The greys' edges and tilts: the cards' own. */
const UGC_GREYS = [
    ["rose", "-1.2deg"],
    ["lilac", "1.2deg"],
    ["sun", "-0.7deg"],
    ["mint", "0.8deg"],
    ["rose", "-1deg"],
    ["lilac", "0.6deg"],
    ["mint", "-1.2deg"],
    ["sun", "1.2deg"],
    ["rose", "-0.7deg"],
    ["lilac", "0.8deg"],
];

/* ---------- The page ---------- */

/* The page is drawn as nothing is changed, and the address read once it is on
   screen. */
function useQuery(): URLSearchParams {
    const [query, setQuery] = useState(() => new URLSearchParams());
    useEffect(() => setQuery(new URLSearchParams(location.search)), []);
    return query;
}

/* The switches, through the address: Plus Scroll (?lenis=0, ?bar=0), what is behind
   the full view (?theme=light-blur) and the rings, --pg-reels-seen and --pg-reels-seen-for (?seen=off, ?seen-for=1h). */
const ROWS: { label: string; key: string; choices: [value: string, name: string][] }[] = [
    { label: "Smooth scroll", key: "lenis", choices: [["", "with Lenis"], ["0", "without Lenis"]] },
    { label: "Scrollbar", key: "bar", choices: [["", "our scrollbar"], ["0", "the browser's"]] },
    { label: "Behind the full view", key: "theme", choices: [["", "dark"], ["light-blur", "light-blur"]] },
    { label: "Rings once seen", key: "seen", choices: [["", "go pale"], ["off", "stay bright"]] },
    { label: "Bright again after", key: "seen-for", choices: [["1m", "1 minute"], ["1h", "1 hour"], ["", "24 hours"], ["forever", "never"]] },
];

function Settings({ query }: { query: URLSearchParams }) {
    const href = (key: string, value: string) => {
        const next = new URLSearchParams(query);
        if (value) next.set(key, value);
        else next.delete(key);
        return `?${next}`;
    };
    return (
        <div className="settings">
            {ROWS.map(({ label, key, choices }) => (
                <div key={key}>
                    <span>{label}</span>
                    <div className="choices">
                        {choices.map(([value, name]) => (
                            <a key={value} href={href(key, value)} aria-current={(query.get(key) ?? "") === value}>
                                {name}
                            </a>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Page() {
    // ?duration=2s, ?theme=light-blur, ?seen=off, ?seen-for=1h — as in the static example.
    const query = useQuery();
    const style: Vars = {};
    if (query.get("duration")) style["--pg-reels-duration"] = query.get("duration")!;
    if (query.get("theme")) style["--pg-reels-theme"] = query.get("theme")!;
    if (query.get("seen")) style["--pg-reels-seen"] = query.get("seen")!;
    if (query.get("seen-for")) style["--pg-reels-seen-for"] = query.get("seen-for")!;

    return (
        <>
            <LoadingLine />
            <PlusGuard />
            {query.get("lenis") !== "0" && <SmoothScroll />}
            {query.get("bar") !== "0" && <PageBar />}
            <DemoWait />
            <div className="pg-body">
                <div className="pg-bodyUp">
                    <main>
                        <header>
                            <h1>From our feed</h1>
                            <p>
                                Each card is a group of clips, each clip with its own product. Every card in sight plays, muted —
                                its clips one after another, the bars under it filling; press a bar for that clip. The product
                                under the card is the playing clip&apos;s. Press the card, or its corner button, for the full view: up
                                and down between the groups — drag the video, or the arrows — left and right within one, the
                                product beside it; on a phone, under it. A group whose every clip has been seen in the full view has its ring go pale —
                                remembered in this browser for a day (?seen-for=1h, ?seen=off).
                            </p>
                            <p>
                                Under it, the flow: the clips again, mixed, as reels by people who love the shop — going by by
                                themselves, never ending. It stands still under the mouse, a finger, the keyboard, a card&apos;s sound
                                on, and its pause button; the cards in sight play, muted, until one&apos;s sound is pressed.
                            </p>
                            <p>
                                The cards and the reels are the server&apos;s: grey until they are here, and each picture, each clip,
                                comes as its turn does.
                            </p>
                            <SchemeSwitch />
                            <Settings query={query} />
                            <ForgetSeen className="forget" />
                        </header>
                        <Reels style={style} />
                    </main>
                    <Flow />
                </div>
                <div className="pg-bodyDown">
                    <footer className="foot">
                        @plusguard/reels
                    </footer>
                </div>
            </div>
        </>
    );
}

/* ---------- The example's own: the colour scheme, one for every example ---- */

function SchemeSwitch() {
    const [choice, setChoice] = useScheme();
    // Before the paint, not after it: no flash of the other one.
    useLayoutEffect(() => {
        const system = matchMedia("(prefers-color-scheme: dark)");
        const apply = () => {
            const dark = choice === "dark" || (choice === "system" && system.matches);
            document.documentElement.dataset.scheme = dark ? "dark" : "light";
        };
        apply();
        system.addEventListener("change", apply);
        return () => system.removeEventListener("change", apply);
    }, [choice]);
    return (
        <div className="scheme" role="group" aria-label="Colour scheme">
            {["system", "light", "dark"].map((c) => (
                <button key={c} type="button" aria-pressed={c === choice} onClick={() => setChoice(c)}>
                    {c[0].toUpperCase() + c.slice(1)}
                </button>
            ))}
        </div>
    );
}

function useScheme() {
    const value = useSyncExternalStore(
        listen,
        () => localStorage.getItem("pg-example-scheme") || "system",
        () => "system",
    );
    const set = (next: string) => {
        localStorage.setItem("pg-example-scheme", next);
        dispatchEvent(new Event("pg-example:kept"));
    };
    return [value, set] as const;
}
function listen(changed: () => void) {
    addEventListener("storage", changed);
    addEventListener("pg-example:kept", changed);
    return () => {
        removeEventListener("storage", changed);
        removeEventListener("pg-example:kept", changed);
    };
}

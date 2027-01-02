import { Flow, ForgetSeen, Reels, ReelsInit, type Vars } from "./Example";
import { reels, ugc } from "./data";
import { SchemeSwitch } from "./Scheme";
import { SeenSettings } from "./SeenSettings";

/*
 * The React example, running: the static example's page, built from data
 * with the components in Example.tsx. The package comes from its source
 * (../../index.ts), so a change there shows at once.
 */
export function App() {
    // ?duration=2s, ?theme=light-blur, ?seen=off, ?seen-for=1h — as in the static example.
    const query = new URLSearchParams(location.search);
    const style: Vars = {};
    if (query.get("duration")) style["--pg-reels-duration"] = query.get("duration")!;
    if (query.get("theme")) style["--pg-reels-theme"] = query.get("theme")!;
    if (query.get("seen")) style["--pg-reels-seen"] = query.get("seen")!;
    if (query.get("seen-for")) style["--pg-reels-seen-for"] = query.get("seen-for")!;

    return (
        <>
            <main>
                <ReelsInit />
                <header>
                    <h1>From our feed</h1>
                    <p>
                        Each card is a group of clips, each clip with its own product. Every card in sight plays, muted —
                        its clips one after another, the bars under it filling; press a bar for that clip. The product
                        under the card is the playing clip&apos;s. Press the card, or its corner button, for the full
                        view: up and down between the groups — drag the video, or the arrows — left and right within
                        one, the product beside it; on a phone, under it. A group whose every clip has been seen in the
                        full view has its ring go pale — remembered in this browser for a day (?seen-for=1h, ?seen=off).
                    </p>
                    <p>
                        Under it, the flow: the clips again, mixed, as reels by people who love the shop — going by by
                        themselves, never ending. It stands still under the mouse, a finger, the keyboard, a card&apos;s
                        sound on, and its pause button; the cards in sight play, muted, until one&apos;s sound is pressed.
                    </p>
                    <SchemeSwitch />
                    <SeenSettings />
                    <ForgetSeen className="forget" />
                </header>
                <Reels reels={reels} style={style} />
            </main>
            <Flow reels={ugc} />
        </>
    );
}

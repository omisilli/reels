/*
 * reels — early.js: before the page is first drawn, the seen marks.
 *
 * initReels() marks data-pg-reels-seen="true" once the module has loaded —
 * a moment after the page is drawn, so a group seen before shows its ring
 * bright first, then pale. This little script marks each group as the
 * browser reads it, before anything is drawn; initReels() takes over after.
 *
 * A classic script, in <head>, after the page's stylesheets and before its
 * markup — not deferred, not a module: this file from the CDN as its src,
 * or its text written inline there (README). Nothing here may spell the tag
 * that ends a script, so that the text can be inlined as it is. No
 * dependencies; nothing to call. It
 * reads --pg-reels-seen and --pg-reels-seen-for from the stylesheets, as
 * initReels() does; set from a script later, they are initReels()'s alone.
 */
(function () {
    var seen;
    try {
        seen = JSON.parse(localStorage.getItem("pg-reels-seen") || "{}");
    } catch (e) {
        return;
    }
    if (!seen || typeof seen !== "object" || Array.isArray(seen)) return;
    var any = false;
    for (var key in seen) any = true;
    if (!any) return;

    // "24h", "30m", "90s", "500ms", "7d" → ms; "forever" → Infinity.
    var DAY = 24 * 60 * 60 * 1000;
    var spanOf = function (raw) {
        var text = String(raw || "").trim().toLowerCase();
        if (!text) return DAY;
        if (text === "forever" || text === "none") return Infinity;
        var m = /^(-?[\d.]+)\s*(ms|s|m|h|d)?$/.exec(text);
        if (!m) return DAY;
        var unit = { ms: 1, s: 1000, m: 60000, h: 3600000, d: 86400000 }[m[2] || "ms"];
        var n = Number(m[1]) * unit;
        return isFinite(n) ? Math.max(0, n) : DAY;
    };

    var mark = function (el) {
        var when = seen[el.getAttribute("data-pg-reels-id")];
        if (typeof when !== "number") return;
        var cs = getComputedStyle(el);
        if (cs.getPropertyValue("--pg-reels-seen").trim() === "off") return;
        if (Date.now() - when < spanOf(cs.getPropertyValue("--pg-reels-seen-for"))) el.setAttribute("data-pg-reels-seen", "true");
    };
    // Each group the browser adds while reading the page — or groups inside
    // what it adds. The callback runs before the page is drawn.
    var observer = new MutationObserver(function (records) {
        for (var r = 0; r < records.length; r++) {
            var added = records[r].addedNodes;
            for (var n = 0; n < added.length; n++) {
                var node = added[n];
                if (node.nodeType !== 1) continue;
                if (node.hasAttribute("data-pg-reels-group") && node.hasAttribute("data-pg-reels-id")) mark(node);
                var inner = node.querySelectorAll("[data-pg-reels-group][data-pg-reels-id]");
                for (var k = 0; k < inner.length; k++) mark(inner[k]);
            }
        }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    // The page is read: initReels() keeps the marks from here on.
    document.addEventListener("DOMContentLoaded", function () {
        observer.disconnect();
    });
})();

(() => {
const EN = window.EN || {}, dugme = document.getElementById("jezik-cip");
const izUrl = new URLSearchParams(location.search).get("lang");
if (izUrl) try {
localStorage.setItem("ll-jezik", izUrl === "en" ? "en" : "sr");
} catch {}
let jezik = "sr";
try {
jezik = localStorage.getItem("ll-jezik") || "sr";
} catch {}
if (izUrl) jezik = izUrl === "en" ? "en" : "sr";
const en = jezik === "en";
if (dugme) {
dugme.innerHTML = en ? "<span>SR</span><i>/</i><b>EN</b>" : "<b>SR</b><i>/</i><span>EN</span>";
dugme.setAttribute("aria-label", en ? "Srpska verzija" : "English version");
dugme.lang = en ? "sr" : "en";
dugme.addEventListener("click", () => {
try {
localStorage.setItem("ll-jezik", en ? "sr" : "en");
} catch {}
const u = new URL(location.href);
u.searchParams.set("lang", en ? "sr" : "en");
location.replace(u);
});
}
if (!en) return;
document.documentElement.lang = "en";
const PRAVILA = [ [ /(\d+) pesama\b/g, "$1 songs" ], [ /(\d+) pesme\b/g, "$1 songs" ], [ /(\d+) pesma\b/g, "$1 song" ], [ /(\d+) momenata\b/g, "$1 moments" ], [ /(\d+) pitanja · klikni za odgovor/g, "$1 questions · tap for the answer" ], [ /Svi izvođači sa druge bine \((\d+)\)/g, "All artists from the second stage ($1)" ], [ /, pogledaj momente$/g, ", see the moments" ], [ /, pogledaj klip$/g, ", watch the clip" ], [ / na Low Life festivalu( \d{4})?$/g, " at Low Life festival$1" ], [ /^Moment (\d+)$/g, "Moment $1" ], [ /^Flajer: /g, "Flyer: " ] ];
const prevedi = t => {
const c = t.replace(/\s+/g, " ").trim();
if (!c) return null;
if (EN[c] != null) return t.replace(c.length === t.length ? t : t.trim(), EN[c]);
let n = c;
for (const [r, z] of PRAVILA) n = n.replace(r, z);
if (n !== c) return EN[n] ?? n;
return null;
};
const ATR = [ "alt", "aria-label", "title", "placeholder", "data-opis", "data-ime" ];
const cvor = n => {
if (n.nodeType === 3) {
if (n.parentElement?.closest("script,style")) return;
const p = prevedi(n.nodeValue);
if (p != null && p !== n.nodeValue) n.nodeValue = p;
return;
}
if (n.nodeType !== 1 || n.matches("script,style")) return;
for (const a of ATR) {
const v = n.getAttribute(a);
if (v) {
const p = prevedi(v);
if (p != null && p !== v) n.setAttribute(a, p);
}
}
if (n.id === "jezik-cip") return;
const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
let x;
while (x = w.nextNode()) {
if (x.nodeType === 3) cvor(x); else if (x.id !== "jezik-cip") for (const a of ATR) {
const v = x.getAttribute(a);
if (v) {
const p = prevedi(v);
if (p != null && p !== v) x.setAttribute(a, p);
}
}
}
};
cvor(document.body);
document.title = EN[document.title] || document.title;
let radim = false;
new MutationObserver(ms => {
if (radim) return;
radim = true;
for (const m of ms) {
if (m.type === "characterData") cvor(m.target); else if (m.type === "attributes") cvor(m.target); else m.addedNodes.forEach(cvor);
}
radim = false;
}).observe(document.body, {
childList: true,
subtree: true,
characterData: true,
attributes: true,
attributeFilter: ATR
});
})();
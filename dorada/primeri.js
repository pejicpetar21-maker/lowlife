(() => {
if (window.JAVNO && !window.KOM_STARA) return;
try {
localStorage.setItem("ll-jezik", "sr");
} catch {}
if (new URLSearchParams(location.search).has("lang")) {
const u = new URL(location.href);
u.searchParams.delete("lang");
history.replaceState(history.state, "", u);
}
const TEME = window.PRIMERI_TEME = [ {
k: "roster",
ime: "Label · kartice artista",
o: {
a: "A",
b: "B",
c: "C",
d: "D"
},
d: "b"
}, {
k: "filmovi",
ime: "Festival · aftermovie videi",
o: {
a: "A",
b: "B",
c: "C"
},
d: "b"
}, {
k: "lineup",
ime: "Festival · line-up",
o: {
a: "A",
b: "B",
c: "C"
},
d: "b"
}, {
k: "mapa",
ime: "Festival · mapa",
o: {
a: "A",
b: "B",
c: "C"
},
d: "b"
}, {
k: "vault",
ime: "The Vault",
o: {
a: "A",
b: "B",
c: "C"
},
d: "b"
} ];
const h = document.documentElement, q = new URLSearchParams(location.search);
let sacuvano = {};
try {
sacuvano = JSON.parse(localStorage.getItem("primeri") || "{}");
} catch {}
const ime = k => "p" + k[0].toUpperCase() + k.slice(1);
const KON = !!window.KONACNO;
for (const t of TEME) {
const v = !KON && (q.get(t.k) || sacuvano[t.k]) || t.d || "a";
h.dataset[ime(t.k)] = t.o[v] ? v : t.d || "a";
}
window.PRIMERI_IZBOR = () => TEME.map(t => t.k + "=" + h.dataset[ime(t.k)]).join("&");
const postavi = (k, v) => {
h.dataset[ime(k)] = v;
sacuvano[k] = v;
try {
localStorage.setItem("primeri", JSON.stringify(sacuvano));
} catch {}
const u = new URL(location.href);
u.searchParams.set(k, v);
history.replaceState(history.state, "", u);
dispatchEvent(new CustomEvent("primer:promena", {
detail: {
tema: k,
v: v
}
}));
};
window.PRIMER_POSTAVI = postavi;
if (KON) return;
const css = `\n.pr-dugme { position: fixed; z-index: 9000; left: 14px; bottom: 14px; height: 48px; padding: 0 18px; border: 0; border-radius: 99px; background: #c6ff3c; color: #10140a; font: 700 14px/1 "Chakra Petch", sans-serif; letter-spacing: .04em; box-shadow: 0 8px 24px rgb(0 0 0 / .45); cursor: pointer; }\n.pr-panel { position: fixed; z-index: 9005; left: 14px; bottom: 72px; width: min(340px, calc(100vw - 28px)); max-height: calc(100vh - 100px); overflow: auto; padding: 14px; border-radius: 16px; background: #10140a; color: #f2ffd6; box-shadow: 0 16px 40px rgb(0 0 0 / .55); font: 500 13px/1.35 Onest, sans-serif; display: none; }\n.pr-panel.otv { display: block; }\n.pr-panel h4 { margin: 0 0 10px; font: 700 11px/1 "Chakra Petch", sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #c6ff3c; }\n.pr-red { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 0; border-top: 1px solid rgb(255 255 255 / .1); }\n.pr-red button.ime { all: unset; cursor: pointer; flex: 1; }\n.pr-red button.ime:hover { color: #c6ff3c; }\n.pr-red .op { display: flex; gap: 4px; }\n.pr-red .op button { width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid rgb(255 255 255 / .25); background: transparent; color: inherit; font: 700 13px/1 "Chakra Petch", sans-serif; cursor: pointer; }\n.pr-red .op button.on { background: #c6ff3c; border-color: #c6ff3c; color: #10140a; }\n.pr-panel p.sitno { margin: 10px 0 0; opacity: .6; font-size: 11px; }\n@media (max-width: 700px) { .pr-dugme { left: 10px; bottom: 10px; height: 44px; padding: 0 15px; font-size: 13px; } .pr-panel { left: 10px; bottom: 62px; } }`;
document.head.append(Object.assign(document.createElement("style"), {
textContent: css
}));
const start = () => {
const dug = Object.assign(document.createElement("button"), {
type: "button",
className: "pr-dugme",
textContent: "A/B/C primeri"
});
const p = Object.assign(document.createElement("div"), {
className: "pr-panel"
});
const crtaj = () => {
p.innerHTML = "<h4>Izaberi primer po sekciji</h4>" + TEME.map(t => `<div class="pr-red"><button type="button" class="ime" data-idi="${t.k}">${t.ime}</button><div class="op">${Object.keys(t.o).map(v => `<button type="button" data-t="${t.k}" data-v="${v}" class="${h.dataset[ime(t.k)] === v ? "on" : ""}">${t.o[v]}</button>`).join("")}</div></div>`).join("") + '<p class="sitno">Klik na ime te vodi do te sekcije. Izbor se pamti i ide uz svaki komentar.</p>';
};
const GDE = {
roster: "label",
filmovi: "festival",
lineup: "festival",
mapa: "festival",
vault: "podrum"
};
p.addEventListener("click", e => {
const b = e.target.closest("[data-v]");
if (b) {
postavi(b.dataset.t, b.dataset.v);
crtaj();
return;
}
const i = e.target.closest("[data-idi]");
if (i) {
const a = document.querySelector(`a[href="#${GDE[i.dataset.idi]}"]`);
if (a) a.click(); else location.hash = GDE[i.dataset.idi];
}
});
for (const t of [ "wheel", "touchstart", "touchmove", "pointerdown", "mousedown" ]) p.addEventListener(t, e => e.stopPropagation(), {
passive: true
});
dug.addEventListener("click", e => {
e.stopPropagation();
crtaj();
p.classList.toggle("otv");
});
document.body.append(p, dug);
};
if (document.body) start(); else addEventListener("DOMContentLoaded", start);
})();
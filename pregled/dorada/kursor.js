(() => {
if (!matchMedia("(hover: hover) and (pointer: fine)").matches || /bezkursora/.test(location.search)) return;
const h = document.documentElement;
const TEME = {
osnovna: [ "#ffffff", "#ddd3f2", "#9a5cff", "#140c22", "#e9dcff", "#9d62ff" ],
label: [ "#ffffff", "#ddd3f2", "#b06bff", "#140c22", "#efe2ff", "#b06bff" ],
zurke: [ "#ffffff", "#ecd6f4", "#d04bff", "#170a1c", "#ffe2ff", "#d04bff" ],
festival: [ "#ffffff", "#d9d0f2", "#8a3bff", "#0f0a1c", "#e4d6ff", "#8a3bff" ],
podrum: [ "#ffffff", "#cfeedd", "#39ff7a", "#04140a", "#dcffe9", "#22d662" ]
};
const SEK = {
pocetak: "osnovna",
label: "label",
zurke: "zurke",
festival: "festival",
podrum: "podrum",
kraj: "osnovna"
};
const OBLIK = "M4.5 3.5 L16.5 14.5 L16.5 16.5 L10 16.5 L6.5 20.5 L4.5 20.5 Z";
const HS = "4 3";
const svg = (t, link, px) => {
const [v, d, g, iv, lv, ld] = t;
return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 32 32">\n<defs><linearGradient id="f" x1="1" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="${link ? lv : v}"/><stop offset="1" stop-color="${link ? ld : d}"/></linearGradient>\n<filter id="s" x="-60%" y="-60%" width="220%" height="220%"><feMorphology in="SourceAlpha" operator="dilate" radius="${link ? 1.2 : .8}"/><feGaussianBlur stdDeviation="${link ? 1.8 : 1.3}" result="b"/>\n<feFlood flood-color="${g}" flood-opacity="1"/><feComposite operator="in" in2="b"/></filter></defs>\n<path d="${OBLIK}" fill="${g}" filter="url(#s)"/>\n<path d="${OBLIK}" fill="url(#f)" stroke="${iv}" stroke-width="1.1" stroke-linejoin="miter" stroke-miterlimit="10"/></svg>`;
};
const url = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const kur = (t, link, rez) => `${url(svg(t, link, 32))} ${HS}, ${rez}`;
const kurSet = (t, link, rez) => `image-set(${url(svg(t, link, 32))} 1x, ${url(svg(t, link, 64))} 2x) ${HS}, ${rez}`;
const st = document.createElement("style");
document.head.append(st);
const tema = ime => {
const t = TEME[ime] || TEME.osnovna;
st.textContent = `\nhtml.kursor { cursor: ${kur(t, 0, "auto")}; cursor: ${kurSet(t, 0, "auto")}; }\nhtml.kursor body:not(.ks-mod) .k-str { cursor: ${kur(t, 0, "default")} !important; cursor: ${kurSet(t, 0, "default")} !important; }\nhtml.kursor body:not(.ks-mod) .k-ruka { cursor: ${kur(t, 1, "pointer")} !important; cursor: ${kurSet(t, 1, "pointer")} !important; }`;
};
tema("osnovna");
h.classList.add("kursor");
const odKarte = k => tema(SEK[k?.id] || "osnovna");
document.addEventListener("karta:stigla", e => odKarte(e.detail?.karta));
const start = () => {
odKarte(document.querySelector(".karta.aktivna"));
const vidjeno = new WeakMap;
addEventListener("pointerover", e => {
let el = e.target;
for (let k = 0; el && el.nodeType === 1 && k < 6; k++, el = el.parentElement) {
let r = vidjeno.get(el);
if (r === undefined) {
const c = el.classList.contains("k-ruka") ? "pointer" : getComputedStyle(el).cursor;
r = c === "pointer" ? "k-ruka" : c === "default" ? "k-str" : "";
vidjeno.set(el, r);
if (r) el.classList.add(r);
}
if (r) break;
}
}, {
passive: true
});
};
if (document.body) start(); else addEventListener("DOMContentLoaded", start);
})();
(() => {
const D = window.LOWLIFE, h = document.documentElement;
const r = document.getElementById("roster");
if (r && D?.roster) {
const BOJA = {
Steffan: "#c8232c",
"Uki Q": "#2a6bff"
};
const SLIKA = {
Steffan: "img/omot-vremelov.jpg"
};
const yt = id => `https://www.youtube.com/watch?v=${id}`;
const e = s => String(s).replace(/[&<>"]/g, c => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;"
}[c]));
r.innerHTML = D.roster.map((a, i) => {
const p = a.pesme || [], prva = p[0]?.[2], sl = SLIKA[a.ime] || a.slika, poz = SLIKA[a.ime] ? "50% 40%" : a.pozicija || "50% 30%";
return `<article class="ra${SLIKA[a.ime] ? " ra-svetla" : ""}${p.length <= 4 ? " ra-malo" : ""}" style="--ak:${BOJA[a.ime] || "#8a3bff"}">\n  <a class="ra-slika" href="${yt(prva)}" aria-label="${e(a.ime)}, ${e(a.dugme)}"><span class="ra-ploca" aria-hidden="true"><i></i></span><span class="ra-kadar"><img src="${sl}" alt="${e(a.ime)}" style="object-position:${poz}"></span><span class="ra-pecat">Lowlife Label</span></a>\n  <div class="ra-info">\n    <p class="la-mala">${e(a.uloga)}</p><h3>${e(a.ime)}</h3>\n    <p class="ra-izd">${e(a.izd)}<span>${e(a.pod)}</span></p>\n    <a class="ra-omot" href="${yt(prva)}" aria-label="Omot: ${e(a.izd)}"><img src="img/${a.omot}.jpg" alt=""></a>\n    <ol class="ra-pesme">${p.map(([n, g, y], j) => `<li${j >= 5 ? ' class="vise"' : ""}><a href="${yt(y)}">${e(n)}${g ? ` <i>${e(g)}</i>` : ""}</a></li>`).join("")}</ol>\n    <p class="ra-cipovi">${p.slice(0, 4).map(([n, , y]) => `<a href="${yt(y)}">${e(n)}</a>`).join("")}${p.length > 4 ? `<span>+${p.length - 4}</span>` : ""}</p>\n    <p class="ra-dno"><a href="https://www.instagram.com/${a.ig}/">@${e(a.ig)}</a><a class="ra-akcija" href="${yt(prva)}">${e(a.dugme)} →</a></p>\n  </div></article>`;
}).join("") + [ 3, 4, 5 ].map(n => `<article class="ra ra-uskoro" style="--ak:#8a3bff" aria-label="Sledeći Artist, uskoro">\n  <div class="ra-slika"><span class="ra-ploca" aria-hidden="true"><i></i></span><span class="ra-kadar"><span class="ra-tajna" aria-hidden="true"><svg class="ra-znak" viewBox="-92 -92 622 847"><defs><linearGradient id="raG${n}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#c79bff"/><stop offset=".55" stop-color="#9a52ff"/><stop offset="1" stop-color="#6f2ad8"/></linearGradient><linearGradient id="raK${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1030"/><stop offset="1" stop-color="#0c0714"/></linearGradient></defs><rect x="-70" y="-70" width="578" height="803" rx="64" fill="url(#raK${n})" stroke="#4b2b7a" stroke-width="7"/><rect x="-46" y="-58" width="530" height="10" rx="5" fill="#fff" opacity=".07"/><use href="#mono" x="64" y="40" width="310" height="579" fill="url(#raG${n})"/></svg></span></span><span class="ra-pecat">Lowlife Label</span><span class="ra-brava" aria-hidden="true">Uskoro</span></div>\n  <div class="ra-info">\n    <p class="la-mala">Artist · ${String(n).padStart(2, "0")}</p><h3>Uskoro</h3>\n    <p class="ra-izd">Sledeći Artist<span>Ime otkrivamo kad izađe prva pesma.</span></p>\n    <ol class="ra-pesme"><li><a href="https://www.instagram.com/lowlife.label/">Prva pesma · uskoro</a></li></ol>\n    <p class="ra-cipovi"><span>Prva pesma · uskoro</span></p>\n    <p class="ra-dno"><a href="https://www.instagram.com/lowlife.label/">@lowlife.label</a><a class="ra-akcija" href="https://www.instagram.com/lowlife.label/">Prati najave →</a></p>\n  </div></article>`).join("");
r.querySelectorAll("a").forEach(a => {
a.target = "_blank";
a.rel = "noopener noreferrer";
});
const meri = () => requestAnimationFrame(() => window.Okret?.izmeri?.());
addEventListener("primer:promena", ev => {
if (ev.detail.tema === "roster") meri();
});
r.querySelectorAll("img").forEach(i => i.complete || i.addEventListener("load", meri, {
once: true
}));
}
const boje = [ "154,77,255", "255,47,166", "196,150,255", "110,60,255" ];
const fazaBita = t => {
const b = t * 2.1;
return b - Math.floor(b);
};
const udar = t => .72 + .28 * Math.exp(-fazaBita(t) * 7);
function glave(x, s, t, u) {
const W = s.w, H = s.h, n = W < 700 ? 5 : 8, puls = udar(t), duz = Math.hypot(W, H) * 1.15;
x.globalCompositeOperation = "lighter";
for (let k = 0; k < 3; k++) {
const mx = W * (.25 + .5 * (.5 + .5 * Math.sin(t * .07 + k * 2.1))), my = H * (.35 + .3 * Math.sin(t * .05 + k)), rr = Math.max(W, H) * (.45 + .1 * k);
const g = x.createRadialGradient(mx, my, 0, mx, my, rr);
g.addColorStop(0, `rgba(${boje[k % 3]},${.05 + u * .05})`);
g.addColorStop(1, `rgba(${boje[k % 3]},0)`);
x.fillStyle = g;
x.fillRect(0, 0, W, H);
}
const grupa = Math.floor(t / 6) % 3;
for (let i = 0; i < n; i++) {
const izvor = W * (.06 + .88 * (i / (n - 1))), y0 = -8, levo = i < n / 2;
let ug;
if (grupa === 0) ug = Math.PI / 2 + Math.sin(t * .55 + i * .45) * .75; else if (grupa === 1) ug = Math.PI / 2 + (levo ? 1 : -1) * (.35 + .35 * Math.sin(t * .7)); else ug = Math.PI / 2 + Math.sin(t * .9 + i % 2 * Math.PI) * .6;
const c = boje[(i + Math.floor(t / 3)) % boje.length], a = (.27 + u * .4) * puls * (.75 + .25 * Math.sin(t * 1.3 + i));
for (const [sir, jak] of [ [ .05, .35 ], [ .018, 1 ] ]) {
const g = x.createLinearGradient(izvor, y0, izvor + Math.cos(ug) * duz, y0 + Math.sin(ug) * duz);
g.addColorStop(0, `rgba(${c},${a * jak})`);
g.addColorStop(.55, `rgba(${c},${a * jak * .32})`);
g.addColorStop(1, `rgba(${c},0)`);
x.fillStyle = g;
x.beginPath();
x.moveTo(izvor, y0);
x.lineTo(izvor + Math.cos(ug - sir) * duz, y0 + Math.sin(ug - sir) * duz);
x.lineTo(izvor + Math.cos(ug + sir) * duz, y0 + Math.sin(ug + sir) * duz);
x.closePath();
x.fill();
}
const k = (H - y0) / Math.max(.2, Math.sin(ug)), fx = izvor + Math.cos(ug) * k;
if (fx > -200 && fx < W + 200) {
const g = x.createRadialGradient(fx, H, 0, fx, H, 160);
g.addColorStop(0, `rgba(${c},${a * .55})`);
g.addColorStop(1, `rgba(${c},0)`);
x.fillStyle = g;
x.fillRect(fx - 170, H - 170, 340, 170);
}
const g = x.createRadialGradient(izvor, 0, 0, izvor, 0, 26);
g.addColorStop(0, `rgba(255,255,255,${.5 * puls})`);
g.addColorStop(.3, `rgba(${c},${.45 * puls})`);
g.addColorStop(1, `rgba(${c},0)`);
x.fillStyle = g;
x.fillRect(izvor - 26, -26, 52, 52);
}
x.globalCompositeOperation = "source-over";
return true;
}
let tacke = null;
function kugla(x, s, t, u, mir) {
const W = s.w, H = s.h, mob = W < 700, cx = W * (mob ? .7 : .46), cy = H * (mob ? .09 : .12), R = Math.min(W, H) * (mob ? .09 : .075);
if (!tacke) {
tacke = [];
let z = 9;
const rnd = () => (z = z * 16807 % 2147483647) / 2147483647;
for (let i = 0; i < 240; i++) tacke.push({
lon: rnd() * Math.PI * 2,
lat: (rnd() - .5) * 2.6,
v: .6 + rnd() * .8,
b: Math.floor(rnd() * boje.length),
r: 1.6 + rnd() * 3.6
});
}
x.globalCompositeOperation = "lighter";
const puls = mir ? 1 : udar(t), rot = t * .22;
let g = x.createLinearGradient(W * .98, 0, cx, cy);
g.addColorStop(0, "rgba(255,240,255,0)");
g.addColorStop(1, `rgba(220,190,255,${.16 + u * .2})`);
x.fillStyle = g;
x.beginPath();
x.moveTo(W * .98 - 30, 0);
x.lineTo(W * .98 + 30, 0);
x.lineTo(cx + R * .5, cy + R * .3);
x.lineTo(cx - R * .3, cy - R * .5);
x.fill();
const n = mob ? 110 : tacke.length;
for (let i = 0; i < n; i++) {
const p = tacke[i], l = p.lon + rot * p.v, vid = Math.cos(l);
if (vid < -.2) continue;
const px = W * .5 + Math.sin(l) * W * .62, py = cy + (p.lat + 1.3) / 2.6 * (H - cy) * 1.05;
const a = (.4 + .6 * Math.max(0, vid)) * (.75 + u) * puls, rr = p.r * (1 + Math.max(0, vid) * .8);
const gg = x.createRadialGradient(px, py, 0, px, py, rr * 3);
gg.addColorStop(0, `rgba(255,255,255,${a})`);
gg.addColorStop(.35, `rgba(${boje[p.b]},${a * .7})`);
gg.addColorStop(1, `rgba(${boje[p.b]},0)`);
x.fillStyle = gg;
x.fillRect(px - rr * 3, py - rr * 3, rr * 6, rr * 6);
if (i % 9 === 0 && vid > .5) {
x.strokeStyle = `rgba(${boje[p.b]},${a * .09})`;
x.lineWidth = 1;
x.beginPath();
x.moveTo(cx, cy);
x.lineTo(px, py);
x.stroke();
}
}
x.globalCompositeOperation = "source-over";
x.strokeStyle = "rgba(200,190,220,.35)";
x.lineWidth = 1.5;
x.beginPath();
x.moveTo(cx, 0);
x.lineTo(cx, cy - R);
x.stroke();
x.save();
x.beginPath();
x.arc(cx, cy, R, 0, Math.PI * 2);
x.clip();
x.fillStyle = "#1a1424";
x.fillRect(cx - R, cy - R, R * 2, R * 2);
const red = 15, kol = 28;
for (let a = 0; a < red; a++) for (let b = 0; b < kol; b++) {
const lat = -Math.PI / 2 + (a + .5) / red * Math.PI, lon = b / kol * Math.PI * 2 + rot * 2, z = Math.cos(lat) * Math.cos(lon);
if (z < 0) continue;
const px = cx + Math.cos(lat) * Math.sin(lon) * R, py = cy + Math.sin(lat) * R, sw = R / kol * 6.2 * Math.max(.15, Math.cos(lon - rot * 2 + rot * 2) * Math.cos(lat) + .05), sh = R / red * 1.85 * Math.max(.3, Math.cos(lat));
const sv = (Math.sin(a * 3.1 + b * 1.7 + t * 2.4) * .5 + .5) * z, bel = sv > .8;
x.fillStyle = bel ? `rgba(255,255,255,${.6 + sv * .4})` : `rgba(${(a * 7 + b) % 5 ? "150,140,170" : boje[(a + b) % boje.length]},${.2 + sv * .6})`;
x.fillRect(px - sw / 2, py - sh / 2, sw * .86, sh * .86);
}
g = x.createRadialGradient(cx - R * .35, cy - R * .4, 0, cx, cy, R);
g.addColorStop(0, "rgba(255,255,255,.35)");
g.addColorStop(1, "rgba(0,0,0,.35)");
x.fillStyle = g;
x.fillRect(cx - R, cy - R, R * 2, R * 2);
x.restore();
x.globalCompositeOperation = "lighter";
g = x.createRadialGradient(cx, cy, R * .8, cx, cy, R * 3.2);
g.addColorStop(0, `rgba(200,150,255,${.22 * puls})`);
g.addColorStop(1, "rgba(200,150,255,0)");
x.fillStyle = g;
x.fillRect(cx - R * 3.2, cy - R * 3.2, R * 6.4, R * 6.4);
x.globalCompositeOperation = "source-over";
return true;
}
function laseri(x, s, t, u, mir) {
const W = s.w, H = s.h, mob = W < 700, puls = mir ? .85 : udar(t), duz = Math.hypot(W, H) * 1.2;
x.globalCompositeOperation = "lighter";
const g0 = x.createLinearGradient(0, H, 0, H * .35);
g0.addColorStop(0, `rgba(120,50,220,${.1 + u * .1})`);
g0.addColorStop(1, "rgba(120,50,220,0)");
x.fillStyle = g0;
x.fillRect(0, H * .35, W, H * .65);
const izvori = mob ? [ [ W * .5, H + 4 ] ] : [ [ -4, H + 4 ], [ W * .5, H + 4 ], [ W + 4, H + 4 ] ];
const faza = Math.floor(t / 5) % 2;
izvori.forEach(([ix, iy], k) => {
const zrak = mir ? mob ? 4 : 5 : mob ? 7 : 9, sredina = k === 0 ? -Math.PI / 4 : k === 2 ? -Math.PI * 3 / 4 : -Math.PI / 2, raspon = k === 1 ? 1.1 : .7;
for (let i = 0; i < zrak; i++) {
const f = i / (zrak - 1) - .5, sken = faza ? Math.sin(t * 1.1 + k) * .35 : Math.sin(t * .6 + i * .5) * .2;
const ug = sredina + f * raspon + sken, c = boje[(i + k) % 2 === 0 ? 1 : 0], a = (.42 + u * .5) * puls * (.65 + .35 * Math.sin(t * 2.3 + i * 1.7 + k));
const ex = ix + Math.cos(ug) * duz, ey = iy + Math.sin(ug) * duz;
for (const [lw, jak] of [ [ 9, .08 ], [ 3.5, .25 ], [ 1.2, 1 ] ]) {
const g = x.createLinearGradient(ix, iy, ex, ey);
g.addColorStop(0, `rgba(${c},${a * jak})`);
g.addColorStop(1, `rgba(${c},0)`);
x.strokeStyle = g;
x.lineWidth = lw;
x.beginPath();
x.moveTo(ix, iy);
x.lineTo(ex, ey);
x.stroke();
}
}
});
x.globalCompositeOperation = "source-over";
return true;
}
function mirno(x, s, t, u) {
const W = s.w, H = s.h, tt = t * .45, uu = u * .35;
x.save();
x.globalAlpha = .5;
laseri(x, s, tt, uu, true);
x.restore();
x.save();
x.globalAlpha = .62;
kugla(x, s, tt, uu, true);
x.restore();
const g = x.createLinearGradient(0, H * .18, 0, H);
g.addColorStop(0, "rgba(10,4,20,0)");
g.addColorStop(.45, "rgba(10,4,20,.32)");
g.addColorStop(1, "rgba(10,4,20,.42)");
x.fillStyle = g;
x.fillRect(0, 0, W, H);
return true;
}
window.ZurkeSvetla = mirno;
const meri2 = () => requestAnimationFrame(() => window.Okret?.izmeri?.());
const lista = document.getElementById("z-lista");
if (lista && lista.children.length > 5) {
[ ...lista.children ].forEach((li, i) => li.classList.toggle("z-stara", i >= 5));
lista.classList.add("z-skupljeno");
const n = lista.children.length;
const dug = Object.assign(document.createElement("button"), {
type: "button",
className: "z-sve"
});
dug.setAttribute("aria-controls", "z-lista");
const crtaj = () => {
const otv = !lista.classList.contains("z-skupljeno");
dug.setAttribute("aria-expanded", otv);
dug.innerHTML = otv ? "Prikaži manje <i>↑</i>" : `Prikaži sve žurke <span>(${n})</span> <i>↓</i>`;
};
dug.addEventListener("click", () => {
lista.classList.toggle("z-skupljeno");
crtaj();
meri2();
});
crtaj();
lista.after(dug);
meri2();
}
const fig = document.querySelector("#zurke .z-traka figure");
if (fig) {
const SL = [ "img/zurke/tajna-lokacija.jpg", ...[ 1, 2, 3, 4, 5, 6, 7, 8 ].map(i => `img/vila/v${i}.jpg`) ];
const prva = fig.querySelector("img");
fig.classList.add("z-niz");
if (prva) prva.classList.add("on");
const slike = [ prva, ...SL.slice(1).map(src => {
const im = document.createElement("img");
im.alt = "";
im.loading = "lazy";
im.decoding = "async";
im.dataset.src = src;
fig.append(im);
return im;
}) ].filter(Boolean);
let k = 0, tajmer = 0, vidljiv = false;
const MIRNO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const spremi = im => {
if (im && !im.src && im.dataset.src) im.src = im.dataset.src;
};
const korak = () => {
const sl = slike[(k + 1) % slike.length];
spremi(sl);
spremi(slike[(k + 2) % slike.length]);
const idi = () => {
slike[k].classList.remove("on");
k = (k + 1) % slike.length;
slike[k].classList.add("on");
};
if (sl.complete && sl.naturalWidth) idi(); else sl.addEventListener("load", idi, {
once: true
});
};
const kreni = () => {
if (!tajmer && vidljiv && !MIRNO && !document.hidden) {
spremi(slike[1]);
tajmer = setInterval(korak, 2500);
}
};
const stani = () => {
clearInterval(tajmer);
tajmer = 0;
};
new IntersectionObserver(([e]) => {
vidljiv = e.isIntersecting;
vidljiv ? kreni() : stani();
}).observe(fig);
document.addEventListener("visibilitychange", () => document.hidden ? stani() : kreni());
}
})();

(() => {
const popuni = () => document.querySelectorAll("#zurke .z-vrti").forEach(v => {
const [a, b] = v.children;
if (!a || !b) return;
if (!a.dataset.izv) a.dataset.izv = a.innerHTML;
a.innerHTML = b.innerHTML = a.dataset.izv;
for (let k = 0; k < 6 && a.getBoundingClientRect().width < innerWidth + 40; k++) {
a.innerHTML += a.dataset.izv;
b.innerHTML = a.innerHTML;
}
v.style.animationDuration = Math.round(a.getBoundingClientRect().width / 42) + "s";
});
const kreni = () => {
popuni();
let t;
addEventListener("resize", () => {
clearTimeout(t);
t = setTimeout(popuni, 200);
});
};
document.fonts?.ready ? document.fonts.ready.then(kreni) : addEventListener("load", kreni);
})();
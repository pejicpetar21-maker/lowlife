(() => {
const bina = document.getElementById("bina"), tocak = document.getElementById("tocak"), staza = document.getElementById("staza");
const karte = [ ...document.querySelectorAll(".karta") ], unutra = karte.map(k => k.querySelector(".unutra"));
karte.forEach(k => {
const o = document.createElement("i");
o.className = "odsjaj";
o.ariaHidden = "true";
k.append(o);
});
const mirno = matchMedia("(prefers-reduced-motion: reduce)");
const uzmi = (a, b, x) => Math.min(b, Math.max(a, x)), meko = x => x * x * (3 - 2 * x), luk = x => Math.sin(x * Math.PI);
let H = 0, W = 0, zona = 0, pocetak = [], visak = [];
let sad = 0;
let ys = 0;
let vod = null;
let opruga = null;
let par = null;
let zadnji = 0, smer = 1, mojY = -1, dodir = false, naDodir = false, pre = 0;
let gest = null;
function izmeri() {
H = bina.clientHeight;
W = bina.clientWidth;
zona = H * .78;
let y = 0;
karte.forEach((k, i) => {
visak[i] = Math.max(0, unutra[i].offsetHeight - H);
pocetak[i] = y;
y += visak[i] + zona;
});
staza.style.height = y - zona + H + "px";
}
const kraj = i => pocetak[i] + visak[i];
function gde(y) {
let i = karte.length - 1;
while (i > 0 && y < pocetak[i] - .5) i--;
const u = y - pocetak[i];
return {
i: i,
sadrzaj: uzmi(0, visak[i], u),
p: i < karte.length - 1 ? uzmi(0, 1, (u - visak[i]) / zona) : 0
};
}
const skrol = y => {
mojY = y;
scrollTo({
top: y,
behavior: "instant"
});
};
const P3 = "perspective(1700px) ";
const EFEKTI = {
okret(a, b, e) {
const tel = W < 700, u = tel ? 76 : 90, r = W / 2 * (tel ? 1.3 : 1.05), z = luk(e), s = 1 - z * .17;
a.transform = `${P3}translateZ(${-r}px) scale(${s}) rotateY(${-e * u}deg) translateZ(${r}px)`;
b.transform = `${P3}translateZ(${-r}px) scale(${s}) rotateY(${(1 - e) * u}deg) translateZ(${r}px)`;
a.opacity = uzmi(0, 1, 2.3 - e * 2.2);
b.opacity = uzmi(0, 1, e * 2.2 + .1);
staklo(a, b, Math.min(1, z * 1.5), e);
},
strana(a, b, e) {
a.transform = `${P3}translateX(${-W / 2}px) rotateY(${-e * 104}deg) translateX(${W / 2}px)`;
a.zIndex = 3;
a.opacity = uzmi(0, 1, (1 - e) * 5);
b.transform = `scale(${.9 + .1 * e})`;
b.opacity = .35 + .65 * e;
staklo(a, b, Math.min(1, luk(e) * 1.4), e);
},
krug(a, b, e) {
const R = Math.hypot(W, H) * .52;
b.zIndex = 3;
b.clipPath = `circle(${e * R}px at 50% 50%)`;
b.transform = `scale(${1.22 - .22 * e})`;
a.transform = `scale(${1 + .3 * e})`;
},
roletne(a, b, e) {
const n = W < 700 ? 6 : 12, w = W / n, t = [];
b.zIndex = 3;
for (let i = 0; i < n; i++) {
const k = meko(uzmi(0, 1, e * 1.7 - i / n * .7)), x = i * w;
t.push(`${x}px 0px,${x}px ${H}px,${x + w * k + (k > .995 ? 1 : 0)}px ${H}px,${x + w * k + (k > .995 ? 1 : 0)}px 0px`);
}
b.clipPath = `polygon(${t.join()})`;
b.transform = `translateX(${(1 - e) * 36}px)`;
a.transform = `translateX(${-e * 60}px)`;
},
tv(a, b, e) {
const g = e < .5 ? meko(e * 2) : 1, p = e > .5 ? meko(e * 2 - 1) : 0;
a.transform = `scale(${1 - .04 * g},${Math.max(.004, 1 - g)})`;
b.transform = `scale(${.96 + .04 * p},${Math.max(.004, p)})`;
a.opacity = e < .5 ? 1 : 0;
b.opacity = e < .5 ? 0 : 1;
bina.style.setProperty("--crta", Math.pow(luk(e), 8).toFixed(3));
},
lift(a, b, e) {
const s = 1 - luk(e) * .07;
a.transform = `translateY(${-e * H * 1.03}px) scale(${s})`;
b.transform = `translateY(${(1 - e) * H * 1.03}px) scale(${s})`;
staklo(a, b, Math.min(1, luk(e) * 1.6), e);
},
vrata(a, b, e) {
b.zIndex = 3;
b.clipPath = `inset(0 ${(1 - e) * 50}%)`;
b.transform = `scale(${1.14 - .14 * e})`;
a.opacity = 1 - .75 * e;
a.transform = `scale(${1 + .08 * e})`;
},
kosa(a, b, e) {
const n = W * .3, x = (1 - e) * (W + n * 2) - n;
b.zIndex = 3;
b.clipPath = `polygon(${x + n}px 0,${W + 2 * n}px 0,${W + 2 * n}px 100%,${x - n}px 100%)`;
b.transform = `translateX(${(1 - e) * W * .12}px)`;
a.transform = `translateX(${-e * W * .2}px)`;
},
pad(a, b, e) {
a.zIndex = 3;
a.transform = `${P3}translateY(${H / 2}px) rotateX(${e * 88}deg) translateY(${-H / 2}px)`;
a.opacity = uzmi(0, 1, (1 - e) * 3);
b.transform = `scale(${.88 + .12 * e})`;
b.opacity = .25 + .75 * e;
staklo(a, b, Math.min(1, luk(e) * 1.4), e);
}
};
const ODS = new Map(karte.map(k => [ k.style, k.querySelector(".odsjaj") ]));
const pv = (st, k, v) => {
st.setProperty(k, v);
const o = ODS.get(st);
if (o) o.style.setProperty(k, v);
};
function staklo(a, b, j, e) {
pv(a, "--staklo", j.toFixed(3));
pv(b, "--staklo", j.toFixed(3));
pv(a, "--q", e.toFixed(3));
pv(b, "--q", (e - 1).toFixed(3));
bina.style.setProperty("--sjaj", (j * .9).toFixed(2));
}
function cisto(i) {
const s = karte[i].style;
s.transform = s.clipPath = s.opacity = s.zIndex = "";
pv(s, "--staklo", 0);
karte[i].classList.remove("u-prelazu");
}
const pomeri = (i, y) => {
unutra[i].style.transform = y ? `translate3d(0,${-y.toFixed(2)}px,0)` : "";
};
function crtajPar(a, b, p) {
if (!par || par.a !== a || par.b !== b) {
if (par) ocisti(a, b);
par = {
a: a,
b: b
};
[ a, b ].forEach(i => {
cisto(i);
karte[i].style.visibility = "visible";
karte[i].classList.add("u-prelazu");
});
document.dispatchEvent(new CustomEvent("karta:polazi", {
detail: {
a: karte[a],
b: karte[b]
}
}));
}
const e = meko(p), A = karte[a].style, B = karte[b].style;
if (mirno.matches) {
B.zIndex = 3;
B.opacity = e;
} else EFEKTI[karte[b].dataset.prelaz || "okret"](A, B, e);
glavna(p > .5 ? b : a);
}
function ocisti(...osim) {
for (const i of [ par.a, par.b ]) {
cisto(i);
if (!osim.includes(i)) karte[i].style.visibility = "";
}
bina.style.setProperty("--sjaj", 0);
bina.style.setProperty("--crta", 0);
}
function glavna(i) {
if (i === sad) return;
const od = sad;
sad = i;
karte.forEach((k, j) => k.classList.toggle("aktivna", j === i));
document.dispatchEvent(new CustomEvent("karta:krece", {
detail: {
od: karte[od],
ka: karte[i],
napred: i > od
}
}));
}
let stiglaZadnja = -1;
function stigla(i) {
if (par) {
ocisti();
par = null;
}
glavna(i);
const nova = i !== stiglaZadnja;
stiglaZadnja = i;
if (nova) {
const k = karte[i];
k.classList.remove("udar");
void k.offsetWidth;
k.classList.add("udar");
}
document.dispatchEvent(new CustomEvent("karta:stigla", {
detail: {
karta: karte[i],
nova: nova
}
}));
}
function kadar(sada) {
const dt = Math.min(.05, (sada - pre) / 1e3 || .016);
pre = sada;
if (vod) {
const v = vod;
if (v.kriva !== undefined) {
v.kriva = Math.min(1, v.kriva + dt / v.traje);
const t = v.kriva;
v.p = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
} else if (!v.drzi) {
const w = 8.5;
v.v += (w * w * (v.cilj - v.p) - 2 * w * v.v) * dt;
v.p += v.v * dt;
if (Math.abs(v.cilj - v.p) < .002 && Math.abs(v.v) < .02) v.p = v.cilj;
} else v.p += (v.prst - v.p) * (1 - Math.exp(-dt / .035));
v.p = uzmi(0, 1, v.p);
if (!v.drzi && (v.kriva === 1 || v.p === v.cilj)) {
const i = v.cilj ? v.ka : v.od;
vod = null;
if (v.cilj) {
ys = pocetak[i] + (v.y || 0);
skrol(ys);
pomeri(i, v.y || 0);
}
return stigla(i);
}
const nap = v.ka > v.od;
pomeri(v.ka, v.y || 0);
return crtajPar(nap ? v.od : v.ka, nap ? v.ka : v.od, nap ? v.p : 1 - v.p);
}
const y = scrollY, miruje = !dodir && sada - zadnji > 110, s = gde(y);
if (!dodir && sada - zadnji > 280) gest = null;
if (opruga) {
const w = 7.5;
opruga.v += (w * w * (opruga.cilj - opruga.y) - 2 * w * opruga.v) * dt;
opruga.y += opruga.v * dt;
if (Math.abs(opruga.cilj - opruga.y) < .6 && Math.abs(opruga.v) < 12) {
opruga.y = opruga.cilj;
skrol(opruga.y);
opruga = null;
} else skrol(opruga.y);
} else if (miruje && s.p > 0 && s.p < 1) opruga = {
y: y,
v: 0,
cilj: (smer > 0 ? s.p > .1 : s.p > .9) ? pocetak[s.i + 1] : kraj(s.i)
};
ys += (scrollY - ys) * (1 - Math.exp(-dt / (mirno.matches ? .001 : naDodir ? .045 : .085)));
if (Math.abs(scrollY - ys) < .3) ys = scrollY;
const g = gde(ys);
pomeri(g.i, g.sadrzaj);
if (g.p > 5e-4 && g.p < .9995) {
pomeri(g.i + 1, 0);
crtajPar(g.i, g.i + 1, g.p);
} else {
const i = g.p >= .9995 ? g.i + 1 : g.i;
if (par || i !== stiglaZadnja) stigla(i);
}
}
function kreni(ka, traje, naDno) {
if (vod || ka === sad || !karte[ka]) return;
opruga = null;
if (par) stigla(sad);
vod = {
od: sad,
ka: ka,
p: 0,
v: 0,
cilj: 1,
kriva: 0,
traje: traje || (mirno.matches ? .3 : .55),
y: naDno ? visak[ka] : 0
};
}
function idi(id) {
const i = karte.findIndex(k => k.id === id);
if (i < 0) return;
if (i === sad && !par) return scrollTo({
top: pocetak[i],
behavior: mirno.matches ? "instant" : "smooth"
});
kreni(i);
}
function odmah(id) {
const i = Math.max(0, karte.findIndex(k => k.id === id));
izmeri();
vod = opruga = null;
karte.forEach((k, j) => {
k.classList.toggle("aktivna", j === i);
});
sad = i;
ys = pocetak[i];
skrol(ys);
document.dispatchEvent(new CustomEvent("karta:krece", {
detail: {
od: null,
ka: karte[i]
}
}));
stigla(i);
}
addEventListener("scroll", () => {
const y = scrollY;
if (Math.abs(y - mojY) < 1.5) return;
opruga = null;
const st = gde(ys);
smer = y > ys ? 1 : -1;
zadnji = performance.now();
if (vod) return;
{
const lo = pocetak[sad], hi = kraj(sad);
if (y > hi + 1) {
skrol(hi);
ivica();
} else if (y < lo - 1) {
skrol(lo);
ivica();
}
return;
}
gest ??= {
od: st.p > .5 ? st.i + 1 : st.i,
i: st.i,
unutra: st.p === 0 && visak[st.i] > 0 ? st.sadrzaj : -1
};
let gore = gest.od < karte.length - 1 ? pocetak[gest.od + 1] : kraj(gest.od), dole = gest.od > 0 ? kraj(gest.od - 1) : 0;
if (gest.unutra >= 0) {
if (gest.unutra < visak[gest.i] - 2) gore = Math.min(gore, kraj(gest.i));
if (gest.unutra > 2) dole = Math.max(dole, pocetak[gest.i]);
}
if (y > gore + 1) skrol(gore); else if (y < dole - 1) skrol(dole);
}, {
passive: true
});
const prozor = () => document.querySelector("dialog[open]");
const klizi = el => {
for (;el && el !== bina; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
return false;
};
const tg = {
t: 0,
d: 0,
blok: "",
gura: 0
};
function ivica() {
if (tg.blok !== "prelaz") {
tg.blok = "ivica";
tg.gura = 0;
}
}
addEventListener("wheel", e => {
naDodir = false;
zadnji = performance.now();
if (e.ctrlKey || prozor()) return;
const bocno = Math.abs(e.deltaX) > Math.abs(e.deltaY);
if (bocno && klizi(e.target)) return;
const n = performance.now(), dy = bocno ? e.deltaX : e.deltaY, ad = Math.abs(dy) * (e.deltaMode === 1 ? 33 : 1);
if (!ad) return;
const nov = n - tg.t > 170 || ad > 30 && ad > tg.d * 1.8;
tg.t = n;
tg.d = ad;
if (nov) tg.blok = "";
if (vod) {
tg.blok = "prelaz";
tg.vod = n;
return e.preventDefault();
}
if (n - (tg.vod || 0) < 280) {
tg.vod = n;
return e.preventDefault();
}
if (tg.blok === "prelaz") return e.preventDefault();
const dole = dy > 0, y = scrollY, naIvici = dole ? y >= kraj(sad) - 2 : y <= pocetak[sad] + 2, ka = sad + (dole ? 1 : -1);
if (naIvici) {
e.preventDefault();
if (!karte[ka]) return;
if (tg.blok === "ivica") {
tg.gura += ad;
if (tg.gura < 220) return;
}
tg.blok = "prelaz";
kreni(ka, mirno.matches ? .3 : .44, !dole);
return;
}
if (bocno) {
e.preventDefault();
scrollBy(0, dy);
}
}, {
passive: false
});
let prst = null;
bina.addEventListener("touchstart", e => {
dodir = naDodir = true;
opruga = null;
const t = e.touches[0];
prst = e.touches.length === 1 && !vod && !prozor() ? {
x: t.clientX,
y: t.clientY,
osa: "",
bok: klizi(e.target),
dno: scrollY >= kraj(sad) - 3,
vrh: scrollY <= pocetak[sad] + 3
} : null;
}, {
passive: true
});
bina.addEventListener("touchmove", e => {
zadnji = performance.now();
if (!prst) return;
const t = e.touches[0], dx = t.clientX - prst.x, dy = t.clientY - prst.y;
if (!prst.osa && Math.hypot(dx, dy) > 8) {
if (Math.abs(dx) > Math.abs(dy) * 1.25 && !prst.bok) {
const ka = sad + (dx < 0 ? 1 : -1);
if (karte[ka]) {
vod = {
od: sad,
ka: ka,
p: 0,
prst: 0,
v: 0,
cilj: 1,
drzi: true,
y: 0
};
prst.s = dx < 0 ? -1 : 1;
prst.osa = "x";
prst.d = W * .85;
} else prst.osa = "n";
} else if (dy < 0 && prst.dno && karte[sad + 1]) {
vod = {
od: sad,
ka: sad + 1,
p: 0,
prst: 0,
v: 0,
cilj: 1,
drzi: true,
y: 0
};
prst.s = -1;
prst.osa = "y";
prst.d = H * .6;
} else if (dy > 0 && prst.vrh && karte[sad - 1]) {
vod = {
od: sad,
ka: sad - 1,
p: 0,
prst: 0,
v: 0,
cilj: 1,
drzi: true,
y: visak[sad - 1]
};
prst.s = 1;
prst.osa = "y";
prst.d = H * .6;
} else prst.osa = "n";
}
if (!prst.osa && (dy < 0 ? prst.dno : prst.vrh) && Math.abs(dy) >= Math.abs(dx) && e.cancelable) e.preventDefault();
if ((prst.osa === "x" || prst.osa === "y") && vod) {
if (e.cancelable) e.preventDefault();
const p = uzmi(0, 1, (prst.osa === "x" ? dx : dy) * prst.s / prst.d), n = performance.now();
vod.v = prst.n ? .6 * vod.v + .4 * (p - vod.prst) / Math.max(.004, (n - prst.n) / 1e3) : 0;
prst.n = n;
vod.prst = p;
}
}, {
passive: false
});
const pusti = e => {
dodir = e.touches.length > 0;
zadnji = performance.now();
if ((prst?.osa === "x" || prst?.osa === "y") && vod?.drzi) {
vod.drzi = false;
vod.cilj = e.type === "touchend" && (vod.prst > .22 || vod.v > .8) && vod.v > -.6 ? 1 : 0;
vod.v = uzmi(-4, 4, vod.v);
}
prst = null;
};
bina.addEventListener("touchend", pusti);
bina.addEventListener("touchcancel", pusti);
addEventListener("keydown", e => {
if (prozor() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
const dole = {
ArrowDown: 1,
PageDown: 1,
" ": 1,
ArrowUp: -1,
PageUp: -1
}[e.key];
if (dole && !vod && !e.altKey && (dole > 0 ? scrollY >= kraj(sad) - 2 : scrollY <= pocetak[sad] + 2) && karte[sad + dole]) {
e.preventDefault();
return kreni(sad + dole, .44, dole < 0);
}
const k = {
ArrowRight: sad + 1,
ArrowLeft: sad - 1,
Home: 0,
End: karte.length - 1
}[e.key];
if (k === undefined || e.altKey || /Arrow/.test(e.key) && klizi(e.target)) return;
e.preventDefault();
kreni(k);
});
document.addEventListener("focusin", e => {
if (vod || par || !karte[sad].contains(e.target) || !e.target.matches(":focus-visible")) return;
bina.scrollTop = karte[sad].scrollTop = 0;
const r = e.target.getBoundingClientRect();
if (r.bottom > H - 110 || r.top < 70) scrollTo({
top: uzmi(pocetak[sad], kraj(sad), scrollY + r.top - H / 2),
behavior: "instant"
});
});
function preracunaj() {
if (vod) return;
const u = ys - (pocetak[sad] || 0);
izmeri();
if (par) return;
ys = pocetak[sad] + uzmi(0, visak[sad], u);
skrol(ys);
}
const ro = new ResizeObserver(preracunaj);
ro.observe(bina);
unutra.forEach(u => ro.observe(u));
history.scrollRestoration = "manual";
izmeri();
window.Okret = {
idi: idi,
odmah: odmah,
kadar: kadar,
karte: karte,
get sad() {
return karte[sad];
},
get ide() {
return par;
},
_: () => ({
sad: sad,
ys: ys,
zona: zona,
H: H,
pocetak: pocetak,
visak: visak,
par: par,
vod: vod,
gest: gest
})
};
})();
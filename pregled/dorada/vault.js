(() => {
const sad = document.querySelector("#podrum .podrum-sadrzaj");
if (!sad || !window.LOWLIFE) return;
const L = window.LOWLIFE, K = L.klipovi || [], P = L.patreon || {
cena: "****"
}, h = document.documentElement;
const dug = document.getElementById("patreon-dugme");
const kat = '<svg aria-hidden="true"><use href="#i-katanac"/></svg>';
const zacrni = t => t.replace(/(\S+)([.?!])$/, '<span class="vk-crno">$1</span>$2');
const klip = (k, i, skriven) => `<figure class="vk" data-i="${i}"${skriven ? ' aria-hidden="true"' : ' tabindex="0" role="button"'} aria-label="${k.naslov}: zaključan klip"><video src="video/tajna-${k.id}-loop.mp4" poster="img/tajna-${k.id}-loop.jpg" muted loop playsinline preload="none" tabindex="-1"></video><span class="vk-kat">${kat}</span><span class="vk-traj">${k.trajanje}*</span><figcaption><b>${k.naslov}</b><span>${zacrni(k.mamac)}</span></figcaption></figure>`;
const foto = (i, skriven) => `<figure class="vf"${skriven ? ' aria-hidden="true"' : ""}><img src="img/vila/v${i}.jpg" alt="${skriven ? "" : "Giveaway žurka u vili"}" loading="lazy" draggable="false"></figure>`;
const FOTKE = [ 1, 2, 3, 4, 5, 6, 7, 8 ];
const tok = (sadrzaj, smer = "") => `<div class="vt ${smer}"><div class="vt-tok">${sadrzaj(false)}${sadrzaj(true)}</div></div>`;
const klipovi = skr => K.map((k, i) => klip(k, i, skr)).join("");
const glava = (kl = "") => `<header class="vlt-glava ${kl}"><p class="vlt-k"><i></i>REC · zaključano · 18+</p><h2 class="vlt-naslov"><span>The Vault</span>Zaključana arhiva</h2><p class="vlt-uvod">Snimci koji ne mogu na YouTube. Vidiš da postoje, ali ne i šta je na njima.</p></header>`;
const kasa = (kl = "") => `<div class="vlt-kasa ${kl}"><div class="vlt-dug"></div><p class="vlt-cena">${P.cena} din mesečno na Patreonu · otkažeš kad hoćeš</p><p class="vlt-18"><b>18+</b>Samo za punoletne. Pre ulaska te pitamo za godine. Svi u kadru su dali pristanak.</p></div>`;
const platno = `<div class="vlt-platno" style="--sl:url('${new URL("img/vila/platno.jpg", document.baseURI).href}')"><span class="vlt-zn">Giveaway žurka u vili</span><div class="vlt-play"><span class="yt"></span><b>Video iz vile</b><span>Uskoro na YouTube kanalu*</span></div></div>`;
const giveGlava = `<div class="vlt-g-glava"><p class="vlt-k vlt-k2">Sa giveaway žurke</p><h3>Karta se nije kupovala</h3><p>Poslednji giveaway bio je u vili. Ulaz samo za dobitnike, a ovo je deo onoga što je ostalo iza kamere.</p></div>`;
const mamci = `<ul class="vlt-mamci">${(L.podrumMamci || []).map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ul>`;
const VARIJANTE = {
a: () => `${glava()}${tok(klipovi)}${kasa()}<section class="vlt-give vg-a">${giveGlava}<div class="vg-red">${platno}<div class="vlt-fotke">${FOTKE.map(i => foto(i)).join("")}</div></div></section>`,
b: () => `<div class="vlt-vrh">${glava("levo")}${kasa("desno")}</div>${mamci}${tok(klipovi)}<p class="vlt-traka-n"><span>Sa giveaway žurke u vili</span></p><div class="vlt-b-vila">${platno}${giveGlava}</div>${tok(skr => FOTKE.map(i => foto(i, skr)).join(""), "nazad vt-foto")}`,
c: () => `${glava()}<div class="vlt-tocak"><div class="vlt-prsten" style="--n:${K.length}">${K.map((k, i) => klip(k, i).replace('class="vk"', `class="vk" style="--i:${i}"`)).join("")}</div></div>${kasa()}<section class="vlt-give vg-c">${giveGlava}<div class="vlt-kolaz">${platno}${FOTKE.map(i => foto(i)).join("")}</div></section>`
};
const div = document.createElement("div");
div.className = "vlt";
sad.append(div);
sad.classList.add("vlt-on");
const g = typeof gledaj !== "undefined" ? gledaj : null, vd = typeof vidim !== "undefined" ? vidim : null;
function napravi() {
const v = h.dataset.pVault || "a";
div.querySelectorAll("video").forEach(x => {
g?.unobserve(x);
vd?.delete(x);
});
div.dataset.v = v;
div.innerHTML = VARIJANTE[v] ? VARIJANTE[v]() : VARIJANTE.a();
const mesto = div.querySelector(".vlt-dug");
if (dug && mesto) {
dug.textContent = "Otključaj The Vault";
mesto.append(dug);
}
div.querySelectorAll("video").forEach(x => g?.observe(x));
if (typeof pustiVideo === "function" && typeof Okret !== "undefined") pustiVideo(Okret.sad);
trake();
}
let TR = [], rafT = 0, rafId = 0;
const MIRNO = matchMedia("(prefers-reduced-motion: reduce)");
function trake() {
TR = [ ...div.querySelectorAll(".vt") ].map(vt => {
const tok = vt.querySelector(".vt-tok"), nazad = vt.classList.contains("nazad");
const t = {
vt: vt,
tok: tok,
x: 0,
v: 0,
half: 0,
smer: nazad ? 1 : -1,
sek: nazad ? 60 : 70,
drag: null,
klik: 0
};
const meri = () => {
t.half = tok.scrollWidth / 2;
if (nazad && !t.x) t.x = -t.half;
};
meri();
t.meri = meri;
const kraj = e => {
const d = t.drag;
if (!d || e.pointerId !== d.id) return;
t.drag = null;
vt.classList.remove("vuce");
if (d.pomeren) {
t.v = Math.max(-2600, Math.min(2600, d.vel - baza(t)));
t.klik = performance.now();
}
};
vt.addEventListener("pointerdown", e => {
if (e.button !== 0 || document.body.classList.contains("ks-mod")) return;
t.drag = {
id: e.pointerId,
x0: e.clientX,
y0: e.clientY,
sx: t.x,
lx: e.clientX,
lt: e.timeStamp,
vel: 0,
pomeren: false,
tip: e.pointerType
};
t.v = 0;
});
vt.addEventListener("pointermove", e => {
const d = t.drag;
if (!d || e.pointerId !== d.id) return;
const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
if (!d.pomeren) {
if (d.tip !== "mouse" && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
t.drag = null;
return;
}
if (Math.abs(dx) < 6) return;
d.pomeren = true;
vt.classList.add("vuce");
try {
vt.setPointerCapture(e.pointerId);
} catch {}
}
t.x = d.sx + dx;
vrti(t);
const dt = Math.max(1, e.timeStamp - d.lt);
d.vel = .7 * d.vel + .3 * ((e.clientX - d.lx) / dt * 1e3);
d.lx = e.clientX;
d.lt = e.timeStamp;
});
vt.addEventListener("pointerup", kraj);
vt.addEventListener("pointercancel", kraj);
vt.addEventListener("lostpointercapture", e => {
if (e.target === vt) kraj(e);
});
vt.addEventListener("click", e => {
if (performance.now() - t.klik < 250) {
e.preventDefault();
e.stopPropagation();
}
}, true);
vt.addEventListener("touchmove", e => {
if (t.drag?.pomeren) {
e.stopPropagation();
if (e.cancelable) e.preventDefault();
}
}, {
passive: false
});
vt.addEventListener("touchstart", e => e.stopPropagation(), {
passive: true
});
vt.addEventListener("wheel", e => {
if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
e.preventDefault();
e.stopPropagation();
t.x -= e.deltaX;
t.v = 0;
vrti(t);
}
}, {
passive: false
});
vt.addEventListener("dragstart", e => e.preventDefault());
return t;
});
if (!rafId) {
rafT = 0;
rafId = requestAnimationFrame(tik);
}
}
const baza = t => MIRNO.matches || !t.half ? 0 : t.smer * t.half / t.sek;
const vrti = t => {
if (t.half > 0) {
while (t.x <= -t.half) t.x += t.half;
while (t.x > 0) t.x -= t.half;
}
t.tok.style.transform = `translate3d(${t.x.toFixed(2)}px,0,0)`;
};
function tik(now) {
rafId = requestAnimationFrame(tik);
const dt = rafT ? Math.min(.05, (now - rafT) / 1e3) : 0;
rafT = now;
if (document.hidden || !div.closest(".karta")?.classList.contains("aktivna")) return;
for (const t of TR) {
if (!t.half) t.meri();
if (t.drag?.pomeren) continue;
t.x += (baza(t) + t.v) * dt;
t.v *= Math.exp(-dt * 2.2);
if (Math.abs(t.v) < 2) t.v = 0;
vrti(t);
}
}
addEventListener("resize", () => TR.forEach(t => {
t.half = 0;
}));
napravi();
addEventListener("primer:promena", e => {
if (e.detail.tema === "vault") napravi();
});
const otvoriKlip = f => {
const b = document.querySelectorAll("#trezor button")[+f.dataset.i];
b?.click();
};
div.addEventListener("click", e => {
const f = e.target.closest(".vk");
if (f) otvoriKlip(f);
});
div.addEventListener("keydown", e => {
const f = e.target.closest(".vk");
if (f && (e.key === "Enter" || e.key === " ")) {
e.preventDefault();
otvoriKlip(f);
}
});
})();
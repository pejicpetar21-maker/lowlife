const NISTA = new Proxy(function() {}, {
get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function*() {} : k === "then" ? undefined : k === "length" ? 0 : NISTA,
set: () => true,
apply: () => NISTA
});

const D = window.LOWLIFE, $ = (s, u = document) => u.querySelector(s) || (window.JAVNO ? NISTA : null), $$ = (s, u = document) => [ ...u.querySelectorAll(s) ];

const mirno = matchMedia("(prefers-reduced-motion: reduce)");

const din = n => typeof n === "number" ? Math.round(n).toLocaleString("de-DE") + " din" + (D.ceneProba ? "*" : "") : `${n} din`;

const cuvaj = {
uzmi(k, d) {
try {
return JSON.parse(localStorage.getItem("ll-" + k)) ?? d;
} catch {
return d;
}
},
stavi(k, v) {
try {
localStorage.setItem("ll-" + k, JSON.stringify(v));
} catch {}
}
};

const cist = s => String(s).replace(/[&<>"]/g, c => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;"
}[c]));

(function petlja(t) {
Okret.kadar(t);
Pozadine.kadar(t);
window.Televizori?.(t);
requestAnimationFrame(petlja);
})(performance.now());

let javiT;

function javi(t) {
const j = $("#javi");
j.textContent = t;
j.classList.add("vidi");
clearTimeout(javiT);
javiT = setTimeout(() => j.classList.remove("vidi"), 2800);
}

let profil = cuvaj.uzmi("profil", null);

let xp = cuvaj.uzmi("xp", 0), xpBroj = cuvaj.uzmi("xp-broj", {}), xpDeo = cuvaj.uzmi("xp-deo", {
dogadjaj: 0,
online: 0
});

const hiljade = n => n.toLocaleString("de-DE");

const nivo = (v = xp) => D.nivoi.findLastIndex(n => v >= n.od);

const popust = () => D.nivoi[nivo()].popust;

function dajXp(n, zasto, vrsta = "dogadjaj") {
if (n > 0 && vrsta === "online") {
const ost = Math.floor(xpDeo.dogadjaj * D.onlineUdeo) - xpDeo.online;
if (ost <= 0) {
javi(xpDeo.dogadjaj ? "Online XP je pun. Dođi na žurku pa se otvara još." : "Online XP se otključava tek kad dođeš na prvu žurku.");
return 0;
}
n = Math.min(n, ost);
}
if (n > 0) {
xpDeo[vrsta] += n;
cuvaj.stavi("xp-deo", xpDeo);
}
const pre = nivo();
xp = Math.max(0, xp + n);
cuvaj.stavi("xp", xp);
crtajXp();
if (nivo() > pre) {
javi(`Novi nivo: ${D.nivoi[nivo()].ime}. Stigao ti je mejl.`);
pokaziMejl(nivo());
$("#xp").classList.remove("udar");
void $("#xp").offsetWidth;
$("#xp").classList.add("udar");
} else if (n > 0) javi(`+${n} XP${zasto ? ", " + zasto : ""}`);
return n;
}

$("#stepenice").innerHTML = D.nivoi.map((n, i) => `<li style="--i:${i}" title="${n.dobit}"><b>${n.ime}</b><span>${n.popust}%*</span><small>${n.dobit}</small><em>${hiljade(n.od)}</em></li>`).join("");

const crtajZaradu = () => {
$("#zarada").innerHTML = D.zarada.map((z, i) => {
const b = xpBroj[i] || 0;
return `<li><button type="button" data-i="${i}"${b >= z.limit ? ' class="pun"' : ""}><span>${z.ime}</span><i>${b}/${z.limit} ${z.po}</i><b>+${z.xp}</b></button></li>`;
}).join("");
};

crtajZaradu();

$("#zarada").addEventListener("click", e => {
const b = e.target.closest("button");
if (!b) return;
if (!profil && !cuvaj.uzmi("gost", false)) return trebaProfil(() => b.click());
const i = +b.dataset.i, z = D.zarada[i];
if ((xpBroj[i] || 0) >= z.limit) return javi(`Granica: ${z.limit}× ${z.po}. Više od toga ne ide.`);
if (dajXp(z.xp, z.ime.toLowerCase(), z.vrsta) > 0) {
xpBroj[i] = (xpBroj[i] || 0) + 1;
cuvaj.stavi("xp-broj", xpBroj);
crtajZaradu();
}
});

$("#xp-nula").addEventListener("click", () => {
xp = 0;
xpBroj = {};
xpDeo = {
dogadjaj: 0,
online: 0
};
cuvaj.stavi("xp-broj", xpBroj);
cuvaj.stavi("xp-deo", xpDeo);
dajXp(0);
crtajZaradu();
javi("XP je vraćen na nulu.");
});

function pokaziMejl(i) {
const n = D.nivoi[Math.max(1, i)];
$("#mejl-naslov").textContent = `Novi nivo: ${n.ime}`;
$("#mejl-tekst").textContent = D.mejlovi[n.ime] || "";
}

function crtajTablu() {
const T = D.tabla, ja = xp;
const lista = [ ...T.lista.map(([k, v]) => ({
k: k,
v: v
})), ...ja ? [ {
k: profil?.ime || "Ti",
v: ja,
ja: 1
} ] : [] ].sort((a, b) => b.v - a.v).slice(0, 10);
$("#tabla").innerHTML = lista.map((r, i) => `<li${r.ja ? ' class="ja"' : ""}><b>${i + 1}</b><span>${cist(r.k)}</span><em>${hiljade(r.v)} XP</em></li>`).join("");
$("#prvi").innerHTML = T.prviNaVrhu ? `<strong>${cist(T.prviNaVrhu.ko)}</strong><span>${cist(T.prviNaVrhu.kad)}</span>` : `<strong>Još niko.</strong><span>Prvi ko stigne do nivoa ${D.nivoi.at(-1).ime} ostaje ovde zauvek i dobija video zahvalnicu koju snimamo samo za njega.</span>`;
$("#prosli").innerHTML = T.najviseZurki.map(([k, b]) => `<li><span>${cist(k)}</span><b>${b} žurki</b></li>`).join("");
}

{
const mes = m => m >= 120 ? "nikad" : m < 1 ? "manje od mesec" : m < 12 ? `${Math.round(m)} mes.` : `${(m / 12).toFixed(1).replace(".", ",")} god.`;
$("#trajanje").innerHTML = `<thead><tr><th>Nivo</th><th>XP</th>${D.tipovi.map(([t, o, g]) => `<th>${t}<small>${o}, oko ${hiljade(g)} XP godišnje</small></th>`).join("")}</tr></thead><tbody>${D.nivoi.slice(1).map(n => `<tr><td>${n.ime}</td><td>${hiljade(n.od)}</td>${D.tipovi.map(([, , g]) => `<td>${mes(n.od / (g / 12))}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

function crtajXp() {
const i = nivo(), n = D.nivoi[i], s = D.nivoi[i + 1];
$("#xp-cip span").textContent = `${n.ime}, ${hiljade(xp)} XP`;
$("#xp-ime").textContent = n.ime;
$("#xp-broj").textContent = `${hiljade(xp)} XP`;
$("#xp-traka").style.transform = `scaleX(${s ? (xp - n.od) / (s.od - n.od) : 1})`;
$("#xp-sledeci").textContent = s ? `Još ${hiljade(s.od - xp)} XP do nivoa ${s.ime}` : "Nema dalje. Ovo je vrh.";
$("#prop-ime").textContent = n.ime;
$("#prop-xp").textContent = `${hiljade(xp)} XP, popust ${n.popust}%`;
{
const c = $("#prop-kod").getContext("2d");
let z = 97 + i * 131;
const r = () => (z = z * 16807 % 2147483647) / 2147483647;
c.clearRect(0, 0, 132, 132);
c.fillStyle = "#0c1270";
for (let a = 0; a < 22; a++) for (let b = 0; b < 22; b++) if (r() > .52 && !((a < 8 || a > 13) && b < 8) && !(a < 8 && b > 13)) c.fillRect(a * 6, b * 6, 6, 6);
for (const [a, b] of [ [ 0, 0 ], [ 90, 0 ], [ 0, 90 ] ]) {
c.fillRect(a, b, 42, 42);
c.clearRect(a + 6, b + 6, 30, 30);
c.fillRect(a + 12, b + 12, 18, 18);
}
}
$$("#stepenice li").forEach((l, j) => {
l.classList.toggle("ima", j <= i);
l.toggleAttribute("aria-current", j === i);
});
crtajTablu();
}

pokaziMejl(nivo());

$("#vodic-izvori").innerHTML = `<thead><tr><th>Za šta</th><th>Kako</th><th>XP</th><th>Granica</th></tr></thead><tbody>${D.zarada.map(z => `<tr><td>${z.ime}</td><td>${z.kako}</td><td>+${z.xp}</td><td>${z.limit}× ${z.po}</td></tr>`).join("")}<tr><td>Sve online zajedno</td><td>Podrum, slike, kodovi, ortaci i merch zajedno nikad ne prelaze ovaj deo XP-a koji si skupio na žurkama i festivalima.</td><td>${Math.round(D.onlineUdeo * 100)}%</td><td>zauvek</td></tr></tbody>`;

$("#vodic-pitanja").innerHTML = D.xpPitanja.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

let posleUlaza = null;

function trebaProfil(radi) {
if (profil) return radi?.();
posleUlaza = radi;
otvori($("#d-ulaz"));
}

const crtajProfil = () => {
$("#profil-cip span").textContent = profil ? profil.ime : "Uđi";
$("#profil-cip").classList.toggle("prijavljen", !!profil);
$("#xp-odjava").hidden = !profil;
};

const prijavi = ime => {
profil = {
ime: ime
};
cuvaj.stavi("profil", profil);
crtajProfil();
$("#d-ulaz").close();
javi(`Unutra si, ${ime}. XP se od sad pamti.`);
crtajTablu();
const r = posleUlaza;
posleUlaza = null;
r?.();
};

$("#ulaz-forma").addEventListener("submit", e => {
e.preventDefault();
prijavi($("#ulaz-mejl").value.trim().split("@")[0].slice(0, 20));
});

$$(".ulaz-drugo").forEach(b => b.addEventListener("click", () => prijavi(`${b.dataset.preko} nalog`)));

$("#ulaz-gost").addEventListener("click", () => {
cuvaj.stavi("gost", true);
$("#d-ulaz").close();
javi("Dobrodošao. Sve je otvoreno, samo se XP ne pamti.");
const r = posleUlaza;
posleUlaza = null;
r?.();
});

$("#d-ulaz").addEventListener("close", () => {
posleUlaza = null;
});

$("#profil-cip").addEventListener("click", () => profil ? Okret.idi("xp") : trebaProfil());

$("#xp-odjava").addEventListener("click", () => {
profil = null;
cuvaj.stavi("profil", null);
crtajProfil();
crtajTablu();
javi("Odjavljen si.");
});

crtajProfil();

$(".shop").dataset.ton = D.shopTon;

const P_ = id => D.proizvodi.find(p => p.id === id), boje = p => Object.keys(p.boje);

const slika = (p, b, klasa = "", lenjo = true) => `<img class="${klasa}" src="img/shop/${p.id}-${(p.boje[b] || Object.values(p.boje)[0])[1]}.webp" alt="" width="640" height="640"${lenjo ? ' loading="lazy"' : ""} decoding="async">`;

const model = m => `<span class="model"><img src="img/shop/${m}.jpg" alt="" loading="lazy" decoding="async"></span>`;

const TON = [ "t1", "t2", "t3", "t4", "t5" ];

$("#filteri").innerHTML = Object.entries(D.grupe).map(([k, v]) => `<button type="button" data-f="${k}" aria-pressed="${!k}">${v}<sup>${k ? D.proizvodi.filter(p => p.grupa === k).length : D.proizvodi.length}</sup></button>`).join("");

$("#polica").innerHTML = D.proizvodi.map((p, i) => {
const b = boje(p), drugo = p.model[0] ? model(p.model[0]) : b[1] ? slika(p, b[1], "druga") : "";
return `<li data-v="${p.grupa}"><button type="button" class="roba ${TON[(i * 2 + (i / 4 | 0)) % 5]}${drugo ? " ima-drugu" : ""}" data-id="${p.id}">\n  <span class="polje">${slika(p, b[0], "prva")}${drugo}${p.znacka ? `<span class="znacka">${p.znacka}</span>` : ""}${p.pro ? '<span class="pro">18+</span>' : ""}<span class="tacke">${b.length > 1 ? b.map(x => `<i style="--b:${p.boje[x][0]}"></i>`).join("") : ""}</span></span>\n  <span class="red"><b>${p.ime}</b><em>${din(p.cena)}</em></span><small>${p.vrsta}</small></button></li>`;
}).join("");

$("#filteri").addEventListener("click", e => {
const b = e.target.closest("button");
if (!b) return;
const radi = () => {
$$("#filteri button").forEach(x => x.setAttribute("aria-pressed", x === b));
$$("#polica li").forEach(l => {
l.hidden = !!b.dataset.f && l.dataset.v !== b.dataset.f;
});
$("#polica").classList.toggle("filtrirano", !!b.dataset.f);
$(".polica-jos").hidden = !!b.dataset.f || $("#polica").classList.contains("sve");
Okret.izmeri?.();
};
radi();
let n = 0;
if (!mirno.matches) $$("#polica li:not([hidden])").forEach(l => {
if (n < 12) l.animate([ {
opacity: 0,
transform: "translateY(26px) scale(.94)"
}, {
opacity: 1,
transform: "none"
} ], {
duration: 420,
delay: n++ * 28,
easing: "cubic-bezier(.2,.9,.2,1)",
fill: "backwards"
});
});
});

{
const j = $("#polica-jos");
j.textContent = `Prikaži sve proizvode (${D.proizvodi.length})`;
j.addEventListener("click", () => {
$("#polica").classList.add("sve");
$(".polica-jos").hidden = true;
Okret.izmeri?.();
});
}

const otvoriRobu = id => {
const idi = () => otvoriProizvod(id);
P_(id).pro ? samo18(idi) : idi();
};

$("#polica").addEventListener("click", e => {
const b = e.target.closest(".roba");
if (b) otvoriRobu(b.dataset.id);
});

$("#kolaz").innerHTML = [ [ "duks", 1 ], [ "kickalica", 0 ], [ "fantomka", 0 ], [ "kapa", 2 ], [ "upaljac", 2 ], [ "lanac", 0 ] ].map(([id, b], i) => `<span class="k${i + 1}">${slika(P_(id), boje(P_(id))[b], "", false)}</span>`).join("") + '<svg class="nal n1"><use href="#mark"/></svg><svg class="nal n2"><use href="#i-munja"/></svg><b class="nal n3">Drop 01</b>';

{
const s = [ "Drop 01", "Nosi se", "Pali se", "Igra se", "Ozbiljna muzika", "Neozbiljni ljudi" ].map(x => `<span>${x}</span><svg><use href="#mark"/></svg>`).join("");
$("#traka").innerHTML = s + s + s + s;
}

$("#kompleti").innerHTML = D.kompleti.map((k, i) => `<li class="${TON[(i * 2 + 1) % 5]}"><div class="k-slike">${k.stavke.map(id => slika(P_(id), boje(P_(id))[0])).join("")}</div><div><b>${k.ime}</b><p>${k.tekst}</p><span>${k.stavke.map(id => P_(id).vrsta.split(",")[0]).join(" + ")}</span></div><strong>${din(k.stavke.reduce((s, id) => s + P_(id).cena, 0))}</strong></li>`).join("");

$("#kolaz").parentElement.addEventListener("pointermove", e => {
if (e.pointerType !== "mouse") return;
const k = $("#kolaz").style;
k.setProperty("--mx", (e.clientX / innerWidth - .5).toFixed(3));
k.setProperty("--my", (e.clientY / innerHeight - .5).toFixed(3));
});

const sPopustom = c => c * (1 - popust() / 100);

function cenaHtml(c) {
return popust() ? `<s>${din(c)}</s> ${din(sPopustom(c))} <small>${D.nivoi[nivo()].ime}, −${popust()}%</small>` : din(c);
}

function otvoriProizvod(id) {
const p = D.proizvodi.find(x => x.id === id), d = $("#d-proizvod"), b0 = Object.keys(p.boje)[0];
const st = {
boja: b0,
vel: p.velicine.length === 1 ? p.velicine[0] : null,
kom: 1
};
d.innerHTML = `<button type="button" class="zatvori" aria-label="Zatvori">×</button>\n  <div class="galerija ${TON[D.proizvodi.indexOf(p) % 5]}"><div class="velika"></div><div class="male" role="group" aria-label="Slike"></div></div>\n  <div class="p-tekst"><p class="p-vrsta">${p.vrsta}</p><h2>${p.ime}</h2><p class="p-cena">${cenaHtml(p.cena)}</p><p>${p.opis}</p>\n    <fieldset><legend>Boja: <b class="ime-boje">${b0}</b></legend><div class="uzorci">${Object.entries(p.boje).map(([i, [h]]) => `<label style="--b:${h}"><input type="radio" name="boja" value="${i}" ${i === b0 ? "checked" : ""}><span></span><em>${i}</em></label>`).join("")}</div></fieldset>\n    ${p.velicine.length ? `<fieldset><legend>Veličina</legend><div class="velicine">${p.velicine.map(v => `<label><input type="radio" name="vel" value="${v}"><span>${v}</span></label>`).join("")}</div><p class="greska" hidden>Izaberi veličinu.</p></fieldset>` : ""}\n    <div class="kupi"><div class="kom"><button type="button" data-k="-1" aria-label="Manje">−</button><output>1</output><button type="button" data-k="1" aria-label="Više">+</button></div>\n    <button type="button" class="dugme puno u-korpu">Dodaj u korpu</button></div>\n    <p class="sitno">Kupovina ti donosi ${xpZa(p.cena)} XP. Slike su probne dok ne stignu pravi uzorci.</p></div>`;
const kadrovi = () => [ slika(p, st.boja, "", false), ...p.model.map(model) ];
let koji = 0;
const slikaj = () => {
const k = kadrovi();
$(".velika", d).innerHTML = k[koji];
$(".male", d).innerHTML = k.length < 2 ? "" : k.map((h, i) => `<button type="button" data-i="${i}" aria-label="Slika ${i + 1}" aria-pressed="${i === koji}">${h}</button>`).join("");
};
slikaj();
d.onclick = e => {
const m = e.target.closest(".male button");
if (m) {
koji = +m.dataset.i;
slikaj();
$$(".male button", d)[koji].focus({
preventScroll: true
});
}
const k = e.target.closest("[data-k]");
if (k) {
st.kom = Math.min(9, Math.max(1, st.kom + +k.dataset.k));
$("output", d).textContent = st.kom;
}
if (e.target.closest(".u-korpu")) {
if (p.velicine.length && !st.vel) {
$(".greska", d).hidden = false;
$("[name=vel]", d).focus();
return;
}
const ist = korpa.find(x => x.id === id && x.boja === st.boja && x.vel === st.vel);
ist ? ist.kom += st.kom : korpa.push({
id: id,
...st
});
sacuvajKorpu();
d.close();
otvoriKorpu();
}
};
d.onchange = e => {
if (e.target.name === "boja") {
st.boja = e.target.value;
$(".ime-boje", d).textContent = st.boja;
koji = 0;
slikaj();
}
if (e.target.name === "vel") {
st.vel = e.target.value;
$(".greska", d).hidden = true;
}
};
otvori(d);
}

let korpa = cuvaj.uzmi("korpa", []).filter(x => D.proizvodi.some(p => p.id === x.id));

const xpZa = c => Math.floor(c / 1e3 * 10);

function sacuvajKorpu() {
cuvaj.stavi("korpa", korpa);
const n = korpa.reduce((s, x) => s + x.kom, 0);
$("#korpa-cip b").textContent = n;
$("#korpa-cip").setAttribute("aria-label", `Korpa, ${n}`);
$("#korpa-cip").classList.toggle("ima", n > 0);
}

function otvoriKorpu() {
const d = $("#d-korpa");
const crtaj = () => {
const uk = korpa.reduce((s, x) => s + D.proizvodi.find(p => p.id === x.id).cena * x.kom, 0), za = sPopustom(uk), s = D.nivoi[nivo() + 1];
d.innerHTML = `<button type="button" class="zatvori" aria-label="Zatvori">×</button><h2>Korpa</h2>` + (korpa.length ? `<ul>${korpa.map((x, i) => {
const p = D.proizvodi.find(p => p.id === x.id);
return `<li>${slika(p, x.boja)}<div><b>${p.ime}</b><span>${[ x.boja, x.vel, x.kom + " kom" ].filter(Boolean).join(", ")}</span><button type="button" data-van="${i}">Izbaci</button></div><strong>${din(p.cena * x.kom)}</strong></li>`;
}).join("")}</ul>\n      <dl><div><dt>Ukupno</dt><dd>${din(uk)}</dd></div>${popust() ? `<div><dt>${D.nivoi[nivo()].ime}, −${popust()}%</dt><dd>−${din(uk - za)}</dd></div>` : ""}<div class="za"><dt>Za plaćanje</dt><dd>${din(za)}</dd></div></dl>\n      ${s ? `<p>Na nivou ${s.ime} isto ovo košta ${din(uk * (1 - s.popust / 100))}.</p>` : ""}\n      <button type="button" class="dugme puno poruci">Poruči i uzmi ${xpZa(za).toLocaleString("sr-Latn-RS")} XP</button><p class="sitno">Probna korpa. Plaćanje još nije povezano.</p>` : `<p>Prazna je. Vrati se u shop i izaberi nešto.</p>`);
};
crtaj();
d.onclick = e => {
const v = e.target.closest("[data-van]");
if (v) {
korpa.splice(+v.dataset.van, 1);
sacuvajKorpu();
crtaj();
}
if (e.target.closest(".poruci")) {
const z = xpZa(sPopustom(korpa.reduce((s, x) => s + D.proizvodi.find(p => p.id === x.id).cena * x.kom, 0)));
korpa = [];
sacuvajKorpu();
d.close();
dajXp(z, "probna porudžbina", "online");
}
};
otvori(d);
}

$("#korpa-cip").addEventListener("click", otvoriKorpu);

$("#patreon-dugme").innerHTML = `Uđi u Afterhours <b>${din(D.patreon.cena)} mesečno</b>`;

$("#patreon-dugme").href = D.patreon.link;

$("#trezor").innerHTML = D.klipovi.map(k => `<li><button type="button"><video src="video/tajna-${k.id}.mp4" poster="img/tajna-${k.id}.jpg" muted loop playsinline preload="none" tabindex="-1"></video><svg class="katanac"><use href="#i-katanac"/></svg><span><b>${k.mamac}</b><small>${k.naslov}, ${k.trajanje}</small></span></button></li>`).join("");

$("#podrum-mamci").innerHTML = D.podrumMamci.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("");

const patreon = () => samo18(() => {
if (/patreon\.com\/?$/.test(D.patreon.link)) return javi("Ovde se otvara vaš Patreon. Još nije povezan.");
open(D.patreon.link, "_blank", "noopener");
});

$("#trezor").addEventListener("click", e => {
const b = e.target.closest("button");
if (b) otvoriKlip([ ...$$("#trezor button") ].indexOf(b));
});

function otvoriKlip(i) {
const k = D.klipovi[i];
if (!k) return;
$("#klip-slika").innerHTML = `<video src="video/tajna-${k.id}.mp4" poster="img/tajna-${k.id}.jpg" muted loop playsinline autoplay></video><svg class="katanac"><use href="#i-katanac"/></svg>`;
$("#klip-meta").textContent = `${k.naslov} · ${k.trajanje}`;
$("#klip-naslov").textContent = k.mamac;
$("#klip-opis").textContent = k.opis || "";
otvori($("#d-klip"));
$("#klip-slika video").play().catch(() => {});
}

$("#klip-ulaz").addEventListener("click", () => {
$("#d-klip").close();
patreon();
});

$("#d-klip").addEventListener("close", () => {
$("#klip-slika").innerHTML = "";
});

function otvoriTajnu() {
const id = (D.tajnaSnimak.yt.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1];
$("#tajna-video").innerHTML = id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Prošli privatni događaj" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>` : "<p>Snimak stiže uskoro*</p>";
$("#tajna-yt").href = D.tajnaSnimak.yt || "https://www.youtube.com/@lowlifelabel";
$("#tajna-yt").hidden = !id;
otvori($("#d-tajna"));
}

$("#d-tajna").addEventListener("close", () => {
$("#tajna-video").innerHTML = "";
});

document.addEventListener("click", e => {
if (e.target.closest("[data-tajna]")) {
e.preventDefault();
otvoriTajnu();
}
});

document.addEventListener("keydown", e => {
if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("li[data-tajna]")) {
e.preventDefault();
otvoriTajnu();
}
});

$("#patreon-dugme").addEventListener("click", e => {
e.preventDefault();
e.stopPropagation();
patreon();
});

{
const sil = $(".podrum-silazak"), pod = $("#podrum");
sil.addEventListener("click", () => {
const o = Okret._(), i = Okret.karte.indexOf(pod);
if (Okret.karte[o.sad] !== pod) return;
const y0 = scrollY, y1 = o.pocetak[i] + Math.min(o.visak[i], sil.offsetHeight * 1.02);
if (y1 <= y0 + 4) return;
const t0 = performance.now(), traje = mirno.matches ? 1 : 2600, ez = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
const korak = t => {
const q = Math.min(1, (t - t0) / traje);
scrollTo(0, y0 + (y1 - y0) * ez(q));
if (q < 1) requestAnimationFrame(korak);
};
requestAnimationFrame(korak);
});
}

{
const sil = $(".podrum-silazak"), pod = $("#podrum");
let pre = scrollY, drzi = 0;
addEventListener("scroll", () => {
const o = Okret._(), i = Okret.karte.indexOf(pod);
if (Okret.karte[o.sad] !== pod || Okret.ide) {
pre = scrollY;
return;
}
const y1 = o.pocetak[i] + Math.min(o.visak[i], sil.offsetHeight * 1.02), t = performance.now();
if (t < drzi && scrollY > y1) {
scrollTo(0, y1);
pre = y1;
return;
}
if (pre < y1 - 2 && scrollY > y1 + 2) {
drzi = t + 900;
scrollTo(0, y1);
pre = y1;
return;
}
pre = scrollY;
}, {
passive: true
});
}

let posle18 = null;

function samo18(radi) {
if (cuvaj.uzmi("18", false)) return radi();
posle18 = radi;
otvori($("#d-godine"));
}

$("#god-da").addEventListener("click", () => {
const r = posle18;
posle18 = null;
cuvaj.stavi("18", true);
$("#d-godine").close();
r?.();
});

$("#god-ne").addEventListener("click", () => {
posle18 = null;
$("#d-godine").close();
javi("Pošteno. Vidimo se kad porasteš.");
});

function otvori(d) {
document.documentElement.classList.add("prozor");
d.showModal();
d.scrollTop = 0;
$$("#tocak video").forEach(v => v.pause());
}

$$("dialog").forEach(d => {
d.addEventListener("close", () => {
if (!document.querySelector("dialog[open]")) {
document.documentElement.classList.remove("prozor");
pustiVideo(Okret.sad);
}
});
d.addEventListener("click", e => {
if (e.target === d || e.target.closest(".zatvori")) d.close();
});
});

const poc = $("#pocetak"), opis = $("#izbor-opis"), opis0 = opis.textContent;

function izaberi(a) {
const id = a ? a.dataset.za || a.hash.slice(1) : "";
poc.dataset.izbor = id;
opis.textContent = a ? a.dataset.opis : opis0;
$$(".izbor-poz", poc).forEach(p => p.classList.toggle("vidi", p.dataset.za === id));
$$(".izbori a").forEach(x => x.classList.toggle("na", x === a));
slozi();
}

function slozi() {
const s = $(".izbori"), l = $$(".izbori a"), T = s.clientWidth, w = $(".hk", s).offsetWidth, a = l.findIndex(x => x.classList.contains("na"));
const sira = a >= 0 && a < l.length - 1, korak = sira ? (T - w * 2.06) / (l.length - 2) : (T - w) / (l.length - 1);
let x = 0;
l.forEach((el, i) => {
const c = $(".hk", el).style, na = i === a;
c.setProperty("--x", x.toFixed(1));
c.setProperty("--y", na ? -w * .1 : Math.abs(i - (l.length - 1) / 2) * w * .03);
c.setProperty("--r", na ? 0 : (i - (l.length - 1) / 2) * 2.4);
c.setProperty("--s", na ? 1.04 : 1);
x += na && sira ? w * 1.06 : korak;
});
}

new ResizeObserver(slozi).observe($(".izbori"));

$$('a[href="#uskoro"]').forEach(a => a.addEventListener("click", e => {
e.preventDefault();
e.stopPropagation();
javi("Merch stiže uskoro. Prati @lowlifepartylife da saznaš prvi.");
}, true));

$$(".izbori a").forEach(a => {
a.addEventListener("pointerenter", e => {
if (e.pointerType === "mouse") izaberi(a);
});
a.addEventListener("focus", () => {
if (a.matches(":focus-visible")) izaberi(a);
});
a.addEventListener("pointerdown", () => izaberi(a));
});

$(".izbori").addEventListener("pointerleave", e => {
if (e.pointerType === "mouse") izaberi(null);
});

let krug = -1;

setInterval(() => {
if (!matchMedia("(hover: none)").matches || mirno.matches || Okret.sad !== poc || Okret.ide || document.hidden || document.body.classList.contains("pre-uvoda")) return;
const l = $$(".izbori a");
krug = (krug + 1) % (l.length + 1);
izaberi(l[krug] || null);
}, 2600);

{
const MES = {
januar: 1,
februar: 2,
mart: 3,
april: 4,
maj: 5,
jun: 6,
jul: 7,
avgust: 8,
septembar: 9,
oktobar: 10,
novembar: 11,
decembar: 12
};
const kratko = d => {
const m = d.match(/(\d+)\.\s*(\p{L}+)\s+(\d{4})/u);
return m ? `${m[1].padStart(2, "0")}.${String(MES[m[2].toLowerCase()] || 0).padStart(2, "0")}.${m[3]}` : d;
};
const Z = D.zurke.filter(z => z.ime !== "Giveaway event" && z.slika);
$("#z-lista").innerHTML = Z.map((z, i) => `<li><button type="button" data-i="${i}"><span class="n">${String(Z.length - i).padStart(2, "0")}</span><span class="d">${kratko(z.datum)}</span><b>${z.ime}</b><span class="m">${z.tekst}</span></button></li>`).join("");
$("#z-mini").innerHTML = Z.map((z, i) => `<button type="button" data-i="${i}" aria-label="${z.ime}"><img src="${z.slika}" alt="" loading="lazy"></button>`).join("");
let sad = -1;
const pokazi = i => {
if (i === sad) return;
sad = i;
const z = Z[i], v = $("#z-velika");
v.src = z.slika;
v.alt = `Flajer: ${z.ime}, ${z.datum}`;
$("#z-ime").textContent = z.ime;
$("#z-dat").textContent = kratko(z.datum);
$$("#z-lista button, #z-mini button").forEach(b => b.classList.toggle("akt", +b.dataset.i === i));
const ok = $(".z-okvir");
ok.classList.remove("stize");
void ok.offsetWidth;
ok.classList.add("stize");
const m = $(`#z-mini button[data-i="${i}"]`);
m?.parentElement.scrollTo({
left: m.offsetLeft - m.parentElement.clientWidth / 2 + m.clientWidth / 2,
behavior: "smooth"
});
};
$$("#z-lista button, #z-mini button").forEach(b => {
const i = +b.dataset.i;
b.addEventListener("click", () => pokazi(i));
if (b.closest("#z-lista")) {
b.addEventListener("pointerenter", e => e.pointerType === "mouse" && pokazi(i));
b.addEventListener("focus", () => pokazi(i));
}
});
pokazi(0);
}

if (document.getElementById("pravila-kuce")) $("#pravila-kuce").innerHTML = D.pocetak.map(([k, p, o]) => {
const y = k.match(/\d{4}/), m = y ? k.replace(y[0], "").trim() : "", g = y ? y[0] : k;
return `<li><span class="m">${m}</span><span class="g">${g}</span><h4>${p}</h4><p>${o}</p></li>`;
}).join("");

$("#fest-sat").innerHTML = D.festSat.map(([s, i, t]) => `<li><b>${s}</b><div><strong>${i}</strong><span>${t}</span></div></li>`).join("");

{
const fig = document.getElementById("mapa3d"), lista = document.getElementById("m3-lista");
if (fig && lista) {
const IDX = Object.fromEntries(fig.dataset.idx.split(",").map(x => {
const [k, v] = x.split(":");
return [ k, +v ];
}));
const cv = fig.querySelector("canvas"), cx = cv.getContext("2d"), kes = new Map;
let maska = null, W = 0, H = 0, aktivan, prikvacen = null;
const mi = new Image;
mi.onload = () => {
W = cv.width = mi.width;
H = cv.height = mi.height;
const t = document.createElement("canvas");
t.width = W;
t.height = H;
const tc = t.getContext("2d");
tc.drawImage(mi, 0, 0);
maska = tc.getImageData(0, 0, W, H).data;
if (aktivan) crtaj(aktivan);
};
const crtaj = k => {
cx.clearRect(0, 0, W, H);
if (!maska || !k) return;
if (!kes.has(k)) {
const id = IDX[k], o = cx.createImageData(W, H);
for (let i = 0; i < maska.length; i += 4) if (Math.round(maska[i] / 14) === id) {
o.data[i] = 236;
o.data[i + 1] = 214;
o.data[i + 2] = 255;
o.data[i + 3] = 175;
}
kes.set(k, o);
}
cx.putImageData(kes.get(k), 0, 0);
};
const pali = k => {
k = k || null;
if (k === aktivan) return;
aktivan = k;
if (k && !maska && !mi.src) mi.src = fig.dataset.maska;
crtaj(k);
fig.classList.toggle("ima", !!k);
fig.querySelectorAll(".m3-oz li").forEach(l => l.classList.toggle("on", l.dataset.k === k));
lista.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.k === k));
};
const tacka = e => {
if (!maska) {
if (!mi.src) mi.src = fig.dataset.maska;
return null;
}
const r = fig.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * W), y = Math.floor((e.clientY - r.top) / r.height * H);
if (x < 0 || y < 0 || x >= W || y >= H) return null;
const id = Math.round(maska[(y * W + x) * 4] / 14);
return Object.keys(IDX).find(k => IDX[k] === id) || null;
};
lista.addEventListener("mouseover", e => {
const b = e.target.closest("button");
if (b) pali(b.dataset.k);
});
lista.addEventListener("focusin", e => {
const b = e.target.closest("button");
if (b) pali(b.dataset.k);
});
lista.addEventListener("mouseleave", () => pali(prikvacen));
lista.addEventListener("click", e => {
const b = e.target.closest("button");
if (!b) return;
prikvacen = prikvacen === b.dataset.k ? null : b.dataset.k;
aktivan = undefined;
pali(prikvacen || b.dataset.k);
});
new IntersectionObserver((u, ob) => {
if (u[0].isIntersecting) {
if (!mi.src) mi.src = fig.dataset.maska;
ob.disconnect();
}
}).observe(fig);
}
}

$("#fest-mapa").innerHTML = D.festMapa.map(x => `<li>${x}</li>`).join("");

$("#fest-karte").innerHTML = D.festKarte.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");

$("#fest-karte").hidden = !D.festKarte.length;

$("#fest-karte-tekst").textContent = (D.festKarte.length ? "" : "Datum, lineup i karte izlaze ovde čim krene kampanja.") + (window.JAVNO ? "" : " Svaki skeniran dan festivala donosi 600 XP.");

$("#najgledanije").innerHTML = D.najgledanije.map(([n, g, p, sl, l], i) => `<li><a href="${l}" target="_blank" rel="noopener"><b>${i + 1}</b><img src="${sl}" alt="" loading="lazy"><span><strong>${n}</strong><small>${g} · ${p} pregleda</small></span></a></li>`).join("");

{
const DANI = [ "nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota" ], o = $("#odbrojavanje");
const sledeci = () => {
const d = new Date, c = new Date(d);
c.setHours(D.stream.sat, 0, 0, 0);
c.setDate(d.getDate() + (D.stream.dan - d.getDay() + 7) % 7);
if (c <= d) c.setDate(c.getDate() + 7);
return c;
};
$("#stream-kad").textContent = `Svaki ${DANI[D.stream.dan]} u ${D.stream.sat}:00, uživo na YouTube-u.`;
const dva = n => String(n).padStart(2, "0");
const tik = () => {
let s = Math.max(0, Math.floor((sledeci() - Date.now()) / 1e3));
const d = Math.floor(s / 86400);
s %= 86400;
o.innerHTML = `<span><b>${d}</b>d</span><span><b>${dva(Math.floor(s / 3600))}</b>h</span><span><b>${dva(Math.floor(s / 60) % 60)}</b>m</span><span><b>${dva(s % 60)}</b>s</span>`;
};
tik();
setInterval(tik, 1e3);
}

$("#pitanja").innerHTML = D.pitanja.map(([p, o]) => `<details><summary>${p}</summary><p>${o}</p></details>`).join("");

$("#pitanja-broj").textContent = `${D.pitanja.length} pitanja · klikni za odgovor`;

document.querySelector("#pitanja details")?.setAttribute("open", "");

$$("#pitanja details").forEach(d => d.addEventListener("toggle", () => {
if (d.open) $$("#pitanja details").forEach(o => o !== d && (o.open = false));
}));

const pesama = n => n === 1 ? "1 pesma" : n < 5 ? `${n} pesme` : `${n} pesama`;

$("#roster").innerHTML = D.roster.map(r => {
const yt = r.pesme[0]?.[2];
return `<article class="la-artist"><div class="la-portret"><img src="${r.slika}" alt="${r.ime}" loading="lazy"${r.pozicija ? ` style="object-position:${r.pozicija}"` : ""}><span class="la-pecat">Lowlife Label</span></div>\n  <div class="la-info"><p class="la-mala">${r.uloga}</p><h3>${r.ime}</h3><p class="la-izd">${r.izd}<span>${r.pod}</span></p>\n  <a href="https://www.youtube.com/watch?v=${yt}"><img class="la-omot" src="img/${r.omot}.jpg" alt="Omot: ${r.izd}" loading="lazy"></a>\n  <ol>${r.pesme.map(([n, g, y]) => `<li><a href="https://www.youtube.com/watch?v=${y}">${n}${g ? ` ${g}` : ""}</a></li>`).join("")}</ol>\n  <p class="la-dno"><a href="https://www.instagram.com/${r.ig}/">@${r.ig}</a><a class="la-akcija" href="https://www.youtube.com/watch?v=${yt}">${r.dugme} →</a></p></div></article>`;
}).join("");

$$("#roster a").forEach(a => {
a.target = "_blank";
a.rel = "noopener noreferrer";
});

$("#ispod-nule").innerHTML = D.ispodNule.map(([dan, l]) => `<h4 class="bina-naslov">${dan}</h4><ul class="in-red">${l.map(([s, n, f]) => `<li${f ? ' class="ima-foto"' : ""}><img src="img/ispodnule/${s}.jpg" alt="${n}, Ispod nule stage 2026" loading="lazy">${f ? `<img class="foto" src="img/fest26/${f}.jpg" alt="" loading="lazy">` : ""}<span>${n}</span></li>`).join("")}</ul>`).join("");

{
const kartica = ([s, n, f]) => `<li${f ? ' class="ima-foto"' : ""} tabindex="0"><img src="img/ispodnule/${s}.jpg" alt="${n}, Ispod nule stage 2026" loading="lazy">${f ? `<img class="foto" src="img/fest26/${f}.jpg" alt="" loading="lazy">` : ""}<span>${n}</span></li>`;
const svi = D.ispodNule.flatMap(([, l]) => l);
$("#ispod-nule-top").innerHTML = D.ispodNuleIstaknuti.map(id => svi.find(x => x[0] === id)).filter(Boolean).map(kartica).join("");
$("#in-svi").textContent = `Svi izvođači sa druge bine (${svi.length})`;
$("#in-svi").addEventListener("click", () => otvori($("#d-in")));
}

const artKartica = (slika, ime, extra = "", data = "") => `<li><button type="button" ${data} aria-label="${ime}, pogledaj momente"><img src="${slika}" alt="${ime} na Low Life festivalu" loading="lazy"><span><b>${ime}</b>${extra}</span></button></li>`;

$("#lineup26").innerHTML = D.lineup26.map(([f, n], i) => artKartica(`img/kartice/26/${f}.jpg`, n, D.momenti[f] ? `<small>Momenti ↗</small>` : "", `data-i="${i}"`)).join("");

$("#fest25").innerHTML = D.fest25.map(([dan, kad, l]) => `<div class="f25-dan"><h4 class="bina-naslov">${dan} · ${kad}</h4><ul class="f-karte-art f25">${l.map(([f, n, h]) => `<li class="${h ? "glavni" : ""}"><button type="button" data-f25="${f}" ${D.fest25klip[f] ? "" : 'tabindex="-1" disabled'} aria-label="${n}${D.fest25klip[f] ? ", pogledaj klip" : ""}"><img src="img/kartice/25/${f}.jpg" alt="${n} na Low Life festivalu 2025" loading="lazy"><span><b>${n}</b>${D.fest25klip[f] ? "<small>▶ Klip</small>" : ""}</span></button></li>`).join("")}</ul></div>`).join("");

{
const imena = D.traka;
const red = imena.map(n => `<span>${n}</span><i aria-hidden="true">▼</i>`).join("");
$("#f-imena").innerHTML = `<div>${red}</div><div aria-hidden="true">${red}</div>`;
$("#f-imena").style.setProperty("--t", `${imena.length * 2.6}s`);
}

{
const tabovi = $$(".f-tabovi button"), paneli = $$(".f-izdanje");
const izaberi = g => {
tabovi.forEach(t => t.setAttribute("aria-selected", t.dataset.god === g));
paneli.forEach(p => {
p.hidden = p.dataset.god !== g;
});
Okret.izmeri?.();
};
tabovi.forEach(t => t.addEventListener("click", () => izaberi(t.dataset.god)));
}

if (D.karte.link) {
const k = $("#f-karte");
k.outerHTML = `<a class="dugme" id="f-karte" href="${D.karte.link}" target="_blank" rel="noopener">Karte na ${D.karte.prodavac}-u</a>`;
}

{
const d = $("#d-momenti"), gl = $("#mom-glavno"), sl = $("#mom-slicice");
let L = [], n = "", k = 0;
const pokazi = j => {
if (!L.length) return;
k = (j + L.length) % L.length;
const m = L[k];
gl.innerHTML = m.v ? `<video src="${m.v}" poster="${m.p}" muted loop playsinline autoplay></video>` : `<img src="${m.p}" alt="${n} na Low Life festivalu">`;
gl.classList.remove("stize");
void gl.offsetWidth;
gl.classList.add("stize");
$$("button", sl).forEach((b, x) => b.setAttribute("aria-current", x === k));
$("#mom-broj").textContent = `${k + 1} / ${L.length}`;
const v = $("video", gl);
if (v) v.play().catch(() => {});
};
const otvoriMomente = (ime, nad, lista) => {
n = ime;
L = lista;
$("#mom-naslov").textContent = ime;
$(".mom-strana .nadnaslov").textContent = nad;
sl.innerHTML = L.map((m, x) => `<li><button type="button" data-k="${x}" aria-label="Moment ${x + 1}"><img src="${m.p}" alt="" loading="lazy">${m.v ? "<i>▶</i>" : ""}</button></li>`).join("");
$(".mom-strelice").hidden = L.length < 2;
otvori(d);
pokazi(0);
};
window.otvoriMomente = otvoriMomente;
const izFoldera = f => (D.momenti[f] || []).map(m => ({
v: m[0] === "v" ? `img/momenti/${f}/${m}.mp4` : "",
p: `img/momenti/${f}/${m}.jpg`
}));
$("#lineup26").addEventListener("click", e => {
const b = e.target.closest("button[data-i]");
if (!b) return;
const [f, ime] = D.lineup26[+b.dataset.i];
const l = izFoldera(f);
otvoriMomente(ime, "Festival 2026 · main stage", l.length ? l : [ {
p: `img/fest26/${f}.jpg`
} ]);
});
$("#fest25").addEventListener("click", e => {
const b = e.target.closest("button[data-f25]");
if (!b) return;
const f = b.dataset.f25, ime = D.fest25.flatMap(x => x[2]).find(x => x[0] === f)[1], kl = D.fest25klip[f];
otvoriMomente(ime, "Festival 2025", [ ...kl ? [ {
v: `video/fest25-${kl}.mp4`,
p: `img/fest25-${kl}.jpg`
} ] : [], ...izFoldera(D.fest25momenti[f]) ]);
});
sl.addEventListener("click", e => {
const b = e.target.closest("button[data-k]");
if (b) pokazi(+b.dataset.k);
});
$("#mom-pre").addEventListener("click", () => pokazi(k - 1));
$("#mom-posle").addEventListener("click", () => pokazi(k + 1));
d.addEventListener("keydown", e => {
if (e.key === "ArrowLeft") pokazi(k - 1);
if (e.key === "ArrowRight") pokazi(k + 1);
});
d.addEventListener("close", () => {
gl.innerHTML = "";
});
let x0 = null;
gl.addEventListener("touchstart", e => {
x0 = e.touches[0].clientX;
}, {
passive: true
});
gl.addEventListener("touchend", e => {
if (x0 == null) return;
const dx = e.changedTouches[0].clientX - x0;
x0 = null;
if (Math.abs(dx) > 40) pokazi(k + (dx < 0 ? 1 : -1));
});
}

$("#traka26").innerHTML = Array.from({
length: 12
}, (_, i) => `<li><img src="img/fest26/g${i + 1}.jpg" alt="Low Life festival 2026" loading="lazy"></li>`).join("");

if (document.getElementById("bina-traka")) {
$("#bina-traka").innerHTML = D.bina.map(([sl, n, , gde], i) => `<li><button type="button" data-i="${i}" aria-label="${n}, momenti sa nastupa"><img src="${sl}" alt="" loading="lazy"><span class="la-ime"><b>${n}</b><small>${gde}</small></span></button></li>`).join("");
}

if (document.getElementById("bina-momenti")) {
const kutija = $("#bina-momenti");
let sad = -1, L = [];
const lista = f => (D.momenti[f] || []).map(m => ({
v: m[0] === "v" ? `img/momenti/${f}/${m}.mp4` : "",
p: `img/momenti/${f}/${m}.jpg`
}));
const pokazi = i => {
if (i === sad) return;
sad = i;
const [, n, f, gde] = D.bina[i], m = D.momenti[f] || [];
L = lista(f);
$$("#bina-traka li").forEach((li, j) => li.classList.toggle("akt", j === i));
const kl = m.filter(x => x[0] === "v").length, fo = m.length - kl, vidi = L.slice(0, 6), visak = L.length - 6;
kutija.innerHTML = `<div class="la-zag"><h4>${n} <span>${gde} · ${kl} ${kl === 1 ? "klip" : "klipa"}, ${fo} ${fo === 1 ? "fotka" : fo < 5 ? "fotke" : "fotki"}</span></h4><span class="la-nije">Gost · nije na labelu</span></div>\n    <ul class="la-kadrovi">${vidi.map((x, j) => `<li class="${x.v ? "klip" : ""}${j === 5 && visak > 0 ? " jos" : ""}"><button type="button" data-k="${j}" aria-label="${n}, kadar ${j + 1}"><img src="${x.p}" alt="" loading="lazy">${x.v ? "<span>Klip</span>" : ""}${j === 5 && visak > 0 ? `<em>+${visak}</em>` : ""}</button></li>`).join("")}</ul>`;
kutija.classList.remove("stize");
void kutija.offsetWidth;
kutija.classList.add("stize");
};
const traka = $("#bina-traka");
traka.addEventListener("pointerover", e => {
const b = e.target.closest("button[data-i]");
if (b) pokazi(+b.dataset.i);
});
traka.addEventListener("focusin", e => {
const b = e.target.closest("button[data-i]");
if (b) pokazi(+b.dataset.i);
});
traka.addEventListener("click", e => {
const b = e.target.closest("button[data-i]");
if (b) pokazi(+b.dataset.i);
});
kutija.addEventListener("click", e => {
const b = e.target.closest("button[data-k]");
if (!b) return;
const [, n, , gde] = D.bina[sad];
window.otvoriMomente(n, gde, [ ...L.slice(+b.dataset.k), ...L.slice(0, +b.dataset.k) ]);
});
pokazi(1);
}

{
const k = $("#komentari"), n = D.komentari.length;
let i = 0, tajmer;
k.innerHTML = D.komentari.map(([t, gde], j) => `<li${j ? " hidden" : ""}><p>${t}</p><cite>${gde}</cite></li>`).join("") + `<li class="f-kom-tacke">${D.komentari.map((_, j) => `<button type="button" aria-label="Komentar ${j + 1}"${j ? "" : ' aria-current="true"'}></button>`).join("")}</li>`;
const idi = j => {
const li = [ ...k.children ].slice(0, n), t = [ ...k.querySelectorAll(".f-kom-tacke button") ];
li[i].hidden = true;
t[i].removeAttribute("aria-current");
i = (j + n) % n;
li[i].hidden = false;
t[i].setAttribute("aria-current", "true");
};
const kreni = () => {
clearInterval(tajmer);
if (!mirno.matches) tajmer = setInterval(() => {
if (!document.hidden && Okret.sad?.id === "festival") idi(i + 1);
}, 4500);
};
k.addEventListener("click", e => {
const b = e.target.closest(".f-kom-tacke button");
if (!b) return;
idi([ ...k.querySelectorAll(".f-kom-tacke button") ].indexOf(b));
kreni();
});
kreni();
}

if (document.querySelector("#f-vesti")) $("#f-vesti").innerHTML = D.vesti.map(([dat, nas, tekst, sl]) => `<li><img src="${sl}" alt="" loading="lazy"><small>${dat}</small><b>${nas}</b><p>${tekst}</p></li>`).join("");

function otvoriIzvodjaca(i) {
const r = D.roster[i], d = $("#d-izvodjac");
d.innerHTML = `<button type="button" class="zatvori" aria-label="Zatvori">×</button><div class="di-foto"><img src="${r.slika}" alt=""></div>\n  <div class="di-tekst"><small>${r.uloga}</small><h2>${r.ime}</h2><p>${r.opis}</p>\n  <div class="di-izdanje"><img id="di-omot" src="img/${r.omot}.jpg" alt=""><span><b>Najnovije</b>${r.izdanje}</span></div>\n  <ol class="pesme">${r.pesme.map(([n, g, y, o]) => `<li><a data-omot="${o}" href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener noreferrer">${n}${g ? ` <i>${g}</i>` : ""}</a></li>`).join("")}</ol>\n  <a class="dugme puno" href="https://www.instagram.com/${r.ig}/" target="_blank" rel="noopener noreferrer">Instagram @${r.ig}</a></div>`;
const om = $("#di-omot", d), pocetni = om.src;
$$("[data-omot]", d).forEach(a => a.addEventListener("pointerenter", () => {
om.src = `img/${a.dataset.omot}.jpg`;
}));
$(".pesme", d).addEventListener("pointerleave", () => {
om.src = pocetni;
});
otvori(d);
}

function utisaj(v) {
v.muted = true;
const b = $(".zvuk", v.parentElement);
if (b) {
b.setAttribute("aria-pressed", "false");
b.textContent = "Uključi zvuk";
}
}

const vidim = new Set, gledaj = new IntersectionObserver(es => {
es.forEach(e => e.isIntersecting ? vidim.add(e.target) : vidim.delete(e.target));
if (!document.querySelector("dialog[open]")) pustiVideo(Okret.sad);
}, {
threshold: .12
});

let festIde = document.querySelector(".fest-video video");

function pustiVideo(k) {
$$("#tocak video").forEach(v => {
if (v.classList.contains("hero-dron")) return;
if (k.contains(v) && vidim.has(v) && !mirno.matches && (!v.closest(".fest-video") || v === festIde)) {
if (v.paused && !v.ended) v.play().catch(() => {});
} else if (!v.paused || !v.muted) {
v.pause();
utisaj(v);
}
});
}

$$(".fest-video video").forEach(v => {
v.addEventListener("click", () => $(".zvuk", v.parentElement).click());
v.parentElement.addEventListener("pointerenter", () => {
if (festIde !== v) {
festIde = v;
pustiVideo(Okret.sad);
}
});
});

$$(".zvuk").forEach(b => {
const v = $("video", b.parentElement);
b.addEventListener("click", () => {
if (festIde !== v && v.closest(".fest-video")) {
festIde = v;
pustiVideo(Okret.sad);
}
if (!v.muted) return utisaj(v);
$$(".fest-video video").forEach(utisaj);
v.muted = false;
v.play().catch(() => {});
b.setAttribute("aria-pressed", "true");
b.textContent = "Isključi zvuk";
});
});

if (!window.JAVNO) {
let moje = cuvaj.uzmi("slike", []);
const sacuvaj = () => cuvaj.stavi("slike", moje);
const redovi = $$("#fan-zid .fan-red");
const kartica = ([src, dog, ko], skrivena) => `<figure${ko ? ' class="moja"' : ""}${skrivena ? ' aria-hidden="true"' : ""}><img src="${src}" alt="" loading="lazy" decoding="async"><figcaption>${cist(dog)}${ko ? `<b>${cist(ko)}</b>` : ""}</figcaption></figure>`;
const crtajZid = () => {
const sve = [ ...moje.filter(m => m.stanje === "odobrena").map(m => [ m.mala, m.dog, m.ig || "Tvoja slika" ]), ...D.galerija ];
redovi.forEach((r, j) => {
const deo = sve.filter((_, k) => k % 3 === j);
r.innerHTML = deo.map(s => kartica(s)).join("") + deo.map(s => kartica(s, true)).join("");
r.style.setProperty("--t", deo.length * 5.5 + "s");
});
};
const STANJE = {
ceka: "Čeka odobrenje",
odobrena: "Odobrena",
odbijena: "Nije prošla"
};
const crtajMoje = () => {
$("#fan-moje").innerHTML = moje.length ? moje.map(m => `<li><img src="${m.mala}" alt=""><span>${cist(m.dog)}</span><em class="${m.stanje}">${STANJE[m.stanje]}${m.stanje === "odobrena" ? m.xp ? `, +${m.xp} XP` : ", mesečna XP granica je bila puna" : ""}</em></li>`).join("") : '<li class="prazno">Još ništa. Prva slika je uvek najteža.</li>';
};
const dogadjaji = [ "Festival 2026", "Festival 2025", ...D.zurke.filter(z => z.slika && !/2026/.test(z.datum)).map(z => `${z.ime}, ${z.datum}`) ];
$("#fan-dog").innerHTML = dogadjaji.map(d => `<option>${cist(d)}</option>`).join("");
$("#fan-demo").textContent = D.galerijaDemo ? "Proba: slika ostaje samo na ovom kompu i odobri se sama za par sekundi. Kad se poveže server, odobrava ekipa." : "Ekipa pregleda svaku sliku, obično u roku od dva dana.";
const umanji = async f => {
const b = await createImageBitmap(f), r = Math.min(1, 420 / Math.max(b.width, b.height)), c = document.createElement("canvas");
c.width = Math.round(b.width * r);
c.height = Math.round(b.height * r);
c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
return c.toDataURL("image/jpeg", .72);
};
const otisak = async f => {
try {
return [ ...new Uint8Array(await crypto.subtle.digest("SHA-256", await f.arrayBuffer())) ].map(b => b.toString(16).padStart(2, "0")).join("");
} catch {
return `${f.name}|${f.size}|${f.lastModified}`;
}
};
$("#fan-forma").addEventListener("submit", async e => {
e.preventDefault();
if (!profil) {
javi("Za slanje slike treba profil, da bi XP bio tvoj.");
return trebaProfil(() => e.target.requestSubmit());
}
const f = $("#fan-fajl").files[0], dog = $("#fan-dog").value, ig = $("#fan-ig").value.trim().replace(/^@?/, "@").replace(/^@$/, "");
if (!f || !f.type.startsWith("image/")) return javi("Izaberi sliku.");
if (f.size > 15e6) return javi("Slika je veća od 15 MB.");
const id = await otisak(f);
if (moje.some(m => m.id === id)) return javi("Ovu sliku si već poslao. Ista slika ne prolazi dvaput.");
if (moje.filter(m => m.dog === dog && m.stanje !== "odbijena").length >= 3) return javi("Za ovaj događaj već imaš 3 slike. To je granica.");
let mala;
try {
mala = await umanji(f);
} catch {
return javi("Ova slika ne može da se otvori.");
}
const m = {
id: id,
dog: dog,
ig: ig,
stanje: "ceka",
mala: mala,
kad: Date.now()
};
moje.unshift(m);
sacuvaj();
crtajMoje();
e.target.reset();
javi("Poslato. Čeka odobrenje.");
if (D.galerijaDemo) odobri(m);
});
const odobri = m => setTimeout(() => {
m.stanje = "odobrena";
m.xp = dajXp(20, "slika odobrena", "online");
sacuvaj();
crtajMoje();
crtajZid();
}, 4e3);
if (D.galerijaDemo) moje.filter(m => m.stanje === "ceka").forEach(odobri);
crtajZid();
crtajMoje();
}

const kuca = $("#kuca"), ekranTv = $("#tv-ekran");

$("#ekrani").style.cssText = $("#kanali").style.cssText = "left:0;top:0;width:100%;height:100%";

$("#ekrani").innerHTML = D.sobe.map(s => s.vrsta === "video" ? `<video src="video/soba-${s.ekran}.mp4" poster="img/soba-${s.ekran}.jpg" muted loop playsinline preload="none" tabindex="-1"></video>` : "<i></i>").join("");

const opisSobe = i => {
const s = D.sobe[i];
$("#soba-ime").textContent = s.ime;
$("#soba-tekst").textContent = s.stream && D.uzivo ? "Uživo smo upravo sada. Uđi." : s.tekst;
};

function otvoriSobu(i) {
const s = D.sobe[i], d = $("#d-soba"), van = s.link[1].startsWith("http"), uzivo = s.stream && D.uzivo;
d.innerHTML = `<button type="button" class="zatvori" aria-label="Zatvori">×</button><div class="s-ekran${s.uspravan ? " uspravan" : ""}"><video src="video/soba-${s.ekran}.mp4" poster="img/soba-${s.ekran}.jpg" autoplay muted loop playsinline></video><b>${s.stream ? uzivo ? "Uživo" : "Viralni momenti" : "Primer snimka"}</b></div>\n  <div class="s-tekst"><h2>${s.ime}</h2><p>${s.tekst}</p><h3>${s.stream ? "Sledeći put uživo" : "Uskoro na kanalu"}</h3><ul>${s.spisak.map(x => `<li>${x}</li>`).join("")}</ul><a class="dugme puno" href="${s.link[1]}"${van ? ' target="_blank" rel="noopener noreferrer"' : ""}>${s.link[0]}</a></div>`;
d.onclick = e => {
if (e.target.closest("a")) d.close();
};
otvori(d);
}

if (!window.JAVNO) {
const SW = 1024, SH = 768, OK = 13, RAZ = 30, IV = RAZ + 2 * OK, IVY = RAZ + 2.6 * OK, RUB = 40, slobodnoX = SW - 2 * RUB - 2 * IV, slobodnoY = SH - 2 * RUB - 2 * IVY;
const VELIKI = 3.2;
const tez = {
x: [ 1, 1, 1 ],
y: [ 1, 1, 1 ]
}, cilj = {
x: [ 1, 1, 1 ],
y: [ 1, 1, 1 ]
};
const pocetak = (n, k) => {
const z = tez[k].slice(0, n).reduce((a, b) => a + b, 0), s = tez[k].reduce((a, b) => a + b, 0);
return z / s;
};
const celija = i => {
const c = i % 3, r = i / 3 | 0, sx = tez.x.reduce((a, b) => a + b, 0), sy = tez.y.reduce((a, b) => a + b, 0);
return [ RUB + c * IV + pocetak(c, "x") * slobodnoX, RUB + r * IVY + pocetak(r, "y") * slobodnoY, tez.x[c] / sx * slobodnoX, tez.y[r] / sy * slobodnoY ];
};
const cw0 = slobodnoX / 3, ch0 = slobodnoY / 3;
const slika = new OffscreenCanvas(SW, SH), x = slika.getContext("2d");
const videi = $$("#ekrani > *");
const ucitaj = src => {
const m = new Image;
m.src = src;
return m;
};
const posteri = D.sobe.map(s => ucitaj(s.vrsta === "podrum" ? "img/podrum-telefon.jpg" : s.vrsta === "zurka" ? D.zurke[0]?.slika || "img/zurka.jpg" : s.vrsta === "galerija" ? D.galerija[0][0] : `img/soba-${s.ekran}.jpg`));
const fanSlike = D.galerija.map(([src]) => ucitaj(src));
const sum = Array.from({
length: 5
}, () => {
const o = new OffscreenCanvas(160, 120), y = o.getContext("2d"), im = y.createImageData(160, 120);
for (let k = 0; k < im.data.length; k += 4) {
const v = Math.random() * 255;
im.data[k] = im.data[k + 1] = im.data[k + 2] = v;
im.data[k + 3] = 255;
}
y.putImageData(im, 0, 0);
return o;
});
const RED = [ 4, 0, 2, 6, 8, 1, 5, 7, 3 ];
let start = -1, pod = -1, kvar = null, sledeciKvar = 0, fokus = 0, prosliKadar = 0;
const UPALJENO = 3, stanje = Array.from({
length: 9
}, () => ({
on: false,
t: -1e9
}));
let sledecaSmena = 0;
const pali = sada => {
start = sada;
kvar = null;
stanje.forEach(s => {
s.on = false;
s.t = -1e9;
});
RED.slice(0, UPALJENO).forEach((i, n) => {
stanje[i].on = true;
stanje[i].t = sada + 350 + n * 420;
});
sledecaSmena = sada + 350 + UPALJENO * 420 + 1800;
};
const ukljuci = (i, sada) => {
if (!stanje[i].on) {
stanje[i].on = true;
stanje[i].t = sada;
}
};
const iskljuci = (i, sada) => {
if (stanje[i].on) {
stanje[i].on = false;
stanje[i].t = sada;
}
};
const smena = sada => {
if (start < 0 || sada < sledecaSmena) return;
sledecaSmena = sada + 1500 + Math.random() * 1700;
const upaljeni = stanje.map((s, i) => s.on && i !== pod ? i : -1).filter(i => i >= 0), ugaseni = stanje.map((s, i) => !s.on && i !== pod ? i : -1).filter(i => i >= 0);
const mesta = UPALJENO - (pod >= 0 ? 1 : 0), slucajan = a => a[Math.random() * a.length | 0];
if (upaljeni.length > mesta) return iskljuci(slucajan(upaljeni), sada);
if (upaljeni.length) iskljuci(slucajan(upaljeni), sada);
if (ugaseni.length && upaljeni.length <= mesta) ukljuci(slucajan(ugaseni), sada);
};
const pokrij = (m, X, Y, W, H, a = 1) => {
const mw = m.videoWidth || m.naturalWidth, mh = m.videoHeight || m.naturalHeight;
if (!mw || !mh) return false;
const r = Math.max(W / mw, H / mh), sw = W / r, sh = H / r;
x.globalAlpha = a;
x.drawImage(m, (mw - sw) / 2, (mh - sh) / 2, sw, sh, X, Y, W, H);
x.globalAlpha = 1;
return true;
};
const crtajSum = (X, Y, W, H, a = 1) => {
x.globalAlpha = a;
x.drawImage(sum[Math.random() * 5 | 0], Math.random() * 30, Math.random() * 20, 130, 100, X, Y, W, H);
x.globalAlpha = 1;
};
const cip = (t, X, Y, vel, poz, boja, tekstBoja = "#fff", tacka = null) => {
x.font = `800 ${vel}px Onest, sans-serif`;
const pad = vel * .55, tw = x.measureText(t).width + pad * 2 + (tacka ? vel * .9 : 0), h = vel * 1.55;
x.fillStyle = poz;
x.beginPath();
x.roundRect(X, Y, tw, h, vel * .3);
x.fill();
if (tacka) {
x.fillStyle = tacka;
x.beginPath();
x.arc(X + pad + vel * .3, Y + h / 2, vel * .3, 0, 7);
x.fill();
}
x.fillStyle = boja === "auto" ? tekstBoja : boja;
x.fillText(t, X + pad + (tacka ? vel * .9 : 0), Y + h / 2 + vel * .36);
return [ tw, h ];
};
const dok = s => {
if (!s.kad) return "USKORO";
const ms = new Date(s.kad) - Date.now();
if (ms <= 0) return "VEČERAS";
const d = ms / 864e5 | 0, h = ms / 36e5 % 24 | 0, m = ms / 6e4 % 60 | 0;
return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
};
function sadrzaj(i, X, Y, W, H, sada, vel) {
const s = D.sobe[i], v = videi[i];
if (s.vrsta === "galerija") {
const n = fanSlike.length, t = sada / 2600, k = Math.floor(t) % n, f = Math.min(1, t % 1 / .25);
if (!pokrij(fanSlike[(k + n - 1) % n], X, Y, W, H)) {
x.fillStyle = "#16101f";
x.fillRect(X, Y, W, H);
}
pokrij(fanSlike[k], X, Y, W, H, f);
} else if (s.vrsta === "zurka") {
const z = D.zurke[0];
x.save();
x.filter = "blur(14px) brightness(.5)";
pokrij(posteri[i], X - 20, Y - 20, W + 40, H + 40);
x.restore();
const m = posteri[i], mw = m.naturalWidth, mh = m.naturalHeight;
if (mw) {
const r = Math.min(W * .5 / mw, (H - 16) / mh), pw = mw * r, ph = mh * r;
x.drawImage(m, X + W - pw - 10, Y + (H - ph) / 2, pw, ph);
}
} else if (!(v?.tagName === "VIDEO" && v.readyState >= 2 && pokrij(v, X, Y, W, H))) {
if (!pokrij(posteri[i], X, Y, W, H)) {
x.fillStyle = "#16101f";
x.fillRect(X, Y, W, H);
}
}
if (s.vrsta === "podrum") {
const g = x.createLinearGradient(0, Y, 0, Y + H);
g.addColorStop(0, "rgba(0,30,10,.35)");
g.addColorStop(1, "rgba(0,30,10,.8)");
x.fillStyle = g;
x.fillRect(X, Y, W, H);
x.save();
x.font = `400 ${84 * vel}px "Mr Dafoe", cursive`;
x.textAlign = "center";
x.shadowColor = "#1fd660";
x.shadowBlur = 24 + 8 * Math.sin(sada / 240);
x.fillStyle = "#dcffe8";
x.fillText("Afterhours", X + W / 2, Y + H / 2 + 6 * vel);
x.restore();
x.save();
x.font = `800 ${30 * vel}px Onest, sans-serif`;
const t = "PATREON  18+", tw = x.measureText(t).width + 40 * vel;
x.fillStyle = "#39ff7a";
x.beginPath();
x.roundRect(X + W / 2 - tw / 2, Y + H - 66 * vel, tw, 46 * vel, 8 * vel);
x.fill();
x.fillStyle = "#021a0a";
x.textAlign = "center";
x.fillText(t, X + W / 2, Y + H - 33 * vel);
x.restore();
return;
}
const g = x.createLinearGradient(0, Y + H * .45, 0, Y + H);
g.addColorStop(0, "rgba(5,3,10,0)");
g.addColorStop(1, "rgba(5,3,10,.85)");
x.fillStyle = g;
x.fillRect(X, Y, W, H);
const m = 14 * vel, uzivo = s.stream && D.uzivo;
if (s.stream) cip(uzivo ? "UŽIVO" : "VIRALNO", X + m, Y + m, 40 * vel, uzivo ? "#e01414" : "rgba(8,4,14,.82)", "#fff", uzivo ? (sada / 700 | 0) % 2 ? "#fff" : "#ff9d9d" : "#ff9a1f"); else cip(s.ime.toUpperCase(), X + m, Y + m, 40 * vel, "rgba(8,4,14,.82)", "#fff");
if (s.stream) {
x.font = `800 ${46 * vel}px Onest, sans-serif`;
x.fillStyle = "#fff";
x.fillText("STREAM", X + m, Y + H - m - 36 * vel);
}
const pod2 = s.vrsta === "zurka" ? D.zurke[0]?.ime || "" : s.podnaslov;
if (s.vrsta === "zurka") {
x.font = `800 ${30 * vel}px Onest, sans-serif`;
x.fillStyle = "#fff";
x.fillText(pod2.toUpperCase(), X + m, Y + H - m - 52 * vel, W * .48);
x.font = `700 ${34 * vel}px "Chakra Petch", monospace`;
x.fillStyle = "#ffd84a";
x.fillText(dok(D.zurke[0] || {}), X + m, Y + H - m - 8 * vel, W * .5);
} else if (pod2) {
x.font = `700 ${26 * vel}px Onest, sans-serif`;
x.fillStyle = "rgba(255,255,255,.92)";
x.fillText(pod2, X + m, Y + H - m - 6 * vel, pod === i ? W * .5 : W - 2 * m);
}
}
function crtaj(sada) {
const dt = Math.min(100, sada - prosliKadar);
prosliKadar = sada;
const k = mirno.matches ? 1 : 1 - Math.exp(-dt / 110);
for (const o of [ "x", "y" ]) for (let j = 0; j < 3; j++) {
cilj[o][j] = pod < 0 ? 1 : j === (o === "x" ? pod % 3 : pod / 3 | 0) ? VELIKI : 1;
tez[o][j] += (cilj[o][j] - tez[o][j]) * k;
}
fokus += ((pod < 0 ? 0 : 1) - fokus) * k;
x.fillStyle = "#050407";
x.fillRect(0, 0, SW, SH);
if (pod >= 0 && start >= 0) ukljuci(pod, sada);
if (!mirno.matches) smena(sada);
if (!mirno.matches && sada > sledeciKvar && start >= 0 && sada > sledecaSmena - 1800) {
sledeciKvar = sada + 2200 + Math.random() * 3800;
kvar = {
i: Math.random() * 9 | 0,
do: sada + 140 + Math.random() * 360
};
}
for (let i = 0; i < 9; i++) {
const [X, Y, W, H] = celija(i), st = stanje[i], brzo = i === pod ? 2.2 : 1;
const p = mirno.matches ? RED.slice(0, UPALJENO).includes(i) || i === pod ? 9 : -1 : start < 0 || !st.on ? -1 : (sada - st.t) / 700 * brzo;
const vel = Math.max(.62, Math.min(1.3, Math.min(W / cw0, H / ch0)));
x.save();
x.beginPath();
x.rect(X, Y, W, H);
x.clip();
x.fillStyle = "#0b0910";
x.fillRect(X, Y, W, H);
if (p >= 0 && p < .18) {
const q = p / .18, lw = W * q;
x.fillStyle = "#fff";
x.shadowColor = "#fff";
x.shadowBlur = 18;
x.fillRect(X + (W - lw) / 2, Y + H / 2 - 1.5, lw, 3);
} else if (p >= .18 && p < .45) {
const q = (p - .18) / .27, lh = Math.max(3, H * q);
crtajSum(X, Y + (H - lh) / 2, W, lh);
x.fillStyle = `rgba(255,255,255,${.5 * (1 - q)})`;
x.fillRect(X, Y + (H - lh) / 2, W, lh);
} else if (p >= .45) {
sadrzaj(i, X, Y, W, H, sada, vel);
if (p < 1) crtajSum(X, Y, W, H, 1 - (p - .45) / .55);
} else if (!st.on && !mirno.matches && start >= 0) {
const q = (sada - st.t) / 520;
if (q < .55) crtajSum(X, Y, W, H, 1); else if (q < 1) {
const z = 1 - (q - .55) / .45, lh = Math.max(2, H * z * z);
x.fillStyle = "#fff";
x.shadowColor = "#fff";
x.shadowBlur = 14;
x.fillRect(X + W * (1 - z) * .3, Y + (H - lh) / 2, W * (1 - (1 - z) * .6), lh);
x.shadowBlur = 0;
} else if (Math.random() < .035) crtajSum(X, Y, W, H, .12);
}
if (kvar && kvar.i === i && sada < kvar.do && p >= 1 && st.on && i !== pod) {
crtajSum(X, Y, W, H, .85);
x.fillStyle = "rgba(255,255,255,.12)";
x.fillRect(X, Y + sada / 3 % H, W, 10);
}
if (pod === i && p >= .45 && D.sobe[i].link) {
const t = D.sobe[i].link[1].startsWith("#") ? "OTVORI ▶" : "GLEDAJ ▶";
x.font = `800 ${34 * vel}px Onest, sans-serif`;
const tw = x.measureText(t).width + 44 * vel, th = 58 * vel;
x.fillStyle = "#fff";
x.beginPath();
x.roundRect(X + W - tw - 18 * vel, Y + H - th - 18 * vel, tw, th, th / 2);
x.fill();
x.fillStyle = "#17130a";
x.textAlign = "center";
x.fillText(t, X + W - tw / 2 - 18 * vel, Y + H - th - 18 * vel + th * .66);
x.textAlign = "start";
}
x.restore();
}
}
const v2 = ekranTv.getContext("2d");
let zw = 0, zh = 0, linije = null;
const OKVIRI = [ "#1b1a1f", "#2a2622", "#121114", "#2f2d33", "#17151a", "#3a352c", "#1d1b20", "#26232a", "#141217" ];
const nacrtajEkran = sada => {
const r = ekranTv.getBoundingClientRect(), dp = Math.min(1.5, devicePixelRatio || 1), w = Math.round(r.width * dp), h = Math.round(r.height * dp);
if (!w || !h) return;
if (w !== zw || h !== zh) {
ekranTv.width = zw = w;
ekranTv.height = zh = h;
linije = document.createElement("canvas");
linije.width = linije.height = 4;
const o = linije.getContext("2d");
o.fillStyle = "rgba(0,0,0,.22)";
o.fillRect(0, 0, 4, 1);
o.fillRect(0, 2, 4, 1);
}
const v = v2, k = w / SW;
v.setTransform(1, 0, 0, 1, 0, 0);
v.clearRect(0, 0, w, h);
v.scale(k, k);
const C = Array.from({
length: 9
}, (_, i) => celija(i)), sr = i => [ C[i][0] + C[i][2] / 2, C[i][1] + C[i][3] / 2 ];
const pat = v.createPattern(linije, "repeat"), b = OK;
for (let i = 0; i < 9; i++) {
const [X, Y, W, H] = C[i], izab = i === pod, ox = X - b, oy = Y - b, ow = W + b * 2, oh = H + b * 2.6;
v.shadowColor = "rgba(90,50,0,.45)";
v.shadowBlur = 14;
v.shadowOffsetY = 6;
const g = v.createLinearGradient(0, oy, 0, oy + oh);
g.addColorStop(0, "#4a464f");
g.addColorStop(.05, OKVIRI[i]);
g.addColorStop(1, "#0a090c");
v.fillStyle = g;
v.beginPath();
v.roundRect(ox, oy, ow, oh, b * .9);
v.fill();
v.shadowColor = "transparent";
v.drawImage(slika, X, Y, W, H, X, Y, W, H);
v.fillStyle = pat;
v.fillRect(X, Y, W, H);
const st = v.createLinearGradient(X, Y, X + W * .6, Y + H);
st.addColorStop(0, "rgba(255,255,255,.12)");
st.addColorStop(.35, "rgba(255,255,255,0)");
v.fillStyle = st;
v.fillRect(X, Y, W, H);
if (pod >= 0 && !izab) {
v.fillStyle = `rgba(6,4,10,${.55 * fokus})`;
v.fillRect(ox, oy, ow, oh);
}
if (izab) {
v.strokeStyle = "#fff3b0";
v.lineWidth = 3;
v.shadowColor = "#ffd84a";
v.shadowBlur = 24;
v.beginPath();
v.roundRect(ox - 1, oy - 1, ow + 2, oh + 2, b);
v.stroke();
v.shadowColor = "transparent";
}
const uz = D.sobe[i].stream && D.uzivo;
v.fillStyle = uz ? (sada / 600 | 0) % 2 ? "#ff2a2a" : "#7a0d0d" : !stanje[i].on && start >= 0 ? "#8a2a1e" : izab ? "#5dff95" : "#2f9e55";
v.beginPath();
v.arc(ox + ow - b * 1.4, oy + oh - b * .8, 2.6, 0, 7);
v.fill();
v.fillStyle = "rgba(255,255,255,.3)";
v.font = "700 8px Onest, sans-serif";
v.textAlign = "center";
v.fillText(`CH ${i + 1}`, X + W / 2, oy + oh - b * .55);
v.textAlign = "start";
}
};
const kanalNa = (cx, cy) => {
const r = ekranTv.getBoundingClientRect(), px = (cx - r.left) / r.width * SW, py = (cy - r.top) / r.height * SH, b = RAZ / 2 + OK;
for (let i = 0; i < 9; i++) {
const [X, Y, W, H] = celija(i);
if (px >= X - b && px <= X + W + b && py >= Y - b && py <= Y + H + b) return i;
}
return -1;
};
$("#kanali").innerHTML = D.sobe.map((s, i) => {
const st = `left:${i % 3 * 33.33}%;top:${(i / 3 | 0) * 33.33}%;width:33.33%;height:33.33%`;
return s.vrsta !== "video" ? `<a href="${s.vrsta === "podrum" ? "#podrum" : s.link[1]}" class="kanal" data-i="${i}" style="${st}" aria-label="Kanal ${i + 1}: ${s.ime}"></a>` : `<button type="button" class="kanal" data-i="${i}" style="${st}" aria-label="Kanal ${i + 1}: ${s.ime}"></button>`;
}).join("");
const kanalDugmad = $$(".kanal");
const pokazi = i => {
if (i === pod) return;
pod = i;
if (i >= 0) opisSobe(i);
};
kanalDugmad.forEach(b => {
const i = +b.dataset.i;
b.addEventListener("focus", () => pokazi(i));
b.addEventListener("blur", () => pokazi(-1));
if (b.tagName === "BUTTON") b.addEventListener("click", () => otvoriSobu(i));
});
let prst = false;
$("#kanali").addEventListener("pointermove", e => {
if (e.pointerType === "mouse") pokazi(kanalNa(e.clientX, e.clientY));
});
$("#kanali").addEventListener("pointerleave", e => {
if (e.pointerType === "mouse") pokazi(-1);
});
$("#kanali").addEventListener("pointerdown", e => {
prst = e.pointerType !== "mouse";
});
$("#kanali").addEventListener("click", e => {
if (e.target !== $("#kanali")) return;
const i = kanalNa(e.clientX, e.clientY);
if (i < 0) return;
if (prst && pod !== i) {
pokazi(i);
return;
}
kanalDugmad[i].click();
});
opisSobe(4);
let uVidu = false;
new IntersectionObserver(([e]) => {
uVidu = e.isIntersecting;
}, {
threshold: .45
}).observe(kuca);
document.addEventListener("karta:stigla", e => {
if (e.detail.karta.id !== "house") {
start = -1;
pod = -1;
}
});
let proslo = 0;
window.Televizori = sada => {
const vidi = Okret.sad.id === "house" || Okret.ide && (Okret.ide.a?.id === "house" || Okret.ide.b?.id === "house");
if (!vidi || sada - proslo < 30) return;
proslo = sada;
if (start < 0 && uVidu && Okret.sad.id === "house") pali(sada);
crtaj(sada);
nacrtajEkran(sada);
};
}

const BOJA = {
pocetak: "#b98be0",
label: "#b06cf0",
zurke: "#c38bff",
festival: "#9a4dff",
galerija: "#ff9a1f",
house: "#ffc928",
podrum: "#39ff7a",
shop: "#ff7ad9",
xp: "#d6ff3c",
kraj: "#b98be0"
};

document.addEventListener("karta:krece", e => {
const id = e.detail.ka.id;
document.documentElement.style.setProperty("--boja", BOJA[id]);
document.documentElement.dataset.karta = id;
$$("#dok a").forEach(a => a.hash === "#" + id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
});

document.addEventListener("karta:polazi", e => {
const b = $("#bina").style;
b.setProperty("--g1", BOJA[e.detail.a.id]);
b.setProperty("--g2", BOJA[e.detail.b.id]);
$$("#tocak video").forEach(v => {
if (v.classList.contains("hero-dron")) return;
v.pause();
utisaj(v);
});
});

document.addEventListener("karta:polazi", () => $$("#tocak video").forEach(v => {
if (!v.paused && !v.classList.contains("hero-dron")) v.pause();
}));

document.addEventListener("karta:stigla", e => {
if (!document.querySelector("dialog[open]")) pustiVideo(e.detail.karta);
if (!e.detail.nova) return;
if (e.detail.karta !== poc) izaberi(null);
try {
history.replaceState(null, "", "#" + e.detail.karta.id);
} catch {}
});

document.addEventListener("click", e => {
const a = e.target.closest('a[href^="#"]');
if (a) {
e.preventDefault();
Okret.idi(a.hash.slice(1));
}
});

$$('a[href^="http"]').forEach(a => {
a.target = "_blank";
a.rel = "noopener noreferrer";
});

function uvod() {
const u = $("#uvod"), dok = $("#dok"), slot = $(".dok-logo svg");
const kraj = () => {
u.remove();
document.body.classList.remove("pre-uvoda");
};
if (mirno.matches || location.hash && location.hash !== "#pocetak") return kraj();
const z = $("svg", u), putevi = $$("path", u), preskoci = new AbortController;
putevi.forEach((p, i) => p.animate([ {
strokeDashoffset: 1
}, {
strokeDashoffset: 0
} ], {
duration: 620,
delay: 120 + i * 130,
easing: "cubic-bezier(.6,0,.2,1)",
fill: "both"
}));
$("g", u).animate([ {
fillOpacity: 0
}, {
fillOpacity: .9,
offset: .25
}, {
fillOpacity: .15,
offset: .45
}, {
fillOpacity: 1
} ], {
duration: 420,
delay: 1120,
fill: "both"
});
let krenuo = false;
const leti = () => {
if (krenuo) return;
krenuo = true;
preskoci.abort();
const a = z.getBoundingClientRect(), b = slot.getBoundingClientRect(), d = dok.getBoundingClientRect();
const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), s = b.height / (a.height * 663 / 703);
const l = b.left + b.width / 2 - d.left, r = d.width - l;
u.classList.add("leti");
const let1 = z.animate([ {
transform: "none"
}, {
transform: "translateY(-26px) scale(1.06)",
offset: .3,
easing: "cubic-bezier(.7,0,.9,.4)"
}, {
transform: `translate(${dx}px,${dy}px) scale(${s})`
} ], {
duration: 760,
easing: "ease-out",
fill: "both"
});
let1.finished.then(() => {
document.body.classList.remove("pre-uvoda");
dok.animate([ {
clipPath: `inset(0 ${r - 22}px 0 ${l - 22}px round 99px)`,
opacity: 1
}, {
clipPath: "inset(-20px -20px -20px -20px round 99px)"
} ], {
duration: 620,
easing: "cubic-bezier(.2,.8,.2,1)"
});
$$("#dok .dok-logo span, #dok .dok-meni, #dok-linkovi a").forEach((x, i) => x.animate([ {
opacity: 0,
transform: "translateX(-14px)"
}, {
opacity: 1,
transform: "none"
} ], {
duration: 420,
delay: 80 + i * 45,
easing: "cubic-bezier(.2,1,.4,1)",
fill: "backwards"
}));
u.remove();
});
};
addEventListener("pointerdown", leti, {
signal: preskoci.signal
});
addEventListener("wheel", leti, {
signal: preskoci.signal
});
addEventListener("keydown", leti, {
signal: preskoci.signal
});
setTimeout(leti, 1680);
}

crtajXp();

sacuvajKorpu();

document.fonts.ready.then(() => {
const id = location.hash.slice(1);
Okret.odmah(Okret.karte.some(k => k.id === id) ? id : "pocetak");
uvod();
});

{
let pre = scrollY;
const gore = [ $(".vrh"), $("#dok") ], mb = $("#dok-meni");
const zatvoriMeni = () => {
mb.setAttribute("aria-expanded", "false");
$("#dok").classList.remove("otvoren");
};
mb.addEventListener("click", () => {
const o = mb.getAttribute("aria-expanded") !== "true";
mb.setAttribute("aria-expanded", o);
$("#dok").classList.toggle("otvoren", o);
});
$$("#dok-linkovi a, .dok-logo").forEach(a => a.addEventListener("click", zatvoriMeni));
addEventListener("keydown", e => {
if (e.key === "Escape") zatvoriMeni();
});
addEventListener("scroll", () => {
const d = scrollY - pre;
if (Math.abs(d) < 6) return;
if ($("#dok").classList.contains("otvoren")) {
pre = scrollY;
return;
}
gore.forEach(g => g.classList.toggle("sklonjen", d > 0 && innerWidth < 981));
pre = scrollY;
}, {
passive: true
});
document.addEventListener("karta:stigla", () => {
pre = scrollY;
gore.forEach(g => g.classList.remove("sklonjen"));
});
}

$$("#tocak video").forEach(v => gledaj.observe(v));

addEventListener("load", () => {
const sve = [ ...document.images ];
let i = 0;
const dalje = () => {
if (i >= sve.length) return;
const im = sve[i++];
(im.complete && im.naturalWidth ? im.decode() : Promise.resolve()).catch(() => {}).finally(() => (window.requestIdleCallback || setTimeout)(dalje));
};
setTimeout(dalje, 300);
});

{
const v = document.querySelector(".hero-dron");
if (v) {
v.src = matchMedia("(max-aspect-ratio: 4/5)").matches ? v.dataset.usko : v.dataset.siroko;
v.loop = true;
v.addEventListener("playing", () => v.classList.add("ide"), {
once: true
});
const KARTE = [ ...document.querySelectorAll(".karta") ], BLIZU = 3;
const drzi = k => {
const i = KARTE.indexOf(k);
if (i < 0) return;
if (i <= BLIZU && !document.hidden && !document.querySelector("dialog[open]")) {
if (v.paused) v.play().catch(() => {});
} else if (!v.paused) v.pause();
};
const sada = () => document.querySelector(".karta.aktivna") || KARTE[0];
document.addEventListener("karta:krece", e => {
const i = KARTE.indexOf(e.detail.ka);
if (i >= 0 && i <= BLIZU) drzi(e.detail.ka);
});
document.addEventListener("karta:stigla", e => drzi(e.detail.karta));
document.addEventListener("visibilitychange", () => drzi(sada()));
v.addEventListener("pause", () => setTimeout(() => {
if (v.paused && !document.querySelector("dialog[open]")) drzi(sada());
}, 300));
addEventListener("close", () => drzi(sada()), true);
drzi(sada());
}
}
const D = window.LOWLIFE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [ ...r.querySelectorAll(s) ];

const KOREN = window.JAVNO ? "" : "../", IMG = p => KOREN + p;

const IG = "https://www.instagram.com/lowlifepartylife/";

const yt = id => `https://www.youtube.com/watch?v=${id}`;

const znak = (k = "") => `<svg class="${k}" viewBox="0 0 438 663" aria-hidden="true"><use href="#znak"/></svg>`;

const katanac = '<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#katanac"/></svg>';

const strel = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

const IZ = {
poz: "ac",
onama: "a",
label: "c",
vila: "b",
afterhours: "b"
};

const SEKCIJE = [ "onama", "label", "zurke", "vila", "festival", "afterhours" ];

const LINKOVI = [ [ "#label", "Label" ], [ "#festival", "Festival" ], [ "#zurke", "Žurke" ], [ "#afterhours", "The Vault", "ah" ] ];

function crtajNav() {
const linkovi = LINKOVI.map(([h, t, k]) => `<a href="${h}"${k ? ` class="${k}"` : ""}>${t}</a>`).join("");
const vise = `<div class="n-vise-wrap"><button class="n-vise" type="button" aria-expanded="false" aria-haspopup="true" data-vise>Otkrij više${strel}</button>\n    <div class="vise-meni"><ul><li><button type="button" data-app>Low Life app<small>Dolazi uskoro</small></button></li><li><a href="#o-nama">O nama<small>Ko smo i šta radimo</small></a></li></ul></div></div>`;
$("#nav").innerHTML = `<div class="n-red"><div class="n-pil"><a class="n-logo" href="#pocetak" aria-label="Low Life, na vrh">${znak()}Low Life</a><nav class="n-linkovi" aria-label="Glavni meni">${linkovi}${vise}</nav></div>\n    <div class="n-desno"><button class="n-jezik" type="button" data-jezik aria-label="Promeni jezik / Change language"><b data-j="sr">SR</b> / <b data-j="en">EN</b></button><button class="n-burger" type="button" aria-label="Otvori meni" data-tel><span></span></button></div></div>`;
$("#tel-meni").innerHTML = `<button class="vise-zatvori" type="button" aria-label="Zatvori meni" data-zatvori-tel>✕</button>${LINKOVI.map(([h, t, k]) => `<a href="${h}"${k ? ` class="${k}"` : ""} data-zatvori-tel>${t}</a>`).join("")}\n    <p class="mali">Otkrij više</p><button class="t" type="button" data-app>Low Life app</button><a href="#o-nama" data-zatvori-tel>O nama</a><button class="n-jezik tel-jezik" type="button" data-jezik><b data-j="sr">SR</b> / <b data-j="en">EN</b></button>`;
}

{
let pre = scrollY, gore = 0;
addEventListener("scroll", () => {
const y = scrollY, n = $("#nav"), d = y - pre;
pre = y;
if (y < 80) {
n.classList.remove("skriven");
gore = 0;
return;
}
if ($(".n-vise-wrap.otv") || $("#tel-meni.otv")) return;
if (d > 0) {
gore = 0;
if (y > 160) n.classList.add("skriven");
} else {
gore -= d;
if (gore > 50) n.classList.remove("skriven");
}
}, {
passive: true
});
document.addEventListener("focusin", e => {
if (e.target.closest("#nav")) $("#nav").classList.remove("skriven");
});
}

document.addEventListener("click", e => {
const t = e.target;
const v = t.closest("[data-vise]");
if (v) {
const w = v.parentElement, o = !w.classList.contains("otv");
w.classList.toggle("otv", o);
v.setAttribute("aria-expanded", o);
return;
}
if (!t.closest(".n-vise-wrap")) $$(".n-vise-wrap.otv").forEach(w => {
w.classList.remove("otv");
$("[data-vise]", w).setAttribute("aria-expanded", false);
});
if (t.closest("[data-app]")) {
$("#tel-meni").classList.remove("otv");
$$(".n-vise-wrap.otv").forEach(w => w.classList.remove("otv"));
return $("#app").showModal();
}
if (t.closest("[data-zatvori]")) return t.closest("dialog").close();
if (t.closest("[data-tel]")) $("#tel-meni").classList.add("otv");
if (t.closest("[data-zatvori-tel]")) $("#tel-meni").classList.remove("otv");
});

addEventListener("keydown", e => {
if (e.key === "Escape") {
$("#tel-meni").classList.remove("otv");
$$(".n-vise-wrap.otv").forEach(w => w.classList.remove("otv"));
}
});

function crtajHero() {
$("#pocetak").innerHTML = `<div class="pozadina"><video class="hvid" muted loop playsinline autoplay preload="auto" poster="${IMG("img/hero-wide.jpg")}" aria-hidden="true"></video></div>\n    <div class="siroko u"><div class="fx"><span class="h-lok">Knežev arsenal, Kragujevac</span><h1 class="h-naslov">Lowlife</h1><p class="h-pod">Ozbiljna muzika, neozbiljna ekipa. Label, žurke i festival iz Kragujevca.</p>\n    <div class="dugmad"><a class="dugme" href="${IG}" target="_blank" rel="noopener">Prati najave</a><a class="dugme sporedno" href="#festival">Festival 2027</a></div></div>\n    <aside class="h-sledece fx"><span class="mali zv">Sledeće</span><div><h3>Festival 2027</h3><p>Runda III · Knežev arsenal, Kragujevac<br>Datum i karte uskoro.</p></div><a class="dugme" href="#festival">Vidi festival</a></aside></div>`;
const v = $(".hvid");
v.src = IMG(matchMedia("(max-aspect-ratio: 4/5)").matches ? "video/hero-film-tel.mp4" : "video/hero-film.mp4");
v.muted = true;
v.play().catch(() => {});
}

const izjava = `<h2 class="on2-izjava">Mi smo <em>Low Life.</em></h2>`;

const onTekst = `<div class="on2-tekst"><p>Low Life je ekipa iz Kragujevca. Muzika, žurke, festival i YouTube.</p><p>Počeli smo 2023. jednom Halloween žurkom za ortake. Ljudi su dolazili sve više, pa smo 2025. napravili prvi festival u Kneževom arsenalu. Na drugi je došlo mnogo više ljudi nego što smo očekivali. Sad spremamo treći.</p></div>`;

const stubovi = `<div class="stubovi">${[ [ "#label", "Label", "Muzika sa artistima. Sve ide na YouTube kanal Lowlife Label." ], [ "#zurke", "Žurke", "Tu je počelo. Noći u Kragujevcu između dva festivala." ], [ "#festival", "Festival", "Dve noći u Kneževom arsenalu. Treća runda stiže 2027." ], [ "#giveaway", "Giveaway", "Žurke na koje ne može da se kupi karta. Sve se snima za YouTube." ] ].map(([h, n, t]) => `<a href="${h}" class="fx"><b>${n}</b><span>${t}</span></a>`).join("")}</div>`;

const brojke = `<div class="brojke"><div><b>2023</b><span>prva žurka</span></div><div><b>10</b><span>žurki</span></div><div><b>2</b><span>festivala</span></div><div><b>50+</b><span>izvođača*</span></div></div>`;

const film = (n, s, p, nat) => `<div class="film2" data-film><video src="${IMG(s)}" poster="${IMG(p)}" muted loop playsinline preload="none"></video><button class="zvuk" type="button" data-zvuk>Zvuk</button><div class="oz"><b>${nat}</b><span class="igraj"></span></div></div>`;

const ONAMA = () => `<div class="on-znak" aria-hidden="true">${znak()}</div><div class="omot"><div class="on2-a"><div class="fx"><span class="oznaka">O nama</span>${izjava}${onTekst}${brojke}</div><div class="filmovi fx">${film(1, "video/dan1.mp4", "img/dan1.jpg", "Aftermovie<br>dan 1")}${film(2, "video/dan2.mp4", "img/dan2.jpg", "Aftermovie<br>dan 2")}</div></div>${stubovi}</div>`;

document.addEventListener("click", e => {
const z = e.target.closest("[data-zvuk]");
if (z) {
const v = $("video", z.closest("[data-film]"));
v.muted = !v.muted;
z.textContent = v.muted ? "Zvuk" : "Bez zvuka";
return;
}
const f = e.target.closest("[data-film]");
if (f) {
const v = $("video", f);
if (v.paused) {
$$("[data-film] video").forEach(x => {
if (x !== v) {
x.pause();
x.closest("[data-film]").classList.remove("ide");
}
});
v.play();
f.classList.add("ide");
} else {
v.pause();
f.classList.remove("ide");
}
return;
}
});

const izdanje = a => a.ime === "Steffan" ? [ "Vremelov’", "Album · 10 pesama · 2026", "#c8232c" ] : [ "Showtime", "Singl i spot · 2026", "#2a6bff" ];

const neonLabel = k => `<img class="${k}" src="${IMG("img/label-logo-neon.png")}" alt="">`;

const LABEL = () => `<div class="neon neon-label" aria-hidden="true">${neonLabel("n1")}${neonLabel("n2")}${neonLabel("n3")}</div><div class="omot sjaj-c"><div class="glava fx"><div><span class="oznaka">Lowlife Label</span><h2 class="naslov">Naši artisti</h2><p class="uvodni">Pravimo muziku sa artistima i izbacujemo je na YouTube kanalu Lowlife Label.</p></div><a class="dugme sporedno" href="https://www.youtube.com/@lowlifelabel" target="_blank" rel="noopener">YouTube kanal</a></div>\n  <div class="lab2-panel fx"><div class="l-izd">${D.roster.map(a => {
const [n, m, boja] = izdanje(a), p = a.pesme;
return `<article style="--boja-omota:${boja}"><div class="omot-okvir"><img class="omot-sl" src="${IMG("img/omot-" + a.omot + ".jpg")}" alt="Omot: ${n}" loading="lazy"></div><div><h3>${n}</h3><p class="ko ime">${a.ime}</p><p>${m}</p><div class="pesme">${p.slice(0, 5).map(s => `<span class="cip">${s[0]}</span>`).join("")}${p.length > 5 ? `<span class="cip">+${p.length - 5}</span>` : ""}</div></div><a class="dugme" href="${yt(p[0][2])}" target="_blank" rel="noopener">${a.dugme}</a></article>`;
}).join("")}</div></div></div>`;

const PROSLE = D.zurke.slice(1), PRVIH = 5;

const ZURKE = () => `<div class="omot"><div class="glava fx"><div><span class="oznaka">Žurke · Kragujevac</span><h2 class="naslov">Low Life žurke</h2><p class="uvodni">Tu smo krenuli. Line-up, lokacija i upad prvo idu na Instagram.</p></div><a class="dugme sporedno" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>\n  <div class="z2" style="--n:${PRVIH}"><div class="z2-levo fx"><ul class="z2-lista">${PROSLE.map((z, i) => `<li${i >= PRVIH ? ' class="z2-skr" hidden' : ""}><button type="button" data-z="${i}" class="${i ? "" : "on"}"><span class="str" aria-hidden="true"></span><img class="z2-mini" src="${IMG(z.slika)}" alt="" loading="lazy"><span class="zn">${z.ime}</span><span class="mesto">${z.tekst}</span></button></li>`).join("")}</ul>\n  ${PROSLE.length > PRVIH ? `<button class="z2-jos" type="button" data-zjos aria-expanded="false">Vidi još <span>(${PROSLE.length - PRVIH})</span>${strel}</button>` : ""}</div>\n  <div class="z2-pregled fx" aria-hidden="true">${PROSLE.map((z, i) => `<img src="${IMG(z.slika)}" alt="" loading="lazy" class="${i ? "" : "on"}" data-zs="${i}">`).join("")}<div class="natpis"><b id="z2-ime">${PROSLE[0].ime}</b><span id="z2-dat">${PROSLE[0].datum}</span></div></div></div></div>`;

const zPokazi = i => {
$$("[data-zs]").forEach(x => x.classList.toggle("on", x.dataset.zs === i));
$$("[data-z]").forEach(x => x.classList.toggle("on", x.dataset.z === i));
const z = PROSLE[+i];
$("#z2-ime").textContent = z.ime;
$("#z2-dat").textContent = z.datum;
};

document.addEventListener("mouseover", e => {
const b = e.target.closest("[data-z]");
if (b) zPokazi(b.dataset.z);
});

document.addEventListener("focusin", e => {
const b = e.target.closest("[data-z]");
if (b) zPokazi(b.dataset.z);
});

document.addEventListener("click", e => {
const b = e.target.closest("[data-zjos]");
if (!b) return;
const z = b.closest(".z2"), otv = b.getAttribute("aria-expanded") !== "true";
$$(".z2-skr", z).forEach(li => li.hidden = !otv);
z.style.setProperty("--n", otv ? PROSLE.length : PRVIH);
b.setAttribute("aria-expanded", otv);
b.firstChild.textContent = otv ? "Prikaži manje " : "Vidi još ";
$("span", b).hidden = otv;
if (!otv && +$("[data-z].on")?.dataset.z >= PRVIH) zPokazi("0");
});

const G = D.zurke[0];

const vilaTekst = `<span class="oznaka">Giveaway · vila</span><h2 class="naslov">Karta se ne kupuje</h2><p class="uvodni">Povremeno bacimo žurku na koju se ulazi samo preko giveaway-a. Poslednja je bila u vili: influenseri, artisti, mi i pobednici giveaway-a. Sve je snimljeno i izlazi na YouTube.</p>`;

const koraci = `<ol class="vila-koraci"><li><span><b>Zaprati</b> @lowlifepartylife</span></li><li><span><b>Odradi zadatke</b> iz giveaway objave</span></li><li><span><b>Čekaj poruku.</b> Dobitnici dobijaju sve detalje</span></li></ol>`;

const kutija = (s, alt = "", k = "") => `<figure class="kutija ${k}"><img src="${IMG(s)}" alt="${alt}" loading="lazy"></figure>`;

const VILA = () => `<div class="omot vila-b vila2"><div class="vila-glava"><div class="vila-tekst fx">${vilaTekst}${koraci}</div><div class="platno fx" style="--sl:url('${IMG("img/vila/platno.jpg")}')"><span class="vila-zn">Giveaway žurka u vili</span><div class="play"><span class="yt"></span><b>Video iz vile</b><span class="mali">Uskoro na YouTube*</span></div></div></div>\n  <div class="vila-foto fx">${[ 1, 2, 3, 4, 5, 6, 7, 8 ].map(i => kutija(`img/vila/v${i}.jpg`, "Giveaway žurka u vili")).join("")}</div></div>`;

let MAPA = "";

const IMENA = Object.fromEntries([ ...D.lineup26, ...D.ispodNule.flatMap(d => d[1]) ].map(([k, n]) => [ k, n ]));

const MALI = [ "cunami", "surreal", "thcf", "2soma", "popovska", "maraya", "hopsi", "tanatos", "momica", "nuevo", "djsara", "ourmoney", "29" ];

const silueta = '<svg viewBox="0 0 100 125" aria-hidden="true"><circle cx="50" cy="42" r="20"/><path d="M12 125c0-26 17-44 38-44s38 18 38 44z"/></svg>';

const KART = (src, ime, kl = "") => `<figure class="kutija lu-k ${kl}"><img src="${IMG(src)}" alt="${ime}" loading="lazy"></figure>`;

const LU = {
2027: `<div class="f-lineup">${[ 1, 2, 3, 4, 5, 6 ].map(() => `<figure class="kutija lin-kart"><div class="lin-sl">${silueta}</div><figcaption><b>Uskoro</b><span class="mali">Još imena stiže</span></figcaption></figure>`).join("")}</div>`,
2026: `<p class="lu-bina">Main stage</p><div class="lu-mreza lu-velike">${D.lineup26.map(([k, n]) => KART("img/kartice/26/" + k + ".jpg?v=2", n)).join("")}</div>\n    <p class="lu-bina">Ispod nule stage</p><button class="lu-otvori" type="button" aria-expanded="false" aria-controls="lu-in"><span>Prikaži ko je nastupao</span><span>Sakrij</span><i aria-hidden="true"></i></button>\n    <div class="lu-in" id="lu-in" hidden>${D.ispodNule.map(([dan, l]) => `<div class="lu-red"><p class="lu-dan">${dan}<span>${l.length} artista</span></p><div class="lu-tw"><button class="lu-str lu-str-l" type="button" aria-label="Nazad" hidden><i></i></button><div class="lu-male lu-tr">${l.map(([k, n]) => KART("img/ispodnule/" + k + ".jpg", n)).join("")}</div><button class="lu-str lu-str-d" type="button" aria-label="Dalje"><i></i></button></div></div>`).join("")}</div>`,
2025: D.fest25.map(([dan, kad, l]) => `<p class="lu-bina">${dan}<span>${kad}</span></p><div class="lu-mreza lu-25">${l.map(([k, n, h]) => KART("img/kartice/25/" + k + ".jpg", n, h ? "hl" : "")).join("")}</div>`).join("")
};

const FEST = () => `<div class="neon neon-fest" aria-hidden="true">${znak("n1")}${znak("n2")}</div><div class="omot">\n  <div class="f-deo1">\n  <div class="f-centar fx"><span class="oznaka">Line-up</span><h2 class="naslov">Dve noći u Arsenalu</h2><p class="uvodni">Dve godine zaredom, dve noći u avgustu, od 20h do 5h. Imena za treću rundu puštamo jedno po jedno.</p>\n  <div class="lu-tabovi" role="tablist" aria-label="Line-up po godinama">${[ "2027", "2026", "2025" ].map((g, i) => `<button type="button" role="tab" data-lu="${g}" aria-selected="${!i}">${g}</button>`).join("")}</div></div>\n  ${[ "2027", "2026", "2025" ].map((g, i) => `<div class="lu-panel fx" role="tabpanel" data-lu-p="${g}"${i ? " hidden" : ""}>${LU[g]}</div>`).join("")}\n  </div>\n  <div class="f-deo2"><div class="f2-poz" aria-hidden="true"><i style="background-image:url('${IMG("img/fest-bina.jpg")}')"></i></div>${znak("n3 f2-neon")}${znak("n4 f2-neon")}\n  <div class="f-mapa-red">\n  <div class="f-mapa-info fx"><span class="oznaka">Mapa festivala</span><h2 class="naslov">Gde je šta</h2><p class="uvodni">Sve je u Kneževom arsenalu. Klikni ili pređi preko naziva na mapi da vidiš gde je šta.</p>\n  <div class="f-uzrast"><b class="br">14+</b><p><strong>Uzrast.</strong> Na festival se ulazi sa najmanje 14 godina. Od 14 do 18 samo uz roditelja ili staratelja, koji takođe kupuje kartu.</p></div></div>\n  <div class="f-mapa fx">${MAPA || "<p>Mapa se učitava…</p>"}</div></div>\n  <div class="f-centar f-centar-m fx"><span class="oznaka">Iz Arsenala</span><h2 class="naslov">Artisti koji su nastupali kod nas</h2></div>\n  <div class="f-bina fx">${D.bina.map(([s, n]) => [ s.replace("roster/bina-corona-rimski.jpg", "momenti/corona-rimski/f2.jpg"), n ]).map(([s, n]) => `<figure class="kutija"><img src="${IMG(s)}" alt="${n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join("")}</div>\n  <div class="f-mali fx">${MALI.map(k => `<figure class="kutija" tabindex="0"><img src="${IMG("img/fest26/" + k + ".jpg")}" alt="${IMENA[k]}" loading="lazy"><figcaption>${IMENA[k]}</figcaption></figure>`).join("")}</div>\n  <div class="f-komentari fx">${D.komentari.slice(0, 5).map(([t, g]) => `<figure><blockquote>${t}</blockquote><figcaption>YouTube, ${g}</figcaption></figure>`).join("")}</div></div></div>`;

const luStanje = tr => {
const w = tr.parentElement, kraj = tr.scrollWidth - tr.clientWidth;
w.querySelector(".lu-str-l").hidden = tr.scrollLeft < 4;
w.querySelector(".lu-str-d").hidden = tr.scrollLeft > kraj - 4;
w.classList.toggle("na-pocetku", tr.scrollLeft < 4);
w.classList.toggle("na-kraju", tr.scrollLeft > kraj - 4);
};

document.addEventListener("scroll", e => {
if (e.target.classList && e.target.classList.contains("lu-tr")) luStanje(e.target);
}, true);

addEventListener("resize", () => $$(".lu-tr").forEach(luStanje));

document.addEventListener("click", e => {
const st = e.target.closest(".lu-str");
if (st) {
const tr = st.parentElement.querySelector(".lu-tr"), k = tr.querySelector(".lu-k"), korak = k ? (k.getBoundingClientRect().width + 10) * Math.max(1, Math.floor(tr.clientWidth / (k.getBoundingClientRect().width + 10)) - 1) : tr.clientWidth * .8;
tr.scrollBy({
left: st.classList.contains("lu-str-l") ? -korak : korak,
behavior: "smooth"
});
return;
}
});

document.addEventListener("click", e => {
const o = e.target.closest(".lu-otvori");
if (o) {
const p = $("#lu-in"), otv = o.getAttribute("aria-expanded") !== "true";
o.setAttribute("aria-expanded", otv);
p.hidden = !otv;
if (otv) {
p.classList.add("vid");
$$(".lu-tr", p).forEach(luStanje);
}
return;
}
const b = e.target.closest("[data-lu]");
if (!b) return;
const f = b.closest("#festival");
$$("[data-lu]", f).forEach(x => x.setAttribute("aria-selected", x === b));
$$("[data-lu-p]", f).forEach(p => {
p.hidden = p.dataset.luP !== b.dataset.lu;
if (!p.hidden) p.classList.add("vid");
});
});

function mapaJS() {
const fig = $("#mapa3d");
if (!fig) return;
const oz = $(".m3-oz", fig), IDX = Object.fromEntries(fig.dataset.idx.split(",").map(x => {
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
crtaj(k);
fig.classList.toggle("ima", !!k);
$$("li", oz).forEach(l => {
l.classList.toggle("on", l.dataset.k === k);
l.setAttribute("aria-pressed", l.dataset.k === prikvacen);
});
};
oz.removeAttribute("aria-hidden");
oz.setAttribute("aria-label", "Delovi festivala");
$$("li", oz).forEach(l => {
l.tabIndex = 0;
l.setAttribute("role", "button");
l.setAttribute("aria-pressed", "false");
});
const li = e => e.target.closest && e.target.closest(".m3-oz li");
oz.addEventListener("mouseover", e => {
const l = li(e);
if (l) pali(l.dataset.k);
});
oz.addEventListener("mouseout", e => {
if (li(e) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".m3-oz li"))) pali(prikvacen);
});
oz.addEventListener("focusin", e => {
const l = li(e);
if (l) pali(l.dataset.k);
});
oz.addEventListener("focusout", () => pali(prikvacen));
fig.addEventListener("click", e => {
const l = li(e);
prikvacen = l && prikvacen !== l.dataset.k ? l.dataset.k : null;
aktivan = undefined;
pali(prikvacen || (l && matchMedia("(hover: hover)").matches ? l.dataset.k : null));
});
oz.addEventListener("keydown", e => {
const l = li(e);
if (l && (e.key === "Enter" || e.key === " ")) {
e.preventDefault();
l.click();
}
});
mi.src = fig.dataset.maska;
}

const crtajTraku = () => {
$("#traka").innerHTML = `<div class="tok">${[ ...D.traka, ...D.traka ].map(n => `<span>${n}</span>`).join("")}</div>`;
};

const P = D.patreon, K = D.klipovi;

const ahDugme = (t = "Gledaj necenzurisano") => `<a class="dugme" href="${P.link}" target="_blank" rel="noopener">${t}</a>`;

const cena = `<p class="cena sitno">${P.cena} mesečno na Patreonu · otkažeš kad hoćeš</p>`;

const ahNap = `<p class="sitno">Samo za punoletne. Svi u kadru su dali pristanak.</p>`;

const AH = () => `<div class="omot"><div class="f-centar fx"><span class="oznaka">The Vault</span><h2 class="naslov">Zaključana arhiva</h2><p class="uvodni">Snimci koji ne mogu na YouTube. Vidiš da postoje, ali ne i šta je na njima.</p></div>\n    </div><div class="arhiva-traka fx"><div class="arhiva-tok arhiva-mreza">${[ 0, 1 ].map(d => K.map((k, i) => `<figure${d ? ' aria-hidden="true"' : ""}><img src="${IMG(`img/tajna-${i % 12 + 1}.jpg`)}" alt="" loading="lazy"><span class="katanac">${katanac}</span><span class="traj">${k.trajanje}*</span><figcaption><b>${k.naslov}</b><span>${k.mamac.replace(/(\S+)\.$/, '<span class="red">$1</span>.')}</span></figcaption></figure>`).join("")).join("")}</div></div><div class="omot">\n    <div class="arhiva-dno fx">${ahDugme("Otključaj arhivu")}${cena}${ahNap}</div></div>`;

const MREZE = [ [ "YouTube", "@lowlifelabel", "https://www.youtube.com/@lowlifelabel" ], [ "Instagram", "@lowlifepartylife", IG ], [ "Instagram label", "@lowlife.label", "https://www.instagram.com/lowlife.label/" ], [ "TikTok", "@lowlifemusicfestival", "https://www.tiktok.com/@lowlifemusicfestival" ], [ "Patreon", "The Vault", P.link ], [ "Mejl", "contact@lowlife.rs", "mailto:contact@lowlife.rs" ] ];

const crtajFuter = () => {
const str = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
$("#kontakt").innerHTML = `<div class="omot f2"><div class="f2-gore"><div class="f2-poziv fx"><span class="oznaka">Kontakt</span><h2 class="f2-naslov"><span>Vidimo se</span><em>u Arsenalu.</em></h2><p>Brendovi, saradnje, nastupi: piši na mejl.</p><a class="f2-mejl" href="mailto:contact@lowlife.rs"><span>contact@lowlife.rs</span>${str}</a></div><div class="f2-mreze fx"><p class="mali">Prati nas</p><ul>${MREZE.filter(m => m[0] !== "Mejl").map(([a, b, l]) => `<li><a href="${l}" target="_blank" rel="noopener"><b>${a}</b><span>${b}</span>${str}</a></li>`).join("")}</ul></div></div><div class="f2-dno"><span>© ${(new Date).getFullYear()} Low Life · Knežev arsenal, Kragujevac</span><a class="f2-vrh" href="#pocetak">Nazad na vrh</a><button class="n-jezik" type="button" data-jezik><b data-j="sr">SR</b> / <b data-j="en">EN</b></button></div></div><div class="f2-znak" aria-hidden="true">Lowlife</div>`;
};

let io;

const fx = r => $$(".fx:not(.vid)", r).forEach(el => io.observe(el));

const foto = el => el.dataset.foto ? `<div class="foto-poz" aria-hidden="true"><i style="background-image:url('${IMG(el.dataset.foto)}')"></i><i class="b" style="background-image:url('${IMG(el.dataset.foto)}')"></i></div><div class="magla" aria-hidden="true"></div>` : "";

function crtaj(k) {
const el = $(`[data-sek="${k}"]`);
const html = {
onama: ONAMA,
label: LABEL,
zurke: ZURKE,
vila: VILA,
festival: FEST,
afterhours: AH
}[k]();
el.innerHTML = foto(el) + html;
if (k === "festival") mapaJS();
fx(el);
pinovi();
}

let kom = false, KOM = [];

const okvir = Object.assign(document.createElement("div"), {
className: "kom-okvir"
});

document.body.append(okvir);

const poruka = t => {
const p = Object.assign(document.createElement("div"), {
className: "kom-poruka",
textContent: t
});
document.body.append(p);
setTimeout(() => p.remove(), 2600);
};

const putanja = el => {
const d = [];
while (el && el !== document.body && d.length < 6) {
let s = el.tagName.toLowerCase();
if (el.id) {
d.unshift(s + "#" + el.id);
break;
}
const c = [ ...el.classList ].filter(x => ![ "fx", "vid", "on" ].includes(x)).slice(0, 2).join(".");
if (c) s += "." + c;
d.unshift(s);
el = el.parentElement;
}
return d.join(" > ");
};

const meta = el => {
const s = el.closest("[data-sek]") || el.closest("#kontakt") || el.closest("#nav");
return {
sekcija: s ? s.dataset.sek || s.id : "",
element: putanja(el),
tekstElementa: (el.innerText || el.alt || "").trim().replace(/\s+/g, " ").slice(0, 150)
};
};

function pinovi() {
$$(".kom-pin").forEach(p => p.remove());
KOM.forEach((k, i) => {
const s = k.sekcija && ($(`[data-sek="${k.sekcija}"]`) || $("#" + k.sekcija));
if (!s) return;
const r = s.getBoundingClientRect();
const p = Object.assign(document.createElement("button"), {
className: "kom-pin",
type: "button",
textContent: i + 1,
title: k.tekst
});
p.style.left = Math.min(innerWidth - 20, Math.max(20, k.x * innerWidth)) + "px";
p.style.top = r.top + scrollY + k.y * r.height + "px";
p.onclick = ev => {
ev.stopPropagation();
prozor(null, ev.pageX, ev.pageY, k);
};
document.body.append(p);
});
}

const ucitaj = () => window.JAVNO ? 0 : fetch("/_komentar").then(r => r.json()).then(l => {
KOM = l;
pinovi();
}).catch(() => {});

function prozor(el, px, py, postojeci) {
$(".kom-prozor")?.remove();
const w = document.createElement("div");
w.className = "kom-prozor";
w.style.left = Math.max(12, Math.min(px - 20, innerWidth - 340)) + "px";
w.style.top = py + 14 + "px";
if (postojeci) {
w.innerHTML = `<p class="gde">Komentar · ${postojeci.sekcija || "strana"} · ${new Date(postojeci.vreme).toLocaleString("sr")}</p><p></p><div class="r"><button class="ne" type="button" data-x>Zatvori</button><button type="button" data-del>Obriši</button></div>`;
$("p:nth-child(2)", w).textContent = postojeci.tekst;
$("[data-del]", w).onclick = () => fetch("/_komentar", {
method: "POST",
body: JSON.stringify({
brisi: postojeci.id
})
}).then(() => {
w.remove();
ucitaj();
poruka("Obrisano");
});
} else {
const m = meta(el), s = el.closest("[data-sek]") || el.closest("#kontakt") || el.closest("#nav"), r = s ? s.getBoundingClientRect() : {
top: 0,
height: 1
};
w.innerHTML = `<p class="gde">${m.sekcija || "strana"} · ${m.tekstElementa.slice(0, 50) || m.element.split(" > ").pop()}</p><textarea placeholder="Šta da promenim ovde?"></textarea><div class="r"><button class="ne" type="button" data-x>Otkaži</button><button type="button" data-ok>Sačuvaj</button></div>`;
$("[data-ok]", w).onclick = () => {
const t = $("textarea", w).value.trim();
if (!t) return;
fetch("/_komentar", {
method: "POST",
body: JSON.stringify({
...m,
tekst: t,
izbor: new URLSearchParams(IZ).toString(),
ekran: innerWidth + "x" + innerHeight,
x: px / innerWidth,
y: (py - (r.top + scrollY)) / r.height
})
}).then(r => {
if (!r.ok) throw 0;
w.remove();
ucitaj();
poruka("Sačuvano, vidim ga.");
}).catch(() => poruka("Nije sačuvano, probaj opet."));
};
setTimeout(() => $("textarea", w).focus(), 30);
}
$("[data-x]", w).onclick = () => w.remove();
document.body.append(w);
}

$("#kom-dugme")?.addEventListener("click", e => {
e.stopPropagation();
kom = !kom;
document.body.classList.toggle("kom-mod", kom);
e.currentTarget.classList.toggle("on", kom);
e.currentTarget.textContent = kom ? "✕ Gotovo" : "💬 Komentar";
okvir.style.display = "none";
if (kom) poruka("Klikni na deo strane koji hoćeš da komentarišeš");
});

document.addEventListener("mousemove", e => {
if (!kom || e.target.closest(".kom-prozor,.kom-dugme,.kom-pin")) return;
const r = e.target.getBoundingClientRect();
Object.assign(okvir.style, {
display: "block",
left: r.left + scrollX + "px",
top: r.top + scrollY + "px",
width: r.width + "px",
height: r.height + "px"
});
});

document.addEventListener("click", e => {
if (!kom || e.target.closest(".kom-prozor,.kom-dugme,.kom-pin")) return;
e.preventDefault();
e.stopImmediatePropagation();
prozor(e.target, e.pageX, e.pageY);
}, true);

addEventListener("resize", () => pinovi());

function uvod() {
const u = $("#uvod"), slot = $(".n-logo svg");
const kraj = () => {
u.remove();
document.body.classList.remove("pre-uvoda");
};
if (matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("uvod")) return kraj();
sessionStorage.setItem("uvod", 1);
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
const a = z.getBoundingClientRect(), b = slot.getBoundingClientRect();
const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), s = b.height / (a.height * 663 / 703);
u.classList.add("leti");
z.animate([ {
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
}).finished.then(() => {
document.body.classList.remove("pre-uvoda");
u.remove();
navRadja();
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

function navRadja() {
const pil = $(".n-pil"), logo = $(".n-logo svg"), desno = $(".n-desno");
if (!pil || !logo) return;
const w = pil.offsetWidth, h = pil.offsetHeight, r = h / 2, lr = logo.getBoundingClientRect(), pr = pil.getBoundingClientRect();
const ns = "http://www.w3.org/2000/svg", sv = document.createElementNS(ns, "svg");
sv.setAttribute("class", "n-neon");
sv.setAttribute("viewBox", `0 0 ${w} ${h}`);
sv.setAttribute("aria-hidden", "true");
const y0 = 1, y1 = h - 1, x0 = Math.max(r, lr.left - pr.left + lr.width / 2);
const putevi = [ `M${x0} ${y0} L${w - r} ${y0} A${r - 1} ${r - 1} 0 0 1 ${w - 1} ${r}`, `M${x0} ${y1} L${w - r} ${y1} A${r - 1} ${r - 1} 0 0 0 ${w - 1} ${r}`, `M${x0} ${y0} L${r} ${y0} A${r - 1} ${r - 1} 0 0 0 1 ${r}`, `M${x0} ${y1} L${r} ${y1} A${r - 1} ${r - 1} 0 0 1 1 ${r}` ];
putevi.forEach((d, i) => {
const p = document.createElementNS(ns, "path");
p.setAttribute("d", d);
p.setAttribute("pathLength", "1");
sv.appendChild(p);
p.animate([ {
strokeDashoffset: 1
}, {
strokeDashoffset: 0
} ], {
duration: i < 2 ? 520 : 240,
easing: "cubic-bezier(.3,0,.15,1)",
fill: "both"
});
});
pil.appendChild(sv);
sv.animate([ {
opacity: 1
}, {
opacity: 1,
offset: .45
}, {
opacity: 0
} ], {
duration: 1200,
easing: "ease-in",
fill: "forwards"
}).finished.then(() => sv.remove());
const bl = document.createElement("i");
bl.className = "n-blesak";
pil.appendChild(bl);
bl.animate([ {
opacity: 0,
transform: "translate(50%,-50%) scale(.3)"
}, {
opacity: 1,
transform: "translate(50%,-50%) scale(1)",
offset: .35
}, {
opacity: 0,
transform: "translate(50%,-50%) scale(1.6)"
} ], {
duration: 520,
delay: 430,
easing: "ease-out",
fill: "both"
}).finished.then(() => bl.remove());
const levo = Math.round(lr.right - pr.left + 10);
pil.animate([ {
clipPath: `inset(0 ${w - levo}px 0 0 round ${r}px)`
}, {
clipPath: `inset(0 0 0 0 round ${r}px)`
} ], {
duration: 560,
delay: 90,
easing: "cubic-bezier(.3,0,.15,1)",
fill: "backwards"
});
logo.animate([ {
filter: "drop-shadow(0 0 0 #b47bff)"
}, {
filter: "drop-shadow(0 0 10px #c79bff) brightness(1.6)",
offset: .25
}, {
filter: "drop-shadow(0 0 0 #b47bff)"
} ], {
duration: 700,
easing: "ease-out"
});
$$(".n-logo > :not(svg), .n-linkovi > *", pil).forEach((el, i) => el.animate([ {
opacity: 0,
transform: "translateX(-14px)",
filter: "blur(6px)"
}, {
opacity: 1,
transform: "none",
filter: "blur(0)"
} ], {
duration: 380,
delay: 200 + i * 45 + i % 2 * 12,
easing: "cubic-bezier(.2,.8,.2,1)",
fill: "backwards"
}));
if (desno) desno.animate([ {
opacity: 0,
transform: "scale(.85)",
filter: "blur(6px)"
}, {
opacity: 1,
transform: "none",
filter: "blur(0)"
} ], {
duration: 420,
delay: 560,
easing: "cubic-bezier(.2,.8,.2,1)",
fill: "backwards"
});
}

io = new IntersectionObserver(u => u.forEach(x => {
if (x.isIntersecting) {
x.target.classList.add("vid");
io.unobserve(x.target);
}
}), {
rootMargin: "0px 0px -6% 0px",
threshold: .05
});

crtajNav();

crtajHero();

crtajTraku();

crtajFuter();

fx($("#pocetak"));

fx($("#kontakt"));

document.body.classList.add("poz-ac");

SEKCIJE.forEach(crtaj);

fetch(window.JAVNO ? "mapa3d.html" : "../index.html").then(r => r.text()).then(t => {
const d = (new DOMParser).parseFromString(t, "text/html"), m = d.querySelector("#mapa3d");
if (!m) return;
MAPA = m.outerHTML.replaceAll('src="img/', 'src="' + KOREN + "img/");
crtaj("festival");
}).catch(() => {});

ucitaj();

addEventListener("load", () => setTimeout(pinovi, 300));

document.fonts.ready.then(uvod);

function skrolDo(cilj) {
if (cilj.previousElementSibling && cilj.previousElementSibling.matches(".traka")) cilj = cilj.previousElementSibling;
const y0 = scrollY, y1 = Math.min(cilj.getBoundingClientRect().top + scrollY, document.documentElement.scrollHeight - innerHeight), d = y1 - y0;
if (!d) return;
const h = document.documentElement, stari = h.style.scrollSnapType;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
h.style.scrollBehavior = "auto";
scrollTo(0, y1);
h.style.scrollBehavior = "";
return;
}
const ekrana = Math.abs(d) / innerHeight, trajanje = Math.min(1100, 380 + 260 * Math.log2(1 + ekrana));
h.style.scrollSnapType = "none";
h.style.scrollBehavior = "auto";
const t0 = performance.now(), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
let prekid = false;
const stani = () => {
prekid = true;
};
addEventListener("wheel", stani, {
once: true,
passive: true
});
addEventListener("touchstart", stani, {
once: true,
passive: true
});
const korak = now => {
const t = Math.min(1, (now - t0) / trajanje);
if (!prekid) scrollTo(0, y0 + d * ease(t));
if (t < 1 && !prekid) return requestAnimationFrame(korak);
removeEventListener("wheel", stani);
removeEventListener("touchstart", stani);
h.style.scrollBehavior = "";
requestAnimationFrame(() => {
h.style.scrollSnapType = stari;
});
};
requestAnimationFrame(korak);
}

document.addEventListener("click", e => {
if (kom) return;
const a = e.target.closest('a[href^="#"]');
if (!a || a.getAttribute("href").length < 2) return;
const cilj = document.querySelector(a.getAttribute("href"));
if (!cilj) return;
e.preventDefault();
history.replaceState(null, "", a.getAttribute("href"));
skrolDo(cilj);
});

let JEZIK = localStorage.getItem("ll-jezik") === "en" ? "en" : "sr";

const ORIG = new WeakMap, PISAO = new WeakMap, ATR = [ "alt", "aria-label", "title", "placeholder" ];

const prevod = t => {
const k = t.replace(/\s+/g, " ").trim();
return k && window.EN2 && EN2[k];
};

function prevediCvor(n) {
if (PISAO.get(n) !== n.nodeValue) ORIG.set(n, n.nodeValue);
const o = ORIG.get(n), en = JEZIK === "en" && prevod(o);
const novo = en ? o.match(/^\s*/)[0] + en + o.match(/\s*$/)[0] : o;
if (n.nodeValue !== novo) n.nodeValue = novo;
PISAO.set(n, n.nodeValue);
}

function prevedi(root = document.body) {
const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
acceptNode: n => n.parentElement && !n.parentElement.closest("script,style,.kom-prozor,.kom-poruka,.kom-pin,.kom-dugme") ? 1 : 2
});
let n;
while (n = w.nextNode()) prevediCvor(n);
(root.querySelectorAll ? [ root, ...root.querySelectorAll("[alt],[aria-label],[title],[placeholder]") ] : []).forEach(el => ATR.forEach(a => {
if (!el.hasAttribute || !el.hasAttribute(a) || el.closest(".kom-pin")) return;
const kljuc = "sr" + a.replace("-", "");
if (el.dataset[kljuc] === undefined || el.getAttribute(a) !== el.dataset["bio" + a.replace("-", "")]) el.dataset[kljuc] = el.getAttribute(a);
const v = JEZIK === "en" && prevod(el.dataset[kljuc]) || el.dataset[kljuc];
el.setAttribute(a, v);
el.dataset["bio" + a.replace("-", "")] = v;
}));
}

function oznaciJezik() {
document.documentElement.lang = JEZIK === "en" ? "en" : "sr";
$$("[data-j]").forEach(b => b.classList.toggle("on", b.dataset.j === JEZIK));
}

new MutationObserver(ms => {
const s = new Set;
ms.forEach(m => {
if (m.type === "characterData") {
if (PISAO.get(m.target) !== m.target.nodeValue) s.add(m.target.parentElement);
} else m.addedNodes.forEach(x => s.add(x.nodeType === 3 ? x.parentElement : x));
});
s.forEach(x => {
if (x && x.isConnected && x.nodeType === 1) prevedi(x);
});
oznaciJezik();
}).observe(document.body, {
childList: true,
subtree: true,
characterData: true
});

document.addEventListener("click", e => {
if (kom) return;
const b = e.target.closest("[data-jezik]");
if (!b) return;
JEZIK = JEZIK === "en" ? "sr" : "en";
localStorage.setItem("ll-jezik", JEZIK);
prevedi();
oznaciJezik();
$("#tel-meni").classList.remove("otv");
});

prevedi();

oznaciJezik();

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
const h = document.documentElement;
let cilj = 0, poz = 0, rad = 0, tPre = 0;
const max = () => h.scrollHeight - innerHeight;
const stani = () => {
if (rad) {
cancelAnimationFrame(rad);
rad = 0;
h.style.scrollBehavior = "";
}
};
const tik = now => {
const dt = Math.min(64, now - tPre || 16.7);
tPre = now;
const k = 1 - Math.pow(1 - .13, dt / 16.7);
poz += (cilj - poz) * k;
if (Math.abs(cilj - poz) < .5) {
poz = cilj;
scrollTo(0, poz);
rad = 0;
h.style.scrollBehavior = "";
return;
}
scrollTo(0, poz);
rad = requestAnimationFrame(tik);
};
const unutra = (el, d) => {
for (;el && el !== document.body && el !== h; el = el.parentElement) {
const st = getComputedStyle(el).overflowY;
if ((st === "auto" || st === "scroll") && el.scrollHeight > el.clientHeight + 1 && (d > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
}
return false;
};
addEventListener("wheel", e => {
if (e.ctrlKey || e.defaultPrevented || kom || $("dialog[open]") || $("#tel-meni.otv") || document.body.classList.contains("pre-uvoda")) return;
if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.target.closest("textarea")) {
stani();
return;
}
const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
if (!d) return;
if (unutra(e.target, d)) {
stani();
return;
}
e.preventDefault();
if (!rad) {
poz = cilj = scrollY;
tPre = performance.now();
}
cilj = Math.max(0, Math.min(max(), cilj + d));
h.style.scrollBehavior = "auto";
if (!rad) rad = requestAnimationFrame(tik);
}, {
passive: false
});
addEventListener("pointerdown", stani, true);
addEventListener("keydown", stani, true);
addEventListener("touchstart", stani, {
passive: true
});
}
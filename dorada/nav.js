(() => {
const dok = document.getElementById("dok"), linkovi = document.getElementById("dok-linkovi"), logo = dok && dok.querySelector(".dok-logo");
if (!dok || !linkovi || !logo) return;
const ZADRZI = 1400;
const siroko = matchMedia("(min-width: 981px)"), dodir = matchMedia("(hover: none)");
const str = Object.assign(document.createElement("button"), {
type: "button",
className: "dok-str",
innerHTML: '<i aria-hidden="true"></i>'
});
str.setAttribute("aria-label", "Otvori meni");
str.setAttribute("aria-expanded", "false");
str.setAttribute("aria-controls", "dok-linkovi");
logo.after(str);
const vise = document.createElement("div");
vise.className = "dok-vise";
vise.innerHTML = `<button type="button" class="dok-vise-dug" aria-expanded="false" aria-haspopup="true">Otkrij više<i aria-hidden="true"></i></button>\n    <div class="dok-vise-meni"><button type="button" data-dv="app"><b>Low Life app</b><small>Dolazi uskoro</small></button><button type="button" data-dv="onama"><b>O nama</b><small>Ko smo i šta radimo</small></button></div>`;
linkovi.append(vise);
const vDug = vise.querySelector(".dok-vise-dug");
const viseOtv = da => {
vise.classList.toggle("otv", da);
vDug.setAttribute("aria-expanded", da);
};
vDug.addEventListener("click", e => {
e.stopPropagation();
viseOtv(!vise.classList.contains("otv"));
});
vDug.addEventListener("pointerenter", () => {
if (siroko.matches && !dodir.matches) viseOtv(true);
});
vise.addEventListener("pointerleave", () => {
if (siroko.matches && !dodir.matches) viseOtv(false);
});
const prozor = (id, html) => {
const d = document.createElement("dialog");
d.id = id;
d.className = "dv-prozor";
d.innerHTML = `<button type="button" class="zatvori" aria-label="Zatvori">×</button>${html}`;
d.addEventListener("click", e => {
if (e.target === d || e.target.closest(".zatvori, [data-zatvori]")) d.close();
});
d.addEventListener("close", () => {
document.activeElement?.blur?.();
if (misem()) zatvori();
});
document.body.append(d);
return d;
};
const app = prozor("dv-app", `<div class="dv-app"><div class="dv-ikona"><svg viewBox="0 0 438 663" aria-hidden="true"><use href="#mark"/></svg></div><h2>Low Life app</h2><span class="dv-uskoro">Dolazi uskoro</span>\n    <p>Aplikacija stiže uskoro. Prvi saznaju oni koji prate @lowlifepartylife.</p><div class="dv-dugmad"><a class="dugme puno" href="https://www.instagram.com/lowlifepartylife/" target="_blank" rel="noopener">Prati najave</a><button class="dugme" type="button" data-zatvori>Zatvori</button></div></div>`);
const onama = prozor("dv-onama", `<div class="dv-onama"><p class="dv-k">O nama</p><h2>Mi smo <em>Low Life.</em></h2>\n    <p>Low Life je ekipa iz Kragujevca. Muzika, žurke, festival i YouTube.</p><p>Počeli smo 2023. jednom Halloween žurkom za ortake. Ljudi su dolazili sve više, pa smo 2025. napravili prvi festival u Kneževom arsenalu. Na drugi je došlo mnogo više ljudi nego što smo očekivali. Sad spremamo treći.</p>\n    <div class="dv-brojke"><div><b>2023</b><span>prva žurka</span></div><div><b>10</b><span>žurki</span></div><div><b>2</b><span>festivala</span></div><div><b>50+</b><span>izvođača*</span></div></div>\n    <div class="dv-stubovi"><a href="#label" data-zatvori><b>Label</b><span>Muzika sa artistima. Sve ide na YouTube kanal Lowlife Label.</span></a><a href="#zurke" data-zatvori><b>Žurke</b><span>Tu je počelo. Noći u Kragujevcu između dva festivala.</span></a><a href="#festival" data-zatvori><b>Festival</b><span>Dve noći u Kneževom arsenalu. Treća runda stiže 2027.</span></a><a href="#podrum" data-zatvori><b>The Vault</b><span>Ono što YouTube ne sme da pusti. Samo za punoletne.</span></a></div></div>`);
vise.addEventListener("click", e => {
const b = e.target.closest("[data-dv]");
if (!b) return;
viseOtv(false);
zatvori(true);
dok.classList.remove("otvoren");
document.getElementById("dok-meni")?.setAttribute("aria-expanded", "false");
(b.dataset.dv === "app" ? app : onama).showModal();
});
let tajmer = 0;
const otvori = () => {
clearTimeout(tajmer);
dok.classList.add("nav-otv");
str.setAttribute("aria-expanded", "true");
};
const zatvori = odmah => {
clearTimeout(tajmer);
const z = () => {
if (!odmah && dok.querySelector(":focus-visible")) return;
dok.classList.remove("nav-otv");
str.setAttribute("aria-expanded", "false");
viseOtv(false);
};
if (odmah === true) z(); else tajmer = setTimeout(z, ZADRZI);
};
const misem = () => siroko.matches && !dodir.matches;
for (const el of [ logo, str ]) el.addEventListener("pointerenter", () => {
if (misem()) otvori();
});
dok.addEventListener("pointerenter", () => {
if (misem() && dok.classList.contains("nav-otv")) otvori();
});
dok.addEventListener("pointerleave", () => {
if (misem()) zatvori();
});
dok.addEventListener("focusin", () => {
if (siroko.matches) otvori();
});
dok.addEventListener("focusout", () => {
if (siroko.matches) setTimeout(() => {
if (!dok.matches(":focus-within") && !dok.matches(":hover")) zatvori();
}, 0);
});
str.addEventListener("click", e => {
e.stopPropagation();
dok.classList.contains("nav-otv") ? zatvori(true) : otvori();
});
logo.addEventListener("click", e => {
if (siroko.matches && dodir.matches && !dok.classList.contains("nav-otv")) {
e.preventDefault();
e.stopImmediatePropagation();
otvori();
}
}, true);
linkovi.addEventListener("click", e => {
if (e.target.closest("a")) zatvori(true);
});
document.addEventListener("click", e => {
if (!dok.contains(e.target)) {
viseOtv(false);
if (siroko.matches && dodir.matches) zatvori(true);
}
});
addEventListener("keydown", e => {
if (e.key === "Escape") {
viseOtv(false);
zatvori(true);
}
});
document.body.classList.add("nav-hover");
[ ...linkovi.children ].forEach((el, i) => el.style.setProperty("--i", i));
const kap = Object.assign(document.createElement("i"), {
className: "dok-kap",
ariaHidden: "true"
});
linkovi.prepend(kap);
const stani = el => {
kap.style.width = el.offsetWidth + "px";
kap.style.transform = `translateX(${el.offsetLeft}px)`;
};
const trenutna = () => linkovi.querySelector("a[aria-current]");
const nazad = () => {
const t = trenutna();
if (t && dok.classList.contains("nav-otv")) {
stani(t);
kap.classList.add("vidi", "trenutna");
} else kap.classList.remove("vidi", "trenutna");
};
linkovi.addEventListener("pointerover", e => {
if (!misem()) return;
const el = e.target.closest("#dok-linkovi > a, .dok-vise-dug");
if (!el) return;
stani(el.classList.contains("dok-vise-dug") ? vise : el);
kap.classList.add("vidi");
kap.classList.remove("trenutna");
});
linkovi.addEventListener("pointerleave", nazad);
new MutationObserver(() => setTimeout(nazad, 120)).observe(dok, {
attributes: true,
attributeFilter: [ "class" ]
});
document.addEventListener("karta:stigla", () => setTimeout(nazad, 60));
})();
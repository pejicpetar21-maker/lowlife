(() => {
const DOD = {
"Mapa festivala": "Festival map",
"Gde je šta": "Where's what",
"Sve je u Kneževom arsenalu. Klikni ili pređi preko naziva na mapi da vidiš gde je šta.": "Everything is in Knežev arsenal. Click or hover a name on the map to see where it is.",
"Sve je u Kneževom arsenalu. Izaberi iz liste ili klikni na mapu.": "Everything is in Knežev arsenal. Pick from the list or click the map.",
"Uzrast.": "Age.",
"Na festival se ulazi sa najmanje 14 godina. Od 14 do 18 samo uz roditelja ili staratelja, koji takođe kupuje kartu.": "You must be at least 14 to enter. From 14 to 18 only with a parent or guardian, who also buys a ticket.",
"Ulaz od 14 godina": "Entry from 14",
"Od 14 do 18 uz roditelja": "From 14 to 18 with a parent",
Bine: "Stages",
"Piće i hrana": "Drinks and food",
"Štandovi i zabava": "Stands and fun",
Ostalo: "Other",
"Main stage": "Main stage",
"Ispod nule stage": "Ispod nule stage",
"Instagram @lowlifepartylife": "Instagram @lowlifepartylife"
};
const dodaj = x => {
for (const k in DOD) if (!(k in x)) x[k] = DOD[k];
return x;
};
if (window.EN) dodaj(window.EN); else {
let v;
Object.defineProperty(window, "EN", {
configurable: true,
enumerable: true,
get: () => v,
set: x => {
v = x && typeof x === "object" ? dodaj(x) : x;
}
});
}
const e3 = document.querySelector("#festival .f-e3"), fig = document.getElementById("mapa3d"), lista = document.getElementById("m3-lista");
if (!e3 || !fig || !lista || e3.querySelector(".f3-red")) return;
const gl = e3.querySelector(".f-e-gl"), red = e3.querySelector(".m3-red");
document.getElementById("fest-sat")?.remove();
const k = gl.querySelector(".f-k"), h3 = gl.querySelector("h3");
if (k) k.textContent = "Mapa festivala";
if (h3) h3.textContent = "Gde je šta";
const novi = document.createElement("div");
novi.className = "f3-red";
const info = document.createElement("div");
info.className = "f3-info";
const nasl = document.createElement("div");
nasl.className = "f3-nasl";
nasl.append(gl);
nasl.insertAdjacentHTML("beforeend", '<p class="f3-uputa">Sve je u Kneževom arsenalu. Klikni ili pređi preko naziva na mapi da vidiš gde je šta.</p>');
info.append(nasl);
const GRUPE = [ [ "Bine", [ "main", "ispodnule" ] ], [ "Piće i hrana", [ "sank", "top", "tokeni" ] ], [ "VIP", [ "vip", "vip2" ] ], [ "Štandovi i zabava", [ "jameson", "admiral", "domaja", "anime", "standovi", "berber", "foto" ] ], [ "Ostalo", [ "chill", "wc", "ulaz" ] ] ];
const dug = x => lista.querySelector(`button[data-k="${x}"]`);
const leg = document.createElement("div");
leg.className = "f3-leg";
leg.innerHTML = GRUPE.map(([ime, ks]) => `<div class="f3-gr"><h5>${ime}</h5><div>${ks.filter(dug).map(x => `<button type="button" data-k="${x}">${dug(x).textContent}</button>`).join("")}</div></div>`).join("");
info.insertAdjacentHTML("beforeend", '<div class="f3-uzrast"><b>14+</b><p><strong>Uzrast.</strong> Na festival se ulazi sa najmanje 14 godina. Od 14 do 18 samo uz roditelja ili staratelja, koji takođe kupuje kartu.</p></div>');
info.append(leg);
novi.append(info, red);
e3.prepend(novi);
const oz = fig.querySelector(".m3-oz");
oz.removeAttribute("aria-hidden");
oz.setAttribute("aria-label", "Delovi festivala");
oz.querySelectorAll("li").forEach(l => {
l.tabIndex = 0;
l.setAttribute("role", "button");
});
const pusti = () => lista.dispatchEvent(new MouseEvent("mouseleave"));
let pin = null;
const prikaci = k => {
dug(k)?.click();
pin = pin === k ? null : k;
if (!pin) pusti();
};
const otkaci = () => {
if (pin) {
const k = pin;
pin = null;
dug(k)?.click();
pusti();
}
};
document.addEventListener("pointerdown", e => {
if (pin && !(e.target.closest && e.target.closest(".m3-oz li, .f3-leg button"))) otkaci();
}, {
passive: true
});
for (const [kont, sel] of [ [ oz, ".m3-oz li" ], [ leg, ".f3-leg button" ] ]) {
const li = e => e.target.closest && e.target.closest(sel);
kont.addEventListener("mouseover", e => {
const l = li(e);
if (l) dug(l.dataset.k)?.dispatchEvent(new MouseEvent("mouseover", {
bubbles: true
}));
});
kont.addEventListener("mouseout", e => {
if (li(e) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(sel))) pusti();
});
kont.addEventListener("focusin", e => {
const l = li(e);
if (l) dug(l.dataset.k)?.dispatchEvent(new FocusEvent("focusin", {
bubbles: true
}));
});
kont.addEventListener("focusout", pusti);
kont.addEventListener("click", e => {
const l = li(e);
if (!l) return;
if (e.pointerType === "touch" || e.pointerType === "pen") prikaci(l.dataset.k); else dug(l.dataset.k)?.dispatchEvent(new MouseEvent("mouseover", {
bubbles: true
}));
});
if (kont === oz) kont.addEventListener("keydown", e => {
const l = li(e);
if (l && (e.key === "Enter" || e.key === " ")) {
e.preventDefault();
l.click();
}
});
}
const sinh = () => {
const on = new Set([ ...oz.querySelectorAll("li.on") ].map(l => l.dataset.k));
leg.querySelectorAll("button").forEach(b => b.classList.toggle("on", on.has(b.dataset.k)));
};
new MutationObserver(sinh).observe(oz, {
subtree: true,
attributes: true,
attributeFilter: [ "class" ]
});
addEventListener("primer:promena", e => {
if ([ "filmovi", "lineup", "mapa" ].includes(e.detail.tema)) requestAnimationFrame(() => window.Okret?.izmeri?.());
});
})();
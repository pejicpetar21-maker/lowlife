(() => {
if (location.search.includes("bezglatko")) return;
const karte = [ ...document.querySelectorAll("#tocak > .karta") ];
const zagrej = k => new Promise(res => {
if (!k || k.classList.contains("aktivna") || k.dataset.zagrejana) return res();
k.dataset.zagrejana = "1";
const imgs = [ ...k.querySelectorAll("img") ];
imgs.forEach(i => {
if (i.loading === "lazy") i.loading = "eager";
});
Promise.all(imgs.slice(0, 40).map(i => (i.complete ? i.decode() : new Promise(r => {
i.addEventListener("load", r, {
once: true
});
i.addEventListener("error", r, {
once: true
});
})).catch(() => {}))).then(() => {
if (k.classList.contains("aktivna") || k.classList.contains("u-prelazu")) return res();
const s = k.style, v = s.visibility, o = s.opacity;
s.visibility = "visible";
s.opacity = "0.002";
s.pointerEvents = "none";
requestAnimationFrame(() => requestAnimationFrame(() => {
if (!k.classList.contains("u-prelazu")) {
s.visibility = v;
s.opacity = o;
}
s.pointerEvents = "";
res();
}));
});
});
const tiho = f => (window.requestIdleCallback || (c => setTimeout(c, 200)))(f, {
timeout: 1500
});
const komsije = () => {
const i = karte.findIndex(k => k.classList.contains("aktivna"));
return [ karte[i + 1], karte[i - 1] ].filter(Boolean);
};
const zagrejKomsije = () => tiho(async () => {
for (const k of komsije()) {
await zagrej(k);
}
});
document.addEventListener("karta:stigla", () => setTimeout(zagrejKomsije, 250));
addEventListener("load", () => setTimeout(zagrejKomsije, 600));
})();
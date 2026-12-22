(() => {
const ZNAK = new Path2D("M0 0h83v583h355v80H0zM130 0h77v468h231v83H130zM253 0h71v416h-71zM367 0h71v416h-71z");
const MONO = new Path2D("M480 135h35l-58 255h159l-8 35H412zM505 335h35l-60 284H284l8-35h156zM403 476h36l-54 244h166l-8 35H340z");
const REC = new Path2D("M1332 635h50v254h145v49h-195zM1410 635h117v231h-117zM1548 635h46v240l27-25V729h45v121l24 25V635h52v303h-66l-32-48-32 48h-64zM1332 960h53v157h69v50h-122zM1475 960h46v30l-46 26zM1475 1040l46-28v155h-46zM1548 960h82v43h-36v37h32l-8 43h-24v84h-46zM1651 960h91v45h-45v35h40v43h-40v39h45v45h-91z");
const OBLAK = new Path2D("M6 4h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H15l-7 6v-6H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM16 8a3.2 3.2 0 0 0-1.7 5.900L13.400 19h5.200l-.9-5.100A3.200 3.200 0 0 0 16 8z");
const mirno = matchMedia("(prefers-reduced-motion: reduce)");
const mis = {
x: innerWidth * .6,
y: innerHeight * .4,
cx: innerWidth * .6,
cy: innerHeight * .4,
kad: -1e5
};
addEventListener("pointermove", e => {
mis.cx = e.clientX;
mis.cy = e.clientY;
mis.kad = performance.now();
}, {
passive: true
});
function mapa(w, h, korak, crtaj, mek) {
const a = Math.ceil(w / korak), b = Math.ceil(h / korak), c = new OffscreenCanvas(a, b), x = c.getContext("2d");
x.filter = `blur(${mek}px)`;
x.scale(1 / korak, 1 / korak);
x.fillStyle = "#fff";
crtaj(x);
const d = x.getImageData(0, 0, a, b).data, m = new Float32Array(a * b);
for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] / 255;
return (px, py) => {
const i = Math.round(px / korak), j = Math.round(py / korak);
return i < 0 || j < 0 || i >= a || j >= b ? 0 : m[j * a + i];
};
}
const smesti = (x, put, kx, ky, kw, kh, cx, cy, vis) => {
const s = vis / kh;
x.save();
x.translate(cx - kw * s / 2, cy - vis / 2);
x.scale(s, s);
x.translate(-kx, -ky);
x.fill(put, "evenodd");
x.restore();
};
const P = {
label: {
pripremi(s) {
const tel = s.w < 981;
s.cx = tel ? s.w * .5 : s.w * .52;
s.vis = s.h * (tel ? .8 : 1.02);
s.m = mapa(s.w, s.h, 4, x => smesti(x, MONO, 284, 135, 332, 620, s.cx, s.h * .5, s.vis), 2.2);
},
crtaj(x, s, t, u) {
const red = s.w < 700 ? 13 : 15, kor = 7;
for (let y = -10; y < s.h + 30; y += red) {
x.beginPath();
let jak = 0;
for (let a = -kor; a <= s.w + kor; a += kor) {
const v = s.m(a, y);
jak = Math.max(jak, v);
const d = Math.hypot(a - mis.x, (y - mis.y) * 1.4);
const talas = Math.sin(a * .012 + y * .02 + t * 1.1) * 3 + Math.sin(a * .031 - t * 1.7 + y) * 1.4 + Math.exp(-d * d / 26e3) * Math.sin(d * .05 - t * 6) * 9;
const yy = y - v * (19 + 5 * Math.sin(t * 2.4 + a * .05) + u * 22) + talas;
a < 0 ? x.moveTo(a, yy) : x.lineTo(a, yy);
}
x.strokeStyle = `rgba(170,110,250,${.07 + .22 * jak})`;
x.lineWidth = 1.2;
x.stroke();
}
}
},
zurke: {
crtaj(x, s, t, u) {
if (window.ZurkeSvetla && window.ZurkeSvetla(x, s, t, u)) return;
x.globalCompositeOperation = "lighter";
const boje = [ "150,70,255", "185,139,224", "255,40,170" ], n = s.w < 700 ? 7 : 12;
for (let i = 0; i < n; i++) {
const izvor = s.w * (.08 + .84 * (i % 5 / 4)), f = t * (.35 + i % 4 * .09) + i * 1.7;
const ug = Math.PI / 2 + Math.sin(f) * .95, duz = Math.hypot(s.w, s.h) * 1.1, sir = .006 + .012 * (i % 3) + u * .02;
const g = x.createRadialGradient(izvor, -20, 0, izvor, -20, duz), c = boje[i % 3], a = (.2 + u * .5) * (.55 + .45 * Math.sin(t * 2 + i * 2.1));
g.addColorStop(0, `rgba(${c},${a})`);
g.addColorStop(.6, `rgba(${c},${a * .35})`);
g.addColorStop(1, `rgba(${c},0)`);
x.fillStyle = g;
x.beginPath();
x.moveTo(izvor, -20);
x.lineTo(izvor + Math.cos(ug - sir) * duz, Math.sin(ug - sir) * duz);
x.lineTo(izvor + Math.cos(ug + sir) * duz, Math.sin(ug + sir) * duz);
x.fill();
}
x.globalCompositeOperation = "source-over";
}
},
festival: {
crtaj(x, s, t, u) {
const n = 12, faza = t * .16 % 1, cx = s.w * (s.w < 981 ? .5 : .56) + (mis.x - s.w / 2) * -.03, cy = s.h * .5 + (mis.y - s.h / 2) * -.03;
x.globalCompositeOperation = "lighter";
for (let i = 0; i < n; i++) {
const z = (i + faza) / n, k = Math.pow(z, 2.6) * 4.6 + .04, vis = s.h * k, sc = vis / 663;
const a = Math.sin(z * Math.PI) ** .8 * (.5 + u * .5);
x.save();
x.translate(cx, cy);
x.rotate((1 - z) * .16 * Math.sin(t * .22));
x.scale(sc, sc);
x.translate(-219, -331);
x.lineJoin = "round";
if (z < .8) {
x.strokeStyle = `rgba(122,44,214,${a * .22})`;
x.lineWidth = 12 / Math.sqrt(sc);
x.stroke(ZNAK);
}
x.strokeStyle = `rgba(${170 + 60 * z},${100 + 90 * z},255,${a * .75})`;
x.lineWidth = 1.7 / sc;
x.stroke(ZNAK);
x.restore();
}
x.globalCompositeOperation = "source-over";
}
},
house: {
crtaj(x, s, t, u) {
const k = s.w < 700 ? 104 : 148, sam = performance.now() - mis.kad > 4e3;
const mx = sam ? s.w * (.5 + .45 * Math.sin(t * .5)) : mis.x, my = sam ? s.h * (.5 + .4 * Math.cos(t * .37)) : mis.y;
for (let j = 0, y = k * .45; y < s.h + k; y += k * .82, j++) for (let a = j % 2 ? k / 2 : 0; a < s.w + k; a += k) {
let g = Math.atan2(my - y, mx - a);
const okr = Math.cos(g) < 0;
const d = Math.hypot(mx - a, my - y), bl = Math.max(0, 1 - d / 420);
x.save();
x.translate(a, y);
x.scale(k / 148, k / 148);
x.fillStyle = `rgba(150,96,0,${.13 + .25 * bl + u * .2})`;
x.fillRect(-3, -34, 6, 30);
x.fillRect(-14, -38, 28, 6);
x.rotate(g);
if (okr) x.scale(1, -1);
x.beginPath();
x.roundRect(-26, -12, 46, 24, 5);
x.fill();
x.beginPath();
x.roundRect(20, -8, 12, 16, 2);
x.fill();
if (Math.sin(t * 3 + a + y * 2) > -.2) {
x.fillStyle = `rgba(226,30,24,${.5 + .5 * bl})`;
x.beginPath();
x.arc(-17, -4, 3, 0, 7);
x.fill();
}
x.restore();
}
}
},
podrum: {
brzo: true,
pripremi(s) {
const w = s.w, h = s.h, m = Math.min(w, h), tel = w < 700;
s.tel = tel;
if (document.fonts && !document.fonts.check('40px "Mr Dafoe"')) document.fonts.load('40px "Mr Dafoe"').then(() => {
s.w = 0;
});
if (document.fonts && !document.fonts.check('40px "Tilt Neon"')) document.fonts.load('40px "Tilt Neon"').then(() => {
s.w = 0;
});
if (document.fonts && !document.fonts.check("40px Anton")) document.fonts.load("40px Anton").then(() => {
s.w = 0;
});
let z = 11;
const r = () => (z = z * 16807 % 2147483647) / 2147483647;
const plocice = (x, k, sv) => {
x.fillStyle = "#030a06";
x.fillRect(0, 0, w, h);
for (let y = 0; y < h; y += k) for (let a = 0; a < w; a += k) {
const b = r();
x.fillStyle = `rgb(${(10 + b * 8) * sv},${(30 + b * 18) * sv},${(26 + b * 14) * sv})`;
x.fillRect(a + 1.5, y + 1.5, k - 3, k - 3);
const g = x.createLinearGradient(a, y, a + k, y + k);
g.addColorStop(0, "rgba(200,255,230,.07)");
g.addColorStop(.5, "rgba(200,255,230,0)");
x.fillStyle = g;
x.fillRect(a + 1.5, y + 1.5, k - 3, k - 3);
}
for (let i = 0; i < 14; i++) {
const cx = r() * w, cy = r() * h;
const g = x.createLinearGradient(cx, cy, cx, cy + 120 + r() * 300);
g.addColorStop(0, "rgba(20,12,0,.35)");
g.addColorStop(1, "rgba(20,12,0,0)");
x.fillStyle = g;
x.fillRect(cx, cy, 6 + r() * 30, 420);
}
};
const N = "#39ff7a";
const znak = (txt, font, vel, mod, NB = N, jez = "#d8ffe4") => {
const p = new OffscreenCanvas(10, 10), q = p.getContext("2d");
q.font = `${vel}px ${font}`;
const sir = q.measureText(txt).width, pad = vel * .9;
p.width = sir + pad * 2;
p.height = vel * 1.5 + pad * 2;
q.font = `${vel}px ${font}`;
q.textBaseline = "middle";
q.lineJoin = "round";
const tx = pad, ty = p.height / 2, crt = (blur, a, lw, boja) => {
q.shadowColor = NB;
q.shadowBlur = blur;
q.globalAlpha = a;
q.strokeStyle = q.fillStyle = boja;
q.lineWidth = lw;
mod === "cev" ? q.strokeText(txt, tx, ty) : q.fillText(txt, tx, ty);
};
crt(vel * .9, .55, vel * .06, NB);
crt(vel * .35, .8, vel * .05, NB);
crt(vel * .08, 1, vel * .025, jez);
return p;
};
const S = f => Math.max(tel ? 30 : 40, m * f), DAF = 'MrDafoe, "Mr Dafoe", cursive', ANT = "Anton, sans-serif";
const ZS = P.podrum.zs || (P.podrum.zs = [ "lowlife", "label", "label-neon", "omot-vremelov", "omot-showtime", "v2", "v5", "v7" ].reduce((o, n) => {
const i = new Image;
i.src = n.startsWith("omot") ? `img/${n}.jpg` : n === "label-neon" ? "img/label-logo-neon.png" : /^v\d$/.test(n) ? `img/vila/${n}.jpg` : `img/vault-zid/${n}.png`;
o[n] = i;
return o;
}, {}));
{
const ne = Object.values(ZS).filter(i => !i.complete);
if (ne.length) Promise.all(ne.map(i => i.decode().catch(() => {}))).then(() => {
s.w = 0;
});
}
if (document.fonts && !document.fonts.check('40px "Titan One"')) document.fonts.load('40px "Titan One"').then(() => {
s.w = 0;
});
const zc = s.zid = new OffscreenCanvas(w, h), x = zc.getContext("2d");
{
let z2 = 7;
const q2 = () => (z2 = z2 * 16807 % 2147483647) / 2147483647;
const sk = tel ? .6 : Math.min(1.25, Math.max(.75, w / 1600)), TIT = '"Titan One", sans-serif', ONE = "Onest, sans-serif";
x.fillStyle = "#07050a";
x.fillRect(0, 0, w, h);
const bh = Math.max(16, Math.round(30 * sk)), bw = bh * 2.3;
for (let y = 0, red = 0; y < h; y += bh, red++) for (let a = -(red % 2) * bw / 2; a < w; a += bw) {
const b = q2(), c = 18 + b * 15;
x.fillStyle = `rgb(${c + 7 | 0},${c * .72 | 0},${c + 15 | 0})`;
x.fillRect(a + 2, y + 2, bw - 4, bh - 4);
if (q2() < .35) {
x.fillStyle = `rgba(0,0,0,${(.15 + q2() * .2).toFixed(2)})`;
x.fillRect(a + 2, y + bh * .5, bw - 4, bh * .5 - 2);
}
}
for (let i = 0, n = w * h / 900; i < n; i++) {
x.fillStyle = q2() < .5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.18)";
x.fillRect(q2() * w, q2() * h, 1.5, 1.5);
}
for (let i = 0; i < 34; i++) {
const px = q2() * w, py = q2() * h, rr = (30 + q2() * 110) * sk, g = x.createRadialGradient(px, py, 0, px, py, rr);
g.addColorStop(0, `rgba(0,0,0,${(.15 + q2() * .3).toFixed(2)})`);
g.addColorStop(1, "rgba(0,0,0,0)");
x.fillStyle = g;
x.fillRect(px - rr, py - rr, rr * 2, rr * 2);
}
const kapi = (x0, y0, sir, vel, boja) => {
x.save();
x.strokeStyle = x.fillStyle = boja;
x.lineCap = "round";
for (let i = 0, n = 2 + (q2() * 4 | 0); i < n; i++) {
const dx = x0 + q2() * sir, l = vel * (.2 + q2() * 1.1), lw = Math.max(1.5, vel * (.03 + q2() * .04));
x.lineWidth = lw;
x.beginPath();
x.moveTo(dx, y0);
x.lineTo(dx, y0 + l);
x.stroke();
x.beginPath();
x.arc(dx, y0 + l, lw * .85, 0, 7);
x.fill();
}
x.restore();
};
const sprej = (txt, font, vel, fx, fy, rot, boja, obod, o = {}) => {
vel *= sk;
x.save();
x.translate(fx * w, fy * h);
x.rotate(rot);
x.font = `${vel}px ${font}`;
x.textAlign = "center";
x.textBaseline = "alphabetic";
x.lineJoin = "round";
const sir = x.measureText(txt).width;
x.globalAlpha = .4 * (o.a || .92) / .92;
x.shadowColor = boja;
x.shadowBlur = vel * .25;
x.fillStyle = boja;
x.fillText(txt, 0, 0);
x.shadowBlur = 0;
x.globalAlpha = o.a || .92;
if (obod) {
x.lineWidth = vel * (o.debelo || .16);
x.strokeStyle = obod;
x.strokeText(txt, 0, 0);
}
if (o.samoObod) {
x.lineWidth = vel * .05;
x.strokeStyle = boja;
x.strokeText(txt, 0, 0);
} else {
x.fillStyle = boja;
x.fillText(txt, 0, 0);
}
if (o.sjaj) {
x.lineWidth = vel * .025;
x.strokeStyle = "rgba(255,255,255,.75)";
x.strokeText(txt, -vel * .02, -vel * .02);
}
if (o.kapi !== false) kapi(-sir * .45, vel * .04, sir * .9, vel, boja);
x.restore();
};
const zvezda = (fx, fy, r0, boja) => {
r0 *= sk;
x.save();
x.translate(fx * w, fy * h);
x.rotate(q2());
x.strokeStyle = boja;
x.lineWidth = Math.max(2, r0 * .14);
x.lineJoin = "round";
x.beginPath();
for (let i = 0; i < 10; i++) {
const a = i * Math.PI / 5, rr = i % 2 ? r0 * .45 : r0;
x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
}
x.closePath();
x.stroke();
x.restore();
};
const kruna = (fx, fy, s0, boja) => {
s0 *= sk;
x.save();
x.translate(fx * w, fy * h);
x.rotate(-.1);
x.strokeStyle = boja;
x.lineWidth = Math.max(2, s0 * .09);
x.lineJoin = "round";
x.beginPath();
x.moveTo(-s0, s0 * .4);
x.lineTo(-s0, -s0 * .35);
x.lineTo(-s0 * .5, s0 * .05);
x.lineTo(0, -s0 * .55);
x.lineTo(s0 * .5, s0 * .05);
x.lineTo(s0, -s0 * .35);
x.lineTo(s0, s0 * .4);
x.closePath();
x.stroke();
x.restore();
};
const ok = i => i && i.complete && i.naturalWidth;
const lepi = (n, fx, fy, vis, rot) => {
const i = ZS[n];
if (!ok(i)) return;
const hh = vis * sk, ww = hh * i.naturalWidth / i.naturalHeight;
x.save();
x.translate(fx * w, fy * h);
x.rotate(rot);
x.shadowColor = "rgba(0,0,0,.7)";
x.shadowBlur = 12 * sk;
x.shadowOffsetY = 5 * sk;
x.drawImage(i, -ww / 2, -hh / 2, ww, hh);
x.restore();
};
const plakat = (n, fx, fy, vel, rot) => {
const i = ZS[n];
if (!ok(i)) return;
const d = vel * sk;
x.save();
x.translate(fx * w, fy * h);
x.rotate(rot);
x.shadowColor = "rgba(0,0,0,.7)";
x.shadowBlur = 16 * sk;
x.shadowOffsetY = 6 * sk;
x.fillStyle = "#ddd";
x.fillRect(-d / 2 - 5, -d / 2 - 5, d + 10, d + 10);
x.shadowColor = "transparent";
x.drawImage(i, -d / 2, -d / 2, d, d);
const g = x.createLinearGradient(0, -d / 2, 0, d / 2);
g.addColorStop(0, "rgba(20,6,30,.15)");
g.addColorStop(1, "rgba(20,6,30,.55)");
x.fillStyle = g;
x.fillRect(-d / 2 - 5, -d / 2 - 5, d + 10, d + 10);
x.fillStyle = "rgba(235,225,200,.55)";
for (const sx of [ -1, 1 ]) {
x.save();
x.translate(sx * d * .42, -d * .5);
x.rotate(sx * .5);
x.fillRect(-d * .1, -d * .03, d * .2, d * .06);
x.restore();
}
x.restore();
};
const polaroid = (n, fx, fy, vel, rot, natpis) => {
const i = ZS[n];
if (!ok(i)) return;
const d = vel * sk, ivica = d * .06, dno = d * .2, sw = Math.min(i.naturalWidth, i.naturalHeight);
x.save();
x.translate(fx * w, fy * h);
x.rotate(rot);
x.shadowColor = "rgba(0,0,0,.75)";
x.shadowBlur = 18 * sk;
x.shadowOffsetY = 7 * sk;
x.fillStyle = "#ece7df";
x.fillRect(-d / 2 - ivica, -d / 2 - ivica, d + ivica * 2, d + ivica + dno);
x.shadowColor = "transparent";
x.drawImage(i, (i.naturalWidth - sw) / 2, (i.naturalHeight - sw) / 2, sw, sw, -d / 2, -d / 2, d, d);
const g = x.createLinearGradient(0, -d / 2, 0, d / 2);
g.addColorStop(0, "rgba(40,10,60,.08)");
g.addColorStop(1, "rgba(40,10,60,.32)");
x.fillStyle = g;
x.fillRect(-d / 2, -d / 2, d, d);
if (natpis) {
x.fillStyle = "#2a1840";
x.font = `${Math.round(d * .12)}px ${DAF}`;
x.textAlign = "center";
x.textBaseline = "middle";
x.fillText(natpis, 0, d / 2 + dno / 2 + ivica * .2);
}
x.fillStyle = "rgba(235,225,200,.6)";
x.save();
x.translate(0, -d / 2 - ivica);
x.rotate(-.06);
x.fillRect(-d * .16, -d * .04, d * .32, d * .08);
x.restore();
x.restore();
};
const slap = (txt, fx, fy, rot, boja) => {
const vel = 26 * sk;
x.save();
x.translate(fx * w, fy * h);
x.rotate(rot);
x.font = `850 ${vel}px ${ONE}`;
const sir = x.measureText(txt).width, pw = sir + vel * 1.2, ph = vel * 1.9;
x.shadowColor = "rgba(0,0,0,.7)";
x.shadowBlur = 10 * sk;
x.shadowOffsetY = 4 * sk;
x.fillStyle = "#f4f0fa";
x.beginPath();
x.roundRect(-pw / 2, -ph / 2, pw, ph, vel * .35);
x.fill();
x.shadowColor = "transparent";
x.lineWidth = Math.max(2, vel * .14);
x.strokeStyle = "#0b0710";
x.stroke();
x.fillStyle = boja;
x.fillRect(-pw / 2 + vel * .3, ph / 2 - vel * .42, pw - vel * .6, vel * .2);
x.fillStyle = "#120b1c";
x.textAlign = "center";
x.textBaseline = "middle";
x.fillText(txt, 0, -vel * .08);
x.restore();
};
const LJ = "#a35cff", RO = "#ff3d9a", CI = "#3ec5ff", ZE = "#39ff7a", CR = "#0b0710";
if (!tel) {
plakat("omot-vremelov", .065, .4, 190, -.06);
plakat("omot-showtime", .935, .44, 175, .07);
sprej("LOW LIFE", TIT, 112, .2, .21, -.08, LJ, CR, {
sjaj: 1,
a: .55
});
kruna(.14, .09, 30, "#ffd84a");
sprej("lowlife", DAF, 96, .86, .14, -.12, RO, null, {
a: .6
});
sprej("PARTY LIFE", ANT, 62, .12, .66, -.04, CI, CR, {
debelo: .1
});
sprej("RUNDA III", TIT, 50, .9, .6, .06, "#c95cff", CR);
sprej("KG 034", ANT, 72, .9, .93, -.03, "#efe8f7", null, {
samoObod: 1,
kapi: false
});
sprej("lowlife.label", DAF, 70, .18, .9, -.05, "#cdbdec", null);
sprej("18+", TIT, 58, .035, .58, .1, "#ff2a4a", CR, {
kapi: false
});
sprej("VAULT", ANT, 150, .5, .985, 0, "rgba(160,110,255,.55)", null, {
samoObod: 1,
kapi: false,
a: .5
});
zvezda(.27, .12, 22, "#fff");
zvezda(.77, .25, 16, RO);
zvezda(.04, .78, 18, ZE);
zvezda(.96, .76, 20, "#ffd84a");
lepi("lowlife", .035, .14, 118, -.2);
lepi("label", .27, .25, 96, .16);
lepi("label-neon", .78, .08, 96, -.1);
polaroid("v2", .955, .22, 150, .1, "giveaway");
polaroid("v5", .79, .8, 118, -.08);
polaroid("v7", .07, .9, 112, .09, "vila");
lepi("lowlife", .965, .68, 70, .22);
lepi("label", .3, .965, 64, -.06);
lepi("lowlife", .17, .985, 58, -.14);
slap("@lowlifepartylife", .73, .965, .05, LJ);
slap("@lowlife.label", .25, .78, -.07, "#b07cec");
} else {
sprej("LOW LIFE", TIT, 96, .32, .085, -.08, LJ, CR, {
sjaj: 1
});
sprej("lowlife", DAF, 80, .8, .13, -.12, RO, null, {
kapi: false
});
sprej("KG 034", ANT, 64, .5, .985, -.02, "#efe8f7", null, {
samoObod: 1,
kapi: false
});
sprej("RUNDA III", TIT, 46, .82, .9, .06, "#c95cff", CR);
lepi("lowlife", .07, .2, 92, -.2);
lepi("label", .94, .28, 84, .16);
polaroid("v2", .1, .54, 96, .12);
lepi("label-neon", .93, .6, 70, -.1);
lepi("lowlife", .08, .86, 64, -.14);
polaroid("v5", .9, .78, 84, -.1);
slap("@lowlifepartylife", .3, .93, .05, LJ);
}
const tm = x.createRadialGradient(w / 2, h * .5, 0, w / 2, h * .5, Math.max(w, h) * .62);
tm.addColorStop(0, `rgba(6,2,12,${tel ? .8 : .76})`);
tm.addColorStop(.5, "rgba(6,2,12,.5)");
tm.addColorStop(1, "rgba(6,2,12,.08)");
x.fillStyle = tm;
x.fillRect(0, 0, w, h);
if (tel) {
x.fillStyle = "rgba(6,2,12,.25)";
x.fillRect(0, 0, w, h);
}
x.globalCompositeOperation = "screen";
for (const [gx, gy, gr, boja] of [ [ .06, .1, .55, "rgba(140,60,255,.38)" ], [ .97, .88, .5, "rgba(255,45,140,.24)" ], [ .5, 1.08, .42, "rgba(57,255,122,.13)" ], [ .98, .05, .3, "rgba(62,197,255,.14)" ] ]) {
const R = Math.max(w, h) * gr, g = x.createRadialGradient(gx * w, gy * h, 0, gx * w, gy * h, R);
g.addColorStop(0, boja);
g.addColorStop(1, "rgba(0,0,0,0)");
x.fillStyle = g;
x.fillRect(0, 0, w, h);
}
x.globalCompositeOperation = "source-over";
}
s.natpisi = [ [ "ne snimaj", DAF, S(.1), "puno", tel ? .7 : .84, tel ? .72 : .82, -.06, 1, N, "#d8ffe4" ], [ "trap room", '"Tilt Neon", sans-serif', S(.055), "cev", tel ? .3 : .13, tel ? .3 : .79, .04, 0, "#ff3d9a", "#ffe0f0" ] ].map(([t, f, v, mod, px, py, rot, krc, nb, jz], i) => ({
c: znak(t, f, v, mod, nb, jz),
x: px * w,
y: py * h,
rot: rot,
krc: krc,
faza: i * 1.7
}));
const VV = {
a: [ .66, .62, .89, .84 ],
b: [ .56, .56, .93, .87 ],
c: [ .74, .7, .92, .86 ]
}[document.documentElement.dataset.pVault] || [ .66, .62, .89, .84 ];
s.vv = document.documentElement.dataset.pVault || "a";
let dw = tel ? w * VV[0] : Math.min(w * .26, h * .4), dh = dw * 1.8;
if (dh > h * VV[1]) {
dh = h * VV[1];
dw = dh / 1.8;
}
const dx = w / 2, dy = h * VV[tel ? 3 : 2] - dh / 2, ox = dx - dw / 2, oy = dy - dh / 2, ft = dw * .07;
s.vr = {
dw: dw,
dh: dh,
dx: dx,
dy: dy,
ox: ox,
oy: oy,
Z: Math.max(w * 1.25 / dw, h * 1.25 / dh)
};
const vc = s.ulica = new OffscreenCanvas(w, h), v = vc.getContext("2d");
plocice(v, tel ? 30 : 42, .8);
const pod = v.createLinearGradient(0, oy + dh, 0, h);
pod.addColorStop(0, "#020504");
pod.addColorStop(1, "#000");
v.fillStyle = pod;
v.fillRect(0, oy + dh, w, h);
const sv = v.createRadialGradient(dx, oy - dh * .2, 0, dx, oy - dh * .2, dw * 2.4);
sv.addColorStop(0, "rgba(57,255,122,.16)");
sv.addColorStop(1, "rgba(57,255,122,0)");
v.fillStyle = sv;
v.fillRect(0, 0, w, h);
const tm = v.createRadialGradient(dx, dy, dh * .4, dx, dy, Math.max(w, h) * .75);
tm.addColorStop(0, "rgba(0,0,0,0)");
tm.addColorStop(1, "rgba(0,0,0,.75)");
v.fillStyle = tm;
v.fillRect(0, 0, w, h);
v.fillStyle = "#16201b";
v.fillRect(ox - ft, oy - ft, dw + ft * 2, dh + ft);
v.fillStyle = "rgba(190,255,215,.12)";
v.fillRect(ox - ft, oy - ft, dw + ft * 2, 2);
v.fillRect(ox - ft, oy - ft, 2, dh + ft);
v.fillStyle = "#0b120e";
v.fillRect(ox - ft * .35, oy - ft * .35, dw + ft * .7, dh + ft * .35);
v.fillStyle = "#0d1611";
v.fillRect(ox - ft * 2, oy + dh, dw + ft * 4, ft * .9);
v.fillStyle = "rgba(190,255,215,.08)";
v.fillRect(ox - ft * 2, oy + dh, dw + ft * 4, 1);
v.fillStyle = "rgba(0,0,0,.6)";
for (let i = 0; i < 9; i++) for (const zx of [ ox - ft * .68, ox + dw + ft * .68 ]) {
const zy = oy + dh * (i + .5) / 9;
v.beginPath();
v.arc(zx, zy, Math.max(1.5, ft * .13), 0, 7);
v.fill();
v.fillStyle = "rgba(190,255,215,.16)";
v.fillRect(zx - 1, zy - 1.5, 1, 1);
v.fillStyle = "rgba(0,0,0,.6)";
}
{
const kw = Math.max(16, dw * .11), kh = kw * 1.55, kx = ox + dw + ft * 2.2, ky = oy + dh * .4;
v.fillStyle = "#0a100d";
v.fillRect(kx, ky, kw, kh);
v.strokeStyle = "rgba(190,255,215,.14)";
v.lineWidth = 1;
v.strokeRect(kx + .5, ky + .5, kw - 1, kh - 1);
v.fillStyle = "rgba(200,255,220,.13)";
for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) v.fillRect(kx + kw * (.14 + b * .27), ky + kh * (.3 + a * .16), kw * .18, kh * .09);
v.fillStyle = "#ff2a3a";
v.shadowColor = "#ff2a3a";
v.shadowBlur = 12;
v.beginPath();
v.arc(kx + kw / 2, ky + kh * .13, Math.max(2, kw * .07), 0, 7);
v.fill();
v.shadowBlur = 0;
}
v.clearRect(ox, oy, dw, dh);
s.znakVrata = znak("the vault", '"Tilt Neon", sans-serif', Math.max(tel ? 28 : 40, dw * (s.vv === "c" ? .22 : s.vv === "a" ? .27 : .36)), "puno");
const LW = Math.max(40, Math.round(dw / 2)), LH = Math.max(80, Math.round(dh));
const krilo = lev => {
const c = new OffscreenCanvas(LW, LH), q = c.getContext("2d");
if (!lev) {
q.translate(LW, 0);
q.scale(-1, 1);
}
const g = q.createLinearGradient(0, 0, LW, 0);
g.addColorStop(0, "#1b2520");
g.addColorStop(.55, "#26332c");
g.addColorStop(1, "#1f2a24");
q.fillStyle = g;
q.fillRect(0, 0, LW, LH);
for (let i = 0; i < LH * .8; i++) {
q.fillStyle = `rgba(${r() < .5 ? "255,255,255" : "0,0,0"},${(r() * .04).toFixed(3)})`;
q.fillRect(0, r() * LH, LW, 1);
}
const m = LW * .1;
q.lineWidth = 2;
q.strokeStyle = "rgba(0,0,0,.5)";
q.strokeRect(m, m, LW - m * 1.6, LH * .8 - m);
q.strokeStyle = "rgba(190,255,215,.06)";
q.strokeRect(m + 2, m + 2, LW - m * 1.6, LH * .8 - m);
const vx = LW * .32, vy = LH * .12, vw = LW * .38, vh = LH * .2, gs = q.createLinearGradient(0, vy, 0, vy + vh);
gs.addColorStop(0, "rgba(70,255,140,.38)");
gs.addColorStop(1, "rgba(8,40,20,.95)");
q.fillStyle = gs;
q.fillRect(vx, vy, vw, vh);
q.save();
q.beginPath();
q.rect(vx, vy, vw, vh);
q.clip();
q.strokeStyle = "rgba(0,0,0,.4)";
q.lineWidth = 1;
const kr = vw / 5;
for (let d = -vh; d < vw + vh; d += kr) {
q.beginPath();
q.moveTo(vx + d, vy);
q.lineTo(vx + d + vh, vy + vh);
q.moveTo(vx + d + vh, vy);
q.lineTo(vx + d, vy + vh);
q.stroke();
}
q.fillStyle = "rgba(255,255,255,.08)";
q.beginPath();
q.moveTo(vx, vy);
q.lineTo(vx + vw * .5, vy);
q.lineTo(vx, vy + vh * .7);
q.fill();
q.restore();
q.strokeStyle = "#080c0a";
q.lineWidth = Math.max(2, LW * .025);
q.strokeRect(vx, vy, vw, vh);
const by = LH * .5, bh = Math.max(4, LH * .024), b0 = LW * .14, b1 = LW * .94, gb = q.createLinearGradient(0, by, 0, by + bh);
gb.addColorStop(0, "#6a7a71");
gb.addColorStop(.45, "#3e4c45");
gb.addColorStop(1, "#1a221e");
q.fillStyle = gb;
q.fillRect(b0, by, b1 - b0, bh);
q.fillStyle = "#0e1411";
q.fillRect(b0 - LW * .03, by - bh * .5, LW * .05, bh * 2);
q.fillRect(b1 - LW * .03, by - bh * .5, LW * .05, bh * 2);
const ky = LH * .85;
q.fillStyle = "#2a3430";
q.fillRect(0, ky, LW, LH - ky);
q.fillStyle = "rgba(190,255,215,.1)";
q.fillRect(0, ky, LW, 1.5);
q.strokeStyle = "rgba(255,255,255,.05)";
q.lineWidth = 1;
const ks = Math.max(5, LW * .05);
for (let a = ky + ks * .6, red = 0; a < LH; a += ks * .8, red++) for (let b = red % 2 * ks * .5; b < LW; b += ks) {
q.beginPath();
q.moveTo(b, a);
q.lineTo(b + ks * .35, a - ks * .18);
q.stroke();
}
const gp = q.createLinearGradient(0, LH * .55, 0, LH);
gp.addColorStop(0, "rgba(0,0,0,0)");
gp.addColorStop(1, "rgba(0,0,0,.4)");
q.fillStyle = gp;
q.fillRect(0, 0, LW, LH);
for (let i = 0; i < 26; i++) {
const sx = r() * LW, sy = LH * (.25 + r() * .6), l = LW * (.04 + r() * .14);
q.strokeStyle = `rgba(200,255,220,${(.04 + r() * .07).toFixed(3)})`;
q.beginPath();
q.moveTo(sx, sy);
q.lineTo(sx + l, sy + (r() - .5) * l * .4);
q.stroke();
}
q.fillStyle = "#0c120f";
for (const hy of [ .1, .5, .9 ]) q.fillRect(0, LH * hy - LH * .03, LW * .04, LH * .06);
q.setTransform(1, 0, 0, 1, 0, 0);
if (lev) {
q.save();
q.translate(LW * .64, LH * .38);
q.rotate(-.18);
const rr = LW * .13;
q.fillStyle = "rgba(236,232,222,.85)";
q.beginPath();
q.arc(0, 0, rr, 0, 7);
q.fill();
q.strokeStyle = "#c4182c";
q.lineWidth = rr * .14;
q.beginPath();
q.arc(0, 0, rr * .82, 0, 7);
q.stroke();
q.fillStyle = "#111";
q.font = `900 ${Math.round(rr * .8)}px Arial, sans-serif`;
q.textAlign = "center";
q.textBaseline = "middle";
q.fillText("18+", 0, rr * .05);
q.restore();
} else {
q.save();
q.translate(LW * .5, LH * .66);
q.rotate(.06);
q.fillStyle = "rgba(225,220,205,.16)";
q.beginPath();
q.moveTo(-LW * .2, -LH * .05);
q.lineTo(LW * .16, -LH * .055);
q.lineTo(LW * .2, -LH * .01);
q.lineTo(LW * .05, LH * .05);
q.lineTo(-LW * .18, LH * .04);
q.closePath();
q.fill();
q.restore();
}
return c;
};
s.krila = [ krilo(true), krilo(false) ];
{
const vel = tel ? Math.min(dw * .055, 11) : Math.min(dw * .08, 20), pad = 18, c = new OffscreenCanvas(Math.ceil(vel * .6 + pad * 2), Math.ceil(vel * 2 + pad * 2)), q = c.getContext("2d");
q.lineWidth = Math.max(2.5, vel * .24);
q.lineCap = q.lineJoin = "round";
q.shadowColor = "#39ff7a";
q.shadowBlur = 14;
q.strokeStyle = "#8dffb4";
q.beginPath();
q.moveTo(pad, pad);
q.lineTo(pad + vel * .6, pad + vel);
q.lineTo(pad, pad + vel * 2);
q.stroke();
q.stroke();
s.strela = {
c: c,
vel: vel,
vx: pad + vel * .6,
vy: pad + vel
};
}
{
const zv = s.znakVrata.height * .42;
s.zvY = Math.max(oy - ft - zv * .55, (tel ? 58 : 66) + zv * .5);
}
if (!P.podrum.tex) {
const n = 128, t = new OffscreenCanvas(n, n), tx = t.getContext("2d"), im = tx.createImageData(n, n);
const okt = [ 8, 16, 32 ].map(k => Array.from({
length: k * k
}, () => r()));
const val = (g, k, i, j) => {
const fx = i / n * k, fy = j / n * k, x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0, sx = ax * ax * (3 - 2 * ax), sy = ay * ay * (3 - 2 * ay), G = (a, b) => g[b % k * k + a % k];
return (G(x0, y0) * (1 - sx) + G(x0 + 1, y0) * sx) * (1 - sy) + (G(x0, y0 + 1) * (1 - sx) + G(x0 + 1, y0 + 1) * sx) * sy;
};
for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
const q = val(okt[0], 8, i, j) * .55 + val(okt[1], 16, i, j) * .3 + val(okt[2], 32, i, j) * .15, a = Math.min(1, Math.max(0, (q - .38) * 2)), o = (j * n + i) * 4;
im.data[o] = 70;
im.data[o + 1] = 120;
im.data[o + 2] = 90;
im.data[o + 3] = a * 255;
}
tx.putImageData(im, 0, 0);
P.podrum.tex = t;
}
s.fw = Math.ceil(w / 8);
s.fh = Math.ceil(h / 8);
s.fog = new OffscreenCanvas(s.fw, s.fh);
s.fx = s.fog.getContext("2d");
s.pat = s.fx.createPattern(P.podrum.tex, "repeat");
const sek = s.c.closest(".karta"), sil = sek.querySelector(".podrum-silazak");
s.hint = sil && sil.querySelector("p");
s.ki = Okret.karte.indexOf(sek);
s.put = sil ? Math.max(h * .4, sil.offsetHeight) : 0;
s.sad = sek.querySelector(".podrum-sadrzaj");
if (s.hint) {
let o = 0, e = sil;
while (e && e !== sek) {
o += e.offsetTop;
e = e.offsetParent;
}
s.hint.style.top = Math.round(oy + dh + ft * .9 + Math.max(6, (h - oy - dh - ft * .9 - 52) / 2) - o) + "px";
}
},
crtaj(x, s, t, u) {
const {w: w, h: h} = s, T = mirno.matches ? 0 : t;
const o = Okret._(), y = o.sad === s.ki ? o.ys - o.pocetak[s.ki] : o.sad > s.ki ? 1e9 : 0;
const cl = q => Math.min(1, Math.max(0, q)), ez = q => q * q * (3 - 2 * q);
const k = s.put ? cl(y / s.put) : 1;
if (s.sad) {
const e = ez(cl((k - .45) / .55)), pe = e >= .97 ? "" : "none";
if (s.sad.style.pointerEvents !== pe) s.sad.style.pointerEvents = pe;
const T = s.sad.offsetTop - y, tr = e >= 1 ? "" : `translateY(${((1 - e) * (h * .5 - T)).toFixed(1)}px) scale(${(.1 + .9 * e).toFixed(3)})`, op = e >= 1 ? "" : Math.min(1, e * 1.8).toFixed(2);
if (s.sad.style.transform !== tr) s.sad.style.transform = tr;
if (s.sad.style.opacity !== op) s.sad.style.opacity = op;
}
const ho = Math.max(0, 1 - k * 5).toFixed(2);
if (s.hint && s.hint.style.opacity !== ho) s.hint.style.opacity = ho;
const fin = ez(cl((k - .7) / .3));
if (fin < 1) {
const V = s.vr, otv = ez(cl((k - .03) / .27)), ze = ez(cl((k - .16) / .38)), Z = 1 + ze * ze * (V.Z - 1);
const cx = V.dx + (w / 2 - V.dx) * ze, cy = V.dy + (h * .5 - V.dy) * ze;
const sc = .3 + .7 * ((Z - 1) / (V.Z - 1)), RI = .2, RU = .34, SI = .75, VI = 2.3, OKO = 1.55, FO = h * .85 * sc;
const put = cl((k - .22) / .7) * 10 + (mirno.matches ? 0 : Math.sin(T * .9) * .03), kz = put * RU - 1.2, ky = -put * RI + OKO;
const hy = cy - h * .42 * sc;
const pr = (X, Y, Zz) => {
const d = Math.max(.12, Zz - kz);
return [ cx + X * FO / d, hy - (Y - ky) * FO / d, d ];
};
x.fillStyle = "#000";
x.fillRect(0, 0, w, h);
if (otv > .001) {
const j0 = Math.max(0, Math.floor(kz / RU)), j1 = j0 + 26;
const kr = pr(0, -j1 * RI + 1, j1 * RU), gl = x.createRadialGradient(kr[0], kr[1], 0, kr[0], kr[1], FO * 1.6 / kr[2] + 40);
gl.addColorStop(0, "rgba(110,255,150,.6)");
gl.addColorStop(.35, "rgba(57,255,122,.18)");
gl.addColorStop(1, "rgba(57,255,122,0)");
x.fillStyle = gl;
x.fillRect(0, 0, w, h);
const poli = (P4, boja) => {
x.fillStyle = boja;
x.beginPath();
x.moveTo(P4[0][0], P4[0][1]);
for (let i = 1; i < 4; i++) x.lineTo(P4[i][0], P4[i][1]);
x.closePath();
x.fill();
};
for (let j = j1; j >= j0; j--) {
const y0 = -j * RI, z0 = j * RU, z1 = z0 + RU, d = z0 - kz;
if (z1 - kz < .15) continue;
const sv = Math.min(1, 1.5 / Math.max(.4, d)) * (1 - .4 * fin), q = (r0, g0, b0) => `rgb(${r0 * sv | 0},${g0 * sv | 0},${b0 * sv | 0})`;
const L0 = pr(-SI, y0, z0), R0 = pr(SI, y0, z0), L1 = pr(-SI, y0, z1), R1 = pr(SI, y0, z1);
const Lc0 = pr(-SI, y0 + VI, z0), Rc0 = pr(SI, y0 + VI, z0), Lc1 = pr(-SI, y0 + VI, z1), Rc1 = pr(SI, y0 + VI, z1);
const Lr = pr(-SI, y0 + RI, z0), Rr = pr(SI, y0 + RI, z0);
poli([ Lc0, Rc0, Rc1, Lc1 ], q(4, 10, 8));
poli([ Lc0, Lc1, L1, L0 ], q(16, 44, 35));
poli([ Rc0, Rc1, R1, R0 ], q(14, 40, 32));
poli([ Lr, Rr, R0, L0 ], q(10, 22, 17));
poli([ L0, R0, R1, L1 ], q(34, 70, 52));
x.strokeStyle = `rgba(150,255,190,${.45 * sv})`;
x.lineWidth = Math.max(1, FO / Math.max(.3, d) * .006);
x.beginPath();
x.moveTo(L0[0], L0[1]);
x.lineTo(R0[0], R0[1]);
x.stroke();
if (j % 2 === 0) {
x.strokeStyle = `rgba(0,0,0,${.35 * sv})`;
x.lineWidth = 1;
for (const f of [ .35, .7 ]) {
const a1 = pr(-SI, y0 + VI * f, z0), a2 = pr(-SI, y0 + VI * f, z1 + RU), b1 = pr(SI, y0 + VI * f, z0), b2 = pr(SI, y0 + VI * f, z1 + RU);
x.beginPath();
x.moveTo(a1[0], a1[1]);
x.lineTo(a2[0], a2[1]);
x.moveTo(b1[0], b1[1]);
x.lineTo(b2[0], b2[1]);
x.stroke();
}
}
if (j % 4 === 0) {
const kk = j % 12 === 0 && !mirno.matches && Math.sin(T * 7 + j) > .55 ? .2 : 1, n1 = pr(-SI * .45, y0 + VI - .03, z0 + RU / 2), n2 = pr(SI * .45, y0 + VI - .03, z0 + RU / 2);
x.save();
x.globalCompositeOperation = "lighter";
x.strokeStyle = `rgba(140,255,180,${.9 * sv * kk})`;
x.shadowColor = "#39ff7a";
x.shadowBlur = Math.min(40, FO / d * .05);
x.lineWidth = Math.max(1.5, FO / d * .012);
x.beginPath();
x.moveTo(n1[0], n1[1]);
x.lineTo(n2[0], n2[1]);
x.stroke();
x.restore();
}
}
}
if (Z < V.Z * .98) {
x.save();
x.translate(cx, cy);
x.scale(Z, Z);
x.translate(-V.dx, -V.dy);
const th = otv * 1.42, lw = V.dw / 2, f = 1 / (1 + Math.sin(th) * .55), dd = V.dh / 2;
for (const sm of [ 1, -1 ]) {
const hx = sm > 0 ? V.ox : V.ox + V.dw, fx = hx + sm * lw * Math.cos(th);
const tex = s.krila[sm > 0 ? 0 : 1], N = otv < .001 ? 1 : s.tel ? 16 : 32, Wk = fx - hx, sw = tex.width / N;
for (let j = 0; j < N; j++) {
const u0 = j / N, u1 = (j + 1) / N, xa = hx + Wk * u0, xb = hx + Wk * u1, hh = dd * (1 - (1 - f) * (u0 + u1) / 2);
x.drawImage(tex, sm > 0 ? tex.width * u0 : tex.width * (1 - u1), 0, sw, tex.height, Math.min(xa, xb), V.dy - hh, Math.abs(xb - xa) + .7, hh * 2);
}
if (otv > .02) {
x.fillStyle = `rgba(0,0,0,${Math.min(.6, otv * .7).toFixed(2)})`;
x.beginPath();
x.moveTo(hx, V.dy - dd);
x.lineTo(fx, V.dy - dd * f);
x.lineTo(fx, V.dy + dd * f);
x.lineTo(hx, V.dy + dd);
x.closePath();
x.fill();
}
}
x.drawImage(s.ulica, 0, 0, w, h);
x.globalCompositeOperation = "lighter";
const zk = !mirno.matches && Math.sin(T * 1.3) > .9 ? Math.sin(T * 40) > 0 ? .2 : .85 : .95;
x.globalAlpha = zk;
x.drawImage(s.znakVrata, V.dx - s.znakVrata.width / 2, s.zvY - s.znakVrata.height / 2);
const sa = 0;
if (sa > 0) {
const S = s.strela, vel = S.vel, od = V.dw * (s.tel ? .3 : .36);
for (const st of [ -1, 1 ]) for (let i = 0; i < 3; i++) {
const ph = ((T * 1.4 - i * .18) % 1 + 1) % 1, gur = Math.sin(ph * Math.PI) * vel * .7, b = .35 + .65 * Math.sin(ph * Math.PI);
const ay = V.dy + V.dh * (i - 1) * .3, tx = st < 0 ? V.ox - od + gur : V.ox + V.dw + od - gur;
x.globalAlpha = sa * b;
if (st < 0) x.drawImage(S.c, tx - S.vx, ay - S.vy); else {
x.save();
x.translate(tx, ay);
x.scale(-1, 1);
x.drawImage(S.c, -S.vx, -S.vy);
x.restore();
}
}
}
x.globalAlpha = 1;
x.globalCompositeOperation = "source-over";
x.restore();
}
}
if (fin > 0) {
x.globalAlpha = fin;
x.drawImage(s.zid, 0, 0, w, h);
x.globalCompositeOperation = "lighter";
for (const n of s.natpisi) {
let a = (.78 + .08 * Math.sin(t * 2 + n.faza) + u * .3) * (s.tel ? .45 : .6) * fin;
if (n.krc && !mirno.matches && Math.sin(t * 1.1 + n.faza) > .93) a *= Math.sin(t * 47) > 0 ? .15 : .8;
x.save();
x.globalAlpha = Math.min(1, a);
x.translate(n.x, n.y);
x.rotate(n.rot);
x.drawImage(n.c, -n.c.width / 2, -n.c.height / 2);
x.restore();
}
x.globalCompositeOperation = "source-over";
x.globalAlpha = 1;
}
const f = s.fx, fw = s.fw, fh = s.fh;
f.globalCompositeOperation = "source-over";
f.clearRect(0, 0, fw, fh);
for (const [sk, vx, vy, al] of [ [ 1.6, 2.2, .9, .8 ], [ 2.6, -1.3, -.6, .6 ] ]) {
s.pat.setTransform((new DOMMatrix).translate(T * vx, T * vy + k * 40).scale(sk * fw / 128 * .5));
f.globalAlpha = al;
f.fillStyle = s.pat;
f.fillRect(0, 0, fw, fh);
}
f.globalAlpha = 1;
f.globalCompositeOperation = "destination-in";
const gus = 1 + Math.sin(Math.PI * cl((k - .3) / .6)) * .6;
const dis = 1 + .1 * Math.sin(T * .35), RR = Math.hypot(fw, fh) / 2, g = f.createRadialGradient(fw / 2, fh * .45, RR * .22 / gus * dis, fw / 2, fh * .45, RR * .95);
g.addColorStop(0, "rgba(0,0,0,0)");
g.addColorStop(.5, "rgba(0,0,0,.35)");
g.addColorStop(1, "rgba(0,0,0,1)");
f.fillStyle = g;
f.fillRect(0, 0, fw, fh);
f.globalCompositeOperation = "destination-out";
const mx = mis.x / 8, my = mis.y / 8, mg = f.createRadialGradient(mx, my, 0, mx, my, 28);
mg.addColorStop(0, "rgba(0,0,0,.7)");
mg.addColorStop(1, "rgba(0,0,0,0)");
f.fillStyle = mg;
f.fillRect(0, 0, fw, fh);
x.imageSmoothingEnabled = true;
x.globalAlpha = .7;
x.drawImage(s.fog, 0, 0, w, h);
x.globalAlpha = 1;
}
},
shop: {
crtaj(x, s, t, u) {
const [pod, zn, jak] = {
bela: [ "#f4f0fb", "214,199,238", "139,85,183" ],
lila: [ "#cdb7ef", "224,209,250", "255,255,255" ],
tamna: [ "#5b2f8e", "112,66,166", "214,180,255" ]
}[(window.LOWLIFE || {}).shopTon || "bela"];
x.fillStyle = pod;
x.fillRect(0, 0, s.w, s.h);
const kx = s.w < 700 ? 92 : 132, ky = kx * .963, pom = t * 9 % (kx * 2);
for (let j = -2, y = -ky; y < s.h + ky; y += ky, j++) for (let i = -3, a = -kx * 3 + pom; a < s.w + kx; a += kx, 
i++) {
const m = i + j & 1, d = Math.hypot(a - mis.x, y - mis.y), bl = Math.max(0, 1 - d / 300), v = ky * (m ? .53 : .68), sc = v / (m ? 663 : 620);
x.save();
x.translate(a, y);
x.scale(sc, sc);
x.translate(m ? -219 : -450, m ? -331 : -445);
x.fillStyle = bl > .02 || u > .05 ? `rgba(${jak},${.12 + bl * .6 + u * .4})` : `rgba(${zn},.42)`;
if (bl > .02) {
const f = x.fillStyle;
x.fillStyle = `rgba(${zn},.42)`;
x.fill(m ? ZNAK : MONO);
x.fillStyle = f;
}
x.fill(m ? ZNAK : MONO);
x.restore();
}
}
},
xp: {
crtaj(x, s, t, u) {
const k = s.w < 700 ? 78 : 112;
x.lineJoin = "miter";
for (let a = k / 2, c = 0; a < s.w + k; a += k, c++) {
const br = 26 + c * 37 % 5 * 13;
for (let j = -1; j < s.h / (k * .62) + 2; j++) {
const y = s.h + k - (t * br * (1 + u * 3) + j * k * .62 + c * 41) % (s.h + k * 2);
const d = Math.hypot(a - mis.x, y - mis.y), bl = Math.max(0, 1 - d / 330), vis = y / s.h;
x.globalAlpha = s.w < 981 ? .4 : 1;
x.strokeStyle = bl > .05 || u > .3 ? `rgba(214,255,60,${.12 + bl * .75 + u * .3})` : `rgba(130,160,255,${.1 + .26 * vis})`;
x.lineWidth = 3 + bl * 4;
x.beginPath();
x.moveTo(a - k * .26, y + k * .15);
x.lineTo(a, y - k * .08);
x.lineTo(a + k * .26, y + k * .15);
x.stroke();
}
}
}
},
kraj: {
pripremi(s) {
const tel = s.w < 981, vis = s.h * (tel ? .25 : .7), sc = vis / 532, cx = s.w * (tel ? .5 : .76), cy = s.h * (tel ? .755 : .49), g = s.g || 1;
const jak = s.w < 700 ? .3 : tel ? s.h < 780 ? .3 : .9 : 1, lw = 1 / Math.max(sc, .6);
const sloj = upaljen => {
const c = new OffscreenCanvas(Math.ceil(s.w * g), Math.ceil(s.h * g)), x = c.getContext("2d");
x.scale(g, g);
x.translate(cx - 205 * sc, cy - vis / 2);
x.scale(sc, sc);
x.translate(-1332, -635);
x.lineJoin = "round";
if (!upaljen) {
x.strokeStyle = "rgba(120,80,160,.28)";
x.lineWidth = 5 * lw;
x.stroke(REC);
return c;
}
x.shadowColor = `rgba(190,90,255,${.9 * jak})`;
for (const [w, a, c2, sb] of [ [ 60, .06, "139,60,220", 0 ], [ 34, .14, "160,70,240", 0 ], [ 16, .32, "185,100,255", 40 ], [ 7, .75, "215,160,255", 18 ], [ 2.6, 1, "255,245,255", 8 ] ]) {
x.shadowBlur = sb;
x.strokeStyle = `rgba(${c2},${a * jak})`;
x.lineWidth = w * lw * .7;
x.stroke(REC);
}
return c;
};
s.neon = {
mrtav: sloj(false),
ziv: sloj(true),
cx: cx,
cy: cy,
vis: vis,
jak: jak
};
},
crtaj(x, s, t, u) {
const N = s.neon, {cx: cx, cy: cy, vis: vis, jak: jak} = N;
const kar = s.c.closest(".karta"), tu = Okret.sad === kar;
if (tu && s.t0 == null) s.t0 = t;
if (!tu) s.t0 = null;
const tt = mirno.matches ? 9 : t - (s.t0 ?? t), upali = [ [ 0, 0 ], [ .25, 1 ], [ .32, 0 ], [ .5, .9 ], [ .56, .15 ], [ .66, 1 ], [ .95, .35 ], [ 1.02, 1 ] ];
let v = 0;
for (const [a, b] of upali) if (tt >= a) v = b;
if (tt > 1.2 && !mirno.matches) {
const f = t % 7.3;
if (f < .07 || f > .14 && f < .19) v = .3; else if (f > 3.9 && f < 3.95) v = .55;
v *= .96 + .04 * Math.sin(t * 47);
}
x.drawImage(N.mrtav, 0, 0, s.w, s.h);
if (v > .01) {
x.globalAlpha = Math.min(1, v + u * .05);
x.drawImage(N.ziv, 0, 0, s.w, s.h);
x.globalAlpha = 1;
}
if (v > .5) {
const g = x.createRadialGradient(cx, cy, 0, cx, cy, vis * .9);
g.addColorStop(0, `rgba(150,60,230,${.16 * v * jak})`);
g.addColorStop(1, "rgba(150,60,230,0)");
x.fillStyle = g;
x.fillRect(0, 0, s.w, s.h);
}
}
}
};
const platna = new Map;
document.querySelectorAll("canvas.poz").forEach(c => platna.set(c.closest(".karta"), {
c: c,
x: c.getContext("2d"),
p: P[c.dataset.poz],
w: 0,
h: 0,
udar: 0
}));
document.addEventListener("karta:krece", e => {
const s = platna.get(e.detail.ka);
if (s) s.udar = -.08;
});
addEventListener("primer:promena", e => {
if (e.detail.tema === "vault") for (const s of platna.values()) if (s.p === P.podrum) s.w = 0;
});
function jedno(s, sada, dt) {
const bina = document.getElementById("bina"), w = bina.clientWidth, h = bina.clientHeight;
if (w !== s.w || h !== s.h) {
s.w = w;
s.h = h;
const g = Math.min(devicePixelRatio || 1, w < 700 ? 1 : .8);
s.c.width = w * g;
s.c.height = h * g;
s.g = g;
s.p.pripremi?.(s);
s.crtano = false;
}
if (mirno.matches && s.crtano && !s.p.brzo) return;
if (s.crtano && !s.p.brzo && sada - (s.kad || 0) < 30) return;
s.kad = sada;
s.udar = s.udar < 0 ? s.udar + dt >= 0 ? 1 : s.udar + dt : Math.max(0, s.udar - dt * 1.25);
const u = s.udar > 0 ? s.udar * s.udar : 0;
s.x.setTransform(s.g, 0, 0, s.g, 0, 0);
s.x.clearRect(0, 0, w, h);
s.p.crtaj(s.x, s, mirno.matches ? 4 : sada / 1e3, mirno.matches ? 0 : u);
s.crtano = true;
}
let pre = 0, sat = 0;
window.Pozadine = {
kadar(sada) {
const dt = Math.min(.05, (sada - pre) / 1e3);
pre = sada;
if (!Okret.ide) sat += dt * 1e3;
mis.x += (mis.cx - mis.x) * .09;
mis.y += (mis.cy - mis.y) * .09;
const o = Okret.ide, bina = document.getElementById("bina");
for (const [k, s] of platna) if (o ? k === Okret.karte[o.a] || k === Okret.karte[o.b] : k === Okret.sad) {
if (o && s.w === bina.clientWidth && s.h === bina.clientHeight && s.crtano) continue;
jedno(s, sat, dt);
}
}
};
})();
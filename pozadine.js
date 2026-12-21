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
const znak = (txt, font, vel, mod) => {
const p = new OffscreenCanvas(10, 10), q = p.getContext("2d");
q.font = `${vel}px ${font}`;
const sir = q.measureText(txt).width, pad = vel * .9;
p.width = sir + pad * 2;
p.height = vel * 1.5 + pad * 2;
q.font = `${vel}px ${font}`;
q.textBaseline = "middle";
q.lineJoin = "round";
const tx = pad, ty = p.height / 2, crt = (blur, a, lw, boja) => {
q.shadowColor = N;
q.shadowBlur = blur;
q.globalAlpha = a;
q.strokeStyle = q.fillStyle = boja;
q.lineWidth = lw;
mod === "cev" ? q.strokeText(txt, tx, ty) : q.fillText(txt, tx, ty);
};
crt(vel * .9, .55, vel * .06, N);
crt(vel * .35, .8, vel * .05, N);
crt(vel * .08, 1, vel * .025, "#d8ffe4");
return p;
};
const S = f => Math.max(tel ? 30 : 40, m * f), DAF = 'MrDafoe, "Mr Dafoe", cursive', ANT = "Anton, sans-serif";
const zc = s.zid = new OffscreenCanvas(w, h), x = zc.getContext("2d");
plocice(x, tel ? 38 : 54, 1);
const vg = x.createRadialGradient(w / 2, h * .45, 0, w / 2, h * .45, Math.max(w, h) * .62);
vg.addColorStop(0, "rgba(1,5,3,.72)");
vg.addColorStop(1, "rgba(1,5,3,.05)");
x.fillStyle = vg;
x.fillRect(0, 0, w, h);
s.natpisi = [ [ "ne snimaj", DAF, S(.1), "puno", .86, .8, -.06, 1 ] ].map(([t, f, v, mod, px, py, rot, krc], i) => ({
c: znak(t, f, v, mod),
x: px * w,
y: py * h,
rot: rot,
krc: krc,
faza: i * 1.7
}));
let dw = tel ? w * .5 : Math.min(w * .22, h * .34), dh = dw * 1.8;
if (dh > h * .56) {
dh = h * .56;
dw = dh / 1.8;
}
const dx = w / 2, dy = h * .52, ox = dx - dw / 2, oy = dy - dh / 2, ft = dw * .07;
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
v.fillStyle = "rgba(57,255,122,.25)";
v.fillRect(ox - ft * 2, oy + dh, dw + ft * 4, 1.5);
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
s.znakVrata = znak("low life", '"Tilt Neon", sans-serif', Math.max(tel ? 30 : 40, dw * .36), "puno");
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
s.zvY = oy - ft - dw * .3;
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
s.put = sil ? h * .85 : 0;
s.sad = sek.querySelector(".podrum-sadrzaj");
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
if (otv < .05) {
x.fillStyle = "rgba(57,255,122,.5)";
x.fillRect(V.ox, V.dy + V.dh / 2 - 2, V.dw, 2);
x.fillStyle = "rgba(57,255,122,.22)";
x.fillRect(V.dx - 1, V.dy - V.dh / 2, 2, V.dh);
}
x.drawImage(s.ulica, 0, 0, w, h);
x.globalCompositeOperation = "lighter";
const zk = !mirno.matches && Math.sin(T * 1.3) > .9 ? Math.sin(T * 40) > 0 ? .2 : .85 : .95;
x.globalAlpha = zk;
x.drawImage(s.znakVrata, V.dx - s.znakVrata.width / 2, s.zvY - s.znakVrata.height / 2);
const sa = Math.max(0, 1 - k * 7);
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
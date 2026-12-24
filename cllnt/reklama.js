// Reklama RK Client: caly obraz i muzyka powstaja w kodzie. t w sekundach, 120 BPM (takt bicia = 0,5 s).
(() => {
const W = 1280, H = 720, D = 32, B = .5;
const IMG = {};
const load = Promise.all(['home', 'library', 'config', 'cosmetics', 'visuals', 'lobby', 'language', 'boost', 'icon'].map(n => new Promise(r => {
  const i = new Image(); i.onload = i.onerror = r; i.src = 'img/' + n + (n === 'icon' ? '.png' : '.webp'); IMG[n] = i;
})));
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const out = v => 1 - Math.pow(1 - cl(v), 3);
const BIG = '900 {}px "Segoe UI Black","Arial Black",sans-serif';
const font = s => BIG.replace('{}', s);
const height = (x, z) => { const a = Math.abs(x); return a < 2 ? 0 : Math.min(5, Math.floor((a - 1) * .42 + hash(x, z) * 1.6)); };
const mul = (c, k) => `rgb(${c.map(v => Math.round(v * k)).join()})`;
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

function world(c, pos, t, dull) {
  const g = c.createLinearGradient(0, 0, 0, 430);
  (dull ? ['#59636b', '#9aa3a8'] : ['#2a0a2e', '#ff6a2e']).forEach((x, i) => g.addColorStop(i, x));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (!dull) { c.fillStyle = '#ffd98a'; c.fillRect(560, 205, 160, 160); c.fillStyle = '#fff1c4'; c.fillRect(580, 225, 120, 120); }
  const F = 620, hz = 345, cy = 2.75 + Math.abs(Math.sin(pos * 1.6)) * .12, cx = Math.sin(pos * .22) * .5, fog = dull ? [150, 160, 165] : [240, 105, 55];
  const px = (x, z) => W / 2 + (x - cx) * F / z, py = (y, z) => hz + (cy - y) * F / z;
  const base = Math.floor(pos), fr = pos - base;
  const box = (x, y0, y1, zi, top, side) => {
    const z = zi - fr, n = Math.max(z, .35), f = z + 1; if (f < .5) return;
    const k = cl((z - 5) / 24), T = mix(top, fog, k), S = mix(side, fog, k);
    if (cy > y1) { c.fillStyle = mul(T, 1); c.beginPath(); c.moveTo(px(x, n), py(y1, n)); c.lineTo(px(x + 1, n), py(y1, n)); c.lineTo(px(x + 1, f), py(y1, f)); c.lineTo(px(x, f), py(y1, f)); c.fill(); }
    const ex = x > cx ? x : x + 1; // sciana boczna zwrocona do kamery
    if (x > cx || x + 1 < cx) { c.fillStyle = mul(S, .62); c.beginPath(); c.moveTo(px(ex, n), py(y1, n)); c.lineTo(px(ex, f), py(y1, f)); c.lineTo(px(ex, f), py(y0, f)); c.lineTo(px(ex, n), py(y0, n)); c.fill(); }
    if (z > .35) { c.fillStyle = mul(S, .85); c.fillRect(px(x, z), py(y1, z), F / z + 1, (y1 - y0) * F / z + 1); }
  };
  for (let zi = 30; zi >= 0; zi--) {
    const wz = base + zi, xs = []; for (let a = 15; a >= 0; a--) { xs.push(-a - 1); xs.push(a); }
    for (const x of xs) {
      const h = height(x, wz), v = .85 + hash(x + 9, wz) * .3, path = Math.abs(x + .5) < 1.6;
      const top = (path ? [176, 140, 92] : [92, 160, 62]).map(q => q * v), side = [134, 96, 66].map(q => q * v);
      box(x, -1, h, zi, top, side);
      if (!path && Math.abs(x) > 3 && hash(x * 3, wz * 7) > .955) {
        box(x, h, h + 3, zi, [120, 84, 50], [110, 76, 46]);
        const L = dull ? [70, 110, 60] : [200, 60, 45];
        box(x - 1, h + 2.6, h + 4, zi, L, L); box(x + 1, h + 2.6, h + 4, zi, L, L); box(x, h + 2.6, h + 5, zi, L, L);
      }
    }
  }
}
const SW = ['.........ww', '........wmw', '.......wmw.', '......wmw..', '.....wmw...', 'r...wmw....', 'rr.wmw.....', '.rrmw......', '..rr.......', '.brrr......', 'bb..rr.....'];
function sword(c, pos, hit) {
  c.save(); c.translate(1010 + Math.sin(pos * 1.6) * 14, 640 + Math.abs(Math.cos(pos * 1.6)) * 16); c.rotate(-.25 - hit * .9);
  const s = 34, col = { w: '#ffe0b0', m: '#ff6a2e', r: '#8c1c17', b: '#4a2a1a' };
  SW.forEach((r, y) => [...r].forEach((q, x) => { if (col[q]) { c.fillStyle = col[q]; c.fillRect(x * s - 60, y * s - 330, s + 1, s + 1); } }));
  c.restore();
}
function text(c, s, x, y, size, fill, sc = 1, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); c.font = font(size); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineJoin = 'round'; c.lineWidth = size * .16; c.strokeStyle = '#0a0506'; c.strokeText(s, 0, 0); c.fillStyle = fill; c.fillText(s, 0, 0); c.restore();
}
function hud(c, fps, bad, t) {
  c.textAlign = 'left'; c.textBaseline = 'middle';
  const row = (y, k, v, big) => { c.font = `700 ${big ? 46 : 26}px Consolas,monospace`; const w = c.measureText(k + v).width; c.fillStyle = '#000a'; c.fillRect(28, y - (big ? 32 : 20), w + 32, big ? 64 : 40); c.fillStyle = bad ? '#8b9196' : '#ff3b2f'; c.fillRect(28, y - (big ? 32 : 20), 5, big ? 64 : 40); c.fillStyle = bad ? '#ff4b4b' : '#ff9a2e'; c.fillText(k, 46, y); c.fillStyle = '#fff'; c.fillText(v, 46 + c.measureText(k).width, y); };
  row(64, 'FPS: ', fps, true);
  if (bad) return;
  row(126, 'CPS: ', String(11 + Math.floor(t * 5) % 4)); row(174, '', 'RK Client');
  [['W', 1, 0], ['A', 0, 1], ['S', 1, 1], ['D', 2, 1]].forEach(([k, x, y]) => { const on = k === 'W' || (k === 'A' && t % 2 < .5) || (k === 'D' && t % 2 > 1.4); c.fillStyle = on ? '#ff5a1f' : '#000a'; c.fillRect(30 + x * 58, 570 + y * 58, 52, 52); c.fillStyle = '#fff'; c.font = '700 26px Consolas,monospace'; c.textAlign = 'center'; c.fillText(k, 56 + x * 58, 597 + y * 58); });
}
const grad = c => { const g = c.createLinearGradient(-420, 0, 420, 0); g.addColorStop(0, '#ff2d3a'); g.addColorStop(.55, '#ff5a1f'); g.addColorStop(1, '#ff9a2e'); return g; };
const WORDS = [[8, 'PACZKI MODÓW'], [9, 'WŁASNY HUD'], [10, 'PELERYNY'], [11, 'FPS BOOST']];
// [obraz, srodek x, srodek y, zblizenie, podpis] we wspolrzednych screena 1920x1203
const SHOTS = [['home', 960, 601, 1, 'RK CLIENT'], ['home', 1065, 425, 2.1, 'GRAJ'], ['library', 960, 601, 1, 'BIBLIOTEKA'], ['library', 780, 410, 1.7, 'TWOJE PACZKI'],
  ['config', 960, 601, 1, 'CONFIG'], ['config', 1146, 690, 1.45, 'WŁASNY HUD'], ['config', 800, 1000, 2, 'SKRÓTY'], ['cosmetics', 960, 601, 1, 'PELERYNY'],
  ['cosmetics', 637, 470, 1.9, 'RK CAPE'], ['cosmetics', 1160, 360, 1.9, 'ZA DARMO'], ['visuals', 960, 601, 1, 'WIZUALIA'], ['visuals', 780, 310, 1.9, 'KRĘGI I CZAPKA'],
  ['visuals', 1150, 550, 1.9, 'EFEKTY'], ['lobby', 960, 601, 1, 'LOBBY'], ['lobby', 775, 423, 2.1, 'CZERWONE MENU'], ['lobby', 1515, 690, 2, 'WŁASNE TŁO'],
  ['boost', 746, 246, 1.25, 'FPS BOOST'], ['language', 960, 601, 1, 'JĘZYKI'], ['language', 1146, 420, 1.35, '6 JĘZYKÓW'], ['home', 1065, 425, 2.6, 'GRAJ'],
  ['library', 655, 300, 2.3, 'PVP'], ['cosmetics', 637, 380, 2.8, 'RK'], ['visuals', 480, 260, 3, 'SKOK'], ['home', 735, 262, 2.6, 'RK CLIENT']];
function shot(c, n, bp, kick) {
  const [k, x, y, z, cap] = SHOTS[n % SHOTS.length], im = IMG[k]; c.fillStyle = n % 2 ? '#ff4a26' : '#1d0909'; c.fillRect(0, 0, W, H);
  c.save(); c.translate(W / 2, H / 2 - 20); c.rotate((n % 2 ? .05 : -.05) * (1 - bp * .5)); const s = (1.28 - .22 * out(bp * 2.5)) * .5 * z; c.scale(s, s);
  c.shadowColor = '#000c'; c.shadowBlur = 60; if (im.naturalWidth) c.drawImage(im, -x, -y); c.restore();
  text(c, cap, W / 2, 628, 92, n % 2 ? '#fff' : '#ff9a2e', 1.35 - .35 * out(bp * 5) + kick * .06, n % 2 ? .03 : -.03);
}

function draw(c, t, brand = ['RK', 'CLIENT']) {
  t = cl(t, 0, D); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none';
  const beat = Math.floor(t / B), bp = (t % B) / B, kick = Math.pow(1 - bp, 3);
  if (t < 5) {                                              // bez RK Client: obraz naprawde zmienia sie 1,5 raza na sekunde
    const st = Math.floor(t * 1.5) / 1.5;
    world(c, st * 2.2, st, true); sword(c, st * 2.2, 0); hud(c, '1,5', true, st);
    text(c, 'BEZ RK CLIENT', W / 2, 200, 84, '#fff');
    if (t > 2.4) text(c, 'pokaz slajdów', W / 2, 290, 44, '#c9d0d4');
  } else if (t < 6) {                                       // zawieszenie przed dropem
    c.fillStyle = '#0a0506'; c.fillRect(0, 0, W, H); const k = t - 5;
    c.save(); c.translate(W / 2, H / 2); c.rotate(k * k * 9); c.lineWidth = 12; c.lineCap = 'round'; c.strokeStyle = '#ff5a1f'; c.beginPath(); c.arc(0, 0, 60 * (1 - k * .8), 0, 4.6); c.stroke(); c.restore();
  } else if (t < 16 && t >= 10 && beat % 3 === 2) { shot(c, beat, bp, kick); // screen miedzy ujeciami
  } else if (t < 16) {                                      // drop
    const u = t - 6, pos = 40 + u * 11, z = 1 + kick * .045;
    c.save(); c.translate(W / 2 + Math.sin(t * 71) * kick * 9, H / 2 + Math.cos(t * 83) * kick * 7); c.rotate(Math.sin(t * 2.1) * .018); c.scale(z * 1.05, z * 1.05); c.translate(-W / 2, -H / 2);
    world(c, pos, t, false); sword(c, pos, beat % 2 ? kick : 0); c.restore();
    c.strokeStyle = '#ffffff55'; c.lineWidth = 3; for (let i = 0; i < 26; i++) { const a = hash(i, beat) * 6.28, r = 420 + ((u * 1500 + hash(i, 3) * 600) % 420); c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); c.lineTo(W / 2 + Math.cos(a) * (r + 130), H / 2 + Math.sin(a) * (r + 130)); c.stroke(); }
    const fps = Math.round(1.5 + 6998.5 * out(u / 2)); hud(c, u > 2 ? String(7000 - (beat % 3)) : String(fps), false, t);
    if (u < 2) text(c, 'Z RK CLIENT', W / 2, 200, 104, '#fff', 1 + kick * .14);
    else if (u < 4) text(c, '7000 FPS', W / 2, 220, 150, '#ff9a2e', 1 + kick * .16, -.04);
    else { const i = Math.min(3, Math.floor((u - 4) / 1.5)); const l = (u - 4) - i * 1.5; text(c, WORDS[i][1], W / 2, 210, 108, i % 2 ? '#ff9a2e' : '#fff', 1.5 - .5 * out(l * 5) + kick * .08, i % 2 ? .035 : -.035); }
  } else if (t < 28) {                                      // prawdziwe ekrany launchera, jeden na bit
    shot(c, beat - 32, bp, kick);
  } else {                                                  // logo
    const u = t - 28; const g = c.createRadialGradient(W / 2, 250, 20, W / 2, 300, 760); g.addColorStop(0, '#a3221b'); g.addColorStop(.6, '#2c0a0b'); g.addColorStop(1, '#0a0506'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const s = 1.7 - .7 * out(u * 3); c.save(); c.translate(W / 2, 330); c.scale(s, s);
    if (IMG.icon.naturalWidth) c.drawImage(IMG.icon, -85, -245, 170, 170);
    c.font = font(118); c.textBaseline = 'middle'; c.textAlign = 'left'; const a = brand[0] + ' ', w1 = c.measureText(a).width, w2 = c.measureText(brand[1]).width; c.fillStyle = '#fff'; c.fillText(a, -(w1 + w2) / 2, 0); c.fillStyle = grad(c); c.fillText(brand[1], -(w1 + w2) / 2 + w1, 0); c.restore();
    c.textAlign = 'center'; c.globalAlpha = cl((u - .6) * 3); c.fillStyle = '#fff'; c.font = '700 46px "Segoe UI",sans-serif'; c.fillText('rkclient.github.io', W / 2, 462);
    c.globalAlpha = cl((u - 1) * 3); c.fillStyle = '#d9c3c5'; c.font = '26px "Segoe UI",sans-serif'; c.fillText('7000 FPS to żart. Prawdziwy wynik zależy od komputera.', W / 2, 640); c.globalAlpha = 1;
  }
  for (const h of [6, 16, 28]) if (t >= h && t < h + .22) { c.fillStyle = `rgba(255,240,225,${1 - (t - h) / .22})`; c.fillRect(0, 0, W, H); }
  if (t > 31.3) { c.fillStyle = `rgba(0,0,0,${(t - 31.3) / .7})`; c.fillRect(0, 0, W, H); }
}

function music(ac, dest, t0) {
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 5;
  const m = ac.createGain(); m.gain.value = .5; m.connect(comp); comp.connect(dest);
  const nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const env = (at, v, d, to = m) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(v, at + .005); g.gain.exponentialRampToValueAtTime(.0001, at + d); g.connect(to); return g; };
  const osc = (type, f, at, d, v, to) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, at); o.connect(env(at, v, d, to)); o.start(at); o.stop(at + d + .02); return o; };
  const noise = (at, d, v, type, f) => { const s = ac.createBufferSource(); s.buffer = nb; s.loop = true; const q = ac.createBiquadFilter(); q.type = type; q.frequency.value = f; s.connect(q); q.connect(env(at, v, d)); s.start(at); s.stop(at + d + .02); return q; };
  const kick = at => osc('sine', 165, at, .38, 1).frequency.exponentialRampToValueAtTime(42, at + .11);
  const bell = (f, at, d = .3, v = .2) => { const q = ac.createBiquadFilter(); q.type = 'bandpass'; q.frequency.value = f * 1.8; q.Q.value = .8; q.connect(m); osc('square', f, at, d, v, q); osc('square', f * 1.48, at, d, v * .8, q); };
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  [64, 62, 60, 59, 57, 57].forEach((n, i) => { const at = t0 + i * .8; const o = osc('triangle', N(n), at, .75, .3); o.frequency.linearRampToValueAtTime(N(n) * .94, at + .7); }); // smutny wstep
  const r = noise(t0 + 5, .95, .001, 'bandpass', 300); r.frequency.exponentialRampToValueAtTime(7000, t0 + 5.9);
  const ro = ac.createOscillator(), rg = ac.createGain(); ro.type = 'sawtooth'; ro.frequency.setValueAtTime(90, t0 + 5); ro.frequency.exponentialRampToValueAtTime(900, t0 + 5.9); rg.gain.setValueAtTime(.001, t0 + 5); rg.gain.linearRampToValueAtTime(.2, t0 + 5.88); rg.gain.linearRampToValueAtTime(0, t0 + 5.92); ro.connect(rg); rg.connect(m); ro.start(t0 + 5); ro.stop(t0 + 5.95);
  const roots = [33, 33, 29, 31], riff = [69, 0, 69, 72, 0, 69, 76, 74, 0, 72, 69, 0, 67, 69, 0, 72];
  for (let b = 0; b < 44; b++) {                            // 6-28 s
    const at = t0 + 6 + b * B, root = roots[Math.floor(b / 4) % 4];
    kick(at); if (b % 4 === 3) kick(at + .375);
    if (b % 2) { noise(at, .2, .55, 'highpass', 1500); noise(at + .012, .12, .3, 'bandpass', 1900); }
    for (let i = 0; i < 4; i++) noise(at + i * .125, i === 2 ? .1 : .04, .13, 'highpass', 8000);
    for (const i of [1, 2, 3]) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420 + i * 160; lp.connect(m); osc('sawtooth', N(root), at + i * .125, .13, .5, lp); osc('sine', N(root), at + i * .125, .14, .5); }
    for (let i = 0; i < 4; i++) { const n = riff[(b * 4 + i) % 16]; if (n) bell(N(n + (root === 29 ? -4 : root === 31 ? -2 : 0)), at + i * .125); }
  }
  [6, 16, 28].forEach(x => noise(t0 + x, 1.4, .4, 'highpass', 3500));
  kick(t0 + 28); [33, 45, 57, 60, 64, 69].forEach(n => osc(n < 50 ? 'sawtooth' : 'triangle', N(n), t0 + 28, 3.6, n < 50 ? .16 : .2));
  [81, 84, 88, 93].forEach((n, i) => bell(N(n), t0 + 28.5 + i * .25, .8, .13));
}
window.RKAd = { W, H, D, draw, music, load };
})();

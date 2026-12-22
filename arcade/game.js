// Jeu anniv Malo — démo web : niveau 1 (Les Moussaillons) + niveau 2 (la cuisine de Maman).
// Portage JavaScript du projet Godot de Léonce : mêmes sprites, dialogues, attaques et timings.
{
const W = 1280, H = 720;
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;
const FONT = "'Pixelify Sans', 'Helvetica Neue', Arial, sans-serif";

// ------------------------------------------------------------------ assets
const IMG = {};
const NAMES = ['chambre.jpg', 'moussaillons.jpg', 'big_leonce.png', 'big_malo_side.png', 'big_malo_front.png', 'big_tanguy_left.png',
  'moussaillons_malo.png', 'moussaillons_carla.png', 'moussaillons_maxou.png', 'moussaillons_leonce.png', 'title_malo.png', 'title_leonce.png',
  'malo_portrait.png', 'tanguy_portrait.png', 'leonce_portrait.png', 'carla_portrait.png', 'shadow.png', 'heart.png', 'heart_empty.png',
  'sweat_drop.png', 'sparkle.png', 'water_drop.png', 'puddle.png', 'salt_ball.png', 'salt_rock.png', 'salt_bag.png', 'target.png',
  'warning.png', 'player_shot.png', 'maison.jpg', 'big_maman_front.png', 'big_maman_back.png', 'big_paulo.png', 'big_papa_right.png',
  'big_papa_left.png', 'big_mamanpaulo_front.png', 'plate.png', 'plate_empty.png', 'food_pea.png', 'food_carrot.png', 'food_meat.png',
  'food_pasta.png', 'anger.png', 'paulo_portrait.png', 'maman_portrait.png', 'papa_portrait.png'];
function loadAll() {
  return Promise.all(NAMES.map((n) => new Promise((ok) => {
    const im = new Image();
    im.onload = () => ok();
    im.onerror = () => ok();
    im.src = 'assets/' + n;
    IMG[n.replace(/\.(png|jpg)$/, '')] = im;
  })));
}
// version teintée d'une image (multiplie les canaux, comme modulate dans Godot)
const tintCache = new Map();
function tinted(im, c) {
  const key = im.src + c.join(',');
  if (tintCache.has(key)) return tintCache.get(key);
  const o = document.createElement('canvas');
  o.width = im.width; o.height = im.height;
  const g = o.getContext('2d');
  g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, o.width, o.height);
  for (let i = 0; i < d.data.length; i += 4) {
    d.data[i] = Math.min(255, d.data[i] * c[0]);
    d.data[i + 1] = Math.min(255, d.data[i + 1] * c[1]);
    d.data[i + 2] = Math.min(255, d.data[i + 2] * c[2]);
  }
  g.putImageData(d, 0, 0);
  tintCache.set(key, o);
  return o;
}

// ------------------------------------------------------------------ audio
let ac = null, master = null;
const music = new Audio('assets/combat.mp3');
function setMusic(name) { const src = 'assets/' + name + '.mp3'; if (!music.src.endsWith(src)) { music.pause(); music.src = src; } music.currentTime = 0; }
music.loop = true;
music.volume = 0;
let muted = false;
function audio() {
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ac.destination);
    } catch (e) { ac = null; }
  }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.5;
  music.muted = m;
}
function env(g, t0, a, d, peak = 1) {
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
}
function osc(type, f0, f1, dur, vol = 0.3, delay = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  env(g, t, 0.004, dur, vol);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}
let noiseBuf = null;
function noise(dur, f0, f1, vol = 0.3, q = 1, delay = 0) {
  const a = audio(); if (!a) return;
  if (!noiseBuf) {
    noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = a.currentTime + delay;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = noiseBuf; s.loop = true;
  f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  env(g, t, 0.01, dur, vol);
  s.connect(f).connect(g).connect(master);
  s.start(t); s.stop(t + dur + 0.05);
}
const SFX = {
  pew: () => osc('square', 1100, 350, 0.13, 0.12),
  throw: () => noise(0.3, 400, 1600, 0.25, 0.8),
  thud: () => { osc('sine', 140, 40, 0.25, 0.5); noise(0.12, 300, 100, 0.3, 1); },
  hit: () => { osc('square', 300, 80, 0.18, 0.2); noise(0.1, 2000, 500, 0.2); },
  splash: () => { noise(0.35, 2500, 600, 0.35, 0.6); noise(0.2, 5000, 2000, 0.15, 1, 0.05); },
  teleport: () => { osc('sine', 300, 1800, 0.35, 0.2); osc('triangle', 600, 2400, 0.35, 0.1, 0.05); },
  kidnap: () => { osc('sawtooth', 600, 60, 0.7, 0.18); noise(0.7, 800, 150, 0.25, 0.5); },
  surprise: () => { osc('triangle', 500, 900, 0.12, 0.12); },
  plate: () => { osc('sine', 1800, 1700, 0.25, 0.12); osc('sine', 2600, 2500, 0.18, 0.06); },
  fusion: () => { osc('sawtooth', 80, 900, 0.7, 0.15); noise(0.9, 300, 3000, 0.25, 0.6); osc('sine', 200, 60, 0.6, 0.3, 0.7); },
};
function sfx(n) { try { if (SFX[n]) SFX[n](); } catch (e) {} }
const VOICES = { 'léonce': 1.6, carla: 1.35, maman: 1.3, malo: 1.0, tanguy: 0.9, paulo: 0.8, papa: 0.75 };
function blip(speaker, letter, i) {
  const a = audio(); if (!a) return;
  const k = Object.keys(VOICES).find((v) => speaker.toLowerCase().includes(v));
  const base = 220 * (k ? VOICES[k] : 1);
  const code = letter.toLowerCase().charCodeAt(0) % 12;
  const f = base * (1 + (code - 6) * 0.02 + (k === 'léonce' ? Math.sin(i * 0.5) * 0.12 : 0));
  osc('triangle', f, f * 0.95, 0.07, 0.08);
}
function fadeMusic(to, dur) {
  const from = music.volume, t0 = performance.now();
  if (to > 0 && music.paused) music.play().catch(() => {});
  return new Promise((ok) => {
    (function step() {
      const k = Math.min(1, (performance.now() - t0) / (dur * 1000 || 1));
      music.volume = from + (to - from) * k;
      if (k < 1) requestAnimationFrame(step);
      else { if (to === 0) music.pause(); ok(); }
    })();
  });
}

// ------------------------------------------------------------------ entrée
const down = new Set(), pressed = new Set(), released = new Set();
const MAP = {
  ArrowLeft: 'left', KeyQ: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'jump', ArrowUp: 'jump', KeyZ: 'jump', KeyW: 'jump', KeyX: 'shoot', KeyJ: 'shoot', KeyK: 'shoot',
  Enter: 'accept', Escape: 'cancel', ArrowDown: 'down',
};
function act(code) { return MAP[code]; }
addEventListener('keydown', (e) => {
  const a = act(e.code);
  if (!a) return;
  e.preventDefault();
  audio();
  if (!down.has(a)) pressed.add(a);
  down.add(a);
  if (e.code === 'Space' || e.code === 'Enter') { pressed.add('accept'); }
  if (e.code === 'Space') down.add('space');
  if (a === 'cancel') exitGame();
});
addEventListener('keyup', (e) => {
  const a = act(e.code);
  if (!a) return;
  down.delete(a);
  released.add(a);
  if (e.code === 'Space') down.delete('space');
});
addEventListener('blur', () => down.clear());
cv.addEventListener('pointerdown', () => { audio(); pressed.add('accept'); });
// commandes tactiles
document.querySelectorAll('[data-k]').forEach((b) => {
  const a = b.dataset.k;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); audio(); if (!down.has(a)) pressed.add(a); down.add(a); if (a === 'jump') { pressed.add('accept'); down.add('space'); } b.setPointerCapture(e.pointerId); });
  const up = () => { down.delete(a); released.add(a); if (a === 'jump') down.delete('space'); };
  b.addEventListener('pointerup', up);
  b.addEventListener('pointercancel', up);
});
function exitGame() {
  try { parent !== window && parent.postMessage({ type: 'arcade-exit' }, '*'); } catch (e) {}
}
addEventListener('message', (e) => {
  if (e.data && e.data.type === 'arcade-pause') { fadeMusic(0, 0.3); paused = true; }
  if (e.data && e.data.type === 'arcade-resume') { paused = false; }
});
let paused = false;

// ------------------------------------------------------------------ moteur : temps, tweens, sprites
let time = 0;
const tweens = [];
const timers = [];
const ease = {
  lin: (t) => t,
  quadOut: (t) => 1 - (1 - t) * (1 - t),
  quadIn: (t) => t * t,
  sine: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
  backOut: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; },
  backIn: (t) => { const c1 = 1.70158, c3 = c1 + 1; return c3 * t * t * t - c1 * t * t; },
  bounceOut: (t) => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; },
  elasticOut: (t) => t === 0 || t === 1 ? t : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1,
};
function tween(obj, props, dur, e = 'lin', delay = 0) {
  return new Promise((ok) => {
    tweens.push({ obj, props, dur: Math.max(0.0001, dur), e: ease[e], t: -delay, from: null, ok });
  });
}
function wait(s) { return new Promise((ok) => timers.push({ t: s, ok })); }
function stepTweens(dt) {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i];
    tw.t += dt;
    if (tw.t < 0) continue;
    if (!tw.from) { tw.from = {}; for (const k in tw.props) tw.from[k] = tw.obj[k]; }
    const k = Math.min(1, tw.t / tw.dur), v = tw.e(k);
    for (const p in tw.props) tw.obj[p] = tw.from[p] + (tw.props[p] - tw.from[p]) * v;
    if (k >= 1) { tweens.splice(i, 1); tw.ok(); }
  }
  for (let i = timers.length - 1; i >= 0; i--) {
    timers[i].t -= dt;
    if (timers[i].t <= 0) { const t = timers.splice(i, 1)[0]; t.ok(); }
  }
}
function killTweens(obj) { for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].obj === obj) tweens.splice(i, 1); }

// Sprite : position = pieds (feet) ou centre, comme les Sprite2D du projet.
let world = [];
function spr(name, x, y, o = {}) {
  const s = Object.assign({ im: IMG[name], x, y, feet: false, sx: 1, sy: 1, rot: 0, a: 1, flip: false, visible: true, z: 0, tint: null, dx: 0, dy: 0, flash: 0 }, o);
  world.push(s);
  return s;
}
function kill(s) { s.dead = true; killTweens(s); }
function drawSprite(s) {
  if (!s.visible || s.a <= 0 || !s.im) return;
  let im = s.im;
  if (s.tint) im = tinted(s.im, s.tint);
  const w = s.im.width, h = s.im.height;
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, s.a));
  ctx.translate(s.x + s.dx, s.y + s.dy);
  ctx.rotate(s.rot);
  ctx.scale(s.sx * (s.flip ? -1 : 1), s.sy);
  ctx.drawImage(im, -w / 2, s.feet ? -h : -h / 2);
  if (s.flash > 0) { // éclat blanc (téléportation)
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(1, s.flash) * ctx.globalAlpha;
    ctx.drawImage(im, -w / 2, s.feet ? -h : -h / 2);
  }
  ctx.restore();
}

// ------------------------------------------------------------------ effets (fx.gd)
const rand = (a, b) => a + Math.random() * (b - a);
const FX = {
  sweat(x, y, count = 4) {
    sfx('surprise');
    for (let i = 0; i < count; i++) {
      const ang = -2.5 + (1.85 * i) / Math.max(count - 1, 1);
      const d = spr('sweat_drop', x, y, { rot: ang + Math.PI / 2, z: 5 });
      (async () => {
        await tween(d, { x: x + Math.cos(ang) * 30, y: y + Math.sin(ang) * 30 }, 0.25, 'backOut');
        await wait(0.35);
        await tween(d, { a: 0 }, 0.25);
        kill(d);
      })();
    }
  },
  splash(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      const d = spr('water_drop', x, y, { z: 5 });
      const dur = rand(0.4, 0.6);
      tween(d, { x: x + rand(-55, 55) }, dur);
      (async () => {
        await tween(d, { y: y - rand(25, 65) }, dur * 0.4, 'quadOut');
        tween(d, { a: 0 }, dur * 0.3, 'lin');
        await tween(d, { y: y + 45 }, dur * 0.6, 'quadIn');
        kill(d);
      })();
    }
  },
  drip(x, y) {
    const d = spr('water_drop', x, y, { z: 5 });
    tween(d, { a: 0 }, 0.15, 'lin', 0.2);
    tween(d, { y: y + 30 }, 0.35, 'quadIn').then(() => kill(d));
  },
  puddle(x, y) {
    const p = spr('puddle', x, y, { sx: 0.3, z: -1 });
    (async () => {
      await tween(p, { sx: 1 }, 0.2, 'backOut');
      await wait(1.5);
      await tween(p, { a: 0 }, 0.8);
      kill(p);
    })();
  },
  sparkles(x, y, count = 10, spread = 60) {
    for (let i = 0; i < count; i++) {
      const s = spr('sparkle', x, y, { z: 6 });
      const an = Math.random() * Math.PI * 2, r = rand(spread * 0.4, spread);
      tween(s, { a: 0 }, 0.25, 'lin', 0.15);
      tween(s, { x: x + Math.cos(an) * r, y: y + Math.sin(an) * r }, 0.4, 'quadOut').then(() => kill(s));
    }
  },
  shake(s, dur = 0.5, str = 3) {
    (async () => {
      for (let i = 0; i < dur / 0.04; i++) { s.dx = rand(-str, str); await wait(0.04); }
      s.dx = 0;
    })();
  },
  anger(x, y) {
    const a = spr('anger', x, y, { sx: 0.3, sy: 0.3, z: 6 });
    (async () => {
      await tween(a, { sx: 1.3, sy: 1.3 }, 0.15, 'backOut');
      await tween(a, { sx: 1, sy: 1 }, 0.1);
      await wait(0.8);
      await tween(a, { a: 0 }, 0.3);
      kill(a);
    })();
  },
  async teleport(s, appearing) {
    const beam = { x: s.x, w: 12, a: 0, top: 0, bottom: s.y };
    beams.push(beam);
    sfx('teleport');
    tween(beam, { a: 0.85 }, 0.15);
    await tween(beam, { w: 64 }, 0.25);
    FX.sparkles(s.x, s.y - s.im.height / 2, 16, 80);
    if (appearing) {
      s.visible = true; s.sx = 0.2; s.sy = 1.8; s.flash = 3;
      tween(s, { flash: 0 }, 0.4);
      tween(beam, { a: 0 }, 0.35);
      await tween(s, { sx: 1, sy: 1 }, 0.5, 'elasticOut');
    } else {
      tween(s, { flash: 3, a: 0 }, 0.25);
      tween(beam, { a: 0 }, 0.35);
      await tween(s, { sx: 0.1, sy: 2 }, 0.25, 'backIn');
    }
    beams.splice(beams.indexOf(beam), 1);
  },
};
let beams = [];

// ------------------------------------------------------------------ dialogues (dialogue_box.gd)
let dialog = null;
function say(speaker, portrait, lines) {
  return new Promise((ok) => {
    dialog = { speaker, portrait: IMG[portrait], lines, i: 0, shown: 0, blink: 0, ok, lastVoiced: -2 };
  });
}
function stepDialog(dt) {
  const d = dialog;
  if (!d) return;
  const line = d.lines[d.i];
  if (d.shown < line.length) {
    d.shown += 45 * dt;
    const n = Math.floor(d.shown) - 1;
    if (n >= 0 && n < line.length && n - d.lastVoiced >= 2 && /[\p{L}\d]/u.test(line[n])) { d.lastVoiced = n; blip(d.speaker, line[n], n); }
    if (pressed.has('accept')) d.shown = line.length;
  } else {
    d.blink += dt;
    if (pressed.has('accept')) {
      d.i++;
      d.shown = 0; d.lastVoiced = -2;
      if (d.i >= d.lines.length) { dialog = null; d.ok(); }
    }
  }
  pressed.delete('accept');
}
function wrap(text, maxW) {
  const out = [];
  let line = '';
  for (const w of text.split(' ')) {
    const t = line ? line + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
  }
  if (line) out.push(line);
  return out;
}
function drawDialog() {
  const d = dialog;
  if (!d) return;
  const x = 120, y = 24, w = 1040, h = 150;
  ctx.fillStyle = '#14213d';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  if (d.portrait) ctx.drawImage(d.portrait, x + 14 + (96 - d.portrait.width) / 2, y + 14 + (110 - d.portrait.height) / 2 + 6);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#ffe14d';
  ctx.font = `600 22px ${FONT}`;
  ctx.fillText(d.speaker, x + 140, y + 16);
  ctx.fillStyle = '#fff';
  ctx.font = `400 24px ${FONT}`;
  const line = d.lines[d.i];
  const vis = line.slice(0, Math.floor(d.shown));
  // on coupe la ligne entière pour que les mots ne sautent pas d'une ligne à l'autre
  const rows = wrap(line, 870);
  let left = vis.length;
  rows.forEach((r, k) => {
    const part = r.slice(0, Math.max(0, left));
    left -= r.length + 1;
    ctx.fillText(part, x + 140, y + 48 + k * 30);
  });
  if (d.shown >= line.length && d.blink % 0.8 < 0.5) {
    ctx.font = `400 18px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText('Espace ▶', x + w - 20, y + h - 30);
    ctx.textAlign = 'left';
  }
}

// ------------------------------------------------------------------ texte à contour (bannières, HUD)
function outlined(text, x, y, size, align = 'center') {
  ctx.font = `700 ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = size / 4;
  ctx.strokeStyle = '#000';
  const lines = text.split('\n');
  lines.forEach((l, i) => {
    const yy = y + (i - (lines.length - 1) / 2) * size * 1.15;
    ctx.strokeText(l, x, yy);
    ctx.fillStyle = '#fff';
    ctx.fillText(l, x, yy);
  });
  ctx.textAlign = 'left';
}
let banner = null;
function showBanner(text, dur = 0) {
  banner = { text, a: 1 };
  if (dur > 0) {
    const b = banner;
    wait(dur).then(() => tween(b, { a: 0 }, 0.3));
  }
}

// ------------------------------------------------------------------ scènes
let scene = null; // { update(dt), draw() }
let fadeA = 1;
const cam = { x: 640, y: 360, zoom: 1 };

// --- Écran titre
function titleScene() {
  world = []; dialog = null; banner = null; beams = [];
  let sel = 0, t = 0, starting = false;
  const items = ['Niveau 1 : Les Moussaillons', 'Niveau 2 : La cuisine de Maman'];
  fadeMusic(0, 0.5);
  tween({ get v() { return fadeA; }, set v(x) { fadeA = x; } }, { v: 0 }, 0.6);
  return {
    update(dt) {
      t += dt;
      if (starting) return;
      if (pressed.has('jump') && !pressed.has('accept')) sel = (sel + 1) % items.length;
      if (pressed.has('down')) sel = (sel + 1) % items.length;
      if (pressed.has('accept')) {
        starting = true;
        audio();
        const fadeObj = { get v() { return fadeA; }, set v(x) { fadeA = x; } };
        tween(fadeObj, { v: 1 }, 0.5).then(() => { scene = sel === 0 ? levelScene(false) : kitchenScene(false); });
      }
    },
    draw() {
      ctx.drawImage(IMG.moussaillons, 0, 0);
      ctx.fillStyle = 'rgba(10,8,30,.55)';
      ctx.fillRect(0, 0, W, H);
      const bob = Math.sin(t * 2) * 6;
      ctx.drawImage(IMG.title_malo, 170, 330 - IMG.title_malo.height + 300 + bob);
      ctx.save(); ctx.translate(1110, 0); ctx.scale(-1, 1);
      ctx.drawImage(IMG.title_leonce, -IMG.title_leonce.width / 2, 630 - IMG.title_leonce.height - bob);
      ctx.restore();
      outlined('JEU ANNIV MALO', 640, 170, 84);
      ctx.font = `400 22px ${FONT}`;
      outlined('Démo · 2 niveaux', 640, 245, 26);
      items.forEach((it, i) => {
        const y = 370 + i * 62;
        ctx.fillStyle = i === sel ? '#ffe14d' : 'rgba(20,33,61,.85)';
        ctx.fillRect(390, y - 26, 500, 52);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.strokeRect(391.5, y - 24.5, 497, 49);
        ctx.font = `600 24px ${FONT}`;
        ctx.fillStyle = i === sel ? '#14213d' : '#fff';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(it, 640, y + 1);
        ctx.textAlign = 'left';
      });
      if (t % 1 < 0.65) outlined('Entrée ou Espace pour jouer · ↓ pour choisir', 640, 580, 22);
    },
  };
}

// --- Intro : la chambre (intro.gd)
function introScene() {
  world = []; dialog = null; banner = null; beams = [];
  cam.x = 640; cam.y = 360; cam.zoom = 1;
  const FLOOR = 690, HEAD = -205;
  const malo = spr('big_malo_side', 430, FLOOR, { feet: true });
  const tanguy = spr('big_tanguy_left', 860, FLOOR, { feet: true });
  const dark = { a: 0 };
  let hearts = false, heartCd = 0;
  const fadeObj = { get v() { return fadeA; }, set v(x) { fadeA = x; } };
  const WINDOW = { x: 320, y: 230 };
  (async () => {
    await tween(fadeObj, { v: 0 }, 1.2);
    await wait(0.5);
    await say('Tanguy', 'tanguy_portrait', ["Malo... ça fait longtemps que je voulais te dire un truc."]);
    await say('Malo', 'malo_portrait', ["Moi aussi, Tanguy... mais j'ose pas."]);
    await say('Tanguy', 'tanguy_portrait', ['Quand je suis avec toi, j\'ai le cœur qui fait boum boum...']);
    await say('Malo', 'malo_portrait', ['Arrête, tu vas me faire rougir...']);
    hearts = true;
    malo.tint = tanguy.tint = [1.2, 0.85, 0.9];
    tween(malo, { x: 560 }, 2);
    await tween(tanguy, { x: 720 }, 2);
    await say('Tanguy', 'tanguy_portrait', ["Malo, je crois que je t'..."]);
    tween(malo, { rot: 0.08 }, 0.8);
    await tween(tanguy, { rot: -0.08 }, 0.8);
    // l'enlèvement
    hearts = false;
    for (let i = 0; i < 3; i++) { await tween(dark, { a: 0.7 }, 0.08); await tween(dark, { a: 0.2 }, 0.12); }
    await tween(dark, { a: 0.6 }, 0.2);
    sfx('kidnap');
    const shadow = spr('shadow', WINDOW.x, WINDOW.y, { sx: 0.2, sy: 0.2, z: 6 });
    tween(shadow, { sx: 1.3, sy: 1.3 }, 0.35);
    await tween(shadow, { x: tanguy.x, y: tanguy.y - 150 }, 0.35, 'quadIn');
    tanguy.tint = null; tanguy.z = 6;
    FX.sweat(tanguy.x, tanguy.y + HEAD, 5);
    FX.shake(tanguy, 0.4, 5); FX.shake(shadow, 0.4, 5);
    await wait(0.5);
    tween(shadow, { x: WINDOW.x, y: WINDOW.y, sx: 0.1, sy: 0.1 }, 0.5, 'quadIn');
    await tween(tanguy, { x: WINDOW.x, y: WINDOW.y + 60, sx: 0.1, sy: 0.1, rot: Math.PI * 4 }, 0.5, 'quadIn');
    kill(shadow); tanguy.visible = false;
    await tween(dark, { a: 0 }, 0.6);
    // gros plan
    malo.rot = 0; malo.tint = null;
    await wait(0.5);
    await tween(cam, { x: malo.x, y: malo.y - 170, zoom: 2.5 }, 0.5, 'quadOut');
    for (let i = 0; i < 4; i++) {
      FX.sweat(malo.x, malo.y + HEAD, 5);
      FX.sweat(malo.x + (i % 2 === 0 ? 70 : -60), malo.y - 150, 3);
      FX.shake(malo, 0.3, 2);
      await wait(0.45);
    }
    await say('Malo', 'malo_portrait', ['TANGUY ?!']);
    await tween(cam, { x: 640, y: 360, zoom: 1 }, 0.6);
    // Léonce débarque
    const leonce = spr('big_leonce', 880, FLOOR, { feet: true, visible: false });
    await FX.teleport(leonce, true);
    await say('Léonce, inventeur fou', 'leonce_portrait', [
      'Malo ! Pas de panique, c\'est moi, Léonce !',
      'Cette ombre a enlevé Tanguy... et elle ne le rendra qu\'à celui qui prouvera son amour.',
      'Tu vas devoir affronter beaucoup d\'épreuves pour prouver ce que tu ressens pour Tanguy.',
      'Je serai là à chaque étape. Allez, grand frère, en route !',
    ]);
    await tween(fadeObj, { v: 1 }, 1);
    scene = levelScene(false);
  })();
  return {
    world: true,
    update(dt) {
      if (!hearts) return;
      heartCd -= dt;
      if (heartCd <= 0) {
        heartCd = 0.25;
        const mx = (malo.x + tanguy.x) / 2 + rand(-30, 30), my = -230 + (malo.y + tanguy.y) / 2;
        const h = spr('heart', mx, my, { z: 4 });
        tween(h, { a: 0 }, 0.5, 'lin', 0.5);
        tween(h, { x: mx + rand(-20, 20), y: my - 60 }, 1).then(() => kill(h));
      }
    },
    draw() {
      ctx.drawImage(IMG.chambre, 0, 0);
      drawWorld();
      if (dark.a > 0) { ctx.fillStyle = `rgba(20,5,38,${dark.a})`; ctx.fillRect(0, 0, W, H); drawWorld(6); }
    },
  };
}

// --- Niveau 1 : Les Moussaillons (level_01.gd, carla.gd, maxou.gd, player.gd)
function levelScene(skipIntro) {
  world = []; dialog = null; banner = null; beams = [];
  cam.x = 640; cam.y = 360; cam.zoom = 1;
  const GROUND = 612, DOOR_X = 635, MAXOU_X = 1185, LEONCE_X = 430, SALT = 1.6, WATER = { x: 1215, y: 455 };
  const WET = [0.7, 0.85, 1.25];
  const fadeObj = { get v() { return fadeA; }, set v(x) { fadeA = x; } };
  let state = 'intro', canContinue = false;
  const shots = [], hostile = [], lobs = [];

  // Carla
  const carla = { s: spr('moussaillons_carla', DOOR_X, GROUND, { feet: true, a: 0, visible: false, z: 1 }), hp: 4, state: 'hidden', timer: 2.5, walkT: 0, hitTrip: false, blinkT: 0, dripT: 0, sob: false, sobT: 0, active: false };
  const bag = spr('salt_bag', 0, 0, { sx: 1.6, sy: 1.6, visible: false, z: 2 });
  // Maxou
  const maxou = { s: spr('moussaillons_maxou', MAXOU_X, GROUND, { feet: true, z: 1 }), active: false, diff: 0, queue: [], wait: 1.2, windup: 0 };
  const warn = spr('warning', MAXOU_X, GROUND - 120 - 28, { visible: false, z: 2 });
  // Malo
  const P = { s: spr('moussaillons_malo', 180, GROUND, { feet: true, z: 1 }), vx: 0, vy: 0, facing: 1, hp: 3, invuln: 0, shotCd: 0, walkT: 0, ctrl: false, dead: false, walkTarget: null, onArrive: null, maxX: MAXOU_X - 115 };
  const PATTERNS = [
    [['ball', 380, 1.0], ['ball', 380, 1.0], ['ball', 380, 1.4]],
    [['lob', 0, 1.6]],
    [['ball', 450, 0.55], ['ball', 450, 1.1], ['ball', 450, 0.55], ['ball', 450, 1.3]],
    [['ball', 520, 0.8], ['ball', 520, 0.8], ['ball', 520, 0.8], ['ball', 520, 1.2]],
    [['lob', 0, 1.1], ['ball', 420, 1.0], ['lob', 0, 1.6]],
    [['ball', 560, 0.45], ['ball', 560, 0.45], ['ball', 560, 1.0], ['lob', 0, 1.5]],
  ];

  function proj(name, x, y, vx, vy, radius, scale, list, o = {}) {
    const p = Object.assign(spr(name, x, y, { sx: scale, sy: scale, z: 3 }), { vx, vy, g: 0, spin: 0, r: radius * scale, ground: Infinity, list }, o);
    list.push(p);
    return p;
  }
  function removeProj(p) { kill(p); const l = p.list; const i = l.indexOf(p); if (i >= 0) l.splice(i, 1); }
  function spawnBall(speed) {
    sfx('throw');
    proj('salt_ball', MAXOU_X - 30, GROUND - 13 * SALT, -speed, 0, 12, SALT, hostile, { spin: -speed / (13 * SALT) });
  }
  function spawnLob() {
    sfx('throw');
    proj('salt_rock', MAXOU_X - 10, GROUND - 96, -40, -1100, 16, SALT, lobs, { spin: 8, onExitTop: dropRock });
  }
  function dropRock() {
    if (state !== 'play') return;
    const x = Math.max(30, Math.min(P.maxX, P.s.x));
    const target = spr('target', x, GROUND - 2, { sx: SALT, sy: SALT, z: 0 });
    target.blink = true;
    wait(0.45).then(() => {
      if (state !== 'play') { kill(target); return; }
      proj('salt_rock', x, -40, 0, 300, 15, SALT, hostile, { g: 1500, spin: 4, ground: GROUND - 15 * SALT, land: 'thud', target });
    });
  }
  function throwAnim() {
    const s = maxou.s;
    s.sx = 1.2; s.sy = 0.85; s.rot = -0.15;
    tween(s, { sx: 1, sy: 1, rot: 0 }, 0.18);
  }
  function receiveBag() {
    const b = spr('salt_bag', MAXOU_X - 50, GROUND - 60, { sx: 1.6, sy: 1.6, z: 2 });
    (async () => {
      await tween(b, { x: MAXOU_X, y: GROUND - 150 }, 0.35, 'backOut');
      await tween(b, { a: 0 }, 0.3, 'lin', 0.3);
      kill(b);
    })();
    throwAnim();
  }
  function hurtRect() { const h = 120; return [P.s.x - h * 0.19, P.s.y - h * 0.92, h * 0.38, h * 0.86]; }
  function carlaRect() { const h = 120; return [carla.s.x - h * 0.25, carla.s.y - h, h * 0.5, h]; }
  function hits(p, r) { return p.x + p.r > r[0] && p.x - p.r < r[0] + r[2] && p.y + p.r > r[1] && p.y - p.r < r[1] + r[3]; }
  function onFloor() { return P.s.y >= GROUND - 0.01; }

  function takeHit(fromX) {
    if (P.invuln > 0 || P.dead) return false;
    P.hp--;
    P.invuln = 1.4;
    P.vx = (P.s.x > fromX ? 1 : -1) * 380; P.vy = -380;
    FX.sweat(P.s.x, P.s.y - 114);
    if (P.hp <= 0) {
      P.dead = true; P.ctrl = false; P.s.visible = true;
      tween(P.s, { rot: -P.facing * Math.PI / 2 }, 0.35, 'bounceOut');
    }
    return true;
  }
  function carlaHittable() { return !carla.hitTrip && ['out', 'toMaxou', 'give', 'back'].includes(carla.state); }
  function carlaGoOut() {
    carla.state = 'out'; carla.hitTrip = false; carla.s.tint = null; carla.s.x = DOOR_X; carla.s.visible = true; carla.s.a = 0;
    bag.visible = true;
    tween(carla.s, { a: 1 }, 0.4).then(() => { if (carla.state === 'out') carla.state = 'toMaxou'; });
  }
  function carlaGoIn() {
    carla.state = 'in'; carla.s.dy = 0;
    tween(carla.s, { a: 0 }, 0.4).then(() => {
      if (carla.state === 'in') { carla.s.visible = false; carla.state = 'hidden'; carla.timer = rand(3, 5.5); }
    });
  }
  function carlaTakeHit() {
    carla.hp--; carla.hitTrip = true; carla.blinkT = 0;
    FX.sweat(carla.s.x, carla.s.y - 120, 3);
    carla.s.tint = WET;
    if (carla.hp <= 0) {
      carla.state = 'dead'; bag.visible = false; carla.s.dy = 0; carla.s.a = 1;
      tween(carla.s, { rot: carla.s.flip ? Math.PI / 2 : -Math.PI / 2 }, 0.4, 'bounceOut');
      won();
    }
  }

  async function intro() {
    await tween(fadeObj, { v: 0 }, 0.6);
    const leonce = spr('moussaillons_leonce', LEONCE_X, GROUND, { feet: true, visible: false, z: 1 });
    await wait(0.6);
    await FX.teleport(leonce, true);
    FX.sweat(P.s.x, P.s.y - 114); P.vy = -300;
    await wait(0.6);
    await say('Léonce, inventeur fou', 'leonce_portrait', [
      'Malo ! Pas le temps de t\'expliquer comment je suis arrivé ici !',
      'Maxou a complètement perdu la tête : il bombarde tout le monde de fleur de sel !',
      'Et Carla n\'arrête pas de faire des allers-retours depuis les Moussaillons pour lui apporter des sacs de sel...',
      'Saute pour esquiver ses boules de sel. Et quand il tire en l\'air, regarde le sol : ça va te retomber dessus !',
      'Maxou est intouchable. Mais toi, tu peux tirer : touche Carla 4 fois pour stopper le ravitaillement !',
      'Flèches ou Q / D pour bouger, Espace ou Z pour sauter, X ou J pour tirer. Bonne chance !',
    ]);
    await FX.teleport(leonce, false);
    kill(leonce);
    start();
  }
  function start() {
    setMusic('combat');
    fadeMusic(0.55, 1.5);
    state = 'play';
    showBanner("C'est parti !", 1.0);
    P.ctrl = true; maxou.active = true; carla.active = true;
  }
  async function won() {
    state = 'won';
    P.ctrl = false; P.invuln = 0.001;
    maxou.active = false; maxou.windup = 0; warn.visible = true;
    FX.sweat(MAXOU_X, GROUND - 120, 5);
    for (const l of [hostile, lobs]) for (const p of [...l]) { FX.sparkles(p.x, p.y, 5); if (p.target) kill(p.target); removeProj(p); }
    await wait(1.0);
    warn.visible = false;
    tween(maxou.s, { rot: -Math.PI / 2 }, 0.45, 'bounceOut');
    FX.sparkles(MAXOU_X + 40, GROUND - 10, 10, 50);
    sfx('thud');
    await wait(0.8);
    await new Promise((ok) => { P.walkTarget = MAXOU_X - 150; P.onArrive = ok; });
    const b = spr('salt_bag', MAXOU_X - 30, GROUND - 16, { sx: 1.6, sy: 1.6, z: 2 });
    await tween(b, { x: P.s.x, y: P.s.y - 150 }, 0.4, 'backOut');
    // Carla se relève et supplie
    const tx = P.s.x - 150;
    carla.s.tint = null; carla.s.a = 1;
    await tween(carla.s, { rot: 0 }, 0.3);
    carla.s.flip = tx < carla.s.x;
    await tween(carla.s, { x: tx }, Math.abs(tx - carla.s.x) / 260);
    carla.s.flip = false; carla.sob = true;
    await wait(1.4);
    await say('Carla', 'carla_portrait', ['*snif*... NON ! NE FAIS PAS ÇA !!! *snif*']);
    P.facing = 1;
    await wait(0.3);
    tween(b, { x: WATER.x, rot: Math.PI * 3, sx: 0.9, sy: 0.9 }, 0.8);
    await tween(b, { y: 300 }, 0.35, 'quadOut');
    await tween(b, { y: WATER.y }, 0.45, 'quadIn');
    FX.splash(WATER.x, WATER.y, 16);
    sfx('splash');
    tween(b, { y: WATER.y + 20, a: 0 }, 0.6);
    FX.sweat(carla.s.x, carla.s.y - 130, 5);
    FX.shake(carla.s, 0.5, 4);
    await wait(1.0);
    showBanner('Plus de sel pour Maxou !\nBravo Malo !');
    await wait(1.0);
    banner.text = 'Plus de sel pour Maxou !\nBravo Malo !\n\nEspace : niveau suivant';
    canContinue = true;
  }
  async function lose() {
    state = 'lost';
    fadeMusic(0, 1.5);
    maxou.active = false; carla.active = false;
    await wait(1.0);
    showBanner('Trop salé...\n\nEspace : réessayer');
    canContinue = true;
  }

  if (skipIntro) { tween(fadeObj, { v: 0 }, 0.4); start(); } else intro();

  return {
    world: true,
    update(dt) {
      // --- Malo
      let dir = 0;
      if (P.ctrl && !P.dead) {
        dir = (down.has('right') ? 1 : 0) - (down.has('left') ? 1 : 0);
        if (pressed.has('jump') && onFloor()) P.vy = -680;
        if (released.has('jump') && P.vy < -250) P.vy = -250;
        P.shotCd -= dt;
        if (down.has('shoot') && P.shotCd <= 0) {
          P.shotCd = 0.28;
          sfx('pew');
          proj('player_shot', P.s.x + P.facing * 42, P.s.y - 66, P.facing * 760, 0, 6, 1, shots, { flip: P.facing < 0 });
        }
      } else if (P.walkTarget !== null) {
        dir = Math.sign(P.walkTarget - P.s.x);
        if (Math.abs(P.walkTarget - P.s.x) < 6) { dir = 0; P.walkTarget = null; const f = P.onArrive; P.onArrive = null; f && f(); }
      }
      if (dir) P.facing = dir;
      const air = !onFloor();
      const target = dir * 300;
      P.vx += Math.max(-3000 * dt, Math.min(3000 * dt, target - P.vx));
      P.vy += 1800 * dt;
      P.s.x = Math.max(24, Math.min(P.maxX, P.s.x + P.vx * dt));
      P.s.y += P.vy * dt;
      if (P.s.y >= GROUND) { P.s.y = GROUND; P.vy = 0; if (air) { P.s.sx = 1.25; P.s.sy = 0.78; } }
      if (P.invuln > 0) { P.invuln -= dt; P.s.visible = P.invuln <= 0 || P.invuln % 0.16 > 0.08; }
      if (!P.dead) {
        P.s.flip = P.facing < 0;
        if (onFloor() && Math.abs(P.vx) > 10) { P.walkT += dt * 14; P.s.dy = -Math.abs(Math.sin(P.walkT)) * 5; P.s.rot = Math.sin(P.walkT) * 0.06; }
        else { P.walkT = 0; P.s.dy = 0; P.s.rot = 0; }
        const tx = onFloor() ? 1 : 0.9, ty = onFloor() ? 1 : 1.1, k = Math.min(1, 12 * dt);
        P.s.sx += (tx - P.s.sx) * k; P.s.sy += (ty - P.s.sy) * k;
      }
      // --- Carla
      const c = carla;
      if (c.sob) {
        c.sobT -= dt;
        if (c.sobT <= 0) { c.sobT = 0.12; FX.drip(c.s.x + 10 + rand(-6, 6), c.s.y - 74); c.s.dy = c.s.dy === 0 ? -3 : 0; }
      }
      if (c.hitTrip && c.state !== 'dead') {
        c.blinkT += dt;
        c.s.a = c.state === 'in' || c.state === 'hidden' ? c.s.a : (c.blinkT % 0.16 > 0.08 ? 1 : 0.4);
        c.dripT -= dt;
        if (c.dripT <= 0 && c.s.visible) { c.dripT = rand(0.08, 0.2); FX.drip(c.s.x + rand(-22, 22), c.s.y - rand(20, 102)); }
      }
      const walk = (d) => { c.s.x += d * 170 * dt; c.s.flip = d < 0; c.walkT += dt * 12; c.s.dy = -Math.abs(Math.sin(c.walkT)) * 4; };
      if (c.state === 'hidden' && c.active) { c.timer -= dt; if (c.timer <= 0) carlaGoOut(); }
      else if (c.state === 'toMaxou') { walk(1); if (c.s.x >= MAXOU_X - 95) { c.state = 'give'; c.timer = 0.6; bag.visible = false; c.s.dy = 0; receiveBag(); } }
      else if (c.state === 'give') { c.timer -= dt; if (c.timer <= 0) c.state = 'back'; }
      else if (c.state === 'back') { walk(-1); if (c.s.x <= DOOR_X) carlaGoIn(); }
      bag.x = c.s.x + (c.s.flip ? -30 : 30); bag.y = c.s.y - 40 + c.s.dy; bag.a = c.s.a;
      if (c.state === 'hidden' || c.state === 'dead') bag.visible = false;
      // --- Maxou
      const m = maxou;
      if (m.windup > 0) {
        m.windup -= dt;
        m.s.dx = rand(-2, 2);
        warn.visible = m.windup % 0.2 > 0.1;
        if (m.windup <= 0) { m.s.dx = 0; warn.visible = false; throwAnim(); spawnLob(); }
      } else if (m.active) {
        m.wait -= dt;
        if (m.wait <= 0) {
          if (!m.queue.length) {
            const hardest = Math.min(PATTERNS.length - 1, 2 + m.diff);
            m.queue = PATTERNS[Math.floor(Math.random() * (hardest + 1))].slice();
            m.wait = 0.9;
          } else {
            const st = m.queue.shift(), tempo = 1 - 0.08 * m.diff;
            if (st[0] === 'ball') { throwAnim(); spawnBall(st[1] * (1 + 0.1 * m.diff)); m.wait = st[2] * tempo; }
            else { m.windup = 0.7; m.wait = st[2] * tempo; }
          }
        }
      }
      // --- projectiles
      for (const l of [shots, hostile, lobs]) for (const p of [...l]) {
        p.vy += p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.spin * dt;
        if (p.y >= p.ground) {
          FX.sparkles(p.x, p.ground + p.r, 8);
          if (p.land) sfx(p.land);
          if (p.target) kill(p.target);
          removeProj(p);
        } else if (p.y < -60 && p.vy < 0) { if (p.onExitTop) p.onExitTop(); removeProj(p); }
        else if (p.x < -80 || p.x > 1360 || p.y > 800) { if (p.target) kill(p.target); removeProj(p); }
      }
      for (const w of world) if (w.blink) w.a = (time % 0.24) < 0.12 ? 0.3 : 1;
      if (state === 'play') {
        for (const p of [...hostile]) {
          if (hits(p, hurtRect()) && takeHit(p.x)) {
            sfx('hit'); FX.sparkles(p.x, p.y, 6);
            if (p.target) kill(p.target);
            removeProj(p);
            if (P.hp <= 0) { lose(); break; }
          }
        }
        for (const s of [...shots]) {
          if (carlaHittable() && hits(s, carlaRect())) {
            FX.splash(s.x, s.y); FX.puddle(c.s.x, GROUND);
            removeProj(s);
            sfx('splash');
            carlaTakeHit();
            m.diff = 4 - c.hp;
          }
        }
      }
      if (canContinue && pressed.has('accept')) {
        canContinue = false;
        const fo = fadeObj;
        if (state === 'lost') tween(fo, { v: 1 }, 0.4).then(() => { scene = levelScene(true); });
        else { fadeMusic(0, 0.8); tween(fo, { v: 1 }, 0.8).then(() => { scene = kitchenScene(false); }); }
      }
    },
    draw() {
      ctx.drawImage(IMG.moussaillons, 0, 0);
      drawWorld();
      // HUD
      for (let i = 0; i < 3; i++) ctx.drawImage(i < P.hp ? IMG.heart : IMG.heart_empty, 20 + i * 31, 16);
      outlined('Carla', 1000, 30, 24, 'left');
      for (let i = 0; i < 4; i++) ctx.drawImage(i < carla.hp ? IMG.heart : IMG.heart_empty, 1075 + i * 31, 18);
    },
  };
}

// --- Niveau 2 : La cuisine de Maman (kitchen.gd)
function kitchenScene(skipIntro) {
  world = []; dialog = null; banner = null; beams = [];
  cam.x = 640; cam.y = 360; cam.zoom = 1;
  const FLOOR = 690, MALO = { x: 560, y: 690 }, MAMAN = { x: 1010, y: 640 }, LEONCE = { x: 250, y: 690 };
  const PLATE = { x: MALO.x, y: MALO.y - 68 }, HEAD = -230;
  const TIME_LIMIT = 30, EMPTY_TIME = 15, TURN = 1.0, TOL = 0.35, MIN_CALM = 2.0, CHANCE = 0.3;
  const RED = [1.5, 0.75, 0.75];
  const FOODS = ['food_pea', 'food_carrot', 'food_meat', 'food_pasta'];
  const fadeObj = { get v() { return fadeA; }, set v(x) { fadeA = x; } };
  const maman = spr('big_maman_back', MAMAN.x, MAMAN.y, { feet: true, z: 1 });
  const malo = spr('big_malo_front', MALO.x, MALO.y, { feet: true, z: 1 });
  const plate = spr('plate', PLATE.x, PLATE.y, { sx: 2, sy: 2, z: 2, visible: false });
  let state = 'intro', elapsed = 0, left = 1, facingSince = -1, calm = MIN_CALM, roll = 0, throwCd = 0, cooking = true, cookT = 0, canContinue = false, hud = false, end = false;
  function face(front) {
    maman.im = IMG[front ? 'big_maman_front' : 'big_maman_back'];
    maman.x = MAMAN.x;
    (async () => { await tween(maman, { dy: -12 }, 0.06); await tween(maman, { dy: 0 }, 0.06); })();
  }
  function throwFood() {
    const f = spr(FOODS[Math.floor(Math.random() * 4)], plate.x + 36, plate.y - 12, { sx: 2, sy: 2, z: 0 });
    const lx = MALO.x + rand(-260, 260), ly = FLOOR + rand(-30, 0), dur = rand(0.45, 0.65);
    tween(f, { x: lx }, dur);
    (async () => {
      await tween(f, { y: f.y - rand(40, 110) }, dur * 0.4, 'quadOut');
      tween(f, { rot: rand(-6, 6) }, dur * 0.6);
      await tween(f, { y: ly }, dur * 0.6, 'quadIn');
    })();
  }
  async function walker(name, from, to, dur) {
    const s = spr(name, from, FLOOR, { feet: true, z: 1 });
    s.bob = true;
    await tween(s, { x: to }, dur);
    s.bob = false; s.dy = 0;
    return s;
  }
  async function intro() {
    await tween(fadeObj, { v: 0 }, 0.6);
    await wait(1.2);
    cooking = false;
    face(true);
    await wait(0.4);
    plate.x = maman.x - 70; plate.y = maman.y - 100; plate.visible = true;
    tween(plate, { x: PLATE.x }, 0.6);
    await tween(plate, { y: PLATE.y - 80 }, 0.3, 'quadOut');
    await tween(plate, { y: PLATE.y }, 0.3, 'quadIn');
    sfx('plate');
    await wait(0.6);
    face(false); cooking = true;
    await wait(0.8);
    const leonce = spr('big_leonce', LEONCE.x, LEONCE.y, { feet: true, visible: false, z: 1 });
    await FX.teleport(leonce, true);
    await say('Léonce, inventeur fou', 'leonce_portrait', [
      'Ah, elle sait toujours pas cuisiner cette grosse dinde...',
      'Bon Malo, écoute-moi bien : il faut te débarrasser de cette assiette. Discrètement.',
      'Maintiens ESPACE pour jeter la nourriture par terre... mais seulement quand Maman a le dos tourné !',
      'Elle se retourne d\'un coup, sans prévenir : relâche ESPACE tout de suite, sinon elle te grille !',
      'Tu as 30 secondes pour vider l\'assiette. Bonne chance, grand frère !',
    ]);
    await FX.teleport(leonce, false);
    kill(leonce);
    start();
  }
  function start() {
    setMusic('maman');
    fadeMusic(0.55, 1.5);
    calm = MIN_CALM; roll = 0;
    state = 'play'; hud = true;
    down.delete('space');
    showBanner("C'est parti !", 1.0);
  }
  async function lose(text) {
    state = 'lost';
    fadeMusic(0, 1.5);
    await wait(0.8);
    showBanner(text + '\n\nEspace : réessayer');
    canContinue = true;
  }
  function caught() {
    cooking = false;
    maman.tint = RED;
    FX.anger(maman.x + 50, maman.y + HEAD - 20);
    FX.shake(maman);
    FX.sweat(MALO.x, MALO.y + HEAD);
    lose('Grillé !\nMaman t\'a vu...');
  }
  async function won() {
    state = 'outro';
    fadeMusic(0, 1.5);
    hud = false;
    malo.x = MALO.x;
    showBanner('Assiette vide !', 1.2);
    await wait(1.6);
    const paulo = await walker('big_paulo', -100, 300, 1.8);
    FX.sweat(MALO.x, MALO.y + HEAD);
    await wait(0.4);
    await say('Paulo', 'paulo_portrait', ['Malo ?! Pourquoi t\'as tout jeté par terre ?!', 'Tu te fiches de nous ou quoi ?!']);
    paulo.tint = RED;
    FX.anger(paulo.x + 40, paulo.y + HEAD - 20);
    FX.shake(paulo);
    await wait(0.6);
    cooking = false;
    face(true);
    maman.tint = RED;
    FX.anger(maman.x + 50, maman.y + HEAD - 20);
    FX.shake(maman);
    await wait(0.6);
    await say('Maman', 'maman_portrait', ['Mon bon petit plat... TOUT PAR TERRE ?!', 'PAULO ! FUSION !!!']);
    // fusion
    sfx('fusion');
    const mid = { x: 880, y: 690 };
    tween(paulo, { x: mid.x, y: mid.y, rot: Math.PI * 4 }, 0.7, 'backIn');
    await tween(maman, { x: mid.x, y: mid.y, rot: Math.PI * 4 }, 0.7, 'backIn');
    kill(paulo); maman.visible = false;
    flash.a = 1;
    tween(flash, { a: 0 }, 0.6);
    const fused = spr('big_mamanpaulo_front', mid.x, mid.y, { feet: true, sx: 0.3, sy: 0.3, z: 1 });
    FX.sparkles(mid.x, mid.y - 135, 30, 180);
    await tween(fused, { sx: 1, sy: 1 }, 0.6, 'elasticOut');
    FX.shake(fused, 0.6, 5);
    FX.anger(mid.x - 60, mid.y - 290);
    FX.anger(mid.x + 60, mid.y - 290);
    showBanner('MAMANPAULO !!!', 1.6);
    FX.sweat(MALO.x, MALO.y + HEAD, 5);
    await wait(2.0);
    showBanner('Fuis, Malo !');
    await wait(1.4);
    banner.text = 'Fuis, Malo !\n\nFin de la démo · Espace : retour au menu';
    end = true;
    canContinue = true;
  }
  const flash = { a: 0 };
  if (skipIntro) { plate.visible = true; tween(fadeObj, { v: 0 }, 0.4); start(); } else intro();

  return {
    world: true,
    update(dt) {
      if (cooking && maman.im === IMG.big_maman_back) { cookT += dt; maman.x = MAMAN.x + Math.round(Math.sin(cookT * 7) * 2); }
      for (const w of world) if (w.bob) w.dy = -Math.abs(Math.sin(time * 13)) * 10;
      if (canContinue && pressed.has('accept')) {
        canContinue = false;
        if (end) { fadeMusic(0, 0.6); tween(fadeObj, { v: 1 }, 0.6).then(() => { scene = titleScene(); }); }
        else tween(fadeObj, { v: 1 }, 0.4).then(() => { scene = kitchenScene(true); });
        return;
      }
      if (state !== 'play') return;
      elapsed += dt;
      if (facingSince < 0) {
        calm -= dt;
        if (calm <= 0) {
          roll -= dt;
          if (roll <= 0) { roll = 1; if (Math.random() < CHANCE) { facingSince = elapsed; face(true); } }
        }
      } else if (elapsed - facingSince >= TURN) { facingSince = -1; calm = MIN_CALM; roll = 0; face(false); }
      const throwing = down.has('space');
      if (throwing && facingSince >= 0 && elapsed - facingSince > TOL) { state = 'caught'; caught(); return; }
      if (throwing) {
        left = Math.max(0, left - dt / EMPTY_TIME);
        throwCd -= dt;
        if (throwCd <= 0) { throwCd = 0.1; throwFood(); }
        malo.x = MALO.x + rand(-2, 2);
      } else malo.x = MALO.x;
      plate.rot += ((throwing ? 0.8 : 0) - plate.rot) * Math.min(1, 12 * dt);
      if (left < 0.08) plate.im = IMG.plate_empty;
      const rem = Math.max(0, TIME_LIMIT - elapsed);
      this.rem = rem;
      if (left <= 0) won();
      else if (rem <= 0) lose('Trop lent !\nL\'assiette n\'est pas vide...');
    },
    draw() {
      ctx.drawImage(IMG.maison, 0, 0);
      drawWorld();
      if (hud) {
        outlined('Assiette', 420, 36, 24, 'left');
        ctx.fillStyle = '#1a1420'; ctx.fillRect(540, 22, 320, 28);
        ctx.fillStyle = '#ff9d2e'; ctx.fillRect(543, 25, 314 * left, 22);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.strokeRect(541.5, 23.5, 317, 25);
        outlined((this.rem ?? TIME_LIMIT).toFixed(1), 1140, 34, 36, 'left');
        outlined('Maintiens ESPACE pour jeter... quand elle a le dos tourné !', 640, 82, 20);
      }
      if (flash.a > 0) { ctx.fillStyle = `rgba(255,255,255,${flash.a})`; ctx.fillRect(0, 0, W, H); }
    },
  };
}

function drawWorld(minZ = -Infinity) {
  world = world.filter((s) => !s.dead);
  const list = world.filter((s) => s.z >= minZ).sort((a, b) => a.z - b.z);
  for (const s of list) drawSprite(s);
  for (const b of beams) {
    ctx.fillStyle = `rgba(191,235,255,${b.a})`;
    ctx.fillRect(b.x - b.w / 2, 0, b.w, b.bottom);
  }
}

// ------------------------------------------------------------------ boucle
let last = 0;
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000 || 0);
  last = t;
  if (!paused && scene) {
    time += dt;
    if (dialog) stepDialog(dt);
    stepTweens(dt);
    scene.update(dt);
  }
  pressed.clear(); released.clear();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);
  if (scene) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);
    scene.draw();
    ctx.restore();
    if (banner && banner.a > 0) { ctx.globalAlpha = banner.a; outlined(banner.text, 640, 330, 52); ctx.globalAlpha = 1; }
    drawDialog();
    if (fadeA > 0) { ctx.fillStyle = `rgba(0,0,0,${fadeA})`; ctx.fillRect(0, 0, W, H); }
  }
  requestAnimationFrame(frame);
}
const btnMute = document.getElementById('mute');
if (btnMute) btnMute.addEventListener('click', () => { setMuted(!muted); btnMute.textContent = muted ? 'Son coupé' : 'Son'; btnMute.setAttribute('aria-pressed', String(muted)); });

Promise.all([loadAll(), document.fonts ? document.fonts.load(`700 40px 'Pixelify Sans'`).catch(() => {}) : 0]).then(() => {
  scene = titleScene();
  requestAnimationFrame(frame);
});
window.__game = { get scene() { return scene; }, press(a) { pressed.add(a); }, hold(a, on) { on ? down.add(a) : down.delete(a); } };
}

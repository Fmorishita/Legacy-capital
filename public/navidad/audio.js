// Todo el sonido se sintetiza aquí: música por capas, ambiente y efectos. La voz en off está en voz.js.
const Sound = (() => {
  let ctx, out, mus, sfx, verb, wind, noiseBuf, timer, keep, song = null, beat = 0, next = 0, muted = false, level = 7;
  const log = [];                       // sirve para reconstruir la pista en un video
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // [nota midi, tiempos]
  const JINGLE = { bpm: 196, meter: 4, tune: [[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[76,1],[74,1],[74,1],[76,1],[74,2],[79,2],
    [76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[79,1],[79,1],[77,1],[74,1],[72,4]],
    bass: [48,48,48,48,53,48,50,43,48,48,48,48,53,48,43,48] };
  const WISH = { bpm: 168, meter: 3, tune: [[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2],
    [67,1],[72,1],[72,1],[72,1],[71,2],[71,1],[72,1],[71,1],[69,1],[67,2],[74,1],[76,1],[74,1],[72,1],[79,1],[67,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2]],
    bass: [0,48,53,50,43,52,45,53,48,48,43,50,43,48,43,53,48], pickup: 1 };
  const NOCHE = { bpm: 92, meter: 3, soft: true, tune: [[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],
    [69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1.5],[67,.5],[64,1],[67,1.5],[65,.5],[62,1],[60,6]],
    bass: [48,48,48,48,43,43,48,48,53,53,48,48,53,53,48,48,43,43,48,48,48,43,48,48] };
  const SONGS = { jingle: JINGLE, wish: WISH, noche: NOCHE };
  for (const s of Object.values(SONGS)) { let b = 0; s.ev = s.tune.map(([m, d]) => { const e = [b, m, d]; b += d; return e; }); s.len = b; }

  const setup = c => {
    ctx = c; const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; out = c.createGain(); out.gain.value = .9; const post = c.createGain(); post.gain.value = .85; out.connect(comp); comp.connect(post); post.connect(c.destination);   // el compresor sube el volumen por su cuenta
    mus = c.createGain(); sfx = c.createGain(); mus.connect(out); sfx.connect(out);
    const n = c.sampleRate; noiseBuf = c.createBuffer(1, n * 2, n); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // reverberación de sala grande
    const ir = c.createBuffer(2, n * 2.4, n); for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); let lp = 0; for (let i = 0; i < x.length; i++) { const t = i / x.length; lp += (Math.random() * 2 - 1 - lp) * (.75 - .6 * t); x[i] = lp * (1 - t) ** 3; } }
    verb = c.createConvolver(); verb.buffer = ir; const vg = c.createGain(); vg.gain.value = .55; verb.connect(vg); vg.connect(out);
    const mv = c.createGain(); mv.gain.value = .32; mus.connect(mv); mv.connect(verb); const fv = c.createGain(); fv.gain.value = .42; sfx.connect(fv); fv.connect(verb);
    // viento
    const w = c.createBufferSource(), wf = c.createBiquadFilter(), lfo = c.createOscillator(), lg = c.createGain(); w.buffer = noiseBuf; w.loop = true; wf.type = 'bandpass'; wf.frequency.value = 480; wf.Q.value = .9; lfo.frequency.value = .13; lg.gain.value = 230; lfo.connect(lg); lg.connect(wf.frequency);
    wind = c.createGain(); wind.gain.value = 0; w.connect(wf); wf.connect(wind); wind.connect(out); w.start(); lfo.start();
  };
  const tone = (f, t, dur, vol, type = 'sine', f2, to = sfx, att = .006) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(to); o.start(t); o.stop(t + dur + .02);
  };
  const noise = (t, dur, vol, type, f, f2, to = sfx, att) => {
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; s.loop = true;
    b.type = type; b.Q.value = 1; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + (att || Math.min(.01, dur / 4))); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(to); s.start(t, Math.random()); s.stop(t + dur + .02);
  };
  const box = (m, t, v = .16, to = sfx) => { tone(hz(m), t, 1.3, v, 'sine', 0, to); tone(hz(m + 12), t, .8, v * .45, 'sine', 0, to); tone(hz(m) * 4.02, t, .16, v * .25, 'sine', 0, to); };
  const bells = (t, v, to = mus) => { noise(t, .13, v, 'highpass', 6800, 0, to); [5230, 6170, 7410].forEach(f => tone(f, t, .12, v * .16, 'sine', 0, to)); };
  // cuerdas: dos sierras desafinadas por nota detrás de un filtro
  const pad = (notes, t, dur, vol) => {
    const f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1300, t + dur * .5); f.frequency.linearRampToValueAtTime(600, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.35, dur * .35)); g.gain.setValueAtTime(vol, t + dur * .8); g.gain.linearRampToValueAtTime(.0001, t + dur + .3); f.connect(g); g.connect(mus);
    for (const m of notes) for (const d of [-7, 7]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + .35); }
  };
  const fx = {
    crack(t) { noise(t, .2, .6, 'highpass', 1500); noise(t + .03, .5, .22, 'bandpass', 2600, 900); tone(150, t, .5, .6, 'sine', 42); [84, 88, 91, 96, 100].forEach((m, i) => box(m, t + .06 + i * .05, .11)); },
    warp(t) { noise(t, 2.9, .42, 'bandpass', 220, 6200, sfx, 2.4); tone(65, t, 2.8, .2, 'sawtooth', 520, sfx, 2.2); tone(65.7, t, 2.8, .2, 'sawtooth', 526, sfx, 2.2); for (let i = 0; i < 26; i++) box(72 + [0, 4, 7, 11, 14][i % 5] + 12 * Math.min(2, i >> 3), t + 2.7 * (1 - (1 - i / 26) ** 1.6), .035 + i * .002); },
    vuela(t) { tone(120, t, 1.6, .5, 'sine', 32); noise(t, 1.9, .4, 'lowpass', 5200, 240); [60, 67, 72, 76, 79, 84].forEach((m, i) => box(m, t + i * .025, .15)); for (let i = 0; i < 8; i++) bells(t + i * .09, .16 - i * .015, sfx); },
    drop(t) { tone(1500, t, 1, .1, 'sine', 380); noise(t, .55, .2, 'bandpass', 900, 3400); },
    lit(t, n) { const s = [72, 74, 76, 79, 81, 84, 88][n]; [0, 4, 7, 12, 16].forEach((k, i) => box(s + k, t + i * .06, .18)); noise(t, .35, .16, 'highpass', 5000); tone(105, t, .4, .6, 'sine', 40); bells(t + .06, .18, sfx); bells(t + .2, .12, sfx); },
    boom(t) { noise(t, .3, .06, 'bandpass', 900, 2600); const u = t + .1; tone(120, u, .8, .5, 'sine', 32); noise(u, .7, .22, 'lowpass', 1800, 160); for (let i = 0; i < 9; i++) noise(u + .2 + Math.random() * .8, .03, .1, 'highpass', 4500); },
    swirl(t) { noise(t, 1.6, .3, 'bandpass', 420, 3000, sfx, .25); for (let i = 0; i < 9; i++) box(79 + [0, 2, 4, 7, 9, 12, 14, 16, 19][i], t + i * .055, .08); for (let i = 0; i < 5; i++) bells(t + i * .12, .15, sfx); },
    ho(t) { [0, .27, .54].forEach((d, i) => { tone(180 - i * 14, t + d, .22, .24, 'sawtooth', 112); tone(360 - i * 20, t + d, .18, .14, 'triangle', 240); noise(t + d, .1, .08, 'bandpass', 900); }); },
    grow(t) { noise(t, 1.2, .3, 'bandpass', 300, 5200, sfx, .9); for (let i = 0; i < 24; i++) box(60 + [0, 4, 7, 9][i % 4] + 12 * Math.min(2, i >> 3), t + i * .09, .09); tone(55, t, 3.4, .32, 'triangle', 110, sfx, 1); tone(98, t + 1, 1.8, .6, 'sine', 30); },
    papel(t) { [0, .13, .3, .46].forEach((d, i) => noise(t + d, .16, .26 - i * .04, 'bandpass', 3200 + i * 500, 1500)); noise(t, 1, .16, 'bandpass', 700, 3800, sfx, .4); [72, 79, 84, 88].forEach((m, i) => box(m, t + .35 + i * .09, .1)); },
  };
  const bar = (s, b, t, lv) => {        // un tiempo de la canción; lv = cuántas capas suenan
    const spb = 60 / s.bpm, p = b % s.len, k = p - (s.pickup || 0), i = Math.floor(k / s.meter) + (s.pickup ? 1 : 0), one = k >= 0 && k % s.meter === 0, r = s.bass[i % s.bass.length] || 48, ch = [0, r === 45 ? 3 : 4, 7];
    for (const [at, m] of s.ev) if (at >= p && at < p + 1) { const u = t + (at - p) * spb; box(m, u, s.soft ? .1 : .16, mus); if (lv >= 5 && !s.soft) box(m + 12, u, .05, mus); }
    if (one && (lv >= 1 || s.soft)) { tone(hz(r), t, s.soft ? 1.6 : .8, .24, 'triangle', 0, mus); tone(hz(r - 12), t, s.soft ? 1.6 : .7, .2, 'sine', 0, mus); }
    if (one && (lv >= 3 || s.soft)) pad(ch.map(x => r + 12 + x), t, spb * s.meter, s.soft ? .03 : .034);
    if (s.soft) return;
    if (k >= 0 && !one && lv >= 2) ch.forEach(x => tone(hz(r + 12 + x), t, .2, .045, 'triangle', 0, mus));
    bells(t, .1); bells(t + spb / 2, .05);
    if (lv >= 4 && k >= 0) { if (k % s.meter === 0) tone(105, t, .22, .4, 'sine', 42, mus); else if (s.meter === 3 || k % 2) noise(t, .1, .1, 'bandpass', 2200, 0, mus); }
  };
  const tick = () => {
    if (!ctx) return; if (ctx.state !== 'running') { if (!document.hidden) ctx.resume().catch(() => {}); return; }
    if (!song) return; if (next < ctx.currentTime) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + .3) { bar(song, beat++, next, level); next += 60 / song.bpm; }
  };
  // En iPhone el audio web se calla con el interruptor de silencio. Se pide sesión de reproducción (iOS 16.4+)
  // y, para versiones anteriores, se deja un <audio> mudo en bucle, que cambia la sesión igual que un video.
  const unlock = () => {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    if (!keep && /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 0) {
      const n = 4000, v = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
      keep = new Audio(URL.createObjectURL(new Blob([v], { type: 'audio/wav' }))); keep.loop = true; keep.setAttribute('playsinline', '');
    }
    if (keep && keep.paused) keep.play().catch(() => {});
  };
  return {
    log, now: () => 0, get state() { return ctx ? ctx.state : 'none'; },
    start() {                           // se llama en cada toque: el navegador solo deja sonar dentro de un gesto
      unlock(); if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      try { setup(new C()); out.gain.value = muted ? 0 : .9; ctx.resume(); timer = setInterval(tick, 60); } catch (e) { ctx = null; }
    },
    play(name, arg) { log.push(['fx', this.now(), name, arg]); if (ctx && !muted) fx[name](ctx.currentTime + .01, arg); },
    music(name) { log.push(['song', this.now(), name]); song = SONGS[name] || null; beat = 0; if (ctx) next = ctx.currentTime + .1; },
    layers(n) { level = n; log.push(['capas', this.now(), n]); },
    wind(v) { if (ctx) wind.gain.setTargetAtTime(v, ctx.currentTime, .8); },
    duck(on) { if (ctx) { mus.gain.setTargetAtTime(on ? .34 : 1, ctx.currentTime, .18); sfx.gain.setTargetAtTime(on ? .55 : 1, ctx.currentTime, .18); } },
    mute(m) { muted = m; if (ctx) out.gain.setTargetAtTime(m ? 0 : .9, ctx.currentTime, .05); },
    pause(p) { if (ctx) p ? ctx.suspend() : ctx.resume(); if (keep) p ? keep.pause() : keep.play().catch(() => {}); },
    async render(events, secs) {        // mezcla fuera de línea
      const c = new OfflineAudioContext(2, secs * 44100, 44100); setup(c);
      const lvAt = t => events.reduce((v, e) => e[0] === 'capas' && e[1] <= t ? e[2] : v, 7);
      events.forEach(([kind, t, name, arg], i) => {
        if (kind === 'fx') return fx[name](t, arg); if (kind !== 'song') return;
        const s = SONGS[name]; if (!s) return;
        const nx = events.slice(i + 1).find(e => e[0] === 'song'), stop = nx ? nx[1] : secs;
        for (let b = 0, at = t; at < stop - .1; b++, at += 60 / s.bpm) bar(s, b, at, lvAt(at));
      });
      return c.startRendering();
    },
  };
})();

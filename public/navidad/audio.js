// Todo el sonido se sintetiza aquí: cajita musical, cascabeles y efectos.
const Sound = (() => {
  let ctx, out, noiseBuf, timer, song = null, beat = 0, next = 0, muted = false;
  const log = [];                       // sirve para reconstruir la pista en un video
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // [nota midi, tiempos]
  const JINGLE = { bpm: 196, meter: 4, tune: [[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[76,1],[74,1],[74,1],[76,1],[74,2],[79,2],
    [76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[79,1],[79,1],[77,1],[74,1],[72,4]],
    bass: [48,48,48,48,53,48,50,43,48,48,48,48,53,48,43,48] };
  const WISH = { bpm: 168, meter: 3, tune: [[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2],
    [67,1],[72,1],[72,1],[72,1],[71,2],[71,1],[72,1],[71,1],[69,1],[67,2],[74,1],[76,1],[74,1],[72,1],[79,1],[67,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2]],
    bass: [0,48,53,50,43,52,45,53,48,48,43,50,43,48,43,53,48], pickup: 1 };
  for (const s of [JINGLE, WISH]) { let b = 0; s.ev = s.tune.map(([m, d]) => { const e = [b, m, d]; b += d; return e; }); s.len = b; }

  const setup = c => {
    ctx = c; const comp = c.createDynamicsCompressor(); out = c.createGain(); out.gain.value = .8;
    out.connect(comp); comp.connect(c.destination);
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  };
  const tone = (f, t, dur, vol, type = 'sine', f2) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .02);
  };
  const noise = (t, dur, vol, type, f, f2) => {
    const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; s.loop = true;
    b.type = type; b.Q.value = 1; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.01, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(b); b.connect(g); g.connect(out); s.start(t); s.stop(t + dur + .02);
  };
  const box = (m, t, v = .16) => { tone(hz(m), t, 1.1, v); tone(hz(m + 12), t, .7, v * .45); tone(hz(m) * 4.02, t, .16, v * .25); };
  const fx = {
    crack(t) { noise(t, .16, .5, 'highpass', 1800); tone(160, t, .18, .4, 'triangle', 60); [84, 88, 91, 96].forEach((m, i) => box(m, t + .06 + i * .05, .1)); },
    warp(t) { noise(t, 2.6, .32, 'bandpass', 260, 5200); tone(110, t, 2.5, .13, 'sawtooth', 880); for (let i = 0; i < 22; i++) box(72 + [0, 4, 7, 11, 14][i % 5] + 12 * (i >> 3), t + i * .11, .05); },
    drop(t) { tone(1250, t, .9, .09, 'sine', 420); },
    lit(t, n) { const s = [72, 74, 76, 79, 81, 84, 88][n]; [0, 4, 7, 12].forEach((k, i) => box(s + k, t + i * .06, .19)); noise(t, .3, .14, 'highpass', 5000); tone(90, t, .28, .4, 'sine', 45); },
    boom(t) { tone(130, t, .5, .32, 'sine', 38); noise(t, .55, .16, 'lowpass', 1600, 200); noise(t + .15, .7, .05, 'highpass', 5500); },
    swirl(t) { noise(t, 1.2, .2, 'bandpass', 500, 2600); for (let i = 0; i < 7; i++) box(79 + [0, 2, 4, 7, 9, 12, 14][i], t + i * .05, .07); },
    ho(t) { [0, .24, .48].forEach((d, i) => { tone(185 - i * 14, t + d, .2, .2, 'sawtooth', 120); tone(370 - i * 20, t + d, .16, .1, 'triangle', 250); }); },
    grow(t) { for (let i = 0; i < 16; i++) box(60 + [0, 4, 7, 9][i % 4] + 12 * (i >> 2), t + i * .12, .11); tone(55, t, 3, .22, 'triangle', 110); },
  };
  const bar = (s, b, t) => {            // un tiempo de la canción
    const spb = 60 / s.bpm, p = b % s.len;
    for (const [at, m] of s.ev) if (at >= p && at < p + 1) box(m, t + (at - p) * spb, .15);
    const k = p - (s.pickup || 0), i = Math.floor(k / s.meter) + (s.pickup ? 1 : 0);
    if (k >= 0 && k % s.meter === 0) { const r = s.bass[i % s.bass.length] || 48; tone(hz(r), t, .7, .22, 'triangle'); }
    if (k >= 0 && k % s.meter) { const r = (s.bass[i % s.bass.length] || 48) + 12; [0, 4, 7].forEach(x => tone(hz(r + x), t, .16, .035, 'triangle')); }
    noise(t, .09, .06, 'highpass', 7000); noise(t + spb / 2, .06, .03, 'highpass', 8000);
  };
  const tick = () => { if (!song || ctx.state !== 'running') return; if (next < ctx.currentTime) next = ctx.currentTime + .05; while (next < ctx.currentTime + .25) { bar(song, beat++, next); next += 60 / song.bpm; } };
  return {
    log, now: () => 0,
    start() { if (ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { setup(new C()); ctx.resume(); timer = setInterval(tick, 60); } catch (e) { ctx = null; } },
    play(name, arg) { log.push(['fx', this.now(), name, arg]); if (ctx && !muted) fx[name](ctx.currentTime + .01, arg); },
    music(name) { log.push(['song', this.now(), name]); song = { jingle: JINGLE, wish: WISH }[name] || null; beat = 0; if (ctx) next = ctx.currentTime + .1; },
    mute(m) { muted = m; if (ctx) out.gain.setTargetAtTime(m ? 0 : .8, ctx.currentTime, .05); },
    pause(p) { if (ctx) p ? ctx.suspend() : ctx.resume(); },
    async render(events, secs) {        // mezcla fuera de línea
      const c = new OfflineAudioContext(2, secs * 44100, 44100); setup(c);
      events.forEach(([kind, t, name, arg], i) => {
        if (kind === 'fx') return fx[name](t, arg);
        const s = { jingle: JINGLE, wish: WISH }[name]; if (!s) return;
        const nx = events.slice(i + 1).find(e => e[0] === 'song'), stop = nx ? nx[1] : secs;
        for (let b = 0, at = t; at < stop - .1; b++, at += 60 / s.bpm) bar(s, b, at);
      });
      return c.startRendering();
    },
  };
})();

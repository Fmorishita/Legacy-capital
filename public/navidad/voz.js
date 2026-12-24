// Voz en off con la voz en español de México que trae el propio teléfono, para poder decir el nombre de cada quien.
const Voz = (() => {
  const S = window.speechSynthesis; let voice = null, muted = false, turn = 0;
  // las voces "de broma" de Apple (Eloquence) también dicen es-MX: se descartan
  const JOKE = /eddy|flo\b|grandma|grandpa|abuel|reed|rocko|sandy|shelley/i;
  const score = v => { const l = v.lang.replace('_', '-').toLowerCase(); if (!l.startsWith('es') || JOKE.test(v.name)) return -1;
    return (l === 'es-mx' ? 40 : l === 'es-us' ? 30 : l === 'es-419' ? 28 : 5) + (/natural|premium|enhanced|mejorada|siri/i.test(v.name + v.voiceURI) ? 6 : 0) + (/juan|paulina|jorge|dalia|google/i.test(v.name) ? 3 : 0); };
  const pick = () => { voice = S ? S.getVoices().filter(v => score(v) > 0).sort((a, b) => score(b) - score(a))[0] || null : null; document.body.classList.toggle('con-voz', !!voice); };
  if (S) { pick(); S.addEventListener && S.addEventListener('voiceschanged', pick); }
  const stop = () => { turn++; if (S && (S.speaking || S.pending)) S.cancel(); Sound.duck(false); };
  // dice las frases en orden; each(i) avisa cuál empieza y done() cuándo acabó
  const say = (lines, each, done) => {
    if (!voice) pick(); if (!S || !voice || muted) return false; stop(); const me = turn; let i = 0; Sound.duck(true);
    const go = () => { if (me !== turn) return; if (i >= lines.length) { Sound.duck(false); done && done(); return; }
      const u = new SpeechSynthesisUtterance(lines[i]); u.voice = voice; u.lang = voice.lang; u.rate = .92; u.pitch = .96; let over = false;
      const end = () => { if (over) return; over = true; i++; if (me === turn) setTimeout(go, lines.length > 1 ? 420 : 0); };
      u.onend = u.onerror = end; say.u = u; each && each(i); S.speak(u); };   // say.u evita que Safari recolecte la frase
    go(); return true;
  };
  return { say, stop, mute(m) { muted = m; if (m) stop(); }, get ready() { return !!voice; } };
})();

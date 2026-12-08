{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = 'https://wa.me/5216462563006';
  const store = {
    get(k, d) { try { const v = localStorage.getItem('lc-portal-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('lc-portal-' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
  };

  /* ---------- Datos de ejemplo ---------- */
  const PROGRESS = 46, LAST_SEEN = 41;
  const KEYS_DATE = new Date(2027, 11, 15);

  const stages = [
    { n: 'Firma y enganche', d: '28 feb. 2026', s: 'done', ic: 'pen', u: 'u5' },
    { n: 'Trazo y nivelación', d: 'May. 2026', s: 'done', ic: 'ruler', u: 'u4' },
    { n: 'Cimentación', d: 'Ago. 2026', s: 'done', ic: 'found', u: null },
    { n: 'Estructura y losas', d: 'Hoy, 60 % de la etapa', s: 'now', p: 60, ic: 'cols', u: 'u1' },
    { n: 'Muros e instalaciones', d: 'Feb. 2027', s: 'lock', ic: 'brick', u: null },
    { n: 'Acabados', d: 'Jul. 2027', s: 'lock', ic: 'roller', u: 'u3' },
    { n: 'Entrega de llaves', d: 'Dic. 2027', s: 'lock', ic: 'key', u: null },
  ];

  const updates = [
    { id: 'u1', date: '2 dic. 2026', title: 'Se coló la losa del segundo piso', text: 'La planta baja quedó cerrada y ya se ve la planta alta. Lo que sigue: columnas del segundo nivel.', isNew: true, likes: 4,
      media: [{ img: 'img/obra-hoy.webp', alt: 'Obra con varillas de columnas y losa en proceso' }, { img: 'img/asi-quedara.webp', alt: 'Render de la calle terminada' }] },
    { id: 'u2', date: '28 nov. 2026', title: 'Mensaje de Fran', text: 'Fran te cuenta qué viene en tu obra antes de fin de año.', isNew: true, likes: 6, video: true,
      media: [{ video: 'img/fran-avance.mp4', poster: 'img/fran-avance.webp', alt: 'Video de Fran' }] },
    { id: 'u3', date: '14 oct. 2026', title: 'Así quedarán tus acabados', text: 'Registramos tu elección: cocina en madera clara y roof garden con pérgola.', likes: 9,
      media: [{ img: 'img/acabados.webp', alt: 'Cocina con acabados en madera clara' }, { img: 'img/roof.webp', alt: 'Roof garden con pérgola y vista' }] },
    { id: 'u4', date: '20 may. 2026', title: 'Trazo y nivelación del lote', text: 'Se marcó tu lote y se niveló el terreno para la cimentación.', likes: 3,
      media: [{ img: 'img/trazo.webp', alt: 'Terreno nivelado listo para el trazo' }] },
    { id: 'u5', date: '28 feb. 2026', title: 'Firmaste tu casa', text: 'Firmaste directo con el desarrollador. Desde ese día, cada avance llega aquí.', likes: 12,
      media: [{ img: 'img/firma.webp', alt: 'Firma del contrato con Fran' }] },
  ];

  const badges = [
    { n: 'Firmaste tu casa', s: 'Feb. 2026', ic: 'pen' },
    { n: 'Enganche completo', s: 'Feb. 2026', ic: 'coin' },
    { n: 'Primera visita a obra', s: 'Jun. 2026', ic: 'cal' },
    { n: 'Cimentación lista', s: 'Ago. 2026', ic: 'found' },
    { n: 'Racha de 6 pagos', s: 'Ago. 2026', ic: 'flame' },
    { n: 'Invitaste a un colega', s: 'Oct. 2026', ic: 'users' },
    { n: 'Estructura terminada', s: '60 %', ic: 'cols', off: 60 },
    { n: 'Racha de 20 pagos', s: '9 de 20', ic: 'flame', off: 45 },
    { n: 'Llaves en mano', s: 'Dic. 2027', ic: 'key', off: 0 },
  ];

  const opps = [
    { img: 'img/op-sancarlos.webp', alt: 'Fachada de la casa en San Carlos', perk: 'Visita privada', h: 'Casa en San Carlos', p: 'Privada Monarca · una planta sobre 400 m² de terreno', price: '$170,000 USD', url: 'https://legacycapitalmx.com/sancarlos' },
    { img: 'img/op-valle.webp', alt: 'Vista aérea de Valle de Guadalupe', perk: 'Acceso anticipado', h: 'Terreno en Valle de Guadalupe', p: 'San Antonio de las Minas · entrada a la Ruta del Vino', price: '$85,000 USD', url: 'https://legacycapitalmx.com/valle' },
    { img: 'img/op-vistamar.webp', alt: 'Terrenos con vista al mar en Ensenada', perk: 'Apartado preferente', h: 'Terrenos con vista al mar', p: 'Zona Playitas, Ensenada · lotes de 237 a 422 m²', price: 'Desde $1,445,000 MXN', url: 'https://legacycapitalmx.com/vistamar' },
    { img: 'img/op-estrena.webp', alt: 'Casas terminadas al atardecer', perk: 'Estrena ya', h: 'Entrega inmediata', p: 'Casas y departamentos terminados en El Sauzal', price: 'Inventario por WhatsApp', url: 'https://legacycapitalmx.com/estrena' },
  ];

  const ideas = [
    { h: 'Que vuelvan cada semana', p: 'La razón para abrir el portal sin que tú se lo pidas.', items: [
      { h: 'Aviso por WhatsApp de cada avance', p: 'Cuando subes fotos, el cliente recibe un mensaje con el link directo a su bitácora. Es el gancho que lo trae de vuelta.', t: ['Retención', 'b'], on: false },
      { h: 'Time-lapse mensual de su casa', p: 'Un video corto armado con las fotos del mes desde el mismo ángulo. Es lo que más van a compartir con su familia.', t: ['Retención', 'm'] },
      { h: 'Visitas a obra con lugar confirmado', p: 'Calendario de recorridos en grupo, confirmación con un toque y recordatorio un día antes.', t: ['Retención', 'b'], on: true },
      { h: 'Bóveda de documentos', p: 'Contrato, recibos, planos, avance de escrituración o fideicomiso. Todo en un lugar, sin buscar en el correo.', t: ['Confianza', 'm'] },
      { h: 'Estado de cuenta y recordatorios', p: 'Recibos automáticos, aviso tres días antes de cada pago y la racha de pagos puntuales.', t: ['Confianza', 'm'], on: true },
    ] },
    { h: 'Que vuelvan a invertir', p: 'Venderle a quien ya confía en ti cuesta menos que conseguir un cliente nuevo.', items: [
      { h: 'Catálogo con 48 horas de ventaja', p: 'Cada oportunidad nueva aparece primero en el portal, con apartado preferente y lista de espera.', t: ['Venta', 'm'], on: true },
      { h: 'Selector de acabados y mejoras', p: 'Piso, cocina, paquete smart home, pérgola o paneles solares, cada uno con su precio. Cada mejora es una venta adicional.', t: ['Venta', 'm'] },
      { h: 'Simulador de tu siguiente propiedad', p: 'Toma su plusvalía y su historial de pagos y le muestra con cuánto enganche entra a otra.', t: ['Venta', 'b'] },
      { h: 'Precio de miembro en fases nuevas', p: 'Quien ya compró aparta antes y a mejor precio en la siguiente etapa del mismo desarrollo.', t: ['Venta', 'b'], on: true },
    ] },
    { h: 'Que traigan a otros', p: 'Los mismos rangos de Doctors Investing Club, para cualquier cliente.', items: [
      { h: 'Rangos por invitar colegas', p: 'Member, Fellow, Attending, Embajador y Chief. Recompensas en experiencias, nunca en efectivo.', t: ['Referidos', 'b'], on: true },
      { h: 'Tarjeta para compartir su avance', p: 'Una imagen lista para Instagram: "Mi casa va al 46 %", con tu marca y tu link.', t: ['Referidos', 'b'] },
    ] },
    { h: 'Que el portal siga vivo después de las llaves', p: 'La relación no termina en la entrega.', items: [
      { h: 'Renta vacacional', p: 'Si la rentan: ocupación, ingresos del mes y calendario de reservas en la misma app.', t: ['Postventa', 'a'] },
      { h: 'Garantías y mantenimiento', p: 'Reportar un detalle con foto y seguirlo hasta que se resuelva.', t: ['Postventa', 'm'] },
      { h: 'Valor estimado cada trimestre', p: 'Cuánto vale su propiedad hoy contra lo que pagó, con la fuente del dato.', t: ['Postventa', 'm'], on: true },
      { h: 'Portafolio de varias propiedades', p: 'Para quien ya tiene dos o más: total invertido, plusvalía total y el avance de cada una.', t: ['Postventa', 'm'] },
    ] },
  ];
  const EFFORT = { b: 'Esfuerzo bajo', m: 'Esfuerzo medio', a: 'Esfuerzo alto' };

  /* ---------- Avance (dibujo y contador) ---------- */
  const clip = $('[data-clip]'), level = $('[data-level]'), tag = $('[data-tag]'), count = $('[data-count]');
  const GROUND = 470, TOP = 150;
  const setProgress = (p) => {
    const y = GROUND - (p / 100) * (GROUND - TOP);
    clip.setAttribute('y', y);
    clip.setAttribute('height', GROUND - y);
    level.setAttribute('transform', `translate(0 ${y})`);
    tag.style.setProperty('--y', (y / 520 * 100) + '%');
    tag.textContent = Math.round(p) + ' %';
    count.textContent = Math.round(p);
  };
  const animateProgress = (from, to, ms, done) => {
    if (calm) { setProgress(to); if (done) done(); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.max(0, Math.min(1, (t - t0) / ms));
      const e = 1 - (1 - k) ** 3;
      setProgress(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    };
    requestAnimationFrame(step);
  };
  setProgress(0);
  animateProgress(0, PROGRESS, 1900);

  const today = new Date(); today.setHours(0, 0, 0, 0);
  $('[data-days]').textContent = Math.max(0, Math.round((KEYS_DATE - today) / 864e5));

  /* ---------- Destello dorado ---------- */
  const cv = $('[data-burst]');
  const burst = () => {
    if (calm || !cv.getContext) return;
    const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.scale(dpr, dpr);
    const cols = ['#F4E2B4', '#D8B26A', '#FFF4D6', '#A9C8FF', '#E7CC90'];
    const ox = W * .5, oy = H * .55;
    const parts = Array.from({ length: 90 }, () => {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7;
      return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 2 + Math.random() * 4, c: cols[Math.floor(Math.random() * cols.length)], rot: Math.random() * 6, life: 1 };
    });
    const tick = () => {
      c.clearRect(0, 0, W, H);
      let alive = 0;
      for (const p of parts) {
        if (p.life <= 0) continue;
        alive++;
        p.x += p.vx; p.y += p.vy; p.vy += .22; p.vx *= .985; p.life -= .012; p.rot += .2;
        c.save(); c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.c; c.translate(p.x, p.y); c.rotate(p.rot);
        c.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); c.restore();
      }
      if (alive) requestAnimationFrame(tick); else c.clearRect(0, 0, W, H);
    };
    tick();
  };

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (msg, icon = 'i-check') => {
    toastEl.innerHTML = `<span class="toast__coin"><svg aria-hidden="true"><use href="#${icon}"/></svg></span><span>${esc(msg)}</span>`;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };

  /* ---------- Camino de hitos ---------- */
  const pathEl = $('[data-path]');
  const stateTxt = { done: 'Completado', now: 'En curso', lock: 'Por desbloquear' };
  const stateIc = { done: 'i-check', now: 'i-crane', lock: 'i-lock' };
  pathEl.innerHTML = stages.map((s, i) => `
    <li class="node ${s.s}" style="--p:${s.p || 0}%">
      <button class="node__btn" type="button" data-stage="${i}">
        <span class="node__ic"><svg aria-hidden="true"><use href="#i-${s.ic}"/></svg></span>
        <span class="node__state"><svg aria-hidden="true"><use href="#${stateIc[s.s]}"/></svg>${stateTxt[s.s]}</span>
        <span class="node__name" style="display:block">${esc(s.n)}</span>
        <span class="node__date" style="display:block">${esc(s.d)}</span>
      </button>
    </li>`).join('');
  pathEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-stage]'); if (!b) return;
    const s = stages[+b.dataset.stage];
    if (s.s === 'lock' && !s.u) { toast(`Se desbloquea en ${s.d.toLowerCase()}`, 'i-lock'); return; }
    if (s.u) openGallery(s.u); else document.getElementById('bitacora').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  });
  const pathStep = (dir) => pathEl.scrollBy({ left: dir * pathEl.clientWidth * .7, behavior: calm ? 'auto' : 'smooth' });
  $('[data-path-prev]').addEventListener('click', () => pathStep(-1));
  $('[data-path-next]').addEventListener('click', () => pathStep(1));
  const nowNode = $('.node.now');
  requestAnimationFrame(() => { pathEl.scrollLeft = Math.max(0, nowNode.offsetLeft - 40); });

  /* ---------- Bitácora ---------- */
  const liked = store.get('likes', {});
  const seen = store.get('seen', []);
  const feedEl = $('[data-feed]');
  const renderFeed = () => {
    feedEl.innerHTML = updates.map((u) => {
      const m = u.media[0], isNew = u.isNew && !seen.includes(u.id), on = !!liked[u.id];
      return `<li class="upd ${isNew ? 'is-new' : ''}">
        <button class="upd__media" type="button" data-open="${u.id}" aria-label="Abrir ${esc(u.title)}">
          <img src="${esc(m.poster || m.img)}" alt="">
          ${u.video ? '<span class="upd__play"><svg aria-hidden="true"><use href="#i-play"/></svg></span>' : ''}
        </button>
        <div>
          <p class="upd__meta">${isNew ? '<span class="upd__new">Nuevo</span>' : ''}<span>${esc(u.date)}</span><span>${u.video ? 'Video' : u.media.length + (u.media.length > 1 ? ' fotos' : ' foto')}</span></p>
          <h3 class="upd__h">${esc(u.title)}</h3>
          <p class="upd__p">${esc(u.text)}</p>
          <div class="upd__foot">
            <button class="like" type="button" aria-pressed="${on}" data-like="${u.id}"><svg aria-hidden="true"><use href="#i-heart"/></svg>${u.likes + (on ? 1 : 0)}</button>
            <button class="upd__open" type="button" data-open="${u.id}">Ver ${u.video ? 'video' : 'fotos'}</button>
          </div>
        </div>
      </li>`;
    }).join('');
  };
  renderFeed();
  feedEl.addEventListener('click', (e) => {
    const lk = e.target.closest('[data-like]');
    if (lk) { const id = lk.dataset.like; liked[id] = !liked[id]; store.set('likes', liked); renderFeed(); return; }
    const op = e.target.closest('[data-open]');
    if (op) openGallery(op.dataset.open);
  });

  const cmp = $('[data-cmp]');
  $('[data-cmp-range]').addEventListener('input', (e) => cmp.style.setProperty('--x', e.target.value + '%'));

  /* ---------- Galería ---------- */
  const dGal = $('#d-gal'), gal = $('[data-gal]');
  const markSeen = (id) => {
    if (!seen.includes(id)) { seen.push(id); store.set('seen', seen); renderFeed(); updateBell(); }
  };
  function openGallery(id) {
    const u = updates.find((x) => x.id === id); if (!u) return;
    $('[data-gal-date]').textContent = u.date;
    $('[data-gal-title]').textContent = u.title;
    $('[data-gal-text]').textContent = u.text;
    gal.innerHTML = u.media.map((m) => m.video
      ? `<video src="${esc(m.video)}" poster="${esc(m.poster)}" controls playsinline loop aria-label="${esc(m.alt)}"></video>`
      : `<img src="${esc(m.img)}" alt="${esc(m.alt)}">`).join('');
    const multi = u.media.length > 1;
    $('[data-gal-prev]').hidden = !multi; $('[data-gal-next]').hidden = !multi;
    if (typeof dGal.showModal === 'function') dGal.showModal(); else dGal.setAttribute('open', '');
    gal.scrollLeft = 0;
    markSeen(id);
  }
  const galStep = (dir) => gal.scrollBy({ left: dir * gal.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  $('[data-gal-prev]').addEventListener('click', () => galStep(-1));
  $('[data-gal-next]').addEventListener('click', () => galStep(1));
  gal.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') galStep(-1); if (e.key === 'ArrowRight') galStep(1); });

  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    d.addEventListener('close', () => $$('video', d).forEach((v) => v.pause()));
  });
  $$('[data-dialog-open]').forEach((b) => b.addEventListener('click', () => $('#' + b.dataset.dialogOpen).showModal()));

  /* ---------- Nuevo avance ---------- */
  const newup = $('[data-newup]');
  const bellN = $('[data-bell-n]'), bell = $('[data-bell]');
  function updateBell() {
    const n = updates.filter((u) => u.isNew && !seen.includes(u.id)).length;
    bellN.textContent = n; bellN.hidden = n === 0;
    bell.setAttribute('aria-label', n ? `Avisos: ${n} nuevos` : 'Avisos: nada nuevo');
    if (seen.includes('u1')) newup.classList.add('is-seen');
  }
  updateBell();
  $('[data-open-update]').addEventListener('click', () => {
    animateProgress(LAST_SEEN, PROGRESS, 1300, () => {
      burst();
      toast('+5 puntos de avance este mes', 'i-crane');
      setTimeout(() => openGallery('u1'), calm ? 0 : 1100);
    });
  });
  bell.addEventListener('click', () => {
    const n = updates.filter((u) => u.isNew && !seen.includes(u.id));
    if (!n.length) { toast('Estás al día con tu obra'); return; }
    openGallery(n[0].id);
  });

  /* ---------- Pagos ---------- */
  const segs = ['<span class="seg seg--big paid" title="Enganche pagado"></span>'];
  for (let i = 1; i <= 20; i++) segs.push(`<span class="seg ${i <= 9 ? 'paid' : i === 10 ? 'next' : ''}" title="Mensualidad ${i}"></span>`);
  segs.push('<span class="seg seg--big" title="Pago contra entrega"></span>');
  $('[data-segs]').innerHTML = segs.join('');
  $('[data-copy]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('[data-clabe]').textContent.replace(/\s/g, '')); toast('CLABE copiada'); }
    catch (e) { toast('No se pudo copiar; selecciónala a mano', 'i-close'); }
  });

  /* ---------- Plusvalía ---------- */
  const chart = $('[data-chart]');
  const pts = [{ m: 'Feb.', v: 3.45 }, { m: 'May.', v: 3.56 }, { m: 'Ago.', v: 3.68 }, { m: 'Nov.', v: 3.79 }];
  const drawChart = () => {
    const W = chart.clientWidth, H = chart.clientHeight; if (!W) return;
    const L = 8, R = 78, T = 26, B = 28, lo = 3.3, hi = 3.86;
    const x = (i) => L + (i / pts.length) * (W - L - R);
    const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
    let d = `M${L} ${H - B}`;
    pts.forEach((p, i) => { d += `V${y(p.v)}H${x(i + 1)}`; });
    const area = d + `V${H - B}Z`;
    const line = pts.map((p, i) => `M${x(i)} ${y(p.v)}H${x(i + 1)}`).join('') + pts.slice(1).map((p, i) => `M${x(i + 1)} ${y(pts[i].v)}V${y(p.v)}`).join('');
    const base = y(3.45), last = pts[pts.length - 1];
    chart.innerHTML = `<svg aria-hidden="true">
      <defs><linearGradient id="g-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8B26A" stop-opacity=".55"/><stop offset="1" stop-color="#D8B26A" stop-opacity=".04"/></linearGradient></defs>
      <path d="${area}" fill="url(#g-area)"/>
      <path d="${line}" fill="none" stroke="#F4E2B4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M${L} ${base}H${W - R + 6}" stroke="#A9C8FF" stroke-width="1.2" stroke-dasharray="4 5"/>
      <text x="${W - R + 10}" y="${base + 4}" style="fill:#A9C8FF">Tu precio</text>
      <circle cx="${x(pts.length)}" cy="${y(last.v)}" r="5" fill="#F4E2B4"/>
      <text x="${W - R + 10}" y="${y(last.v) + 5}" class="lbl-hi">$3.79 M</text>
      <text x="${L}" y="${base - 10}">$3.45 M</text>
      ${pts.map((p, i) => `<text x="${x(i) + 4}" y="${H - 6}">${p.m}</text>`).join('')}
      <path d="M${L} ${H - B}H${x(pts.length)}" stroke="rgba(236,230,218,.25)"/>
    </svg>`;
  };
  const chartRO = new ResizeObserver(drawChart);
  chartRO.observe(chart);

  /* ---------- Logros ---------- */
  $('[data-badges]').innerHTML = badges.map((b) => `
    <li class="bdg ${b.off !== undefined ? 'off' : ''}">
      <span class="bdg__coin"><svg aria-hidden="true"><use href="#i-${b.ic}"/></svg></span>
      <span class="bdg__n">${esc(b.n)}</span>
      <span class="bdg__s">${b.off !== undefined ? '' : 'Ganada en '}${esc(b.s)}</span>
      ${b.off !== undefined ? `<span class="bdg__bar" aria-hidden="true"><span style="width:${b.off}%"></span></span>` : ''}
    </li>`).join('');
  $('[data-invite]').href = 'https://wa.me/?text=' + encodeURIComponent('Te invito a conocer Legacy Capital: estoy invirtiendo en una casa en Ensenada y puedo ver cada avance de la obra. Escríbele a Fran: ' + WA);

  /* ---------- Oportunidades ---------- */
  $('[data-opps]').innerHTML = opps.map((o) => `
    <li><a class="opp" href="${esc(o.url)}" target="_blank" rel="noopener">
      <span class="opp__img"><img src="${esc(o.img)}" alt="${esc(o.alt)}"></span>
      <span class="opp__b">
        <span class="opp__perk">${esc(o.perk)}</span>
        <span class="opp__h">${esc(o.h)}</span>
        <span class="opp__p">${esc(o.p)}</span>
        <span class="opp__price">${esc(o.price)}</span>
        <span class="opp__go">Ver la propiedad</span>
      </span>
    </a></li>`).join('');
  $$('[data-wa]').forEach((a) => { a.href = WA + '?text=' + encodeURIComponent(a.dataset.wa); });

  const clock = $('[data-clock]');
  let end = +sessionStorage.getItem('lc-portal-end') || 0;
  if (!end || end < Date.now()) { end = Date.now() + ((2 * 24 + 14) * 3600 + 5 * 60) * 1000; try { sessionStorage.setItem('lc-portal-end', end); } catch (e) { /* nada */ } }
  const pad = (n) => String(n).padStart(2, '0');
  const tickClock = () => {
    const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    clock.textContent = `${Math.floor(s / 86400)} d ${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  };
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- Visita ---------- */
  const rsvp = $('[data-rsvp]');
  const setRsvp = (on) => { rsvp.setAttribute('aria-pressed', on); rsvp.textContent = on ? 'Lugar confirmado' : 'Confirmar mi lugar'; };
  setRsvp(store.get('rsvp', false));
  rsvp.addEventListener('click', () => {
    const on = rsvp.getAttribute('aria-pressed') !== 'true';
    setRsvp(on); store.set('rsvp', on);
    if (on) toast('Nos vemos el 16 de enero en la obra', 'i-cal');
  });

  /* ---------- Ideas fase 2 ---------- */
  $('[data-ideas]').innerHTML = ideas.map((g) => `
    <section class="igroup">
      <h2 class="igroup__h">${esc(g.h)}</h2>
      <p class="igroup__p">${esc(g.p)}</p>
      <ul class="icards">${g.items.map((it) => `
        <li class="icard">
          <h3 class="icard__h">${esc(it.h)}</h3>
          <p class="icard__p">${esc(it.p)}</p>
          <p class="icard__tags"><span class="tag">${esc(it.t[0])}</span><span class="tag tag--${it.t[1]}">${EFFORT[it.t[1]]}</span>${it.on ? '<span class="tag tag--on">Ya en este diseño</span>' : ''}</p>
        </li>`).join('')}
      </ul>
    </section>`).join('');

  /* ---------- Vistas y pestañas ---------- */
  const viewLink = $('[data-viewlink]');
  const route = () => {
    const ideasOn = location.hash === '#ideas';
    $('#cliente').hidden = ideasOn; $('#ideas').hidden = !ideasOn;
    viewLink.textContent = ideasOn ? 'Portal del cliente' : 'Ideas fase 2';
    viewLink.href = ideasOn ? '#obra' : '#ideas';
    if (ideasOn) window.scrollTo(0, 0);
    if (!ideasOn && location.hash === '#obra') window.scrollTo(0, 0);
  };
  addEventListener('hashchange', route);
  route();

  const tabs = $$('.tabbar a, .top__nav a');
  const secIO = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      const map = { camino: 'obra', asesor: 'oportunidades' };
      const key = map[id] || id;
      tabs.forEach((a) => a.classList.toggle('is-here', a.getAttribute('href') === '#' + key));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('#cliente > section').forEach((s) => secIO.observe(s));
}

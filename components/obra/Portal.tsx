"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SPRITE } from "./sprite";
import { programa } from "@/lib/obra/programas";
import { avanceTotal, estadoEtapa, fechaCorta, mediaUrl, type Avance, type DatosObra } from "@/lib/obra/types";

const WA = "https://wa.me/5216462563006";
const RENDER = "/media/img/proto2r-render.webp";
const GROUND = 470, TOP = 200;
const ICONS = ["ruler", "found", "brick", "cols", "crane", "roller", "key", "cam", "cam", "cam"];

const opps = [
  { img: "/img/oportunidades/casa-san-carlos/fachada.jpg", alt: "Fachada de la casa en San Carlos", perk: "Visita privada", h: "Casa en San Carlos", p: "Privada Monarca · una planta sobre 400 m² de terreno", price: "$170,000 USD", url: "/sancarlos" },
  { img: "/img/oportunidades/lote-valle-de-guadalupe/aerea-valle.jpg", alt: "Vista aérea de Valle de Guadalupe", perk: "Acceso anticipado", h: "Terreno en Valle de Guadalupe", p: "San Antonio de las Minas · entrada a la Ruta del Vino", price: "$85,000 USD", url: "/valle" },
  { img: "/img/oportunidades/terrenos-vista-al-mar/vista-mar.jpg", alt: "Terrenos con vista al mar en Ensenada", perk: "Apartado preferente", h: "Terrenos con vista al mar", p: "Zona Playitas, Ensenada · lotes de 237 a 422 m²", price: "Desde $1,445,000 MXN", url: "/vistamar" },
  { img: "/img/facade-sunset.jpg", alt: "Casas terminadas al atardecer", perk: "Estrena ya", h: "Entrega inmediata", p: "Casas y departamentos terminados en El Sauzal", price: "Inventario por WhatsApp", url: "/estrena" },
];

const wa = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;
const Icon = ({ id }: { id: string }) => (
  <svg aria-hidden="true">
    <use href={`#i-${id}`} />
  </svg>
);

function useSeen() {
  const [seen, setSeen] = useState<string[]>([]);
  useEffect(() => {
    try { setSeen(JSON.parse(localStorage.getItem("lc-obra-seen") || "[]")); } catch { /* sin almacenamiento */ }
  }, []);
  const mark = useCallback((id: string) => {
    setSeen((s) => {
      if (s.includes(id)) return s;
      const n = [...s, id];
      try { localStorage.setItem("lc-obra-seen", JSON.stringify(n)); } catch { /* nada */ }
      return n;
    });
  }, []);
  return { seen, mark };
}

export function Portal({ data }: { data: DatosObra }) {
  const { proyecto: p, etapas, avances } = data;
  const pg = programa(data.programa);
  useEffect(() => { document.documentElement.dataset.programa = pg.id; }, [pg.id]);
  const total = avanceTotal(p, etapas);
  const actual = etapas.find((e) => e.orden === p.etapa_actual);
  const siguiente = etapas.find((e) => e.orden === p.etapa_actual + 1);
  const { seen, mark } = useSeen();
  const recientes = useMemo(() => {
    const lim = Date.now() - 45 * 864e5;
    return avances.filter((a) => new Date(a.fecha + "T12:00:00").getTime() > lim);
  }, [avances]);
  const nuevos = recientes.filter((a) => !seen.includes(a.id));
  const ultimo = avances[0];
  const fotoHoy = avances.flatMap((a) => a.media.filter((m) => m.tipo === "foto").map((m) => ({ m, a })))[0];

  /* Dibujo y contador */
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) { setProg(total); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.max(0, Math.min(1, (t - t0) / 1900));
      setProg(total * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [total]);
  const y = GROUND - (prog / 100) * (GROUND - TOP);

  /* Destello */
  const cv = useRef<HTMLCanvasElement>(null);
  const burst = useCallback(() => {
    const el = cv.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(2, devicePixelRatio || 1), W = el.clientWidth, H = el.clientHeight;
    el.width = W * dpr; el.height = H * dpr;
    const c = el.getContext("2d"); if (!c) return;
    c.scale(dpr, dpr);
    const cols = ["#F4E2B4", "#D8B26A", "#FFF4D6", "#A9C8FF", "#E7CC90"];
    const parts = Array.from({ length: 90 }, () => {
      const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7;
      return { x: W / 2, y: H * 0.55, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 2 + Math.random() * 4, c: cols[Math.floor(Math.random() * 5)], rot: Math.random() * 6, life: 1 };
    });
    const tick = () => {
      c.clearRect(0, 0, W, H);
      let alive = 0;
      for (const q of parts) {
        if (q.life <= 0) continue;
        alive++;
        q.x += q.vx; q.y += q.vy; q.vy += 0.22; q.vx *= 0.985; q.life -= 0.012; q.rot += 0.2;
        c.save(); c.globalAlpha = Math.max(0, q.life); c.fillStyle = q.c; c.translate(q.x, q.y); c.rotate(q.rot);
        c.fillRect(-q.r, -q.r / 2, q.r * 2, q.r); c.restore();
      }
      if (alive) requestAnimationFrame(tick); else c.clearRect(0, 0, W, H);
    };
    tick();
  }, []);

  /* Toast */
  const [toast, setToast] = useState<{ t: string; i: string } | null>(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(id);
  }, [toast]);

  /* Galería */
  const dlg = useRef<HTMLDialogElement>(null);
  const gal = useRef<HTMLDivElement>(null);
  const [abierto, setAbierto] = useState<Avance | null>(null);
  const openGallery = useCallback((a: Avance) => {
    setAbierto(a);
    mark(a.id);
    requestAnimationFrame(() => { dlg.current?.showModal(); if (gal.current) gal.current.scrollLeft = 0; });
  }, [mark]);
  const galStep = (d: number) => gal.current?.scrollBy({ left: d * gal.current.clientWidth, behavior: "smooth" });

  const verNuevo = () => {
    const a = nuevos[0] ?? ultimo;
    if (!a) return;
    burst();
    setToast({ t: `Avance de obra: ${total} %`, i: "crane" });
    setTimeout(() => openGallery(a), 1000);
  };

  /* Comparador */
  const [cmp, setCmp] = useState(50);

  /* Camino */
  const path = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const now = path.current?.querySelector<HTMLElement>(".node.now");
    if (path.current && now) path.current.scrollLeft = Math.max(0, now.offsetLeft - 40);
  }, []);
  const pathStep = (d: number) => path.current?.scrollBy({ left: d * path.current.clientWidth * 0.7, behavior: "smooth" });

  /* Pestaña activa */
  const [here, setHere] = useState("obra");
  useEffect(() => {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        const map: Record<string, string> = { camino: "obra", logros: "bitacora", asesor: "oportunidades" };
        setHere(map[en.target.id] ?? en.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const hechas = etapas.filter((e) => estadoEtapa(p, e) === "hecha").length;
  const fotos = avances.reduce((s, a) => s + a.media.length, 0);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<defs>${SPRITE}</defs>` }} />
      <a className="skip" href="#obra">Saltar al contenido</a>

      <header className="top">
        <div className="wrap top__in">
          <a className="brand" href="#obra" aria-label={`${pg.marca}, mi inversión`}>
            <img src="/brand/crest-64.png" alt="" width={36} height={36} />
            <span>{pg.marca}<small>{pg.sub}</small></span>
          </a>
          <nav className="top__nav" aria-label="Secciones">
            {[["obra", "Mi obra"], ["bitacora", "Bitácora"], ["logros", "Logros"], pg.beneficios ? ["club", "Club"] : ["oportunidades", "Oportunidades"]].map(([id, t]) => (
              <a key={id} href={`#${id}`} className={here === id ? "is-here" : ""}>{t}</a>
            ))}
          </nav>
          <button className="iconbtn" type="button" aria-label={nuevos.length ? `Avisos: ${nuevos.length} nuevos` : "Avisos: nada nuevo"}
            onClick={() => (nuevos[0] ? openGallery(nuevos[0]) : setToast({ t: "Estás al día con tu obra", i: "check" }))}>
            <Icon id="bell" />{nuevos.length > 0 && <span className="iconbtn__n">{nuevos.length}</span>}
          </button>
        </div>
      </header>

      <main id="cliente">
        <section className="hero" id="obra" aria-labelledby="hero-h">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="prop"><span className="prop__dot" aria-hidden="true" />{p.modelo} · {p.nombre}, {p.zona}</p>
              <p className="hello">Hola. Tu casa va al</p>
              <h1 className="hero__h" id="hero-h"><span className="foil">{Math.round(prog)}</span><span className="pct">%</span></h1>
              <p className="hero__lead">
                Etapa {p.etapa_actual} de {etapas.length}: <b>{actual?.nombre.toLowerCase()}</b>
                {p.pct_etapa > 0 && p.pct_etapa < 100 ? `, al ${p.pct_etapa} % de esta etapa` : ""}.
                {ultimo ? ` Último avance: ${ultimo.titulo.replace(/\.$/, "")}.` : " Aquí verás cada avance de la obra con fotos y video."}
              </p>
              <dl className="kpis">
                <div><dt>Entrega estimada</dt><dd>{p.entrega || "Por confirmar"}</dd><span>Llaves en mano</span></div>
                <div><dt>Etapas listas</dt><dd><b>{hechas}</b> de {etapas.length}</dd><span>{fotos === 1 ? "1 foto o video" : `${fotos} fotos y videos`}</span></div>
                <div><dt>Siguiente etapa</dt><dd>{siguiente?.nombre ?? "Entrega"}</dd><span>{siguiente?.fecha_plan || "Fecha por confirmar"}</span></div>
              </dl>
              {ultimo && (
                <div className={`newup ${nuevos.length ? "" : "is-seen"}`}>
                  <span className="newup__badge">{nuevos.length ? "Nuevo" : "Último"}</span>
                  <div className="newup__t"><b>{ultimo.titulo}</b><span>{fechaCorta(ultimo.fecha)} · {ultimo.media.length} {ultimo.media.length === 1 ? "archivo" : "archivos"}</span></div>
                  <button className="btn btn--gold" type="button" onClick={verNuevo}>Ver el avance</button>
                </div>
              )}
            </div>

            <figure className="build" aria-label={`Dibujo de tu casa: la parte construida está en dorado y llega al ${total} por ciento`}>
              <svg className="build__svg" viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <defs>
                  <linearGradient id="g-foil" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#8C6A30" /><stop offset=".3" stopColor="#F4E2B4" /><stop offset=".55" stopColor="#D2AC63" /><stop offset=".8" stopColor="#EAD29C" /><stop offset="1" stopColor="#9A7536" />
                  </linearGradient>
                  <pattern id="g-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v8" stroke="#8C6A30" strokeWidth="2" /></pattern>
                  <clipPath id="g-clip"><rect x="0" y={y} width="600" height={Math.max(0, GROUND - y)} /></clipPath>
                  <g id="house">
                    <rect x="110" y="300" width="370" height="170" />
                    <rect x="110" y="282" width="370" height="18" />
                    <rect x="350" y="210" width="110" height="72" />
                    <path d="M130 214h200M140 214v68M210 214v68M280 214v68M130 226h200" fill="none" />
                  </g>
                  <g id="holes">
                    <rect x="140" y="350" width="60" height="120" /><rect x="232" y="340" width="140" height="80" /><rect x="400" y="340" width="52" height="80" /><rect x="372" y="232" width="40" height="50" />
                  </g>
                </defs>
                <g className="bp" strokeWidth="1.4" fill="none">
                  <path className="bp__grid" d="M60 470V150M120 470V150M180 470V150M240 470V150M300 470V150M360 470V150M420 470V150M480 470V150M60 470H560M60 400H560M60 330H560M60 260H560M60 200H560" />
                  <use href="#house" /><use href="#holes" />
                  <path d="M110 490h370M110 484v12M480 484v12" className="bp__dim" />
                  <path d="M515 470V80M515 90H592M515 90H340M515 80l-30 10M515 80l60 10M410 90v64M394 154h32v10h-32zM505 470h20" />
                  <path d="M515 140l12-12M515 180l12-12M515 220l12-12M515 260l12-12M515 300l12-12M515 340l12-12M515 380l12-12M515 420l12-12M515 460l12-12" className="bp__dim" />
                </g>
                <g clipPath="url(#g-clip)">
                  <use href="#house" fill="url(#g-foil)" stroke="#F4E2B4" strokeWidth="1.2" />
                  <rect x="110" y="300" width="22" height="170" fill="url(#g-hatch)" opacity=".55" />
                  <use href="#holes" fill="#071226" stroke="#8C6A30" strokeWidth="1.2" />
                </g>
                <path d="M40 470h540" stroke="#D8B26A" strokeWidth="2" />
                <path d="M40 476h540" stroke="#D8B26A" strokeWidth="1" opacity=".35" />
                <g transform={`translate(0 ${y})`}>
                  <path d="M80 0h440" stroke="#F4E2B4" strokeWidth="1.4" strokeDasharray="6 6" />
                  <circle cx="80" cy="0" r="5" fill="#F4E2B4" />
                </g>
              </svg>
              <span className="build__tag" style={{ "--y": `${(y / 520) * 100}%` } as React.CSSProperties}>{Math.round(prog)} %</span>
              <span className="build__floor" style={{ "--y": "47%" } as React.CSSProperties}>Roof garden</span>
              <span className="build__floor" style={{ "--y": "75%" } as React.CSSProperties}>Casa</span>
              <canvas className="burst" ref={cv} aria-hidden="true" />
            </figure>
          </div>
        </section>

        <section className="sec" id="camino" aria-labelledby="cm-h">
          <div className="wrap">
            <div className="sec__head">
              <h2 className="h2" id="cm-h">El camino a tus llaves</h2>
              <p className="lead">{etapas.length} etapas. Cada una que se completa se desbloquea con fotos en tu bitácora.</p>
              <div className="arrows">
                <button className="iconbtn" type="button" aria-label="Etapas anteriores" onClick={() => pathStep(-1)}><Icon id="left" /></button>
                <button className="iconbtn" type="button" aria-label="Etapas siguientes" onClick={() => pathStep(1)}><Icon id="right" /></button>
              </div>
            </div>
            <ol className="path" ref={path} aria-label="Etapas de la obra">
              {etapas.map((e, i) => {
                const st = estadoEtapa(p, e);
                const cls = st === "hecha" ? "done" : st === "en_curso" ? "now" : "lock";
                const av = avances.find((a) => a.etapa === e.orden);
                return (
                  <li key={e.orden} className={`node ${cls}`} style={{ "--p": `${st === "en_curso" ? p.pct_etapa : 0}%` } as React.CSSProperties}>
                    <button className="node__btn" type="button" onClick={() => {
                      if (av) openGallery(av);
                      else setToast({ t: st === "pendiente" ? `${e.nombre}: aún no empieza` : `${e.nombre}: sin fotos todavía`, i: st === "pendiente" ? "lock" : "cam" });
                    }}>
                      <span className="node__ic"><Icon id={i === etapas.length - 1 ? "key" : ICONS[i] ?? "crane"} /></span>
                      <span className="node__state"><Icon id={cls === "done" ? "check" : cls === "now" ? "crane" : "lock"} />{cls === "done" ? "Completada" : cls === "now" ? `En curso, ${p.pct_etapa} %` : "Por desbloquear"}</span>
                      <span className="node__name" style={{ display: "block" }}>{e.nombre}</span>
                      <span className="node__date" style={{ display: "block" }}>{e.fecha_plan || (st === "hecha" ? "Lista" : "Fecha por confirmar")}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="sec sec--deep" id="bitacora" aria-labelledby="bt-h">
          <div className="wrap">
            <div className="sec__head">
              <h2 className="h2" id="bt-h">Bitácora de obra</h2>
              <p className="lead">Fotos y videos de tu casa cada vez que hay un avance.{fotoHoy ? " Arrastra para comparar hoy con el render." : ""}</p>
            </div>
            <div className="log">
              <div className="cmp" style={{ "--x": `${fotoHoy ? cmp : 0}%` } as React.CSSProperties}>
                <img src={RENDER} alt="Render de cómo quedarán las casas terminadas" className="cmp__img" />
                {fotoHoy && (
                  <>
                    <div className="cmp__top"><img src={mediaUrl(fotoHoy.m.ruta)} alt={`Foto de la obra: ${fotoHoy.a.titulo}`} className="cmp__img" /></div>
                    <span className="cmp__lbl cmp__lbl--a">Hoy, {fechaCorta(fotoHoy.a.fecha)}</span>
                    <span className="cmp__bar" aria-hidden="true"><span /></span>
                    <input className="cmp__range" type="range" min={0} max={100} value={cmp} onChange={(e) => setCmp(+e.target.value)} aria-label="Comparar la obra hoy con el render" />
                  </>
                )}
                <span className="cmp__lbl cmp__lbl--b">Así quedará</span>
              </div>
              {avances.length ? (
                <ul className="feed" aria-label="Avances publicados">
                  {avances.map((a) => {
                    const m = a.media[0];
                    const isNew = nuevos.some((n) => n.id === a.id);
                    const vid = m?.tipo === "video";
                    return (
                      <li key={a.id} className={`upd ${isNew ? "is-new" : ""}`}>
                        <button className="upd__media" type="button" onClick={() => openGallery(a)} aria-label={`Abrir ${a.titulo}`}>
                          {m && (vid ? <video src={mediaUrl(m.ruta) + "#t=0.5"} muted playsInline preload="metadata" /> : <img src={mediaUrl(m.ruta)} alt="" />)}
                          {vid && <span className="upd__play"><Icon id="play" /></span>}
                        </button>
                        <div>
                          <p className="upd__meta">{isNew && <span className="upd__new">Nuevo</span>}<span>{fechaCorta(a.fecha)}</span><span>{etapas.find((e) => e.orden === a.etapa)?.nombre}</span></p>
                          <h3 className="upd__h">{a.titulo}</h3>
                          {a.texto && <p className="upd__p">{a.texto}</p>}
                          <div className="upd__foot">
                            <span className="upd__p" style={{ marginTop: 0 }}>{a.media.length} {a.media.length === 1 ? "archivo" : "archivos"}</span>
                            <button className="upd__open" type="button" onClick={() => openGallery(a)}>Ver avance</button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="empty"><b>Todavía no hay avances publicados</b>En cuanto el equipo de obra suba las primeras fotos, aparecerán aquí y te avisaremos.</div>
              )}
            </div>
          </div>
        </section>

        <section className="sec" id="logros" aria-labelledby="lg-h">
          <div className="wrap duo duo--rank">
            <div>
              <h2 className="h2" id="lg-h">Tus logros</h2>
              <p className="lead">Cada etapa terminada deja una medalla. {etapas.length - hechas > 0 ? `Te faltan ${etapas.length - hechas} para tus llaves.` : "Colección completa."}</p>
              <ul className="badges" aria-label="Medallas">
                {etapas.map((e, i) => {
                  const st = estadoEtapa(p, e);
                  const pct = st === "hecha" ? 100 : st === "en_curso" ? p.pct_etapa : 0;
                  return (
                    <li key={e.orden} className={`bdg ${st === "hecha" ? "" : "off"}`}>
                      <span className="bdg__coin"><Icon id={i === etapas.length - 1 ? "key" : ICONS[i] ?? "crane"} /></span>
                      <span className="bdg__n">{e.nombre}</span>
                      <span className="bdg__s">{st === "hecha" ? "Ganada" : st === "en_curso" ? `${pct} %` : "Por ganar"}</span>
                      {st !== "hecha" && <span className="bdg__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="panel rank">
              <p className="rank__k">{pg.rangoK}</p>
              <p className="rank__now">{pg.rangos[0]}</p>
              <div className="rank__bar"><span style={{ width: "10%" }} /></div>
              <p className="rank__next" dangerouslySetInnerHTML={{ __html: pg.rangoNext }} />
              <ol className="ladder" aria-label="Rangos">
                {pg.rangos.map((r, i) => <li key={r} className={i === 0 ? "is-on" : ""}>{r}</li>)}
              </ol>
              <a className="btn btn--gold" target="_blank" rel="noopener" href={`https://wa.me/?text=${encodeURIComponent(pg.invitar(WA))}`}>
                <Icon id="users" />{pg.invitarBtn}
              </a>
              <p className="fine">Recompensas en experiencias, nunca en efectivo.</p>
            </div>
          </div>
        </section>

        {pg.beneficios && (
          <section className="sec" id="club" aria-labelledby="cl-h">
            <div className="wrap">
              <div className="sec__head">
                <h2 className="h2" id="cl-h">{pg.beneficios.h}</h2>
                <p className="lead">{pg.beneficios.lead}</p>
              </div>
              <ul className="perks" aria-label="Beneficios">
                {pg.beneficios.items.map((b) => (
                  <li key={b.h} className="panel perk">
                    <span className="bdg__coin"><Icon id={b.icon} /></span>
                    <h3 className="perk__h">{b.h}</h3>
                    <p className="perk__p">{b.p}</p>
                  </li>
                ))}
              </ul>
              <p className="perks__cta"><a className="btn btn--gold" href={wa(pg.beneficios.cta)} target="_blank" rel="noopener"><Icon id="wa" />Hablar con Fran sobre el club</a></p>
            </div>
          </section>
        )}

        <section className="sec sec--deep" id="oportunidades" aria-labelledby="op-h">
          <div className="wrap">
            <div className="sec__head">
              <h2 className="h2" id="op-h">{pg.oppsH}</h2>
              <p className="lead">{pg.oppsLead}</p>
            </div>
            <ul className="opps" aria-label="Oportunidades">
              {opps.map((o) => (
                <li key={o.h}>
                  <a className="opp" href={o.url} target="_blank" rel="noopener">
                    <span className="opp__img"><img src={o.img} alt={o.alt} loading="lazy" /></span>
                    <span className="opp__b">
                      <span className="opp__perk">{o.perk}</span>
                      <span className="opp__h">{o.h}</span>
                      <span className="opp__p">{o.p}</span>
                      <span className="opp__price">{o.price}</span>
                      <span className="opp__go">Ver la propiedad</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" id="asesor" aria-labelledby="as-h">
          <div className="wrap duo">
            <div className="host">
              <img src="/media/img/fran-avatar.webp" alt="Fran Morishita" width={96} height={96} />
              <div>
                <h2 className="h2 h2--sm" id="as-h">Fran Morishita, tu asesor</h2>
                <p className="lead">Respondo el mismo día. Si algo de tu obra no está claro, escríbeme.</p>
                <a className="btn btn--ghost" href={wa(pg.asesorMsg)} target="_blank" rel="noopener"><Icon id="wa" />Escribirle a Fran</a>
              </div>
            </div>
            <div className="panel visit">
              <p className="visit__k"><Icon id="cal" />Visita a obra</p>
              <p className="visit__d">Agenda un recorrido</p>
              <p className="visit__s">Ve tu casa en persona con Fran y el desarrollador, o pide una videollamada desde la obra.</p>
              <a className="btn btn--gold" href={wa("Hola Fran, quiero agendar una visita a la obra de mi casa.")} target="_blank" rel="noopener">Agendar mi visita</a>
            </div>
          </div>
        </section>

        <footer className="foot">
          <div className="wrap">
            <p>{pg.pie} · Ensenada, Baja California · <a className="link" href="/">legacycapitalmx.com</a></p>
            <p className="fine">El avance se calcula con las etapas del programa de obra y lo actualiza el equipo de Legacy Capital. Las fechas son estimadas y pueden cambiar. El render muestra cómo se verán las casas terminadas.</p>
          </div>
        </footer>

        <nav className="tabbar" aria-label="Secciones">
          {[["obra", "crane", "Obra"], ["bitacora", "cam", "Bitácora"], ["logros", "coin", "Logros"], ["oportunidades", "gift", "Ofertas"]].map(([id, ic, t]) => (
            <a key={id} href={`#${id}`} className={here === id ? "is-here" : ""}><Icon id={ic} />{t}</a>
          ))}
        </nav>
      </main>

      <dialog className="dlg dlg--gal" ref={dlg} aria-labelledby="gal-h" onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        onClose={() => dlg.current?.querySelectorAll("video").forEach((v) => v.pause())}>
        {abierto && (
          <>
            <div className="dlg__head">
              <div><p className="dlg__k">{fechaCorta(abierto.fecha)}</p><h2 className="dlg__h" id="gal-h">{abierto.titulo}</h2></div>
              <button className="iconbtn" type="button" aria-label="Cerrar" onClick={() => dlg.current?.close()}><Icon id="close" /></button>
            </div>
            <div className="gal" ref={gal} tabIndex={0} aria-label="Fotos del avance"
              onKeyDown={(e) => { if (e.key === "ArrowLeft") galStep(-1); if (e.key === "ArrowRight") galStep(1); }}>
              {abierto.media.length ? abierto.media.map((m) => m.tipo === "video"
                ? <video key={m.ruta} src={mediaUrl(m.ruta)} controls playsInline />
                : <img key={m.ruta} src={mediaUrl(m.ruta)} alt={abierto.titulo} />) : <img src={RENDER} alt="Render de las casas terminadas" />}
            </div>
            <div className="dlg__foot">
              <p>{abierto.texto}</p>
              {abierto.media.length > 1 && (
                <div className="arrows">
                  <button className="iconbtn" type="button" aria-label="Anterior" onClick={() => galStep(-1)}><Icon id="left" /></button>
                  <button className="iconbtn" type="button" aria-label="Siguiente" onClick={() => galStep(1)}><Icon id="right" /></button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>

      <div className={`toast ${toast ? "is-on" : ""}`} role="status" aria-live="polite">
        {toast && <><span className="toast__coin"><Icon id={toast.i} /></span><span>{toast.t}</span></>}
      </div>
    </>
  );
}

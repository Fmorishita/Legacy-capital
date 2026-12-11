"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { borrar, crearAvance, entrar, guardarEtapa, publicar, salir, tokenSubida } from "@/app/(obra)/obra/actions";
import { avanceTotal, fechaCorta, mediaUrl, type Acceso, type DatosObra } from "@/lib/obra/types";

const MAX = 50 * 1024 * 1024;

export function PanelLogin() {
  const router = useRouter();
  const [codigo, setCodigo] = useState("");
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  return (
    <main className="login">
      <form className="panel form" onSubmit={(e) => {
        e.preventDefault();
        setErr("");
        start(async () => {
          const r = await entrar(codigo);
          if (r.ok) router.refresh(); else setErr(r.error);
        });
      }}>
        <div>
          <img src="/brand/crest-64.png" alt="" />
          <h1 className="h2 h2--sm">Panel de obra</h1>
          <p className="lead">Para subir fotos y videos del avance. Escribe el código que te dio Legacy Capital.</p>
        </div>
        <label className="field"><span>Código de acceso</span>
          <input id="obra-codigo" inputMode="numeric" autoComplete="one-time-code" value={codigo} onChange={(e) => setCodigo(e.target.value)} required />
        </label>
        {err && <p className="msg msg--err" role="alert">{err}</p>}
        <button className="btn btn--gold" type="submit" disabled={pending}>{pending ? "Entrando…" : "Entrar al panel"}</button>
      </form>
    </main>
  );
}

type Item = { id: string; file: File; url: string; tipo: "foto" | "video"; estado: "lista" | "subiendo" | "ok" | "error" };

/** Reduce una foto a 2000 px de lado mayor (JPEG). Si el navegador no puede leerla, la sube como está. */
async function comprimir(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    if (k === 1 && file.size < 1.5e6 && file.type === "image/jpeg") return file;
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")?.drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((res) => c.toBlob((b) => res(b ?? file), "image/jpeg", 0.82));
  } catch {
    return file;
  }
}

const hoy = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export function Panel({ data, storage }: { data: (DatosObra & { accesos: Acceso[] }) | null; storage: { url: string; key: string } }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const sb = useMemo(() => createClient(storage.url, storage.key, { auth: { persistSession: false } }), [storage.url, storage.key]);

  const p = data?.proyecto;
  const etapas = data?.etapas ?? [];
  const [etapa, setEtapa] = useState(p?.etapa_actual ?? 1);
  const [pct, setPct] = useState(p?.pct_etapa ?? 0);
  const [msgEtapa, setMsgEtapa] = useState<{ ok: boolean; t: string } | null>(null);

  const [items, setItems] = useState<Item[]>([]);
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [fecha, setFecha] = useState(hoy());
  const [autor, setAutor] = useState("");
  const [etAv, setEtAv] = useState(p?.etapa_actual ?? 1);
  const [pub, setPub] = useState(true);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [subiendo, setSubiendo] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(location.origin);
    try { setAutor(localStorage.getItem("lc-obra-autor") ?? ""); } catch { /* nada */ }
  }, []);
  useEffect(() => () => items.forEach((i) => URL.revokeObjectURL(i.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!data || !p) return <main className="pnl"><div className="wrap"><p className="empty">No hay proyectos dados de alta.</p></div></main>;
  const total = avanceTotal({ ...p, etapa_actual: etapa, pct_etapa: pct }, etapas);

  const agregar = (files: FileList | null) => {
    if (!files) return;
    const nuevos: Item[] = [];
    for (const f of Array.from(files)) {
      const tipo = f.type.startsWith("video/") ? "video" : f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name) ? "foto" : null;
      if (!tipo) continue;
      if (tipo === "video" && f.size > MAX) { setMsg({ ok: false, t: `"${f.name}" pesa más de 50 MB. Recórtalo o mándalo en calidad estándar.` }); continue; }
      nuevos.push({ id: crypto.randomUUID(), file: f, url: URL.createObjectURL(f), tipo, estado: "lista" });
    }
    setItems((s) => [...s, ...nuevos].slice(0, 30));
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (titulo.trim().length < 3) { setMsg({ ok: false, t: "Escribe un título corto, por ejemplo: Se coló la losa." }); return; }
    if (!items.length) { setMsg({ ok: false, t: "Agrega al menos una foto o video." }); return; }
    setSubiendo(true);
    try { localStorage.setItem("lc-obra-autor", autor); } catch { /* nada */ }
    const t = await tokenSubida();
    if (!t.ok || !t.data) { setMsg({ ok: false, t: t.ok ? "Error" : t.error }); setSubiendo(false); return; }
    const token = t.data;
    const media: { tipo: "foto" | "video"; ruta: string }[] = [];
    for (const it of items) {
      setItems((s) => s.map((x) => (x.id === it.id ? { ...x, estado: "subiendo" } : x)));
      const blob = it.tipo === "foto" ? await comprimir(it.file) : it.file;
      const ext = it.tipo === "foto" ? (blob.type === "image/jpeg" ? "jpg" : it.file.name.split(".").pop()?.toLowerCase() || "jpg") : it.file.name.split(".").pop()?.toLowerCase() || "mp4";
      const ruta = `${token}/${it.id}.${ext}`;
      const { error } = await sb.storage.from("obra").upload(ruta, blob, { contentType: blob.type || it.file.type, upsert: false });
      setItems((s) => s.map((x) => (x.id === it.id ? { ...x, estado: error ? "error" : "ok" } : x)));
      if (error) { setMsg({ ok: false, t: `No se pudo subir "${it.file.name}". Revisa tu conexión e intenta de nuevo.` }); setSubiendo(false); return; }
      media.push({ tipo: it.tipo, ruta });
    }
    const r = await crearAvance({ proyecto: p.id, etapa: etAv, titulo, texto, fecha, publicado: pub, autor, token, media });
    setSubiendo(false);
    if (!r.ok) { setMsg({ ok: false, t: r.error }); return; }
    setMsg({ ok: true, t: pub ? "Listo: el avance ya aparece en el portal de los clientes." : "Guardado como oculto. Publícalo cuando quieras." });
    items.forEach((i) => URL.revokeObjectURL(i.url));
    setItems([]); setTitulo(""); setTexto("");
    router.refresh();
  };

  const accion = (fn: () => Promise<{ ok: boolean; error?: string }>) => start(async () => {
    const r = await fn();
    if (!r.ok) setMsg({ ok: false, t: r.error ?? "Error" });
    router.refresh();
  });

  return (
    <main className="pnl">
      <header className="top">
        <div className="wrap top__in">
          <span className="brand"><img src="/brand/crest-64.png" alt="" width={36} height={36} /><span>Legacy Capital<small>Panel de obra</small></span></span>
          <a className="viewswitch" href={`/mi-inversion/${data.accesos[0]?.token ?? ""}`} target="_blank" rel="noopener">Ver portal</a>
          <button className="btn btn--ghost" type="button" onClick={() => start(async () => { await salir(); router.refresh(); })}>Salir</button>
        </div>
      </header>
      <div className="wrap">
        <h1 className="h2">{p.nombre}</h1>
        <p className="lead">{p.zona} · {p.modelo}. Lo que subas aquí lo ven los compradores en su portal.</p>

        <div className="pnl__grid">
          <form className="panel form" onSubmit={enviar}>
            <h2 className="h2 h2--sm">Subir un avance</h2>
            <label className="drop">
              <input type="file" accept="image/*,video/*" multiple onChange={(e) => { agregar(e.target.files); e.target.value = ""; }} />
              <b>Tomar o elegir fotos y videos</b>
              <span>Puedes elegir varios. Videos de hasta 50 MB.</span>
            </label>
            {items.length > 0 && (
              <div className="thumbs">
                {items.map((it) => (
                  <div className="thumb" key={it.id}>
                    {it.tipo === "video" ? <video src={it.url} muted playsInline /> : <img src={it.url} alt="" />}
                    {it.estado === "lista" && !subiendo && <button type="button" aria-label="Quitar" onClick={() => setItems((s) => s.filter((x) => x.id !== it.id))}>×</button>}
                    {it.estado !== "lista" && <span className="thumb__p" style={{ transform: `scaleX(${it.estado === "subiendo" ? 0.5 : 1})`, background: it.estado === "error" ? "#ff7a6a" : undefined }} />}
                  </div>
                ))}
              </div>
            )}
            <label className="field"><span>Título</span>
              <input id="obra-titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} maxLength={140} placeholder="Ej. Se coló la cimentación de la casa 14" />
            </label>
            <label className="field"><span>Qué se hizo <em>(opcional)</em></span>
              <textarea id="obra-texto" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={1200} placeholder="Una o dos frases para los compradores. Puedes pegar lo que mandaste al grupo de WhatsApp." />
            </label>
            <div className="row2">
              <label className="field"><span>Etapa</span>
                <select id="obra-etapa-av" value={etAv} onChange={(e) => setEtAv(+e.target.value)}>
                  {etapas.map((e) => <option key={e.orden} value={e.orden}>{e.orden}. {e.nombre}</option>)}
                </select>
              </label>
              <label className="field"><span>Fecha</span>
                <input id="obra-fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} max={hoy()} />
              </label>
            </div>
            <label className="field"><span>Tu nombre <em>(opcional)</em></span>
              <input id="obra-autor" value={autor} onChange={(e) => setAutor(e.target.value)} maxLength={80} placeholder="Ej. Ing. Ramírez, gerente de obra" />
            </label>
            <label className="check"><input id="obra-pub" type="checkbox" checked={pub} onChange={(e) => setPub(e.target.checked)} />Publicar de inmediato en el portal</label>
            {msg && <p className={`msg ${msg.ok ? "msg--ok" : "msg--err"}`} role="status">{msg.t}</p>}
            <button className="btn btn--gold" type="submit" disabled={subiendo}>{subiendo ? "Subiendo…" : "Subir avance"}</button>
          </form>

          <div className="form">
            <form className="panel form" onSubmit={(e) => {
              e.preventDefault();
              setMsgEtapa(null);
              start(async () => {
                const r = await guardarEtapa({ proyecto: p.id, etapa, pct });
                setMsgEtapa(r.ok ? { ok: true, t: `Guardado. El portal muestra ${total} % de avance.` } : { ok: false, t: r.error });
                router.refresh();
              });
            }}>
              <h2 className="h2 h2--sm">Etapa actual: {total} %</h2>
              <label className="field"><span>¿En qué etapa va la obra?</span>
                <select id="obra-etapa" value={etapa} onChange={(e) => setEtapa(+e.target.value)}>
                  {etapas.map((e) => <option key={e.orden} value={e.orden}>{e.orden}. {e.nombre} ({e.peso} % del total)</option>)}
                </select>
              </label>
              <label className="field"><span>Avance de esta etapa: {pct} %</span>
                <input id="obra-pct" type="range" min={0} max={100} step={5} value={pct} onChange={(e) => setPct(+e.target.value)} />
              </label>
              {msgEtapa && <p className={`msg ${msgEtapa.ok ? "msg--ok" : "msg--err"}`} role="status">{msgEtapa.t}</p>}
              <button className="btn btn--ghost" type="submit" disabled={pending}>Guardar etapa</button>
            </form>

            <div className="panel">
              <h2 className="h2 h2--sm">Links para los compradores</h2>
              <p className="lead">Compártelos por WhatsApp. Ambos muestran el mismo avance; cambia la comunicación de cada programa.</p>
              {data.accesos.map((a) => {
                const url = `${origin}/mi-inversion/${a.token}`;
                return (
                  <div key={a.token}>
                    <p className="lead"><b>{a.etiqueta}</b></p>
                    <div className="linkbox"><span>{url}</span>
                      <button className="chipbtn" type="button" onClick={() => navigator.clipboard.writeText(url).then(() => setMsgEtapa({ ok: true, t: `Link de ${a.etiqueta} copiado.` }), () => {})}>Copiar</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="panel">
              <h2 className="h2 h2--sm">Avances subidos ({data.avances.length})</h2>
              {data.avances.length === 0 && <p className="lead">Aún no hay avances.</p>}
              <ul className="plist">
                {data.avances.map((a) => {
                  const m = a.media.find((x) => x.tipo === "foto");
                  return (
                    <li key={a.id} className={`pitem ${a.publicado ? "" : "off"}`}>
                      {m ? <img src={mediaUrl(m.ruta)} alt="" /> : <img src="/media/img/proto2r-render.webp" alt="" />}
                      <div>
                        <p className="pitem__t">{a.titulo}</p>
                        <p className="pitem__s">{fechaCorta(a.fecha)} · {a.media.length} archivos · {a.publicado ? "Publicado" : "Oculto"}{a.autor ? ` · ${a.autor}` : ""}</p>
                        <div className="pitem__a">
                          <button className="chipbtn" type="button" disabled={pending} onClick={() => accion(() => publicar(a.id, !a.publicado))}>{a.publicado ? "Ocultar" : "Publicar"}</button>
                          <button className="chipbtn" type="button" disabled={pending} onClick={() => { if (window.confirm("¿Borrar este avance?")) accion(() => borrar(a.id)); }}>Borrar</button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

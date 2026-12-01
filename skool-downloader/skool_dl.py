#!/usr/bin/env python3
"""
skool_dl.py - Descarga los videos del classroom de una comunidad de Skool
a la que YA tienes acceso. Gratis: usa Playwright (navegador) + yt-dlp.

Uso:
    python skool_dl.py https://www.skool.com/imperio/classroom
    python skool_dl.py https://www.skool.com/imperio/classroom --listar
    python skool_dl.py https://www.skool.com/imperio/classroom --curso "nombre"

La primera vez se abre una ventana de Chrome: inicia sesion en Skool y
vuelve a la terminal a presionar Enter. La sesion queda guardada en la
carpeta "skool_perfil" (no compartas esa carpeta: contiene tu sesion).

Solo para uso personal. No redistribuyas el contenido.
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import urlparse

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Falta Playwright. Ejecuta:  pip install playwright yt-dlp  y luego  playwright install chromium")

BASE = "https://www.skool.com"
PERFIL = Path(__file__).with_name("skool_perfil")
EMBED_HOSTS = ("youtube.com", "youtu.be", "vimeo.com", "loom.com", "wistia", "fast.wistia")


# ---------------------------------------------------------------- utilidades
def limpiar(nombre: str, maxlen: int = 120) -> str:
    """Nombre de archivo valido en Windows/Mac/Linux."""
    nombre = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "", nombre or "").strip().rstrip(".")
    nombre = re.sub(r"\s+", " ", nombre)
    return (nombre or "sin_titulo")[:maxlen]


def next_data(page) -> dict:
    raw = page.evaluate(
        "() => { const s = document.getElementById('__NEXT_DATA__'); return s ? s.textContent : null; }"
    )
    return json.loads(raw) if raw else {}


def buscar_dicts(obj, cond):
    """Recorre recursivamente obj y devuelve los dicts que cumplen cond."""
    out, pila = [], [obj]
    while pila:
        x = pila.pop()
        if isinstance(x, dict):
            if cond(x):
                out.append(x)
            pila.extend(x.values())
        elif isinstance(x, list):
            pila.extend(x)
    return out


def titulo(nodo: dict) -> str:
    md = nodo.get("metadata") or {}
    return md.get("title") or nodo.get("title") or nodo.get("name") or "sin_titulo"


# ------------------------------------------------------------------- sesion
def asegurar_login(page, url_classroom):
    page.goto(url_classroom, wait_until="domcontentloaded")
    time.sleep(2)
    if "/classroom" not in page.url:
        print("\n>>> No hay sesion iniciada (o no tienes acceso).")
        print(">>> Inicia sesion en la ventana del navegador que se abrio.")
        input(">>> Cuando ya veas el classroom, vuelve aqui y presiona Enter... ")
        page.goto(url_classroom, wait_until="domcontentloaded")
        time.sleep(2)
        if "/classroom" not in page.url:
            sys.exit("Sigo sin poder entrar al classroom. Revisa que tu cuenta tenga acceso.")


# --------------------------------------------------------------- estructura
def listar_cursos(page, grupo):
    data = next_data(page)
    pp = data.get("props", {}).get("pageProps", {})
    cursos = pp.get("allCourses")
    if not cursos:  # respaldo: cualquier dict con unitType == "course"
        cursos = buscar_dicts(pp, lambda d: d.get("unitType") == "course" and d.get("name"))
    vistos, res = set(), []
    for c in cursos or []:
        c = c.get("course", c)
        slug = c.get("name")
        if slug and slug not in vistos:
            vistos.add(slug)
            res.append({"slug": slug, "titulo": titulo(c)})
    if not res:  # ultimo respaldo: links del DOM
        hrefs = page.eval_on_selector_all(
            f'a[href*="/{grupo}/classroom/"]', "els => els.map(e => [e.getAttribute('href'), e.innerText])"
        )
        for href, txt in hrefs:
            slug = href.split("/classroom/")[1].split("?")[0].strip("/")
            if slug and slug not in vistos:
                vistos.add(slug)
                res.append({"slug": slug, "titulo": (txt or slug).split("\n")[0]})
    return res


def arbol_lecciones(pp):
    """Devuelve [(ruta_carpetas, leccion_dict)] en orden."""
    raiz = pp.get("course")
    if not raiz:
        return []
    lecciones = []

    def walk(nodo, ruta):
        c = nodo.get("course", nodo)
        hijos = nodo.get("children") or []
        tipo = c.get("unitType")
        if tipo == "module" or (not hijos and tipo != "course" and tipo != "set"):
            lecciones.append((ruta, c))
            return
        for i, h in enumerate(hijos, 1):
            hc = h.get("course", h)
            if hc.get("unitType") == "set":
                walk(h, ruta + [f"{i:02d} - {limpiar(titulo(hc))}"])
            else:
                walk(h, ruta)

    walk(raiz, [])
    return lecciones


# -------------------------------------------------------------- videos
def fuentes_de_leccion(page, leccion, m3u8_capturados):
    """Lista de (url, tipo) candidatas para la leccion actualmente abierta."""
    md = leccion.get("metadata") or {}
    fuentes = []

    # 1) Video externo (YouTube, Vimeo, Loom, Wistia) declarado en la leccion
    link = md.get("videoLink") or md.get("videoUrl")
    if link:
        fuentes.append((link, "externo"))

    # 2) Video nativo de Skool (Mux) -> playbackId + playbackToken
    data = next_data(page)
    vid = md.get("videoId")
    mux = buscar_dicts(data, lambda d: d.get("playbackId") and d.get("playbackToken"))
    if vid:
        mux = [d for d in mux if d.get("id") == vid] or mux
    for d in mux[:1] if mux else []:
        fuentes.append((f"https://stream.mux.com/{d['playbackId']}.m3u8?token={d['playbackToken']}", "mux"))

    # 3) Lo que el reproductor pidio por red
    for u in m3u8_capturados:
        fuentes.append((u, "red"))

    # 4) iframes incrustados en la descripcion
    for src in page.eval_on_selector_all("iframe[src]", "els => els.map(e => e.src)"):
        if any(h in src for h in EMBED_HOSTS):
            fuentes.append((src, "iframe"))

    # sin duplicados, manteniendo orden
    vistos, res = set(), []
    for u, t in fuentes:
        if u not in vistos:
            vistos.add(u)
            res.append((u, t))
    return res


def ruta_ffmpeg():
    """ffmpeg del sistema, o el que trae el paquete pip imageio-ffmpeg."""
    if shutil.which("ffmpeg"):
        return None  # yt-dlp lo encuentra solo
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


FFMPEG = None


def descargar(url, destino: Path) -> bool:
    destino.parent.mkdir(parents=True, exist_ok=True)
    extra = ["--ffmpeg-location", FFMPEG] if FFMPEG else []
    cmd = [
        sys.executable, "-m", "yt_dlp", *extra,
        "--referer", "https://www.skool.com/",
        "--add-header", "Origin:https://www.skool.com",
        "-f", "bv*+ba/b",
        "--merge-output-format", "mp4",
        "--concurrent-fragments", "8",
        "--no-playlist",
        "--retries", "10", "--fragment-retries", "10",
        "-o", str(destino.with_suffix("")) + ".%(ext)s",
        url,
    ]
    return subprocess.run(cmd).returncode == 0


# ------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description="Descarga videos del classroom de Skool")
    ap.add_argument("url", help="ej: https://www.skool.com/imperio/classroom")
    ap.add_argument("--salida", default="Skool", help="carpeta de salida (default: Skool)")
    ap.add_argument("--curso", help="solo cursos cuyo titulo contenga este texto")
    ap.add_argument("--listar", action="store_true", help="solo listar, no descargar")
    ap.add_argument("--oculto", action="store_true", help="navegador oculto (despues del primer login)")
    ap.add_argument("--chrome", action="store_true",
                    help="usar tu Google Chrome instalado en vez del Chromium de Playwright")
    args = ap.parse_args()

    global FFMPEG
    FFMPEG = ruta_ffmpeg()
    if not args.listar and not shutil.which("ffmpeg") and not FFMPEG:
        print("AVISO: no encontre ffmpeg. Ejecuta:  pip install imageio-ffmpeg")

    grupo = urlparse(args.url).path.strip("/").split("/")[0]
    url_classroom = f"{BASE}/{grupo}/classroom"
    salida = Path(args.salida) / limpiar(grupo)
    fallos = []

    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            str(PERFIL), headless=args.oculto, channel="chrome" if args.chrome else None,
            viewport={"width": 1280, "height": 800}
        )
        page = ctx.pages[0] if ctx.pages else ctx.new_page()

        capturados = []
        page.on("request", lambda r: capturados.append(r.url) if ".m3u8" in r.url else None)

        asegurar_login(page, url_classroom)
        cursos = listar_cursos(page, grupo)
        if args.curso:
            cursos = [c for c in cursos if args.curso.lower() in c["titulo"].lower()]
        print(f"\nCursos encontrados: {len(cursos)}")
        for c in cursos:
            print(f"  - {c['titulo']}")

        for ci, curso in enumerate(cursos, 1):
            url_curso = f"{BASE}/{grupo}/classroom/{curso['slug']}"
            page.goto(url_curso, wait_until="domcontentloaded")
            time.sleep(2)
            pp = next_data(page).get("props", {}).get("pageProps", {})
            lecciones = arbol_lecciones(pp)
            carpeta_curso = salida / f"{ci:02d} - {limpiar(curso['titulo'])}"
            print(f"\n=== [{ci}/{len(cursos)}] {curso['titulo']}  ({len(lecciones)} lecciones)")

            contador = {}
            for ruta, lec in lecciones:
                clave = tuple(ruta)
                contador[clave] = contador.get(clave, 0) + 1
                nombre = f"{contador[clave]:02d} - {limpiar(titulo(lec))}"
                destino = carpeta_curso.joinpath(*ruta, nombre + ".mp4")
                etiqueta = "/".join(ruta + [nombre])

                if args.listar:
                    print(f"  {etiqueta}")
                    continue
                if destino.exists():
                    print(f"  [ya existe] {etiqueta}")
                    continue

                capturados.clear()
                page.goto(f"{url_curso}?md={lec.get('id')}", wait_until="domcontentloaded")
                try:
                    page.wait_for_load_state("networkidle", timeout=15000)
                except Exception:
                    pass
                fuentes = fuentes_de_leccion(page, lec, list(capturados))
                if not fuentes:
                    print(f"  [sin video] {etiqueta}")
                    continue

                print(f"\n  >> {etiqueta}")
                ok = False
                for url, tipo in fuentes:
                    print(f"     probando ({tipo})...")
                    if descargar(url, destino):
                        ok = True
                        break
                if not ok:
                    fallos.append(f"{etiqueta}  ->  {url_curso}?md={lec.get('id')}")

        ctx.close()

    if fallos:
        log = salida / "fallos.txt"
        log.parent.mkdir(parents=True, exist_ok=True)
        log.write_text("\n".join(fallos), encoding="utf-8")
        print(f"\n{len(fallos)} lecciones fallaron. Lista en: {log}")
    print("\nListo.")


if __name__ == "__main__":
    main()

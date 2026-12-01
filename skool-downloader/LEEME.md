# Skool Downloader (gratis)

Descarga todos los videos del classroom de una comunidad de Skool a la que ya tienes acceso.
Organiza las carpetas por curso, sección y lección. Si lo vuelves a correr, se salta lo que ya descargó.

Soporta videos nativos de Skool (Mux), YouTube, Vimeo, Loom y Wistia.

## 1. Instalar (una sola vez)

1. **Python 3.10+**: https://www.python.org/downloads/ (en Windows marca "Add Python to PATH").
2. **ffmpeg** (para unir audio y video):
   - Windows: `winget install Gyan.FFmpeg`
   - Mac: `brew install ffmpeg`
3. Abre una terminal en esta carpeta y ejecuta:
   ```
   pip install playwright yt-dlp
   python -m playwright install chromium
   ```

## 2. Usar

Primero, ver qué va a descargar (no baja nada):
```
python skool_dl.py https://www.skool.com/imperio/classroom --listar
```

Descargar todo:
```
python skool_dl.py https://www.skool.com/imperio/classroom
```

La primera vez se abre una ventana del navegador. **Inicia sesión en Skool ahí**, vuelve a la terminal y presiona Enter.
La sesión queda guardada en la carpeta `skool_perfil`, así que las siguientes veces ya no te la pide.

### Opciones
| Opción | Qué hace |
|---|---|
| `--curso "texto"` | Solo los cursos cuyo título contenga ese texto |
| `--salida D:\Cursos` | Carpeta donde se guardan los videos (por defecto `Skool`) |
| `--oculto` | Corre sin mostrar la ventana (úsalo después del primer login) |
| `--listar` | Solo lista las lecciones |

Los videos quedan en: `Skool/imperio/01 - Curso/01 - Sección/01 - Lección.mp4`

Si alguna lección falla, queda anotada en `Skool/imperio/fallos.txt`. Vuelve a correr el comando y reintenta solo las que faltan.

## Notas
- **No compartas la carpeta `skool_perfil`**: contiene tu sesión de Skool.
- Es solo para que lo veas sin conexión. No redistribuyas el contenido del curso.
- Si Skool cambia su web y algo deja de funcionar, actualiza yt-dlp con `pip install -U yt-dlp`.

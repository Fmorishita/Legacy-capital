# Doctor, invierte v2 (preview) — guion aprobado por Fran el 29 nov 2026. Genera index.html.
# Abre con la pareja de doctores; sin leyendas de «imagen ilustrativa» ni de montos redondeados (regla permanente);
# cada tarjeta de montos entra cuando la voz la dice; sonido en cada toma; cierre con el audio original del asesor (v13).
import json, math, random
P = '/home/user/Legacy-capital/estudio-video/videos/punta-pacifico-doctor-inversion-v2-es/'
words = [[w['text'], w['start'], w['end']] for w in json.load(open(P + 'transcript.json'))]
PAR = json.load(open(P + 'parrafos.json'))
for k in range(len(words)):
    nxt = words[k + 1][1] if k + 1 < len(words) else words[k][2]
    words[k][2] = round(max(min(words[k][2], nxt), words[k][1] + 0.03), 3)
VOZ_FIN = PAR[-1][1]
norm = lambda x: x.lower().strip('¿?¡!,.:;…"«»$%*')


def at(txt, par, nth=1):
    a, b = PAR[par]; c = 0
    for t, s, e in words:
        if a - 0.1 <= s < b + 0.05 and norm(t) == norm(txt):
            c += 1
            if c == nth:
                return s
    raise KeyError((txt, par))


def end_of(txt, par, nth=1):
    s0 = at(txt, par, nth)
    return next(e for t, s, e in words if s == s0)


CLIPS = json.load(open(P + 'clips.json'))
VID = set(CLIPS)
ps = lambda k: round(PAR[k][0] - 0.1, 3)
cw = lambda txt, par, nth=1: round(at(txt, par, nth) - 0.06, 3)
# id, inicio, imagen, origen del zoom, s0, s1, titular
EQ0 = cw('cocina', 4); PROMO0 = cw('ahorras', 4)
CTA = round(VOZ_FIN + 0.35, 2); ASR = 5.12
DUR = round(CTA + 5.9, 2)
SH = [
    ('pareja', 0, 'doctores', '50% 30%', 1.0, 1.12, None),
    ('aereo', ps(1), None, None, 0, 0, None),
    ('fachv', cw('$3', 1), None, None, 0, 0, None),
    ('roofp', ps(2), 'k05', '50% 60%', 1.0, 1.08, ('EL SAUZAL,', 'ENSENADA')),
    ('roofc', cw('casas', 2), None, None, 0, 0, ('CASAS DE 1 NIVEL', 'CON ROOFTOP')),
    ('rec', cw('dos', 2), None, None, 0, 0, ('2 O 3', 'RECÁMARAS')),
    ('sala', round(cw('dos', 2) + 0.85, 3), None, None, 0, 0, None),
    ('cocina', round(cw('dos', 2) + 1.7, 3), 'r-cocina', '50% 50%', 1.0, 1.06, None),
    ('renta', ps(3), None, None, 0, 0, ('GENERA FLUJO', 'CON RENTAS')),
    ('alberca', cw('disfrutarla', 3), None, None, 0, 0, ('DISFRÚTALA', 'EN TUS DÍAS LIBRES')),
    ('asador', cw('libres', 3), None, None, 0, 0, None),
    ('plus', cw('patrimonio', 3), None, None, 0, 0, None),
    ('cena', ps(4), None, None, 0, 0, ('RESERVA ESTE MES', 'EQUIPAMIENTO INCLUIDO')),
    ('eq0', EQ0, 'eq-cocina', '50% 50%', 1.08, 1.0, None),
    ('eq1', cw('minisplits', 4), 'eq-minisplit', '50% 50%', 1.08, 1.0, None),
    ('eq2', cw('clósets', 4), 'eq-closet', '50% 50%', 1.08, 1.0, None),
    ('eq3', cw('roof', 4), 'eq-roof', '50% 50%', 1.08, 1.0, None),
    ('prm', PROMO0, 'roofeq', '50% 50%', 1.0, 1.06, None),
    ('brindis', CTA, None, None, 0, 0, None),
    ('END', DUR),
]
EQW = {'eq0': 'COCINA', 'eq1': 'MINISPLITS', 'eq2': 'CLÓSETS', 'eq3': 'ROOF CON PÉRGOLA'}
SC = []
for i, sh in enumerate(SH):
    if len(sh) == 2:
        continue
    sid, a, img, org, s0, s1, hl = sh
    SC.append((sid, round(a, 3), round(SH[i + 1][1], 3), img, org, s0, s1, hl))
SA = {x[0]: x[1] for x in SC}; SB = {x[0]: x[2] for x in SC}
NOCAP = {'pareja', 'prm', 'plus', 'brindis'}
CAPTOP = {'aereo': 640, 'fachv': 640}
CAP_TOP = 1120
HL2 = {'roofc': round(at('rooftop,', 2) - 0.05, 3), 'renta': round(at('rentas,', 3) - 0.05, 3), 'alberca': round(at('días', 3) - 0.05, 3), 'cena': round(at('equipamiento', 4) - 0.05, 3)}
H = []; A = H.append
A('''<!doctype html>
<html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>Doctor, invierte v2 — Legacy Capital</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>
@font-face{font-family:"PPCondensed";src:url("assets/fonts/OpenSans_Condensed_Bold.ttf") format("truetype");}
@font-face{font-family:"PPText";src:url("assets/fonts/OpenSans_Semibold.ttf") format("truetype");}
@font-face{font-family:"PPBold";src:url("assets/fonts/OpenSans_ExtraBold.ttf") format("truetype");}
@font-face{font-family:"Cinzel";font-weight:700;src:url("assets/fonts/cinzel-latin-700-normal.woff2") format("woff2");}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#071D29}
#root{position:relative;width:100%;height:100%;overflow:hidden;font-family:"PPText",sans-serif;color:#fff}
.clip{position:absolute;inset:0}
.vbg{width:1080px;height:1920px;object-fit:cover}
.bg{overflow:hidden}.bg .pz,.bg .kb{position:absolute;inset:0}.bg img{width:100%;height:100%;object-fit:cover;display:block}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,29,41,.62) 0%,rgba(7,29,41,.3) 22%,rgba(7,29,41,0) 36%,rgba(7,29,41,0) 50%,rgba(7,29,41,.42) 68%,rgba(7,29,41,.5) 100%)}
.hl{position:absolute;left:90px;top:380px;font-family:"PPCondensed",sans-serif;font-size:90px;line-height:1.1;letter-spacing:.01em;text-shadow:0 3px 12px rgba(0,0,0,.6);white-space:nowrap}
.hl .l2{color:#FFD086}.hl .rule{width:150px;height:8px;background:#FFD086;margin-top:14px;border-radius:4px}
.cap{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;padding:4px 22px 10px;border-radius:22px;background:rgba(7,29,41,.62);text-align:center;font-family:"PPBold",sans-serif;font-size:66px;line-height:1.15;text-shadow:0 3px 8px rgba(0,0,0,.65)}
.cap .w{color:#fff;display:inline-block;margin:0 10px}
#captions{z-index:7}#top{z-index:8;pointer-events:none}
#brand{position:absolute;left:90px;top:282px;display:flex;align-items:center;gap:10px}#brand img{width:44px;filter:drop-shadow(0 2px 6px rgba(0,0,0,.7))}
#brand span{font-family:"Cinzel",serif;font-weight:700;font-size:24px;letter-spacing:.16em;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.9)}
#flash{position:absolute;inset:0;background:#FFF6E2;opacity:0;z-index:9;pointer-events:none}
/* apertura: título sobre los torsos (las caras quedan libres) y precio con «desde» */
#inv{position:absolute;left:90px;right:90px;top:930px}
#inv .eb{font-family:"PPBold";font-size:30px;letter-spacing:.24em;color:#FFD086;text-shadow:0 3px 10px rgba(0,0,0,.8)}
#inv .tt{font-family:"PPCondensed";font-size:80px;line-height:1.04;margin-top:8px;text-shadow:0 4px 14px rgba(0,0,0,.8);white-space:nowrap}#inv .tt span{color:#FFD086}
#ipr{display:inline-block;margin-top:14px;padding:4px 26px 8px;border-radius:18px;background:#FFD086;color:#071D29;font-family:"PPCondensed";font-size:60px;line-height:1.1;white-space:nowrap}#ipr small{font-size:34px;margin:0 10px;letter-spacing:.06em}
/* montos: cada renglón entra con su palabra */
#amt{position:absolute;left:90px;right:90px;top:800px;border-radius:26px;background:rgba(7,29,41,.86);border:3px solid #FFD086;padding:14px 26px;box-shadow:0 12px 30px rgba(0,0,0,.45)}
#amt .r{font-family:"PPBold";font-size:42px;line-height:1.32;white-space:nowrap}#amt .r b{font-family:"PPCondensed";font-weight:400;font-size:58px;color:#FFD086;margin-right:12px}
/* ubicación */
.uni{position:absolute;top:640px;height:66px;border-radius:999px;background:#FFD086;color:#071D29;font-family:"PPBold";font-size:32px;display:flex;align-items:center;padding:0 24px;white-space:nowrap;box-shadow:0 10px 24px rgba(0,0,0,.45)}
#unit{position:absolute;left:90px;top:590px;font-family:"PPBold";font-size:30px;letter-spacing:.06em;text-shadow:0 3px 10px rgba(0,0,0,.85)}
/* equipamiento */
#eqw2{position:absolute;left:90px;top:620px;height:74px;border-radius:999px;background:#FFD086;color:#071D29;font-family:"PPBold";font-size:40px;display:flex;align-items:center;padding:0 30px;white-space:nowrap}
#eqhl{position:absolute;left:90px;top:380px;font-family:"PPCondensed";font-size:96px;line-height:1.05;text-shadow:0 4px 14px rgba(0,0,0,.7)}#eqhl span{color:#FFD086}
#promo{position:absolute;left:90px;right:90px;top:560px;height:470px;border-radius:40px;background:radial-gradient(ellipse 80% 70% at 50% 45%,rgba(23,63,102,.96) 0%,rgba(7,29,41,.96) 80%);border:4px solid #FFD086;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55)}
#rays{position:absolute;left:-550px;top:-760px;width:2000px;height:2000px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,208,134,.15) 0deg 7deg,rgba(255,208,134,0) 7deg 20deg)}
#promo .a{position:absolute;left:0;right:0;top:22px;text-align:center;font-family:"PPCondensed";font-size:58px;letter-spacing:.08em;color:#FFD086}
#pn{position:absolute;left:0;right:0;top:122px;text-align:center;font-family:"PPCondensed";font-size:150px;line-height:1;text-shadow:0 0 30px rgba(255,208,134,.85),0 0 80px rgba(255,208,134,.4);white-space:nowrap}
#promo .c{position:absolute;left:0;right:0;top:290px;text-align:center;font-family:"PPBold";font-size:40px}
#promo .d{position:absolute;left:0;right:0;top:356px;text-align:center}#promo .d span{display:inline-block;background:#FFD086;color:#071D29;border-radius:999px;padding:6px 30px;font-family:"PPBold";font-size:32px}
#mxnx{position:absolute;left:90px;right:90px;top:1060px;text-align:center;font-family:"PPText";font-size:26px;text-shadow:0 2px 6px rgba(0,0,0,.9)}
.pt{position:absolute;left:432px;top:180px;width:16px;height:16px;border-radius:50%;background:#FFD086;opacity:0}
/* plusvalía */
#esc{position:absolute;left:90px;right:90px;top:1190px;text-align:center;font-family:"PPBold";font-size:28px;color:#0E2A4A}
/* CTA */
#ctab{position:absolute;left:90px;right:90px;top:930px;height:300px;border-radius:30px;background:rgba(7,29,41,.78)}
#cta-t{position:absolute;left:0;right:0;top:952px;text-align:center;font-family:"PPCondensed";font-size:80px;line-height:1.05}#cta-t span{color:#FFD086}
#cta{position:absolute;left:130px;right:130px;top:1052px;height:104px;border-radius:999px;background:#1E9E4F;color:#fff;font-family:"PPBold";font-size:46px;display:flex;align-items:center;justify-content:center;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45)}
#arw{position:absolute;left:0;right:0;top:1164px;text-align:center;font-family:"PPBold";font-size:70px;line-height:1;color:#FFD086;text-shadow:0 3px 10px rgba(0,0,0,.8)}
#endc{position:absolute;inset:0;background:rgba(7,29,41,.72);opacity:0}
#crest{position:absolute;left:0;right:0;top:420px;display:flex;flex-direction:column;align-items:center;gap:14px;opacity:0}#crest img{width:210px;filter:drop-shadow(0 6px 20px rgba(0,0,0,.6))}
#crest span{font-family:"Cinzel",serif;font-weight:700;font-size:50px;letter-spacing:.16em}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1080" data-height="1920">
'''.replace('%DUR%', str(DUR)))
for sid, a, b, img, org, s0, s1, hl in SC:
    if sid in VID:
        A(f'<video id="{sid}-v" class="clip vbg" src="assets/vid/{sid}.mp4" data-start="{a}" data-duration="{round(b - a, 3)}" data-track-index="1" muted playsinline></video>')
    pic = '' if sid in VID else f'<img src="assets/img/{img}.jpg" alt="" />'
    A(f'<div id="{sid}" class="clip bg" data-start="{a}" data-duration="{round(b - a, 3)}" data-track-index="0"><div class="pz"><div class="kb" data-layout-allow-overflow>{pic}</div></div>' + ('' if sid == 'plus' else '<div class="shade"></div>'))
    if hl:
        A(f'<div class="hl" id="{sid}-hl"><div class="l1">{hl[0]}</div><div class="l2">{hl[1]}</div><div class="rule"></div></div>')
    if sid == 'prm':
        A('<div id="promo"><div id="rays" data-layout-allow-overflow></div><div class="a" id="pa">AHORRA HASTA</div><div id="pn"><span id="pnv">$0</span></div>'
          + ''.join(f'<div class="pt" id="pt{i}"></div>' for i in range(24))
          + '<div class="c" id="pcx">EN EQUIPAMIENTO INCLUIDO</div><div class="d" id="pd"><span>Si reservas este mes</span></div></div>')
    if sid == 'plus':
        A('<div id="esc">Escenario ilustrativo, no garantizado</div>')
    if sid == 'pareja':
        A('<div id="inv"><div class="eb">DOCTOR O MÉDICO</div><div class="tt">INVIERTE EN UNA CASA<br><span>CON VISTA AL MAR</span></div><div id="ipr"><small>DESDE</small>$3.9<small>A</small>$4.8 MDP</div></div>')
    if sid == 'roofp':
        A('<div id="unit">A UN LADO DE</div>' + ''.join(f'<div class="uni" id="u{i}" style="left:{x}px">{t}</div>' for i, (t, x) in enumerate((('CICESE', 90), ('UABC', 290), ('CETYS UNIVERSIDAD', 460)))))
    if sid in EQW:
        A(f'<div id="{sid}-w" class="eqtag" style="position:absolute;left:90px;top:620px;height:74px;border-radius:999px;background:#FFD086;color:#071D29;font-family:PPBold;font-size:40px;display:flex;align-items:center;padding:0 30px;white-space:nowrap">✓ {EQW[sid]}</div>')
    if sid == 'brindis':
        A('<div id="ctab"></div><div id="cta-t">MÁS <span>INFORMACIÓN</span></div><div id="cta">WhatsApp +52 646 256 3006</div><div id="arw">↓</div>'
          '<div id="endc"></div><div id="crest"><img src="assets/crest.png" alt="" /><span>LEGACY CAPITAL</span></div>')
    A('</div>')
# montos: aparecen cuando la voz los dice (párrafo 1)
A(f'''<div id="amtw" class="clip" data-start="{ps(1)}" data-duration="{round(ps(2) - ps(1), 3)}" data-track-index="3"><div id="amt">
<div class="r" id="ia1"><b>$400,000</b>de enganche</div><div class="r" id="ia2"><b>$20 mil</b>mensualidades</div><div class="r" id="ia3"><b>$3 MDP</b>contra entrega · dic 2028</div></div></div>''')
A(f'<div id="top" class="clip" data-start="0" data-duration="{DUR}" data-track-index="4"><div id="brand"><img src="assets/crest.png" alt="" /><span>LEGACY CAPITAL</span></div></div>')
A(f'<div id="captions" class="clip" data-start="0" data-duration="{DUR}" data-track-index="5"></div>')
A(f'<div id="fx" class="clip" data-start="0" data-duration="{DUR}" data-track-index="7"><div id="flash"></div></div>')
A(f'<audio id="voz" src="assets/voz.wav" data-start="0" data-duration="{round(VOZ_FIN + 0.3, 2)}" data-track-index="8" data-volume="1"></audio>')
A(f'<audio id="asesor" src="assets/asesor-cierre.wav" data-start="{CTA}" data-duration="{ASR}" data-track-index="8" data-volume="0.86"></audio>')
MV = 0.064  # pista del Doctor v15 (−12.1 LUFS) al mismo nivel relativo que California v13; un poco más arriba al inicio
A(f'''<audio id="musica" src="assets/musica.mp3" data-start="0" data-duration="{DUR}" data-track-index="9" data-volume="1" data-automation='{{"version":1,"lanes":[{{"target":"volume","points":[{{"t":0,"v":{round(MV * 1.35, 3)}}},{{"t":2.5,"v":{round(MV * 1.35, 3)}}},{{"t":4,"v":{MV}}},{{"t":{round(VOZ_FIN, 2)},"v":{MV}}},{{"t":{round(DUR - 0.6, 2)},"v":{round(MV * 1.5, 3)}}},{{"t":{DUR},"v":0}}]}}]}}'></audio>''')
SFX = {'sw': ('fast-small-sweep-166', 0.8), 'st': ('short-transition-sweep-175', 0.65), 'who': ('cinematic-whoosh-fast-1492', 1.38),
       'wu': ('syn-whoosh-up', 0.6), 'wd': ('syn-whoosh-down', 0.62), 'ss': ('syn-swish', 0.31), 'wl': ('syn-whoosh-low', 0.83), 'pop': ('syn-pop', 0.2), 'ph': ('syn-pop-hi', 0.18),
       'tk': ('syn-tick', 0.1), 'coin': ('syn-coin', 0.73), 'cha': ('syn-chaching', 1.14), 'shim': ('syn-shimmer', 0.94), 'rise': ('syn-riser', 1.04), 'boom': ('syn-boom', 0.94), 'thud': ('syn-thud', 0.33),
       'olas': ('olas-pajaros-1185', 6.0), 'mar': ('mar-lejano-1191', 6.0), 'pasos': ('pasos-pavimento-542', 3.0), 'copas': ('copas-clink-154', 2.0), 'copa': ('copa-vino-clink-2936', 2.0),
       'agua': ('burbuja-agua-1317', 2.0), 'llaves': ('llaves-1558', 2.0), 'asador': ('asador-chisporroteo-123', 4.0), 'aire': ('aire-frio-1172', 2.0), 'plato': ('plato-mesa-1799', 2.0),
       'moneda': ('moneda-oro-1999', 1.5)}
FLASH = [SA['aereo'], SA['roofp'], SA['renta'], SA['plus'], SA['cena'], SA['brindis']]
cuts = sorted(set(a for sid_, a, *_ in SC if a > 0))
rot = ['ss', 'wd', 'sw', 'wu', 'st', 'wl']
ev = [('who' if c in FLASH else rot[i % len(rot)], max(0, c - 0.12), 0.2 if c in FLASH else 0.15) for i, c in enumerate(cuts)]
# ambiente de cada toma (ninguna queda solo con imagen)
AMB = {'pareja': ('olas', 0.16), 'aereo': ('mar', 0.16), 'fachv': ('pasos', 0.2), 'roofp': ('olas', 0.14), 'roofc': ('copas', 0.22), 'rec': ('pasos', 0.14),
       'sala': ('copa', 0.14), 'cocina': ('plato', 0.2), 'renta': ('llaves', 0.25), 'alberca': ('agua', 0.25), 'asador': ('asador', 0.22), 'plus': ('moneda', 0.2),
       'cena': ('copa', 0.22), 'eq0': ('plato', 0.2), 'eq1': ('aire', 0.25), 'eq2': ('tk', 0.25), 'eq3': ('olas', 0.14), 'prm': ('shim', 0.2), 'brindis': ('copas', 0.22)}
for sid_, a, b, *_ in SC:
    k, v = AMB[sid_]
    ev.append((k, a + 0.05, v, min(SFX[k][1], b - a)))
ev = [e if len(e) == 4 else e + (SFX[e[0]][1],) for e in ev]
T39, T48 = at('$3.9', 0), at('$4.8', 0)
T400, T20, T3 = at('$400,000', 1), at('mensualidades', 1), at('$3', 1)
T450E = end_of('$450,000', 4)
TBOT = round(CTA + 0.77, 2)
ev += [('boom', 0.02, 0.3, 0.94), ('coin', T39, 0.3, 0.73), ('pop', T400, 0.35, 0.2), ('pop', T20, 0.35, 0.2), ('cha', T3 + 0.05, 0.28, 1.14),
       ('ph', at('cicese,', 2), 0.3, 0.18), ('ph', at('uabc', 2), 0.3, 0.18), ('ph', at('cetys', 2), 0.3, 0.18)]
ev += [('pop', SA[f'eq{i}'] + 0.05, 0.3, 0.2) for i in range(4)]
ev += [('rise', T450E - 1.0, 0.35, 1.04), ('boom', T450E, 0.5, 0.94), ('cha', T450E + 0.02, 0.35, 1.14), ('pop', TBOT, 0.35, 0.2)]
for i, (k, t, v, d) in enumerate(ev):
    f = SFX[k][0]; d = round(d, 2)
    A(f'<audio id="sfx{i}" src="assets/sfx/{f}.mp3" data-start="{round(t, 3)}" data-duration="{d}" data-track-index="{10 + i % 14}" data-volume="{v}"></audio>')
A('</div>\n<script>\nwindow.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});')
# subtítulos por palabra (máx. 5 palabras / 24 caracteres)
groups = []
for sid, a, b, *_ in SC:
    if sid in NOCAP:
        continue
    cur = []
    for w in words:
        if not (a - 0.06 <= w[1] < b - 0.06):
            continue
        glue = norm(w[0]) == 'mil' and cur and cur[-1][0].startswith('$')  # «$20 mil» nunca se parte
        if cur and not glue and (len(cur) >= 5 or len(' '.join(x[0] for x in cur)) + len(w[0]) > 24 or (w[0].startswith('$') and len(cur) >= 3) or (cur[-1][0][-1] in '.:;?' and len(cur) >= 2) or (cur[-1][0][-1] == ',' and len(cur) >= 3)):
            groups.append((cur, b, sid)); cur = []
        cur.append(w)
    if cur:
        groups.append((cur, b, sid))
groups = [g for g in groups if not (len(g[0]) == 1 and len(g[0][0][0]) <= 4)]
G = [{'top': CAPTOP.get(sid, CAP_TOP), 's': SA[sid], 'end': min(b, g[-1][2] + 0.4), 'w': g} for g, b, sid in groups]
A('const CAPS=' + json.dumps(G, ensure_ascii=False) + ';')
A('''const host=document.getElementById("captions");
CAPS.forEach((g,gi)=>{const line=document.createElement("div");line.className="cap";line.id="cap-"+gi;line.style.top=g.top+"px";line.style.opacity="0";
g.w.forEach(([t],wi)=>{const s=document.createElement("span");s.className="w";s.id="cap-"+gi+"-"+wi;s.textContent=t;line.appendChild(s);});
host.appendChild(line);const st=Math.max(g.s,g.w[0][1]-0.05);tl.set(line,{opacity:1},st);tl.fromTo(line,{scale:0.85},{scale:1,duration:0.12,ease:"back.out(3)"},st);
g.w.forEach(([,t,e],wi)=>{const id="#cap-"+gi+"-"+wi;tl.to(id,{color:"#FFD086",scale:1.05,duration:0.07,ease:"power2.out"},Math.max(0,t-0.04));const nx=g.w[wi+1];if(nx)tl.to(id,{color:"#ffffff",scale:1,duration:0.07,ease:"none"},nx[1]-0.04);});
const next=CAPS[gi+1];const end=next?Math.min(g.end,next.w[0][1]-0.05):g.end;tl.set(line,{opacity:0},end);});
const pop=(s,t,o)=>tl.fromTo(s,{opacity:0,scale:0.4},Object.assign({opacity:1,scale:1,duration:0.24,ease:"back.out(2.6)"},o||{}),t);
const bump=(s,t)=>tl.fromTo(s,{scale:1},{scale:1.08,duration:0.14,yoyo:true,repeat:1,ease:"sine.inOut",immediateRender:false},t);
const fl=(t,o)=>tl.fromTo("#flash",{opacity:o||0.55},{opacity:0,duration:0.25,ease:"power2.out",immediateRender:false},t);
const shake=(s,t)=>tl.fromTo(s,{x:0,y:0},{keyframes:[{x:-14,y:9},{x:12,y:-10},{x:-8,y:6},{x:6,y:-3},{x:0,y:0}],duration:0.32,ease:"none",immediateRender:false},t);
tl.set("#flash",{opacity:0},0);''')
for sid, a, b, img, org, s0, s1, hl in SC:
    d = round(b - a, 3)
    if sid not in VID:
        A(f'tl.fromTo("#{sid} .kb",{{scale:{s0},transformOrigin:"{org}"}},{{scale:{s1},duration:{d},ease:"none"}},{a});')
    if hl:
        A(f'tl.fromTo("#{sid}-hl .l1",{{opacity:0.001,y:30}},{{opacity:1,y:0,duration:0.18,ease:"power3.out"}},{a});tl.fromTo("#{sid}-hl .l2",{{opacity:0.001,x:-50}},{{opacity:1,x:0,duration:0.2,ease:"power3.out"}},{HL2.get(sid, round(a + 0.08, 3))});tl.fromTo("#{sid}-hl .rule",{{scaleX:0,transformOrigin:"0 50%"}},{{scaleX:1,duration:0.22}},{round(HL2.get(sid, a + 0.08) + 0.07, 3)});')
for t in FLASH:
    A(f'fl({t});')
random.seed(7); pts = []
for i in range(24):
    ang = i / 24 * 2 * math.pi + random.uniform(-.1, .1); r = random.uniform(300, 520)
    pts.append((round(math.cos(ang) * r), round(math.sin(ang) * r * 0.7), round(random.uniform(0.6, 1.6), 2)))
A('const PTS=' + json.dumps(pts) + ';')
TC = round(CTA + 0.2, 2)
A(f'''// apertura y montos: cada uno entra con su palabra
tl.fromTo("#inv",{{y:24}},{{y:0,duration:0.4,ease:"power3.out"}},0);tl.set("#ipr",{{opacity:0}},0);pop("#ipr",{round(T39 - 0.05, 2)},{{transformOrigin:"0 50%"}});bump("#ipr",{round(T48 - 0.04, 2)});
tl.fromTo("#amt",{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.25,ease:"power3.out"}},{round(T400 - 0.08, 2)});
["#ia2","#ia3"].forEach(x=>tl.set(x,{{opacity:0}},0));pop("#ia1",{round(T400 - 0.05, 2)},{{transformOrigin:"0 50%"}});pop("#ia2",{round(T20 - 0.05, 2)},{{transformOrigin:"0 50%"}});pop("#ia3",{round(T3 - 0.05, 2)},{{transformOrigin:"0 50%"}});
tl.fromTo("#unit",{{opacity:0}},{{opacity:1,duration:0.2}},{round(at('cicese,', 2) - 0.25, 2)});
pop("#u0",{round(at('cicese,', 2) - 0.05, 2)});pop("#u1",{round(at('uabc', 2) - 0.05, 2)});pop("#u2",{round(at('cetys', 2) - 0.05, 2)});
{"".join(f'pop("#eq{i}-w",{round(SA[f"eq{i}"] + 0.05, 2)},{{{{transformOrigin:"0 50%"}}}});' for i in range(4))}
// equipamiento: cortes rápidos con el titular fijo
// tarjeta $450,000: el contador aterriza al terminar «cuatrocientos cincuenta mil»
const P0={PROMO0},P1={round(T450E - 0.05, 2)};
tl.fromTo("#promo",{{opacity:0.001,scale:0.8}},{{opacity:1,scale:1,duration:0.25,ease:"back.out(2)"}},P0);
tl.fromTo("#rays",{{rotation:0}},{{rotation:60,duration:{round(SB['prm'] - PROMO0, 2)},ease:"none"}},P0);
const pv={{v:0}};tl.fromTo(pv,{{v:0}},{{v:450000,duration:Math.max(0.3,P1-P0-0.1),ease:"power2.in",onUpdate:()=>{{document.getElementById("pnv").textContent="$"+Math.round(pv.v).toLocaleString("en-US");}}}},P0+0.05);
tl.set("#pnv",{{textContent:"$450,000"}},P1);tl.fromTo("#pn",{{scale:1.4}},{{scale:1,duration:0.4,ease:"elastic.out(1,0.45)",immediateRender:false}},P1);
fl(P1,0.6);shake("#promo",P1);
PTS.forEach(([x,y,s],i)=>tl.fromTo("#pt"+i,{{x:0,y:0,scale:s,opacity:1}},{{x:x,y:y,scale:0,opacity:0,duration:0.9,ease:"power3.out",immediateRender:false}},P1));
tl.set(".pt",{{opacity:0}},0);
// cierre: botón con «toca», late con «botón»; escudo al final
tl.fromTo("#ctab",{{opacity:0}},{{opacity:1,duration:0.2}},{TC});tl.fromTo("#cta-t",{{opacity:0,scale:1.15}},{{opacity:1,scale:1,duration:0.25,ease:"power3.out"}},{TC});
pop("#cta",{round(TC + 0.08, 2)});pop("#arw",{round(TC + 0.25, 2)});bump("#cta",{round(TBOT - 0.04, 2)});
tl.fromTo("#arw",{{y:-6}},{{y:14,duration:0.36,yoyo:true,repeat:9,ease:"power1.inOut",immediateRender:false}},{round(TBOT + 0.3, 2)});
tl.to("#endc",{{opacity:1,duration:0.3}},{round(CTA + ASR - 0.1, 2)});tl.fromTo("#crest",{{opacity:0,scale:0.7}},{{opacity:1,scale:1,duration:0.45,ease:"back.out(2)"}},{round(CTA + ASR - 0.05, 2)});''')
A(f'tl.to({{}},{{duration:{DUR}}},0);window.__timelines["main"]=tl;\n</script></body></html>')
open(P + 'index.html', 'w').write('\n'.join(H))
print('DUR', DUR, '| tomas', len(SC), '| subtítulos', len(G))
print('\n'.join(f'{s[0]:7s} {s[1]:6.2f}-{s[2]:6.2f}' for s in SC))
print(' | '.join(' '.join(w[0] for w in g['w']) for g in G))

# Doctor, invierte (preview v1) — variante del Doctor con ángulo de inversión (plan de Meta, 29 nov 2026). Genera index.html.
# Montos en los primeros 3 s: desde $3.9 MDP (decisión de Fran), $400 mil de inicial y 20 mensualidades de $20 mil (redondeos hacia arriba;
# nota legal con las cifras exactas). Solo material existente del Doctor v15 / Empresario v11, sin créditos. Voz Qwen3-TTS local.
import json, math, random
P = '/home/user/Legacy-capital/estudio-video/videos/punta-pacifico-doctor-inversion-v1-es/'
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
DUR = round(VOZ_FIN + 1.6, 2)
tDOS = cw('dos', 2)
EQ0, PROMO0 = ps(3), cw('ahorras', 3)
eqn = ['eq-roof', 'eq-bano', 'eq-closet', 'eq-minisplit', 'eq-cocina']
eqd = (PROMO0 - EQ0) / len(eqn)
# id, inicio, imagen, origen del zoom, s0, s1, titular
SH = [
    ('doc', 0, None, None, 0, 0, None),
    ('fach', cw('casa', 0), 'd-fachada', '50% 60%', 1.0, 1.06, None),
    ('aereo', ps(1), None, None, 0, 0, None),
    ('fachv', cw('el', 1), None, None, 0, 0, None),
    ('roofp', ps(2), 'k05', '50% 60%', 1.0, 1.08, ('EL SAUZAL,', 'ENSENADA')),
    ('roofc', cw('casa', 2), None, None, 0, 0, ('CASA DE 1 NIVEL', 'ROOF GARDEN PRIVADO')),
    ('rec', tDOS, None, None, 0, 0, ('2 O 3', 'RECÁMARAS')),
    ('sala', round(tDOS + (ps(3) - tDOS) / 3, 3), None, None, 0, 0, None),
    ('cocina', round(tDOS + 2 * (ps(3) - tDOS) / 3, 3), 'r-cocina', '50% 50%', 1.0, 1.06, None),
] + [(f'eq{i}', round(EQ0 + i * eqd, 3), n, '50% 50%', 1.08, 1.0, None) for i, n in enumerate(eqn)] + [
    ('prm', PROMO0, 'roofeq', '50% 50%', 1.0, 1.06, None),
    ('renta', ps(4), None, None, 0, 0, ('IDEAL PARA RENTAS', 'Y PLUSVALÍA')),
    ('plus', cw('crecer', 4), None, None, 0, 0, None),
    ('brindis', ps(5), None, None, 0, 0, None),
    ('END', DUR),
]
SC = []
for i, sh in enumerate(SH):
    if len(sh) == 2:
        continue
    sid, a, img, org, s0, s1, hl = sh
    SC.append((sid, round(a, 3), round(SH[i + 1][1], 3), img, org, s0, s1, hl))
SA = {x[0]: x[1] for x in SC}; SB = {x[0]: x[2] for x in SC}
NOCAP = {'doc', 'fach', 'prm', 'plus', 'brindis'}
CAPTOP = {'aereo': 680, 'fachv': 680}  # P0 sin subtítulos (el bloque ya dice lo mismo); P1 entre el título y los montos
CAP_TOP = 1120
HL2 = {'roofc': round(at('roof', 2) - 0.05, 3), 'renta': round(at('crecer', 4) - 0.3, 3)}
ILU_OFF = [(SA['plus'], SB['plus'])]  # la gráfica no es render: sin «Imagen ilustrativa»
H = []; A = H.append
A('''<!doctype html>
<html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>Doctor, invierte v1 — Legacy Capital</title>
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
#ilu{position:absolute;right:90px;top:290px;padding:4px 14px;border-radius:999px;background:rgba(7,29,41,.6);font-family:"PPText";font-size:22px;color:rgba(255,255,255,.92)}
#flash{position:absolute;inset:0;background:#FFF6E2;opacity:0;z-index:9;pointer-events:none}
/* bloque de inversión: visible desde el cuadro 0 */
#inv{position:absolute;left:90px;right:90px;top:300px}
#inv2{position:absolute;left:90px;right:90px;top:872px}
#inv .eb{font-family:"PPBold";font-size:30px;letter-spacing:.24em;color:#FFD086;text-shadow:0 3px 10px rgba(0,0,0,.7)}
#inv .tt{font-family:"PPCondensed";font-size:80px;line-height:1.04;margin-top:8px;text-shadow:0 4px 14px rgba(0,0,0,.7);white-space:nowrap}#inv .tt span{color:#FFD086}
#inv2 .pr{display:inline-block;padding:4px 26px 8px;border-radius:18px;background:#FFD086;color:#071D29;font-family:"PPCondensed";font-size:64px;line-height:1.1;white-space:nowrap}
#inv2 .pr small{font-size:36px;margin-right:12px;letter-spacing:.06em}
#amt{margin-top:14px;border-radius:26px;background:rgba(7,29,41,.84);border:3px solid #FFD086;padding:14px 26px;box-shadow:0 12px 30px rgba(0,0,0,.45)}
#amt .r{font-family:"PPBold";font-size:44px;line-height:1.3;white-space:nowrap}#amt .r b{font-family:"PPCondensed";font-weight:400;font-size:58px;color:#FFD086;margin-right:10px}
#chip{position:absolute;left:90px;top:810px;height:70px;border-radius:999px;background:#FFD086;color:#071D29;font-family:"PPBold";font-size:32px;display:flex;align-items:center;padding:0 28px;white-space:nowrap;box-shadow:0 10px 24px rgba(0,0,0,.45)}
#legal{position:absolute;left:90px;right:90px;top:1180px;font-family:"PPText";font-size:25px;line-height:1.3;color:rgba(255,255,255,.95);text-shadow:0 2px 6px rgba(0,0,0,.9)}
/* equipamiento */
#eqhl{position:absolute;left:90px;top:380px;font-family:"PPCondensed";font-size:96px;line-height:1.05;text-shadow:0 4px 14px rgba(0,0,0,.7)}#eqhl span{color:#FFD086}
#promo{position:absolute;left:90px;right:90px;top:560px;height:470px;border-radius:40px;background:radial-gradient(ellipse 80% 70% at 50% 45%,rgba(23,63,102,.96) 0%,rgba(7,29,41,.96) 80%);border:4px solid #FFD086;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55)}
#rays{position:absolute;left:-550px;top:-760px;width:2000px;height:2000px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,208,134,.15) 0deg 7deg,rgba(255,208,134,0) 7deg 20deg)}
#promo .a{position:absolute;left:0;right:0;top:22px;text-align:center;font-family:"PPCondensed";font-size:58px;letter-spacing:.08em;color:#FFD086}
#pn{position:absolute;left:0;right:0;top:122px;text-align:center;font-family:"PPCondensed";font-size:150px;line-height:1;text-shadow:0 0 30px rgba(255,208,134,.85),0 0 80px rgba(255,208,134,.4);white-space:nowrap}
#promo .c{position:absolute;left:0;right:0;top:290px;text-align:center;font-family:"PPBold";font-size:40px}
#promo .d{position:absolute;left:0;right:0;top:356px;text-align:center}#promo .d span{display:inline-block;background:#FFD086;color:#071D29;border-radius:999px;padding:6px 30px;font-family:"PPBold";font-size:32px}
#mxn{position:absolute;left:90px;right:90px;top:1060px;text-align:center;font-family:"PPText";font-size:26px;text-shadow:0 2px 6px rgba(0,0,0,.9)}
.pt{position:absolute;left:432px;top:180px;width:16px;height:16px;border-radius:50%;background:#FFD086;opacity:0}
/* plusvalía */
#esc{position:absolute;left:90px;right:90px;top:1190px;text-align:center;font-family:"PPBold";font-size:28px;color:#0E2A4A}
/* CTA */
#ctab{position:absolute;left:90px;right:90px;top:900px;height:330px;border-radius:30px;background:rgba(7,29,41,.78)}
#cta-t{position:absolute;left:0;right:0;top:922px;text-align:center;font-family:"PPCondensed";font-size:80px;line-height:1.05}#cta-t span{color:#FFD086}
#cta{position:absolute;left:130px;right:130px;top:1030px;height:104px;border-radius:999px;background:#1E9E4F;color:#fff;font-family:"PPBold";font-size:46px;display:flex;align-items:center;justify-content:center;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45)}
#arw{position:absolute;left:0;right:0;top:1144px;text-align:center;font-family:"PPBold";font-size:70px;line-height:1;color:#FFD086;text-shadow:0 3px 10px rgba(0,0,0,.8)}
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
          + '<div class="c" id="pcx">EN EQUIPAMIENTO INCLUIDO</div><div class="d" id="pd"><span>Al apartar tu casa este mes</span></div></div>'
          + '<div id="mxn">Precios en MXN · lista sujeta a cambio</div>')
    if sid == 'plus':
        A('<div id="esc">Escenario ilustrativo, no garantizado</div>')
    if sid == 'brindis':
        A('<div id="ctab"></div><div id="cta-t">ESCRÍBENOS POR <span>WHATSAPP</span></div><div id="cta">+52 646 256 3006</div><div id="arw">↓</div>'
          '<div id="endc"></div><div id="crest"><img src="assets/crest.png" alt="" /><span>LEGACY CAPITAL</span></div>')
    A('</div>')
# bloque de inversión (montos en los primeros 3 s) hasta el final del párrafo de pagos
A(f'''<div id="invw" class="clip" data-start="0" data-duration="{ps(2)}" data-track-index="3"><div id="inv"><div class="eb">DOCTOR O MÉDICO</div>
<div class="tt">INVIERTE EN UNA CASA<br><span>CON VISTA AL MAR</span></div></div>
<div id="inv2"><div class="pr" id="ipr"><small>DESDE</small>$3.9 MDP</div><div id="amt"><div class="r" id="ia1"><b>$400 mil</b>de inicial</div><div class="r" id="ia2"><b>20</b>mensualidades de <b style="margin-left:10px">$20 mil*</b></div></div></div>
<div id="chip">PREVENTA · EL RESTO AL RECIBIRLA EN 2028</div>
<div id="legal">*Montos redondeados: 10% inicial $398,278 y 20 mensualidades de $19,914, sobre precio desde $3,982,780 MXN. Lista sujeta a cambio.</div></div>''')
A(f'<div id="eqw" class="clip" data-start="{EQ0}" data-duration="{round(PROMO0 - EQ0, 3)}" data-track-index="3"><div id="eqhl">EQUIPAMIENTO<br><span>INCLUIDO</span></div></div>')
A(f'<div id="top" class="clip" data-start="0" data-duration="{DUR}" data-track-index="4"><div id="brand"><img src="assets/crest.png" alt="" /><span>LEGACY CAPITAL</span></div><div id="ilu">Imagen ilustrativa</div></div>')
A(f'<div id="captions" class="clip" data-start="0" data-duration="{DUR}" data-track-index="5"></div>')
A(f'<div id="fx" class="clip" data-start="0" data-duration="{DUR}" data-track-index="7"><div id="flash"></div></div>')
A(f'<audio id="voz" src="assets/voz.wav" data-start="0" data-duration="{round(VOZ_FIN + 0.3, 2)}" data-track-index="8" data-volume="1"></audio>')
MV = 0.064  # pista del Doctor v15 (−12.1 LUFS) al mismo nivel relativo que California v13; un poco más arriba al inicio
A(f'''<audio id="musica" src="assets/musica.mp3" data-start="0" data-duration="{DUR}" data-track-index="9" data-volume="1" data-automation='{{"version":1,"lanes":[{{"target":"volume","points":[{{"t":0,"v":{round(MV * 1.35, 3)}}},{{"t":2.5,"v":{round(MV * 1.35, 3)}}},{{"t":4,"v":{MV}}},{{"t":{round(VOZ_FIN, 2)},"v":{MV}}},{{"t":{round(DUR - 0.6, 2)},"v":{round(MV * 1.5, 3)}}},{{"t":{DUR},"v":0}}]}}]}}'></audio>''')
SFX = {'sw': ('fast-small-sweep-166', 0.8), 'st': ('short-transition-sweep-175', 0.65), 'who': ('cinematic-whoosh-fast-1492', 1.38),
       'wu': ('syn-whoosh-up', 0.6), 'wd': ('syn-whoosh-down', 0.62), 'ss': ('syn-swish', 0.31), 'wl': ('syn-whoosh-low', 0.83), 'pop': ('syn-pop', 0.2), 'ph': ('syn-pop-hi', 0.18),
       'tk': ('syn-tick', 0.1), 'coin': ('syn-coin', 0.73), 'cha': ('syn-chaching', 1.14), 'shim': ('syn-shimmer', 0.94), 'rise': ('syn-riser', 1.04), 'boom': ('syn-boom', 0.94), 'thud': ('syn-thud', 0.33)}
FLASH = [SA['aereo'], SA['roofp'], SA['eq0'], SA['plus'], SA['brindis']]
cuts = sorted(set(a for sid_, a, *_ in SC if a > 0))
rot = ['ss', 'wd', 'sw', 'wu', 'st', 'wl']
ev = [('who' if c in FLASH else rot[i % len(rot)], max(0, c - 0.12), 0.2 if c in FLASH else 0.16) for i, c in enumerate(cuts) if not c.__eq__(SA.get('eq1')) and c not in [SA[f'eq{i}'] for i in range(1, 5)]]
T39, T400, T20, T20b, TRES = at('$3.9', 0), at('$400', 1), at('20', 1), at('$20', 1), at('resto', 1)
T450, T450E = at('$450', 3), end_of('$450', 3)
TBOT = at('botón', 5)
ev += [('boom', 0.02, 0.35), ('coin', T39, 0.3), ('cha', T400 + 0.05, 0.25), ('pop', T20, 0.35), ('cha', T20b + 0.05, 0.25), ('ph', TRES, 0.3)]
ev += [('tk', SA[f'eq{i}'], 0.22) for i in range(5)]
ev += [('rise', T450E - 1.0, 0.35), ('boom', T450E, 0.5), ('cha', T450E + 0.02, 0.35), ('shim', T450E + 0.4, 0.22), ('pop', TBOT, 0.35), ('shim', VOZ_FIN + 0.1, 0.3)]
for i, (k, t, v) in enumerate(ev):
    f, d = SFX[k]
    A(f'<audio id="sfx{i}" src="assets/sfx/{f}.mp3" data-start="{round(t, 3)}" data-duration="{d}" data-track-index="{10 + i % 9}" data-volume="{v}"></audio>')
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
A(f'tl.set("#brand",{{opacity:0}},0);tl.to("#brand",{{opacity:1,duration:0.2}},{ps(2)});')  # el logo de arriba entra cuando se va el bloque de montos
for a, b in ILU_OFF:
    A(f'tl.to("#ilu",{{opacity:0,duration:0.1}},{a});tl.to("#ilu",{{opacity:1,duration:0.1}},{b});')
random.seed(7); pts = []
for i in range(24):
    ang = i / 24 * 2 * math.pi + random.uniform(-.1, .1); r = random.uniform(300, 520)
    pts.append((round(math.cos(ang) * r), round(math.sin(ang) * r * 0.7), round(random.uniform(0.6, 1.6), 2)))
A('const PTS=' + json.dumps(pts) + ';')
TC = round(at('toca', 5) - 0.05, 2)
A(f'''// montos: visibles desde el cuadro 0; cada uno late cuando la voz lo dice
tl.fromTo(["#inv","#inv2"],{{y:24}},{{y:0,duration:0.4,ease:"power3.out"}},0);
bump("#ipr",{round(T39 - 0.04, 2)});bump("#ia1",{round(T400 - 0.04, 2)});tl.fromTo("#ia2",{{scale:1}},{{scale:1.06,duration:0.14,yoyo:true,repeat:1,ease:"sine.inOut",immediateRender:false}},{round(T20 - 0.04, 2)});
tl.set("#chip",{{opacity:0}},0);pop("#chip",{round(TRES - 0.05, 2)},{{transformOrigin:"0 50%"}});
// equipamiento: cortes rápidos con el titular fijo
tl.fromTo("#eqhl",{{opacity:0.001,x:-40}},{{opacity:1,x:0,duration:0.2,ease:"power3.out"}},{EQ0});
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
tl.to("#endc",{{opacity:1,duration:0.3}},{round(VOZ_FIN + 0.05, 2)});tl.fromTo("#crest",{{opacity:0,scale:0.7}},{{opacity:1,scale:1,duration:0.45,ease:"back.out(2)"}},{round(VOZ_FIN + 0.1, 2)});
tl.to(["#ctab","#cta-t","#cta","#arw"],{{y:0}},{round(VOZ_FIN, 2)});''')
A(f'tl.to({{}},{{duration:{DUR}}},0);window.__timelines["main"]=tl;\n</script></body></html>')
open(P + 'index.html', 'w').write('\n'.join(H))
print('DUR', DUR, '| tomas', len(SC), '| subtítulos', len(G))
print('\n'.join(f'{s[0]:7s} {s[1]:6.2f}-{s[2]:6.2f}' for s in SC))
print(' | '.join(' '.join(w[0] for w in g['w']) for g in G))

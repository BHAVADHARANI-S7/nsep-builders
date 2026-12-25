"""Generates local placeholder illustrations into public/images.
Replace any file in public/images with a real photo (same name, or update the path in src/data/*.js)."""
import random, os
W, H = 1200, 800
OUT = 'public/images'

PAL = {
  'dusk':  ('#1b1b1b', '#3a2c12', '#c0902f'),
  'night': ('#0e0e0e', '#232323', '#d2a542'),
  'day':   ('#e9e4d8', '#f6f2e8', '#a2761f'),
  'warm':  ('#2a2118', '#6b5126', '#e0be63'),
}

def windows(x, y, w, h, rnd, lit, cols=None, rows=None, gap=6):
    cols = cols or max(2, int(w // 34)); rows = rows or max(2, int(h // 44))
    cw = (w - gap * (cols + 1)) / cols; rh = (h - gap * (rows + 1)) / rows
    s = ''
    for r in range(rows):
        for c in range(cols):
            on = rnd.random() < 0.55
            fill = lit if on else 'rgba(255,255,255,0.10)'
            s += f'<rect x="{x+gap+c*(cw+gap):.1f}" y="{y+gap+r*(rh+gap):.1f}" width="{cw:.1f}" height="{rh:.1f}" fill="{fill}"/>'
    return s

def base(p, label, body, seed):
    top, mid, acc = PAL[p]
    ground = '#111' if p != 'day' else '#cfc7b4'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{mid}"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#s)"/>
<circle cx="{200+seed*90%900}" cy="150" r="60" fill="{acc}" opacity="0.35"/>
{body}
<rect y="700" width="{W}" height="100" fill="{ground}"/>
<rect y="698" width="{W}" height="4" fill="{acc}"/>
<text x="24" y="782" font-family="sans-serif" font-size="18" fill="{acc}" opacity="0.9">Sample image – {label}</text>
</svg>'''

def towers(p, seed):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    body = ''; x = 60
    while x < W - 120:
        w = rnd.randint(130, 230); h = rnd.randint(260, 560)
        col = '#262626' if p != 'day' else '#4a4a4a'
        body += f'<rect x="{x}" y="{700-h}" width="{w}" height="{h}" fill="{col}"/>'
        body += f'<rect x="{x}" y="{700-h}" width="{w}" height="8" fill="{acc}"/>'
        body += windows(x, 700-h+14, w, h-20, rnd, acc)
        x += w + rnd.randint(10, 40)
    return base(p, 'commercial', body, seed)

def house(p, seed, label='residential'):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    wall = '#efe9da' if p != 'day' else '#fffdf7'
    body = f'<polygon points="260,360 600,170 940,360" fill="#1a1a1a"/><polygon points="260,360 600,170 940,360 910,372 600,200 290,372" fill="{acc}"/>'
    body += f'<rect x="290" y="360" width="620" height="340" fill="{wall}"/>'
    body += f'<rect x="540" y="520" width="120" height="180" fill="#1a1a1a"/><rect x="540" y="515" width="120" height="8" fill="{acc}"/>'
    for wx in (330, 440, 700, 810):
        body += f'<rect x="{wx}" y="430" width="70" height="90" fill="#2b2b2b"/><rect x="{wx+6}" y="436" width="58" height="78" fill="{acc}" opacity="0.7"/>'
    for tx, r in ((150, 90), (1050, 110)):
        body += f'<rect x="{tx-6}" y="{700-r}" width="12" height="{r}" fill="#3b3b3b"/><circle cx="{tx}" cy="{700-r-30}" r="{r*0.55:.0f}" fill="#2f3b2a"/>'
    return base(p, label, body, seed)

def villa(p, seed):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    body = f'<rect x="180" y="300" width="560" height="400" fill="#262626"/><rect x="170" y="290" width="580" height="20" fill="{acc}"/>'
    body += f'<rect x="680" y="420" width="360" height="280" fill="#efe9da"/><rect x="670" y="410" width="380" height="16" fill="{acc}"/>'
    body += f'<rect x="220" y="350" width="480" height="230" fill="{acc}" opacity="0.55"/>'
    for i in range(4): body += f'<rect x="{218+i*120}" y="350" width="4" height="230" fill="#111"/>'
    body += '<rect x="730" y="480" width="150" height="220" fill="#1a1a1a"/>'
    for i in range(4): body += f'<rect x="{560+i*60}" y="{700-(i+1)*14}" width="{260-i*0}" height="14" fill="#d8d2c2" opacity="0.0"/>'
    return base(p, 'exterior', body, seed)

def construction(p, seed):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    body = ''
    for f in range(5):
        y = 700 - (f + 1) * 90
        body += f'<rect x="300" y="{y}" width="520" height="14" fill="#8a8a8a"/>'
        for c in range(5): body += f'<rect x="{300+c*126}" y="{y+14}" width="14" height="76" fill="#6d6d6d"/>'
    body += f'<rect x="300" y="250" width="520" height="14" fill="{acc}" opacity="0.8"/>'
    body += f'<rect x="900" y="120" width="14" height="580" fill="{acc}"/><rect x="600" y="120" width="480" height="12" fill="{acc}"/>'
    body += f'<line x1="640" y1="132" x2="640" y2="330" stroke="{acc}" stroke-width="3"/><rect x="620" y="330" width="40" height="30" fill="#bbb"/>'
    for i in range(10):
        x1 = 880 + (i % 2) * 20
        body += f'<line x1="900" y1="{140+i*55}" x2="914" y2="{195+i*55}" stroke="{acc}" stroke-width="3"/>'
    body += '<rect x="80" y="650" width="150" height="50" fill="#555"/><rect x="100" y="620" width="110" height="30" fill="#777"/>'
    return base(p, 'construction work', body, seed)

def interior(p, seed):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    body = f'<rect width="{W}" height="700" fill="#e8e1d1"/><rect y="560" width="{W}" height="140" fill="#9b7a3c"/>'
    body += f'<rect x="150" y="150" width="340" height="330" fill="#2b2b2b"/><rect x="162" y="162" width="316" height="306" fill="{acc}" opacity="0.5"/><rect x="316" y="162" width="6" height="306" fill="#2b2b2b"/>'
    body += '<rect x="560" y="420" width="460" height="150" rx="14" fill="#1c1c1c"/><rect x="560" y="360" width="460" height="90" rx="14" fill="#262626"/>'
    body += '<rect x="600" y="570" width="12" height="40" fill="#111"/><rect x="970" y="570" width="12" height="40" fill="#111"/>'
    body += f'<rect x="1080" y="210" width="8" height="350" fill="#111"/><ellipse cx="1084" cy="200" rx="48" ry="30" fill="{acc}"/>'
    body += f'<rect x="640" y="160" width="260" height="170" fill="#fff" stroke="#1a1a1a" stroke-width="10"/><rect x="670" y="190" width="200" height="110" fill="{acc}" opacity="0.35"/>'
    return base('day', 'interior design', body, seed).replace('fill="#cfc7b4"', 'fill="#cfc7b4"')

def apartments(p, seed):
    rnd = random.Random(seed); top, mid, acc = PAL[p]
    body = f'<rect x="230" y="150" width="740" height="550" fill="#efe9da"/><rect x="220" y="140" width="760" height="14" fill="{acc}"/>'
    for r in range(5):
        for c in range(5):
            x = 260 + c * 140; y = 185 + r * 105
            body += f'<rect x="{x}" y="{y}" width="100" height="68" fill="#2b2b2b"/><rect x="{x+4}" y="{y+4}" width="92" height="60" fill="{acc}" opacity="{0.45+rnd.random()*0.4:.2f}"/>'
            body += f'<rect x="{x-6}" y="{y+72}" width="112" height="8" fill="#1a1a1a"/>'
    return base(p, 'completed project', body, seed)

SCENES = {
  'service-planning': (villa, 'day', 8), 'service-commercial': (towers, 'dusk', 7), 'service-renovation': (interior, 'day', 9), 'service-consultation': (apartments, 'day', 11),
}
os.makedirs(OUT, exist_ok=True)
for name, (fn, pal, seed) in SCENES.items():
    open(f'{OUT}/{name}.svg', 'w').write(fn(pal, seed))
print(len(SCENES), 'images')

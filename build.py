#!/usr/bin/env python3
"""Crea le due versioni del gioco. Uso: python3 build.py
- dist/Sola-Andata.html: un unico file con CSS e JavaScript incorporati, da aprire con doppio clic;
- docs/: la stessa pagina come app installabile sul telefono (manifest e icone), pubblicata
  così com'è da GitHub Pages."""
import re, pathlib, shutil
root = pathlib.Path(__file__).parent
html = (root / 'index.html').read_text(encoding='utf-8')
def css(m):
    return '<style>\n' + (root / m.group(1)).read_text(encoding='utf-8') + '\n</style>'
def js(m):
    code = (root / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n/* ' + m.group(1) + ' */\n' + code + '\n</script>'
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)

out = root / 'dist' / 'Sola-Andata.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf-8')
print(out, round(out.stat().st_size / 1024), 'KB')

# versione app: manifest e icone (servono un indirizzo https, quindi non nel file da doppio clic)
app = root / 'docs'
if app.exists():
    shutil.rmtree(app)
(app / 'icone').mkdir(parents=True)
testa = ('  <link rel="manifest" href="manifest.webmanifest">\n'
         '  <link rel="icon" type="image/png" sizes="32x32" href="icone/favicon-32.png">\n'
         '  <link rel="apple-touch-icon" href="icone/apple-touch-icon.png">\n')
assert html.count('</head>') == 1
(app / 'index.html').write_text(html.replace('</head>', testa + '</head>', 1), encoding='utf-8')
shutil.copy(root / 'app' / 'manifest.webmanifest', app / 'manifest.webmanifest')
for f in sorted((root / 'app' / 'icone').glob('*.png')):
    shutil.copy(f, app / 'icone' / f.name)
(app / '.nojekyll').write_text('')   # GitHub Pages serve i file così come sono
print(app / 'index.html', 'con manifest e', len(list((app / 'icone').glob('*.png'))), 'icone')

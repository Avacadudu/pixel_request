from pathlib import Path
import base64
import hashlib
import re
g=Path('game')
a=(g/'index.html').read_text()
a+="<!--"+(g/"PEERJS-LICENSE").read_text()+"\n"+(g/"THREE-LICENSE").read_text()+"\nCopyright (c) 2009 Kazuhiko Arase (QR generator, same MIT terms).-->"
for f in g.glob('*.js'):
 a=a.replace(f'<script src="{f.name}"></script>','<script>\n'+f.read_text().replace('</script>','<\\/script>')+'\n</script>')
for sound in g.glob('*.m4a'):
 a=a.replace(f'src="{sound.name}"', 'src="data:audio/mp4;base64,'+base64.b64encode(sound.read_bytes()).decode()+'"')
Path('PixelToronto.html').write_text(a)

# A changed build gets a new browser cache key on both public entry points.
version = hashlib.sha256(Path('PixelToronto.html').read_bytes()).hexdigest()[:12]
for page in (Path('index.html'), Path('README.md')):
    text = page.read_text(encoding='utf-8')
    updated = re.sub(r'PixelToronto[.]html[?]v=[0-9a-f]+', f'PixelToronto.html?v={version}', text)
    if updated != text:
        page.write_text(updated, encoding='utf-8')

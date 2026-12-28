from pathlib import Path
import re
g=Path('game')
a=(g/'index.html').read_text()
a+="<!--"+(g/"THREE-LICENSE").read_text()+"\nCopyright (c) 2009 Kazuhiko Arase (QR generator, same MIT terms).-->"
for f in g.glob('*.js'):
 a=a.replace(f'<script src="{f.name}"></script>','<script>\n'+f.read_text().replace('</script>','<\\/script>')+'\n</script>')
Path('PixelToronto.html').write_text(a)

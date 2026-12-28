from pathlib import Path
import base64
g=Path('game')
a=(g/'index.html').read_text()
a+="<!--"+(g/"THREE-LICENSE").read_text()+"\nCopyright (c) 2009 Kazuhiko Arase (QR generator, same MIT terms).-->"
for f in g.glob('*.js'):
 a=a.replace(f'<script src="{f.name}"></script>','<script>\n'+f.read_text().replace('</script>','<\\/script>')+'\n</script>')
for sound in g.glob('*.m4a'):
 a=a.replace(f'src="{sound.name}"', 'src="data:audio/mp4;base64,'+base64.b64encode(sound.read_bytes()).decode()+'"')
Path('PixelToronto.html').write_text(a)

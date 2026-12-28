"""Optional shared demo room. Bind to a trusted LAN address only for multi-device demos."""
from collections import deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import argparse, json, threading, time

history = deque(maxlen=60)
lock = threading.Lock()
page = Path(__file__).with_name('PixelToronto.html')
last = {}
class Demo(BaseHTTPRequestHandler):
    def send(self, content, mime='application/json'):
        self.send_response(200)
        self.send_header('Content-Type', mime)
        self.send_header('Content-Length', str(len(content)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == '/play':
            return self.send(page.read_bytes(), 'text/html; charset=utf-8')
        if url.path != '/room':
            return self.send_error(404)
        try:
            cursor = int(parse_qs(url.query).get('after',['0'])[0])
        except ValueError:
            return self.send_error(400)
        with lock:
            if history and cursor > history[-1]['id']:
                cursor = 0
            batch = [m for m in history if m['id'] > cursor]
        self.send(json.dumps(batch).encode())

    def do_POST(self):
        if self.path != '/room' or self.headers.get('Content-Type') != 'application/json':
            return self.send_error(400)
        if self.headers.get('Origin') != 'http://' + self.headers.get('Host',''):
            return self.send_error(403)
        try:
            n = int(self.headers.get('Content-Length',0))
            if not 0 < n <= 2048:
                return self.send_error(413)
            data = json.loads(self.rfile.read(n))
            msg = {k:data[k].strip()[:size] for k,size in [('member',40),('name',20),('text',160)]}
            if not all(msg.values()):
                return self.send_error(400)
            msg['npc'] = data.get('npc') is True
        except (TypeError, AttributeError, KeyError, ValueError):
            return self.send_error(400)
        with lock:
            key = (self.client_address[0],msg['member'],msg['npc'])
            if time.monotonic() - last.get(key,-10) < .32:
                return self.send_error(429)
            if len(last)>256:
                last.clear()
            last[key]=time.monotonic()
            msg['id'] = history[-1]['id']+1 if history else 1
            history.append(msg)
        self.send(b'{}')

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--bind',default='127.0.0.1')
    parser.add_argument('--port',type=int,default=8765)
    args=parser.parse_args()
    with ThreadingHTTPServer((args.bind,args.port),Demo) as server:
        print(f'Open http://{args.bind}:{server.server_port}/play',flush=True)
        server.serve_forever()

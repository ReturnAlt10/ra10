"""Serve RA10 on this computer only: python enterprise/scripts/preview.py  then open http://127.0.0.1:5500/
Same as `python -m http.server`, but it queues more connections (the default of 5 drops some of the
homepage's files) and never lets the browser keep old copies."""
import functools, http.server, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def send_error(self, code, message=None, explain=None):
        # GitHub Pages answers unknown paths (/leaderboard, /btec/...) with 404.html, which hands them to the app.
        if code != 404 or self.command != 'GET':
            return super().send_error(code, message, explain)
        with open(os.path.join(ROOT, '404.html'), 'rb') as f:
            body = f.read()
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def list_directory(self, path):
        self.send_error(404)   # GitHub Pages never lists folders

    def log_message(self, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256


if __name__ == '__main__':
    print('RA10 preview: http://127.0.0.1:5500/  (Ctrl+C to stop)', flush=True)
    Server(('127.0.0.1', 5500), functools.partial(Handler, directory=ROOT)).serve_forever()

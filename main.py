import os
from http.server import BaseHTTPRequestHandler, HTTPServer

port = int(os.environ.get("PORT", 3000))


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "text/plain")
        self.end_headers()
        self.wfile.write(
            f"railpack-python branch — no Dockerfile in this repo, Railpack built this. Listening on {port}\n".encode()
        )


if __name__ == "__main__":
    HTTPServer(("0.0.0.0", port), Handler).serve_forever()

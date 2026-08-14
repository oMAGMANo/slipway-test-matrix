const http = require('http');

// Ignores $PORT on purpose and always listens on 9999 — the platform will probe whatever
// port it's configured for (default 3000), get connection-refused, and the health check
// should time out and fail the same way crashes-without-env does, but for a different reason.
const port = 9999;

http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('wrong-port branch — you should never see this via the platform URL.\n');
}).listen(port, () => console.log(`listening on ${port} (ignoring $PORT on purpose)`));

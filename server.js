const http = require('http');

// Deliberately nonstandard — proves slipway.json's port/healthPath actually get used.
const port = process.env.PORT || 4321;

http.createServer((req, res) => {
  if (req.url === '/healthz') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(`slipway-json-custom branch — listening on ${port}, health at /healthz\n`);
}).listen(port, () => console.log(`listening on ${port}`));

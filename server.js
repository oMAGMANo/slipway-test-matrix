const http = require('http');

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(`railpack-node branch — no Dockerfile in this repo, Railpack built this. Listening on ${port}\n`);
}).listen(port, () => console.log(`listening on ${port}`));

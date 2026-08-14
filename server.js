const http = require('http');

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(`dockerfile-node branch — listening on ${port}\n`);
}).listen(port, () => console.log(`listening on ${port}`));

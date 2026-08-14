const http = require('http');

// Refuses to start without this — first deploy should fail the health check (never listens),
// then setting the env var and redeploying should succeed. Tests the write-only env var flow
// end to end: you can set REQUIRED_TOKEN but never read it back.
if (!process.env.REQUIRED_TOKEN) {
  console.error('REQUIRED_TOKEN is not set — refusing to start.');
  process.exit(1);
}

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('crashes-without-env branch — REQUIRED_TOKEN was set, so here we are.\n');
}).listen(port, () => console.log(`listening on ${port}`));

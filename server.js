/**
 * Production entry point for Hostinger Node.js hosting (and any plain Node host).
 * Hostinger supplies PORT; set "Entry file" to server.js and "Start command" to `npm start`.
 */
const { createServer } = require('http');
const next = require('next');

const port = parseInt(process.env.PORT || '3000', 10);
const hostname = process.env.HOSTNAME_BIND || '0.0.0.0';
const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
    console.log(`ModelHarbor ready on http://${hostname}:${port}`);
  });
}).catch((err) => { console.error(err); process.exit(1); });

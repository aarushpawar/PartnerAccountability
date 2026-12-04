const http = require('node:http');
const next = require('next');
const app = next({ dev: false, hostname: 'localhost', port: 0 });
app.prepare().then(() => {
  const server = http.createServer(app.getRequestHandler());
  server.listen(0, '127.0.0.1', () => process.send({ port: server.address().port }));
}).catch(error => { console.error(error); process.exit(1); });

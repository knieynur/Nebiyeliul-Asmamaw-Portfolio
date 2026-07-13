const path = require('path');
const http = require('http');
const fs = require('fs');

const root = path.join(__dirname);
const port = process.env.PORT || 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const requestUrl = req.url.split('?')[0];
  const filePath = path.join(root, requestUrl === '/' ? 'index.html' : requestUrl);
  const resolvedPath = path.resolve(filePath);

  if (!resolvedPath.startsWith(root)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const ext = path.extname(resolvedPath);
  const contentType = mimeTypes[ext.toLowerCase()] || 'application/octet-stream';

  fs.stat(resolvedPath, (err, stats) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }

    if (stats.isDirectory()) {
      res.writeHead(301, { Location: '/' });
      res.end();
      return;
    }

    fs.readFile(resolvedPath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });
  });
});

server.listen(port, () => {
  console.log(`Static server running at http://localhost:${port}`);
});

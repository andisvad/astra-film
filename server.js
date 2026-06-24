const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const PORT = 3001;
const cors = (res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
};
const json = (res, code, data) => { cors(res); res.writeHead(code, {'Content-Type':'application/json'}); res.end(JSON.stringify(data)); };
http.createServer((req, res) => {
  cors(res);
  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return; }
  if (req.method === 'GET' && req.url.startsWith('/read')) {
    const file = new URL(req.url, 'http://x').searchParams.get('file');
    const full = path.resolve(ROOT, file);
    if (!full.startsWith(ROOT)) return json(res, 403, {ok:false});
    try { json(res, 200, {ok:true, content: fs.readFileSync(full, 'utf8')}); } catch(e) { json(res, 404, {ok:false, error:e.message}); }
    return;
  }
  if (req.method === 'POST' && req.url === '/write') {
    let body = '';
    req.on('data', d => body += d);
    req.on('end', () => {
      try {
        const {file, content, base64} = JSON.parse(body);
        const full = path.resolve(ROOT, file);
        if (!full.startsWith(ROOT)) return json(res, 403, {ok:false});
        fs.mkdirSync(path.dirname(full), {recursive:true});
        if (base64) { fs.writeFileSync(full, Buffer.from(base64, 'base64')); }
        else { fs.writeFileSync(full, content, 'utf8'); }
        json(res, 200, {ok:true, file});
      } catch(e) { json(res, 500, {ok:false, error:e.message}); }
    });
    return;
  }
  if (req.method === 'GET' && req.url.startsWith('/list')) {
    const dir = new URL(req.url, 'http://x').searchParams.get('dir') || '.';
    const full = path.resolve(ROOT, dir);
    try { json(res, 200, {ok:true, files: fs.readdirSync(full)}); } catch(e) { json(res, 404, {ok:false}); }
    return;
  }
  json(res, 200, {ok:true, status:'file-editor ready'});
}).listen(PORT, '127.0.0.1', () => console.log('File editor ready on http://localhost:' + PORT));
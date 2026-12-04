// Petit serveur local pour ouvrir l'application : node serve.js  →  http://localhost:3030
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = 3030;
http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(req.url.split("?")[0]));
  if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Introuvable"); }
    const types = {".html":"text/html; charset=utf-8", ".js":"text/javascript", ".json":"application/json", ".webmanifest":"application/manifest+json", ".png":"image/png"};
    res.writeHead(200, {"Content-Type": types[path.extname(p)] || "application/octet-stream"});
    res.end(data);
  });
}).listen(port, "127.0.0.1", () => console.log(`Équilibre : http://localhost:${port}`));

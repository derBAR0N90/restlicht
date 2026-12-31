import http from 'http';import fs from 'fs';
http.createServer((q,s)=>{s.setHeader('content-type','text/html; charset=utf-8');s.setHeader('cache-control','no-store');s.end(fs.readFileSync(new URL('./dist/index.html',import.meta.url)))}).listen(5199,'127.0.0.1');

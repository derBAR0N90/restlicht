import {build} from 'esbuild';import fs from 'fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:!process.argv.includes('--dev'),format:'iife',target:'es2022',write:false,legalComments:'none',loader:{'.css':'text'}});
const js=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const html=fs.readFileSync('src/index.html','utf8').replace('/*CSS*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*JS*/',()=>js.replace('/*LOGO*/',()=>'data:image/webp;base64,'+fs.readFileSync('src/logo.webp','base64')));
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);fs.copyFileSync('src/icon.png','dist/icon.png');
// Kopie im Hauptordner: von dort liefert GitHub Pages das Spiel aus
fs.writeFileSync('index.html',html);fs.copyFileSync('src/icon.png','icon.png');console.log('dist/index.html',(html.length/1024|0)+' KB');

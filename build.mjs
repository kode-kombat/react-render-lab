import {build} from 'esbuild';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const out=path.join(root,'dist');
await fs.rm(out,{recursive:true,force:true});await fs.mkdir(out,{recursive:true});
const lessons=[
 {id:'29',slug:'29-array-state',title:'Array state: mutation and new identities',mode:'React StrictMode development mount. The mutation example is deliberately incorrect.'},
 {id:'30',slug:'30-effect-loop',title:'Which two links make an Effect repeat?',mode:'Non-Strict diagnostic mount. Exact Effect counts apply only to this controlled fixture. The three-update guard stops inspection from hanging; it is not the correction.'},
 {id:'31',slug:'31-ref-render',title:'Ref persistence and state-driven rendering',mode:'React StrictMode development mount. The first render-time ref read is deliberately incorrect; the correct examples read current only in events.'}
];
await build({absWorkingDir:root,entryPoints:Object.fromEntries(lessons.map(x=>[x.slug,'entries/'+x.id+'.mjs'])),bundle:true,outdir:out,format:'iife',jsx:'automatic',define:{'process.env.NODE_ENV':'"development"'},legalComments:'eof'});
const style='body{font:18px/1.5 system-ui;margin:20px;max-width:1000px;color:#202328;background:#f6f6f0}nav a{display:inline-block;margin:5px 14px 5px 0}section{border:1px solid #888;padding:16px;margin:16px 0}button,input,select{font:inherit;margin:4px;padding:8px;max-width:100%}output{font-weight:700}';
const nav='<nav aria-label="Practice lessons"><a href="/">All lessons</a>'+lessons.map(x=>'<a href="/'+x.slug+'.html">'+x.id+' — '+x.title+'</a>').join('')+'</nav>';
function page(title,body,script=''){return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' — Kode Kombat</title><style>'+style+'</style>'+nav+body+(script?'<script src="/'+script+'"></script>':'')+'</html>'}
await fs.writeFile(path.join(out,'index.html'),page('React render practice','<main><h1>React render practice</h1><p>Three small, independent React experiments. Wrong variants are labelled. Use the comparison controls and observe actual results; examples do not publish data or contact a service.</p><ul>'+lessons.map(x=>'<li><a href="/'+x.slug+'.html">'+x.title+'</a><p>'+x.mode+'</p></li>').join('')+'</ul><p>Reload any lesson to restore its initial state. See the repository README for setup, scope and suggested checks.</p></main>'));
for(const lesson of lessons)await fs.writeFile(path.join(out,lesson.slug+'.html'),page(lesson.title,'<p><strong>Mount and scope:</strong> '+lesson.mode+'</p><div id="root"></div>',lesson.slug+'.js'));
console.log('Built three pinned React development examples and their navigation.');

// Abre as telas públicas e bloqueia todo envio (só GET, HEAD e OPTIONS passam).
const {chromium}=require('playwright');const fs=require('fs');const B='https://pro1.oratrixchat.com.br';
exports.B=B;exports.open=async(o={})=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{});
const c=await b.newContext({viewport:{width:1280,height:800},locale:'pt-BR',serviceWorkers:'block',bypassCSP:true,...o});const bl=[];
await c.route('**/*',r=>{const q=r.request();if(!['GET','HEAD','OPTIONS'].includes(q.method())){bl.push(q.method()+' '+q.url().split('?')[0]);return r.abort()}r.continue()});
const p=await c.newPage();return{b,c,p,bl}};
// Espera as animações acabarem: medir no meio delas dá contraste falso.
exports.axe=async p=>{await p.waitForFunction(()=>document.getAnimations().every(a=>a.playState!='running'||a.effect.getTiming().iterations==Infinity),null,{timeout:15000});await p.waitForTimeout(500);await p.evaluate(fs.readFileSync(__dirname+'/node_modules/axe-core/axe.min.js','utf8'));return p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>({v:r.violations.map(v=>({id:v.id,imp:v.impact,tags:v.tags.filter(t=>/^wcag\d{3,}/.test(t)),n:v.nodes.map(n=>[n.target.join(' '),n.html.slice(0,140),(n.any[0]||n.all[0]||n.none[0]||{}).message])})),inc:r.incomplete.map(v=>v.id+':'+v.nodes.length),pass:r.passes.length})))};

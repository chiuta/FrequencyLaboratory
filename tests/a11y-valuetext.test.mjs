// Test: aria-valuetext oglindește valoarea afișată; canvasurile decorative sunt ascunse; fără erori. Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/a11y-valuetext.test.mjs
import {createRequire} from 'module';import path from 'path';import {fileURLToPath} from 'url';
const {chromium}=createRequire(process.env.PW_ROOT||'/opt/node-tools/package.json')('playwright');
const FILE='file://'+path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','index.html');
let bad=0;const t=(n,c,x)=>{if(!c){bad++;console.log('  FAIL '+n+(x!==undefined?' :: '+JSON.stringify(x):''))}else console.log('  ok  '+n)};
const b=await chromium.launch({args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:1280,height:900},serviceWorkers:'block'});
await ctx.addInitScript(()=>{localStorage.setItem('frequencylaboratory.tutorial_seen','1');localStorage.setItem('frequencylaboratory.onboarded_v1','1')});
let net=0;await ctx.route(/^https?:/,r=>{net++;r.abort()});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(FILE);await p.waitForTimeout(1200);
const get=()=>p.evaluate(()=>({vt:document.getElementById('freqA').getAttribute('aria-valuetext'),lbl:document.getElementById('lblFreqA').textContent.trim()}));
let g=await get();t('valuetext inițial = eticheta afișată',!!g.vt&&g.vt===g.lbl,g);
await p.evaluate(()=>{const r=document.getElementById('freqA');r.value='0.7';r.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(150);
g=await get();t('valuetext urmărește glisorul',g.vt===g.lbl&&g.vt!=='440.00 Hz',g);
const n=await p.$$eval('input[type=range]',a=>a.filter(r=>r.closest('.ctrl')?.querySelector('.ctrl-value')&&!r.getAttribute('aria-valuetext')).length);t('toate glisoarele cu valoare afișată au valuetext',n===0,n);
t('canvas decorativ ascuns',await p.$eval('#vuCanvas',c=>c.getAttribute('aria-hidden')==='true'));
t('canvas interactiv rămâne expus',await p.$eval('#paintCanvas',c=>!c.hasAttribute('aria-hidden')));
t('fără erori de script',errs.length===0,errs);t('fără cereri de rețea',net===0,net);
await b.close();console.log(bad?bad+' eșecuri':'ok');process.exit(bad?1:0);

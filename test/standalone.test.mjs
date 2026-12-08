import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdtemp,copyFile,readdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import vm from 'node:vm';
test('copied index works alone, loads images, accepts a photo and exports',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'Fera Run cópia # '));
 try{
  await copyFile(new URL('../dist/index.html',import.meta.url),join(dir,'index.html'));
  assert.deepEqual(await readdir(dir),['index.html']);
  const html=await readFile(join(dir,'index.html'),'utf8');
  assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+stylesheet|type="module"|@import/);
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  assert.equal(scripts.length,2);
  const css=html.match(/<style>([\s\S]*?)<\/style>/)[1];
  assert.ok(css.trimStart().startsWith(':root{'));
  assert.match(css,/--bg:#171817/);
  assert.match(css,/body\{[^}]*background:var\(--bg\)/);
  assert.doesNotMatch(css,/fonts\.googleapis|display=swap|@import/);
  let downloaded=false;const sources=[],rendered=[],created=[];
  const ctx=new Proxy({fillText:t=>rendered.push(t),measureText:t=>({width:t.length*20}),createLinearGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:()=>{}});
  const make=()=>({value:'1',focus(){},scrollIntoView(){},style:{},dataset:{},replaceChildren(){},classList:{add(){},remove(){}},addEventListener(){},setAttribute(){},append(){},click(){downloaded=true},getContext:()=>ctx,toBlob:cb=>cb(new Blob(['image'],{type:'image/png'}))});
  const els=new Map();const element=s=>{if(!els.has(s))els.set(s,make());return els.get(s)};
  const sandbox={window:{},console,Blob,File,URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},setTimeout:()=>{},document:{fonts:{ready:Promise.resolve()},querySelector:element,querySelectorAll:()=>[],createElement:()=>{const el=make();created.push(el);return el}},navigator:{},Image:class{width=1536;height=1024;set src(value){sources.push(value);assert.match(value,/^(data:image\/png;base64,|blob:)/);queueMicrotask(()=>this.onload())}}};
  const context=vm.createContext(sandbox);
  for(const source of scripts)vm.runInContext(source,context);
  await new Promise(setImmediate);
  assert.equal(sources.length,8);
  assert.match(rendered.join(' '),/constância/);
  assert.ok(rendered.includes('MISSÃO CUMPRIDA'));
  assert.equal(created.length,6);
  created[4].onclick();
  assert.ok(rendered.includes('MAIA'));
  element('#nextQuote').onclick();
  assert.match(element('#panelStatus').textContent,/Frase 2 de 3: Ouça o próprio ritmo/);
  created[5].onclick();
  assert.ok(rendered.includes('DUKE'));
  element('#nextQuote').onclick();
  assert.match(element('#panelStatus').textContent,/Frase 2 de 3: Desempenho se constrói/);
  created[0].onclick();
  assert.doesNotMatch(html,/<select id="(?:missionVariant|bubbleVariant|quotePreset)"/);
  const missions=['PLANO EXECUTADO','VITÓRIA DO DIA','DO MEU JEITO','TÁ NA CONTA','MISSÃO CUMPRIDA'];
  const bubbles=['FÔLEGO?','CANSAÇO?','RITMO?','SUOR?','PERNAS?'];
  for(let i=0;i<5;i++){
   rendered.length=0;
   element('#nextMission').onclick();
   assert.ok(rendered.includes(missions[i]));
   element('#nextBubble').onclick();
   assert.ok(rendered.includes(bubbles[i]));
  }
  const finishes=['EU CONSEGUI!','TÁ NA CONTA!','MAIS UMA PRA CONTA!','FUI LÁ E FIZ!','SOBREVIVI!'];
  for(let i=0;i<finishes.length;i++){
   rendered.length=0;element('#nextFinish').onclick();
   assert.ok(rendered.includes(finishes[i]+'  ✓'));
   assert.match(element('#panelStatus').textContent,new RegExp('Conclusão '+((i+1)%5+1)+' de 5'));
  }
  element('#nextQuote').onclick();
  assert.match(element('#panelStatus').textContent,/Frase 2 de 3: Um passo/);
  element('#quoteMode').onchange({target:{value:'custom'}});
  rendered.length=0;
  element('#customQuote').oninput({target:{value:'Minha corrida, minha história!'}});
  assert.ok(rendered.includes('MINHA CONQUISTA'));
  assert.match(rendered.join(' '),/Minha corrida/);
  element('#nextQuote').onclick();
  rendered.length=0;
  element('#customQuote').oninput({target:{value:'   '}});
  assert.match(rendered.join(' '),/Um passo/);
  element('#quoteMode').onchange({target:{value:'suggested'}});
  element('#nextQuote').onclick();
  assert.match(element('#panelStatus').textContent,/Frase 3 de 3/);
  await element('#photo').onchange({target:{files:[new Blob(['photo'])]}});
  assert.match(element('#status').textContent,/Sua foto/);
  await element('#download').onclick();
  assert.equal(downloaded,true);
  assert.match(element('#status').textContent,/Imagem pronta/);
 }finally{await rm(dir,{recursive:true,force:true})}
});

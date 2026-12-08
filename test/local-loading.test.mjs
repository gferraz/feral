import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const bootstrap=readFileSync(new URL('../dist/bootstrap.js',import.meta.url),'utf8');
for(const protocol of ['file:','http:'])test(`bootstrap uses correct loading order for ${protocol}`,()=>{const loaded=[];vm.runInNewContext(bootstrap,{location:{protocol},document:{createElement:()=>({}),body:{append(script){loaded.push(script.src);script.onload?.()}},querySelector:()=>({})}});assert.deepEqual(loaded,protocol==='file:'?['assets-local.js','app-classic.js?v=local-1']:['app-classic.js?v=local-1'])});
test('every image requested by the app has an embedded PNG for direct opening',()=>{const context={window:{}};vm.runInNewContext(readFileSync(new URL('../dist/assets-local.js',import.meta.url),'utf8'),context);const assets=context.window.FERAL_LOCAL_ASSETS;for(const name of ['corredora','marvin','zoe','lyz','mestre-otto','maia','duke','matilha-transparente']){const src=assets['assets/'+name+'.png'];assert.ok(src.startsWith('data:image/png;base64,'));const bytes=Buffer.from(src.split(',')[1],'base64');assert.equal(bytes.subarray(1,4).toString(),'PNG')}});

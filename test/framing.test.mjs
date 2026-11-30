import {test} from 'node:test';
import assert from 'node:assert/strict';
import {frameImage} from '../dist/framing.mjs';
const area={x:20,y:160,w:1040,h:1740};
test('portrait and landscape photos cover the crop at extreme movement and zoom',()=>{for(const image of [{width:4000,height:2000},{width:1000,height:4000}])for(const zoom of [1,1.5,3])for(const offset of [-100000,0,100000]){const frame={zoom,x:offset,y:offset},r=frameImage(image,area,frame);assert.ok(r.x<=area.x+1e-8);assert.ok(r.y<=area.y+1e-8);assert.ok(r.x+r.w>=area.x+area.w-1e-8);assert.ok(r.y+r.h>=area.y+area.h-1e-8);assert.ok(Math.abs(r.w/r.h-image.width/image.height)<1e-8)}});
test('restoring centers the photo and removes previous offsets',()=>{const image={width:1200,height:1600},frame={zoom:1,x:0,y:0},r=frameImage(image,area,frame);assert.equal(r.x+r.w/2,area.x+area.w/2);assert.equal(r.y+r.h/2,area.y+area.h/2)});

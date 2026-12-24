'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
global.window=global;
const values=new Map();
global.localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
global.THREE=require('../docs/vendor/three.min.js');
global.document={createElement:()=>({getContext:()=>new Proxy({}, {get:(_,k)=>k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}})})};
for(const n of ['breakfast','library','food','progress','together','clay','actors','landscapes','rooms','gestures'])require('../docs/'+n+'.js');
const J=Together;
for(const [zone,code] of [
 ['America/Vancouver','CA'],['America/Edmonton','CA'],['America/Toronto','CA'],['America/St_Johns','CA'],
 ['America/Los_Angeles','US'],['America/New_York','US'],['Pacific/Honolulu','US'],['America/Denver','US'],
 ['Asia/Tokyo','JP'],['Japan','JP'],['Asia/Shanghai','home'],['UTC','home'],['America/Mexico_City','home']
])assert.equal(J.region(zone),code);
assert.equal(J.choose('Mars'),false);
for(const c of J.countries){assert(J.choose(c));assert.equal(J.active(),c)}
assert(J.choose('auto'));assert.equal(J.active(),J.region());
const a=Growth.parse({app:'yaya-breakfast',version:2,profileId:'local-test',careDates:[]});
const b={...a,profileId:'different'};
assert.equal(J.ids.length,10);
const before=Growth.pack(a);
assert.equal(J.next(a),'');
assert(J.save(a,['courage','fake','voice','voice']));
assert.deepEqual(J.read(a),['courage','voice']);
assert.equal(J.next(a),'courage');assert.equal(J.next(a),'voice');assert.equal(J.next(a),'courage');
assert.equal(J.next(b),'');assert.equal(Growth.pack(a),before);
assert(J.save(a,[]));assert.equal(J.next(a),'');
for(const id of [...J.ids,...J.countries,...J.countries.map(c=>'view'+c),'heart','five','fist','askheart','askfive','askfist','gotheart','gotfive','gotfist','clear','tip','kind','trip','auto','here']){
 for(const lang of Library.langCodes)assert(J.text(id,lang)?.trim(),id+' '+lang);
}
for(const id of ['actors','together','gestures','landscapes','rooms','stage']){
 const base=__dirname+'/../docs/';
 assert(fs.readFileSync(base+id+'.js').equals(fs.readFileSync(base+'iphone/'+id+'.js')));
 assert(fs.readFileSync(base+'iphone/worker.js','utf8').includes(id+'.js'));
}
console.log('PASS known time zones, manual choices, local-only prompts, rotation, multilingual text and iPhone cache');
for(const {rig} of Library.members('host')){
 const actor=Actors.host(rig),g=Gestures.create(actor);
 for(const kind of ['heart','five','fist']){
   for(const contact of [-1,.12,.35,.87]){
     Actors.pose(actor,1,{});
     g.tick(kind,1,contact,1,false,true);
     actor.root.updateMatrixWorld(true);
     const target=g.target.getWorldPosition(Clay.v());
     assert(target.toArray().every(Number.isFinite));
     assert(target.z>.16&&target.y>.72,rig+' '+kind+' '+target.toArray());
     for(const arm of actor.arms){
       const {shoulder,elbow,hand}=arm;
       for(const joint of [shoulder,elbow,hand])assert(Math.abs(1-joint.quaternion.length())<1e-4);
     }
   }
 }
 g.tick('',0,-1,0,false,false);
 assert.equal(g.target,null);Clay.release(actor.root);
}
for(const id of ['CA','US','JP','home'])for(const slot of ['breakfast','lunch','dinner']){
 const world=Rooms.furniture(id==='JP'?'elara':'bree',slot,id);
 for(const preview of [true,false]){
   world.windowView(preview);world.tick(1,false);world.tick(2,true);world.root.updateMatrixWorld(true);
   world.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
 }
 Clay.release(world.root);
}
console.log('PASS six animated friends × three gestures, four landscapes × three meals');
for(const dir of ['','iphone/']){
 const path=__dirname+'/../docs/'+dir;
 const source=fs.readFileSync(path+'game.js','utf8');
 for(const fn of ['encouragement','connect','windowTrip','answerHello','withEncouragement']){
  assert(source.includes('function '+fn+'('),dir+fn);
 }
 for(const ref of fs.readFileSync(path+'index.html','utf8').matchAll(/<script[^>]*src="([^"]+)"/g)){
  assert(fs.existsSync(path+ref[1]),dir+ref[1]);
 }
}

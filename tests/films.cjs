'use strict';
// Inspect animated objects, without relying on the camera, particles or screenshots.
const assert=require('node:assert/strict');
global.window=global;
const load=n=>require('../docs/'+n+'.js');
global.THREE=load('vendor/three.min');
global.document={createElement(){return {getContext(){return {fillRect(){},createLinearGradient(){return {addColorStop(){}}},createRadialGradient(){return {addColorStop(){}}}}}}}};
for(const n of ['breakfast','library','words','stories','narration','clay','actors','rooms','food','kitchen','toys'])load(n);
const parent=Clay.group();
const one=(s,mode,low,rig='annabelle')=>{
 const item=Library.view(s);
 const model=ToyShow.build(parent,rig,18,item,mode);
 const star=parent.getObjectByName('Wish star'),award=parent.getObjectByName('Story souvenir');
 const seen=new Set(),measures=[],arrivals=[];
 for(let frame=0;frame<=60;frame++){
   const sec=frame*.25;
   model.tick(sec,sec,'host',low,{x:0,y:0});
   seen.add(ToyShow.beat(sec));
   parent.updateMatrixWorld(true);
   const tool=parent.getObjectByName('Table prop');
   if(tool?.visible){
     const bounds=new THREE.Box3().setFromObject(tool,true);
     assert(bounds.min.y>=-.006,s.id+' '+sec+' floor penetration '+bounds.min.y);
   }
   const pose=[];
   parent.traverseVisible(o=>{
     assert(o.matrixWorld.elements.every(Number.isFinite),s.id+' '+sec);
     if(o.userData.joint)pose.push(...o.matrixWorld.elements);
   });
   if(frame===5)assert(star.visible&&!award.visible,s.id);
   if(frame===41)assert(!award.visible||award.scale.x<.02,s.id);
   if(frame>=44)assert(award.visible,s.id);
   if(frame>=43&&frame<=57)arrivals.push(award.position.y+award.scale.x);
   measures.push(pose);
 }
 assert.deepEqual([...seen],[0,1,2,3,4]);
 for(const frame of [2,16,29,42,48,52]){
   assert(measures[frame].some((x,i)=>Math.abs(x-measures[frame+4][i])>.0001),'no moving joints '+s.id+' '+frame);
 }
 assert(arrivals.slice(1).filter((a,i)=>Math.abs(a-arrivals[i])>1e-5).length>=12,'late animation '+s.id);
 model.tick(16,.75,'',low,{x:0,y:0});assert(!award.visible&&star.visible);
 model.dispose();assert.equal(parent.children.length,0);
};
assert(ToyShow.duration>=10);
assert.equal(Library.stories.size,264);
const unique=new Set(),last=new Set();let translations=0;
for(const s of Library.stories.values()){
 const item=Library.view(s);
 for(const lang of Library.langCodes){
  const parts=RewardStories.lines(item,lang,{guide:'breakfast.annabelle'});
  assert(parts.length===4&&parts.every(x=>typeof x==='string'&&x.length>1),s.id);
  const text=BreakfastNarration.compose('story',{guide:'breakfast.annabelle'},lang,{story:item},'');
  assert(parts.every(x=>text.includes(x))&&text.length<600&&text.trim().length>10,s.id);
  if(lang==='zh-CN'){unique.add(parts[0]);last.add(parts[2]);assert(!text.includes('芽芽'),s.id)}
  translations++;
 }
}
assert.equal(unique.size,264);assert.equal(last.size,264);
console.log('PASS',translations,'localized scripts, 264 individually written openings and outcomes');
for(const s of Library.stories.values())one(s,'play',false);
console.log('PASS',Library.stories.size,'regular 3D performances, including joint motion at 13–14 s');
for(const c of Library.members('host'))for(const id of Library.itinerary)one(Library.live(id),'ar',true,c.rig);
Library.install(require('./Picnic.json'));
for(const s of Library.stories.values())if(s.id.startsWith('picnic.'))one(s,'collection',false);
console.log('PASS 90 reduced-motion tabletop scenes, 4 family pack scenes, replay and disposal');





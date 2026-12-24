'use strict';
const a=require('node:assert/strict');
global.window=global;
const db=new Map();
global.localStorage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
for(const src of ['breakfast','library','food','progress'])require('../docs/'+src+'.js');
let L=Library,G=Growth;
a.equal(Food.ids.length,80);
a.equal(new Set(Food.groups.flat()).size,80);
for(let id of Food.ids){a.equal(Food.byId.get(id).length,10);a.ok(Food.fact(id))}
a.equal(L.people.size,6); a.equal(L.stories.size,264);
for(const char of L.people.values())a.ok(Array.from(L.stories.values()).filter(s=>s.owner===char.id).length>=24);
for(const friend of L.members('host')){
 db.clear();let p=G.read();p.guide=friend.id;
 let seen=new Set();
 for(let n=1;n<=264;n++){
   const day=G.today(new Date(2026,1,n+2));
   const episode=L.upcoming(p);
   a.ok(!seen.has(episode.id),episode.id);
   seen.add(episode.id);
   p.waterReady=day;G.record(p);a.ok(G.highFive(p,day));
   a.ok(!G.highFive(p,day));
   a.equal(p.days,n);
   if([1,2,3,4,5].includes(n))a.equal(L.view(episode).motion,({1:'ski',2:'swim',3:'read',4:'slide',5:'swing'})[n]);
   a.deepEqual(G.parse(JSON.parse(G.pack(p))).history,p.history);
 }
 a.equal(G.history().length,5);
}
db.clear();
let prior=G.legacy({days:8,pet:'black',guide:'ice',last:'2025-5-9',nickname:'Alex'});
a.equal(prior.days,8);a.equal(prior.pet,undefined);a.equal(prior.guide,'breakfast.elara');
a.ok(!G.highFive(prior,'2025-05-09'));
a.equal(G.merge(prior,prior).days,8);
prior.waterReady='2025-05-10';G.record(prior);
let other=G.read();a.ok(G.highFive(prior,'2025-05-10'));a.equal(prior.days,9);a.throws(()=>G.highFive(other,'2025-05-10'),/Stale save/);
a.throws(()=>G.parse({...prior,careDates:['2025-02-29']}));
a.throws(()=>G.parse({...prior,version:7}));a.throws(()=>G.parse({...prior,days:-1}));
a.equal(G.history()[0].days,8);
db.clear();db.set('yaya-rebuilt-v1',JSON.stringify({days:8,pet:'black',guide:'ice',last:'2025-5-9',met:true,waterReady:'2025-5-10'}));
const legacy=G.read();a.equal(legacy.waterReady,'2025-05-10');a.equal(G.read().profileId,legacy.profileId);a.ok(G.highFive(legacy,'2025-05-10'));a.equal(legacy.days,9);a.ok(db.has('yaya-rebuilt-v1'));
const start=G.parse({app:'yaya-breakfast',version:2,careDates:['2026-01-01','2026-01-02']});
const end=G.parse({app:'yaya-breakfast',version:2,careDates:['2026-01-02','2026-01-03']});
a.throws(()=>G.merge(start,end));
end.profileId=start.profileId;
a.equal(G.merge(start,end).days,3);
let a1=G.legacy({days:10,last:'2026-01-01'}),a2=G.legacy({days:10,last:'2026-01-10'});a2.profileId=a1.profileId;
let combo=G.merge(a1,a2);a.equal(combo.days,10);
for(let i=0;i<100;i++)combo=G.merge(combo,i%2?a1:a2);
a.equal(combo.days,10);
db.clear();let first=G.read();G.record(first);let old=G.read();
a.equal(G.highFive(first),false);first.waterReady=G.today();G.record(first);a.ok(G.highFive(first));
a.throws(()=>G.record(old),/Stale save/);a.equal(G.read().days,1);
let sibling=G.restore({...old,profileId:'other-profile'});a.throws(()=>G.highFive(old,'2026-02-01'),/Stale save/);
a.equal(G.read().days,0);a.equal(G.history()[0].days,1);
sibling.line='Sensitive';sibling.decline='private';sibling.declined=['egg'];sibling.pending=G.today();sibling.foods=['egg'];G.record(sibling);
a.equal(G.read().declined[0],'egg');
a.ok(!/Sensitive|private|decline|pending|"foods"/.test(G.pack(sibling)));
console.log('PASS · stale saves, different children, 100 repeated v1 merges, meal state, privacy');
console.log('PASS · food 80 × 10, all 264 stories, 6 × 264 days, duplicate dates, v1 migration, v2 import, offline merge');

db.clear();
db.set(G.key,JSON.stringify({app:'yaya-breakfast',version:2,careDates:['2025-10-02'],met:true}));
const missingId=G.read();
a.equal(G.read().profileId,missingId.profileId);
missingId.voiceLocale='en-US';G.record(missingId,true);
a.equal(G.read().voiceLocale,'en-US');a.equal(G.read().days,1);
console.log('PASS voice settings after loading a profile without an ID');

for(const [old,now] of Object.entries({elsa:'elara',anna:'annabelle',bluey:'bree',peppa:'posy',bingo:'pip',lili:'lili'})){
 const oldid='breakfast.'+old,newid='breakfast.'+now;
 const legacy=G.parse({app:'yaya-breakfast',version:2,met:true,guide:oldid,pet:'breakfast.berry',careDates:['2026-01-09'],history:[oldid+'.01.story'],chapter:oldid+'.ch1',age:5,nickname:'Anna',voiceLocale:'en-US',subtitles:false});
 a.equal(legacy.guide,newid);a.equal(legacy.nickname,'Anna');
 a.equal(legacy.history[0],newid+'.01.story');a.equal(legacy.chapter,newid+'.ch1');
 a.equal(legacy.learnedBy[legacy.history[0]],newid);
 a.ok(L.last(legacy));a.ok(!('pet' in JSON.parse(G.pack(legacy))));
}
db.clear();const current=G.read();current.waterReady='2026-02-10';current.guide='breakfast.posy';G.record(current);G.highFive(current,'2026-02-10');
current.guide='breakfast.elara';current.waterReady='2026-02-11';G.record(current);G.highFive(current,'2026-02-11');
a.deepEqual(Object.values(G.parse(JSON.parse(G.pack(current))).learnedBy),['breakfast.posy','breakfast.elara']);
a.equal(L.earned(current).length,2);a.ok(L.earned(current).every(x=>x.speakerSlot==='host'));
console.log('PASS migration for six characters and mixed-author storybook');

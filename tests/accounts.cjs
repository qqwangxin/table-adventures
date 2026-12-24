'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').join(__dirname,'../docs/');
const tick=()=>new Promise(ok=>setTimeout(ok,0));
async function suite(mode){
 const notices=[],db=new Map(),actions=[],records=[],folders=[];
 let tag='v0',latest=null,choose=null,blocked=false,allow=true,delay=0;
 const context={setTimeout,clearTimeout,Date,URLSearchParams,TextDecoder,TextEncoder,location:{protocol:'https:'},yayaBackupNotice:n=>notices.push(n),localStorage:{getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}};
 context.window=context;vm.createContext(context);
 async function answer(path,method,body,type,etag){
  actions.push([method,path]);
  if(blocked)throw Error('Unavailable');
  if(delay)await new Promise(ok=>setTimeout(ok,delay));
  if(path.startsWith('/drive/v3/files?')&&method==='GET'){
   const q=new URL('https://www.googleapis.com'+path).searchParams.get('q');assert(q.includes('yaya-breakfast')&&q.includes("'me' in owners"));
   return {data:{files:q.includes('progress.json')?records:folders.filter(f=>f.name==='Yaya Breakfast')}};
  }
  if(path==='/drive/v3/files?fields=id'){
   let folder=JSON.parse(body);folder.id='folder'+(folders.length+1);folders.push(folder);return {data:{id:folder.id}}
  }
  if(path.startsWith('/upload/drive/v3/files?uploadType=multipart')){
   const boundary=type.split('boundary=')[1];const fields=body.split('--'+boundary);
   let file=JSON.parse(fields[1].split('\r\n\r\n')[1]);
   latest=JSON.parse(fields[2].split('\r\n\r\n')[1]);
   assert(file.name==='progress.json');assert(file.appProperties.kid===latest.profileId);file.id='record'+(records.length+1);
   records.push(file);tag='v1';return {data:{id:file.id}}
  }
  if(method==='GET'&&path.endsWith('?alt=media'))return {data:latest,etag:tag};
  if(method==='PATCH'&&path.includes('uploadType=media')){
   assert.equal(etag,tag);latest=JSON.parse(body);tag='v'+(Number(tag.slice(1))+1);return {data:{id:'done'}}
  }
  throw Error('unexpected route '+path);
 }
 if(mode==='android'){
   context.YayaNative={
     supportsDrive(){return true},driveLogout(){},driveLogin(n){choose=()=>context.yayaDriveResult(n,allow,'{}','');if(!delay)choose()},
     driveFile(n,...args){answer(...args).then(v=>context.yayaDriveResult(n,true,JSON.stringify(v.data),v.etag||'')).catch(()=>context.yayaDriveResult(n,false,'',''))}
   };
 }else{
   context.google={accounts:{oauth2:{initTokenClient(request){
     assert.equal(request.scope,'https://www.googleapis.com/auth/drive.file');
     return {requestAccessToken(){choose=()=>request.callback(allow?{access_token:'local-test-only',expires_in:120}:{error:'cancel'});if(!delay)choose()}}
   },revoke(){}}}};
   context.fetch=async(url,opt)=>{
    assert(url.startsWith('https://www.googleapis.com/'));assert.equal(opt.credentials,'omit');assert.equal(opt.redirect,'error');
    assert.equal(opt.headers.Authorization,'Bearer local-test-only');
    const v=await answer(new URL(url).pathname+new URL(url).search,opt.method||'GET',opt.body,opt.headers['Content-Type'],opt.headers['If-Match']);
    return {ok:true,headers:{get:()=>v.etag||''},arrayBuffer:async()=>new TextEncoder().encode(JSON.stringify(v.data)).buffer};
   };
 }
 for(const source of ['breakfast','library','food','progress','account']){
  const content=fs.readFileSync(root+source+'.js','utf8');
  vm.runInContext(mode==='web'?content.replace("const clientId='';","const clientId='511-test.apps.googleusercontent.com';"):content,context,{filename:source+'.js'});
 }
 const D=context.Drive,G=context.Growth,p=G.read();
 if(mode==='absent'){assert.equal(D.available(),false);return}
 assert.equal(D.available(),true);
 allow=false;await assert.rejects(D.connect());assert.equal(actions.length,0);allow=true;
 delay=10;let prev=D.connect();await tick();D.pause();choose();await assert.rejects(prev);assert.equal(actions.length,0);delay=0;
 let files=await D.connect();assert.equal(files.length,0);
 D.start();D.pause();const before=actions.length;await D.queue(p);assert.equal(actions.length,before);
 await D.connect();D.start();
 p.line='Family script';p.decline='My phrase';p.foods=['sausage'];p.pending=G.today();p.met=true;G.record(p);
 await D.queue(p);
 assert.equal(latest.days,0);assert.equal(folders[0].name,'Yaya Breakfast');assert.equal(folders[1].name,p.nickname);
 assert(!/My phrase|Family script|foods|pending|access_token|local-test-only/.test(JSON.stringify(latest)));
 p.pending='';p.waterReady=G.today();G.record(p);G.highFive(p);await D.queue(p);assert.equal(latest.days,1);
 D.logout();files=await D.connect();let found=await D.inspect(files[0]);
 assert.equal(found.days,1);assert.equal(found.profileId,p.profileId);assert.equal(found.line,'');
 D.accept(found);tag='remote';let writes=actions.filter(x=>x[0]==='PATCH').length;
 await D.queue(p);assert.equal(actions.filter(x=>x[0]==='PATCH').length,writes);assert(notices.at(-1).includes('核对'));
 files=await D.connect();D.accept(await D.inspect(files[0]));
 blocked=true;await D.queue(p);blocked=false;assert.equal(G.read().days,1);
 assert.equal(JSON.stringify(Array.from(db.entries())).includes('local-test-only'),false);
 files=await D.connect();await assert.rejects(D.inspect({...files[0],size:600000}));
 D.accept(await D.inspect(files[0]));
 const name=latest.nickname;
 delay=20;const job=D.queue({...p,nickname:'New name'});await tick();D.logout();await job;
 assert.equal(latest.nickname,name);
 const retained=records.slice();records.length=0;delay=0;
 assert(!D.linked&&!D.syncing);
 await assert.rejects(D.create(p));await assert.rejects(D.inspect(retained[0]));
 assert.equal((await D.connect()).length,0);assert(D.linked&&!D.syncing);
 await assert.rejects(D.inspect(retained[0]));
 const writesBefore=actions.filter(([m])=>m!=='GET').length;
 delay=25;const interrupted=D.create(p);await tick();D.pause();delay=0;
 records.push(...retained);await D.connect();await assert.rejects(interrupted);
 assert.equal(actions.filter(([m])=>m!=='GET').length,writesBefore);
 assert(D.linked&&!D.syncing);D.logout();
 console.log('PASS',mode,'reject other parent files and cancel pending creation on switch');
 console.log('PASS',mode,'cancel + consent + create + update + restore + privacy + disconnect + remote conflict + offline',actions.length);
}
(async()=>{for(const mode of ['absent','android','web'])await suite(mode)})().catch(e=>{console.error(e);process.exitCode=1});


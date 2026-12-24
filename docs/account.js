'use strict';
// Optional Google Identity Services. Access tokens are never written to disk.
window.Drive=(()=>{
 const clientId=''; // Google Cloud Web client ID supplied by the deploying parent.
 const scope='https://www.googleapis.com/auth/drive.file',base='https://www.googleapis.com';
 const rootFolder='Yaya Breakfast',folderMime='application/vnd.google-apps.folder';
 let token='',expires=0,loaded=null,identity=null,pending=null,active=null,queued=null,writing=false,armed=false,seq=0;
 const native=(window.YayaNative?.supportsDrive?.()||window.YayaNative?.driveRegistration)?window.YayaNative:null;
 // A new account never inherits the previous parent's active file.
 let connected=false,hint='',files=new Set();
 function check(session){if(session!==seq)throw Error('Account changed')}
 const calls=new Map();let callId=0;
 window.yayaDriveResult=(id,ok,body,etag)=>{
   const waiting=calls.get(id);if(!waiting)return;
   clearTimeout(waiting.deadline);calls.delete(id);
   if(!ok||waiting.seq!==seq||typeof body!=='string'||body.length>1024000){waiting.reject(Error('Drive unavailable'));return}
   try{waiting.resolve({data:JSON.parse(body),etag})}catch(e){waiting.reject(e)}
 };
 function bridge(method,...args){
   return new Promise((resolve,reject)=>{
     const id=++callId;
     const deadline=setTimeout(()=>{calls.delete(id);reject(Error('Timed out'))},method==='driveLogin'?120000:32000);
     calls.set(id,{resolve,reject,deadline,seq});
     try{native[method](id,...args)}catch(e){calls.delete(id);clearTimeout(deadline);reject(e)}
   });
 }
 const available=()=>native?!!native.supportsDrive():!window.YayaNative&&/^\d+[-.][a-zA-Z\d_-]+\.apps\.googleusercontent\.com$/.test(clientId)&&location.protocol==='https:';
 function notify(message){window.yayaBackupNotice?.(message)}
 function loader(){
   if(native||window.google?.accounts?.oauth2)return Promise.resolve();
   if(loaded)return loaded;
   loaded=new Promise((resolve,reject)=>{
     const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.onload=resolve;
     script.onerror=()=>{loaded=null;reject(Error('Google unavailable'))};document.head.append(script);
   });return loaded;
 }
 function authorize(){
   if(native)return bridge('driveLogin');
   if(!available())return Promise.reject(Error('OAuth not configured'));
   const start=seq;
   return new Promise((resolve,reject)=>{
     identity=google.accounts.oauth2.initTokenClient({client_id:clientId,scope,include_granted_scopes:false,
       callback:r=>{if(start!==seq||r.error||!r.access_token)return reject(Error('Permission not granted'));token=r.access_token;expires=Date.now()+Number(r.expires_in||3600)*1000;resolve()},
       error_callback:()=>reject(Error('Authorization interrupted'))});
     identity.requestAccessToken({prompt:'select_account'});
   });
 }
 async function api(path,options={}){
   if(native)return bridge('driveFile',path,options.method||'GET',options.body||'',options.headers?.['Content-Type']||'',options.headers?.['If-Match']||'');
   if(!token||Date.now()>=expires-2000)throw Error('Sign-in required');
   const session=seq;
   const res=await fetch(base+path,{...options,redirect:'error',referrerPolicy:'no-referrer',credentials:'omit',headers:{...options.headers,Authorization:'Bearer '+token}});
   if(!res.ok||session!==seq)throw Error('Drive request incomplete');
   let data;const bytes=await res.arrayBuffer();if(bytes.byteLength>1024000)throw Error('Too large');
   if(session!==seq)throw Error('Cancelled');
   data=JSON.parse(new TextDecoder().decode(bytes));return {data,etag:res.headers.get('ETag')};
 }
 const safeId=value=>{if(!/^[a-zA-Z0-9_-]{4,200}$/.test(value))throw Error('invalid file');return value};
 async function list(query,session=seq){
   let result=[],next='';
   for(let i=0;i<20;i++){
     const parms=new URLSearchParams({q:"trashed=false and 'me' in owners and "+query,spaces:'drive',fields:'nextPageToken,files(id,name,modifiedTime,parents,appProperties,size)',pageSize:'100',orderBy:'modifiedTime desc'});
     if(next)parms.set('pageToken',next);
     const {data}=await api('/drive/v3/files?'+parms.toString());check(session);result.push(...data.files);next=data.nextPageToken;
     if(!next)return result;
   }
   throw Error('Too many saves');
 }
 function pause(){
   seq++;connected=false;hint='';files.clear();active=null;pending=null;armed=false;queued=null;token='';expires=0;
   for(const w of calls.values()){clearTimeout(w.deadline);w.reject(Error('Cancelled'))}
   calls.clear();native?.driveLogout();
 }
 function logout(){const old=token;pause();if(old)window.google?.accounts?.oauth2?.revoke(old,()=>{})}
 function start(){if(!connected)throw Error('Sign-in required');armed=true;active=null}
 async function connect(){
   pause();const session=seq;
   await loader();if(session!==seq)throw Error('Cancelled');
   try{
     const auth=await authorize();check(session);
     const result=await list("name='progress.json' and appProperties has { key='app' and value='yaya-breakfast' }",session);
     check(session);
     files=new Set(result.map(f=>safeId(f.id)));
     connected=true;
     hint=typeof auth?.data?.hint==='string'?Growth.clean(auth.data.hint,80):'';
     return result.map(f=>({...f,label:f.appProperties?.name||f.name}));
   }catch(error){if(session===seq)pause();throw error}
 }
 function payload(p){
   return Growth.pack(p);
 }
 const read=file=>api('/drive/v3/files/'+safeId(file.id)+'?alt=media');
 async function inspect(file){
   const session=seq;
   if(!connected||!files.has(file.id))throw Error('Select a save from this account');
   if(Number(file.size)>512000)throw Error('Too large');
   const r=await read(file);check(session);const data=Growth.parse(r.data);
   if(file.appProperties?.kid!==data.profileId)throw Error('Wrong save');
   pending={id:file.id,profileId:data.profileId,revision:data.revision,etag:r.etag,snapshot:JSON.stringify(r.data)};
   return data;
 }
 function accept(p){if(!pending||pending.profileId!==p.profileId)throw Error('No confirmed save');active=pending;pending=null;armed=false}
 const make=(object)=>api('/drive/v3/files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(object)}).then(r=>r.data.id);
 async function create(profile){
   if(!connected)throw Error('Sign-in required');
   const p=JSON.parse(Growth.pack(profile)),session=seq;
   const others=await list("mimeType='"+folderMime+"' and name='"+rootFolder+"' and appProperties has { key='app' and value='yaya-breakfast' }");
   check(session);
   const root=others[0]?.id||await make({mimeType:folderMime,name:rootFolder,appProperties:{app:'yaya-breakfast'}});
   check(session);
   const parent=await make({mimeType:folderMime,name:p.nickname,parents:[root]});
   check(session);
   const boundary='yaya_'+Date.now().toString(36);
   const metadata=JSON.stringify({name:'progress.json',parents:[parent],mimeType:'application/json',appProperties:{app:'yaya-breakfast',kid:p.profileId,name:p.nickname}});
   const body=['--'+boundary,'Content-Type: application/json; charset=UTF-8','',metadata,'--'+boundary,'Content-Type: application/json; charset=UTF-8','',payload(p),'--'+boundary+'--'].join('\r\n');
   const {data}=await api('/upload/drive/v3/files?uploadType=multipart&fields=id',{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body});
   check(session);
   const d=await read(data);check(session);if(JSON.stringify(d.data)!==JSON.stringify(JSON.parse(payload(p))))throw Error('Verification failed');
   if(seq!==session)throw Error('Cancelled');
   active={id:data.id,profileId:p.profileId,revision:p.revision,etag:d.etag,snapshot:JSON.stringify(d.data)};armed=false;
   notify('Google Drive ✓');
 }
 async function queue(p){
   if(!active&&!armed)return;
   queued=JSON.parse(Growth.pack(p));if(writing)return;
   writing=true;const session=seq;
   try{
     while(queued&&session===seq){
       const current=queued;queued=null;
       if(armed){await create(current);continue}
       const f=active;if(!f||f.profileId!==current.profileId)throw Error('Wrong profile');
       const check=await read(f);if(session!==seq)return;
       if(JSON.stringify(check.data)!==f.snapshot||!check.etag||!f.etag||check.etag!==f.etag){
         active=null;notify('Google Drive · 请先重新核对云端存档');break;
       }
       await api('/upload/drive/v3/files/'+safeId(f.id)+'?uploadType=media&keepRevisionForever=false',{method:'PATCH',headers:{'Content-Type':'application/json; charset=UTF-8','If-Match':check.etag},body:payload(current)});
       if(session!==seq)return;
       const next=await read(f);if(session!==seq)return;if(JSON.stringify(next.data)!==JSON.stringify(JSON.parse(payload(current))))throw Error('Verification failed');
       if(active===f){f.etag=next.etag;f.revision=current.revision;f.snapshot=JSON.stringify(next.data);notify('Google Drive ✓')}
     }
   }catch{
     if(session===seq){active=null;armed=false;queued=null;notify('Google Drive · 本机已保留，请重新连接核对')}
   }finally{writing=false;if(queued&&session!==seq)void queue(queued)}
 }
 return {available,preload(){if(available())void loader().catch(()=>{})},get linked(){return connected},get hint(){return hint},get syncing(){return !!active||armed},connect,inspect,accept,pause,logout,start,create,queue};
})();



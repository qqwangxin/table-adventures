'use strict';
(()=>{
 const $=id=>document.getElementById(id),G=Growth,L=Library,F=Food,W=Words,A=BreakfastAudio,device=window.YayaNative;
 const M=MealTime,usual=()=>p[M.property('usual')],tables=()=>F.tables(p,M.active);
 const langIndex=L.langCodes.indexOf.bind(L.langCodes);
 const J=Together,txt=k=>J.text(k,p.uiLocale);
 const icons={
  trip:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3Q4 12 12 21Q20 12 12 3Z"/>',
  heart:'<path d="M12 20.5C8 17 2 13 2 8a5.3 5.3 0 0 1 10-2 5.3 5.3 0 0 1 10 2c0 5-6 9-10 12.5Z" fill="#ff7285"/><path d="M5.7 8Q6 6 8 6" stroke="#fff"/>',
  five:'<path d="M5 12V5.7a1.6 1.6 0 0 1 3.2 0V10 3.5a1.6 1.6 0 1 1 3.2 0V10 3a1.6 1.6 0 1 1 3.2 0V10 5a1.6 1.6 0 0 1 3.2 0v8l1.7-2.3C21.2 9 23 10.8 22 13l-3.4 5.6Q17 22 12 22q-7 0-7-10Z" fill="#ffc86b"/><path d="M8 14q4 0 5 3"/>',
  fist:'<path d="M4 15Q2 13 2 10V8a2.3 2.3 0 0 1 4.6 0V5.9a2.3 2.3 0 0 1 4.6 0V5a2.3 2.3 0 1 1 4.6 0v1.1a2.3 2.3 0 0 1 4.6 0v5Q23 14 20 18l-3 3H8Z" fill="#89dcd3"/><path d="M6.6 8v3M11.2 6v5m4.6-5v5m4.6 0h-6c-4 0-3 5 1 5"/>',
  back:'<path d="m14.8 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
  settings:'<path d="M4 7h5m5 0h6M4 17h9m5 0h2"/><circle cx="11.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5"/>',
  book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
  ar:'<path d="M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M6 9l6-3 6 3v6l-6 3-6-3zM6 9l6 3 6-3m-6 3v6"/>',
  mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  star:'<path d="m12 2 3.1 6.3L22 9.4l-5 4.9 1.18 6.9L12 18l-6.18 3.2L7 14.3 2 9.4l6.9-1.1z"/>',
  pig:'<circle cx="12" cy="12" r="8.6"/><ellipse cx="12" cy="14" rx="5" ry="3.2"/><path d="M10 14v.1m4 0v.1M7 5 5 1m12 4 2-4"/>',
  dog:'<path d="M4 11V2l6 5h4l6-5v9q1 10-8 10T4 11M8 12h.1M16 12h.1M11 15h2l-1 1z"/>',
  snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4M6 19l1-4-4-1m15-9-1 4 4 1"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',reload:'<path d="M19 10a8 8 0 1 0 0 6M19 4v6h-6"/>'
 };
 const node=(tag,css='',text='')=>{const e=document.createElement(tag);e.className=css;if(text!==undefined)e.textContent=text;return e};
 const icon=name=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.setAttribute('fill','none');e.setAttribute('stroke','currentColor');e.setAttribute('stroke-width','2');e.setAttribute('stroke-linejoin','round');e.setAttribute('stroke-linecap','round');e.setAttribute('aria-hidden','true');e.innerHTML=icons[name]||icons.star;return e};
 let invalidFile=false;
 const packKey='yaya.extensions.1';
 let customPacks=[];
 try{
   const raw=localStorage.getItem(packKey)||'[]';
   const parsed=JSON.parse(raw);
   if(Array.isArray(parsed))for(const pack of parsed.slice(0,8)){try{L.install(pack);customPacks.push(pack)}catch{}}
 }catch{}
 let p;
 try{p=G.read()}catch{invalidFile=true;p=G.parse({app:'yaya-breakfast',version:2,careDates:[]})}
 let film=null;
 let mode='',stage=null,guideKey=p.guide,previewing=false,atTable=false,meal=[],selection=[],page=0,spotLayout=[],tick=0,subTimeout=0;
 let openFrame=null,restoreFrame=null,gateAction=null,hold=null,nextDish=0,toastTimer=null,choiceSeq=0,lastPhoto='',photoRequest=0,skipNarration=false,shownStory=null,replayToken=0;
 let tracking=false,listenHelp=false,busy=false,rejected=new Set(),skipFood=false,bye=false,serverStatus='',arStream=null,arSession=0,contextBack=null,queuedFile=null,borrowed=false;
 const inMeal=()=>['meal','refuse','taste','done','listen'].includes(mode);
 const guide=()=>L.person(guideKey,'host');
 const local=(cn,en)=>p.uiLocale==='zh-CN'?cn:en;
 const currentCast=()=>({...p,guide:guideKey});
 const t=(key,params={})=>W.phrase(key,currentCast(),p.uiLocale,params);
 const subtitle=(key,args={})=>W.phrase(key,currentCast(),p.subtitleLocale,args);
 const skill=(s,locale=p.uiLocale)=>W.storyName(s,locale);
 const past=()=>L.earned(p).map(s=>L.view(s,p.age));
 const byFriend=(story,lang)=>W.guide({...p,guide:p.learnedBy[story?.id]||p.guide},lang);
 const last=()=>L.view(L.last(p),p.age);
 const future=()=>L.view(L.upcoming(p),p.age);
 const target=future;
 const headline=key=>L.langCodes.includes(key)?W.languages[langIndex(key)]:key;
 const panel=$('panel');
 const readName=()=>W.guide({...p,guide:guideKey},p.uiLocale);
 function flash(txt,period=2650){
   if(panel.open){
     let el=panel.querySelector('.feedback');
     if(!el){el=node('div','feedback');$('content').prepend(el)}
     el.textContent=txt;el.scrollIntoView({block:'nearest'});return;
   }
   clearTimeout(toastTimer);$('toast').textContent=txt;$('toast').hidden=false;
   toastTimer=setTimeout(()=>$('toast').hidden=true,period);
 }
 function sync(mirror=false){
   if(invalidFile){flash(t('error'));return false}
   try{G.record(p,mirror);if(mirror)window.Drive?.queue?.(p);return true}
   catch(e){if(e.message==='Stale save')latestSession();else flash(t('failed'));return false}
 }
 function latestSession(){
   window.Drive?.pause?.();A.stop();
   if(tracking||arStream)stopCamera();
   openPanel(t('file'),null,()=>{
     content(msg(local('另一个窗口已更新进度。请重新打开最新的一份。','Another window updated your progress. Reload the most recent save.')));
     $('exit').onclick=()=>location.reload();
     bar(cta('open',()=>location.reload(),'strong'));
   });
 }
 window.addEventListener('storage',event=>{
   if(event.key!==G.key||!event.newValue)return;
   try{
     const updated=G.parse(JSON.parse(event.newValue));
     if(updated.revision!==p.revision||updated.profileId!==p.profileId||updated.updatedAt!==p.updatedAt)latestSession();
   }catch{flash(t('error'))}
 });
 function syncLocale(){
   document.documentElement.lang=p.uiLocale;document.documentElement.dir=p.uiLocale==='ar'?'rtl':'ltr';
   $('words').dir=p.subtitleLocale==='ar'?'rtl':'ltr';
   $('words').lang=p.subtitleLocale;A.setFX(p.sfx&&!p.quiet);A.sceneMusic(mode,p.quiet);
 }
 function button(text,run,css='lite',image='',label=''){
   const b=node('button',css);b.type='button';
   if(image)b.append(icon(image));
   if(text)b.append(document.createTextNode(text));
   b.setAttribute('aria-label',label||text);
   b.onclick=e=>{e.stopPropagation();if(!b.isConnected||b.disabled)return;A.init();A.fx('tap');run?.()};
   return b;
 }
 const cta=(word,cb,style='sun',sym='',label='')=>button(t(word),cb,style,sym,label);
 // One forward action per scene. Keep physical left and right even in Arabic.
 function actions(primary,other){
   const rail=$('actions');
   rail.replaceChildren();
   if(other)rail.append(other);
   if(primary){
     primary.classList.add('forward');
     primary.append(icon('next'));
     rail.append(primary);
   }
 }
 const extra=(...nodes)=>$('extra').replaceChildren(...nodes.filter(Boolean));
 const top=(...nodes)=>$('right').replaceChildren(...nodes.filter(Boolean));
 function left(...nodes){
   if(p.met&&!['account','connect','trip'].includes(mode)){
     const reset=iconButton('reload','restartMeal',()=>restartMeal());
     reset.id='restart';reset.title=t('restartMeal');
     if(p.uiLocale==='zh-CN'&&['meal','water','grown','rest','done','home','garden','tray'].includes(mode)){
       reset.append('重开');reset.className='mini reset-label';
     }
     nodes.unshift(reset);
   }
   $('left').replaceChildren(...nodes.filter(Boolean));
 }
 const iconButton=(sym,label,cb)=>button('',cb,'icon',sym,t(label));
 function back(cb,word='back'){
   const el=word==='back'?iconButton('back',word,cb):cta(word,cb,'return','back');
   $('retreat').replaceChildren(el);
 }
 const hint=txt=>{$('scene-hint').textContent=txt||''};
 const label=(name,kind='lite')=>node('span',kind,name);
 function dots(current,n){
   const row=node('span','dots');
   for(let i=0;i<n;i++)row.append(node('i',i===current?'on':''));
   return row;
 }
 function timeout(fn,ms){
   const n=tick;return setTimeout(()=>{if(n===tick&&!document.hidden&&(!panel.open||mode==='grown'))fn()},ms);
 }
 function narration(key,lang,args={},scene=key,profile=p){
   profile={...profile,guide:guideKey};
   const base=W.phrase(key,profile,lang,args);
   return BreakfastNarration.compose(scene,profile,lang,args,base);
 }
 function say(key,who='host',args={},opts={}){
   const seq=tick;
   if(skipNarration||!key)return;
   const words=narration(key,p.voiceLocale,args,opts.scene);
   const privateLine=opts.personal||words.includes(p.nickname)||p.line&&words.includes(p.line)||p.decline&&words.includes(p.decline);
   const cloud=!!opts.public&&!privateLine&&!!device&&guideKey.startsWith('breakfast.');
   A.speak({words,who,lang:p.voiceLocale,rig:guide().rig,allowCloud:cloud,muted:p.quiet&&!opts.sample,delay:opts.delay??102,
     onPlay:who=>stage?.talk(who),
     onError:()=>{if(seq!==tick)return;$('words').hidden=false;if(opts.sample||!p.subtitles)flash(t('noVoice'))},
     after:()=>{if(seq===tick&&!document.hidden)opts.after?.()}});
 }
 function line(key,who='host',args={},opts={}){
   const words=subtitle(key,args);
   $('speaker').textContent=opts.noSpeaker?'':who==='parent'?t('parents'):W.guide({...p,guide:guideKey},p.subtitleLocale);
   $('line').textContent=words;
   $('words').classList.toggle('long',words.length>23);
   $('words').hidden=!p.subtitles&&!opts.force&&!p.quiet;
   $('sub').textContent=opts.sub||'';
   if(!opts.silent)say(key,who,args,opts);
 }
 function spotPos(list){
   if(list[0]?.id==='touch'){
     const m=list[0],b=$('touch-target');
     if(b){
       b.hidden=!m.ready||m.impact>=0&&m.impact<2.6;
       if(!b.hidden){
         b.style.left=Math.round(m.x)+'px';b.style.top=Math.round(m.y)+'px';
       }
     }
     return;
   }
   if(!list.length||!spotLayout.length)return;
   const width=$('game').clientWidth,height=$('game').clientHeight;
   // Measure before writing. Leave labels still during the camera's subtle idle movement.
   const half=spotLayout.map(b=>b.offsetWidth/2+9);
   for(const [i,b] of spotLayout.entries()){
     const m=list[i];if(!m)continue;
     const x=Math.round(Math.max(half[i],Math.min(width-half[i],m.x)));
     const y=Math.round(Math.max(mode==='home'?79:34,Math.min(height-80,m.y)));
     const state=m.x<-5||m.x>width+5||m.y>height+8?'hidden':'visible';
     if(!b.style.left||Math.abs(parseInt(b.style.left)-x)>2)b.style.left=x+'px';
     if(!b.style.top||Math.abs(parseInt(b.style.top)-y)>2)b.style.top=y+'px';
     if(b.style.visibility!==state)b.style.visibility=state;
   }
 }
 function tags(items){
   spotLayout=items;for(const el of items){el.style.visibility='hidden';$('spots').append(el)}
 }
 function arrows(change){
   const a=button('',()=>change(-1),'arrow before','back',t('back'));
   const b=button('',()=>change(1),'arrow after','next',t('next'));
   $('spots').append(a,b);
 }
 let anchorFound=false,awaitingHit=false,poseTimeout=0,trackingLost=false;
 function stopFeed(){
   arStream?.getTracks().forEach(tr=>{tr.onended=null;tr.stop()});
   arStream=null;$('feed').srcObject=null;$('feed').hidden=true;
 }
 function stopCamera(){
   clearTimeout(poseTimeout);anchorFound=awaitingHit=trackingLost=false;
   stopFeed();$('still').hidden=true;$('still').width=$('still').height=0;
   arSession++;
   if(tracking){
     tracking=false;delete document.documentElement.dataset.surface;
     stage.tracking(false);device?.endTracking?.();
   }

 }
 function cleanPhoto(){photoRequest++;if(lastPhoto)URL.revokeObjectURL(lastPhoto);lastPhoto='';$('photo').value='';device?.forgetPhoto()}
 function show(next,options={}){
   $('welcome')?.remove();
   cancelGreeting();
   if(['place','ar'].includes(mode)&&!['place','ar'].includes(next))stopCamera();
   if(panel.open)closePanel(false);
   film=null;tick++;busy=false;A.stop();clearTimeout(subTimeout);
   $('bottom').hidden=false;$('game').dataset.mode=mode=next;
   $('aim').hidden=true;$('bubble').hidden=true;$('toast').hidden=true;
   $('spots').replaceChildren();spotLayout=[];actions();$('retreat').replaceChildren();extra();top();left();hint('');
   $('line').textContent='';$('speaker').textContent='';$('sub').textContent='';
   syncLocale();
   // The same plate is visible from the room, including after Android Back.
   const current=inMeal()||p.pending===G.today();
   stage.show(mode,{country:J.active(),slot:M.active,guide:guide().rig,days:p.days,foods:current?p.foods:usual(),plateTaken:current?p.plateTaken:{},
     selected:selection,tray:tables().slice(page*4,page*4+4),replay:replayToken,slow:p.fast,...options});
 }
 function avatar(){
   const b=button(readName(),()=>pickGuide(true),'mini');
   const a=node('span','avatar');a.style.background='#'+guide().color;
   a.append(icon(({elara:'snow',posy:'pig',bree:'dog',pip:'dog'})[guide().rig]||'star'));b.prepend(a);b.append(icon('next'));
   return b;
 }
 function lock(){return iconButton('settings','parents',()=>gate(()=>family()))}
 function gate(cb,backTo=null){
   const a=3+Math.floor(Math.random()*5),b=4+Math.floor(Math.random()*4),result=a+b;
   openPanel(t('parents'),backTo,()=>{
     content(node('p','',local('请家长选择正确答案。','Parents, choose the correct answer.')),node('h3','',a+' + '+b+' = ?'));
     const g=node('div','chips');
     for(const n of [result,result+2,result-1].sort(()=>Math.random()-.5))g.append(button(''+n,()=>{if(n===result){cb()}else if(backTo)backTo();else closePanel()},'outline'));
     content(g);
   });
 }
 // Parents set up the device before the first character enters the story.
 // Only the OS file picker is allowed to choose an external location.
 let welcomePage=p.setupStep||0,exportSetup=false;
 function account(){
   if(p.met){home(false);return}
   window.Drive?.pause?.();
   if(!p.revision&&p.stage==='account'&&!invalidFile){
     const tag=(navigator.language||'').split('-')[0];
     const locale=L.langCodes.find(l=>l.split('-')[0]===tag)||'en-US';
     p.nickname=G.guest(locale);p.uiLocale=p.voiceLocale=p.subtitleLocale=locale;
   }
   p.stage='profile';
   show('account');$('bottom').hidden=true;
   const shell=node('section','');shell.id='welcome';shell.setAttribute('aria-labelledby','setup-title');
   document.body.append(shell);
   const locales=L.langCodes.map((k,i)=>[k,W.languages[i]]);
   function render(){
     syncLocale();
     shell.replaceChildren();
     const ribbon=node('div','setup-head'),path=node('div','trail');
     for(let i=0;i<3;i++)path.append(node('i',i<=welcomePage?'filled':''));
     ribbon.append(node('b','',t('parents')),path,node('span','',String(welcomePage+1)+' / 3'));
     const heading=node('h1','',t(['who','language','where'][welcomePage]));
     heading.id='setup-title';heading.tabIndex=-1;
     const body=node('div','setup-body'),foot=node('div','setup-foot');
     shell.append(ribbon,heading,body,foot);
     const go=n=>{
       p.setupStep=n;
       if(!sync()){p.setupStep=welcomePage;return}
       welcomePage=n;render();
     };
     const editLanguage=code=>{
       const guest=p.nickname===G.guest(p.uiLocale);
       if(!welcomePage)p.voiceLocale=p.subtitleLocale=code;
       p.uiLocale=code;if(guest)p.nickname=G.guest(code);render();
     };
     if(!welcomePage){
       const nickname=input(p.nickname===G.guest(p.uiLocale)?'':p.nickname,28);
       nickname.id='setup-name';nickname.placeholder=G.guest(p.uiLocale);nickname.dir='auto';
       nickname.oninput=()=>{p.nickname=G.clean(nickname.value,28)||G.guest(p.uiLocale)};
       const age=select([2,3,4,5].map(n=>[n,n+(p.uiLocale==='zh-CN'?' 岁':'')]),p.age,n=>p.age=Number(n));
       age.id='setup-age';
       const pair=node('div','setup-pair');pair.append(field(t('name'),nickname),field(t('age'),age));
       body.append(field(t('menuLanguage'),select(locales,p.uiLocale,editLanguage)),pair,msg(t('optional')));
       const restore=button(t('restore'),()=>gate(()=>backups(true),account),'textlink');
       if(device?.hasBackup?.())restore.prepend(icon('star'));
       foot.append(restore);
     }else{
       const prev=button(t('back'),()=>go(welcomePage-1),'textlink','back');prev.id='setup-back';foot.append(prev);
     }
     if(welcomePage===1){
       const voice=select(locales,p.voiceLocale,k=>{p.voiceLocale=k;A.stop()});
       const captions=select([['off','—'],...locales],p.subtitles?p.subtitleLocale:'off',k=>{
         p.subtitles=k!=='off';if(p.subtitles)p.subtitleLocale=k;
       });
       const pair=node('div','setup-pair equal');pair.append(field(t('voice'),voice),field(t('captions'),captions));
       const sound=toggle(t('sound'),p.sfx,v=>{p.sfx=v;syncLocale()});
       const quiet=toggle(t('muted'),p.quiet,v=>{p.quiet=v;A.stop();syncLocale()});
       const sample=button(t('sample'),()=>say('meet','host',{}, {sample:true,personal:true}),'sample','sound');
       body.append(field(t('menuLanguage'),select(locales,p.uiLocale,editLanguage)),pair,quiet,sound,sample);
     }
     if(welcomePage===2){
       const localSave=msg(t('saveHint'),'saved-here');
       localSave.prepend(node('b','',t('file')));
       const copy=toggle(t('saveCopy'),exportSetup,v=>{exportSetup=v;detail.hidden=!v});
       const detail=msg(device?.disconnectFile?local('选一个文件夹保存 JSON。持续授权后，安卓会尝试同步更新文件。','Choose a folder for the JSON. With ongoing permission, Android will try to keep that file updated.'):t('fileHint'),'small');detail.hidden=!exportSetup;
       body.append(localSave,copy,detail);
       if(window.Drive?.available())body.append(button(t('login'),()=>gate(()=>loginPage(true),account),'google-setup'));
     }
     const next=button(t(welcomePage===2?'save':'next'),()=>{
       if(invalidFile){backups(true);return}
       if(welcomePage<2){go(welcomePage+1);return}
       finishSetup();
     },'sun');
     next.id='setup-next';next.append(icon('next'));foot.append(next);
     heading.focus({preventScroll:true});
   }
   render();
   if(invalidFile)flash(t('error'),8000);
 }
 function finishSetup(){
   p.stage='guide';p.setupStep=2;
   if(!sync())return;
   pickGuide(false);
   if(exportSetup){exportSetup=false;try{writeFile()}catch{flash(t('failed'))}}
 }

 function openTable(){
   checkDay();if(panel.open)return;
   if(!p.pending){wash();return}
   meal=p.foods.slice();rejected=new Set(p.declined);dining(false);
 }
 function home(greet=true){
   refreshMeal();
   guideKey=p.guide;previewing=false;
   cleanPhoto();show('home');left(avatar());top(lock());
   tags([cta('see',garden,'tag')]);greetingButton();
   const trip=button(txt(J.active()),()=>windowTrip(J.active()),'trip-link','trip',txt('trip')+' · '+txt(J.active()));
   trip.id='travel';$('retreat').append(trip);
   extra(...gestureButtons());
   actions(cta(p.pending===G.today()?'returnMeal':'start',openTable));
   const prev=last();
   line('hello','host',{}, {silent:true,noSpeaker:true,force:true});
   if(greet){
     if(prev)say(l=>W.phrase('dayline',p,l,{skill:skill(prev,l)}),'host',{}, {personal:true,scene:'dayline'});
     else say('hello','host');
   }
 }
 let view='home',connectMeal=false;
 function windowTrip(id){
   view=id;
   show('trip',{country:id});
   const go=by=>swipe(by);
   arrows(go);back(()=>home(false));
   const automatic=button(txt('auto'),()=>selectTrip('auto'),'mini','trip');
   automatic.id='auto-trip';automatic.setAttribute('aria-pressed',J.pref==='auto'&&view===J.region()?'true':'false');
   top(automatic);
   const name=J.text(id,p.subtitleLocale);
   line(()=>name,'host',{}, {silent:true,force:true,noSpeaker:true,sub:J.text('view'+id,p.subtitleLocale)});
   say(lang=>J.text('view'+id,lang),'host',{}, {delay:460,personal:true});
   extra(dots(J.countries.indexOf(id),J.countries.length));
   actions(button(txt('here'),()=>selectTrip(view),'sun'));
 }
 function selectTrip(id){
   const saved=J.choose(id);home(false);
   if(!saved)flash(t('failed'));
 }
 function gestureButtons(active){
   return ['heart','five','fist'].map(id=>{
     const b=button('',()=>connect(id),'gesture '+id,id,txt(id));
     b.dataset.gesture=id;b.title=txt(id);
     if(active)b.setAttribute('aria-pressed',String(id===active));
     return b;
   });
 }
 function touchTarget(kind,contact){
   const ring=button('',contact,'touch-ring','',txt(kind));
   ring.id='touch-target';ring.hidden=true;ring.dataset.kind=kind;
   $('spots').append(ring);
 }
 function withEncouragement(phrase){
   const chosen=J.next(p);
   return lang=>phrase(lang)+(chosen?(['zh-CN','ja-JP'].includes(lang)?'':' ')+J.text(chosen,lang):'');
 }
 function connect(kind){
   if(busy||panel.open||!['meal','home','connect'].includes(mode))return;
   if(mode!=='connect')connectMeal=mode==='meal';
   show('connect',{atTable:connectMeal,kind,foods:connectMeal?p.foods:usual(),plateTaken:connectMeal?p.plateTaken:{}});
   const leave=()=>{if(!checkDay(true))connectMeal?dining(false):home(false)};
   back(leave,connectMeal?'returnMeal':'home');
   extra(...gestureButtons(kind));
   line(l=>J.text('ask'+kind,l),'host',{}, {force:true,personal:true});
   touchTarget(kind,()=>{
     if(mode!=='connect')return;
     $('touch-target').hidden=true;stage.contact();A.stop();
     A.fx(kind==='heart'?'bloom':kind==='five'?'pick':'hello');
     const response=l=>J.text('got'+kind,l);
     line(kind==='heart'?withEncouragement(response):response,'host',{}, {personal:true,force:true,delay:135});
   });
 }
 function pickGuide(replace=false,quiet=false){
   previewing=replace;
   const group=L.members('host'),castIndex=group.findIndex(c=>c.id===guideKey);
   show('guide',{previous:L.person(p.guide,'host').rig,cast:group.map(c=>c.rig),castIndex:Math.max(0,castIndex)});back(()=>replace?home(false):p.met?rules():account());
   arrows(swipe);
   line(l=>W.tr('meet',l,{guide:W.guide({...p,guide:guideKey},l)}),'host',{}, {public:guideKey.startsWith('breakfast.'),silent:quiet,scene:'meet',delay:360});
   actions(cta(replace?'select':'friend',selectGuide));extra(dots(castIndex,group.length));
 }
 function selectGuide(){
   const previous={guide:p.guide,met:p.met,stage:p.stage};
   p.guide=guideKey;p.met=true;
   if(!previewing)p.stage='rules';
   if(!sync(true)){Object.assign(p,previous);return}
   A.fx('hello');
   if(previewing){previewing=false;home(false)}
   else rules();
 }
 function rules(){
   show('rules');back(()=>p.welcomeSeen||p.days?garden():pickGuide(false));top(cta('skip',wash,'mini'));
   line('rules','host',{}, {public:true});
   actions(p.days?cta('hint',()=>play(future(),garden,true)):cta('dream',wish));extra(cta('table',arOpen,'lite','ar'));
 }
 function wish(){
   show('wish');back(rules);line('wish','host',{}, {public:true});
   actions(cta('wash',wash));
 }
 function wash(){
   if(!p.welcomeSeen){p.welcomeSeen=true;if(!sync(true))return}
   show('wash');back(()=>home(false),'later');
   line(p.line?()=>p.line.replaceAll('{称呼}',p.nickname):'washLine','host',{}, {personal:true,delay:314});actions(cta('washed',prepare));
 }
 function prepare(){
   show('prepare');back(wash);top(cta('skip',()=>beginMeal([]),'mini'));
   line('menu','host',{foods:usual().slice(0,3)},{personal:true});
   actions(cta('same',()=>beginMeal(usual())));
   extra(cta('photo',()=>{selection=[];openPhoto()},'lite','camera'),cta('change',()=>{selection=[];page=0;tray()},'ghost'));
 }
 function tray(announce=true){
   show('tray');back(p.pending===G.today()?()=>dining(false):prepare);top(cta('plate',()=>confirmPlate(false),'mini'));
   arrows(swipe);
   const table=tables().slice(page*4,page*4+4);
   tags(table.map(id=>button(F.name(id,p.uiLocale),()=>chooseFood(id),'item'+(selection.includes(id)?' selected':''))));
   line(l=>{
     if(!selection.length)return W.tr('pick',l);
     const names=selection.map(id=>F.name(id,l)),brief=names.slice(0,3);
     while(brief.length>1&&brief.join(' · ').length>22)brief.pop();
     return brief.join(' · ')+(names.length>brief.length?'  +'+(names.length-brief.length):'');
   },'host',{}, {silent:true,noSpeaker:true,force:true});
   $('speaker').append(dots(page,4));
   if(announce)say('pick','host',{}, {public:true});
   actions(cta(selection.length?'ready':'skip',()=>beginMeal(selection)),cta('more',()=>foodLibrary(false),'lite'));
 }
 function chooseFood(id){
   if(!F.byId.has(id))return;
   const i=selection.indexOf(id);
   if(i>=0)selection.splice(i,1);
   else if(selection.length<8)selection.push(id);
   else{flash(local('这一盘可以放 8 样。','Up to eight foods.'));return}
   if(mode==='tray'&&!panel.open){tray(false);if(i<0)say(l=>F.name(id,l)+(l==='ja-JP'?'。':l==='hi-IN'?'।':'.'),'host',{foods:[id]},{scene:'picked',personal:true})}
   A.fx(i<0?'pick':'unpick');
 }
 function openPhoto(){
   if(mode!=='tray')show('photo');
   back(prepare);
   line('pickphoto','host',{}, {silent:true,noSpeaker:true});
   actions(cta('photo',()=>$('photo').click(),'sun','camera'),cta('change',()=>tray(),'lite'));
   $('photo').click();
 }
 $('photo').onchange=()=>{
   const file=$('photo').files?.[0];if(!file)return;
   if(!/^image\/(jpeg|jpg|png|webp|heic|heif|avif)$/i.test(file.type)||file.size===0||file.size>20*1024*1024){flash(t('error'));cleanPhoto();return}
   if(lastPhoto)URL.revokeObjectURL(lastPhoto);lastPhoto=URL.createObjectURL(file);
   confirmPlate(true);
 };
 $('photo').oncancel=()=>{if(!panel.open&&mode==='photo')prepare()};
 function restartMeal(previous=null){
   openPanel(t('restartMeal'),previous,()=>{
     content(msg(t('restartInfo'),'message'));
     bar(cta('repick',()=>{
       // Persist the empty plate before changing the active scene. A stale or
       // full store must not discard a meal from this or another window.
       const day=G.today();
       const fresh={...p,mealSlot:M.active,pending:'',waterReady:'',foods:[],plateTaken:{},declined:[],
         rerun:p.careDates.includes(day)?day:'',welcomeSeen:true};
       if(invalidFile){flash(t('error'));return}
       try{G.record(fresh)}catch(e){
         if(e.message==='Stale save')latestSession();else flash(t('failed'));
         return;
       }
       p=fresh;guideKey=p.guide;previewing=false;
       stage.cancelBite();device?.cancelIdentify?.();cleanPhoto();
       meal=[];selection=[];rejected.clear();nextDish=page=0;listenHelp=false;
       tray();
     },'strong','reload'));
   });
 }
 function beginMeal(ids){
   cleanPhoto();meal=ids.slice();p.mealSlot=M.active;
   p.rerun=p.careDates.includes(G.today())?G.today():'';
   if(meal.length)p[M.property('usual')]=meal.slice();p.foods=meal.slice();
   if(p.pending!==G.today()){rejected.clear();p.plateTaken={}}
   p.declined=Array.from(rejected);nextDish=0;p.pending=G.today();p.waterReady='';if(!sync())return;
   dining(true);
 }
 const hasFood=id=>meal.includes(id)&&F.remaining(id,p.plateTaken[id])>0;
 const available=id=>hasFood(id)&&!rejected.has(id);
 const emptyPlate=()=>meal.length>0&&!meal.some(hasFood);
 function mealActions(){
   const any=meal.some(available);
   const done=cta('done',finishPrompt,any?'ghost':'sun');
   if(!any)actions(done);
   else actions(cta('bite',()=>{
     const order=meal.slice(nextDish).concat(meal.slice(0,nextDish));
     taste(order.find(available));
   }),done);
   extra(any?cta('help',()=>pickTaste(true),'lite'):cta('see',arOpen,'lite'),any&&cta('story',()=>pickTaste(false),'lite','book'),gestureButtons()[0]);
 }
 // A preview uses the same choice as Growth.highFive, even when the next
 // milestone is several breakfasts away. An already cared-for day is a rerun.
 function previewButton(){
   const button=cta('prizePeek',previewReward,'sun','star');
   button.id='prize-peek';$('spots').append(button);
 }
 function previewReward(){
   if(checkDay())return;
   const saved=p.careDates.includes(G.today());
   const s=saved?last():future();
   if(!s)return;
   const resume=()=>{if(!checkDay())dining(false)};
   show('collection',{story:s,days:p.days+(saved?0:1)});
   hint(t('previewOnly')+(p.uiLocale==='zh-CN'?' · '+skill(s):''));
   back(resume,'returnMeal');
   const help=t(saved?'previewPast':'previewCare');
   const watch=()=>startStory(s,false,help);
   watch();
   actions(cta('again',watch));
 }
 function taken(id,count){
   if(mode!=='meal'||!hasFood(id)||count!==(p.plateTaken[id]||0)+1)return;
   p.plateTaken[id]=count;
   nextDish=(meal.indexOf(id)+1)%meal.length;
   if(!sync())return;
   if(!meal.some(available))mealActions();
 }
 function dining(welcome=false){
   show('meal');
   back(()=>home(false),'home');
   left(cta('change',()=>{selection=meal.slice();page=0;tray(false)},'mini'));
   top(cta('table',arOpen,'mini','ar'),iconButton(p.quiet?'mute':'sound','muted',toggleQuiet));
   const args={foods:meal.filter(available).slice(0,3)};
   const greeting=emptyPlate()?'myPlateEmpty':welcome&&args.foods.length?'together':welcome?'empty':'slow';
   line(greeting,'host',args,{silent:!welcome,personal:true,sub:args.foods.length?t('hintMeal'):''});
   mealActions();previewButton();greetingButton();
 }
 function toggleQuiet(){p.quiet=!p.quiet;if(!sync(false))return;A.stop();dining(false)}
 function taste(id){
   cancelGreeting();
   if(busy||!available(id)||checkDay())return;
   if(mode!=='meal')dining(false);
   busy=true;stage.pointAt(id);
   function demonstrate(){
      if(!['meal','taste'].includes(mode)||document.hidden||panel.open)return;
      if(!available(id)||!stage.bite(id)){busy=false;return}
      if(!A.talking)line('slow','host',{}, {silent:true});
      timeout(()=>{
         busy=false;
         if(mode==='meal'&&emptyPlate())line('myPlateEmpty','host',{}, {public:true,silent:A.talking});
      },3000);
   }
   // A tap during the welcome moves the character, but does not replace the
   // paragraph in progress or schedule a second bite when the paragraph ends.
   if(A.talking)demonstrate();
   else line('try','host',{foods:[id]},{personal:true,after:demonstrate});
 }
 function refusal(id){
   if(rejected.has(id)){flash(t('respect'));return}
   show('refuse');previewButton();back(()=>dining(false));stage.pointAt(id);
   const story=p.decline?l=>p.decline.replaceAll('{称呼}',p.nickname).replaceAll('{食物}',F.name(id,l)):'refuse';
   line(story,'host',{foods:[id]}, {personal:true});
   const decline=()=>{
     rejected.add(id);p.declined=Array.from(rejected);if(!sync())return;dining(false);line('respect','host',{}, {public:true});
   };
   actions(cta('look',()=>{dining(false);taste(id)}),cta('decline',decline,'ghost'));
   extra(cta('story',()=>fact(id),'lite','book'),cta('done',finishPrompt,'lite'));
 }
 function fact(id){
   show('taste');previewButton();back(()=>dining(false),'returnMeal');stage.pointAt(id);
   line(l=>F.fact(id,l),'host',{foods:[id]},{scene:'food',personal:true});
   actions(cta('bite',()=>taste(id)));
   extra(cta('decline',()=>{rejected.add(id);p.declined=Array.from(rejected);if(!sync())return;dining(false);line('respect','host')},'lite'));
 }
 function pickTaste(help){
   const allowed=meal.filter(available);
   if(!allowed.length)return;
   if(allowed.length===1){help?refusal(allowed[0]):fact(allowed[0]);return}
   listenHelp=help;show('listen');back(()=>dining(false),'returnMeal');
   line(help?'help':'helpMeal','parent',{}, {silent:true,force:true});
   $('spots').append(...allowed.map(f=>button(F.name(f,p.uiLocale),()=>help?refusal(f):fact(f),'item')));

 }
 function finishPrompt(spoken=false){
   show('done');back(()=>dining(false),'moremeal');
   stage.greet();
   if(spoken===true)line(l=>l==='zh-CN'?p.nickname+'，听见啦，你吃好了！要和家人一起收好餐盘吗？':
     l==='en-US'?'I heard you, '+p.nickname+'! All done? Shall we clear the plate together?':W.phrase('stop',p,l),
     'host',{}, {personal:true,force:true,sub:local('请家长确认','Parent confirmation')});
   else line('stop','host',{}, {public:true});
   actions(cta('finish',closeMeal));
 }
 function closeMeal(){
   if(checkDay())return;
   const day=G.today();p.pending='';p.foods=[];meal=[];
   p.waterReady=p.careDates.includes(day)&&p.rerun!==day?'':day;p.declined=[];rejected.clear();if(!sync(true))return;
   if(p.waterReady)water();else rest(true);
 }
 function water(){
   show('water');back(()=>home(false));line(p.rerun===G.today()?'waterAgain':'thirst','host',{}, {public:true});
   touchTarget('five',highFive);
   actions(cta('water',highFive),cta('quiet',()=>rest(false),'ghost'));
 }
 function highFive(){
   if(mode!=='water'||checkDay()||p.waterReady!==G.today()||busy)return;
   busy=true;
   const replay=p.rerun===G.today()&&p.careDates.includes(G.today());
   try{
     if(replay){
       // A replay is visual only. Never edit careDates or issue another skill.
       const done={...p,waterReady:'',rerun:''};G.record(done);p=done;
     }else{
       if(!G.highFive(p)){rest(true);return}
       window.Drive?.queue?.(p);
     }
   }catch(e){if(e.message==='Stale save')latestSession();else flash(t('failed'));busy=false;return}
   show('grown');back(()=>rest(false),'quietEnd');
   A.fx('pick');timeout(()=>A.fx('bloom'),1200);
   const prize=last();
   const grown=l=>W.tr('grew',l,{skill:skill(prize,l)});
   line(replay?'already':grown,'host',{}, {public:true,delay:1376,scene:replay?'already':'grown',sub:t('hint')+'  ·  '+skill(future())});
   timeout(()=>{actions(cta('play',()=>play(prize,()=>rest(true))));top(cta('table',arOpen,'mini','ar'))},1375);
 }
 function rest(already=false){
   show('rest');back(()=>home(false),'home');top(cta('table',arOpen,'mini','ar'));
   line(already?'already':'rest','host',{}, {public:true});
   if(p.days)actions(cta('play',()=>play(last())));
 }
 function garden(){
   show('garden');back(()=>home(false));
   top(cta('table',arOpen,'mini','ar'));
   const n=target();
   const calendar=t('days')+(n?'　·　'+t('hint')+'  '+skill(n):'');
   line(l=>p.days===0?W.phrase('rules',currentCast(),l):l==='zh-CN'?'我还记得'+skill(last(),l)+'。下一次，我想试试'+skill(n,l)+'！':W.tr('pickWish',l),'host',{}, {scene:'garden',sub:calendar});
   actions(p.waterReady===G.today()?cta('water',water):p.days?cta('play',()=>play(last())):cta('start',wash),null);
   extra(p.days&&cta('book',()=>showShelf(),'ghost','book'),cta('again',rules,'lite','reload'));
 }
 let returnPlay=garden,arReturn=garden,arObject=null,arFromMeal=false;
 let bookPage=null;
 function showShelf(desired=null,turn=1){
   const entries=past();
   if(!entries.length){garden();return}
   const page=entries.find(s=>s.id===desired?.id)||entries.at(-1);
   bookPage=page;
   show('memory',{gift:page,turn});
   back(garden,'close');top(cta('table',arOpen,'mini','ar'));
   if(entries.length>1)arrows(swipe);
   A.fx('book');
   line(l=>byFriend(page,l)+'  ·  '+W.storyName(page,l),'host',{}, {force:true,scene:'shelf',sub:t('book')+'　·　'+t('days')});
   actions(cta('play',playFromShelf));
 }
 function playFromShelf(){
   const s=bookPage;
   if(s)play(s,()=>showShelf(s));
 }
 function play(s,returnTo=garden,display=false,silent=false){
   if(!s)return;
   shownStory=s;returnPlay=returnTo;
   show(display?'collection':'play',{story:s});
   back(returnTo,'close');top(!display&&cta('table',arOpen,'mini','ar'));
   const items=past();
   if(items.length>1&&!display)arrows(swipe);
   if(p.uiLocale==='zh-CN')hint(skill(s));
   startStory(s,silent);
   actions(cta('again',()=>startStory(s)));
   if(!display)extra(button(t('hint')+'  ·  '+skill(target()),()=>wishHint(),'lite'));
 }
 // One narration per performance. Captions and sound cues are driven by
 // rendered scene time, not independent wall-clock timers.
 function startStory(s,silent=false,preview=''){
   stage.replay();
   film={s,preview,silent,beat:-1,lines:RewardStories.lines(s,p.subtitleLocale,currentCast())};
   if(!silent)say(l=>W.storyWords(s,l,currentCast()),s.speakerSlot,{story:s},{scene:'story',public:s.id.startsWith('breakfast.')});
   storyFrame(0);
 }
 function storyFrame(elapsed){
   if(!film)return;
   const {s,lines,preview,silent}=film;
   const beat=ToyShow.beat(elapsed);
   if(beat===film.beat)return;
   film.beat=beat;
   if(beat===4){
     if(!preview&&p.uiLocale==='zh-CN')$('sub').textContent=W.personalize(s.play,currentCast(),'zh-CN');
     return;
   }
   line(()=>lines[beat],s.speakerSlot,{}, {silent:true,sub:preview});
   if(!silent){
     if(beat===1)A.cue(s.motion);
     else A.fx(beat===0?'pick':beat===3?'bloom':s.motion==='duck'?'duck':s.motion==='read'||s.motion==='book'?'book':'note');
   }
 }
 function wishHint(){
   film=null;
   const next=target();
   stage.hint(next);A.fx('note');
   const message=l=>l==='zh-CN'?'我想学'+skill(next,l)+'。下次见面，我们再一起学本领吧！':W.tr('hint',l)+' '+skill(next,l);
   line(message,'host',{}, {scene:'hint',sub:skill(next)});
 }
 function arOpen(){
   const at=mode,originalStory=shownStory,previousReturn=returnPlay;
   const returns={memory:()=>showShelf(bookPage),home:()=>home(false),garden,rest:()=>rest(),meal:()=>dining(false),grown:()=>rest(true),rules,wish,play:()=>play(originalStory,previousReturn,false,true)};
   arFromMeal=at==='meal';arReturn=returns[at]||garden;arObject=at==='play'?shownStory:at==='memory'?bookPage:null;
   if(device?.beginTracking){
     openPanel(t('table'),null,()=>{
       content(node('p','message',local('家长拿稳手机。请先咽下嘴里的食物，再在餐盘旁找一块空位。','Pause eating. Hold the phone and find a clear space beside the plate.')));
       row(t('tracking'),'ARCore · '+t('trackNote'),()=>{closePanel(false);launchTracking()});
       row(t('camera'),t('stillNote'),()=>{closePanel(false);camera()});
     });
   }else camera();
 }
 function reticle(state,u=.5,v=.57){
   const aim=$('aim');
   aim.hidden=false;aim.dataset.hit=state;
   aim.style.left=(100*u)+'%';aim.style.top=(100*v)+'%';
   $('scene-hint').dataset.hit=state;
   hint(t(({scan:'scanTable',pending:'checking',miss:'missed',ready:'surfaceReady',lost:'surfaceLost',still:'camera'})[state]));
 }
 function placeTarget(coords){
   if(mode!=='place'||panel.open)return;
   const box=$('stage').getBoundingClientRect();
   if(!box.width||!box.height)return;
   const u=coords?(coords.x-box.left)/box.width:.5,v=coords?(coords.y-box.top)/box.height:.57;
   if(u<0||v<0||u>1||v>1)return;
   if(tracking){
     awaitingHit=true;reticle('pending',u,v);
     device.locate(u,v);
     return;
   }
   // An untracked live video makes a model look stuck to the phone. Instead
   // retain only this in-memory frame, with exactly the same cover crop.
   const feed=$('feed'),still=$('still');
   if(!arStream||feed.readyState<2||!feed.videoWidth){flash(t('checking'),900);return}
   still.width=feed.videoWidth;still.height=feed.videoHeight;
   try{still.getContext('2d').drawImage(feed,0,0)}
   catch{flash(t('cameraOff'));return}
   still.hidden=false;stopFeed();
   placeStory(arObject);
   stage.placeAt({x:box.left+box.width*u,y:box.top+box.height*v});
   A.fx('pick');
 }
 function launchTracking(reset=false){
   clearTimeout(poseTimeout);anchorFound=awaitingHit=trackingLost=false;
   if(!reset){
     tracking=true;arSession++;stage.tracking(true);
     document.documentElement.dataset.surface='tracked';
   }else{stage.updatePose(null);device.relocate()}
   show('place',{story:null});reticle('scan');
   back(returnFromAR,'close');top(cta('camera',()=>{stopCamera();camera()},'mini'));
   line('tapTable','parent',{}, {force:true,noSpeaker:true});
   actions(cta('place',()=>placeTarget()));
   if(!reset)device.beginTracking(arSession);
 }
 function hideAnchor(){
   clearTimeout(poseTimeout);stage.updatePose(null);
   if(mode==='ar'){trackingLost=true;reticle('lost');A.stop()}
 }
 window.yayaTracking=(id,code,mat)=>{
   if(!tracking||id!==arSession||!['ar','place'].includes(mode))return;
   if(code==='fallback'){
     stopCamera();camera(true);return;
   }
   if(code==='reset'){launchTracking(true);return}
   if(code==='lost'){hideAnchor();return}
   if(mode==='place'){
     if(['scan','ready','miss'].includes(code)){
       if(code==='miss')awaitingHit=false;
       reticle(code);return;
     }
     // A queued pose from a previous placement must never pin a new scene.
     if(code==='found'&&awaitingHit)anchorFound=true;
   }
   if(code!=='pose'||!anchorFound||document.hidden||(mode==='place'&&panel.open))return;
   if(!stage.updatePose(mat)){hideAnchor();return}
   clearTimeout(poseTimeout);
   poseTimeout=setTimeout(hideAnchor,1000);
   if(mode==='place'){
     awaitingHit=false;placeStory(arObject);flash(t('placed'),1900);A.fx('pick');
   }
   if(trackingLost){trackingLost=false;hint('')}
   $('aim').hidden=true;
 };
 async function camera(fallback=false){
   const n=++arSession;
   A.stop();show('place',{story:null});reticle('still');
   if(fallback)hint(t('arUnavailable')+' · '+t('camera'));
   back(returnFromAR,'close');
   if(device?.beginTracking)top(cta('tracking',()=>{stopCamera();launchTracking()},'mini'));
   line('stillNote','parent',{}, {force:true,noSpeaker:true});
   const capture=cta('place',()=>placeTarget());
   capture.disabled=true;actions(capture);
   try{
     const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});
     if(n!==arSession||mode!=='place'){stream.getTracks().forEach(tr=>tr.stop());return}
     arStream=stream;$('feed').srcObject=stream;$('feed').hidden=false;
     stream.getVideoTracks()[0].onended=()=>{if(n===arSession)returnFromAR()};
     await $('feed').play();
     if(n===arSession)capture.disabled=false;
   }catch{
     if(n!==arSession||mode!=='place')return;
     stopCamera();arReturn();flash(t('cameraOff'));
   }
 }
 function returnFromAR(){stopCamera();arReturn()}
 function placeStory(s=null){
   arObject=s;show('ar',{story:s});
   back(returnFromAR,arFromMeal?'returnMeal':'close');
   if(tracking){
     top(cta('againPlace',()=>launchTracking(true),'mini'));
     if(trackingLost)reticle('lost');
   }else{
     hint(t('camera'));top(cta('retake',()=>{stopCamera();camera()},'mini','camera'));
   }
   const stories=past();if(stories.length)arrows(cycleAR);
   if(s){
     startStory(s);
     actions(cta('again',()=>startStory(s)));
     extra(cta('hint',wishHint,'ghost'));
   }else line('bookReady','host',{}, {scene:'table'});
   if(!s)actions(stories.length?cta('play',()=>placeStory(last())):cta('see',()=>{stage.wave();stage.replay();say('bookReady','host')}));
 }
 function cycleAR(by){
   const list=past();if(list.length){const i=list.findIndex(s=>s.id===arObject?.id);placeStory(list[(i<0?(by<0?list.length-1:0):(i+by+list.length)%list.length)])}
 }
 function swipe(by){
   if(panel.open)return;
   const rotate=(list,id)=>list[(list.findIndex(c=>c.id===id)+by+list.length)%list.length]?.id;
   if(mode==='trip')windowTrip(J.countries[(J.countries.indexOf(view)+by+J.countries.length)%J.countries.length]);
   else if(mode==='guide'){guideKey=rotate(L.members('host'),guideKey);pickGuide(previewing)}
   else if(mode==='tray'){page=(page+by+4)%4;tray(false)}
   else if(mode==='memory'){const list=past();showShelf(L.live(rotate(list,bookPage.id)),by);return}
   else if(mode==='play'){const list=past();if(list.length)play(list.find(s=>s.id===rotate(list,shownStory.id)),returnPlay)}
   else return;
   A.fx('turn');
 }
 function tap(action,long,coords){
   if(panel.open||!stage)return;
   if(mode==='connect'||mode==='trip')return;
   const [type,id]=action.split(':');
   if(mode==='place'){placeTarget(coords);return}
   if(mode==='ar'&&trackingLost){flash(t('surfaceLost'));return}
   if(mode==='ar'&&!tracking&&!type){stage.placeAt(coords);A.fx('pick');return}
   if(film){stage.wave();A.fx('pick');return}
   if(['ar','play'].includes(mode)&&type==='host'){answerHello();return}
   if(['play','ar','collection'].includes(mode)){
     const story=mode==='ar'?arObject:shownStory;
     if(story)startStory(story);else{stage.wave();A.fx('pick')}
     return;
   }
   if(mode==='memory'&&action==='keepsake'){playFromShelf();return}
   if(mode==='guide'&&action==='host'){selectGuide();return}
   if(mode==='tray'&&type==='pick'){chooseFood(id);return}
   if(inMeal()&&type==='food'){
     if(!hasFood(id))return;
     if(rejected.has(id)){flash(t('respect'));return}
     if(mode==='listen'&&!listenHelp)fact(id);else if(long||mode==='listen')refusal(id);else if(mode==='meal')taste(id);return;
   }
   if(action==='dream'&&mode==='wish'){stage.wave();stage.flip();say('wish','host');A.fx('ski');return}
   if(action==='host'&&mode==='water'){highFive();return}
   if(mode==='home'&&(action==='plate'||type==='food')){openTable();return}
   if(mode==='home'&&action==='journal'){garden();return}
   if(mode==='wash'&&(action==='plate'||type==='food')){prepare();return}
   if(action==='host'&&['home','meal'].includes(mode)){answerHello();return}
   if(action==='host'){
     stage.wave();
     if(A.talking||busy)return;
     say(inMeal()?'slow':'hello','host');
     A.fx('hello');return;
   }
   if(action==='duck'){
     if(A.talking){stage.wave();return}
     stage.flip();A.fx(action==='duck'?'duck':'jump');
   }
 }
 function openPanel(title,prev,draw){
   cancelGreeting();
   choiceSeq++;A.stop();busy=false;
   if(!panel.open)panel.showModal();
   $('heading').textContent=title;
   $('prev').hidden=!prev;$('prev').replaceChildren(icon('back'));$('prev').onclick=prev;
   $('prev').setAttribute('aria-label',t('back'));
   if(prev)panel.querySelector('header').append($('exit'));
   else panel.querySelector('footer').prepend($('exit'));
   $('exit').setAttribute('aria-label',t('close'));
   $('exit').replaceChildren(icon('x'));$('exit').onclick=()=>{if(!p.met)window.Drive?.pause?.();closePanel()};
   $('content').replaceChildren();$('bar').replaceChildren();
   draw();$('content').scrollTop=0;
 }
 function closePanel(stop=true){
   choiceSeq++;
   if(stop){A.stop();busy=false}
   panel.close();
   if(lastPhoto)cleanPhoto();
 }
 panel.oncancel=e=>{e.preventDefault();if(!$('prev').hidden)$('prev').click();else $('exit').click()};
 const content=(...els)=>$('content').append(...els.filter(Boolean));
 const bar=(...els)=>$('bar').replaceChildren(...els.filter(Boolean));
 const heading=key=>node('h3','',t(key));
 const msg=(s,css='')=>node('p',css,s);
 function row(s,desc,fn,container=$('content')){
   const b=button(s,fn,'row');
   b.append(label(desc,'desc'));container.append(b);return b;
 }
 function field(title,el){const tag=node('label');tag.append(node('span','',title),el);return tag}
 function input(value,max=32,area=false){
   const el=node(area?'textarea':'input');el.value=value||'';el.maxLength=max;el.autocomplete='off';
   if(area)el.rows=3;return el;
 }
 function select(items,value,fn){
   const el=node('select');for(const [k,l] of items){const choice=node('option','',l);choice.value=k;el.append(choice)}
   el.value=value;el.onchange=()=>fn?.(el.value);return el;
 }
 function toggle(title,value,change){
   const el=node('input');el.type='checkbox';el.checked=value;el.onchange=()=>change(el.checked);
   const lbl=field(title,el);lbl.className='switch';return lbl;
 }
 function profile(first=false){
   openPanel(t('profile'),first?account:family,()=>{
     const name=input(first&&p.nickname===G.guest(p.uiLocale)?'':p.nickname,28),age=select([2,3,4,5].map(n=>[n,n+(p.uiLocale==='zh-CN'?' 岁':'')]),p.age);
     name.placeholder=G.guest(p.uiLocale);
     const interest=select(['swim','drive','animals','outdoors'].map(k=>[k,t(k)]),p.interest);
     const col=node('div','cols');col.append(field(t('name'),name),field(t('age'),age));
     content(col,field(t('interest'),interest));
     row(t('language'),headline(p.voiceLocale),()=>language(first,()=>profile(first)));
     if(first)content(msg(t('warn')));
     bar(button(t('sample'),()=>say(l=>narration('together',l,{foods:usual().slice(0,3)},'together',{...p,nickname:G.clean(name.value,28)||p.nickname}),'host',{}, {personal:true,sample:true}),'solid','sound'),
       cta(first?'next':'save',()=>{
         p.nickname=G.clean(name.value,28)||G.guest(p.uiLocale);p.age=Number(age.value);p.interest=interest.value;
         p.stage=first?'guide':p.stage;
         if(invalidFile){backups(true);return}
         if(!sync(!first))return;if(first){closePanel();pickGuide(false)}else family();
       },'strong'));
   });
 }
 function cloudSettings(){
   const description=()=>device.cloudVoiceEnabled?.()?local('已启用通用台词','Enabled for public lines'):local('密钥与试听','API key & test');
   const item=row(local('OpenAI 语音与识别','OpenAI voice & vision'),description(),()=>{A.stop();device.configure()});
   window.yayaVoiceSaved=()=>{if(item.isConnected)item.querySelector('.desc').textContent=description()};
 }
 if(!device)window.speechSynthesis?.addEventListener?.('voiceschanged',()=>window.yayaVoicesChanged?.());
 function language(first=false,prev=null){
   const backTo=prev||(first?account:family);
   openPanel(t('language'),backTo,()=>{
     const list=L.langCodes.map((code,i)=>[code,W.languages[i]]);
     const example=select([['hello',local('打招呼','Greeting')],['story',local('小故事','Short story')],['meal',local('一起开饭','Meal together')]],'hello',()=>A.stop());
     const ui=select(list,p.uiLocale,v=>{A.stop();speech.value=v;captions.value=v;refresh()});
     const speech=select(list,p.voiceLocale),captions=select(list,p.subtitleLocale);
     const timbre=select([],''),draft=new Map(),hint=msg('','message');
     const refresh=()=>{
       const lang=speech.value,all=A.options(lang),chosen=draft.get(lang)??A.selection(lang);
       timbre.replaceChildren(new Option(t('preferFemale'),''));
       for(const name of all)timbre.append(new Option(name,name));
       timbre.value=all.includes(chosen)?chosen:'';
       hint.textContent=all.length
         ?local('当前音色为 ','Selected voice · ')+(timbre.value||all[0])+local('。部分设备不标男女声，可以逐个试听。','. Try another voice if the label is unclear.')
         :local('尚未检测到可选本机语音。请检查语音包，或稍后再试。','No local voice detected yet. Check installed voices or try again.');
       if(['zh-CN','en-US'].includes(lang)&&device?.offlineState){
         const state=device.offlineLocale?.(lang)??device.offlineState();
         if(state==='error')hint.textContent+=local(' 离线语音包启动失败，已切换到系统语音。请检查可用存储空间并重启。',' Offline voices unavailable. Using system voices. Check free space and restart.');
         if(state==='loading')hint.textContent+=local(' 正在准备离线声音。首次试听请稍等。',' Preparing offline voices. The first preview may take a moment.');
         if(state==='ready'&&/^(Melo|Kitten) · /.test(timbre.value||all[0])){
           hint.textContent=lang==='zh-CN'
             ?local('离线普通话女声。暖暖自然，轻声故事慢一些，小芽更轻快。','Offline Mandarin · One voice with three styles. Warm, slower storytelling or playful.')
             :local('离线英语。Pip 像小伙伴，Willow 柔和，Daisy 轻快。','Offline English · Pip is playful, Willow gentle and Daisy bright.');
           if(device.cloudVoiceEnabled?.())hint.textContent+=local(' 试听用本机。游戏的通用台词已启用 OpenAI。',' Preview is local. Public game lines use OpenAI.');
         }
       }
     };
     timbre.onchange=()=>{A.stop();draft.set(speech.value,timbre.value);refresh()};
     speech.onchange=()=>{A.stop();refresh()};
     window.yayaVoicesChanged=()=>{if(timbre.isConnected)refresh()};
     refresh();
     let yes=p.subtitles,english=p.english,sfx=p.sfx,music=A.musicEnabled;
     content(field(t('menuLanguage'),ui),field(t('voice'),speech),field(t('timbre'),timbre),hint,field(t('captions'),captions),
       field(local('试听内容','Preview line'),example),toggle(t('captions'),p.subtitles,b=>yes=b),toggle(local('每餐顺带一个英语词','One English word'),p.english,b=>english=b),
       toggle(t('sound'),p.sfx,b=>sfx=b),toggle(t('music'),music,b=>music=b),msg(t('languageTip')));
     if(device){
       row(t('audio'),'Android',()=>first?gate(()=>{language(true);device.voiceSettings()},()=>language(true)):device.voiceSettings());
       if(p.met&&device.configure)cloudSettings();
     }else content(msg(local('使用浏览器已安装的本机语音。没有相应声音时保留字幕。','Installed browser voices only. Subtitles remain if missing.')));
     bar(button(t('sample'),()=>{
       const l=speech.value,cast=currentCast(),name=cast.nickname||p.nickname;
       let words;
       if(example.value==='hello')words=M.hello(cast,l);
       else if(example.value==='story'&&l==='zh-CN')words='早上好，'+name+'！今天想和我一起学滑雪吗？';
       else if(example.value==='story'&&l==='en-US')words="Good morning, "+name+"! It's "+W.guide(cast,l)+"! I saved you a seat. Shall we learn to ski together?";
       else if(example.value==='story')words=narration('rules',l);
       else words=narration('together',l,{foods:usual().slice(0,3)},'together',{...p,english});
       A.speak({words,lang:l,voice:timbre.value,rig:guide().rig,onPlay:x=>stage.talk(x),onError:()=>flash(W.tr('noVoice',l))});
     },'solid','sound'),cta('save',()=>{
       for(const [lang,name] of draft)if(!A.remember(lang,name)){flash(t('error'));return}
       A.setMusic(music);
       Object.assign(p,{uiLocale:ui.value,voiceLocale:speech.value,subtitleLocale:captions.value,subtitles:yes,english,sfx});syncLocale();
       if(sync(p.met))backTo();
     },'strong'));
   });
 }
 function scripts(){
   openPanel(t('daily'),family,()=>{
     const welcome=input(p.line,160,true),decline=input(p.decline,120,true);
     const locale=p.voiceLocale;
     const preview=msg('','message');
     preview.lang=locale;preview.dir=locale==='ar'?'rtl':'ltr';
     const examples=[
       [t('ready'),'host',()=>narration('together',locale,{foods:usual().slice(0,3)})],
       [t('visit'),'host',()=>narration('rules',locale)],
       [t('wash'),'host',()=>welcome.value.trim()||welcome.placeholder],
       [t('help')+' · '+F.name('egg',p.uiLocale),'host',()=>decline.value.trim()||decline.placeholder],
       [t('water'),'host',()=>narration('thirst',locale)],
       ...[5,14].map(n=>{
         const s=L.view(L.live(L.route[n-1]),p.age);
         return [skill(s),s.speakerSlot,()=>narration(l=>W.storyWords(s,l,currentCast()),locale,{story:s},'story')];
       })
     ];
     function refresh(){
       const [,who,script]=examples[Number(scene.value)];
       const txt=script().replaceAll('{称呼}',p.nickname).replaceAll('{食物}',F.name('egg',locale));
       preview.textContent=txt;return {who,txt};
     }
     function chooseScene(index){
       A.stop();scene.value=String(index);refresh();
     }
     const scene=select(examples.map(([title],i)=>[String(i),title]),'0',chooseScene);
     welcome.oninput=()=>chooseScene(2);decline.oninput=()=>chooseScene(3);
     content(field(local('整段试听','Listen to a full scene'),scene),preview);
     refresh();
     welcome.placeholder=narration('washLine',p.voiceLocale);
     decline.placeholder=narration('refuse',p.voiceLocale,{foods:['egg']});
     content(field(t('wash'),welcome),field(t('help'),decline),msg(local('可用 {称呼} 和 {食物}。留空就用内置句子。自编句只用设备语音，留在本机。','Use {称呼} and {食物}. Blank uses the default. Custom lines stay on this device and use installed voices.')));
     bar(cta('sample',()=>{
          const {who,txt}=refresh();
          say(()=>txt,who,{}, {sample:true,personal:true});
        },'solid','sound'),
        cta('save',()=>{p.line=G.clean(welcome.value,160);p.decline=G.clean(decline.value,120);if(sync(true))family()},'strong'));
   });
 }
 let listenSeq=0,listenToken=0,listenTimer=null;
 const greetingMode=()=>device?.greetingMode?.()||'unavailable';
 const micEnabled=()=>['en-US','zh-CN'].includes(greetingMode());
 const hiTitle=()=>local('语音打招呼','Voice greetings');
 const micCaption=()=>greetingMode()==='en-US'?'Hi!':local('打招呼','Say hi');
 function greetingButton(){
   const control=button(micEnabled()?micCaption():'Hi!',()=>micEnabled()?listenHello():answerHello(),'mini',micEnabled()?'mic':'',micEnabled()?hiTitle():local('打招呼','Say hi'));
   control.id='say-hi';$('spots').append(control);
 }
 function cancelGreeting(){
   if(!listenToken)return;
   listenToken=0;clearTimeout(listenTimer);device?.cancelHello?.();A.sceneMusic(mode,p.quiet);
   const b=$('say-hi');if(b){b.remove();greetingButton()}
 }
 function answerHello(){
   if(busy||panel.open)return;
   cancelGreeting();A.stop();stage.greet();A.fx('hello');
   line(withEncouragement(l=>M.hello(currentCast(),l)),'host',{}, {personal:true,force:true,delay:340});
 }
 function listenHello(){
   if(listenToken){cancelGreeting();return}
   if(busy||panel.open||document.hidden)return;
   A.stop();A.sceneMusic(mode,true);
   const token=listenToken=++listenSeq,b=$('say-hi');
   b.classList.add('hearing');b.replaceChildren(icon('mic'),'…');
   listenTimer=setTimeout(()=>window.yayaGreeting(token,'miss'),6400);
   try{device.listenHello(token)}catch{window.yayaGreeting(token,'unavailable')}
 }
 window.yayaGreeting=(token,result)=>{
   if(token===0){
     if(panel.open&&$('mic-settings')){
       setupGreeting();
       if(result==='permission')flash(local('未授权麦克风，仍可点人物打招呼。','Microphone off. Tap the character to wave.'));
     }
     return;
   }
   if(token!==listenToken||!listenToken||panel.open||document.hidden||!['home','meal'].includes(mode))return;
   if(result==='ready'){
     $('say-hi').replaceChildren(icon('mic'),local('在听 · 停止','Listening · Stop'));return;
   }
   cancelGreeting();
   if(result==='done'&&mode==='meal')finishPrompt(true);
   else if(result==='hi')answerHello();
   else if(result==='done')flash(local('还没开始用餐，可以先跟我打招呼。','Say hi before the meal.'));
   else flash(result==='miss'?local('没听清，点一下人物也可以打招呼。','Tap the character to wave instead.'):
     local('本机语音识别暂不可用，请检查离线语言包或点人物。','Check the offline speech pack or tap the character.'),3900);
 };
 function setupGreeting(){
   openPanel(hiTitle(),family,()=>{
     const hint=msg(local('先咽下食物再说话。在家里或餐桌旁点麦克风，看到“在听”后说“嗨，安贝儿”或“我吃好了”。结束用餐仍由家长确认。','After swallowing, tap the mic at home or at the table. When ready, say “Hi Annabelle” or “I’m done”. A parent still confirms the end of the meal.'));
     hint.id='mic-settings';content(hint);
     content(msg(local('仅用安卓本机识别，单次最多 5.5 秒。游戏不保存录音，不上传语音。回应使用已选的朗读语言和孩子的称呼。','Android on-device recognition only, up to 5.5 seconds per tap. The game never stores or uploads your audio. Replies use the selected voice language and nickname.')));
     const current=greetingMode();
     if(current==='unavailable')content(msg(local('此设备没有提供离线识别，直接点人物也会回应。','No on-device recognizer. Tap the character for a reply.')));
     else for(const [code,name] of [['zh-CN','中文 · 嗨，安贝儿'],['en-US','English · Hi Annabelle'],['off',local('关闭麦克风','Microphone off')]]){
       row(name,current===code?'✓':'',()=>device.configureGreeting(code));
     }
     bar(button(t('home'),()=>{closePanel();home(false)},'strong'));
   });
 }
 function encouragement(){
   const draft=new Set(J.read(p));
   openPanel(txt('kind'),family,()=>{
     content(msg(txt('tip'),'message'));
     const list=node('div','encouragements');
     const preview=id=>{A.stop();say(l=>J.text(id,l),'host',{}, {personal:true,sample:true,delay:50})};
     const count=()=>{save.textContent=t('save')+' · '+draft.size};
     const save=button('',()=>{
       if(J.save(p,[...draft]))family();else flash(t('failed'));
     },'strong');
     save.id='encourage-save';
     for(const id of J.ids){
       const box=node('div','affirm-row');
       const phrase=txt(id);
       const field=toggle(phrase,draft.has(id),yes=>{if(yes)draft.add(id);else draft.delete(id);count()});
       field.querySelector('input').value=id;
       box.append(field,button('',()=>preview(id),'icon','sound',t('sample')+' · '+phrase));
       list.append(box);
     }
     const clear=button(txt('clear'),()=>{
       draft.clear();list.querySelectorAll('input').forEach(e=>e.checked=false);count();
     },'outline');
     clear.id='encourage-clear';count();content(list);bar(clear,save);
   });
 }
 function family(){
   openPanel(t('parents'),null,()=>{
     $('exit').onclick=()=>{closePanel();home(false)};
     content(msg(p.nickname+'　·　'+t('days')+'　·　'+(skill(last()||target())),'message'));
     row(t('restartMeal'),t('repick'),()=>restartMeal(family));
     row(t('profile'),p.nickname,()=>profile(false));
     row(txt('kind'),J.read(p).length+' / 10',encouragement).id='encourage';
     row(t('language'),headline(p.voiceLocale),()=>language(false));
     if(device?.greetingMode)row(hiTitle(),micEnabled()?headline(greetingMode()):local('点人物回应','Tap to wave'),setupGreeting);
     if(device?.configure)cloudSettings();
     row(t('daily'),t('edit'),scripts);
     row(t('food'),t('pin'),()=>foodLibrary(true));
     row(t('progress'),t('days'),()=>progressPanel());
     row(t('packs'),String(L.stories.size),extensions);
     row(t('backup'),serverStatus||t('file'),()=>backups(false));
     content(toggle(t('muted'),p.quiet,v=>{p.quiet=v;sync(true);syncLocale()}),
       toggle(local('节能模式','Battery saver'),p.fast,v=>{p.fast=v;sync()}),msg(local('先坐好，进食时暂停互动。香肠、整颗莓果等有噎食风险，请按年龄安全处理并由成人看护。','Pause interaction while eating. Prepare foods safely for age, including sausages and whole berries. Supervise every meal.')));
     $('exit').replaceChildren(icon('back'),t('home'));$('exit').setAttribute('aria-label',t('home'));
   });
 }
 function progressPanel(){
   openPanel(t('progress'),family,()=>{
       content(msg(t('days')+'　·　'+t('hint')+'　'+skill(target()),'message'));
     const friends=L.members('host').filter(c=>Object.values(p.learnedBy).includes(c.id));
     for(const c of friends){
       const earned=past().filter(s=>p.learnedBy[s.id]===c.id);
       const pages=node('details','personal');
       pages.append(node('summary','',W.guide({...p,guide:c.id},p.uiLocale)+'   ·   '+earned.length));
       for(const s of earned)pages.append(msg(skill(s)));
       content(pages);
     }
     const chapters=Array.from(L.chapters.values());
     const prefs=select([['',local('跟随兴趣','Follow interests')],...chapters.map(c=>[c.id,c.title])],p.chapter,v=>{p.chapter=v;sync(true)});
     content(field(local('第 15 次之后想优先玩','Preferred chapter after day 15'),prefs));
     content(msg(local('下方是家长预览。试玩不更改孩子的成长记录。','Parent preview. Does not change progress.')));
     let group=chapters.find(c=>c.id===p.chapter)||chapters.find(c=>c.owner===p.guide)||chapters[0];
     const wrap=node('div','links');
     function draw(ch){
       wrap.replaceChildren(msg(W.personalize(ch.goal,p,'zh-CN')));
       for(const story of Array.from(L.stories.values()).filter(s=>s.chapter===ch.id).sort((a,b)=>a.order-b.order)){
         const v=L.view(story,p.age);
         row(v.title,v.cue,()=>{closePanel(false);play(v,()=>{home(false);progressPanel()},true)},wrap);
       }
     }
     const sel=select(chapters.map(c=>[c.id,c.title]),group.id,value=>draw(L.chapters.get(value)));
     content(sel,wrap);draw(group);
   });
 }
 function grid(container,ids,where,click,lang=p.uiLocale){
   container.replaceChildren();
   for(const id of ids){
     const b=button(F.name(id,lang),()=>click(id),where.includes(id)?'chosen':'outline');
     b.setAttribute('aria-pressed',String(where.includes(id)));b.dataset.food=id;container.append(b);
   }
 }
 function foodLibrary(pin=false,reenter=false){
   const from=pin?family:()=>tray(false);
   openPanel(t('food'),from,()=>{
     let choices=pin?tables().slice(0,4):selection;
     const search=input('',40);search.type='search';search.placeholder=t('food')+' · '+F.ids.length;
     const chosen=node('div','chips'),all=node('div','chips');
     const draw=()=>{
       const query=search.value.trim().toLowerCase();
       grid(chosen,choices,choices,choose);
       const ids=F.groups.flat().filter(id=>!query||F.matches(id,query));
       grid(all,ids,choices,choose);
     };
     const choose=id=>{
       if(pin){
         if(choices.includes(id))choices=choices.filter(x=>x!==id);
         else{if(choices.length>=4)choices.shift();choices.push(id)}
       }else chooseFood(id);
       draw();
     };
     search.oninput=draw;
     content(search,heading(pin?'pin':'plate'),chosen,heading('food'),all);
     draw();
     if(pin)bar(cta('save',()=>{p[M.property('pinned')]=choices;if(sync(true))family()},'strong'));
     else bar(cta('ready',()=>beginMeal(selection),'strong'));
   });
 }
 function confirmPlate(hasImage){
   photoRequest++;device?.cancelIdentify?.();
   openPanel(hasImage?t('pickphoto'):t('review'),()=>{cleanPhoto();tray(false)},()=>{
     if(hasImage&&lastPhoto){
       const image=node('img','photo');image.alt=t('photo');image.src=lastPhoto;
       content(image,msg(local('照片留在本机。点选餐盘里实际有的食物，再确认。','Photo stays on the device. Select the foods you see and confirm.')));
       if(device?.identify&&device?.canIdentify?.())row(local('识别这张照片','Identify foods'),'OpenAI · API',()=>gate(photoPermission,()=>confirmPlate(true)));
     }
     const chosen=node('div','chips'),all=node('div','chips');
     const draw=()=>{
       grid(chosen,selection,selection,choose);
       grid(all,Array.from(new Set([...usual(),...tables()])).filter(f=>!selection.includes(f)),selection,choose);
     };
     const choose=id=>{chooseFood(id);draw()};
     content(heading('plate'),chosen,heading('food'),all);draw();
     row(t('more'),String(F.ids.length),()=>{cleanPhoto();foodLibrary(false)});
     bar(cta('ready',()=>beginMeal(selection),'strong'));
   });
 }
 function photoPermission(){
   openPanel(t('photo'),()=>confirmPlate(true),()=>{
     content(msg(local('仅本次将压缩后的餐盘图片交给 OpenAI，按 API 计费。请勿包含人物和私人信息。只给出食物候选，不能判断过敏原或进食安全。照片不进成长存档。','Once only, send the reduced plate image to OpenAI. API charges apply. Keep people and private details out. Suggestions cannot assess allergens or safety. Photos are excluded from saves.'),'caution'));
     bar(button(local('仅这一次','Allow once'),async()=>{
       const token=++photoRequest;
       $('bar').replaceChildren(cta('edit',()=>confirmPlate(true),'solid'));
       try{
         const img=new Image();img.src=lastPhoto;await img.decode();
         if(token!==photoRequest||!panel.open)return;
         const c=document.createElement('canvas');const factor=Math.min(1,768/Math.max(img.naturalWidth,img.naturalHeight));
         c.width=Math.max(1,Math.round(factor*img.naturalWidth));c.height=Math.max(1,Math.round(factor*img.naturalHeight));
         c.getContext('2d').drawImage(img,0,0,c.width,c.height);
         device.identify(String(token),c.toDataURL('image/jpeg',.79).split(',')[1]);
         $('bar').replaceChildren(cta('edit',()=>{photoRequest++;confirmPlate(true)},'solid'));
         flash(local('请稍候，仍可返回手选。','Checking. You can return to manual selection.'));
       }catch{if(token===photoRequest&&panel.open){confirmPlate(true);flash(t('error'))}}
     },'strong'),cta('edit',()=>confirmPlate(true),'solid'));
   });
 }
 window.yayaPhotoResult=(token,raw)=>{
   if(!panel.open||Number(token)!==photoRequest||!lastPhoto)return;
   let found=[];
   try{found=JSON.parse(raw).filter(x=>F.byId.has(x)).slice(0,8)}catch{}
   selection=Array.from(new Set([...selection,...found])).slice(0,8);
   confirmPlate(true);flash(found.length?t('review'):local('没有识别结果。可以手选或在家长空间配置 API。','No results. Choose manually or set up the API.'));
 };
 function extensions(){
   openPanel(t('packs'),family,()=>{
     content(msg(local('只读入家长看过的 JSON 故事。角色使用本机模型，扩展包不能执行脚本或下载文件。','Only import trusted story JSON. Only built-in models and actions are supported.')));
     row('Storybook · 4.1',String(window.BreakfastPack.stories.length),progressPanel);
     for(const item of customPacks)row(item.id+' · '+item.version,local('停用','Disable'),()=>{
       if(!confirm(local('停用此包并重新打开？已解锁的编号将保留。','Disable this pack and reopen? Earned IDs remain saved.')))return;
       try{localStorage.setItem(packKey,JSON.stringify(customPacks.filter(c=>c.id!==item.id)));location.reload()}catch{flash(t('failed'))}
     });
     if(customPacks.length<8)bar(button(local('导入 JSON 扩展包','Load JSON pack'),()=>$('extension').click(),'strong'));
   });
 }
 $('extension').onchange=async e=>{
   const seq=choiceSeq,file=e.target.files?.[0];e.target.value='';if(!file||!panel.open||customPacks.length>=8)return;
   try{
     if(file.size>200000)throw Error();
     const obj=JSON.parse(await file.text());const preview=L.install(obj,true);
     if(!panel.open||seq!==choiceSeq)return;
     openPanel(t('packs'),extensions,()=>{
       content(msg(obj.id+' · '+obj.version,'message'));
       for(const c of preview.characters)content(msg(c.name+' · '+c.theme));
       for(const c of preview.chapters)content(msg(c.title+' · '+c.goal));
       for(const s of preview.stories){
         const r=preview.rewards.find(r=>r.id===s.reward)||L.rewards.get(s.reward);
         const a=preview.activities.find(r=>r.id===s.activity)||L.activities.get(s.activity);
         content(node('h3','',r.title),msg([s.cue+' · '+s.line,r.direction,a.toddler,a.preschool,...Object.entries(s.translations).map(([code,text])=>headline(code)+' · '+text)].join('\n')));
       }
       bar(cta('confirm',()=>{
         try{const list=[...customPacks,obj];localStorage.setItem(packKey,JSON.stringify(list));L.install(obj);customPacks=list;extensions()}
         catch{flash(t('error'))}
       },'strong'));
     });
   }catch{flash(t('error'))}
 };
 function readImport(){
   if(device)device.importBackup();else $('import').click();
 }
 function writeFile(){
   const data=G.pack(p);
   if(device){device.exportBackup(data);return}
   const a=node('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='Yaya-progress.json';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 }
 function backups(first=false){
   openPanel(t('backup'),first?account:family,()=>{
     content(msg(p.nickname+' · '+t('days')+'\n'+(serverStatus||t('file')),'message'));
     const drive=window.Drive;
     if(drive?.available()||device){
       row(drive?.linked?local('切换 Google 账号','Switch Google account'):t(drive?.available()?'login':'driveFile'),
         drive?.hint||'Google Drive',()=>loginPage(first,()=>backups(first)));
       if(drive?.linked){
         row(t('logout'),'Google Drive',()=>{drive.logout();serverStatus=t('file');backups(first)});
         content(msg(local('断开账号会停止本次云端同步。本机进度、备份历史和另行关联的文件仍保留。','Disconnecting ends this Drive session. Local progress, history and separately linked files remain.')));
       }
     }
     if(!invalidFile)row(t('export'),'JSON',writeFile);
     row(t('restore'),'JSON',readImport);
     if(device?.latestBackup)row(local('查找本机副本','Find a device backup'),'Android',()=>device.latestBackup());
     content(msg(device?local('可在系统选择 Google Drive 等位置。若能持续读写，会尝试更新所选文件。请在对应服务确认上传。','Choose Google Drive if available. If ongoing access is granted, the game will try to update this file. Check the upload in Drive.'):t('warn'),'caution'));
     if(device?.hasPrevious?.())row(local('查看上一个安卓档案','Previous Android backup'),'Android',()=>device.previousBackup());
     if(device?.disconnectFile)row(local('停止更新关联文件','Stop linked file updates'),'',()=>{device.disconnectFile();serverStatus=t('file');flash(serverStatus)});
     const history=G.history();
     if(history.length){
       content(heading('history'));for(const h of history)row(h.nickname+' · '+W.phrase('days',h,p.uiLocale),h.updatedAt.slice(0,10),()=>restorePreview(h,first));
     }
   });
 }
 function restorePreview(incoming,first=false,fromDrive=false){
   const prev=()=>backups(first);
   openPanel(t('restore'),prev,()=>{
     const info=h=>h.nickname+' · '+W.phrase('days',h,p.uiLocale)+' · '+W.guide(h,p.uiLocale)+'\n'+(h.updatedAt||'');
     content(msg(t('file')+'\n'+info(p)),msg((fromDrive?'Google Drive':'JSON')+'\n'+info(incoming),'message'));
     const apply=(data)=>{
       try{
         p=G.restore(data);invalidFile=false;
         if(!fromDrive)window.Drive?.pause?.();else window.Drive?.accept?.(p);
         guideKey=p.guide;serverStatus=fromDrive?'Google Drive':t('file');
         A.setFX(!p.quiet&&p.sfx);closePanel();if(p.met)home();else if(p.stage==='profile')account();else pickGuide(false);
       }catch{flash(t('error'))}
     };
     const buttons=[cta('restore',()=>apply(incoming),'strong')];
     if(!invalidFile&&p.days>0&&p.profileId===incoming.profileId){
       const merged=G.merge(p,incoming);
       content(msg(local('只合并同一孩子的日期。保留文件里的偏好。恢复前保留本机副本。','Only merge the same child. File preferences are kept. A local copy is saved first.'),'caution'));
       if(!fromDrive||p.profileId===incoming.profileId)buttons.unshift(button(t('merge')+' · '+merged.days,()=>apply(merged),'solid'));
     }
     bar(...buttons);
   });
 }
 window.yayaRestore=text=>{
   if(!panel.open)return;
   try{const d=G.parse(JSON.parse(text));restorePreview(d,!p.met)}catch{flash(t('error'))}
 };
 window.yayaBackupNotice=txt=>{serverStatus=String(txt).slice(0,144);if(panel.open)flash(serverStatus)};
 $('import').onchange=async e=>{
   const file=e.target.files?.[0];e.target.value='';if(!file)return;
   try{if(file.size>512000)throw Error();window.yayaRestore(await file.text())}catch{flash(t('error'))}
 };
 function loginPage(first,goBack=null,registration=false){
   const drive=window.Drive,ready=drive?.available();
   const prev=goBack||(first?account:family);
   const fallback=!ready&&!registration;
   openPanel(t(fallback?'driveFile':'login'),registration?()=>loginPage(first,prev):prev,()=>{
     if(fallback){
       content(msg(local('用安卓的文件选择器保存或找回进度，无需在游戏里登录。','Use Android’s file picker to save or restore without signing into the game.')));
       content(msg(local('打开左上角菜单，选 Google Drive 和家长账号，再选文件夹或已有的 Yaya-progress.json。找不到 Drive 时，请先在手机上安装并登录 Google Drive。','In the picker menu, choose Google Drive, the parent account and a folder or Yaya-progress.json. Install and sign into Drive first if it is missing.'),'message'));
       if(device?.hasLinkedFile?.())content(msg(local('已关联备份文件。请在 Drive 确认上传。','Backup file linked. Check Drive for the upload.')));
       content(msg(local('应用内 Google 登录需要先为这个游戏注册 OAuth 客户端。','Google sign-in needs an OAuth client registered for this game.')));
       if(device?.driveRegistration)row(local('Google 登录设置','Google sign-in setup'),'OAuth',()=>loginPage(first,prev,true));
       bar(cta('restore',readImport,'solid'),first?cta('local',finishSetup,'strong'):invalidFile?null:cta('export',writeFile,'strong'));return;
     }
     if(registration&&!ready){
       content(msg(local('此安装包还没验证 Google 授权。只需备份时，返回上一页选择 Drive 文件即可。','Google access is unverified for this build. Go back for file backup.'),'caution'));
       content(msg(local('在自己的 Google Cloud 项目启用 Drive API，配置同意屏幕和测试用户，并用下面的包名与证书 SHA-1 注册 Android OAuth 客户端。','Enable Drive API in Google Cloud. Configure the consent screen and test users. Register an Android OAuth client with this package and certificate SHA-1.')));
       const info=msg(device.driveRegistration(),'message registration');content(info);
       row(local('打开 Google Cloud','Open Google Cloud'),'OAuth',()=>device.openDriveRegistration());
     }else{
       content(msg(local('请家长选择自己的 Google 账号。先查看该账号的存档，再决定是否保存或恢复进度。','Choose your own Google account. Review its saves before saving or restoring progress.')));
       if(drive.linked)content(msg(local('重新选择账号会断开本次同步，保留手机里的进度。','Choosing an account ends this sync session. Local progress stays on this device.')));
       content(msg('Google Drive / Yaya Breakfast / '+(first?local('孩子昵称','Nickname'):p.nickname)+' / progress.json','message'));
     }
     content(msg(local('仅访问本游戏创建的存档，登录后先查看列表。照片、录音、家庭自编句和密钥不会写入存档。','Only game-created saves are listed. Backups exclude photos, audio, family scripts and keys.')));
     drive.preload();
     if(drive.linked)row(t('logout'),'Google Drive',()=>{drive.logout();serverStatus=t('file');backups(first)});
     const update=async()=>{
       if(enter.disabled)return;
       enter.disabled=true;
       try{
         serverStatus=t('file');
         flash(local('正在查找存档…','Looking for saves…'));
         const list=await drive.connect();
         if(!panel.open||!enter.isConnected){drive.pause();return}
         openPanel(t('backup'),()=>backups(first),()=>{
           const label=drive.hint||'Google Drive';
           content(msg(label,'message'));
           for(const file of list)row(file.label,file.modifiedTime?.slice(0,10)||'',async()=>{
             const seq=choiceSeq;
             try{const candidate=await drive.inspect(file);if(panel.open&&seq===choiceSeq)restorePreview(candidate,first,true)}
             catch{if(panel.open&&seq===choiceSeq)flash(t('error'))}
           });
           if(!list.length)content(msg(local('这里还没有存档。','No saves were found.')));
           content(msg(first||!p.met
             ?local('选好朋友后才会保存到这个账号。','Your first save happens after you choose a friend.')
             :local('创建独立档案会把本机的「','Creating a new profile copies “')+p.nickname+local('」进度保存到上方账号，已有档案会保留。','” from this phone to the account above. Existing saves stay intact.')));
           row(local('切换 Google 账号','Switch Google account'),'',()=>{drive.pause();loginPage(first,prev)});
           row(t('logout'),'',()=>{drive.logout();serverStatus=t('file');backups(first)});
           const fresh=button(local('创建独立档案','New profile'),async()=>{
             if(fresh.disabled)return;
             fresh.disabled=true;
             try{
               if(!p.met){drive.start();finishSetup()}
               else{
                 await drive.create(p);
                 if(panel.open&&fresh.isConnected)backups(false);
               }
             }catch{if(fresh.isConnected){fresh.disabled=false;flash(t('failed'))}}
           },'strong');
           bar(fresh);
         });
       }catch{
         enter.disabled=false;
         if(enter.isConnected)flash(local('未能连接。请检查网络与账号权限。测试期间可联系邀请人添加邮箱。本机进度已保留。','Check the network and account permissions. During testing, ask the organizer to add your email. Local progress is safe.'));
       }
     };
     const enter=registration&&!ready?button(local('注册后验证登录','Verify after setup'),update,'strong'):cta('login',update,'strong');
     bar(enter);
   });
 }
 function initialize(){
   try{
     stage=BreakfastStage.start($('stage'),{tap,swipe,taken,storyFrame,fx:A.fx,layout:spotPos,lost(){A.stop();busy=false;flash('3D …',8000)},recovered(){flash('3D ✓')}});
   }catch(e){
     console.error(e);$('line').textContent=local('需要可用的 WebGL。请更新浏览器或系统 WebView。','WebGL is required. Update your browser or WebView.');
     actions(button(t('backup'),()=>backups(true),'sun'));return;
   }
   refreshMeal();
   if(!p.met){
     if(['guide','choose'].includes(p.stage))pickGuide(false,true);else account();
   }else if(p.pending===G.today())openTable();
   else if(p.waterReady===G.today()&&(!p.careDates.includes(G.today())||p.rerun===G.today()))water();
   else if(!p.welcomeSeen&&!p.days&&p.stage==='rules')rules();
   else home();
 }
 window.yayaBack=()=>{
   if(panel.open){if(!$('prev').hidden)$('prev').click();else $('exit').click();return true}
   if(listenToken){cancelGreeting();return true}
   if(mode==='account'&&$('setup-back')){$('setup-back').click();return true}
   if(mode==='home'||mode==='account')return false;
   const retreat=$('retreat').firstElementChild;
   if(retreat){retreat.click();return true}
   if(inMeal()&&mode!=='meal')dining(false);
   else if(!p.met)account();else home(false);
   return true;
 };
 window.addEventListener('keydown',e=>{
   if(panel.open||$('welcome'))return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft')swipe(e.key==='ArrowRight'?1:-1);
   else if(e.key==='Escape')window.yayaBack();
 });
 function refreshMeal(){
   const prev=M.active;
   M.refresh();
   const stale=(p.pending||p.waterReady||p.rerun)&&(p.mealSlot!==M.active||
     [p.pending,p.waterReady,p.rerun].some(day=>day&&day!==G.today()));
   if(stale){
     p.pending=p.waterReady=p.rerun='';p.plateTaken={};p.declined=[];p.foods=[];
     p.mealSlot=M.active;meal=[];selection=[];nextDish=page=0;rejected.clear();
     if(!invalidFile)sync();
   }
   return !!stale||prev!==M.active;
 }
 // Never interrupt a bite, permission prompt, camera, or family settings on the hour.
 function checkDay(resuming=false){
   if(panel.open)return false;
   const oldDay=[p.pending,p.waterReady].some(day=>day&&day!==G.today());
   if(!oldDay&&!resuming&&!['home','account'].includes(mode))return false;
   const changeScene=mode==='home'&&stage.country()!==J.active();
   if(!refreshMeal()&&!changeScene)return false;
   if(panel.open)return true;
   if(!p.met){if(mode==='account'&&!$('welcome'))account();return false}
   home(false);return true;
 }
 let lastTouch=Date.now();
 document.addEventListener('pointerdown',()=>{lastTouch=Date.now()},{capture:true,passive:true});
 setInterval(()=>{
   if(!stage||document.hidden||panel.open||busy||listenToken||film||A.talking)return;
   if(mode==='home'||mode==='account')checkDay();
   else if(['meal','rest','prepare','wash','water','done','tray','garden'].includes(mode)&&Date.now()-lastTouch>1800000)checkDay(true);
 },30000);
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){
     cancelGreeting();stage?.pause(true);A.stop();busy=false;
     if(!tracking&&['place','ar'].includes(mode))returnFromAR();
     if(tracking)hideAnchor();
   }else{
     stage?.pause(false);
     if(stage&&checkDay(!tracking&&!['place','ar'].includes(mode)))return;
     if(mode==='grown'&&!$('actions').childElementCount){actions(cta('play',()=>play(last(),()=>rest(true))));top(cta('table',arOpen,'mini','ar'))}
   }
 });
 syncLocale();initialize();
})();


'use strict';
window.BreakfastAudio=(()=>{
 const engine=window.speechSynthesis,native=window.YayaNative;
 let ticket=0,playing=null,timer=0,ac=null,master=null,given=!!native,sfxEnabled=true,noise=null;
 const active=new Set();
 const curves={annabelle:1.064,elara:1.035,posy:1.117,bree:1.079,pip:1.136,lili:1};
 // The music bed never restarts when a new line or scene is cued.
 let bed=null,fade=0,visited=false,music=true,quiet=false,scene='';
 try{music=localStorage.getItem('yaya.music.v1')!=='off'}catch{}
 function mix(){
   if(!bed)return;
   clearInterval(fade);
   if(!music||quiet||document.hidden){bed.volume=0;bed.pause();return}
   const meal=['meal','listen','ar','place','rest'].includes(scene);
   const goal=playing?.started?(meal?.032:.048):meal?.075:.152;
   if(bed.paused)bed.play().catch(()=>{});
   const diff=goal-bed.volume;
   if(Math.abs(diff)<.001)return;
   const steps=diff<0?5:22,from=bed.volume;
   let n=0;
   fade=setInterval(()=>{
     bed.volume=from+diff*(++n/steps);
     if(n>=steps)clearInterval(fade);
   },42);
 }
 function startMusic(){
   if(!visited||!music||quiet||document.hidden||!window.Audio)return;
   if(!bed){
     bed=new Audio('vendor/brook.ogg');
     bed.volume=0;bed.loop=true;
   }
   if(bed.paused)mix();
 }
 function sceneMusic(next,mute){
   scene=next;quiet=!!mute;
   if(bed)mix();else startMusic();
 }
 function setMusic(on){
   music=!!on;
   try{localStorage.setItem('yaya.music.v1',on?'on':'off')}catch{}
   sceneMusic(scene,quiet);
 }
 function init(){
   given=true;visited=true;startMusic();
   if(!sfxEnabled)return;
   try{
     if(!ac){
       const AudioType=window.AudioContext||window.webkitAudioContext;
       ac=new AudioType();master=ac.createGain();master.gain.value=.146;master.connect(ac.destination);
     }
     if(ac.state==='suspended')ac.resume().catch(()=>{});
   }catch{}
 }
 function blip(freq,duration,delay,kind,vol,glide){
   if(!ac||!sfxEnabled||ac.state!=='running')return;
   const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
   o.type=kind;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(glide||freq,t+duration*.66);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
   o.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.01);
   active.add(o);o.onended=()=>{active.delete(o);o.disconnect();g.disconnect()};
 }
 // Short filtered textures. The same noise buffer is shared by all cues.
 function rustle(hz,len,delay,level,end){
   if(!ac||!sfxEnabled||ac.state!=='running'||!ac.createBuffer)return;
   if(!noise){
     noise=ac.createBuffer(1,Math.ceil(ac.sampleRate*1.2),ac.sampleRate);
     const samples=noise.getChannelData(0);
     for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
   }
   const source=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();
   const t=ac.currentTime+delay;
   source.buffer=noise;b.type='bandpass';b.Q.value=.82;
   b.frequency.setValueAtTime(hz,t);b.frequency.exponentialRampToValueAtTime(end,t+len*.83);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+Math.min(.14,len*.22));g.gain.exponentialRampToValueAtTime(.0001,t+len);
   source.connect(b);b.connect(g);g.connect(master);source.start(t);source.stop(t+len+.01);
   active.add(source);source.onended=()=>{active.delete(source);source.disconnect();b.disconnect();g.disconnect()};
 }
 function hush(){
   for(const sound of active)try{sound.stop()}catch{}
   active.clear();
 }
 const textures={
   step:[390,.092,0,.11,145],iceStep:[622,.105,0,.095,242],turn:[810,.161,0,.085,1650],
   book:[1384,.377,.024,.242,3880],pour:[2356,.971,.32,.19,798],ski:[916,.876,.301,.227,2424],
   swim:[670,.74,.16,.22,2390],snow:[1207,.819,.1,.095,2574],leaf:[1234,.373,.063,.226,3502]
 };
 const tunes={
   step:[[187,.08,0,'sine',.091,102]],iceStep:[[423,.099,0,'sine',.07,165]],
   china:[[1046,.161,0,'sine',.117,978],[1567,.102,.007,'sine',.049]],
   swim:[[329,.18,.21,'sine',.217,740],[491,.161,.394,'sine',.169,928]],
   snow:[[783,.41,.066,'sine',.126],[1046,.53,.246,'sine',.109]],
   leaf:[[418,.228,.02,'sine',.154,509]],
   tap:[[517,.12,0,'sine',.34,409]],turn:[[277,.169,0,'triangle',.27,459]],pick:[[493,.187,0,'sine',.52,677],[946,.151,.071,'sine',.194]],
   unpick:[[438,.132,0,'sine',.36,302]],hello:[[392,.282,0,'triangle',.28],[523,.369,.12,'sine',.49]],
   jump:[[318,.226,0,'sine',.51,644]],pour:Array.from({length:6},(_,i)=>[423+i*42,.179,i*.093+.365,'sine',.285,598+i*49]),
   bloom:[[392,.567,0,'sine',.47],[493.88,.664,.14,'sine',.47],[587.33,.7,.27,'triangle',.34],[783.99,.91,.42,'sine',.46]],
   book:[[217,.12,0,'triangle',.22,322],[326,.148,.074,'sine',.32,244]],
   duck:[[557,.151,0,'triangle',.24,406],[499,.125,.14,'triangle',.24,386]],
   swing:[[422,.341,0,'sine',.33,625],[625,.41,.42,'sine',.28,422]],ski:[[723,.275,0,'sine',.20,451],[518,.36,.2,'sine',.26,352]],
   slide:[[740,.471,0,'sine',.41,271],[318,.19,.399,'sine',.38,460]],
   note:[[523,.336,0,'sine',.48],[658,.31,.171,'sine',.457],[783,.401,.35,'sine',.411]]
 };
 function fx(name){
   if(!sfxEnabled||document.hidden||active.size>=26)return;
   try{if(textures[name])rustle(...textures[name]);for(const args of tunes[name]||tunes.tap)blip(...args)}catch{}
 }
 function cue(motion){
   const sounds={read:'book',book:'book',duck:'duck',swing:'swing',ski:'ski',slide:'slide',note:'note',
    snow:'snow',star:'snow',leaf:'leaf',wing:'leaf',kite:'leaf',bird:'leaf',butterfly:'leaf',swim:'swim',boat:'swim',drop:'swim',
    flower:'pick',sun:'note',bell:'note',car:'turn',bus:'turn',wheel:'turn',spin:'turn'};
   fx(sounds[motion]||'jump');
 }
 function speechEvents(n,event){
   const q=playing;if(!q||String(n)!==String(q.id))return;
   if(event==='start'){if(!q.started)q.onPlay?.(q.who);q.started=true;mix();return}
   if(!['end','error','stop'].includes(event))return;
   clearTimeout(timer);q.cleanup?.();playing=null;mix();if(q.started)q.onPlay?.('');
   if(event==='error')q.onError?.();
   if(event!=='stop')q.after?.();
 }
 function stop(){
   ticket++;const q=playing;playing=null;if(q?.started)mix();
   clearTimeout(timer);q?.cleanup?.();if(q?.started)q.onPlay?.('');
   try{if(native)native.stopSpeech();else engine?.cancel()}catch{}
 }
 // Preferences stay on this device. Voice IDs have no meaning on another phone.
 const preference=lang=>'yaya.voice.v1.'+lang;
 function selection(lang){try{return localStorage.getItem(preference(lang))||''}catch{return ''}}
 function remember(lang,name){
   try{
     if(name)localStorage.setItem(preference(lang),name);
     else localStorage.removeItem(preference(lang));
     return true;
   }catch{return false}
 }
 function localVoices(lang,voices){
   const region=lang.toLowerCase(),language=region.split('-')[0];
   function rank(v){
     const label=(v.name||'').toLowerCase();
     const female=/(^|[^a-z])(female|woman|feminine|f[0-9]|xiaoxiao|xiaoyi|xiaomei|xiaoyan|tingting|mei.?jia|sinji|samantha|karen|victoria|moira|zira|aria|jenny|hazel)([^a-z]|$)|女声|女聲|女性|晓晓|小燕|婷婷|美佳|小美|晓伊|여성/.test(label);
     const male=/(^|[^a-z])(male|man|masculine|m[0-9]|david|alex|daniel|yunxi|yunjian|kangkang)([^a-z]|$)|男声|男聲|男性|康康|云希|남성/.test(label);
     return (female?100:male?-100:0)+(v.lang.toLowerCase().replaceAll('_','-')===region?10:0)+(v.default?1:0);
   }
   return voices.filter(v=>{
     if(!v.localService||!v.lang)return false;
     const code=v.lang.toLowerCase().replaceAll('_','-');
     if(language==='zh'&&/(^yue|-(hk|mo)(-|$))/.test(code))return false;
     return code.split('-')[0]===language||language==='zh'&&code.startsWith('cmn');
   }).sort((a,b)=>rank(b)-rank(a));
 }
 function options(lang){
   try{
     const all=native?JSON.parse(native.deviceVoices?.(lang)||'[]'):localVoices(lang,engine?.getVoices()||[]).map(v=>v.name);
     return [...new Set(all.filter(name=>typeof name==='string'&&name&&name.length<=256))];
   }catch{return []}
 }
 function speak({words,lang='zh-CN',who='host',rig='elara',allowCloud=false,voice=selection(lang),muted=false,onPlay,onError,after,delay=90}){
   stop();
   const speech=String(words??'').trim().slice(0,600),id=ticket;
   const local=()=>speechEvents(id,'error');
   if(!speech||muted||!given){
     if(after)timer=setTimeout(()=>{if(ticket===id)after()},Math.max(90,delay));return;
   }
   const pitch=curves[rig]||1;
   playing={id,who,onPlay,onError,after};
   timer=setTimeout(()=>{
     if(ticket!==id)return;
     if(document.hidden){stop();return}
     timer=setTimeout(()=>{if(ticket===id&&playing){try{if(native)native.stopSpeech();else engine?.cancel()}finally{local()}}},Math.min(120000,(native?.offlineState?.()==='loading'?35000:12500)+speech.length*580));
     try{
       if(native){
         if(native.speakVoice)native.speakVoice(String(id),speech,allowCloud,lang,pitch,rig,voice);
         else if(native.speakLocale)native.speakLocale(String(id),speech,allowCloud,lang,pitch,rig);
         else if(lang==='zh-CN')native.speak(String(id),speech,allowCloud);else local();
         return;
       }
       if(!engine||!window.SpeechSynthesisUtterance){local();return}
       // Chrome may report an empty list until the OS voices have finished loading.
       // Never pass a name to an implicit cloud voice. Retry only while this line is current.
       const q=playing;
       let retry=0,done=false;
       const changed=()=>attempt(true);
       function clean(){clearTimeout(retry);engine.removeEventListener?.('voiceschanged',changed)}
       q.cleanup=clean;
       function attempt(mayWait){
         if(q!==playing||id!==ticket||done)return;
         if(document.hidden){stop();return}
         try{
           const voices=engine.getVoices();
           const match=localVoices(lang,voices);
           if(!match.length){
             if(mayWait&&voices.length===0)return;
             done=true;local();return;
           }
           done=true;clean();
           const u=new SpeechSynthesisUtterance(speech);
           u.voice=match.find(v=>voice&&v.name===voice)||match[0];
           u.lang=u.voice.lang.replaceAll('_','-');u.rate=.90;u.pitch=pitch;
           u.onstart=()=>speechEvents(id,'start');u.onend=()=>speechEvents(id,'end');u.onerror=local;
           q.utterance=u;engine.speak(u);
         }catch{local()}
       }
       engine.addEventListener?.('voiceschanged',changed);
       retry=setTimeout(()=>attempt(false),680);
       attempt(true);
     }catch{local()}
   },delay);
 }
 window.yayaTtsStatus=speechEvents;
 document.addEventListener('visibilitychange',()=>{
   mix();
   if(document.hidden){stop();hush();ac?.suspend().catch(()=>{})}
   else if(given&&sfxEnabled)ac?.resume().catch(()=>{});
 });
 window.addEventListener('pagehide',()=>{stop();hush();clearInterval(fade);bed?.pause()});
 window.addEventListener('pageshow',mix);
 document.addEventListener('pointerdown',init,{passive:true,capture:true});
 document.addEventListener('keydown',init,{capture:true});
 return {speak,fx,cue,stop,init,options,selection,remember,setMusic,sceneMusic,get musicEnabled(){return music},get talking(){return !!playing},setFX(value){if(!value)hush();sfxEnabled=!!value;if(master)master.gain.value=sfxEnabled?.146:0}};
})();





'use strict';
window.Growth=(()=>{
  const key='yaya.garden.progress.v2', archiveKey=key+'.history',oldKey='yaya-rebuilt-v1';
  const L=Library,fmt=(n)=>String(n).padStart(2,'0');
  const today=(d=new Date())=>[d.getFullYear(),fmt(d.getMonth()+1),fmt(d.getDate())].join('-');
  const date=(s)=>{
    if(typeof s!=='string'||!/^\d{4}-\d{1,2}-\d{1,2}$/.test(s))return '';
    const [y,m,d]=s.split('-').map(Number),dt=new Date(y,m-1,d,12);
    return y>=2000&&y<=2199&&dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d?today(dt):'';
  };
  const unique=(a)=>Array.from(new Set(a));
  const clean=(s,n=100)=>typeof s==='string'?s.replace(/[<>\u0000-\u001f\u202a-\u202e]/gu,'').trim().slice(0,n):'';
  const lang=(s,fb='zh-CN')=>L.langCodes.includes(s)?s:fb;
  const check=(ok)=>{if(!ok)throw Error('Invalid progress')};
  const knownID=(s)=>typeof s==='string'&&/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(s)&&s.length<=78;
  const validFoods=(list)=>Array.isArray(list)?unique(list.filter(x=>window.Food?.byId.has(x))):[];
  const normId=(v,kind)=>{
    const id=v==='ice'?'elara':L.canonical(v);
    return knownID(id)?id:L.person('breakfast.'+id,kind).id;
  };
  const id=()=>window.crypto?.randomUUID?.()||('local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10));
  const defaultFoods=['bread','sausage','egg'];
  const guest=lang=>({'zh-CN':'小朋友','en-US':'Friend','es-MX':'Amiguito','fr-FR':'Mon ami','de-DE':'Schatz','pt-BR':'Amiguinho','ja-JP':'おともだち','ko-KR':'친구','hi-IN':'दोस्त',ar:'صديقي'}[lang]||'Friend');
  function parse(raw){
    check(raw&&typeof raw==='object'&&raw.app==='yaya-breakfast'&&[1,2].includes(raw.version));
    const legacy=raw.version===1;
    const g=legacy?raw.progress:raw;
    check(g&&typeof g==='object');
    const last=date(g.last);
    const dates=legacy?(last&&g.days>0?[last]:[]):g.careDates;
    check(Array.isArray(dates)&&dates.length<=15000&&dates.every(date));
    const careDates=unique(dates.map(date)).sort();
    const legacyDays=legacy?g.days-careDates.length:g.legacyDays??0;
    const days=legacyDays+careDates.length;
    const legacyUntil=legacy?last:date(g.legacyUntil)||(legacyDays?careDates[0]||'':'');
    check(!legacyUntil||!careDates.length||careDates.includes(legacyUntil));
    check(Number.isSafeInteger(legacyDays)&&legacyDays>=0&&days<=15000&&(g.days===undefined&&!legacy||Number.isSafeInteger(g.days)&&days===g.days));
    const p=legacy?(g.profile||g):g;
    const history=g.history??L.route.slice(0,days);
    check(Array.isArray(history)&&history.length<=1800&&history.every(knownID));
    const guide=normId(g.guide,'host');
    // Each page remembers the original learner even when the current performer changes.
    const learnedBy={};
    for(const old of history){
      const story=L.canonical(old);
      const owner=g.learnedBy?.[old];
      learnedBy[story]=knownID(owner)?L.canonical(owner):guide;
    }
    const uiLocale=lang(g.uiLocale),voiceLocale=lang(g.voiceLocale,uiLocale),subtitleLocale=lang(g.subtitleLocale,uiLocale);
    const foods=validFoods(g.usual||g.favorite);
    const pending=date(g.pending),plateTaken={};
    const mealSlot=['breakfast','lunch','dinner'].includes(g.mealSlot)?g.mealSlot:'breakfast';
    const menu=(value,defaults)=>{const items=validFoods(value);return items.length?items.slice(0,8):defaults};
    if(pending&&g.plateTaken&&typeof g.plateTaken==='object'){
      for(const id of Food.ids){
        const n=g.plateTaken[id];
        if(Number.isSafeInteger(n)&&n>0)plateTaken[id]=Math.min(n,Food.servings(id));
      }
    }
    const profileId=typeof g.profileId==='string'&&/^[a-zA-Z0-9-]{2,60}$/.test(g.profileId)?g.profileId:id();
    return {app:'yaya-breakfast',version:2,profileId,guide,setupStep:[1,2].includes(g.setupStep)?g.setupStep:0,
      nickname:clean(p.nickname??g.nickname,28)||guest(uiLocale),age:[2,3,4,5].includes(p.age)?p.age:g.ageBand==='4-5'?4:2,
      interest:['drive','swim','animals','outdoors'].includes(p.interest)?p.interest:'swim',english:!!g.english,
      met:days>0||raw.met===true||g.met===true,stage:['account','profile','guide','choose','rules'].includes(g.stage)?g.stage:'account',
      uiLocale,voiceLocale,subtitleLocale,subtitles:g.subtitles!==false,quiet:g.quiet===true,sfx:g.sfx!==false,
      mealSlot,usualLunch:menu(g.usualLunch,['rice','tomatoegg','bokchoy']),usualDinner:menu(g.usualDinner,['salmon','potato','greens']),
      pinnedLunch:validFoods(g.pinnedLunch).slice(0,4),pinnedDinner:validFoods(g.pinnedDinner).slice(0,4),
      usual:foods.length?foods.slice(0,8):defaultFoods.slice(),pinned:validFoods(g.pinned).slice(0,16),
      line:clean(raw.scripts?.welcome??g.line,160),decline:clean(g.decline,120),
      chapter:knownID(g.chapter)?L.canonical(g.chapter):'',history:unique(history.map(L.canonical)),learnedBy,careDates,legacyDays,legacyUntil,days,
      revision:Number.isSafeInteger(g.revision)&&g.revision>=0&&g.revision<1e9?g.revision:0,
      updatedAt:clean(g.updatedAt,34),pending,plateTaken,rerun:date(g.rerun),waterReady:date(g.waterReady),
      foods:validFoods(g.foods).slice(0,8),declined:validFoods(g.declined).slice(0,Food.ids.length),welcomeSeen:!!g.welcomeSeen,
      fast:g.fast===true};
  }
  function pack(state){
    const {mealSlot,pending,plateTaken,rerun,waterReady,foods,declined,line,decline,...save}=parse(state);
    return JSON.stringify(save,null,2);
  }
  function legacy(v){return parse({app:'yaya-breakfast',version:1,progress:v,met:v.met===true})}
  function read(){
    let value=localStorage.getItem(key);
    if(value){
      const raw=JSON.parse(value),state=parse(raw);
      // A legacy local copy may not have an ID. Allocate it once so that
      // saving voice settings doesn't look like a concurrent profile change.
      const source=raw.version===1?raw.progress:raw;
      if(source.profileId!==state.profileId){
        if(localStorage.getItem(key)!==value)throw Error('Stale save');
        source.profileId=state.profileId;
        localStorage.setItem(key,JSON.stringify(raw));
      }
      return state;
    }
    value=localStorage.getItem(oldKey);
    if(value){
      const converted=legacy(JSON.parse(value));
      // Keep the original key untouched. A pending old meal must be resumable immediately.
      return record(converted,false);
    }
    return parse({app:'yaya-breakfast',version:2,careDates:[],guide:'elara'});
  }
  function current(s){
    const old=localStorage.getItem(key);
    if(!old){if(s.revision>0)throw Error('Stale save');return}
    const latest=parse(JSON.parse(old));
    if(latest.profileId!==s.profileId||latest.revision!==s.revision||latest.updatedAt!==s.updatedAt)throw Error('Stale save');
    return latest;
  }
  function commit(s,mirror){
    const p=parse(s);p.revision++;p.updatedAt=new Date().toISOString();
    localStorage.setItem(key,JSON.stringify(p));Object.assign(s,p);
    if(mirror)try{window.YayaNative?.mirror(pack(p))}catch{window.yayaBackupNotice?.('本机进度已保留，请检查备份。')}
    return p;
  }
  function record(s,mirror=false){current(s);return commit(s,mirror)}
  function snapshot(){
    const old=localStorage.getItem(key);
    if(!old)return;
    let list=[];try{list=JSON.parse(localStorage.getItem(archiveKey)||'[]');if(!Array.isArray(list))list=[]}catch{}
    localStorage.setItem(archiveKey,JSON.stringify([old,...list].slice(0,5)));
  }
  function merge(local,incoming){
    check(local.profileId===incoming.profileId);
    const careDates=unique([...local.careDates,...incoming.careDates]).sort();
    // Old versions have a count and a single last day. Do not add two overlapping estimates.
    const legacyUntil=[local.legacyUntil,incoming.legacyUntil].filter(Boolean).sort().at(-1)||'';
    const counted=s=>s.careDates.filter(day=>day<=legacyUntil).length;
    const baseline=Math.max(...[local,incoming].map(s=>s.legacyDays+counted(s)));
    const legacyDays=Math.max(0,baseline-counted({careDates}));
    return parse({...incoming,profileId:local.profileId,legacyDays,legacyUntil,days:legacyDays+careDates.length,careDates,
      learnedBy:{...local.learnedBy,...incoming.learnedBy},history:unique([...local.history,...incoming.history]),revision:Math.max(local.revision,incoming.revision)});
  }
  function highFive(p,day=today()){
    check(!!date(day)&&day===date(day));
    if(p.careDates.includes(day)||p.days>=15000)return false;
    const latest=current(p);
    if(!latest||latest.waterReady!==day||p.waterReady!==day||latest.careDates.includes(day)||latest.pending)return false;
    const chosen=L.upcoming(p);
    const q=parse({...p,careDates:[...p.careDates,day],days:p.days+1,waterReady:'',pending:'',learnedBy:{...p.learnedBy,[chosen.id]:p.guide},history:[...p.history.filter(id=>id!==chosen.id),chosen.id]});
    snapshot();record(q,true);Object.assign(p,q);return true;
  }
  function restore(s){
    const v=parse({...s,pending:'',rerun:'',waterReady:'',foods:[],declined:[]});
    const existing=localStorage.getItem(key);
    if(existing){
      let previous;
      try{previous=parse(JSON.parse(existing))}catch{localStorage.setItem(key+'.original',existing)}
      if(previous){
        if(previous.profileId===v.profileId){
          v.revision=Math.max(v.revision,previous.revision);
          if(!v.line)v.line=previous.line;
          if(!v.decline)v.decline=previous.decline;
        }
        snapshot();
      }
    }
    commit(v,false);
    try{
      if(window.YayaNative?.adoptBackup)window.YayaNative.adoptBackup(pack(v));
      else {window.YayaNative?.disconnectFile?.();window.YayaNative?.mirror?.(pack(v))}
    }catch{window.yayaBackupNotice?.('请检查安卓副本。')}
    return v;
  }
  function history(){
    try{return JSON.parse(localStorage.getItem(archiveKey)||'[]').map(row=>parse(JSON.parse(row)))}catch{return []}
  }
  return {read,parse,pack,record,guest,snapshot,merge,restore,history,highFive,today,date,clean,key,legacy,lang};
})();




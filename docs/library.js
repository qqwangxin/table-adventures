'use strict';
/** Namespaced data, no executable content or URLs. The engine owns the allowed models and movement clips. */
window.Library=(()=>{
  // Only migrate built-in identifiers, never family nicknames or custom namespaces.
  const aliases=new Map(Object.entries({"elsa": "elara", "anna": "annabelle", "bluey": "bree", "bingo": "pip", "peppa": "posy"}));
  function canonical(id){
    if(typeof id!=='string')return id;
    if(aliases.has(id))return aliases.get(id);
    return id.replace(/^breakfast\.([a-z]+)(?=\.|$)/,(_,rig)=>'breakfast.'+(aliases.get(rig)||rig));
  }
  const legacyOwners=new Map(Object.entries({bao:'elara',green:'annabelle',berry:'posy',egg:'lili',bunny:'pip'}));
  const core=window.BreakfastPack;
  const langCodes=['zh-CN','en-US','es-MX','fr-FR','de-DE','pt-BR','ja-JP','ko-KR','hi-IN','ar'];
  const people=new Map(),chapters=new Map(),stories=new Map(),rewards=new Map(),activities=new Map();
  const maps={characters:people,chapters,stories,rewards,activities};
  const allowed=(arr,key)=>new Set(arr.map(x=>x[key]));
  const rigs=allowed(core.characters,'rig'),props=allowed(core.rewards,'prop'),motions=allowed(core.rewards,'motion');
  const includes=(s,k)=>typeof s==='string'&&s.startsWith(k+'.');
  function insist(b){if(!b)throw Error('invalid pack')}
  const fields={
    root:'schema id version locale characters chapters stories rewards activities',
    characters:'id name role rig room theme color legacy',chapters:'id owner title goal',
    stories:'id chapter order cue speakerSlot line reward activity translations',
    rewards:'id title direction prop motion',activities:'id toddler preschool'
  };
  function only(item,key){
    insist(item&&typeof item==='object'&&!Array.isArray(item));
    const keys=fields[key].split(' ');insist(Object.keys(item).every(k=>keys.includes(k)));
  }
  function install(pack,preview=false){
    const builtin=pack===core;
    const ns=pack?.id;
    if(!builtin)only(pack,'root');
    insist(pack?.schema===1&&/^[a-z][a-z0-9-]{1,24}$/.test(ns)&&typeof ns==='string'&&(builtin||ns!=='breakfast'));
    insist(typeof pack.version==='string'&&/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/.test(pack.version)&&langCodes.includes(pack.locale));
    const valid=new Set(), staged={};
    const find=(key,id)=>staged[key]?.find(x=>x.id===id)||(includes(id,core.id)?maps[key].get(id):null);
    function text(value,limit=90){
      insist(typeof value==='string'&&value.trim().length>0&&value.length<=limit&&!/[<>\u0000-\u001f\u202a-\u202e]/u.test(value)&&!/(https?:|javascript:|data:|file:|www\.|吃光才能|不吃就|吃得快|饿死|喂我一口|再吃一口才)/iu.test(value));return value;
    }
    function code(id){insist(includes(id,ns)&&id.length<=78&&/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(id));return id}
    const add=(key,mapper)=>{
      const rows=pack[key]??[];
      insist(Array.isArray(rows)&&rows.length<=(builtin?500:100));
      staged[key]=rows.map(row=>{
        if(!builtin)only(row,key);
        const id=code(row?.id);
        insist(!valid.has(id)&&!Object.values(maps).some(m=>m.has(id)));valid.add(id);
        return {id,...mapper(row)};
      });
    };
    add('characters',r=>{
      // Story-only v1 characters were never selectable hosts. Keep their
      // chapters accessible, and let the family's current friend perform them.
      if(r.role==='pet'&&legacyOwners.has(r.rig))
        r={...r,legacy:true,role:'chapter',rig:legacyOwners.get(r.rig)};
      else{
        insist(r.role==='host');r={...r,rig:canonical(r.rig)};
      }
      insist(rigs.has(r.rig)&&typeof r.color==='string'&&/^[0-9a-f]{6}$/i.test(r.color)&&[undefined,false,true].includes(r.legacy));
      return {name:text(r.name,18),rig:r.rig,role:r.role,room:text(r.room,32),theme:text(r.theme),color:r.color,legacy:r.legacy===true};
    });
    add('chapters',r=>{
      r={...r,owner:canonical(r.owner)};
      const author=find('characters',r.owner);
      const fallback=typeof r.owner==='string'&&r.owner.startsWith('breakfast.')&&legacyOwners.get(r.owner.slice(10));
      if(author?.role==='chapter'||fallback)r.owner='breakfast.'+(fallback||author.rig);
      insist(find('characters',r.owner));return {title:text(r.title,30),goal:text(r.goal),owner:r.owner};
    });
    add('rewards',r=>{
      insist(props.has(r.prop)&&motions.has(r.motion));
      if(!builtin)insist(core.rewards.some(x=>x.prop===r.prop&&x.motion===r.motion));
      return {title:text(r.title,30),direction:text(r.direction),prop:r.prop,motion:r.motion};
    });
    add('activities',r=>({toddler:text(r.toddler),preschool:text(r.preschool)}));
    add('stories',s=>{
      const chapter=find('chapters',s.chapter);
      insist(chapter&&includes(s.chapter,ns)&&['host','pet'].includes(s.speakerSlot));
      insist(Number.isSafeInteger(s.order)&&s.order>=1&&s.order<=100);
      const reward=find('rewards',s.reward),activity=find('activities',s.activity);
      insist(reward&&activity);
      const translations={};
      if(s.translations!=null){
        insist(typeof s.translations==='object'&&!Array.isArray(s.translations));
        for(const [lang,words] of Object.entries(s.translations)){
          insist(langCodes.includes(lang)&&lang!==pack.locale);
          translations[lang]=text(words,130);
        }
      }
      return {translations:Object.freeze(translations),chapter:s.chapter,owner:chapter.owner,cue:text(s.cue,40),speakerSlot:'host',order:s.order,line:text(s.line,130),locale:pack.locale,reward:reward.id,activity:activity.id};
    });
    insist(staged.stories.length+staged.characters.length>0);
    insist(new Set(staged.stories.map(s=>s.chapter+'#'+s.order)).size===staged.stories.length);
    staged.characters=staged.characters.filter(c=>c.role==='host');
    if(!preview)for(const [k,rows] of Object.entries(staged))for(const row of rows)maps[k].set(row.id,Object.freeze(row));
    return staged;
  }
  install(core);
  const route=core.playlists[0].stories.slice(), milestones=[1,5,8,11,14];
  const live=(id)=>stories.get(id);
  const members=(role)=>Array.from(people.values()).filter(p=>p.role===role);
  const person=(key,role)=>people.get(key)?.role===role?people.get(key):members(role)[0];
  function pool(profile){
    const owners=[profile.guide];
    const rows=Array.from(stories.values());
    const prefs=profile.chapter?rows.filter(s=>s.chapter===profile.chapter).sort((a,b)=>a.order-b.order):[];
    const candidates=owners.map(k=>rows.filter(s=>s.owner===k));
    const prefer={drive:/小车|巴士|汽车|邮差|车道/,swim:/泳|水|鱼|湖/,animals:/森林|小鸭|动物|兔子|邻居/,outdoors:/花园|公园|露营|雪/}[profile.interest];
    const rank=(s)=>!!prefer?.test(chapters.get(s.chapter)?.title);
    for(const group of candidates)group.sort((a,b)=>Number(rank(b))-Number(rank(a)));
    for(let i=0;i<Math.max(...candidates.map(g=>g.length));i++)for(const c of candidates)if(c[i])prefs.push(c[i]);
    return Array.from(new Set([...prefs,...rows]));
  }
  // The historical route indexes the animation choreography. The learning order is separate.
  const itinerary=[...new Set([route[4],'breakfast.bree.16.story',route[7],route[10],route[13],...route])];
  function upcoming(p){
    const claimed=new Set(p.history);
    const intro=itinerary.find(k=>!claimed.has(k));
    if(intro)return live(intro);
    const options=pool(p);
    return options.find(s=>!claimed.has(s.id))||options[p.days%options.length];
  }
  function earned(p){return [...new Set(p.history)].map(live).filter(Boolean)}
  function last(p){return earned(p).at(-1)||null}
  function view(story,age=2){
    if(!story)return null;
    const activity=activities.get(story.activity),reward=rewards.get(story.reward);
    return {...story,...reward,id:story.id,play:age<4?activity.toddler:activity.preschool,chapterTitle:chapters.get(story.chapter).title};
  }
  return {canonical,itinerary,members,person,chapters,people,stories,rewards,activities,route,milestones,live,upcoming,earned,last,view,install,langCodes};
})();

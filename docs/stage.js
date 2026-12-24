'use strict';
window.BreakfastStage=(()=>{
 const {T,pi,tau,v,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,star,canvas,paint,shadow,release,bake,joint,hot,smooth,arc}=Clay;
 const close=['rules','wish','garden','water','grown','rest','memory'];
 const dining=['wash','prepare','tray','photo','confirm','meal','taste','refuse','repeat','done','listen'];
 const theater=['play','collection','ar','place'];
 const mix=(a,b,f)=>a+(b-a)*f;
 function start(mount,handlers){
   const gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
   const canvas=gl.domElement;
   canvas.setAttribute('aria-label','3D');gl.outputColorSpace=T.SRGBColorSpace;
   gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.setClearColor(0x000000,0);mount.replaceChildren(canvas);
   const scene=new T.Scene(),lights=Rooms.softLight(scene),cam=new T.PerspectiveCamera(40,.5,.045,55);
   let economy=false,slowCount=0,started=false,tracked=false,validPose=false,contextMissing=false;
   const trackedView=new T.Matrix4(),trackedProjection=new T.Matrix4();
   function tracking(enabled){
     if(tracked===enabled)return;
     tracked=enabled;validPose=false;
     cam.matrixAutoUpdate=!tracked;camReady=false;
     if(!tracked){cam.scale.set(1,1,1);cam.updateProjectionMatrix()}
   }
   function updatePose(a){
     if(!tracked)return;
     validPose=Array.isArray(a)&&a.length===32&&a.every(n=>Number.isFinite(n)&&Math.abs(n)<1e5);
     if(validPose){
       trackedView.fromArray(a,0);trackedProjection.fromArray(a,16);
       validPose=Math.abs(trackedView.determinant())>1e-10&&Math.abs(trackedProjection.determinant())>1e-10;
     }
     if(!validPose)onStage.visible=false;
     return validPose;
   }
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const main=group(scene),onStage=group(scene);
   const journal=hot(group(main,-.869,1.065,-.524),'journal');
   for(let i=0;i<3;i++){
     const volume=group(journal,0,.071+i*.151,0),color=[0x337478,0xd47452,0x4575b5][i];
     volume.rotation.y=[.11,-.16,.18][i];
     box(volume,0xffebbf,0,0,0,.804,.114,.52);
     for(const sign of [-1,1])box(volume,color,0,sign*.06,0,.86,.031,.567);
     box(volume,color,-.408,0,0,.051,.14,.558);
   }
   const badge=star(journal,0xffc454,0,.801,0,.291,5,.58,'glaze');
   const hostShadow=shadow(main,0,.062,0,1.34,.926,.47);
   const bookShadow=shadow(main,-.869,1.059,-.524,1.228,1.045,.52);
   const wishSki=hot(ToyShow.makeProp('ski'),'dream');
   main.add(wishSki);
   // The keepsake book is a 3D surface. Its leaves and toy can both be tapped.
   const album=hot(group(main,-.025,1.092,-.194),'keepsake'),flap=group(album);
   album.rotation.y=-.21;album.visible=false;
   for(const side of [-1,1]){
     const cover=group(album);cover.rotation.z=side*.052;
     box(cover,0x15776d,.201*side,.012,0,.408,.043,.548,.019);
     for(let j=0;j<3;j++)box(cover,j===1?0xf6d69c:0xfff3cb,.199*side,.036+j*.011,0,.38,.015,.515,.006);
     for(const edge of [-1,1])box(cover,0xe5aa42,.352*side,.008,edge*.224,.095,.048,.068,.017);
     bake(cover);
   }
   const spine=cyl(album,0x2b7466,0,.026,0,.031,.031,.538,12);spine.rotation.x=pi/2;
   flap.position.set(0,.073,0);box(flap,0xfff7d4,.189,0,0,.381,.011,.494,.005);
   const stamp=star(flap,0xf0b94e,.21,.01,.07,.054,5,.5);stamp.rotation.x=-pi/2;
   // Keep the empty space inside the swing, handles and thin runners tappable.
   const touchBox=new T.Mesh(new T.BoxGeometry(.84,.681,.59),new T.MeshBasicMaterial({visible:false}));
   touchBox.position.y=.338;album.add(touchBox);
   const toyMount=group(album,0,.084,0);
   const toyShade=shadow(album,0,.084,0,.53,.28,.36);
   let trinket=null,albumOpen=-100,bookDuck=null,bookChapter=0;
   function placeGift(story,turn){
     release(trinket);trinket=null;bookDuck=null;bookChapter=Library.route.indexOf(story?.id)+1;
     album.visible=!!story;if(!story)return;
     const type=story.prop==='book'?'read':story.prop;
     const gift=group();
     if(type==='duck'||bookChapter===2){
       bookDuck=Actors.duck();gift.add(bookDuck);
       if(bookChapter===10){
         const music=ToyShow.makeProp('note');music.position.set(.204,.339,.072);music.scale.setScalar(.514);gift.add(music);
       }
     }else{
       const obj=ToyShow.makeProp(type);gift.add(obj);
       if(type==='ski')obj.rotation.set(-1.29,.045,.12);
       if(type==='track')obj.rotation.set(.907,-.35,.02);
       if(type==='slope'){
         const sign=ToyShow.makeProp('flag');gift.add(sign);sign.position.set(.104,.178,-.087);sign.scale.setScalar(.639);
       }
       if(bookChapter===8){
         bookDuck=Actors.duck();gift.add(bookDuck);bookDuck.scale.setScalar(.606);bookDuck.position.set(.204,0,.228);
       }
       if(bookChapter===9)leaf(gift,0x65af36,.004,.236,.136,.26,.079,.56);
     }
     const bounds=new T.Box3().setFromObject(gift),center=bounds.getCenter(v()),extent=bounds.getSize(v());
     const fit=Math.min(2.2,.595/Math.max(.05,extent.x,extent.z),.466/Math.max(.05,extent.y));
     trinket=group(toyMount);trinket.add(gift);
     gift.position.set(-center.x,-bounds.min.y,-center.z);trinket.scale.setScalar(fit);
     albumOpen=time;flap.userData.direction=turn||1;
   }
   const stars=Array.from({length:12},(_,i)=>star(main,i%3===0?0xfff7c8:i%3===1?0xffb342:0xffe5a1,0,0,0,.032+.014*(i%3),4,.35,'glow'));
   const ray=new T.Raycaster(),pointer=new T.Vector2();
   let gesture,gestureAt=0,contactAt=null;
   let world,guide,plate,plateShape,tableArt,heroDish='',key='home',data={},was='',startTime=0,pause=false,time=0,last=0,camReady=false,voice='',still=false;
   let hostId='',handFood,committed=false,chewAt=-100,chewFood,inviteAt=-100,greetAt=-100,celebrateAt=-100,somersaultAt=-100;
   let page=[],anim=[],grab=null,currentView=v(),currentTarget=v(),goal=v(),target=v(),move=v(),slide=v(),moving=0;
   let startPos=v(),endPos=v(),path=[],duration=0,travelStart=0,walkDistance=0,inspect=false,guiScreen=[];
   let castStage=null,photoPoint=null,focusTime=0,focusIndex=-1,propStage=null,mealActive=false,tabletop=false,seedTime=0,bridge;
   const homescreen=v(-.065,.061,1.191),mealPoint=v(.582,.237,-1.916),sidePoint=v(-.031,.233,-1.951);
   const homeIds=['home','intro','guide','account','profile'];
   const rayItems=()=>castStage?castStage.targets():[...page.map(ob=>ob.obj),...anim.map(ob=>ob.obj),...(album.visible?[album]:[]),...(propStage?.targets||[]),guide?.root,journal,plate,wishSki].filter(Boolean);
   const status={calls:0,triangles:0,frames:0,ms:0};
   function setSize(){
     const w=mount.clientWidth||innerWidth,h=mount.clientHeight||innerHeight;
     gl.setPixelRatio(Math.min(window.devicePixelRatio||1,economy?1.17:1.7,Math.sqrt((economy?920000:2050000)/(w*h))));
     gl.setSize(w,h,false);cam.aspect=w/h;
     if(w/h>=1.2&&!tabletop)cam.setViewOffset(w,h,Math.round(.151*w),0,w,h);
     else cam.clearViewOffset();
     cam.updateProjectionMatrix();
     if(tabletop&&!tracked&&key==='ar'&&photoPoint){
       const photo=document.getElementById('still');
       const scale=photo?.width&&Math.max(w/photo.width,h/photo.height);
       if(scale){
         const b=canvas.getBoundingClientRect();
         camReady=false;
         placeAt({x:b.left+w/2+photoPoint[0]*scale,y:b.top+h/2+photoPoint[1]*scale},true);
       }
     }
   }
   const obs=new ResizeObserver(setSize);obs.observe(mount);setSize();
   function getArt(g){
     // Browsing another landscape must not re-create the friend's rig or face textures.
     const newHost=!guide||g!==hostId;
     if(newHost){
       const pos=guide?guide.root.position.clone():homescreen;
       release(guide?.root);
       guide=Actors.host(g);main.add(hot(guide.root,'host'));guide.root.position.copy(pos);hostId=g;
       gesture=Gestures.create(guide);
       guide.root.scale.setScalar(['elara','annabelle'].includes(g)?1:g==='bree'||g==='pip'?1.032:1.064);
     }
     if(newHost||world?.slot!==data.slot||world?.country!==data.country){
       release(world?.root);
       world=Rooms.furniture(g,data.slot,data.country);main.add(world.root);
     }
   }
   function clearFood(){
     release(plate);plate=null;anim=[];heroDish='';
     for(const p of page)release(p.obj);page=[];
     release(tableArt);tableArt=null;
     cancelBite();
   }
   // Keep every slot in place. Only replace the changing model, never reflow the plate.
   const dishBox=new T.Box3(),dishCenter=v(),dishSize=v();
   function setCount(slot,count){
     const {id,obj,shade}=slot;
     const remaining=Food.remaining(id,count);
     const used=Food.servings(id)-remaining;
     if(slot.scoops===used)return;
     release(slot.model);
     slot.scoops=used;slot.left=remaining;
     obj.userData.action=remaining?'food:'+id:'';
     slot.model=Kitchen.food(id,used);
     const shown=remaining>0||Kitchen.stays(id);
     obj.visible=shade.visible=shown;
     if(shown){
       dishBox.setFromObject(slot.model).getCenter(dishCenter);
       slot.center=dishCenter.clone();
       dishBox.getSize(dishSize);
       const k=slot.scale;
       shade.position.set(obj.position.x+k*dishCenter.x,.076,obj.position.z+k*dishCenter.z);
       shade.scale.set((dishSize.x+.10)*k,(dishSize.z+.09)*k,1);
     }
     obj.add(slot.model);
   }
   function setDishes(ids,taken){
     const food=ids.slice(0,8),hash='dish'+food.join('|');
     if(hash===heroDish){
       if(taken)for(const slot of anim)setCount(slot,taken[slot.id]||0);
       return;
     }
     clearFood();heroDish=hash;
     plate=Kitchen.plate(main,.644,1.074,-.891,.603);hot(plate,'plate');
     const len=food.length;
     const defaults=[[],[[0,0,.99]],[[-.255,.01,.769],[.247,0,.749]],[[-.218,-.102,.679],[.126,.189,.593],[.217,-.156,.632]]];
     const slots=defaults[len]||Array.from({length:len},(_,i)=>{
       const a=pi*1.2+tau*i/len;
       return [Math.sin(a)*.34,Math.cos(a)*.328,len<5?.562:len<7?.495:.402];
     });
     for(const [i,id] of food.entries()){
       const [x,z,sc]=slots[i];const obj=group();obj.name='slot-'+id;
       obj.position.set(x/.603,.074,z/.603);obj.scale.setScalar(sc/.603);obj.rotation.y=.07*(i%2?1:-1);
       const shade=shadow(plate,x/.603,.076,z/.603,.626,.51,.25);
       plate.add(obj);
       const slot={obj,id,scale:sc/.603,shade};
       setCount(slot,taken?.[id]||0);anim.push(slot);
     }
   }
   function tray(items){
     const hash='tray'+items.join('|');if(hash===heroDish)return;
     clearFood();heroDish=hash;tableArt=group(main,.542,1.069,-.627);tableArt.scale.setScalar(.709);
     box(tableArt,world.band,0,.026,0,2.086,.078,2.039,.037);
     box(tableArt,world.top,0,.061,0,2.063,.044,2.019,.022);
     for(const [i,id] of items.entries()){
       const x=i%2?.493:-.493,z=i<2?-.481:.473;
       const obj=hot(Kitchen.plate(tableArt,x,.084,z,.423),'pick:'+id);
       const piece=Kitchen.food(id);piece.scale.setScalar(1.28);piece.position.set(0,.093,-.055);obj.add(piece);
       const rim=ring(obj,0x18966d,0,.174,0,.958,.034,false);rim.rotation.x=-pi/2;
       page.push({obj,piece,rim,id,base:.084});
     }
   }
   function walk(to){
     if(guide.root.position.distanceTo(to)<.06){guide.root.position.copy(to);duration=0;return}
     startPos=guide.root.position.clone();endPos=to.clone();travelStart=time;
     const around=startPos.z*to.z<0;
     if(around){
       const back=to.z<0;
       const anchors=[v(1.563,.048,.771),v(2.188,.036,.566),v(2.252,.049,-1.578),v(1.78,.166,-1.925)];
       if(!back)anchors.reverse();
       path=[startPos,...anchors,endPos];duration=motion.matches?.001:2.06;
     }else{path=[startPos,endPos];duration=motion.matches?.001:.56}
     bridge=new T.CatmullRomCurve3(path);walkDistance=bridge.getLength();
   }
   function travel(){
     const t=(time-travelStart)/duration;
     if(!duration||t>=1){if(duration)guide.root.position.copy(endPos);duration=0;return {walk:0,turn:0}}
     const u=smooth(t),pos=bridge.getPointAt(u),dir=bridge.getTangentAt(u);
     guide.root.position.copy(pos);const w=Math.pow(arc(t),.6);
     let angle=Math.atan2(dir.x,dir.z);if(path.length===2)angle*=.36;
     if(path.length>2&&endPos.z<0&&angle<0)angle+=tau;
     if(path.length>2&&endPos.z<0&&u>.7)angle=mix(angle,tau,smooth((u-.7)/.30));
     else angle*=Math.min(1,w*2.5);
     return {walk:w,turn:angle};
   }
   function show(next,profile){
     const prevGuide=guide,prevKey=key,prevData=data;
     was=prevKey;key=next;data={slot:'breakfast',country:'home',...profile};
     gestureAt=time;contactAt=key==='grown'?time:null;
     if(key==='trip'||prevKey==='trip'){
       if(!motion.matches)mount.animate?.([{opacity:.32},{opacity:1}],{duration:320,easing:'ease-out'});
       camReady=false;
     }
     if(key!==prevKey||next==='grown')startTime=time;
     if(prevKey==='tray'&&key!=='tray')handlers.layout?.([]);
     if(key==='guide'){
       if(!guide)getArt(data.previous||'elara',);
       const names=data.cast||Library.members('host').map(c=>c.rig);
       const index=data.castIndex??Math.max(0,names.indexOf(data.guide));
       if(!castStage){castStage=Rooms.rotunda(names,index);scene.add(castStage.root)}
       else castStage.focus(index);
       duration=0;camReady=false;main.visible=false;onStage.visible=false;
       lights.set(false);scene.background=new T.Color(0xccebf6);
       handlers.changed?.(key);return;
     }
     if(castStage){
       release(castStage.root);castStage=null;
       cam.fov=40;cam.updateProjectionMatrix();camReady=false;
       if(!motion.matches)mount.animate?.([{opacity:.25},{opacity:1}],{duration:315,easing:'ease-out'});
     }
     getArt(data.guide||'elara',);
     world.windowView(key==='trip');
     const seek=close.includes(key),meal=dining.includes(key),stage=theater.includes(key);
     if(prevKey==='meal'&&next!=='meal')cancelBite();
     if(key==='listen'||stage||key==='done'||key==='refuse'||key==='taste')cancelBite();
     if(!stage&&propStage){propStage.dispose();propStage=null}
     if(stage&&(!propStage||data.days!==prevData.days||data.story?.id!==prevData.story?.id||prevKey!==key||prevGuide!==guide||data.replay!==prevData.replay)){
       propStage?.dispose();
       propStage=window.ToyShow?.build(onStage,data.guide,data.days,data.story,key);
       seedTime=time;
     }
     if(next==='grown')celebrateAt=time;
     if(next==='memory'||prevKey==='memory')placeGift(next==='memory'?data.gift:null,data.turn);
     if(next==='tray')tray(data.tray);else setDishes(data.foods||['egg','bread','berry'],data.plateTaken);
     const seatRise={elara:0,posy:.073,bree:.139,pip:.136,lili:.099}[hostId]||0;
     const desired=(meal||key==='connect'&&data.atTable)?mealPoint.clone().add(v(0,seatRise,0)):seek?sidePoint.clone().add(v(0,seatRise+.026,0)):homescreen;
     if(!prevGuide||!camReady||stage){duration=0;guide.root.position.copy(desired)}
     else if(!duration||endPos.distanceTo(desired)>.02)walk(desired);
     if(stage||theater.includes(prevKey)){camReady=false;duration=0;guide.root.position.copy(desired)}
     if(prevGuide!==guide||prevKey!==key){inviteAt=time;focusIndex=-1}
     const arMode=key==='ar'||key==='place';
     if(arMode!==tabletop){tabletop=arMode;setSize()}
     lights.set(world.cold,false,data.slot);
     main.visible=!stage;onStage.visible=stage;
     scene.background=tabletop?null:new T.Color(world.cold?0xd7eaff:0xffdfc8);
     if(key!=='ar'||prevKey!=='ar'||tracked){slide.set(0,0,0);photoPoint=null}
     move.set(0,0,0);
     handlers.changed?.(key);
   }
   function cancelBite(){release(handFood);handFood=null;chewFood=null;chewAt=-100;committed=false}
   function pointAt(id){focusTime=time;focusIndex=anim.findIndex(p=>p.id===id)}
   function bite(id){
     const chosen=anim.find(p=>p.id===id);
     if(!chosen?.left||time-chewAt<2.64)return false;
     cancelBite();chewFood=chosen;chewAt=time;
     handFood=Kitchen.portion(id,chosen.scoops);
     handFood.userData.pickup=chosen.model.userData.pickup;
     main.add(handFood);
     handFood.visible=false;return true;
   }
   function eating(){
     const t=time-chewAt;
     if(!handFood)return {bite:0,chew:0};
     const bite=smooth((t-.12)/1.06)*(1-smooth((t-1.42)/.69)),chew=smooth((t-1.27)/.176)*(1-smooth((t-2.52)/.354));
     if(t>2.91)cancelBite();
     return {bite,chew};
   }
   const point=v(),center=v(),hand=v(),mouth=v(),item=v();
   // Two-link reach. Work in the torso's local frame so the joints follow the animated body.
   const down=v(0,-1,0),dir=v(),pole=v(),wrist=v(),u1=v(),u2=v(),desired=v();
   const upperQ=new T.Quaternion(),lowerQ=new T.Quaternion(),invQ=new T.Quaternion();
   function reach(arm,world,amount){
     const {shoulder,elbow,hand}=arm;
     wrist.copy(world);shoulder.parent.worldToLocal(wrist);
     dir.subVectors(wrist,shoulder.position);
     const a=-elbow.position.y,b=-hand.position.y;
     const d=Math.max(Math.abs(a-b)+.003,Math.min(dir.length(),a+b-.002));
     dir.normalize();pole.set(-1,-1.13,.28);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
     const along=(a*a+d*d-b*b)/(2*d),bend=Math.sqrt(Math.max(0,a*a-along*along));
     u1.copy(dir).multiplyScalar(along).addScaledVector(pole,bend);
     u2.copy(dir).multiplyScalar(d).sub(u1).normalize();
     upperQ.setFromUnitVectors(down,u1.normalize());
     lowerQ.setFromUnitVectors(down,u2);
     invQ.copy(upperQ).invert();lowerQ.premultiply(invQ);
     shoulder.quaternion.slerp(upperQ,amount);elbow.quaternion.slerp(lowerQ,amount);
     hand.rotation.x=-.16-.21*amount;
   }
   const utensilUp=v(0,1,0),grip=v(),utensilAxis=v();
   function held(){
     if(!handFood||!chewFood)return;
     const t=time-chewAt;
     const arm=guide.arms[0],part=handFood.userData.serving;
     const sip=part.kind==='sip',spoon=part.kind==='spoon',tool=spoon||sip;
     const up=smooth((t-.545)/.657),pick=smooth((t-.216)/.304);
     const lower=smooth((t-1.404)/.616),lift=up*(1-lower);
     const extend=smooth(t/.474)*(1-smooth((t-(tool?1.85:1.409))/.684));
     const pickup=handFood.userData.pickup;
     if(pickup)chewFood.obj.localToWorld(item.fromArray(pickup));
     else{
       chewFood.obj.getWorldPosition(item);
       item.y+=sip?.419*chewFood.scale*.603:spoon?.242*chewFood.scale*.603+.025:.072;
     }
     guide.mouth.m.getWorldPosition(mouth);mouth.z+=sip?.021:.044;mouth.y-=sip?.007:.013;
     desired.set(.373+.052*(item.x-.53),1.192,-1.434);
     desired.lerp(mouth,lift);desired.y+=.081*arc(lift)-(spoon?.062:sip?.095:.048)*lift;
     desired.x-=(spoon?.159:sip?.108:.078)*lift;
     desired.z+=(spoon?.071:sip?.114:-.02)*lift;
     reach(arm,desired,extend);
     arm.hand.getWorldPosition(hand);
     hand.z+=.028;hand.y+=.024;
     const contact=smooth((t-.89)/.311)*(1-smooth((t-1.413)/.306));
     grip.copy(hand);
     if(spoon){grip.x+=.145;grip.y+=.046;grip.z-=.023}
     if(sip){grip.x+=.058;grip.y+=.081;grip.z-=.081}
     const returning=smooth((t-1.80)/.319),transfer=pick*(1-returning);
     handFood.position.lerpVectors(item,grip,transfer);
     handFood.position.y+=arc(transfer)*.092;
     handFood.position.lerp(mouth,contact);
     handFood.visible=t>.216&&t<(tool?2.12:1.455);
     const take=smooth((t-.20)/.168),eat=1-smooth((t-1.175)/.236);
     if(spoon){
       part.spoon.rotation.x=.12+.259*lift;
       part.piece.scale.setScalar(take*eat);
       part.spoon.scale.setScalar(take*(1-returning));
       utensilAxis.subVectors(hand,handFood.position);
       part.shaft.scale.set(take*(1-returning),utensilAxis.length(),take*(1-returning));
       part.shaft.quaternion.setFromUnitVectors(utensilUp,utensilAxis.normalize());
     }else if(sip){
       handFood.rotation.x=-.737*lift;
       handFood.scale.setScalar(mix(chewFood.scale*.603,.441,transfer));
     }else if(pickup){
       const turn=chewFood.id==='sausage'?1.57:0;
       handFood.rotation.set(.44*lift,mix(chewFood.obj.rotation.y,turn,pick),.21*lift);
       part.piece.scale.setScalar(mix(chewFood.scale*.603,.296,pick)*eat);
     }else{
       handFood.rotation.set(.215+.35*up,.213*pick,.232*up);
       part.piece.scale.setScalar(take*eat);
     }
     // One pickup, one debit. The voice request itself never consumes anything.
     if(!committed&&t>(pickup?.216:.425)){
       committed=true;
       setCount(chewFood,chewFood.scoops+1);
       handlers.taken?.(chewFood.id,chewFood.scoops);
       handlers.fx?.('china');
     }
   }
   function refreshCamera(dt,run,now){
     if(tracked&&validPose&&tabletop){
       cam.projectionMatrix.copy(trackedProjection);
       cam.projectionMatrixInverse.copy(trackedProjection).invert();
       cam.matrix.copy(trackedView).invert();
       cam.updateMatrixWorld(true);
       return;
     }
     const mode=key,aspect=cam.aspect,width=Math.max(.34,aspect);
     let dy=0;
     if(mode==='trip'){
       goal.set(0,4.24,2.77);target.set(0,2.816,-7.94);
       if(aspect>1.2)target.x+=1.17;
     }else if(mode==='connect'){
       const seated=data.atTable;
       const z=seated?-1.916:1.191,x=seated?.582:-.065,y=seated?.24:.061;
       goal.set(x+.09,y+1.556,z+(aspect>.85?3.37:3.16));
       target.set(x+.077,y+(seated?1.17:1.014),z+.11);
     }else if(theater.includes(mode)){
       goal.set(0,1.523,3.637);target.set(0,.445,0);
       if(!tabletop&&!motion.matches){
         const age=time-seedTime;
         const turn=smooth(age/5.8)-smooth((age-6.35)/5.36);
         const meeting=arc((age-4.92)/5.11),reveal=smooth((age-9.06)/2.13);
         goal.x=-.29+.64*turn+.29*reveal;
         goal.y+=.17*arc(age/6.4);
         goal.z-=.28*meeting+.11*arc(age/5.76);
         target.y+=.13*reveal;
         if(['ski','slide'].includes(data.story?.motion)){
           const follow=smooth((age-3.18)/4.24);
           target.x=(.087-.177*follow)*(1-reveal);
           target.y=.641-.253*follow+.21*reveal;
           goal.y+=.248*(1-follow);
         }
         if(data.story?.motion==='swing')target.y+=.155;
       }
       if(tabletop){goal.set(0,1.99,4.174);target.set(0,.69,0)}
     }else if(run.walk>0&&path.length>2&&close.includes(mode)){
       // Pan first to the object a child is being asked to choose, while the host walks around.
       const approach=smooth((time-travelStart)/duration);
       goal.set(-.823+.229*approach,2.539-.49*approach,4.846-1.429*approach);
       target.set(-.655+.103*approach,1.439+.047*approach,-.613);
     }else if(run.walk>0&&path.length>2&&mode==='home'){
       const hero=guide.root.position,amount=1-smooth((time-travelStart)/duration);
       goal.set(.646*amount,2.978-.38*amount,7.281-1.323*amount);
       target.set(hero.x*.45*amount,1.087+.13*amount,hero.z*.41*amount);
     }else if(run.walk>0&&path.length>2&&mode==='wash'){
       const hero=guide.root.position;goal.set(hero.x*.98+.29,2.343,hero.z+4.923);target.set(hero.x*.91,1.11,hero.z-.20);
     }else if(mode==='tray'){
       goal.set(.542,4.874,1.107);target.set(.542,1.103,-.868);
     }else if(dining.includes(mode)){
       goal.set(.60,2.327,2.282);target.set(.591,1.334,-1.165);
       if(['wash','prepare','photo','confirm'].includes(mode)){goal.set(.58,1.977,2.422);target.set(.564,1.147,-1.295)}
     }else if(close.includes(mode)){
       goal.set(-.008,1.896,1.823);target.set(-.036,1.412,-1.75);
       if(mode==='memory'){goal.set(-.483,2.547,4.362);target.set(-.414,1.389,-.512)}
       
     }else{
       goal.set(0,2.978,7.281);target.set(0,1.087,0);
       if(mode==='account'){goal.set(0,1.46,6.01);target.set(aspect>1.2?.95:0,aspect>1.2?.94:.265,1.2)}
       if(key==='guide'||key==='intro'){goal.set(.081,1.63,5.07);target.set(-.152,1.061,.704)}
     }
     if(aspect>.85&&mode!=='tray'){
       const zoom=aspect>1.2?.91:.946;goal.sub(target).multiplyScalar(zoom).add(target);
       if(close.includes(mode))target.x+=.36;
     }
     if(width<.494)goal.sub(target).multiplyScalar(.494/width).add(target);
     if(!camReady||motion.matches){
       currentView.copy(goal);currentTarget.copy(target);camReady=true;
     }else{
       const blend=1-Math.exp(-dt*(duration>0?6.28:6.46));
       currentView.lerp(goal,blend);currentTarget.lerp(target,blend);
     }
     if(!grab)move.lerp(center,1-Math.exp(-dt*6.3));
     cam.position.copy(currentView);
     const range=cam.position.distanceTo(currentTarget);
     if(mode!=='tray'){
       cam.position.x+=move.x*range*.35;cam.position.y+=move.y*range*.22;
       if(!motion.matches&&!tabletop){
         cam.position.x+=Math.sin(now*.522)*.018;cam.position.y+=Math.sin(now*.68)*.011;
       }
     }
     cam.lookAt(currentTarget);cam.updateMatrixWorld();
   }
 function roomFrame(t,run,dt){
    const water=key==='water'||key==='grown',closeUp=close.includes(key);
    const meal=dining.includes(key),focus=key==='tray';
    const elapsed=time-startTime,hello=arc((time-inviteAt)/1.373),welcome=hello*(key==='intro'||key==='guide'||key==='home'?1:.16);
    const wash=key==='wash',serving=key==='meal'||key==='taste'||key==='refuse';
    const eatingNow=eating();
    const flipElapsed=(time-somersaultAt)/1.044;
    const jump=arc(flipElapsed);
    const tip=key==='grown'?time-celebrateAt:-8,celebrate=arc((tip-1.23)/1.89);
    world.tick(t,motion.matches);
    if(key==='trip'){
      guide.root.visible=hostShadow.visible=journal.visible=bookShadow.visible=wishSki.visible=false;
      if(plate)plate.visible=false;
      stars.forEach(s=>s.visible=false);
      return;
    }
    hostShadow.position.x=guide.root.position.x;hostShadow.position.z=guide.root.position.z;
    guide.root.visible=true;hostShadow.visible=guide.root.position.z>-.25;
    wishSki.visible=key==='wish';
    if(wishSki.visible){
      const show=smooth((elapsed-.10)/.64);
      wishSki.position.set(-.08,1.319+.028*Math.sin(t*2.22)+.038*hello,.031);
      wishSki.rotation.set(1.93,.055+.124*Math.sin(t*1.49),.205);
      wishSki.scale.setScalar((.519+.045*hello)*show);
    }
    if(album.visible){
      const dt=motion.matches?1:time-albumOpen;
      if(bookDuck)Actors.animateDuck(bookDuck,t,Math.pow(Math.max(0,Math.sin(t*4.93)),8),bookChapter===1?0:1);
      const flip=smooth(dt/.415);
      flap.visible=flip<1;flap.rotation.z=(flap.userData.direction>0?flip:1-flip)*(pi-.08)+.04;
      const rise=smooth((dt-.119)/.474);
      toyMount.scale.setScalar(.001+rise*(1+.066*arc((dt-.42)/.375)));
      toyMount.rotation.y=.13+.38*Math.sin(t*1.68)+.655*(1-rise)*flap.userData.direction;
      toyMount.position.y=.102+.062*arc((dt-.224)/.56)+.018*(1+Math.sin(t*2.96));
      toyShade.visible=rise>.2;
    }
    journal.visible=bookShadow.visible=key!=='connect'&&!meal&&!album.visible&&!closeUp&&key!=='account';
    badge.position.y=.81+.073*Math.sin(2*t);
    badge.rotation.y=.42*Math.sin(1.66*t);
    badge.rotation.z=.125*Math.cos(2.1*t);
    // Look up for the overhead tray shot and glance down at food between lines.
    const plateGlance=smooth((Math.cos(elapsed*1.09-2.23)+.29)/1.29);
    const watchMeal=serving&&voice!=='host'&&eatingNow.chew===0;
    const elapsedHi=time-greetAt;
    const glance=arc(elapsedHi/.61)*(motion.matches?.21:1);
    const greetWave=smooth((elapsedHi-.25)/.39)*(1-smooth((elapsedHi-1.68)/.48));
    const gaze=greetWave>.05?.23:closeUp?-.16:focus?.97:watchMeal?.19-.46*plateGlance:meal?.244:.18;
    Actors.pose(guide,t,{...eatingNow,walk:run.walk,wave:Math.max(welcome,greetWave,water?.94:0),look:glance>.01?-.89*glance:greetWave>.05?.02:run.walk>.08?0:serving?.08*Math.sin(t):closeUp?.025:focus?.18*Math.sin(t):Math.sin(t*.81)*.373,
      turn:-.56*glance+.042*greetWave,eyesY:gaze,greeting:greetWave,
      wash:wash?1:0,teach:focus?.44:0,point:dining.includes(key)&&!focus&&!wash&&!serving?.54*hello:0,
      joy:Math.max(greetWave*.31,celebrate*.86,!meal?arc((time-inviteAt-.25)/1.396)*.24:0),jump:!meal?.09*hello+.045*celebrate:0,
      speaking:voice==='host'&&eatingNow.chew===0&&eatingNow.bite===0,mood:key==='refuse'?'listen':''});
    const lookScale=key==='home'||key==='account'||key==='profile'?.765:1;
    const sz=(['elara','annabelle'].includes(hostId)?1:hostId==='bree'||hostId==='pip'?1.032:1.064)*lookScale;
    guide.root.scale.setScalar(guide.root.scale.x+(sz-guide.root.scale.x)*(camReady?1-Math.exp(-dt*6.4):1));
    guide.root.rotation.y=run.turn+(closeUp?-.044*smooth(elapsed/.46)*(1-run.walk):0);
    if(handFood){
      const lunge=arc((time-chewAt)/1.22);
      guide.body.position.z=.154*lunge+.04*eatingNow.bite;
      guide.head.rotation.x+=.063*lunge;
      if(hostId==='bree'||hostId==='pip')guide.head.rotation.x-=.225*eatingNow.bite;
      guide.head.rotation.y-=.086*lunge;
      held();
    }else guide.body.position.z=0;
    const kind=key==='connect'?data.kind:key==='water'||key==='grown'&&elapsed<1.04?'five':'';
    const impact=contactAt===null?-1:time-contactAt;
    gesture.tick(kind,key==='grown'?1:time-gestureAt,impact,t,motion.matches,closeUp||data.atTable);
    stars.forEach((s,j)=>{
      const p=(tip-1.021-j%3*.106)/1.352;
      s.visible=p>0&&p<1;if(!s.visible)return;
      const a=tau*j/stars.length;
      s.position.set(-.26+Math.cos(a)*(.266+p*.39),1.67+.494*p+.384*Math.sin(a),-1.32+Math.cos(a)*.153);
      s.scale.setScalar(arc(p));s.rotation.z=Math.sin(a)*p*4;
    });
    if(plate){
      plate.visible=!album.visible&&!water&&key!=='wish';
      for(const [i,o] of anim.entries()){
        const lift=i===focusIndex?arc((time-focusTime)/.91):0;
        o.obj.position.y=.069+.139*lift;
        o.obj.scale.setScalar(o.scale*(1+.115*lift));o.obj.rotation.z=lift*.082;
        const inHand=handFood?.userData.serving.kind==='sip'&&handFood.visible&&o===chewFood;
        o.obj.visible=!inHand&&(o.left>0||Kitchen.stays(o.id));
        o.shade.visible=o.obj.visible;
      }
    }
    for(let i=0;i<page.length;i++){
      const ob=page[i],selected=!!data.selected?.includes(ob.id);
      ob.rim.visible=selected;ob.obj.position.y=ob.base+.016*(selected?1:0);
      ob.piece.position.y=.106+.013*Math.sin(t*2+i);
      ob.piece.rotation.y=.09*Math.sin(t*.994+i);
    }
   }
   function screenPos(ob,x=0,y=0,z=0){
     if(!ob)return {x:-400,y:-400};
     point.set(x,y,z);ob.localToWorld(point);point.project(cam);
     return {x:(point.x+1)*mount.clientWidth/2,y:(1-point.y)*mount.clientHeight/2};
   }
   function positions(){
     if((key==='connect'||key==='water')&&gesture.target){
       const ready=!duration&&(motion.matches||time-gestureAt>.45);
       return [{...screenPos(gesture.target),id:'touch',ready,impact:contactAt===null?-1:time-contactAt}];
     }
     if(key==='tray')return page.map(ob=>({...screenPos(ob.obj,0,.05,.685),id:ob.id}));
     if(key==='home')return [{...screenPos(journal,0,1.47,0),id:'journal'},{...screenPos(plate,0,.819,0),id:'plate'}];
     if(key==='meal'||key==='refuse'||key==='taste')return anim.filter(a=>a.left).map(a=>({...screenPos(a.obj,a.center.x,a.center.y,a.center.z),id:a.id,left:a.left}));
     return [];
   }
   let lastFrame=-1,lastStep=-1;
   function render(now){
     // A driver can report a lost context before the DOM loss event reaches this frame.
     if(pause||document.hidden||contextMissing||gl.getContext().isContextLost())return;
     const limit=motion.matches?40:data.slow?40:economy||tabletop?30:16.2;
     if(now-lastFrame<limit&&lastFrame>=0)return;
     lastFrame=now;
     const dt=last?Math.min(.5,Math.max(0,(now-last)*.001)):.016;last=now;
     if(!(tabletop&&tracked&&!validPose))time+=dt;
     if(!economy&&status.frames>6){
       slowCount=dt>.048?slowCount+1:Math.max(0,slowCount-1);
       if(slowCount>=14){
         economy=true;gl.shadowMap.enabled=false;status.economy=true;setSize();
       }
     }
     if(tabletop)onStage.visible=key==='ar'&&(!tracked||validPose);
     const t=motion.matches?time*.24:time;
     const run=travel();
     if(main.visible){
       roomFrame(t,run,dt);
       const step=Math.floor(t*10.9/pi);
       if(run.walk>.45&&lastStep!==step){handlers.fx?.(world.cold?'iceStep':'step');lastStep=step}
     }
     else if(propStage){
       propStage.tick(t,time-seedTime,voice,motion.matches,slide);
       if(data.story&&onStage.visible)handlers.storyFrame?.(time-seedTime);
     }
     if(castStage)castStage.update(t,dt,cam,voice,motion.matches);
     else refreshCamera(dt,run,t);
     try{gl.render(scene,cam)}
     catch(error){
       // An in-flight shader compile can be interrupted. Rethrow every unrelated error.
       if(!gl.getContext().isContextLost())throw error;
       return;
     }
     handlers.layout?.(positions());
     status.frames++;status.calls=gl.info.render.calls;status.triangles=gl.info.render.triangles;status.ms=now;status.geo=gl.info.memory.geometries;status.tex=gl.info.memory.textures;
   }
   // The manual camera feed has no depth. Map a tap to the stage's foot plane.
   const plane=new T.Plane(v(0,0,1),0),anchor=v();
   function shift(x,y){
     const width=Math.max(.30,cam.aspect*1.65);
     slide.set(T.MathUtils.clamp(x,-width,width),T.MathUtils.clamp(y,-1.35,2.25),0);
   }
   // Store the anchor in photo pixels, so changing the viewport crop cannot
   // slide the toys independently of the photographed table.
   function placeAt(coords,restore=false){
     if(!tabletop||tracked||!coords||key!=='ar')return;
     const bounds=canvas.getBoundingClientRect();
     if(!bounds.width||!bounds.height)return;
     const photo=document.getElementById('still');
     if(!restore&&photo?.width){
       const scale=Math.max(bounds.width/photo.width,bounds.height/photo.height);
       photoPoint=[(coords.x-bounds.left-bounds.width/2)/scale,(coords.y-bounds.top-bounds.height/2)/scale];
     }
     refreshCamera(0,{walk:0},time);
     pointer.set(2*(coords.x-bounds.left)/bounds.width-1,1-2*(coords.y-bounds.top)/bounds.height);
     ray.setFromCamera(pointer,cam);
     if(ray.ray.intersectPlane(plane,anchor))shift(anchor.x,anchor.y);
   }
   // Prefer the nearest dish centre inside a small touch area. A ray can pass
   // through the gap in a banana or hit a neighbouring cup before the chosen food.
   // Project only on release, so idle frames pay no cost for the larger targets.
   const touchPoint=v();
   function nearbyDish(x,y,bounds){
     if(!plate?.visible||!['meal','listen','refuse','taste'].includes(key))return '';
     let chosen='',limit=anim.length>4?16:22;
     for(const {obj,id,left,center} of anim){
       if(!left||!obj.visible)continue;
       obj.localToWorld(touchPoint.copy(center)).project(cam);
       if(touchPoint.z< -1||touchPoint.z>1)continue;
       const px=Math.round((1+touchPoint.x)*bounds.width*.5);
       const py=Math.round((1-touchPoint.y)*bounds.height*.5);
       const d=Math.hypot(x-px,y-py);
       if(d<limit){limit=d;chosen='food:'+id}
     }
     return chosen;
   }
   function hit(e){
     const bounds=canvas.getBoundingClientRect();
     const selected=nearbyDish(e.clientX-bounds.left,e.clientY-bounds.top,bounds);
     if(selected)return selected;
     pointer.set(2*(e.clientX-bounds.left)/bounds.width-1,1-2*(e.clientY-bounds.top)/bounds.height);
     ray.setFromCamera(pointer,cam);
     for(const entry of ray.intersectObjects(rayItems(),true)){
       let o=entry.object,action,visible=true;
       while(o){visible=visible&&o.visible;action=action||o.userData.action;o=o.parent}
       if(visible&&action)return action;
     }
     return '';
   }
   canvas.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0)return;
     grab={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),moved:false,dx:move.x,dy:move.y,ox:slide.x,oy:slide.y};
     if(tabletop&&!tracked&&key==='ar'){
       const pos=screenPos(onStage,slide.x,slide.y,0);
       grab.center=pos;
     }
     canvas.setPointerCapture(e.pointerId);
   });
   canvas.addEventListener('pointermove',e=>{
     if(grab?.id!==e.pointerId)return;
     const dx=(e.clientX-grab.x),dy=(e.clientY-grab.y);
     if(!grab.moved&&Math.hypot(dx,dy)>9)grab.moved=true;
     if(grab.moved){
       if(castStage){castStage.drag(-dx/Math.min(mount.clientWidth*.77,380));return}
       if(tabletop&&tracked)return;
       if(tabletop){
         if(grab.center)placeAt({x:grab.center.x+dx,y:grab.center.y+dy});
       }else if(!motion.matches)move.set(T.MathUtils.clamp(grab.dx+dx/mount.clientWidth,-.7,.7),T.MathUtils.clamp(grab.dy+dy/mount.clientHeight,-.53,.63),0);
     }
   });
   canvas.addEventListener('pointerup',e=>{
     if(grab?.id!==e.pointerId)return;
     const old=grab;grab=null;castStage?.drag(0);
     const dx=e.clientX-old.x,dy=e.clientY-old.y;
     if(key==='place'){
       // Allow small finger motion on a handheld phone. Placement does not need
       // a mesh intersection, and a deliberate pan should not place anything.
       if(Math.hypot(dx,dy)<=20)handlers.tap?.('',false,{x:old.x,y:old.y});
       return;
     }
     if(old.moved||Math.hypot(dx,dy)>11){
       if(Math.abs(dx)>39&&Math.abs(dx)>1.29*Math.abs(dy)&&!tabletop)handlers.swipe?.(dx<0?1:-1);
       else if(Math.abs(dy)>42&&theater.includes(key)&&!tabletop)handlers.tap?.('play');
       return;
     }
     const action=hit(e);handlers.tap?.(action,performance.now()-old.start>524,{x:e.clientX,y:e.clientY});
   });
   canvas.addEventListener('pointercancel',()=>{grab=null;castStage?.drag(0)});
   canvas.oncontextmenu=e=>e.preventDefault();
   function synchronizeLoop(){
     const active=!pause&&!contextMissing;
     if(started===active)return;
     started=active;last=0;lastFrame=-1;
     gl.setAnimationLoop(active?render:null);
   }
   canvas.addEventListener('webglcontextlost',e=>{
     e.preventDefault();contextMissing=true;grab=null;
     synchronizeLoop();handlers.lost?.();
   });
   canvas.addEventListener('webglcontextrestored',()=>{
     contextMissing=false;setSize();synchronizeLoop();handlers.recovered?.();
   });
   function go(next,d){show(next,d);synchronizeLoop()}
   return {show:go,contact(){contactAt=time},placeAt,hint(reward){propStage?.hint(reward)},tracking,updatePose,bite,pointAt,cancelBite,status,positions,talk(speaker=''){voice=speaker},greet(){greetAt=time;propStage?.react()},wave(){inviteAt=time;propStage?.react()},flip(){somersaultAt=time},replay(){seedTime=time;propStage?.react()},country:()=>world?.country,look:(dir)=>{move.x=dir*.44},pause(value){pause=!!value;synchronizeLoop()},inspect(){return {cast:castStage?.inspect(),room:hostId,country:world.country,slot:world.slot,greeting:time-greetAt<2.18,tracked,validPose,tablePoint:screenPos(onStage,slide.x,slide.y,0),modelVisible:onStage.visible,camera:cam.position.toArray(),time,mode:key,slide:slide.toArray(),host:guide.root.position.toArray(),eyes:screenPos(guide.head),offset:move.toArray(),journal:screenPos(badge),gift:album.visible?screenPos(toyMount,0,.227,0):null,foods:positions(),...status}},dispose(){gl.setAnimationLoop(null);obs.disconnect();release(scene);gl.dispose()}};
 }
 return {start};
})();

'use strict';
window.ToyShow=(()=>{
 const {T,pi,tau,v,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,star,canvas,paint,shadow,release,bake,joint,hot,smooth,arc}=Clay;
 const honey=0xffba32,wood=0xc27a43,light=0xfff1c8,teal=0x27a7a7,blue=0x5197e7,green=0x85c54a,red=0xfa5651,pink=0xf17a90,ink=0x373145,white=0xfffcf7,sides=[-1,1];
 const at=(obj,x,y,z,scale)=>{obj.position.set(x,y,z);if(scale)obj.scale.setScalar(scale);return obj};
 function car(p,bus=false){
   const wagon=group(p),c=bus?0xf3a23b:0x499ae5;
   box(wagon,c,0,.142,0,.702,.211,.342,.076);
   box(wagon,c,0,.278,0,bus?.685:.452,bus?.329:.209,.326,.062);
   for(const s of sides)for(const z of sides){
     box(wagon,0xcfecfa,s*.109,.296,z*.164,bus?.192:.152,bus?.18:.097,.021,.01);
     const wheel=cyl(wagon,ink,s*.218,.092,z*.154,.091,.091,.058,22);wheel.rotation.x=pi/2;
     cyl(wagon,light,s*.218,.092,z*.188,.041,.041,.012,18).rotation.x=pi/2;
   }
   for(const s of sides)ell(wagon,0xffeba1,.343,.158,s*.088,.019,.039,.031);
   box(wagon,0xe3f6ff,.324,.304,0,.016,bus?.174:.054,.226,.007);
   return bake(wagon);
 }
 function book(p,open){
   const spine=group(p);
   const leaves=[];
   for(const s of sides){
     const part=joint(group(spine));part.rotation.y=-s*(open?.45:1.48);
     box(part,0x137a78,s*.14,0,0,.285,.342,.033,.013);
     box(part,light,s*.141,0,-.024,.262,.322,.034,.012);
     star(part,honey,s*.141,.039,.024,.069,5,.52);
     if(s>0)for(let j=0;j<2;j++)box(part,0x62bdb4,s*.14,-.067-j*.029,.019,.156-j*.048,.012,.009);
     bake(part);leaves.push(part);
   }
   cyl(spine,0x10595c,0,0,0,.028,.028,.358,12);
   const page=joint(group(spine));
   box(page,0xfffbdf,.136,0,0,.256,.31,.006,.001);
   star(page,0xee9b43,.152,.009,.004,.052,6,.46);
   page.rotation.y=-pi/2;page.visible=false;bake(page);
   return {spine,leaves,page};
 }
 // Attach accessories to the head bone so they follow every nod and turn.
 function fitOutfit(figure,preset){
   const {head,id}=figure;
   const cap=['hat','helmet'].includes(preset.prop)&&preset.id!=='breakfast.lili.22.story';
   const swim=['goggles','swim'].includes(preset.motion);
   if(!cap&&!swim)return null;
   const root=joint(group(head)),human=['elara','annabelle'].includes(id),dog=['bree','pip'].includes(id);
   if(swim){
     root.name='Swim frame';
     const px=human?.154:dog?.142:.17,y=human?-.017:dog?.072:.064,z=dog?.359:.408;
     for(const side of sides){
       const lens=group(root,side*px,y,z);
       ring(lens,0x1c85bb,0,0,0,px*.88,.019);
       rail(lens,0x36bcb8,[[side*px*.88,0,0],[side*.22,.037,-.135],[side*.288,.033,-z]],.02);
     }
     rail(root,0xffcb42,[[-.033,y,z],[0,y+.022,z],[.033,y,z]],.018);
   }else{
     root.name='Fitted cap';
     const y=human?.32:.235;
     ell(root,0x3264af,0,y+.067,-.013,.463,.267,.466);
     ell(root,0xffc557,0,y,.248,.454,.046,.349);
     star(root,0xffe696,0,y+.127,.461,.096,5,.57);
   }
   return ()=>{};
 }
 function footbridge(p,snow=false){
   const deck=group(p);deck.name='Arched bridge';
   const ground=x=>.045+.125*(1-(x/.466)**2);
   const wood=snow?0x5c9fbb:0xc0793e;
   for(let i=0;i<13;i++){
     const x=(i-6)*.071;
     box(deck,i%2?wood:snow?0x8acfdf:0xec994d,x,ground(x)-.02,0,.075,.044,.295,.01).rotation.z=-.989*x;
     if(snow)box(deck,white,x,ground(x)+.01,0,.077,.022,.302,.008).rotation.z=-.989*x;
   }
   for(const s of sides){
     for(const x of [-.428,0,.428]){
       cyl(deck,wood,x,(ground(x)+.111)/2,s*.135,.016,.018,ground(x)+.111);
       ell(deck,snow?white:honey,x,ground(x)+.122,s*.135,.03);
     }
     rail(deck,snow?white:0xffcc78,Array.from({length:11},(_,j)=>{const x=(j-5)*.086;return [x,ground(x)+.107,s*.135]}),.012);
   }
   return bake(deck);
 }

 function makeProp(type){
   const p=group();
   function face(g,x,y,z,r){
     for(const s of sides)ell(g,ink,x+s*r*.37,y,z,r*.087,r*.109,r*.062);
     rail(g,ink,[[x-r*.13,y-r*.23,z],[x,y-r*.28,z],[x+r*.13,y-r*.23,z]],.007);
   }
   function motor(color,tail=red){
     for(const s of sides){
       ell(p,tail,s*.085,.119,0,.039,.106,.072).rotation.z=s*.22;
     }
     ell(p,color,0,.229,0,.112,.219,.112);
     ell(p,teal,0,.282,.105,.055,.053,.014);
     ring(p,white,0,.282,.112,.053,.009,false);
     ell(p,0xff8536,0,.013,0,.052,.094,.052);
   }
   if(type==='duck'){p.add(Actors.duck())}
   else if(type==='ski'){
      for(const s of sides){
        box(p,red,s*.116,.024,0,.155,.055,.757,.026);
        box(p,white,s*.116,.054,.229,.149,.014,.047,.006);
        box(p,red,s*.116,.074,.402,.155,.066,.154,.026).rotation.x=-.626;
        box(p,wood,s*.116,.058,-.067,.109,.031,.197,.013);
      }
   }else if(type==='slide'){
     for(const s of sides){
       rod(p,red,[s*.121,.314,-.179],[s*.121,.06,.164],.022);
       rod(p,teal,[s*.121,.011,-.182],[s*.121,.337,-.182],.017);
     }
     box(p,0xffca48,0,.177,-.005,.235,.032,.438,.012).rotation.x=.632;
     box(p,0xffca48,0,.037,.22,.279,.041,.136,.014);
   }else if(type==='swing'){
     for(const s of sides){
       rod(p,wood,[s*.191,0,0],[s*.191,.422,0],.025);
       rod(p,honey,[s*.077,.44,0],[s*.077,.119,0],.008);
     }
     box(p,teal,0,.442,0,.479,.042,.048,.016);
     box(p,green,0,.114,0,.213,.024,.13,.009);
   }else if(type==='car'||type==='bus')car(p,type==='bus');
   else if(type==='rocket')motor(white);
   else if(type==='boat'){
     shape(p,0xff694e,[[-.315,.15],[.316,.15],[.193,0],[-.19,0]],0,0,-.103,.212,.015);
     cyl(p,wood,0,.344,0,.012,.012,.423);
     shape(p,light,[[.023,.524],[.024,.221],[.237,.223]],0,0,0,.011);
     shape(p,teal,[[-.035,.458],[-.036,.198],[-.194,.218]],0,0,0,.01);
   }else if(['egg','berry','banana','bowl','carrot','corn','cup','rice','toast','orange'].includes(type)){
     p.add(Kitchen.food(({toast:'bread',bowl:'soup',cup:'milk',orange:'pumpkin'})[type]||type));
   }else if(type==='plate'){Kitchen.plate(p,0,.121,0,.293).rotation.x=1.02}
   else if(type==='snow'){
     ell(p,0x4582bf,0,.24,0,.226,.226,.047);
     Rooms.snowflake(p,0,.24,.049,.209,false,0xf8fcff);
   }
   else if(type==='book'||type==='read'){const q=book(p,type==='read');q.spine.position.y=.172;if(type==='book')q.spine.rotation.y=-1.33}
   else if(['star','sun','moon'].includes(type)){
     if(type==='moon'){
       rail(p,0xffd040,[[.061,.029,0],[-.117,.061,0],[-.16,.248,0],[-.057,.377,0],[.021,.39,0]],.049);
       star(p,0xffdf87,.09,.229,0,.099);
     }else{
       star(p,honey,0,.23,0,.228,type==='star'?5:10,type==='star'?.54:.752);
       if(type==='sun')ell(p,0xffda5a,0,.229,.018,.159,.159,.036);
       face(p,0,.232,type==='sun'?.063:.023,.133);
     }
   }else if(['drop','cloud','soap'].includes(type)){
     if(type==='drop'){
       cyl(p,0x4db5eb,0,.246,0,.001,.149,.267);ell(p,0x4db5eb,0,.119,0,.149,.127,.149);ell(p,white,-.071,.151,.122,.023,.037,.015);
     }else{
       for(let j=-1;j<=1;j++)ell(p,type==='soap'?0x89d6f4:0xf0fbff,j*.126,j?.15:.22,j?.01:-.017,.136,j?.119:.174,.125);
       if(type==='soap'){ell(p,0xbfecff,.144,.364,0,.07);ell(p,0xc9f6ff,.225,.478,0,.035)}
       else face(p,0,.21,.112,.143);
     }
   }else if(['rabbit','owl','bear','frog','bird','bug','snail'].includes(type)){
     const col={rabbit:0xfabca7,owl:0x9a6445,bear:0xd49154,frog:green,bird:blue,bug:red,snail:0x7ac7ce}[type];
     if(type==='snail'){
       ell(p,0x92d075,0,.067,0,.256,.065,.094);ell(p,0xd8a25f,-.061,.184,0,.162);
       ring(p,0x834821,-.061,.184,.142,.087,.016,false);ell(p,green,.161,.129,0,.079);face(p,.16,.13,.073,.08);
     }else if(type==='bug'){
       ell(p,red,0,.097,0,.173,.126,.206);
       ell(p,ink,0,.09,.159,.114,.094,.103);
       for(let j=0;j<5;j++)ell(p,ink,.11*Math.cos(tau*j/5),.192,.114*Math.sin(tau*j/5),.024);
       for(const s of sides)ell(p,white,.048*s,.12,.246,.016);
     }else{
       ell(p,col,0,.139,0,.166,.156,.114);ell(p,col,0,.30,0,.194,.166,.145);
       for(const s of sides){
         if(type==='rabbit')ell(p,col,.077*s,.491,0,.054,.128,.048).rotation.z=-s*.216;
         if(type==='frog'||type==='bear')ell(p,col,.126*s,.415,-.023,.064);
         if(type==='owl')ell(p,light,.065*s,.336,.131,.068,.068,.019);
         if(type==='bird'||type==='owl')ell(p,type==='bird'?teal:wood,s*.148,.156,0,.069,.086,.047).rotation.z=s*.616;
         ell(p,col,s*.086,.024,.064,.066,.035,.061);
       }
       face(p,0,.317,.153,.171);if(type==='bird'||type==='owl')ell(p,honey,0,.266,.16,.037,.021,.023);
     }
   }else if(type==='butterfly'||type==='wing'){
      for(const s of sides){
        ell(p,type==='wing'?white:0xfe9069,s*.12,.30,0,.103,.15,.034).rotation.z=-s*.79;
        ell(p,type==='wing'?0xa7d6ef:0xffca66,s*.103,.146,0,.072,.083,.025);
        if(type==='butterfly')ell(p,white,s*.124,.317,.034,.038);
      }
      if(type==='butterfly')ell(p,ink,0,.222,.019,.036,.137,.038);
   }else if(['wheel','ring','ball','swim','goggles','clock','palette'].includes(type)){
     if(type==='ball'){
       ell(p,0xff915b,0,.186,0,.182);for(const s of sides)ring(p,white,0,.186+s*.076,0,.162,.009);
       star(p,0xffde57,0,.186,.18,.052);
     }else if(type==='goggles'){
       rail(p,teal,[[-.194,.152,0],[0,.149,-.281],[.194,.15,0]],.022);
       for(const s of sides){
         ell(p,0x92deff,s*.101,.172,0,.093,.081,.055);
         ring(p,blue,.101*s,.172,.036,.09,.02,false);
       }
     }else{
       ring(p,type==='wheel'?ink:type==='swim'?pink:teal,0,.217,0,.167,type==='swim'?.065:.038,false);
       if(type==='wheel')for(let j=0;j<4;j++)rod(p,honey,[0,.215,0],[.156*Math.sin(j*pi/2),.217+.156*Math.cos(j*pi/2),0],.013);
       if(type==='clock'){
         ell(p,light,0,.217,0,.166,.166,.016);
         rail(p,ink,[[0,.36,.022],[0,.211,.022],[.088,.191,.022]],.012);
       }
       if(type==='palette')for(let j=0;j<5;j++)ell(p,[red,blue,honey,green,pink][j],.156*Math.sin(tau*j/5),.214+.156*Math.cos(tau*j/5),.029,.053,.054,.023);
     }
   }else if(type==='heart'){
     for(const s of sides)ell(p,red,s*.066,.213,0,.112,.185,.062).rotation.z=-s*.636;
   }else if(type==='ear'||type==='mitten'||type==='boots'||type==='socks'){
     for(const s of sides){
       if(type==='ear'||type==='mitten'){
         ell(p,type==='ear'?0xf1ad88:0x549ae9,s*.113,.218,0,.086,.184,.052).rotation.z=-s*.182;
         if(type==='mitten'){ell(p,0x82b9ef,.048*s,.184,.031,.044,.052,.035);box(p,white,s*.10,.09,0,.15,.069,.097,.012)}
         else ell(p,pink,s*.117,.228,.046,.041,.104,.015);
       }else{
         box(p,type==='socks'?green:honey,s*.104,.178,0,.163,.31,.149,.049);
         box(p,type==='socks'?0x54ae71:0xffb025,s*.104,.063,.056,.168,.112,.276,.053);
         box(p,white,s*.104,.289,0,.171,.045,.16,.021);
       }
     }
   }else if(type==='bridge'){
     footbridge(p).scale.setScalar(.63);
   }else if(type==='rainbow'||type==='tunnel'){
     for(let j=0;j<3;j++){
       const col=type==='rainbow'?[red,honey,teal][j]:[wood,0xe6ad69,0xffcf6a][j];
       mesh(p,new T.TorusGeometry(.264-j*.061,.034,8,23,pi),col,0,.011,0);
     }
   }else if(type==='note'||type==='bell'||type==='lamp'){
     if(type==='note'){
       for(const s of sides){ell(p,ink,s*.092-.034,.10+.031*s,0,.064,.046,.026);cyl(p,ink,s*.092,.221+.031*s,0,.012,.012,.258)}
       box(p,ink,0,.341,0,.204,.058,.027).rotation.z=.304;
     }else{
       cyl(p,type==='lamp'?teal:honey,0,.241,0,.083,.157,.211);
       ell(p,0xffea94,0,.118,.016,.062,.065,.062,'glow');
       ring(p,wood,0,.377,0,.042,.015,false);
     }
   }else if(type==='hat'||type==='helmet'||type==='umbrella'){
     const umbrella=type==='umbrella',c=umbrella?red:type==='helmet'?honey:blue;
     const y=umbrella?.371:.114;
     mesh(p,new T.SphereGeometry(.224,24,13,0,tau,0,pi/2),c,0,y,0,'two');
     if(umbrella)rail(p,wood,[[0,.4,0],[0,.07,0],[.064,.047,0],[.088,.11,0]],.013);
     else{ring(p,white,0,y,0,.211,.023);ell(p,white,0,y+.25,0,.055)}
   }else if(type==='leaf'||type==='tree'||type==='flower'){
     cyl(p,type==='tree'?wood:green,0,.166,0,.022,.029,.299);
     if(type==='flower')Actors.flower(p,0,.331,0,1.34);
     if(type==='tree')ell(p,green,0,.314,0,.194,.178,.158);
     for(const s of sides)leaf(p,s>0?green:0x4b9f5b,0,.101,0,type==='leaf'?.298:.14,.064,s*.851);
   }else if(type==='house'||type==='tent'){
     if(type==='house'){
       box(p,0xffda84,0,.14,0,.383,.28,.288,.014);
       box(p,teal,-.04,.085,.144,.122,.17,.024);
       box(p,0xb4e2fe,.105,.177,.147,.079,.082,.02);
     }
     const y=type==='house'?.255:.017;
     shape(p,type==='house'?red:teal,[[-.261,0],[.254,0],[0,.273]],0,y,-.176,.329,.009);
     if(type==='tent')shape(p,light,[[-.094,0],[.073,0],[0,.158]],0,.021,.163,.01);
   }else if(type==='flag'||type==='sign'||type==='light'){
     cyl(p,wood,0,.24,0,.016,.022,.463);
     if(type==='flag')shape(p,red,[[.017,0],[.286,.119],[.017,.208]],0,.246,0,.012,.002);
     else if(type==='sign'){box(p,teal,0,.346,0,.438,.186,.05,.024);star(p,light,0,.339,.028,.057)}
     else {box(p,ink,0,.337,0,.129,.297,.099,.026);[red,honey,green].forEach((c,i)=>ell(p,c,0,.432-.093*i,.053,.04,.04,.012))}
   }else if(type==='mail'||type==='camera'){
     box(p,type==='mail'?light:0x66b9c4,0,.166,0,.433,.289,.117,.036);
     if(type==='mail')rail(p,wood,[[-.191,.291,.069],[0,.156,.069],[.191,.291,.069]],.008);
     else{ell(p,ink,0,.164,.091,.104,.101,.05);ring(p,white,0,.164,.128,.07,.014,false);box(p,honey,.121,.318,0,.071,.048,.073,.009)}
   }else if(type==='kite'){
     shape(p,pink,[[0,0],[-.198,.309],[0,.48],[.198,.309]],0,.081,0,.026);
     rail(p,wood,[[0,.077,0],[.076,.029,0],[.097,-.047,0]],.008);
   }else if(type==='telescope'){
     rod(p,0x5979aa,[-.185,.166,0],[.174,.349,0],.049,.106);
     rod(p,honey,[.153,.341,0],[.21,.367,0],.114,.118);
     for(const s of sides)rod(p,wood,[0,.23,0],[s*.091,.014,0],.016);
   }else if(type==='chair'||type==='fence'||type==='step'){
     for(const s of sides)cyl(p,wood,s*.152,.18,0,.022,.022,.334);
     box(p,honey,0,.19,.052,.389,.055,.206,.024);
     if(type==='step')box(p,wood,0,.09,.201,.389,.055,.156,.019);
     else box(p,light,0,.324,0,.398,.086,.046,.012);
   }else if(['mat','pillow','cape','shell','puddle','river','track','slope'].includes(type)){
     const c=['puddle','river'].includes(type)?0x77d6ef:type==='slope'||type==='track'?white:type==='cape'?red:0xffc673;
     if(type==='shell')for(let i=-3;i<4;i++)ell(p,0xffae90,i*.047,.144,0,.053,.152,.051).rotation.z=-i*.20;
     else if(type==='slope'||type==='track'){
       ell(p,0x69b6e4,0,.052,0,.336,.052,.239);
       ell(p,0xe7faff,0,.095,0,.331,.047,.235);
       if(type==='slope'){
         ell(p,0x9fdaf3,.094,.128,-.046,.213,.195,.169);
         ell(p,white,.094,.201,-.046,.207,.145,.165);
         rod(p,wood,[.124,.31,-.038],[.124,.57,-.038],.013);
         shape(p,red,[[0,0],[.132,.048],[0,.094]],.124,.466,-.039,.012);
       }
       for(const side of sides)rail(p,0x377ab9,[[-.192,.132,side*.043+.055],[-.045,.145,side*.053+.104],[.125,.139,side*.05+.118]],.012);
     }
     else if(type==='puddle'||type==='river'){
       ell(p,c,0,.061,0,.34,.051,.27);
     }else box(p,c,0,.122,0,.511,.162,.27,.069);
   }else{
     const c=type==='lift'?red:type==='bag'?0x5bbbd0:0xef9654;
     box(p,c,0,.161,0,.367,.302,.18,.061);
     ring(p,wood,0,.318,0,.079,.021,false);
     if(type==='lift')box(p,0xbdefed,0,.197,.092,.32,.117,.022);
     else star(p,light,0,.158,.103,.091);
   }
   return bake(p);
 }
 // One clock for all cuts. The stage owns elapsed time so AR tracking loss,
 // app suspension and manual replay cannot desynchronise captions and motion.
 const cuts=[0,3.2,6.7,10.2,14.4];
 function beat(t){return t>=cuts[4]?4:t>=cuts[3]?3:t>=cuts[2]?2:t>=cuts[1]?1:0}
 function finale(world,story,cold){
   const prop=story.prop,root=group(world),emblem=group(root),ribbons=group(root);
   root.name='Story souvenir';emblem.name='Gold frame';
   const paint=cold?0x428edc:[0xe36551,0x168e8c,0x715abd,0x2591c3,0xdb5776,0x328965][story.order-1]||teal;
   const gold=0xffb829;
   for(const s of sides){
     const tail=group(ribbons,s*.113,-.17,-.025);
     shape(tail,paint,[[-.08,0],[-.085,-.245],[0,-.188],[.085,-.245],[.08,0]],0,0,0,.023);
     tail.rotation.z=s*.435;
     box(tail,light,0,-.132,.03,.164,.016,.009,.003);
   }
   bake(ribbons);
   for(let i=0;i<12;i++){
     const a=tau*i/12;
     ell(emblem,gold,Math.cos(a)*.241,Math.sin(a)*.241,0,.083,.083,.042);
   }
   ell(emblem,paint,0,0,.025,.281,.281,.046);
   ring(emblem,0xffe691,0,0,.064,.263,.018,false);
   ell(emblem,0xfff3d1,0,0,.058,.229,.229,.031);
   for(const s of sides)star(emblem,white,s*.256,0,.094,.041,4,.45);
   bake(emblem);
   const prize=group(root,0,0,.14),mini=makeProp(prop);
   if(prop==='ski')mini.rotation.set(1.29,-.42,0);
   else mini.rotation.set(.18,-.22,0);
   prize.add(mini);
   const bounds=new T.Box3().setFromObject(mini),size=bounds.getSize(v());
   mini.position.sub(bounds.getCenter(v()));
   const scale=.367/Math.max(.01,size.x,size.y,size.z);
   const starlet=group(world);
   starlet.name='Wish star';
   star(starlet,0xffaf22,0,0,0,.147,5,.58);
   star(starlet,0xffe869,0,0,.015,.12,5,.58);
   for(const s of sides)ell(starlet,ink,s*.027,.008,.032,.009,.014,.008);
   rail(starlet,ink,[[-.014,-.011,.031],[0,-.017,.031],[.014,-.011,.031]],.004);
   bake(starlet);
   const flecks=Array.from({length:18},(_,i)=>{
     const color=[gold,white,paint,0xff8973,0xffe889,0x49cbbe][i%6];
     return i%3===0?star(world,color,0,0,0,.051,5,.51):box(world,color,0,0,0,.035,.074,.012,.005);
   });
   const y=story.motion==='swing'?1.64:1.43;
   const sky=['ski','slide','swing'].includes(story.motion)?1.39:1.14;
   function tick(t,low,showingHint){
     const fly=smooth((t-.13)/2.75),end=smooth((t-9.03)/1.44);
     const lift=smooth((t-10.2)/1.21),settle=arc((t-11.38)/2.99);
     const pop=low?0:arc((t-10.61)/1.11);
     const intro=1-smooth((t-2.31)/.72),back=arc((t-9.03)/1.61);
     starlet.visible=!showingHint&&intro+back>.001;
     if(starlet.visible){
       const x=t<4?-.52+.97*fly:.46*(1-end);
       at(starlet,low?0:x,t<4?sky+.21*arc(fly):.91+(y-.91)*end,.26,(intro+back)*smooth(t/.45));
       starlet.rotation.z=low?0:.39*Math.cos(t*3.2);
     }
     root.visible=!showingHint&&lift>0;
     if(root.visible){
       at(root,0,y+.085*pop+.049*settle,.017,lift+.17*pop);
       root.rotation.set(-.029,low?0:-1.02*(1-lift)+.115*settle,.043*settle);
       ribbons.scale.y=.01+.99*smooth((t-10.78)/.79);
       prize.scale.setScalar(scale*(.71+.29*smooth((t-10.76)/1.19)+.12*settle));
       prize.rotation.set(0,low?0:.37*Math.sin((t-11.45)*2.4)*settle,-.092*settle);
     }
     for(let i=0;i<flecks.length;i++){
       const a=i*2.4,f=flecks[i],q=(t-10.78-.051*i)/2.74;
       const wake=(t-.093*i)/2.61;
       if(low||showingHint){f.visible=false;continue}
       if(i<7&&wake>0&&wake<1){
         const k=smooth(wake);f.visible=true;
         at(f,-.52+.97*k,sky-.02+arc(k)*.21-.019*i,.21,.61*arc(wake));
         f.rotation.set(0,0,a+t*2);
       }else if(q>0&&q<1){
         const dx=(i%2?1:-1)*(.22+.5*Math.abs(Math.sin(a)));
         f.visible=true;
         at(f,dx*(.43+.57*smooth(q*2))+.041*Math.sin(q*8+a),y-.99*q+.42*arc(q*1.7)+.12*Math.sin(a),.22*Math.cos(a),.96*arc(q));
         f.rotation.set(q*4,a+q*6,3*a+q*5);
       }else f.visible=false;
     }
   }
   return tick;
 }

 function build(parent,hostId,days,story,mode){
   const root=group(parent),world=group(root),base=group(world),ar=['ar','place'].includes(mode);
   const preset=story||{prop:'star',motion:'peek'};
   const motion=preset.motion,chapter=Library.route.indexOf(story?.id)+1;
   const figure=Actors.host(hostId),duck=hot(Actors.duck(),'duck');
   const hero=hot(group(world),'host');hero.add(figure.root);world.add(duck);
   figure.root.scale.setScalar(['elara','annabelle'].includes(hostId)?.598:.654);
   const displays=group(world),feet=group(world),targets=[displays,hero,duck];hot(displays,'play');
   const ice=motion==='ski'||motion==='snow';
   let keepsake=null,reveal=-50;
   function hint(thing){
     if(!thing)return;
     release(keepsake);keepsake=makeProp(thing.motion==='read'?'read':thing.prop);
     keepsake.name=thing.prop;
     world.add(keepsake);reveal=time;
   }
   const spot=shadow(world,0,.007,0,.739,.527,.34),dshade=shadow(world,.433,.011,.177,.491,.311,.334);
   if(!ar){
     const bg=group(root);const cold=ice||hostId==='elara';
     const tex=canvas(8,512,(ctx,w,h)=>{
       const g=ctx.createLinearGradient(0,0,0,h);
       g.addColorStop(0,cold?'#adc2ff':'#8cdace');g.addColorStop(.51,cold?'#e0e1ff':'#feebb0');g.addColorStop(.98,cold?'#f1fbfc':'#fedcbc');
       ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
     });
     mesh(bg,new T.PlaneGeometry(17,8),new T.MeshBasicMaterial({map:tex}),0,1,-4);
     for(let j=-4;j<5;j++){
       const x=.88*j,y=.399+Math.cos(j*2.43)*.236;
       ell(bg,cold?0xc4e0f6:0x98d57e,x,-.301,-2.5,1.17,y+.50,.68);
       if(Math.abs(j)>0){
         const tree=group(bg,x,0,-1.792);
         cyl(tree,0xb6825b,0,.28,0,.055,.071,.596);
         if(cold){
           cyl(tree,0x7fbbd6,0,y+.18,0,.012,.306,.94,7);
           cyl(tree,0xf3fcff,0,y+.35,0,.003,.276,.846,7);
         }else ell(tree,j%2?0x68af73:0x84c974,0,y+.11,0,.324,.531,.298);
       }
     }
     for(let i=0;i<4;i++){
       const x=.918*i-1.34,y=1.53+.195*Math.sin(i*4);
       for(let k=-1;k<=1;k++)ell(bg,0xfffcf9,x+k*.16,y+(k?0:.06),-2.77,.22,.138,.152);
     }
     cyl(bg,cold?0xe4f1ff:0xf4dfae,0,-.111,0,5,5,.091);
     cyl(base,cold?0x82bfdd:0x83b282,0,-.077,0,.934,.914,.113,64);
     cyl(base,cold?0xf0fbff:0xbadc84,0,-.018,0,.921,.932,.036,64);
     ring(base,light,0,-.011,0,.916,.016);
     for(let j=0;j<7;j++){
       const a=pi*j/6;
       if(j===3)continue;
       if(ice)ell(base,0xe2f1ff,Math.cos(a)*.795,.041,-.65*Math.sin(a),.132,.10,.128);
       else Actors.flower(base,Math.cos(a)*.811,.049,-.64*Math.sin(a),.474,j%2?white:honey);
     }
     bake(base);bake(bg);
   }
   let instance,seat,railPath,swing,reader,clouds=[],tool,extra=null,time=0,reactTime=-20;
   const flag=(p,x,y,z)=>{
     cyl(p,wood,x,y+.154,z,.012,.012,.31);
     shape(p,red,[[0,0],[.15,.057],[0,.118]],x,y+.184,z,.015);
   };
   const special=[1,2,3,4,6,10,12,13].includes(chapter);
   const marks=[],snowLine=[];
   const outfit=fitOutfit(figure,preset);
   const postJump=preset.id==='breakfast.bunny.10.story',caterpillar=preset.id==='breakfast.green.09.story';
   const hook=preset.id==='breakfast.lili.22.story';
   let pondFish=null,fin=null,segments=[];
   if(motion==='goggles'){
     ell(displays,0x74ccea,.028,.042,.391,.439,.042,.175);
     pondFish=group(world);fin=group(pondFish,-.102,0,0);
     ell(pondFish,0xff974a,0,0,0,.12,.077,.058);
     for(const side of sides){
       ell(fin,0xffbd47,-.035,side*.033,0,.052,.033,.015).rotation.z=-side*.57;
       ell(pondFish,white,.048,.021,side*.051,.024);
       ell(pondFish,ink,.052,.022,side*.073,.012);
     }
     ell(pondFish,light,-.002,-.018,.057,.038,.015,.009).rotation.z=.3;
   }
   const crossing=story&&(preset.prop==='bridge'||preset.id==='breakfast.pip.08.story');
   let cloudlet=null,ladder=null,duckBook=null,span=null,rider=null,radius=0,groundProp=false,rolling=false;
   if(crossing){
     const snow=hostId==='elara'||preset.id==='breakfast.annabelle.09.story';
     ell(displays,0x5ac4df,0,.013,.392,.552,.024,.192);
     for(const s of sides)ell(displays,snow?0xf0f8fe:0x90c656,s*.446,.021,.39,.139,.076,.171);
     span=footbridge(displays,snow);
     if(caterpillar){
       rider=group();
       for(let j=0;j<5;j++){
         const part=group(rider,.156-j*.075,.085,0);
         ell(part,j%2?0x6cb346:0xb5d64e,0,0,0,j?.074:.093);
         if(!j)for(const dir of sides){
            ell(part,ink,.044,.019,dir*.076,.012);
            rod(part,honey,[0,.045,dir*.032],[.025,.135,dir*.061],.006);
            ell(part,red,.025,.135,dir*.061,.016);
         }
         segments.push(part);
       }
     }else rider=makeProp(postJump?'mail':preset.id==='breakfast.bree.10.story'?'bus':preset.id==='breakfast.pip.08.story'?'bug':'duck');
     world.add(rider);
   }
   if(chapter===4){
     cloudlet=group(displays,.013,0,.338);
     ell(cloudlet,0xe2f3ff,0,.038,0,.423,.107,.249);
     ell(cloudlet,white,-.168,.084,-.01,.225,.183,.224);
     ell(cloudlet,white,.008,.067,0,.236,.14,.211);
     ell(cloudlet,white,.192,.057,.015,.161,.089,.17);
     flag(cloudlet,.03,.206,.024);bake(cloudlet);
   }
   if(chapter===6){
     ell(displays,white,.013,.023,.362,.699,.047,.355);
     for(const i of sides)snowLine.push(box(displays,0x9fcbea,-.44,.071,.464+.041*i,1,.008,.023,.003));
     for(let j=0;j<8;j++){
       const mark=group(displays,-.424+j*.119,.075,.291+(j%2-.5)*.083);
       for(const side of [-1,0,1])ell(mark,0x629ccb,.004,.003,side*.012,.024,.004,.009).rotation.y=-side*.44;
       marks.push(bake(mark));
     }
   }
   if(chapter===10){
     duckBook=book(displays,true);at(duckBook.spine,-.119,.169,.257,.712);duckBook.spine.rotation.x=-.16;
   }
   if(chapter===13){
     ladder=group(displays);
     for(let i=0;i<3;i++){
       const x=-.235+i*.212,h=.121*(i+1);
       box(ladder,[0x81d3db,0xffba68,0x7ed896][i],x,h/2,-.091,.21,h,.538,.034);
       box(ladder,0xfff3d2,x,h-.031,.18,.149,.017,.009,.004);
     }
     bake(ladder);
   }
   if(motion==='ski'||motion==='slide'||chapter===12){
     const ski=motion==='ski';
     const curve=Array.from({length:30},(_,i)=>{
       const u=i/29,x=.384-.69*u,y=.633*(1-smooth(u))+.027,z=-.432+.93*u;
       return v(x,y,z);
     });
     railPath=new T.CatmullRomCurve3(curve);
     const geo=new T.BufferGeometry(),pos=[],idx=[],norm=[],col=[];
     for(let i=0;i<30;i++){
       const m=curve[i];
       for(const s of sides){
         const pt=m.clone().add(v(s*.218,0,s*.161));
         pos.push(...pt.toArray());
         if(ski){
           for(const f of [1,2])pos.push(pt.x,.004,pt.z);
         }
       }
     }
     const stride=ski?6:2;
     for(let j=0;j<29;j++){
       const i=j*stride;
       idx.push(i,i+stride,i+stride/2,i+stride/2,i+stride, i+stride+stride/2);
       if(ski)for(let k of [0,3])idx.push(i+k,i+k+2,i+k+stride,i+k+2,i+k+2+stride,i+k+stride);
     }
     geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
     mesh(displays,geo,ski?0xffffff:0xffcc47,0,0,0,'two');
     for(const s of sides){
       rail(displays,ski?0xd7f1fe:0xef7451,curve.map(o=>[o.x+s*.221,o.y+(ski?.008:.038),o.z+s*.161]),ski?.024:.042,'silk',32);
       for(const finish of [curve[0],curve[29]])ell(displays,ski?0xd7f1fe:0xef7451,finish.x+s*.221,finish.y+(ski?.008:.038),finish.z+s*.161,ski?.024:.042);
       if(!ski){
         rod(displays,teal,[.384+s*.221,0,-.446+s*.161],[.384+s*.221,.79,-.446+s*.161],.031);
         for(let i=1;i<=3;i++)rod(displays,0x369d9f,[.168,i*.164,-.636],[.605,i*.164,-.324],.025);
       }
     }
     if(ski){
       flag(displays,.608,.646,-.215);
       ell(displays,0xfefefe,.347,.315,-.434,.328,.355,.299);
       for(let i=0;i<20;i++){const m=curve[i];ell(displays,0xe0f1ff,m.x+.141,.017,m.z+.097,.14,.104+.054*Math.sin(i*1.76),.117)}
       instance=makeProp('ski');world.add(instance);
       clouds=Array.from({length:12},(_,j)=>ell(world,white,0,0,0,.023));
     }
     bake(displays);
   }else if(special||crossing){
     // Each of the first two weeks has its own staging. No generic prop in these shots.
   }else if(motion==='swing'){
     swing=group(world,-.097,1.196,0);
     for(const s of sides){
       for(const q of sides)rod(displays,wood,[s*.474-.097,.003,q*.351],[s*.447-.097,1.199,0],.049,.036);
       rod(swing,0xd1a36b,[s*.268,0,0],[s*.268,-.849,0],.014);
       ell(displays,teal,s*.449-.097,1.19,0,.059,.048,.067);
     }
     box(displays,0xdb8a48,-.097,1.188,0,1.089,.072,.086,.031);
     ell(swing,green,0,-.883,0,.317,.047,.201);
     leaf(swing,0x4dae6a,.005,-.887,-.101,.248,.103,.41);
     rail(swing,0xfff2a0,[[-.26,-.864,.112],[0,-.847,.188],[.258,-.868,.11]],.011);
     swing.add(hero);bake(displays);
   }else if(motion==='read'||motion==='book'){
     reader=book(displays,true);
     at(reader.spine,-.087,.186,.287,.709);reader.spine.rotation.x=-.261;
     ell(base,0xffab68,-.124,.038,0,.39,.066,.32);
   }else if(motion==='swim'){
     ell(displays,0x57c6e9,0,.03,0,.713,.081,.599);
     for(let i=0;i<3;i++)clouds.push(ring(world,0xf1faff,0,.108,0,.194,.012));
   }else if(hook){
     // Hang tomorrow's hat on a real peg instead of hovering beside the bear.
     const rack=group(displays,0,0,.356);
     cyl(rack,wood,0,.221,0,.027,.029,.442);
     cyl(rack,wood,0,.025,0,.106,.132,.048);
     rod(rack,wood,[0,.319,0],[.117,.40,.03],.021);
     ell(rack,honey,.117,.40,.03,.03);
     tool=makeProp('hat');rack.add(tool);
   }else if(!outfit){
     const item=makeProp(preset.prop||'duck');
     const bounds=new T.Box3().setFromObject(item),extent=bounds.getSize(v());
     rolling=['ball','wheel'].includes(motion);
     groundProp=['chair','boots','box','fence','house','sign','light','step','lift','mat','tent','tunnel','slope','track','car','bus','wheel','ball','puddle','boat','tree','river','flag','plate','bowl','pillow','bag','telescope'].includes(preset.prop);
     if(rolling)radius=extent.y*.5;
     item.position.y=-bounds.min.y-radius;
     item.position.x-=bounds.getCenter(v()).x;
     tool=group(displays);tool.name='Table prop';tool.add(item);
     if(['boat','bus','car','rocket'].includes(motion))tool.rotation.y=-.49;
   }
   const celebrate=story?finale(world,story,ice):null;
   const stars=Array.from({length:6},(_,j)=>star(world,j%3?0xffefb0:0xffbb44,0,0,0,.03,4,.38,'glow'));
   const petals=ar?[]:Array.from({length:13},(_,i)=>ell(root,ice?white:0xffefa4,0,0,0,.014));
   function tick(t,elapsed,voice,low,offset){
     time=t;const react=arc((time-reactTime)/.932),sway=Math.sin(t*2.58);
     // The star finds our friends, the toy wakes up, the friends finish
     // the activity together, then its miniature unfolds in a gold frame.
     const sec=story?Math.min(cuts[4],elapsed):0;
     const u=story?Math.max(0,(sec-2.2)*.50):elapsed;
     const follow=arc((sec-.18)/2.77),answer=arc((sec-7.01)/2.95);
     const cheer=arc((sec-10.36)/1.44)+.74*arc((sec-12.16)/1.71);
     const vitality=low?.23:1,lookUp=follow+smooth((sec-9.51)/1.8)*(1-smooth((sec-12.14)/2.18));
     celebrate?.(sec,low,keepsake&&time-reveal<4.86);
     const k=smooth((u-.132)/.37),startHop=low?0:arc(u/.769),joy=arc((u-2.37)/1.328);
     world.position.set(ar?offset.x:0,ar?offset.y:0,0);
     world.scale.setScalar(ar?.776:.852);
     let hop=.24*startHop+.57*react,turn=0,sit=0,lean=0,pitch=0;
     const hasDuck=!!story&&!['ski','swim'].includes(motion)&&(motion==='duck'||chapter>0||/小鸭|鸭子/.test(story.line));
     duck.visible=hasDuck;dshade.visible=hasDuck;
     at(duck,.399,.006+.019*Math.max(0,Math.sin(t*2.43)),.137,.818);
     duck.rotation.y=-.647+.101*Math.sin(t*1.46);
     duck.rotation.z=.045*Math.cos(t*3.19);
     at(hero,-.149,.007,.043,.797);
     let chirp=.17*react;
     let wrap=days>=2?1:0;
     if(crossing){
       hero.position.set(-.286,.025,-.225);hero.scale.setScalar(.681);
       const rise=smooth((sec-.43)/2.37),walk=smooth((sec-3.21)/5.14),x=-.425+.85*walk;
       span.position.set(0,.042,.40);span.scale.y=.021+.702*rise;
       const deck=.045+.125*(1-(x/.466)**2);
       at(rider,x,.042+deck*span.scale.y+.016,.399,.438*rise);
       rider.rotation.z=-.74*x;turn=.5*walk;pitch=.155;duck.visible=dshade.visible=false;
       for(const [j,part] of segments.entries()){
         part.position.y=.092+.085*arc(walk)*Math.max(0,Math.sin(walk*tau*4-j*.78));
       }
       if(postJump){
         // A letter travels with the hopping messenger across the stream.
         const leap=arc((sec-4.37)/2.06),across=smooth((sec-4.37)/2.06);
         const px=-.404+.808*across,py=.103+.344*leap;
         at(hero,px,py,.214,.581);hop=0;
         at(rider,px-.125,py+.184,.452,.329);rider.rotation.z=.18+.25*leap;
         turn=.6-.99*across;pitch=.041;
       }
     }else if(chapter===1||chapter===2||chapter===10){
       const meet=smooth((u-.25)/1.722);
       const call=arc((u-1.87)/.315)+arc((u-2.33)/.314);
       const talking=chapter===10?arc((u-1.18)/.366)+arc((u-2.10)/.398):call;
       chirp=Math.max(react,talking);
       const approach=chapter===1?meet:1;
       at(duck,-.306+.684*approach,.007+.098*chirp+.085*arc(approach*2),-.361+.524*approach,.49+.38*approach);
       duck.rotation.y=chapter===1?.892-1.581*smooth((u-1.191)/.714):-.75;
       hero.position.x=-.207;hero.position.z=.011;
       turn=.509*approach+.054*sway;
       lean=chapter===2?-.195*arc((u-.469)/1.589):-.049*chirp;
       if(chapter===1){
         duck.position.x-=.28*(1-meet);
         duck.position.y+=.055*Math.abs(Math.sin(meet*pi*4));
         duck.scale.multiplyScalar(.56+.44*smooth(sec/2.4));
       }
       if(chapter===2){wrap=smooth((u-.481)/1.386);hop+=.275*arc(wrap)}
       if(chapter===10){
         const page=smooth((sec-3)/2.18);
         duckBook.page.visible=page>0&&page<1;
         duckBook.page.rotation.y=.38+2.62*page;
         duckBook.spine.rotation.z=.088*arc(page);
         sit=.57;pitch=.062+.09*sway;turn=.262+.324*talking}
     }else if(chapter===3){
       const wear=smooth((u-.31)/1.316);
       hop+=.446*arc((u-1.425)/.719);pitch=.221*arc(u/1.613);
       duck.position.x=.391;duck.rotation.y=-.63;
       chirp=arc((u-1.991)/.483);
     }else if(chapter===4){
       const pat=arc((u-.281)/.647)+arc((u-1.015)/.598);
       const build=smooth((u-.54)/1.516);
       cloudlet.scale.set(.456+.731*build,.43+.68*build-.176*pat,.773+build*.147);
       cloudlet.rotation.y=.32*answer;
       hero.position.x=-.238;hero.position.z=-.117;turn=.475;pitch=pat*.371;
       sit=.29;duck.position.x=.42;duck.position.z=.077;chirp=pat;
     }else if(chapter===6){
       const across=smooth((u-.31)/2.249);
       for(const track of snowLine){
         track.position.x=-.44+.423*across;track.scale.x=.01+.843*across;
       }
       for(const [j,mark] of marks.entries())mark.visible=across>(j+.4)/8;
       at(duck,-.425+across*.871,.081+Math.abs(Math.sin(across*pi*8))*.035,.24,.671);
       duck.rotation.y=1.11-1.736*smooth((u-2.369)/.741);
       hero.position.set(-.184,.031,-.101);turn=-.349+.783*across;pitch=.14;
     }else if(chapter===12){
       const slide=smooth((u-.821)/1.821),pt=railPath.getPoint(slide);
       at(duck,pt.x,pt.y+.031,pt.z,.722);duck.rotation.y=-.623+.969*smooth((u-2.272)/.669);
       hero.position.set(.41,.015,.277);hero.scale.setScalar(.653);turn=-.69;hop+=.294*arc((u-2.53)/.842);chirp=arc(slide);
     }else if(chapter===13){
       const first=smooth((u-.214)/.743),second=smooth((u-1.03)/.715),third=smooth((u-1.829)/.752);
       const count=first+second+third;
       hero.position.set(-.441+.214*count,.009+.122*count,-.073);hero.scale.setScalar(.62);
       hop+=.446*(arc(first)+arc(second)+arc(third));turn=.625-.951*smooth((u-2.272)/.736);
       const chase=smooth((sec-4.65)/1.08)+smooth((sec-6.16)/1.03)+smooth((sec-7.82)/1.11);
       duck.position.set(-.436+.209*chase,.021+.122*chase+.092*Math.abs(Math.sin(chase*pi)),.111);
       duck.scale.setScalar(.594);duck.rotation.y=.74-.99*smooth((sec-8.7)/1.1);
       hero.position.z=-.18;chirp=arc((u-2.418)/.605);
     }else if(railPath){
       const ski=motion==='ski',a=smooth((u-.42)/2.17),f=a*a*(1.58-.58*a),m=railPath.getPoint(f);
       const end=arc((u-2.29)/.49);
       const accel=arc(f);
       hero.position.set(m.x,m.y+(ski?.055:.015),m.z);
       hero.scale.setScalar(ski?.496:.484);
       hero.rotation.y=-.505+.403*smooth((u-2.15)/.7)+.284*Math.sin(f*tau)*accel;
       sit=.82;lean=.148*Math.sin(f*tau);pitch=-.125*accel;
       duck.position.x=.337;duck.position.z=.429;duck.rotation.y=-.755;
       if(ski){
         // Both skis share a local frame with the rider. Follow the slope
         // tangent and lift the tips as the skis reach flat ground.
         const tangent=railPath.getTangent(f);
         instance.scale.setScalar(.595);instance.position.copy(m);instance.position.y+=.037+.026*accel;
         instance.rotation.order='YXZ';instance.rotation.y=hero.rotation.y;
         instance.rotation.x=Math.atan2(-tangent.y,Math.hypot(tangent.x,tangent.z))*.82;
         hero.position.copy(instance.position);hero.position.y+=.028;pitch=.09*accel;sit=.26;
         for(const [j,c] of clouds.entries()){
           const q=(u-1.968-j*.026)/.814;
           c.visible=q>0&&q<1;
           c.position.set(-.288+.283*q*Math.sin(9*j),.037+arc(q)*(.129+.073*Math.sin(j)),.421+.172*q*Math.cos(j));c.scale.setScalar(.023*arc(q));
         }
       }
       hop+=.13*end;
       const greet=smooth((sec-7.72)/2.24);
       duck.position.x-=.275*greet+.055*answer;duck.position.y+=.045*Math.abs(Math.sin(greet*3*pi));
       duck.rotation.y-=.38*answer;
       turn+=.789*greet;lean-=.11*answer;
     }else if(swing){
       const a=Math.min(1,Math.max(0,(u-.15)/4.5));
       swing.rotation.x=vitality*(.37+.49*arc(a))*Math.sin(a*pi*5)*smooth(a*5)*(1-smooth((a-.81)/.19));
       hero.position.set(0,-.893,0);hero.scale.setScalar(.653);sit=1;lean=sway*.019;
       duck.position.x=.51;duck.position.z=.412;duck.scale.setScalar(.593);
     }else if(reader){
       hero.position.set(-.125,.137,-.047);hero.scale.setScalar(.785);
       sit=.66;turn=.142+.071*sway;pitch=.083+.052*sway;
       const opened=smooth(u/1.22),pageTurn=smooth((u-1.444)/1.022);
       if(chapter===7){lean=-.13*arc(opened);chirp=arc((u-1.352)/.63)}
       if(chapter===9){lean=-.18*arc(pageTurn);pitch+=.071*arc(pageTurn)}
       for(const [i,page] of reader.leaves.entries())page.rotation.y=sides[i]*(-1.514+1.125*opened-.037*sway);
       const nextPage=sec>7.49?smooth((sec-7.49)/1.89):pageTurn;
       reader.page.visible=nextPage>0&&nextPage<1;
       reader.page.rotation.y=.381+2.612*nextPage;
       reader.spine.rotation.z=-.16*arc(nextPage);reader.spine.scale.setScalar(.71+.19*answer);
       turn+=.54*answer;
       duck.position.x=.397;duck.position.z=.216;duck.rotation.y=-.88+.124*Math.sin(t*2);
     }else if(motion==='swim'){
       hero.position.set(Math.sin(u*1.74)*.317,.106+.027*sway,.113+.087*Math.cos(u*1.74));hero.scale.setScalar(.613);
       duck.position.set(-.39,.094,-.172);duck.scale.setScalar(.73);
       for(let i=0;i<clouds.length;i++){
         const p=(u*.741+i/3)%1;
         clouds[i].position.x=hero.position.x;clouds[i].scale.setScalar(.61+p*1.27);
       }
       pitch=.248+.076*sway;
       turn=.29*Math.cos(u*1.74);
     }else if(hook){
       const hang=smooth((sec-3.42)/3.75);
       at(tool,.117-.285*(1-hang),.313-.27*(1-hang)+.31*arc(hang),.043,.617);
       tool.rotation.z=-.216+.29*(1-hang)+.13*answer;
       pitch=.253*answer;turn=.34;
     }else if(pondFish){
       const dart=smooth((sec-2.56)/5.03),finWave=arc((sec-7.22)/2.39);
       at(pondFish,-.294+.6*dart,.112+.134*arc(dart)+.08*finWave,.391,.75+.27*finWave);
       fin.rotation.y=.68*Math.sin(t*7);pondFish.rotation.z=.28*Math.sin(t*3)*vitality;
       pondFish.rotation.y=-pi*smooth((sec-7.58)/1.22);
       pitch=.19;turn=.46*dart;
     }else if(tool){
       const vShow=arc(u/2.417),fly=arc((u-.44)/2.919),cycle=smooth((u-.376)/2.168);
       const airborne=['snow','star','sun','wing','bird','butterfly','leaf','kite','float','note'].includes(motion);
       const roll=['car','bus','boat','wheel','ball'].includes(motion);
       let tx=.296,ty=.056,tz=.388,sc=.85;
       if(airborne){
         ty=.331+.412*fly+.034*sway;tx+=(.147)*Math.sin(u*2.44)*fly;tz=.244;
         tool.rotation.z=.13*sway;tool.rotation.y=.399*sway;
       }else if(roll){
         tx=-.469+.734*cycle;tz=.421;ty=.025+.063*arc(cycle*3);
         tool.rotation.y=-.286+.255*sway;if(motion==='ball'||motion==='wheel')tool.rotation.z=-cycle*tau;
       }else if(motion==='rocket'){
         ty=.058+.812*fly;tool.rotation.z=-.29*fly;
       }else if(motion==='duck'){
         tx=.322;ty=.011+.104*vShow;tz=.166;tool.rotation.y=-.62+.12*sway;
         duck.visible=false;dshade.visible=false;
       }else if(motion==='drop'){ty=.014+.816*(1-smooth(u/1.094))}
       else if(motion==='flower'){sc*=.67+.46*k;tool.rotation.z=.091*sway}
       else{
         ty=.071+.081*startHop+.021*sway;
         tool.rotation.y=.416*sway+(motion==='spin'?tau*cycle:0);tool.rotation.z=.116*sway;
         if(motion==='peek')ty+=.216*vShow;
         if(motion==='hop')hop+=.616*arc((u-.888)/.839);
         if(motion==='bow')pitch=.388*arc((u-.512)/1.26);
       }
       // A second action answers the first. Wheels come back, flying
       // things swoop toward the other friend, and planted toys blossom.
       const returnTrip=smooth((sec-7.66)/2.28);
       const big=arc((sec-6.82)/3.31);
       if(roll){
         tx-=.343*returnTrip;
         tool.rotation.y+=motion==='ball'||motion==='wheel'?0:vitality*pi*returnTrip;
         if(motion==='ball'||motion==='wheel')tool.rotation.z+=returnTrip*pi;
       }else if(airborne||motion==='rocket'){
         // Land on the clear side of the stage, never in front of a face.
         tx+=(.081)*returnTrip;ty+=.27*answer;
         tool.rotation.z+=.36*answer;
       }else if(motion==='drop'||motion==='flower'){
         ty+=.26*big;sc*=1+.4*big;
       }else {
         ty+=.16*big;tx-=.083*big;
         tool.rotation.y+=vitality*.65*Math.sin(pi*2*returnTrip);
       }
       const scale=sc*(.19+.61*smooth(sec/2.54)+.2*k+.17*big);
       if(groundProp&&!airborne){
         ty=.009+radius*scale;
         if(!rolling)tool.rotation.z=0;
         if(!roll){tz=.343;tx=.313}
       }
       if(motion==='spin'&&['heart','moon','mail','cape','house','track','bag','plate','book'].includes(preset.prop))tool.rotation.y=.3*sway+tau*cycle;
       if(airborne){ty+=.079*fly;tx+=.064}
       at(tool,tx,ty,tz,scale);
       duck.position.set(airborne||motion==='drop'?-.476:.456,.008,-.217);duck.scale.setScalar(.57);
       turn=.324;lean=.062*sway;
       if(mode==='place'||mode==='ar'&&!story)tool.visible=false;
     }
     if(!story){hero.position.x=0;turn=lean=pitch=0;hero.scale.setScalar(1.08)}
     outfit?.(u,sec);
     const gaze=follow*(smooth(sec/2.77)-.5);
     if(chapter===1||chapter===2||chapter===10||reader||chapter===12){
       const approach=smooth((sec-7.71)/1.51)*(1-.55*smooth((sec-9.31)/1.51));
       duck.position.x+=(chapter===12?.293:-.149)*approach;
       duck.position.y+=.058*answer;lean+=(chapter===12?.15:-.15)*answer;
     }
     const salute=arc((sec-11.35)/1.57)+.55*arc((sec-13.04)/1.29);
     duck.position.y+=.141*salute*vitality;
     duck.rotation.z+=.177*salute*vitality;
     chirp=Math.max(chirp,.78*answer,salute);
     if(!swing&&!railPath&&motion!=='swim')hop+=.71*cheer;
     hop*=vitality;
     turn+=.85*gaze-.31*cheer;
     lean+=vitality*(.19*gaze-.101*cheer);
     pitch-=.241*lookUp;
     Actors.animateDuck(duck,t,chirp,wrap);
     const swim=motion==='swim',ski=motion==='ski';
     const wave=Math.max(react,cheer,startHop*.5,motion==='wave'?1:0);
     Actors.pose(figure,t,{jump:hop*.22,look:gaze,eyesY:lookUp*.38,joy:Math.max(joy+.24*react,cheer),wave,turn:turn*.4,point:reader?.46+.39*answer:0,speaking:voice==='host'});
     figure.root.rotation.set(pitch*(swim?1.42:.68),turn*.6,lean,'YXZ');
     figure.root.position.y=-.132*sit-(swim?.148:0);
     for(const {hip,shin,s} of figure.legs){
       hip.rotation.x-=sit*1.3;
       shin.rotation.x+=.48*sit;
       if(swim)hip.rotation.x+=.48*s*Math.sin(t*7);
     }
     for(const {shoulder,elbow,s} of figure.arms){
       if(swim){
         shoulder.rotation.x=-1.07+.79*Math.sin(t*4.5+s*1.57);
         shoulder.rotation.z=s*(1.31+.54*Math.cos(t*4.5+s*1.57));
       }else if(ski||swing){
         shoulder.rotation.z=s*(swing?2.48:1.24+.18*Math.cos(t*3));
         shoulder.rotation.x=swing?-.12:-.51+.18*s*Math.sin(t*4);
         elbow.rotation.x=-.21;
       }
     }
     if(keepsake){
       const dt=time-reveal,scale=smooth(dt/.31)*(1-smooth((dt-4.35)/.511));
       keepsake.visible=dt<5;
       keepsake.position.set(.137,.93+.053*sway,.18);
       keepsake.scale.setScalar(.76*scale);
       keepsake.rotation.set(keepsake.name==='ski'?1.17:-.085,.311*Math.sin(t*2.19),.065*sway);
     }
     spot.position.x=swing?-.096:hero.position.x;spot.position.z=swing?0:hero.position.z;
     dshade.position.x=duck.position.x;dshade.position.z=duck.position.z;
     stars.forEach((s,i)=>{
       const q=(u-2.54-i*.071)/.894;s.visible=q>0&&q<1&&!low;if(!s.visible)return;
       s.position.set(Math.cos(i*2.41)*(.273+.267*q),.391+q*.47+Math.sin(i*2.41)*.23,.271);
       s.rotation.z=u*2;s.scale.setScalar(arc(q));
     });
     petals.forEach((p,i)=>p.position.set(Math.sin(i*4.18)*.932+.026*Math.sin(t+i),2.334-(i*.37+t*.092)%2.4,-.896));
   }
   return {targets,tick,hint,react(){reactTime=time;reveal=-50},dispose(){release(root)}};
 }
 return {build,makeProp,beat,duration:cuts[4]};
})();

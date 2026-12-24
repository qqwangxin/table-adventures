'use strict';
window.Kitchen=(()=>{
 const {T,pi,tau,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,shadow,release,bake,hot}=Clay;
 const cream=0xfff5d4,crust=0xb9672f,mint=0x60aea4,leafy=0x73ad40;
 function fruitCap(p,y,n=5){
   for(let i=0;i<n;i++){
     const g=group(p,0,y,0);g.rotation.y=i*tau/n;
     ell(g,0x51a044,0,.018,.084,.057,.025,.109).rotation.x=.20;
   }
   rod(p,0x568332,[0,y,0],[.028,y+.088,.03],.016,.018);
 }
 function bowl(p,pattern=0x67aaa4){
   lathe(p,pattern,0,0,0,[[.001,.012],[.154,.012],[.162,.032],[.213,.05],[.269,.102],[.303,.224],[.294,.238],[.273,.223],[.251,.119],[.198,.081],[0,.053]],'two');
   ring(p,0xfffafa,0,.232,0,.29,.015);
   for(let j=0;j<12;j++){
     const a=tau*j/12;ell(p,0xffedaf,.284*Math.sin(a),.16,Math.cos(a)*.284,.014);
   }
 }
 function bread(p,angle=0,x=0,z=0){
   const piece=group(p,x,0,z);piece.rotation.y=angle;
   const pts=[[-.204,-.195],[-.204,.083],[-.241,.132],[-.235,.178],[-.169,.226],[0,.252],[.169,.226],[.235,.178],[.241,.132],[.204,.083],[.204,-.195]];
   const base=shape(piece,crust,pts,0,.024,0,.08,.018);base.rotation.x=-pi/2;
   const crumb=shape(piece,0xffd992,pts,0,.114,0,.017,.012);crumb.rotation.x=-pi/2;crumb.scale.set(.899,.9,1);
   for(let j=0;j<8;j++){
     const a=j*2.4,r=.036+j*.019;
     ell(piece,j%2?0xefbc74:0xf3c580,Math.sin(a)*r,.144,Math.cos(a)*r,.009+j*.0009,.003,.012);
   }
   return piece;
 }
 function berryBunch(p,x,z,k,col){
   const g=group(p,x,.103,z);g.rotation.z=k;
   for(let i=0;i<4;i++){
     const n=i===3?3:i===0?4:6,r=i===3?.042:i===0?.057:.078;
     for(let j=0;j<n;j++){
       const a=j*tau/n+i*.45;
       ell(g,col[(i+j)%3],r*Math.cos(a),i*.064-.049,r*Math.sin(a),.061,.055,.061);
     }
   }
 }
 function dumpling(p,x,y,z,angle){
   const g=group(p,x,y,z);g.rotation.y=angle;
   ell(g,0xffdfb6,0,.064,0,.144,.096,.072);
   for(let i=0;i<7;i++){
     const a=i*pi/6;ell(g,cream,.132*Math.cos(a),.067+.088*Math.sin(a),.016*Math.sin(a*4),.035,.036,.029);
   }
 }
 function sausageStrip(g,j){
   const strip=group(g,.152*j,.018,-.037*Math.abs(j));strip.rotation.y=-.24+j*.057;
   box(strip,0xc76141,0,.043,0,.127,.092,.48,.043);
   box(strip,0xf69364,0,.079,0,.113,.037,.442,.016);
   for(let k=0;k<3;k++)box(strip,0xc8583e,0,.098,k*.096-.098,.103,.006,.018).rotation.y=.41;
   return strip;
 }
 const bowls={friedrice:0xffcf67,tomatoegg:0xffac37,beefnoodles:0xad562c,chowmein:0xc07638,
    stirfry:0x7fbd42,spareribsoup:0xffda9b,eggdrop:0xffd750,ricevermicelli:0xf8d5a0,spaghetti:0xf39342,
    mashedpotato:0xffe2a0,salad:0x70ae3b,tomatosoup:0xe9512b,macaroni:0xffbd38,cereal:0xfff8e9};
 const cuts={steamedfish:cream,ribs:0xb86a46,braisedpork:0xb94b2a,mushroom:0x9c6231,sweetpotato:0xff9224,cauliflower:cream,
   scallion:0xe5a745,shumai:0xffd470,pizza:0xffbd3f,burger:0xe49b40,sandwich:0xffde98,roastchicken:0xd68332,salmon:0xff754f,
   steak:0x9d4832,taco:0xf9bc46,waffle:0xf5ba58,croissant:0xe28b30,orange:0xff951f};
 function portionCut(g,id,i){
   const c=cuts[id],green=0x71b838,red=0xe94028;
   if(id==='pizza'||id==='scallion'){
     const pizza=id==='pizza',tri=[[-.156,.148],[0,-.165],[.156,.148]];
     shape(g,crust,tri,0,.02,0,.045,.012).rotation.x=-pi/2;
     shape(g,c,tri,0,.071,0,.013,.004).rotation.x=-pi/2;
     rod(g,0xe38c37,[-.154,.074,-.144],[.154,.074,-.144],.028);
     for(let j=0;j<6;j++){
       const r=(j%3+1)*.027;
       ell(g,j%2||!pizza?green:red,j%2?r:-r,.091,.067-j*.035,pizza?.026:.015,.009,pizza?.026:.023);
     }
   }else if(id==='sandwich'){
     for(const [j,color] of [c,green,red,0xffc41c,c].entries()){
       shape(g,color,[[-.148,-.214],[.135,-.015],[-.148,.214]],0,.021+j*.041,0,.036,.01).rotation.x=-pi/2;
     }
   }else if(id==='burger'){
     for(const [j,color] of [c,0x7c3923,0xffc933,red,green].entries()){
       cyl(g,color,0,.055+j*.044,0,.244,.242,j===0?.092:.05,26);
     }
     ell(g,c,0,.248,0,.25,.139,.25);
     for(let j=0;j<14;j++)ell(g,cream,.047*Math.sqrt(j)*Math.cos(j*2.4),.389-.004*j,.047*Math.sqrt(j)*Math.sin(j*2.4),.019,.008,.009).rotation.y=j;
   }else if(id==='waffle'){
     box(g,0xc57b26,0,.042,0,.376,.073,.345,.024);
     for(let j=-2;j<=2;j++){
       box(g,c,j*.08,.087,0,.024,.031,.34,.008);
       box(g,c,0,.086,j*.078,.369,.033,.024,.008);
     }
     if(i)box(g,0xffe672,0,.127,0,.118,.036,.091,.012).rotation.y=.39;
   }else if(id==='taco'){
     for(const dx of [-1,1])ell(g,c,dx*.067,.112,0,.032,.133,.246).rotation.z=-dx*.19;
     for(let j=-3;j<=3;j++)ell(g,j%2?green:red,.025*Math.sin(j),.242-j*j*.004,j*.056,.052,.05,.046);
   }else if(id==='croissant'){
     for(let j=-3;j<=3;j++)ell(g,j%2?c:0xf7ae4b,j*.067,.081,j*j*.016,.069,.093-Math.abs(j)*.017,.135-.025*Math.abs(j)).rotation.y=-j*.336;
   }else if(id==='shumai'||id==='mushroom'||id==='cauliflower'){
     const bun=id==='shumai';
     cyl(g,bun?c:id==='mushroom'?cream:0x95c970,0,.088,0,bun?.114:.047,bun?.086:.058,.16,12);
     ell(g,bun?0xbe6b38:c,0,.164,0,.122,.072,.122);
     if(bun)ell(g,0xff9333,0,.225,0,.042);
     if(id!=='mushroom')for(let j=0;j<7;j++)ell(g,c,.10*Math.sin(j*.898),.177,.10*Math.cos(j*.898),.046,.045,.045);
   }else if(id==='roastchicken'){
     rod(g,cream,[0,.068,0],[0,.068,.235],.041);
     for(const dx of [-1,1])ell(g,cream,.033*dx,.07,.221,.053);
     ell(g,c,0,.125,-.08,.129,.122,.174);
     ell(g,0xec9636,0,.101,.025,.09,.085,.101);
   }else if(id==='orange'||id==='sweetpotato'){
     ell(g,id==='orange'?0xe47209:0xb94444,0,.07,0,.084,.07,.188);
     ell(g,c,0,.092,0,.079,.064,.173);
     if(id==='orange')for(let j=-2;j<=2;j++)box(g,0xffcf6c,0,.157-.006*j*j,j*.049,.051,.006,.007);
   }else{
     const fatty=id==='braisedpork',w=fatty?.192:.146,h=fatty?.165:.122,z=fatty?.189:.344;
     if(id==='ribs')rod(g,cream,[0,.08,-.222],[0,.08,.222],.038);
     box(g,c,0,h*.59,0,w,h,z,.039);
     if(fatty)box(g,0xffc590,0,.113,0,w+.003,.035,z+.003,.009);
     else for(let j=-1;j<=1;j++)box(g,id==='steamedfish'?green:id==='salmon'?0xffd09b:0x792f18,0,.134,j*.077,w*.91,.01,.018,.004).rotation.y=.43;
   }
 }
 function cutsOnPlate(g,id,left){
   for(let i=0;i<left;i++){
     const n=Food.servings(id),part=group(g);
     if(id==='pizza'||id==='scallion'||id==='shumai'||id==='cauliflower'||id==='mushroom'){
       const a=i*tau/n;part.position.set(Math.sin(a)*.178,0,Math.cos(a)*.178);part.rotation.y=a+pi;
     }else if(id==='waffle'){part.position.y=i*.117;part.rotation.y=.26*i}
     else if(id==='croissant')part.position.z=(i-.5)*.287;
     else if(id==='braisedpork')part.position.set(i%2?.117:-.117,0,i<2?-.115:.115);
     else {part.position.x=(i-(n-1)/2)*(n===2?.29:n===4?.168:.174);part.rotation.y=id==='sandwich'?i*pi:.099}
     portionCut(part,id,i);
   }
 }
 function mealTopping(g,id,fill){
   if(['beefnoodles','chowmein','spaghetti','ricevermicelli'].includes(id)){
     for(let i=-4;i<=4;i++){
       const r=.192-i*i*.006;
       rail(g,id==='ricevermicelli'?cream:0xffd574,[[-r,.225,i*.044],[0,.246,.041*i+.032],[r,.227,i*.043]],.017);
     }
     if(id==='spaghetti')ell(g,0xdf4328,0,.264,0,.144,.036,.122);
     if(id==='beefnoodles')for(let i=-1;i<=1;i++)box(g,0x98422a,i*.109,.27,.053,.104,.06,.129,.02).rotation.y=.21;
     for(let i=-1;i<=1;i++)ell(g,leafy,i*.058,.282,-.098,.029,.027,.067).rotation.y=i*.6;
   }else if(id==='tomatosoup'){
     rail(g,cream,[[-.15,.228,0],[-.063,.233,-.11],[.121,.235,-.079],[.099,.235,.079],[-.04,.234,.122],[-.067,.232,.011],[.019,.234,0]],.012);
   }else if(id==='mashedpotato'){
     ell(g,fill,0,.213,0,.226,.081,.226);box(g,0xffc135,0,.304,0,.123,.029,.098,.01);
   }else if(id==='cereal'||id==='macaroni'){
     for(let i=0;i<17;i++){
       const r=.054*Math.sqrt(i);
       ring(g,i%3?0xe9a346:0xffcb62,r*Math.cos(2.4*i),.236,r*Math.sin(2.4*i),.032,.014).rotation.x=pi/2+.35*Math.sin(i);
     }
   }else{
     const colors={tomatoegg:[0xe34625,0xffd228,0xffe264],stirfry:[leafy,0x4b9c36,0xff8830],salad:[0x70b932,0x97d948,0xf3432a],
       spareribsoup:[0xc57847,cream,0xffac36],eggdrop:[cream,0xffe783,0xffc33d],friedrice:[0xfff1bd,0xffc22a,0xffe990]}[id];
     const rice=id==='friedrice',n=rice?39:13;
     for(let i=0;i<n;i++){
       const r=.207*Math.sqrt(i/n),x=Math.cos(2.4*i)*r,z=Math.sin(2.4*i)*r;
       const color=i%8===1?leafy:rice&&i%9===0?0xf57325:colors[i%3];
       if(id==='spareribsoup')box(g,color,x,.232,z,.091,.051,.068,.008).rotation.y=i;
       else ell(g,color,x,.232+.019*(1-i/n),z,rice?.041:.079,rice?.019:.042,rice?.025:.047).rotation.y=i;
     }
   }
 }
 function food(id,taken=0){
   const root=group(),g=group(root),left=Food.remaining(id,taken);
   root.name='dish-'+id;
   root.userData.remaining=left;
   if(!left&&!stays(id))return root;
   const level=left/Food.servings(id);
   if(cuts[id])cutsOnPlate(g,id,left);
   else if(id==='egg'){
     ell(g,0xfff9de,0,.049,0,.294,.043,.249);
     for(let i=0;i<9;i++){const u=i*tau/9;ell(g,0xfff9df,Math.sin(u)*.194,.043,Math.cos(u)*.167,.114,.039,.112)}
     ell(g,0xffa317,.025,.087,-.026,.137,.094,.132,'glaze');
     ell(g,0xffd84b,-.027,.167,-.02,.021,.009,.031);
   }else if(id==='bread'){
     bread(g,-.24,-.078,-.051);
     if(left>1){
       const top=bread(g,.19,.083,.026);top.position.y=.137;top.scale.setScalar(.90);
     }
     g.scale.setScalar(.91);
     root.userData.pickup=left===2?[.076,.125,.024]:[-.071,0,-.046];
   }else if(id==='jam'){
     const glass=0xf5d0ab;
     lathe(g,glass,0,0,0,[[.001,.012],[.221,.012],[.221,.23],[.20,.272],[.188,.272],[.202,.225],[.202,.026],[0,.026]],'two');
     ring(g,glass,0,.022,0,.21,.017);ring(g,cream,0,.276,0,.195,.016);
     if(left){
       const y=.032+.236*level;
       cyl(g,0xb31d51,0,.016+y/2,0,.222,.222,y-.032);
       ell(g,0xbc2347,0,y,0,.185,.034,.185,'glaze');
       for(let j=0;j<left+1;j++)ell(g,0xea4057,Math.sin(j*2.4)*.091,y+.021,Math.cos(j*2.4)*.068,.038,.022,.031);
     }
     cyl(g,cream,0,.132,0,.23,.23,.056);
     ell(g,0xde3452,0,.133,.226,.033,.033,.009);
     rod(g,0xecc175,[.05,.152,-.049],[.255,.414,-.144],.021);
   }else if(id==='sausage'){
     for(let j=-1;j<left-1;j++){
       const strip=sausageStrip(g,j);
       root.userData.pickup=strip.position.toArray();
     }
   }else if(id==='berry'){
     for(let k=0;k<left;k++)berryBunch(g,k===2?-.01:k===1?.143:-.147,k===2?-.105:.094,(k-1)*.52,[0x4e3768,0x413258,0x563f77]);
   }else if(id==='blueberry'){
     for(let j=0;j<left;j++){
       const r=j<7?.192:.083,x=Math.sin(j*2.69)*r,z=Math.cos(j*2.69)*r,y=j<7?.088:.192;
       ell(g,j%2?0x4467a3:0x5969b1,x,y,z,.093);ell(g,0x263b6d,x,y+.086,z,.033,.01,.033);
     }
   }else if(id==='greens'){
     g.rotation.z=-.32;
     for(let j=0;j<7;j++){
       const a=tau*j/6,x=j===6?0:.151*Math.sin(a),z=j===6?0:.142*Math.cos(a),y=j===6?.317:.236;
       rod(g,0x92c751,[0,.02,0],[x,y,z],.056,.043);
       ell(g,[0x509e47,0x66b247,0x73b844][j%3],x,y,z,.138,.118,.135);
       for(let b=0;b<3;b++)ell(g,0x76bb4c,x+.068*Math.cos(b*2.1),y+.07,z+.063*Math.sin(b*2.1),.063);
     }
     g.position.y=.035;
   }else if(id==='tofu'||id==='cheese'||id==='mango'){
     const c={tofu:0xffefc5,cheese:0xffc12d,mango:0xffa517}[id];
     for(let i=0;i<left;i++){
       const o=box(g,c,i===4?-.034:i%2?.109:-.109,i===4?.256:.087,i===4?.04:i%4<2?.11:-.11,.204,.158,.198,.025);
       if(i===4)o.rotation.y=.41;
       if(id==='cheese')ell(g,0xe6971b,o.position.x,o.position.y+.079,o.position.z,.035,.004,.037);
       else if(id==='tofu')ell(g,0x77a337,o.position.x,o.position.y+.081,o.position.z,.037,.008,.012).rotation.y=i;
     }
   }else if(id==='milk'||id==='soy'){
     lathe(g,id==='milk'?0xc0e4ee:0xffd896,0,0,0,[[.001,.008],[.153,.008],[.196,.419],[.182,.419],[.138,.031],[0,.031]],'two');
     ring(g,0xfff7ef,0,.419,0,.192,.012);
     if(left)cyl(g,id==='milk'?0xfffef4:0xffe4b6,0,.032+.377*level,0,.139+.044*level,.138+.044*level,.012);
     ring(g,id==='milk'?0x8cbfd7:0xf5af64,.183,.252,0,.093,.022,false);
   }else if(id==='bao'||id==='mantou'){
     if(id==='mantou')box(g,cream,0,.16,0,.504,.31,.391,.139);
     else{
       ell(g,cream,0,.161,0,.279,.177,.254);
       for(let i=0;i<10;i++){
         const p=group(g,0,.305,0);p.rotation.y=tau*i/10;
         ell(p,0xffe7bd,0,0,.092,.041,.036,.115).rotation.x=.50;
       }
       ell(g,0xf4b679,0,.349,0,.046,.021,.044);
     }
   }else if(id==='banana'){
     const path=[[-.25,.128,-.124],[-.139,.091,.079],[.034,.10,.132],[.242,.131,.036],[.293,.168,-.093]];
     rail(g,0xffca23,path,.081);
     ell(g,0xffc321,...path[0],.081);ell(g,0xffcb34,...path[4],.079);
     rod(g,0x97b047,path[0],[-.268,.16,-.232],.048,.023);
     ell(g,crust,.316,.172,-.16,.016);
   }else if(['tomato','strawberry','apple','pear','pumpkin','potato'].includes(id)){
     const c={tomato:0xef3a2c,strawberry:0xf73842,apple:0xe03037,pear:0xc5d756,pumpkin:0xff8d28,potato:0xcb9155}[id];
     if(id==='strawberry'){
       for(let j=0;j<left;j++){
         const piece=group(g,(j-.5)*.257,.164,(j-.5)*.117);piece.rotation.z=.47*(j?1:-1);
         ell(piece,c,0,.019,0,.143,.162,.14);
         cyl(piece,c,0,-.074,0,.139,.026,.207);
         fruitCap(piece,.149);
         for(let i=0;i<9;i++)ell(piece,0xffd594,.143*Math.sin(i*2.4),.015+.043*Math.sin(i),.137*Math.cos(i*2.4),.012,.016,.011);
       }
     }else if(id==='pumpkin'){
       for(let i=0;i<8;i++)ell(g,c,.154*Math.cos(i*pi/4),.172,.154*Math.sin(i*pi/4),.128,.159,.13);
       fruitCap(g,.312);
     }else{
       ell(g,c,0,.20,0,id==='pear'?.205:.246,.206,.216);
       if(id==='pear')ell(g,c,0,.335,0,.138,.157,.135);
       if(id==='tomato')fruitCap(g,.399);else if(id!=='potato'){
         rod(g,0x854627,[0,.355,0],[.042,.501,0],.019);
         leaf(g,0x609f36,.022,.44,0,.134,.052,1.21);
       }else for(let i=0;i<4;i++)ell(g,0xac753d,.101*Math.sin(i*2.4),.378,.071*Math.cos(i),.019,.013,.021);
     }
   }else if(id==='carrot'){
     rod(g,0xff7422,[-.227,.039,.189],[.132,.115,-.094],.029,.124);
     for(let i=0;i<3;i++)leaf(g,0x4f963a,.131,.119,-.097,.206,.048,-.34*i-.58).rotation.x=-.83;
   }else if(id==='bokchoy'){
     for(let j=-2;j<left-2;j++){
       const p=group(g,0,.041,.144);p.rotation.x=-.93;p.rotation.z=j*.429;
       cyl(p,0xbae281,0,.121,0,.036,.049,.228);leaf(p,j%2?0x35954a:0x55ad48,0,.134,0,.299,.106);
     }
   }else if(id==='kiwi'||id==='cucumber'){
     for(let j=-1;j<left-1;j++){
       const piece=group(g,j*.104,(j+1)*.057,j*.09);
       cyl(piece,id==='kiwi'?0x93622c:0x33854b,0,.032,0,.182,.182,.062);
       cyl(piece,id==='kiwi'?0x9ac941:0xc3eb94,0,.064,0,.164,.164,.009);
       ell(piece,0xe1f3ac,0,.069,0,.055,.012,.046);
       for(let k=0;k<9;k++)ell(piece,id==='kiwi'?0x302324:0x9dc368,.085*Math.cos(k*.70),.073,.086*Math.sin(k*.70),.008,.008,.014);
     }
   }else if(id==='fish'){
     box(g,0xfb9167,0,.093,0,.521,.159,.248,.061).rotation.y=.29;
     for(let j=-2;j<=2;j++)rail(g,0xffd1ae,[[.09*j-.062,.165,-.088-.025*j],[.09*j,.175,-j*.026],[.09*j-.006,.164,.089-j*.025]],.011);
   }else if(id==='shrimp'){
     for(let j=-1;j<left-1;j++){
       const prawn=group(g,j*.16,.049,j*.088);prawn.rotation.y=.9;
       rail(prawn,0xff9968,[[-.079,0,-.066],[.022,0,-.083],[.071,0,.012],[.018,0,.084],[-.077,0,.061]],.045);
       ell(prawn,0xde6349,-.084,0,.05,.063,.023,.036);
     }
   }else if(id==='dumpling'){
     for(let j=-1;j<left-1;j++)dumpling(g,j*.135,.005,-j*.13,-.45);
   }else if(id==='pancake'||id==='omelet'){
     for(let j=0;j<left;j++){
       cyl(g,id==='pancake'?0xd88b3f:0xffbe36,0,.035+.067*j,0,.244,.241,.056);
       ring(g,0xffdf87,0,.062+.066*j,0,.235,.014);
     }
     if(id==='pancake')box(g,0xffed92,0,.025+.067*left,0,.147,.034,.122,.014).rotation.y=.44;
     else for(let i=0;i<9;i++)ell(g,0x689841,.18*Math.sin(i*2.4),.067*left,.11*Math.cos(i*2.4),.018,.009,.023);
   }else if(['meatballs','beef','chicken'].includes(id)){
     for(let i=0;i<left;i++){
       const x=i==3?0:.143*Math.sin(i*2.094),z=i===3?.009:.13*Math.cos(i*2.094),y=i===3?.279:.117;
       if(id==='meatballs')ell(g,0xaa5931,x,y,z,.132,.118,.124);
       else box(g,id==='beef'?0x96533a:0xe2a465,x,y-.025,z,.211,.155,.168,.047).rotation.y=i;
     }
   }else{
     const fill=bowls[id]||{corn:0xffc632,avocado:0x9fca55,redbean:0xa14249,mince:0xb8754f,floss:0xd38a47,congee:0xfff2dd,noodles:0xeaa755,wonton:0xffce7f,custard:0xffdc6c,savory:0xf3d4ac,soup:0xffc47a,oats:0xe5c488}[id]||0xfffcf1;
     bowl(g,id==='yogurt'?0xd282a4:id==='redbean'?0xe2ac65:0x69babb);
     if(left){
       const contents=group(g,0,-.115*(1-level),0);
       contents.scale.set(.81+.19*level,1,.81+.19*level);
       ell(contents,fill,0,.196,0,.277,.030,.277);
       if(bowls[id])mealTopping(contents,id,fill);else topping(contents,id,fill);
     }
   }
   bake(g);return root;
 }
 function topping(g,id,fill){
     if(id==='noodles'){
       for(let j=-3;j<=3;j++)rail(g,0xffec99,[[-.187,.218,j*.048],[0,.245+j*.005,j*.04+.038],[.169,.224,j*.051]],.017);
     }else if(id==='wonton'){
       dumpling(g,-.067,.179,.076,.68);dumpling(g,.076,.195,-.077,.45);
     }else if(id==='soup'||id==='savory'||id==='custard'){
       for(let i=0;i<9;i++)box(g,i%2||id==='custard'?0x5b9d48:0xff8128,.171*Math.sin(i*1.72),.227,.172*Math.cos(i*2.3),.052,.019,.04,.006);
     }else if(id==='yogurt')ell(g,0xd93b5e,.064,.232,-.047,.074,.042,.064);
     else{
       if(id==='rice')ell(g,fill,0,.221,0,.264,.122,.251);
       for(let j=0;j<22;j++){
         const r=.045*Math.sqrt(j);
         ell(g,fill,Math.cos(j*2.4)*r,(id==='rice'?.352-r*r:.224),Math.sin(j*2.4)*r,.031,.011,.021).rotation.y=j;
       }
     }
 }
 function plate(p,x,y,z,r,color=0xfff9dd){
   const root=group(p,x,y,z);
   lathe(root,color,0,0,0,[[.001,.004],[.72,.004],[.91,.044],[.988,.100],[1,.137],[.976,.151],[.921,.14],[.753,.071],[.001,.066]],'two',48);
   ring(root,0xffeaba,0,.144,0,.967,.018);
   cyl(root,color,0,.057,0,.799,.799,.022,48);root.scale.setScalar(r);shadow(root,0,.002,0,2.57,2.57,.38);return root;
 }
 // Only the mouthful leaves the dish. Tableware has its own return motion.
 const spoonFill={...bowls,congee:0xfff2dd,redbean:0xa14249,yogurt:0xfffcf1,rice:0xfff8e6,pudding:0xffefd1,
   oats:0xe5c488,noodles:0xffc55e,corn:0xffc632,mince:0xb8754f,floss:0xd38a47,avocado:0x9fca55,
   custard:0xffdc6c,savory:0xf3d4ac,soup:0xffb856,wonton:0xffce7f,berry:0x584073,blueberry:0x535898};
 const style=id=>id==='milk'||id==='soy'?'sip':spoonFill[id]?'spoon':'pinch';
 const stays=id=>style(id)==='sip'||style(id)==='spoon'&&!['berry','blueberry'].includes(id)||id==='jam';
 function portion(id,taken=0){
   const root=group(),kind=style(id),piece=group(root);
   const link={piece,kind};root.userData.serving=link;
   if(kind==='sip'){
     // A pivot on the near edge of the rim keeps the cup against the lower lip.
     const cup=food(id,taken);cup.position.set(0,-.419,.191);cup.rotation.y=pi;root.add(cup);
   }else if(kind==='spoon'){
     const spoon=group(root),shaft=group(root);link.shaft=shaft;link.spoon=spoon;
     ell(spoon,0x749db3,0,-.017,0,.068,.018,.056,'glaze');
     ell(spoon,0xe6f7fb,0,-.011,0,.066,.015,.055,'glaze');
     cyl(shaft,0xcde5e8,0,.35,0,.011,.012,.70,12);
     cyl(shaft,0x4ea9a4,0,.842,0,.0175,.016,.496,14);ell(shaft,0x4ea9a4,0,1.084,0,.017,.061,.017);
     ell(piece,spoonFill[id],0,.009,0,.055,.024,.043);
     if(id==='noodles'){
       for(let j=-1;j<2;j++)rail(piece,0xffe4a3,[[-.039,.018,j*.013],[0,.034,.015*j+.006],[.038,.021,j*.013]],.005);
     }else if(id==='wonton'){
       const w=group(piece);w.scale.setScalar(.25);dumpling(w,0,.045,0,.1);
     }else if(id==='soup'||id==='savory'||id==='custard'){
       ell(piece,0x639b53,-.018,.03,.007,.014,.005,.008);ell(piece,0xf18240,.019,.03,-.004,.01,.006,.008);
     }else if(id==='yogurt')ell(piece,0xd93b5e,.005,.029,0,.022,.011,.018);
     else for(let j=0;j<5;j++)ell(piece,spoonFill[id],.029*Math.sin(j*1.26),.027,.021*Math.cos(j*1.26),.014,.008,.012);
     bake(spoon);bake(shaft);
   }else if(cuts[id]){
     const bite=group(piece,0,-.021,0);bite.scale.setScalar(id==='burger'?.256:.34);
     portionCut(bite,id,taken);
   }else if(id==='egg'){
     ell(piece,0xfff9de,0,0,0,.067,.028,.048);
     ell(piece,0xffac24,.007,.02,0,.036,.021,.032,'glaze');
   }else if(id==='bread'){
     // Carry the actual slice off the plate, reducing it only as it reaches the hand.
     const top=taken===0;
     bread(piece,top?.19:-.24).scale.setScalar(top?.819:.91);
   }else if(id==='sausage'){
     const strip=sausageStrip(piece,0);strip.position.set(0,0,0);strip.rotation.y=-.24+(1-taken)*.057;
   }else if(id==='jam'){
     box(piece,crust,0,0,0,.126,.052,.104,.014);
     box(piece,0xffde9f,.002,.004,.004,.116,.048,.102,.011);
     if(id==='jam')ell(piece,0xc4315a,0,.028,.005,.055,.012,.041,'glaze');
   }else if(id==='greens'||id==='bokchoy'){
     rod(piece,0x91c84e,[0,-.047,.01],[-.011,.02,0],.019);
     for(let j=-1;j<2;j++)ell(piece,j?0x5fa64c:0x86c655,j*.031,.019-Math.abs(j)*.01,0,.03,.028,.03);
   }else if(['apple','pear','kiwi','cucumber','banana','strawberry','tomato'].includes(id)){
     const c={apple:0xe84838,pear:0xc4d357,kiwi:0x6eab37,cucumber:0x33854b,banana:0xffd25e,strawberry:0xf54246,tomato:0xee5435}[id];
     ell(piece,c,0,0,0,.063,.033,.037);
     ell(piece,id==='tomato'||id==='strawberry'?0xff9680:id==='kiwi'||id==='cucumber'?0xdaf39e:cream,0,.014,.005,.057,.028,.036);
   }else{
     const c={tofu:0xfff2ce,cheese:0xffc12d,mango:0xffae29,bao:0xffe6c3,mantou:cream,fish:0xff9167,dumpling:0xffd894,
       carrot:0xff8625,pumpkin:0xff9c38,potato:0xffd583,chicken:0xe6a264,shrimp:0xff9968,beef:0x95573a,meatballs:0xad6135,pancake:0xd88b3f,omelet:0xffc746}[id]||cream;
     box(piece,c,0,0,0,.112,.058,.072,.022).rotation.y=.23;
     if(id==='fish'||id==='omelet')rail(piece,id==='fish'?cream:leafy,[[-.039,.021,.022],[0,.028,.008],[.033,.031,-.01]],.004);
   }
   bake(piece);return root;
 }
 return {food,plate,portion,stays};

})();




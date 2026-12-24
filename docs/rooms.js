'use strict';
window.Rooms=(()=>{
 const {T,pi,tau,v,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,star,canvas,paint,shadow,release,bake,joint,hot}=Clay;
 const sides=[-1,1];
 function softLight(scene){
   const hemi=new T.HemisphereLight(0xfffaf0,0xffe0dd,1.60);
   const sun=new T.DirectionalLight(0xfff1da,2.28);sun.position.set(-3,6.5,4.3);
   sun.castShadow=true;sun.shadow.mapSize.set(768,768);Object.assign(sun.shadow.camera,{near:.25,far:16,left:-4,right:4,bottom:-3.7,top:3.7});sun.shadow.camera.updateProjectionMatrix();
   sun.shadow.bias=-.00035;sun.shadow.normalBias=.014;sun.shadow.radius=3;
   const rim=new T.DirectionalLight(0xc0e5ff,1.47);rim.position.set(3,5,-4);
   scene.add(hemi,sun,rim);
   return {hemi,sun,rim,set(cold,quiet=false,slot='breakfast'){
     const dusk=slot==='dinner',noon=slot==='lunch';
     hemi.color.set(dusk?0xbecbff:noon?0xe2f6ff:0xfffaf0);
     rim.color.set(dusk?0xb2b5ff:0xc0e5ff);
     sun.position.set(dusk?2.8:noon?-.9:-3,noon?8:6.5,4.3);
     hemi.intensity=quiet?1.08:1.68;sun.intensity=quiet?1.13:2.19;rim.intensity=quiet?.8:1.46;
     hemi.groundColor.set(cold?0xd5e2ff:0xffdfc2);sun.color.set(dusk?0xffdeb0:noon?0xfffdf5:cold?0xfff6ee:0xfff1db);
     if(dusk){hemi.intensity=1.34;rim.intensity=1.62;sun.intensity=2.05}
   }};
 }
 function sky(p,cold,home='',slot,country){
   const dusk=slot==='dinner',noon=slot==='lunch';
   const pups=home==='bree'||home==='pip',bear=home==='lili';
   let breeze=null;
   const tex=canvas(1536,576,(ctx,w,h)=>{
     const g=ctx.createLinearGradient(0,0,0,h);
     const stops=dusk?['#11236b','#473f98','#c371a5','#ffb586']:noon?['#1687ee','#40bcfa','#b2efff','#eafaff']:
       cold?['#738cdc','#c9b5f1','#ffdbf3','#ffe8d7']:['#83d5fb','#caf1f9','#fff3c0','#fce7b4'];
     stops.forEach((color,i)=>g.addColorStop([0,.42,.62,.88][i],color));
     ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
     if(dusk)for(let i=0;i<104;i++){
       const x=w*.5+310*Math.sin(i*23.13),y=90+(i*71%274),r=i%5?2.1:5.4;
       ctx.fillStyle=i%3?'#fff1bc':'#ffffff';
       ctx.beginPath();
       for(let k=0;k<8;k++){const a=k*pi/4,l=k%2?r*.34:r;ctx.lineTo(x+l*Math.sin(a),y+l*Math.cos(a))}
       ctx.fill();
     }
   });
   const g=group(p);
   mesh(g,new T.PlaneGeometry(50,19),new T.MeshBasicMaterial({map:tex}),0,4,-15);
   const sun=joint(group(g,dusk?.77:noon?-.83:-3.02,5.35,-11.25));
   ell(sun,dusk?0xfff6be:noon?0xfff8c4:cold?0xffffef:0xffdd7b,0,0,0,.682,.682,.17,'flat');
   if(dusk){
     for(const [x,y,r] of [[-.3,.16,.12],[-.1,.33,.062],[.23,-.3,.086]])
       ell(sun,0xffe8a1,x,y,.17,r,r,.012,'flat');
   }
   const halos=new T.MeshBasicMaterial({transparent:true,opacity:.18,depthWrite:false,color:0xffffe6});
   ell(sun,halos,0,0,-.11,.79,.79,.2);
   ell(sun,halos,0,0,-.12,.93,.93,.2);
   const cloud=joint(group(g,0,0,-.5));
   for(let i=0;i<6;i++){
     const X=-7+i*2.95,Y=country==='home'?3.1+(i*5%7)*.561:5.68+(i*5%7)*.31,Z=-9.9+i*.158;
     for(let j=-1;j<=1;j++)ell(cloud,dusk?0x8d83c2:cold?0xfff5ff:0xfffcdf,X+j*.46,Y-(j?.158:0),Z,.57,.23+(j?0:.21),.28);
   }
   if(country!=='home'){
     breeze=Landscapes.create(g,country,slot);
   }else{
   for(let i=0;i<10;i++){
     const x=-12+i*2.61,z=-10+i%3*.73,h=2.22+((i*7)%5)*.48;
     if(cold){
       cyl(g,[0x92acd9,0x98c7eb,0xbdc7ee][i%3],x,h*.36,z,.01,2.07,h*1.50,7);
       cyl(g,0xf8fdff,x,h*.894,z,.002,.635,h*.46,7);
     }else ell(g,i%2?0xb0db67:0x91ce8f,x,-.586,z,3.86,h,2.79);
   }
   if(cold){
     for(let i=0;i<19;i++){
       const x=(i-9)*.91,h=1.37+(i*3%7)*.351,z=-5.31-(i%4)*.63;
       cyl(g,0x6c88a9,x,.76,z,.113,.14,1.52);
       for(let k=0;k<3;k++){
         const width=.747-k*.135;
         cyl(g,[0x699bc7,0x8cbce1,0x739ecc][i%3],x,h*(.53+k*.193),z,.008,width,h*.579,8);
         cyl(g,i%2?0xe6f8ff:0xf5fcff,x,h*(.594+k*.193),z,.002,width*.839,h*.47,8);
       }
     }
   }else{
     for(let i=0;i<11;i++){
       const x=(i-5)*1.43,h=1.39+(i%4)*.61,z=-5.89-(i%3)*.703;if(i===6||i===7||pups&&i===4||bear&&i===5)continue;
       rod(g,0x9f5937,[x,.32,z],[x,h,z],.124,.075);
       for(let k=-1;k<=1;k++)ell(g,[0x599b58,0x83c463,0x579e61,0x8ac755][(i+k+1)%4],x+k*.38,h-(k?.21:0),z-.11*k,.767,k?.94:1.35,.685);
     }
     for(let i=0;i<12;i++)ell(g,i%2?0x8fc757:0x50ac67,(i-6)*1.28,1.08+(i%4)*.107,-5.12,.99,.74,.82);
     if(pups){
       const trunk=group(g,-1.598,1.201,-5.634);
       rail(trunk,0xc08852,[[0,0,0],[-.205,.798,0],[-.15,1.275,0],[.096,2.46,0]],.072);
       const fronds=joint(group(trunk,.084,2.361,0));
       for(const [i,z] of [-1.95,-1.32,-.835,-.342,.447,.921,1.41,2.043].entries()){
         const arm=leaf(fronds,[0x449e76,0x6cbc71,0x68c493][i%3],0,0,0,1.29-.106*(i%3),.168,z);
         arm.rotation.x=.196*(i%3-1);
       }
       for(let j=-1;j<=1;j++)ell(fronds,0xb37242,.109*j,-.128-.104*(1-j*j),.174,.111,.139,.096);
       bake(fronds);breeze=t=>{fronds.rotation.z=.048*Math.sin(t*.813)};
     }
     if(bear){
       const shoot=joint(group(g,-.452,1.205,-5.28));
       for(let i=-2;i<=2;i++){
         const stalk=group(shoot,i*.462,0,.128*(i%2));stalk.rotation.z=-i*.068;
         for(let j=0;j<4;j++){
           const y=.615*j;
           cyl(stalk,0x85b957,0,y+.306,0,.058,.079,.604,12);
           cyl(stalk,0xb9d75e,0,y+.591,0,.081,.082,.053,12);
           if(j>0)leaf(stalk,0x5a974d,0,y+.59,.065,.492,.069,((j+i)%2?1:-1)*1.18);
         }
       }
       bake(shoot);breeze=t=>{shoot.rotation.z=.021*Math.sin(t*.88)};
     }
     const house=group(g,pups?1.946:1.316,pups?.868:.54,-6.29);house.rotation.y=-.28;
     if(pups){
       house.scale.set(1.228,.811,.91);
       box(house,0xa6bec6,0,1.15,0,1.89,1.692,1.42,.028);
       for(let i=-4;i<=4;i++)box(house,0xfff1d6,i*.224,1.041,.912,.036,1.665,.049);
       box(house,0xfff2e4,0,1.359,.923,1.874,.049,.063);
       box(house,0xe5bfa0,0,1.101,.921,2.18,.122,.414);
     }
     if(home==='posy'){
       const mill=joint(group(g,-1.651,2.8,-6.306));
       cyl(g,0xffe3a6,-1.651,2.037,-6.63,.293,.57,1.769,11);
       cyl(g,0xdf7260,-1.651,3.184,-6.63,.011,.443,.582,11);
       for(let j=0;j<4;j++){
         const arm=group(mill);arm.rotation.z=j*pi/2;
         box(arm,0xfff6df,0,.472,0,.058,.946,.042);
         box(arm,0xffe2ad,.112,.65,0,.179,.549,.035);
       }
       ell(mill,0xd36a4e,0,0,.039,.106);
       bake(mill);breeze=t=>{mill.rotation.z=.34+.133*t};
     }
     box(house,0xffdc9e,0,1,0,1.62,1.97,1.52);
     for(let s of sides){box(house,pups?0xa6bdc2:0xe35542,.443*s,2.254,0,1.245,.129,2.041,.047).rotation.z=-s*.63}
     shape(house,0xffdb9b,[[-.82,0],[.82,0],[0,.655]],0,1.92,.627,.141,.003);
     box(house,0xb85948,.54,2.474,0,.251,.792,.27);
     for(let s of sides){box(house,0xfffaf0,.386*s,1.55,.77,.42,.48,.04);box(house,dusk?0xffda75:0x72aabc,.386*s,1.55,.798,.351,.401,.028)}
   }
   }
   bake(g);bake(cloud);
   if(dusk)g.traverse(o=>{
     if(o.name==='Clay batch'&&o.parent!==cloud){
       const colors=o.geometry.getAttribute('color');
       for(let i=0;i<colors.count;i++)colors.setXYZ(i,.25*colors.getX(i),.29*colors.getY(i),.58*colors.getZ(i)+.08);
     }
   });
   g.traverse(o=>{o.castShadow=false;o.receiveShadow=false});return {cloud,sun,breeze,view:g.userData.windowView};
 }
 function crystal(p,x,y,z,h,r,c){
   const base=group(p,x,y,z);
   cyl(base,c,0,h*.49,0,r*.8,r,h*.98,7);
   cyl(base,0xb5edff,0,h*1.11,0,.001,r*.805,h*.25,7);return base;
 }
 function snowflake(p,x,y,z,r,flat=false,c=0xfbfdff){
   const fl=group(p,x,y,z);
   for(let i=0;i<6;i++){
     const a=i*pi/3,spoke=group(fl);spoke.rotation.z=a;
     cyl(spoke,c,0,r*.5,0,r*.022,r*.026,r,8);
     for(const s of sides)rod(spoke,c,[0,r*.562,0],[r*.207*s,r*.771,0],r*.021);
   }
   if(flat)fl.rotation.x=-pi/2;return bake(fl);
 }
 function furniture(id,slot='breakfast',country='home'){
   const trip=country!=='home';
   const annabelle=id==='annabelle',cold=id==='elara',pig=id==='posy',pup=id==='bree'||id==='pip';
   const root=group(),inside=group(root),wall=group(inside),floor=group(inside),sill=group(inside),decor=group(inside);
   const {sun,cloud,breeze,view}=sky(root,cold||annabelle,id,slot,country);
   const wood=annabelle?0xa46444:cold?0x8ac3ed:pig?0xf4cb8b:0xe7a767,trim=cold?0xd5f7ff:0xffe6ae,wallColor=annabelle?0xffd7a3:cold?0xbadcf7:pig?0xffeab4:pup?0xffdda4:0xcae2b5;
   const rugColor=annabelle?0xd75b86:cold?0x75c4f5:pig?0x9bce6d:pup?0x69c8c1:0xf3a774,band=annabelle?0x772850:cold?0x4d89ce:pig?0x62a377:pup?0x288c98:0xb67453;
   const floorA=cold?0xd7edff:0xffeacc,floorB=cold?0xbfdcf3:pig?0xf8cfab:0xf2cba0;
   box(floor,floorA,0,-.097,0,13,.174,12);
   for(let i=-6;i<=6;i++)for(let j=-3;j<5;j++){
     box(floor,(i+j)%2?floorA:floorB,(i+.5)*.968,-.027,(j+.5)*.965,.962,.054,.959);
   }
   const rug=group(floor,0,.003,.927);
   cyl(rug,band,0,.012,0,1.56,1.575,.022,72);cyl(rug,rugColor,0,.026,0,1.50,1.54,.013,72);
   ring(rug,0xfff9e6,0,.035,0,1.464,.022);ring(rug,0xfff5d7,0,.036,0,1.301,.009);
   for(let i=0;i<46;i++)ell(rug,0xfff5e0,1.382*Math.cos(i*tau/46),.035,1.382*Math.sin(i*tau/46),.022,.004,.022);
   if(annabelle){
     for(let j=0;j<12;j++){
       const loop=group(rug);loop.rotation.y=j*tau/12;
       for(const side of sides)ell(loop,0x9fdcca,side*.057,.04,.904,.054,.009,.184).rotation.y=side*.48;
       ell(loop,0xffd791,0,.042,1.123,.093,.008,.114);
     }
   }else if(cold)snowflake(rug,0,.048,0,1.198,true,0xf8ffff);
   else if(pup){
     for(let i=0;i<5;i++){
       const a=i/5*tau;const stamp=group(rug,.946*Math.sin(a),.038,.946*Math.cos(a));stamp.rotation.y=a;
       ell(stamp,0xe9f6d2,0,0,0,.175,.004,.136);
       for(let n=-1;n<=1;n++)ell(stamp,0xe9f6d2,n*.136,0,.153+.041*(1-n*n),.056,.004,.072);
     }
   }else for(let i=0;i<8;i++){
     const a=i*tau/8,piece=group(rug);piece.rotation.y=a;
     ell(piece,pig?0xbce474:0x95d8cc,0,.036,.691,.193,.006,.488);
   }
   box(wall,wallColor,0,.664,-3.28,12,1.32,.18);
   const panel=annabelle?0x578b94:cold?0x729ace:pig?0x94cbb0:0x7abcb9;
   for(let i=-14;i<=14;i++)box(wall,panel,i*.36,.615,-3.166,.35,1.231,.085,.024);
   box(wall,trim,0,1.279,-3.071,11,.134,.421,.059);
   box(wall,wood,0,.11,-3.07,11,.207,.204);
   for(const s of sides){
     box(wall,wallColor,s*3.264,2.78,-3.26,2.32,5.57,.24);
     box(wall,wallColor,s*4.149,2.62,-.54,.24,5.24,6.12);
     box(wall,trim,s*2.08,2.98,-3.04,.215,3.615,.321,.052);
   }
   box(wall,wallColor,0,5.20,-3.26,10,1.3,.24);
   if(cold){
     for(const s of sides){
       const frame=group(sill,(trip?1.894:1.352)*s,1.341,-3.01);
       cyl(frame,0x82c3e2,0,1.723,0,.097,.123,3.42,7);
       cyl(frame,0xa6ddf7,0,.33,0,.115,.193,.655,7);
       cyl(frame,0x478cc6,0,.157,0,.205,.135,.312,7);
       cyl(frame,0xceedfa,0,2.93,0,.239,.093,.97,7);
       for(let i=0;i<6;i++){
         const h=.28+(i*13%7)*.074;
         cyl(frame,0xd0edfb,-.71+i*.289,3.07-h*.5,0,.106,.002,h,6);
       }
       for(let i=0;i<6;i++)crystal(decor,s*(1.939+i*.17),1.352,-3.018,i%2?.717:.406,.141,0x7eb1e9).rotation.z=-s*i*.026;
     }
     box(wall,trim,0,4.499,-3.105,4.6,.246,.267);
   }else{
     for(const s of sides){
       if(!trip)box(wall,trim,s*.753,2.95,-3.06,.086,3.25,.169,.022);
       const curtain=group(wall,s*1.855,2.917,-2.89);
       for(let i=-2;i<=2;i++){
         const x=i*.16;
         rail(curtain,annabelle?(i%2?0xc23d73:0x9f2960):i%2?(pig?0xffe6a6:pup?0x8bcae9:0xf9d28a):(pig?0xf9b963:pup?0x5daccf:0xe6a16a),[[x,1.79,0],[x*.72+s*.17,.88,-.03],[x*.32+s*.09,-.38,0],[x*.89,-1.29,0]],.137,'silk',11);
       }
       ell(curtain,0xe98653,.092*s,-.39,.0,.32,.092,.179);
     }
     if(!trip)box(wall,trim,0,2.685,-3.05,4.3,.093,.157,.02);
     for(const s of sides){
       const vase=group(sill,s*1.383,1.347,-2.977);
       lathe(vase,s===1?0x6ac2d7:0xffbc56,0,0,0,[[0,0],[.104,0],[.15,.107],[.137,.176],[.065,.251],[.06,.286],[.077,.302]],'two');
       for(let i=-1;i<=1;i++){
         const y=.69-i*i*.136;rod(vase,0x608e36,[0,.227,0],[i*.141,y,0],.011);Actors.flower(vase,i*.141,y,0,.83,i?0xff8d78:0xffd332);
       }
     }
   }
   const pendant=joint(group(root,trip?-1.56:0,cold?3.57:3.68,-2.95));
   cyl(pendant,trim,0,.536,0,.011,.011,.87,7);
   if(annabelle){
     const light=group(pendant,0,-.231,0);
     cyl(light,0xffd173,0,0,0,.168,.134,.286,8,'glow');
     cyl(light,0x673d49,0,.19,0,.055,.214,.107,8);
     cyl(light,0x673d49,0,-.178,0,.176,.088,.077,8);
     for(const side of sides)rod(light,0x8f5439,[side*.166,.149,.042],[side*.13,-.157,.026],.014);
   }else if(cold)snowflake(pendant,0,-.226,0,.381);
   else{
     rod(pendant,0xb8955a,[0,.226,0],[0,0,0],.013);
     cyl(pendant,pig?0xffc057:0x55b9b4,0,-.14,0,.097,.322,.28,24);
     ell(pendant,0xfff2ad,0,-.29,0,.118,.113,.117,'glow');
   }
   const table=group(inside,0,1.03,-.61);
   const top=cold?0xb4f2fd:pig?0xffdb95:0xffd59c;
   box(table,wood,0,-.107,0,3.709,.162,1.94,.059);
   box(table,top,0,-.041,0,3.79,.121,2.023,.059);
   for(const x of [-1.62,-.55,.282,1.63])for(const z of [-.77,.78]){
     if(x===.282)continue;
     cyl(table,wood,x,-.533,z,.104,.081,.997);
     cyl(table,trim,x,-.915,z,.086,.085,.072);
     cyl(table,band,x,-.921,z,.089,.092,.049);
     shadow(floor,x,.003,z-.61,.50,.45,.21);
   }
   box(table,cold?0x9c8dee:pig?0xef886c:0x50b8b4,.682,.025,.031,1.53,.018,1.371,.008);
   for(const s of sides)box(table,0xffe9be,.684+s*.676,.036,.03,.012,.004,1.32);
   const shelf=group(inside,-2.89,0,-2.295);
   for(let i=0;i<3;i++){
     box(shelf,wood,0,.503+i*.531,0,1.32,.076,.516,.023);
     for(let j=0;j<4;j++){
       const h=.315+((j*3+i)%4)*.046;
       box(shelf,[0xffa081,0x74b8cf,0xf4cc67,0x9879b9][(i+j)%4],-.453+j*.137,.548+h*.5+i*.531,0,.124,h,.32,.019);
     }
   }
   for(const s of sides)box(shelf,wood,s*.597,1.03,0,.086,2.07,.52);
   const hutch=group(inside,2.858,0,-2.385);
   box(hutch,wood,0,.611,0,1.294,1.218,.602,.069);
   for(let j=0;j<3;j++){box(hutch,trim,0,.24+j*.371,.294,1.191,.344,.064,.032);ell(hutch,0xb37748,0,.241+j*.371,.361,.042)}
   const jar=group(hutch,0,1.235,0);
   ell(jar,0xffdf7a,0,.182,0,.251,.199,.209);
   cyl(jar,0xd49151,0,.378,0,.162,.17,.049);
   ell(jar,0xcc7669,0,.433,0,.054);
   for(const item of [decor,wall,sill,shelf,hutch,table,floor,pendant])bake(item);
   wall.traverse(o=>o.castShadow=false);floor.traverse(o=>o.castShadow=false);
   const motes=joint(group(root));
   const dust=Array.from({length:trip?0:cold?31:10},(_,j)=>{
     const r=.015*(.5+(j%3)*.46);
     return ell(motes,cold?0xfffeff:0xffed92,0,0,-3.5-(j%4)*.233,r,r,r,'flat');
   });
   function tick(t,reduced){
     cloud.position.x=.342*Math.sin(t*.129);breeze?.(t,reduced);
     pendant.rotation.z=(reduced?.008:.058)*Math.sin(t*.95);pendant.rotation.y=(cold?.31:.08)*Math.sin(t*.76);
     sun.position.y=(slot==='dinner'?3.8:slot==='lunch'?3.61:5.363)+.087*Math.sin(t*.19);
     for(let i=0;i<dust.length;i++){
       const ob=dust[i];ob.position.x=2.18*Math.sin(i*221.3)+Math.sin(t*.732+i)*.163;
       ob.position.y=cold?1.27+((i*.66+3.71-(t*(.13+i%4*.043)%3.71))%3.71):1.64+.141*i+.141*Math.sin(t*.671+i);
       ob.scale.setScalar(.009+Math.sin(1.19*t+i)*.004);
     }
   }
   return {root,cold,table,band,top,tick,slot,country,windowView(on){view?.(on);inside.visible=pendant.visible=motes.visible=!on}};
 }
 // A single circular pavilion. Each slot has a fixed world transform. The
 // camera turns and dollies inside it, and only nearby actors need rendering.
 function rotunda(cast,index){
   const root=group(),set=group(root),count=cast.length;
   const spacing=tau/Math.min(count,6),radius=1.47;
   const stageAt=(parent,i,r)=>{
     const a=i*spacing,p=group(parent,Math.sin(a)*r,0,-Math.cos(a)*r);
     p.rotation.y=-a;return p;
   };
   const skyTex=canvas(16,384,(c,w,h)=>{
     const g=c.createLinearGradient(0,0,0,h);
     g.addColorStop(0,'#75bfe5');g.addColorStop(.54,'#c2ecf4');g.addColorStop(.82,'#fff1d5');g.addColorStop(1,'#fff8de');
     c.fillStyle=g;c.fillRect(0,0,w,h);
   });
   mesh(root,new T.CylinderGeometry(13,13,20,48,1,true),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide}),0,1,0);
   cyl(set,0xffe1b1,0,-.105,0,4.2,4.2,.21,60);
   ring(set,0xf2b775,0,.012,0,2.462,.036);
   ring(set,0xffffd8,0,.015,0,2.317,.018);
   for(let i=0;i<Math.min(count,6);i++){
     const pod=stageAt(set,i,radius);
     cyl(pod,0x438786,0,.029,0,.685,.695,.064,56);
     cyl(pod,0x98dbd0,0,.071,0,.652,.68,.035,56);
     ring(pod,0xfffae2,0,.09,0,.593,.012);
     shadow(root,Math.sin(i*spacing)*radius,.095,-Math.cos(i*spacing)*radius,1.25,.851,.45);
     const bay=stageAt(set,i,3.96);
     for(const s of sides){
       const x=s*1.973;
       cyl(bay,0xf8d191,x,1.42,0,.11,.123,2.87,14);
       for(const y of [.24,.345,2.264])cyl(bay,0xffedd4,x,y,0,.153,.154,.084,16);
       const b=group(bay,s*1.28,.24,-.15);
       for(let j=0;j<3;j++)ell(b,[0x73be95,0x96cf95,0x5dac93][j],s*(j*.35-.11),.121,-.13,.51,.416+.22*Math.cos(i+j),.377);
       for(let j=0;j<3;j++)Actors.flower(b,(j-1)*.322,.221+.15*Math.sin(2*j+i),.275,.741,j%2?0xffad6f:0xfff5c2);
     }
     rail(bay,0xffdfaa,[[-1.98,2.25,0],[-1.821,2.789,0],[-1.263,3.19,0],[0,3.385,0],[1.263,3.19,0],[1.821,2.789,0],[1.98,2.25,0]],.12,'silk',28);
     box(bay,0xffedc7,0,.104,.077,4.36,.205,.28,.041);
     const hill=stageAt(set,i,9.1);
     for(let k=0;k<6;k++){
       const tree=group(hill,k*1.76-4.38,-.71,-.51*Math.cos(k+i));
       ell(tree,[0x89cabb,0x90ceb1,0xb6db98][k%3],0,0,0,1.84,1.925+.334*Math.sin(i+k*2),1);
     }
     for(let j=-1;j<=1;j++)ell(hill,0xfffdf3,j*.59-.84,2.52+(j===0?.16:0)+.18*Math.cos(i),-.41,.69,.286+(j===0?.136:0),.24);
   }
   bake(set);
   const stages=new Map(),aim=v();
   let turn=index,to=index,from=index,drag=0,at=0,elapsed=1,span=.49,offset=0;
   const wrap=i=>(i%count+count)%count;
   function actor(i){
     const id=wrap(i);
     let a=stages.get(id);
     if(!a){
       a=Actors.host(cast[id]);a.slot=stageAt(root,i,radius);
       a.slot.add(hot(a.root,'host'));a.root.position.y=.095;
       a.root.scale.setScalar(['elara','annabelle'].includes(a.id)?1:1.032);
       stages.set(id,a);
     }
     return a;
   }
   function focus(next){
     let d=next-wrap(to);
     if(d>count/2)d-=count;if(d<-count/2)d+=count;
     from=turn;to+=d;elapsed=0;at=0;drag=0;
     span=Math.min(.65,.25+Math.abs(to-from)*.254);
   }
   function update(t,dt,camera,voice,reduced){
     elapsed+=Math.min(dt,.25);at+=dt;
     const s=Math.min(1,elapsed/span);
     turn=reduced?to:from+(to-from)*s*s*(3-2*s)+drag;
     offset=turn*spacing;
     const cx=Math.sin(offset),cz=-Math.cos(offset);
     const mid=Math.abs(Math.sin(pi*turn));
     const fov=62.5+mid*4+Math.max(0,.47-camera.aspect)*56;
     if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
     const back=1.138+mid*.156;
     camera.position.set(-cx*back,1.257+.04*mid,-cz*back);
     camera.lookAt(aim.set(cx*radius,.962,cz*radius));camera.updateMatrixWorld(true);
     for(const a of stages.values())a.slot.visible=false;
     const k=Math.round(turn);
     for(let i=k-1;i<=k+1;i++){
       const delta=(i-turn)*spacing;
       const a=actor(i);
       if(Math.abs(delta)>(camera.aspect>1?1.58:1.16))continue;
       a.slot.visible=true;
       const phi=i*spacing;
       a.slot.position.set(Math.sin(phi)*radius,0,-Math.cos(phi)*radius);
       a.slot.rotation.y=-phi;
       const front=Math.max(0,1-Math.abs(delta)*1.52);
       const wave=reduced?0:Math.max(0,Math.sin(Math.min(1,Math.max(0,(at-.23)/1.14))*pi))*front;
       Actors.pose(a,t,{turn:delta*.41,look:.35*delta+.166*Math.sin(t*1.414+i),wave,eyesY:.066,
         speaking:i===to&&voice==='host'&&front>.57,jump:.065*wave,joy:.19*wave});
     }
     for(const [id,a] of stages)if(count>6&&Math.min(wrap(id-k),wrap(k-id))>1){release(a.slot);stages.delete(id)}
   }
   return {root,focus,update,drag(f){if(f===0&&drag!==0){from=turn;elapsed=0;span=.19}drag=Math.max(-.84,Math.min(.84,f))},
     targets:()=>[...stages.values()].filter(a=>a.slot.visible).map(a=>a.root),
     inspect:()=>({angle:offset,selected:wrap(to),active:[...stages.values()].filter(a=>a.slot.visible).map(a=>a.id)})};
 }
 return {softLight,furniture,snowflake,rotunda};
})();


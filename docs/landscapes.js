'use strict';
// Window-scale dioramas. All scenery is local and has depth, even in the full-window view.
window.Landscapes=(()=>{
 const {T,pi,tau,group,mesh,ell,box,cyl,rail,rod,shape,canvas,bake,joint}=Clay;
 const sides=[-1,1];
 function peak(g,x,y,z,w,h,c,cap,fuji=false){
   // Rings with a jagged, shared snowline and a wide volcanic summit.
   const rings=[],N=fuji?32:11,stages=fuji?[[1.23,0],[.71,.27],[.35,.69],[.14,1]]:[[1.08,0],[.69,.38],[.31,.71],[.024,1]];
   for(const [j,[r,f]] of stages.entries()){
     const pts=[];
     for(let i=0;i<N;i++){
       const a=i*tau/N,d=j===2?Math.sin(i*8.22+x)*.046+(i%4===0?.063:0):0;
       const size=(r+d)*(fuji?1+.042*Math.cos(a*10):1+.17*Math.sin(i*4.3));
       pts.push([w*size*Math.cos(a)+(!fuji?.12*h*f:0),h*(f-d),w*.53*size*Math.sin(a)]);
     }
     rings.push(pts);
   }
   for(let j=0;j<3;j++){
     const pos=[];
     for(let i=0;i<N;i++){
       const n=(i+1)%N,a=rings[j],b=rings[j+1];
       pos.push(...a[i],...b[i],...a[n],...a[n],...b[i],...b[n]);
     }
     const geo=new T.BufferGeometry();
     geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals();
     mesh(g,geo,j===2?cap:c,x,y,z);
   }
   cyl(g,cap,x,y+h,z,w*stages[3][0],w*stages[3][0],.012,N).scale.z*=.53;
 }
 function fir(g,x,z,h,i){
   const tree=group(g,x,0,z);
   cyl(tree,0x76574b,0,h*.14,0,.032,.037,h*.28,7);
   for(let j=0;j<3;j++)cyl(tree,[0x347c74,0x317064,0x589780][i%3],0,h*(.36+.212*j),0,.008,h*(.244-.05*j),h*.50,9);
 }
 function maple(g,x,y,z,s,a){
   const k=group(g,x,y,z);k.rotation.z=a;k.scale.setScalar(s);
   shape(k,0xe05531,[[0,-.67],[.07,-.26],[.45,-.33],[.39,-.18],[.79,.13],[.61,.19],[.66,.43],[.42,.36],[.36,.52],[.18,.24],[.26,.76],[.12,.68],[0,.97],[-.12,.68],[-.26,.76],[-.18,.24],[-.36,.52],[-.42,.36],[-.66,.43],[-.61,.19],[-.79,.13],[-.39,-.18],[-.45,-.33],[-.07,-.26]],0,0,0,.022,.014);
   rod(k,0xffb23d,[0,-.34,.041],[0,.48,.041],.022,.008);
 }
 function canada(g){
   for(const [i,X] of [-5,-3.3,-1.72,-.37,1.47,3.21,5].entries()){
     peak(g,X,-.02,-10.7-(i%2)*.91,1.94,[2.94,3.08,2.46,2.83,2.21,2.65,2.84][i],i%2?0x7898b6:0x8db6cb,0xfffcf2);
   }
   for(const s of sides){
     ell(g,0x528873,s*3.16,-.12,-8.74,2.53,1.17,1.12);
     for(let j=0;j<14;j++)fir(g,(1.09+j*.199)*s,-8.137+.164*Math.sin(5*j),.424+.193*Math.cos(j*8)+j*.102,j);
   }
   const k=group(g,.97,0,-6.81);k.rotation.y=-.35;
   ell(k,0x7cb661,1,-.19,0,1.94,.4,.83);
   box(k,0xc77340,0,.472,0,.84,.585,.718);
   shape(k,0xe38c43,[[-.42,0],[.42,0],[0,.452]],0,.76,.358);
   for(let j=0;j<5;j++)box(k,0xad5737,0,.246+.104*j,.366,.84,.018,.027);
   for(const s of sides){
     box(k,0x853c31,s*.235,.997,0,.754,.088,.927,.026).rotation.z=-s*.774;
     box(k,0xdf5437,s*.235,1.045,0,.764,.05,.941,.02).rotation.z=-s*.774;
     box(k,0xffe7b2,s*.239,.512,.391,.2,.244,.042);
     box(k,0xffb84b,s*.239,.512,.418,.155,.204,.018,0,'glow');
     box(k,0x93543b,s*.239,.512,.431,.021,.208,.018);
   }
   box(k,0x734234,0,.393,.395,.178,.36,.067);
   box(k,0x904d43,.286,1.044,-.117,.132,.489,.128);
   for(let i=0;i<7;i++)fir(g,1.53+i*.23,-6.41+.12*(i%3),1.344+i*.117,i);
   const tree=group(g,-1.842,0,-5.824);
   rod(tree,0x89432b,[0,0,0],[.109,1.373,0],.127,.082);
   for(let i=0;i<9;i++){
     const x=.597*Math.cos(i*2.38),y=1.03+(i%3)*.419,z=.264*Math.sin(i*2.38);
     rod(tree,0x89432b,[.05,.499,0],[x,y,z],.067,.047);
     ell(tree,[0xf07a2f,0xcf4929,0xfaac32][i%3],x,y,z,.457,.48,.416);
   }
   for(let j=0;j<5;j++)maple(tree,.49*Math.cos(j*4),1.3+.52*Math.sin(j*4),.633,.169,Math.sin(j*4));
 }
 function sanFrancisco(g){
   for(let i=0;i<10;i++){
     const x=1.75+i*.23;
     const h=.429+.625*Math.abs(Math.cos(7*i));
     box(g,i%2?0x92b4cd:0xb8c4de,x,h/2,-9.55,.236,h,.37);
     if(i===2)cyl(g,0xf3eedc,x,.77,-9.18,.014,.174,1.54,7);
   }
   const bridge=group(g,-.06,.04,-7.97);bridge.rotation.y=-.243;
   const red=0xd83e28,span=1.255;
   for(const side of sides){
     const tower=group(bridge,span*side,0,0);
     box(tower,0x826362,0,.082,0,.302,.17,.632,.029);
     for(const v of sides){
       box(tower,red,0,1.36,v*.222,.143,2.51,.131,.014);
       for(let i=0;i<4;i++)box(tower,0xff6841,0,1.02+.462*i,v*.222,.157,.067,.146);
       box(tower,0xffc763,0,2.626,v*.222,.092,.022,.091,0,'glow');
     }
     for(const y of [.582,.981,1.461,1.939,2.405])box(tower,red,0,y,0,.144,.103,.4);
   }
   box(bridge,0xb53729,0,.831,0,8.5,.132,.549);
   box(bridge,0xf96c42,0,.912,0,8.5,.048,.563);
   for(const side of sides){
     const cord=x=>1.279+1.265*Math.pow(Math.abs(x)<=span?x/span:(2*span-Math.abs(x))/span,2);
     const z=side*.214;
     for(const n of [-1,0,1]){
       const pts=[];
       for(let i=-9;i<=9;i++){
         const x=span*(2*n+i/9),y=cord(x);
         pts.push([x,y,z]);
         if(Math.abs(i)!==9)rod(bridge,red,[x,.913,z],[x,y,z],.011);
       }
       rail(bridge,0xec5735,pts,.025,'silk',25);
     }
   }
   for(const s of sides){
     ell(g,0x87aa63,s*3.92,-.167,-7.13,2.129,1.391,1.086);
     for(let j=0;j<7;j++){
       const k=group(g,s*(1.79+j*.275),.28+j*.081,-6.828);
       box(k,[0xf7b955,0xfb9279,0x9bd6ce,0xf4ede4][j%4],0,.16,0,.26,.32,.32);
       box(k,0x595b84,0,.33,0,.288,.058,.369);
       for(const a of sides)box(k,0xffebba,a*.067,.211,.164,.056,.094,.012);
     }
   }
 }
 function japan(g){
   peak(g,-.47,0,-10.88,3.17,2.754,0x547abe,0xfffaff,true);
   for(const s of sides)ell(g,0x519787,s*3.07,-.42,-8.81,2.711,1.28,1.18);
   const gate=group(g,.833,.02,-6.747);gate.rotation.y=-.325;
   for(const s of sides){
     const pole=group(gate,s*.442,0,0);pole.rotation.z=s*.064;
     cyl(pole,0xd53821,0,.7,0,.068,.082,1.43,14);
     cyl(pole,0x3d3a49,0,.171,0,.081,.089,.345,14);
     cyl(pole,0xffbc50,0,.361,0,.086,.084,.036,14);
   }
   box(gate,0xe44b21,0,1.01,0,1.264,.079,.106);
   box(gate,0xc92420,0,1.207,0,.076,.388,.089);
   box(gate,0xf54523,0,1.39,0,1.389,.146,.178);
   box(gate,0x353444,0,1.457,0,1.521,.082,.193);
   for(const s of sides)box(gate,0x353444,.827*s,1.497,0,.202,.079,.192).rotation.z=s*.413;
   for(const s of sides){
     const tree=group(g,2.25*s,0,-5.719);
     ell(tree,0x70a177,0,-.17,0,1.11,.39,.82);
     rail(tree,0x774655,[[0,.045,0],[-s*.324,.767,0],[-s*.245,1.366,0],[-s*.523,1.87,0]],.12);
     for(let j=0;j<5;j++){
       const x=-s*(.252+j*.204),y=(s<0?1.2:1.94)+.54*Math.sin(.83*j)+j*.144;
       rod(tree,0x794057,[-s*.302,.91,0],[x,y,0],.058,.044);
       for(let k=0;k<3;k++)ell(tree,[0xda6882,0xf899b0,0xffc6ce][k],x+.14*Math.sin(j+k),y+.135*k,.154*k,.395,.289,.351);
       for(let k=0;k<2;k++)Actors.flower(tree,x+.31*Math.sin(j+k*7),y+.169*k,.625,.541,k?0xffd2dc:0xffedec);
     }
   }
 }
 function create(g,id,slot){
   const dusk=slot==='dinner',us=id==='US',jp=id==='JP';
   const lake=group(g,0,1.605,0);
   const water=canvas(16,256,(c,w,h)=>{
     const grad=c.createLinearGradient(0,0,0,h);
     const cols=dusk?['#5659a1','#8f719b','#343974']:us?['#98deef','#40b9de','#2a90b6']:jp?['#ffdbce','#72bdd4','#379fbe']:['#87ebdf','#38bcbf','#207f94'];
     cols.forEach((color,i)=>grad.addColorStop(i*.5,color));c.fillStyle=grad;c.fillRect(0,0,w,h);
   });
   const surface=mesh(lake,new T.PlaneGeometry(33,10),new T.MeshBasicMaterial({map:water}),0,0,-8.45);
   surface.rotation.x=-pi/2;
   // The close-up needs a longer foreground. Clip it behind the sill in the dining room.
   g.userData.windowView=on=>{surface.scale.y=on?1.8:1;surface.position.z=on?-4.45:-8.45};
   // The waterline sits higher than the sill. Continue the water colour down to the frame.
   const edge=new T.MeshBasicMaterial({color:dusk?0x343974:us?0x2a90b6:jp?0x379fbe:0x207f94});
   mesh(lake,new T.PlaneGeometry(25,2.4),edge,0,-1.2,-3.45);
   for(const side of sides)for(let j=0;j<4;j++){
     const x=side*(1.124+j*.252);
     ell(lake,us?0x668788:0x5d9580,x,-.014,-4.47+.12*j,.313,.137+.035*j,.307);
     for(let k=0;k<3;k++)ell(lake,k%2?0x7fb761:0x56895f,x+k*.067,.089,-4.306,.046,.218+.042*k,.067).rotation.z=side*(k-1)*.61;
   }
   for(let j=0;j<11;j++)ell(lake,[0x76a2bc,0x8ca9c1,0x97b7c3][j%3],(j-5)*1.84,-.49,-11.88,2.27,1.4+.536*Math.cos(2.71*j),1.69);
   (us?sanFrancisco:jp?japan:canada)(lake);
   const glints=joint(group(lake));
   for(let i=0;i<56;i++)ell(glints,i%4?0xc9f3ee:0xffde9e,3.67*Math.sin(i*1.973),.013,-4.05-i%17*.378,.046+.127*(i%5)/4,.009,.033,undefined,'low');
   const vessel=joint(group(lake,0,.013,-5.38));
   if(!jp){
     const hull=us?0xfaf2d9:0xcb2e25;
     ell(vessel,0x267595,0,.002,0,.424,.009,.128);
     shape(vessel,hull,[[-.37,.14],[-.271,0],[.25,0],[.386,.14],[.164,.106],[-.2,.106]],0,0,0,.128,.012);
     rail(vessel,us?0x305c80:0xff7340,[[-.376,.14,.129],[-.17,.111,.129],[.182,.111,.129],[.383,.144,.129]],.014);
     if(us){
       rod(vessel,0x6b4949,[0,0,.057],[0,.741,.057],.012);
       shape(vessel,0xfffbeb,[[.026,.161],[.026,.693],[.346,.161]],0,0,.074);
       shape(vessel,0xffb32f,[[-.036,.162],[-.261,.162],[-.036,.56]],0,0,.074);
     }else{
       rod(vessel,0x8a4d29,[-.153,.207,.075],[.163,.011,.237],.017);
       ell(vessel,0xb87339,.141,.026,.238,.09,.031,.035).rotation.z=-.484;
     }
   }else{
     for(let i=0;i<7;i++)ell(vessel,0xffb0bf,Math.sin(i*2.3)*1.27,.021,.67*Math.cos(2*i),.039,.012,.027);
   }
   const drift=[];
   if(!us)for(let i=0;i<(jp?12:5);i++){
     const bit=joint(group(lake));
     if(jp)ell(bit,i%2?0xffa1b4:0xffccd3,0,0,0,.051,.029,.014);else maple(bit,0,0,0,.072,0);
     drift.push(bit);bake(bit);
   }
   const gulls=joint(group(lake));
   for(let i=0;i<3;i++){
     const x=i*.342,y=i===1?.151:0;
     for(const s of sides)rail(gulls,0xfff6df,[[x,y,0],[x+s*.07,y+.069,0],[x+s*.141,y+.08,0]],.015,'silk',6);
   }
   bake(glints);bake(vessel);bake(gulls);
   return (t,reduced)=>{
     const u=reduced?0:t;
     glints.position.x=.125*Math.sin(u*.66);
     vessel.position.x=(us?.016:-.311)+.732*Math.sin(u*.184);
     vessel.position.z=(us?-6.215:-5.657)+.158*Math.sin(u*.387);
     vessel.rotation.z=.049*Math.sin(u*1.49);vessel.rotation.y=.346*Math.cos(u*.193);
     gulls.position.set(-1.15+1.71*Math.sin(u*.126),3.057+.125*Math.sin(u*.62),-8.92);
     drift.forEach((k,i)=>{
       k.visible=!reduced;k.rotation.z=u*1.172+i*2.458;k.rotation.x=.61*Math.sin(u+i);
       k.position.set((jp?(i%2?1:-1): -1)*(1.2+.55*Math.sin(u*.89+i*7.13)),3.38-((i*.724+u*.212)%3.38),-4.53-i%3*.361);
     });
   };
 }
 return {create};
})();

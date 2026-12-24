'use strict';
window.Actors=(()=>{
 const {T,pi,tau,v,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,star,canvas,paint,shadow,release,bake,joint,smooth,arc}=Clay;
 const sides=[-1,1],eyeInk=0x28182e;
 const bone=(p,x=0,y=0,z=0)=>joint(group(p,x,y,z));
 const zAt=(x,y,w,h,d)=>d*Math.sqrt(Math.max(.01,1-(x/w)**2-(y/h)**2));
 const isHuman=id=>id==='elara'||id==='annabelle';
 const hues={annabelle:[0xffc298,0x333474,0xffe5ad],elara:[0xffceb7,0x2ebcd4,0xccb1fe],posy:[0xff91b5,0x147e83,0xffc52f],bree:[0x7cd9c4,0x166663,0xfff0cf],pip:[0xd98556,0x793646,0xffe4b6],lili:[0xd78552,0x208b80,0xffd697]};
 // All faces look along +Z. A single depth function per skull fits the eyes,
 // nose, brows, cheek colour and mouth to the same surface in head coordinates.
 const lerp=(a,b,t)=>a+(b-a)*t;
 const bell=(x,y)=>Math.exp(-x*x-y*y);
 const paintMix=(color,tint,amount)=>color.lerp(new T.Color(tint),Math.max(0,Math.min(1,amount)));
 function grid(n,m,fn,wrap=false){
   const geo=new T.BufferGeometry(),pos=[],uv=[],color=[],indices=[];
   const cols=wrap?n:n+1;
   for(let j=0;j<=m;j++)for(let i=0;i<cols;i++){
     const u=i/n,q=j/m,p=fn(u,q);
     pos.push(p[0],p[1],p[2]);uv.push(u,q);
     if(p[3])color.push(p[3].r,p[3].g,p[3].b);
     if(j&&i<n){
       const a=(j-1)*cols+i,b=(j-1)*cols+(i+1)%cols;
       indices.push(a,b,a+cols,b,b+cols,a+cols);
     }
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   if(color.length)geo.setAttribute('color',new T.Float32BufferAttribute(color,3));
   geo.setIndex(indices);geo.computeVertexNormals();return geo;
 }
 function sculpture(p,geo){
   return mesh(p,geo,paint(0xffffff,'merged'),0,0,0);
 }
 function skull(a){
   const {id,head}=a,human=isHuman(id),pig=id==='posy',bear=id==='lili',dog=!human&&!pig&&!bear;
   const [base]=hues[id];
   const [w,h,d]=human?[id==='annabelle'?.409:.407,.426,.39]:pig?[.442,.415,.389]:dog?[.414,.383,.337]:[.447,.394,.385];
   const exponent=dog?2.32:2;
   const width=y=>w*(human?1-.265*smooth((-y-.073)/.336):pig?1-.081*smooth((y+.07)/.39):1);
   const shift=y=>human?.063*smooth((-y-.148)/.281):0;
   function sculpt(x,y){
     if(human){
       const dx=Math.abs(x);
       // Recessed sockets, bridge, nose tip, cheek pads and a soft chin.
       return -.013*bell((dx-.155)/.122,(y+.024)/.081)
              +.018*bell(x/.052,(y+.052)/.101)+.027*bell(x/.045,(y+.106)/.031)
              +.018*bell((dx-.208)/.104,(y+.133)/.067)
              +.014*bell(x/.13,(y+.213)/.092);
     }
     if(pig)return .026*bell(x/.211,(y+.059)/.164)+.012*bell((Math.abs(x)-.233)/.114,(y+.088)/.099);
     return dog?.014*bell((Math.abs(x)-.155)/.176,(y-.081)/.195):0;
   }
   const depth=(x,y)=>d*Math.pow(Math.max(0,1-(Math.abs(y)/h)**exponent-(Math.abs(x)/width(y))**exponent),1/exponent)+shift(y)+sculpt(x,y);
   a.face=depth;
   const geo=grid(human?96:68,human?64:44,(u,q)=>{
     const y=h*Math.sin((q-.5)*pi*.9999),ang=tau*u;
     const r=Math.pow(Math.max(0,1-(Math.abs(y)/h)**exponent),1/exponent);
     const s=Math.sin(ang),c=Math.cos(ang),k=r/(Math.abs(s)**exponent+Math.abs(c)**exponent)**(1/exponent);
     const x=width(y)*k*s,dx=Math.abs(x);
     const z=d*k*c+shift(y)+(c>0?sculpt(x,y)*smooth(c*4):0);
     let tint=new T.Color(base);
     if(human){
       paintMix(tint,0xf6787d,.65*bell((dx-.231)/.097,(y+.13)/.057)*smooth(c*3));
       paintMix(tint,0xf0987b,.50*bell(x/.042,(y+.109)/.031)*smooth(c*3));
       paintMix(tint,0xcd735b,.43*bell((dx-.158)/.119,(y-.04)/.051)*smooth(c*3));
     }else if(dog){
    
       paintMix(tint,id==='bree'?0x34ae90:0xb5491b,.43*bell(x/.115,(y-.246)/.195)*smooth(c*3));
     }else{
       paintMix(tint,pig?0xff789d:0xffaf67,.54*bell((dx-.271)/.137,(y+.098)/.107)*smooth(c*3));
     }
     return [x,y,z,tint];
   },true);
   sculpture(head,geo);
   return depth;
 }
 // Curved, flush colour patches and tapered forms. The first ring starts at
 // the outer edge so that the patch normals point towards the viewer.
 function patch(p,z,x,y,w,h,lift,color){
   const g=grid(40,10,(u,v)=>{
     const r=1-v,angle=u*tau,dx=r*Math.cos(angle),dy=r*Math.sin(angle);
     const X=x+w*dx,Y=y+h*dy;
     const depth=z(X,Y)+.0028+lift*(1-r*r);
     return [X,Y,depth];
   },true);
   return mesh(p,g,color,0,0,0);
 }
 // Procedural iris colour in UV space. Each eye has its own texture transform
 // so it can track a target without sliding the eyeball out of its socket.
 const irisPixels=new Map();
 function irisMap(id){
   const human=isHuman(id),bear=id==='lili';
   const key=id==='annabelle'?'fjord':human?'ice':bear?'cocoa':'animal',size=human?256:128;
   if(!irisPixels.has(key)){
     const buf=new Uint8Array(size*size*4);
     for(let j=0;j<size;j++)for(let i=0;i<size;i++){
       const x=(i+.5)/size*2-1,y=(j+.5)/size*2-1;
       const r=Math.hypot(x,y),angle=Math.atan2(y,x);
       const dark=human?[18,26,51]:bear?[50,21,32]:[34,22,43];
       let rgb=[255,253,247];
       if(r<.51){
         const k=.5-y,glow=human?.78+.075*Math.sin(angle*28)+.049*Math.cos(angle*51):.22;
         const light=id==='annabelle'?[58,207,189]:human?[42,191,235]:bear?[149,64,41]:[101,58,72];
         const mix=human?smooth((r-.277)/.048)*(1-smooth((r-.416)/.083))*(.32+k*.99)*glow:
           smooth((r-.204)/.232)*(1-smooth((r-.395)/.105))*k*.69;
         rgb=dark.map((e,k)=>lerp(e,light[k],mix));
         if(Math.hypot(x+.15,y-.207)<(human?.112:.122))rgb=[255,255,255];
         if(Math.hypot(x-.153,y+.129)<(human?.048:.036))rgb=[236,250,255];
       }
       buf.set([...rgb.map(Math.round),255],(j*size+i)*4);
     }
     irisPixels.set(key,buf);
   }
   const map=new T.DataTexture(irisPixels.get(key),size,size,T.RGBAFormat);
   map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;
   map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
   return map;
 }
 function insetEye(a,side,x,y,w,h){
   const {id,face,head}=a;
   const human=isHuman(id),pig=id==='posy',bear=id==='lili',dog=!human&&!pig&&!bear;
   const cx=x*side,cz=face(cx,y),axis=bone(head,cx,y,cz),lift=dog?.008:.0038;
   const width=human?(id==='annabelle'?.683:.637):pig?.556:bear?1.26:.45,height=human?1.012:pig?.56:bear?1.26:.493;
   const rx=w*width/.255,ry=h*height/.255;
   const iris=irisMap(id);
   const surface=new T.MeshStandardMaterial({map:iris,roughness:.52,side:T.DoubleSide,vertexColors:true});
   const ink=human?0x452335:pig?0x98374f:bear?0x4c202c:0x246353;
   const socket=human?.014:dog?.026:pig?.016:.021;
   // The upper and lower lid share their boundary with the eye surface.
   // Blinking changes the opening, never the aspect ratio of the iris.
   function model(u,q,blink,joy){
     const angle=(u-.5)*pi,X=Math.sin(angle),arc=Math.max(0,Math.cos(angle));
     const span=human?arc**1.39:arc;
     const slant=human?(id==='annabelle'?.088:.221)*X*side:0;
     const contour=span*(human?-.011+.045*X*side:0);
     const top=human?1.01:.997,bottom=human?-.874:-.997;
     const seam=joy?.52*arc**2:-.145*arc**2;
     const Y=lerp(slant+contour+span*lerp(bottom,top,q),seam,blink);
     const dx=w*X,dy=h*Y;
     const dome=socket*(1-blink)*arc*arc*4*q*(1-q);
     return [dx,dy,face(cx+dx,y+dy)-cz+lift+dome];
   }
   const n=32,m=12;
   const geo=grid(n,m,(u,q)=>{
     const tint=new T.Color(0xffffff).lerp(new T.Color(human?0xb8a1ac:0xc5b1af),.46*q**5);
     return [...model(u,q,0,false),tint];
   });
   const lid=mesh(axis,geo,surface,0,0,0);lid.castShadow=false;
   const line=grid(n,3,()=>[0,0,0]);
   // Swept lash tips share the outer edge of the upper eyelid.
   let lashes;
   if(human){
     lashes=grid(14,2,()=>[0,0,0]);
     const lengths=lashes.index.array;
     lashes.setIndex([...lengths.slice(0,6*6),...lengths.slice(8*6,14*6),
                      ...lengths.slice(14*6,20*6),...lengths.slice(22*6)]);
     const tips=mesh(axis,lashes,new T.MeshStandardMaterial({color:ink,side:T.DoubleSide}),0,0,0);
     tips.castShadow=false;
   }
   const rim=mesh(axis,line,new T.MeshStandardMaterial({color:ink,side:T.DoubleSide}),0,0,0);
   rim.castShadow=false;
   let lastBlink=-1,lastJoy=false;
   const e={axis,lid,w,h,side,iris,rx,ry,open:1,joy:false,gazeX:0,gazeY:0};
   e.adjust=(blink,joy,lookX,lookY)=>{
     e.gazeX=lookX;e.gazeY=lookY;
     iris.offset.set(-lookX/rx,-lookY/ry);
     if(blink===lastBlink&&joy===lastJoy)return;
     lastBlink=blink;lastJoy=joy;e.joy=joy;e.open=1-blink;
     lid.visible=blink<.956;
     const {position:pos,uv}=geo.attributes,rimPos=line.attributes.position;
     for(let i=0;i<=n;i++){
       const u=i/n,X=Math.sin((u-.5)*pi),arch=Math.sin(pi*u);
       for(let j=0;j<=m;j++){
         const q=j/m,k=j*(n+1)+i,p=model(u,q,blink,joy);
         pos.setXYZ(k,...p);uv.setXY(k,.5+p[0]/rx,.5+p[1]/ry);
       }
       const thick=human?.019:dog?.014:pig?.009:.004;
       for(let r=0;r<4;r++){
         const upper=r>=2,p=model(u,upper?1:0,blink,joy);
         const top=human?(.94+.48*side*X):1;
         const dy=(upper?top:human?.39:.86)*thick*(.31+.69*Math.sqrt(arch));
         const sy=(r===0||r===2?-.5:.5)*dy;
         rimPos.setXYZ(r*(n+1)+i,p[0],p[1]+sy,face(cx+p[0],y+p[1]+sy)-cz+lift+.0018);
       }
     }
     if(lashes){
       const lash=lashes.attributes.position;
       for(let i=0;i<=14;i++){
         const k=i>7?1:0,r=Math.min(1,(i-k*8)/6);
         const base=model(.5+side*(k?.223:.318),1,blink,joy);
         for(let j=0;j<=2;j++){
           const dx=base[0]+side*((k?.026:.043)*r+.006*(j-1)*(1-r));
           const dy=base[1]+(k?.033:.022)*r*(.58+.42*r)*(1-.77*blink)-.01*(j-1)*(1-r);
           lash.setXYZ(j*15+i,dx,dy,face(cx+dx,y+dy)-cz+.006+.012*r);
         }
       }
       lash.needsUpdate=true;lashes.computeVertexNormals();
     }
     pos.needsUpdate=uv.needsUpdate=rimPos.needsUpdate=true;
     geo.computeVertexNormals();line.computeVertexNormals();
   };
   // Keep the two strips separate across the opening.
   const index=line.index.array;
   line.setIndex([...index.slice(0,n*6),...index.slice(n*12)]);
   e.adjust(0,false,0,0);
   a.eyes.push(e);return e;
 }
 // The meal animation uses m as the food contact point. Open and closed
 // lip contours are conformed to the jaw, including during chewing.
 function lips(a,z,y,w){
   const {id,head}=a,human=isHuman(id),pig=id==='posy';
   const shade=pig?0xa32c53:human?0xb12949:0x482439;
   const cz=z(0,y)+.005,m=bone(head,0,y,cz),jaw=bone(m),grin=bone(m);
   const half=pig?.010:human?.0098:.0076;
   const n=26;
   function band(parent,top,bottom,color,lift,extent=1){
     const geo=grid(n,2,(u,q)=>{
       const x=Math.sin((u-.5)*pi);
       return [w*x*extent,w*lerp(bottom(x),top(x),q),0];
     });
     const ob=mesh(parent,geo,color,0,0,0);
     ob.castShadow=false;
     const p=geo.attributes.position;
     return (sx,sy,scale)=>{
       for(let i=0;i<p.count;i++){
         const depth=z(p.getX(i)*sx*scale,y+p.getY(i)*scale*sy);
         p.setZ(i,(depth+.003+lift-cz)/scale);
       }
       p.needsUpdate=true;geo.computeVertexNormals();
     };
   }
   const edge=x=>Math.sqrt(Math.max(0,1-x*x));
   const top=x=>.15*x*x+.052*edge(x),base=x=>.15*x*x-.66*(1-x*x);
   const parts=[band(jaw,top,base,human?0x81263c:0x59213a,.0004)];
   parts.push(band(jaw,x=>base(.70*x)+.279*edge(x),x=>base(.70*x)+.041*edge(x),0xff8587,.0026,.70));
   if(human)parts.push(band(jaw,x=>top(.77*x)-.013,x=>top(.77*x)-.138*edge(x)-.013,0xfff5e5,.0031,.77));
   const line=x=>.36*x*x-.203;
   const smile=band(grin,x=>line(x)+half/w*edge(x)**.55,x=>line(x)-half/w*edge(x)**.55,shade,.0014);
   let lastScale=0;
   a.mouth={m,jaw,grin,w,fit(){
     if(jaw.visible)for(const update of parts)update(jaw.scale.x,jaw.scale.y,m.scale.x);
     else if(m.scale.x!==lastScale){smile(1,1,m.scale.x);lastScale=m.scale.x}
   }};
   jaw.visible=false;a.mouth.fit();
 }
 function tapered(p,color,points,r){
   const curve=new T.CatmullRomCurve3(points.map(x=>v(...x)));
   const g=grid(10,18,(u,q)=>{
     const mid=curve.getPoint(q),tan=curve.getTangent(q),normal=v(-tan.y,tan.x,0).normalize();
     const out=v().crossVectors(tan,normal).normalize(),scale=.06+Math.sin(pi*q)**.38;
     mid.addScaledVector(normal,r*scale*Math.cos(u*tau)).addScaledVector(out,r*scale*.68*Math.sin(u*tau));
     return mid.toArray();
   },true);
   return mesh(p,g,color,0,0,0);
 }
 function earCup(a,s,x,y,z,w,h,rim,lining,angle){
   const ear=bone(a.head,s*x,y,z);
   ear.rotation.z=-s*angle;ear.rotation.y=s*.17;
   const geo=grid(32,18,(u,q)=>{
     const t=(q-.5)*pi,r=Math.cos(t),lift=Math.sin(t);
     const inset=smooth((lift-.43)/.37);
     const color=paintMix(new T.Color(rim),lining,inset);
     return [w*r*Math.cos(u*tau),.47*h+h*r*Math.sin(u*tau),w*(.64*lift-.49*inset),color];
   },true);
   sculpture(ear,geo);
   a.ears.push({o:ear,side:s,angle:ear.rotation.z});
 }
 function simpleEye(head,side,x,y,z,w,h,yaw){
   const axis=bone(head,x*side,y,z);axis.rotation.y=yaw*side;
   const lid=bone(axis),pupil=bone(lid);
   ell(pupil,eyeInk,0,0,0,w,h,w*.8,'glaze');
   ell(pupil,0xffffff,-w*.25,h*.36,w*.75,w*.23,w*.24,w*.08,'flat');
   ell(pupil,0xfff9d4,w*.28,-h*.23,w*.75,w*.105,w*.1,w*.06,'flat');
   const smile=bone(axis);rail(smile,eyeInk,[[-w*.83,0,.01],[0,h*.45,.02],[w*.83,0,.01]],w*.105);
   smile.visible=false;
   return {axis,lid,pupil,smile,w,h,side};
 }
 function petMouth(head,y,z,w,tilt=0){
   const x=0;
   const m=bone(head,x,y,z);m.rotation.x=tilt;
   const shade=0x442335;
   const jaw=bone(m,0,-.005,0);
   const pts=[];for(let i=0;i<=16;i++){let f=-1+i/8;pts.push([f*w,w*(f*f*.19)])}
   for(let i=16;i>=0;i--){let f=-1+i/8;pts.push([f*w,w*(.85*f*f-.66)])}
   shape(jaw,shade,pts,0,0,0,.005,.001);
   ell(jaw,0xfd7f88,0,-w*.46,.007,w*.44,w*.155,.005);
   const grin=bone(m);
   rail(grin,shade,[[-w,0,0],[-.52*w,-w*.25,.004],[0,-w*.32,.006],[.52*w,-w*.25,.004],[w,0,0]],.007);
   return {m,jaw,grin,w};
 }
 function animateFace(a,t,talking,lookX,lookY,mood='warm',phase=0){
   const {eyes,brows,mouth:mo}=a;
   const cycle=(t+phase)%4.53;
   const blink=arc(cycle/.158)+.8*arc((cycle-2.82)/.139)*(Math.sin(t*.52)>0?1:0);
   const happy=mood==='joy'||mood==='laugh';
   for(const e of eyes){
     if(e.adjust){
       const human=isHuman(a.id),dog=a.id==='bree'||a.id==='pip';
       const x=e.w*((human?.166:.206)*lookX-e.side*(dog?.074:human?.074:.048)+.03*Math.sin(t*1.95+phase));
       const y=e.h*(.206*lookY+.038*Math.sin(t*1.4)+(human?.011:.026));
       e.adjust(happy?1:Math.min(1,blink),happy,x,y);
       continue;
     }
     e.lid.visible=!happy;e.smile.visible=happy;
     e.lid.scale.y=Math.max(.045,1-blink);
     e.pupil.position.x=e.w*(.18*lookX-e.side*.063+.038*Math.sin(t*1.95+phase));
     e.pupil.position.y=e.h*(.15*lookY+.04*Math.sin(t*1.4));
   }
   for(const b of brows||[]){
     b.obj.position.y=b.y+(talking?.009:0)+Math.sin(t*2.16+b.side*.5)*.004+(mood==='listen'?b.side*.019:0);
     b.obj.rotation.z=b.r+(mood==='listen'?-.13*b.side:0);
     if(a.face){
       const pos=b.obj.position;
       if(b.offset==null)b.offset=pos.z-a.face(pos.x,b.y);
       pos.z=a.face(pos.x,pos.y)+b.offset;
     }
   }
   const syll=talking?(.10+Math.abs(.55*Math.sin(t*15.3)+.35*Math.sin(t*6.1))):0;
   const open=mood==='bite'?1.35:mood==='chew'?0:happy?.88:talking?syll+.18:mood==='warm'&&Math.sin(t*.8+phase)>.56?.55:0;
   mo.jaw.visible=open>.15;mo.grin.visible=!mo.jaw.visible;mo.jaw.scale.set(.95+.08*Math.sin(t*13),Math.max(.1,open),1);
   mo.m.scale.setScalar(mood==='chew'?.65+Math.sin(t*15)*.07:1);
   mo.fit?.();
 }
 // Sections perpendicular to a styled centre line. The fluted cross-section
 // and two-tone vertex shading stay continuous as the head turns.
 function ribbon(parent,points,w,d,low,high,profile=t=>.022+Math.sin(pi*t)**.58,steps=23,flutes=6){
   const curve=new T.CatmullRomCurve3(points.map(p=>v(...p))),slices=[];
   for(let j=0;j<=steps;j++){
     const t=j/steps,c=curve.getPoint(t),n=curve.getTangent(t);
     const side=v(-n.y,n.x,0).normalize(),out=v().crossVectors(n,side).normalize();
     slices.push({side,out,c,r:profile(t)});
   }
   const shadow=new T.Color(low),silk=new T.Color(high);
   const g=grid(flutes*4,steps,(u,t)=>{
     const {side,out,c,r}=slices[Math.round(t*steps)];
     const a=u*tau,ridge=Math.cos(a*flutes+.62*t),mag=r*(1+.048*ridge);
     const p=c.clone().addScaledVector(side,w*mag*Math.cos(a)).addScaledVector(out,d*mag*Math.sin(a));
     const tint=shadow.clone().lerp(silk,.36+.19*ridge+.23*Math.sin(pi*t)+.12*Math.sin(a*2+.39));
     return [...p.toArray(),tint];
   },true);
   return sculpture(parent,g);
 }
 function hair(head,annabelle){
   const low=annabelle?0x572531:0x432f72,mid=annabelle?0x973e32:0x8060b6,high=annabelle?0xea8457:0xbd9ef1;
   const cap=grid(96,33,(u,q)=>{
     const t=u*tau,front=smooth((Math.cos(t)+.46)/1.05);
     const cut=-.343+.516*front;
     const a=lerp(Math.asin((cut-.068)/.451),pi*.49999,q);
     const strand=Math.cos(24*t-4.1*q+Math.sin(5*t)),r=Math.cos(a)*(.871+.129*smooth(q/.092));
     const color=paintMix(new T.Color(low),mid,.34+q*.58+.11*strand);
     return [(.454+.005*strand)*r*Math.sin(t),.068+.451*Math.sin(a),(.444+.006*strand)*r*Math.cos(t)-.045,color];
   },true);
   sculpture(head,cap);
   // Curved fringe, paired orbit buns or a short tumble of copper curls.
   for(const side of sides){
     const x=side*.353;
     if(annabelle){
       for(let j=0;j<4;j++)ell(head,j%2?mid:low,x,.201-j*.139,-.029,.132,.16,.213);
       for(let j=0;j<3;j++)ell(head,mid,side*(.077+j*.105),.294-j*.036,.31-j*.046,.106,.117,.111);
       if(side>0)flower(head,.347,.182,.293,.083,0xffe49b);
     }else{
       ell(head,mid,x,.32,-.089,.184,.18,.195);
       ell(head,high,x,.332,.061,.12,.107,.038);
       star(head,0xffcf59,x,.326,.108,.092,5,.53);
       ribbon(head,[[0,.391,.258],[side*.119,.288,.355],[side*.311,.213,.236],[side*.404,.054,.151],[side*.396,-.189,.118]],.095,.068,low,high);
     }
   }
   if(annabelle)ell(head,mid,0,.436,-.126,.191,.166,.167);
 }
 function human(a){
   const {head,body}=a,annabelle=a.id==='annabelle';
   const skin=hues[a.id][0],face=skull(a);
   for(const s of sides){
     ell(head,skin,s*.376,-.103,.037,.058,.082,.064);
     ell(head,0xf19679,s*.391,-.1,.073,.033,.048,.018).rotation.y=s*.42;
     insetEye(a,s,annabelle?.151:.156,annabelle?-.014:-.015,annabelle?.097:.103,annabelle?.073:.065);
     const brow=bone(head,s*.16,.105,face(s*.16,.105));
     const coords=annabelle?[[.073,.114],[.139,.139],[.186,.148],[.226,.141],[.259,.113]]:
       [[.073,.089],[.137,.114],[.187,.126],[.224,.121],[.261,.098]];
     tapered(brow,annabelle?0x84331c:0x82503e,coords.map(([x,y])=>[(x-.16)*s,y-.105,face(x,y)-brow.position.z+.008]),annabelle?.012:.011);
     a.brows.push({obj:brow,y:.105,r:0,side:s});
     for(let i=0;i<(annabelle?21:8);i++){
       const x=s*(.04+.234*((i*13+3)%23)/23),y=-.098-.037*(x*s/.29)+.021*Math.sin(i*13.72+s);
       const r=(annabelle?.004:.0028)*(1+.3*Math.sin(i*49));
       ell(head,annabelle?0xcf7750:0xe58d7f,x,y,face(x,y)+.001,r,r*.86,r*.57);
     }
   }
   lips(a,face,annabelle?-.201:-.194,annabelle?.101:.102);
   hair(head,annabelle);
   cyl(body,skin,0,1.013,0,.091,.085,.24);
   const hem=annabelle?.427:.403,waist=annabelle?.546:.584;
   const skirt=grid(96,22,(u,t)=>{
     const q=tau*u,fold=Math.cos(q*14+.233*t);
     const rad=.196+(hem-.196)*(1-t)**1.18+.012*fold*(1-t);
     const c=paintMix(new T.Color(annabelle?0x106352:0x492da0),annabelle?0x6ccd91:0xd6a0ff,.23+.51*t+.159*fold);
     return [rad*Math.sin(q),.027+t*waist+.006*(1-t)*fold,rad*.812*Math.cos(q),c];
   },true);
   sculpture(body,skirt);
   const dress=lathe(body,annabelle?0x246353:0x7955b8,0,0,0,[[.001,.52],[.209,.52],[.207,.598],[.19,.709],[.222,.871],[.247,.944],[.224,.981],[.126,1.01],[.03,.985]]);
   dress.scale.z=.812;
   const edge=ring(body,annabelle?0x75b5fe:0xc2f6ff,0,.058,0,hem-.009,.011);edge.scale.y=.812;
   const detail=annabelle?0xffcb6e:0xd2faff;
   for(const s of sides){
     rail(body,detail,[[0,.861,.19],[s*.111,.93,.177],[s*.211,.969,.091]],.014);
     rail(body,detail,[[0,.52,.171],[s*.112,.561,.145],[s*.2,.593,.044]],.013);
     if(annabelle){
       rail(body,0x7eb764,[[0,.576,.17],[s*.057,.655,.163],[s*.097,.772,.147]],.008);
       for(let i=0;i<3;i++)ell(body,0xec4f85,s*(.098+.021*(i-1)),.787+(i%2)*.015,.15,.014,.029,.014).rotation.z=.42*(1-i);
       ell(body,0x8abe62,s*.042,.72,.163,.013,.037,.011).rotation.z=s*.57;
     }else{
       for(let i=0;i<4;i++)for(let j=0;j<3;j++){
         const x=s*(.025+.041*j),y=.61+i*.074+.011*(j%2);
         const z=Math.sqrt((.205+.013*(i-2))**2-x*x)*.81+.009;
         ell(body,i%2?0x8deafa:0x59d6f7,x,y,z,.009,.023,.009);
       }
     }
   }
   if(annabelle){
     const collar=lathe(body,0xfff3cb,0,0,0,[[.125,.9],[.238,.968],[.154,1.011],[.092,1.036],[.088,1.093]]);
     collar.scale.z=.809;
     for(const s of sides){
       const c=ell(body,0xc75529,s*.18,.971,-.064,.179,.075,.169);
       c.rotation.z=-s*.317;
       rail(body,0xeaa03e,[[0,.899,.197],[s*.126,.989,.164],[s*.252,.985,.063],[s*.302,.902,.018]],.032);
     }
     ell(body,0xffc45f,0,.91,.23,.032,.032,.015);
   }else star(body,0xffffff,0,.874,.213,.053,6,.39);
   for(let i=0;i<14;i++){
     const q=i*tau/14,rad=hem-.025;
     const motif=group(body,Math.sin(q)*rad,.132,Math.cos(q)*rad*.813);motif.rotation.y=q;
     if(annabelle){
       ell(motif,0x85dcab,0,.021,0,.006,.046,.006);
       for(const s of sides)ell(motif,0x8dd9e0,s*.018,.021,.008,.011,.025,.007).rotation.z=-s*.698;
     }
     star(motif,annabelle?0xf16e9f:0xc3f3ff,0,annabelle?.062:.026,0,.026,annabelle?5:6,.366);
   }
   bake(head);bake(body);
 }
 function pig(a){
   const {body,head}=a,c=0xff94b5;
   const face=skull(a);
   for(const s of sides){
     earCup(a,s,.192,.366,-.042,.082,.14,c,0xef5e8c,.287);
     insetEye(a,s,.169,.086,.075,.081);
     patch(head,face,s*.277,-.089,.075,.074,.002,0xff719a);
   }
   // The projecting muzzle is centred on the sagittal plane. The nostrils
   // are shallow recessed bowls cut into the front of the pink pad.
   const sy=-.049;
   const nasal=(x,y)=>{
     const r=Math.hypot(x/.177,(y-sy)/.13);
     const pad=.509-.027*r*r-.02*r**6;
     const pit=bell((Math.abs(x)-.06)/.023,(y-sy)/.036);
     return lerp(face(x,y)+.0015,pad,1-smooth((r-.765)/.235))-.017*pit;
   };
   const nose=grid(76,28,(u,q)=>{
     const r=1-q,x=.177*r*Math.cos(u*tau),y=sy+.13*r*Math.sin(u*tau);
     const color=paintMix(new T.Color(c),0xff7899,1-smooth((r-.76)/.09));
     paintMix(color,0xf15e89,bell((r-.802)/.045,0)*.72);
     return [x,y,nasal(x,y),color];
   },true);
   sculpture(head,nose);
   for(const s of sides)patch(head,nasal,s*.06,sy,.023,.034,.0004,0xb53560);
   lips(a,face,-.214,.121);
   flower(head,-.297,.245,.226,.081,0xffe895);
   for(const side of sides)ell(body,0xffefbf,side*.144,.819,.236,.068,.103,.048);
   const dress=lathe(body,0x17878c,0,0,0,[[.012,.21],[.398,.21],[.437,.23],[.436,.27],[.347,.775],[.302,.896],[.231,.938],[.001,.953]]);
   dress.scale.z=.88;
   const tail=bone(body,-.343,.466,-.065);a.tail=tail;
   rail(tail,c,[[0,0,0],[-.121,.031,0],[-.177,.103,0],[-.103,.128,0],[-.084,.059,0],[-.17,.053,0],[-.259,.14,0]],.017);
   bake(head);bake(body);
 }
 function puppy(a,id){
   const {head,body}=a,[fur,dark,light]=hues[id],blue=id==='bree',honey=blue?0xffecce:0xffebc9;
   const face=skull(a);
   for(const s of sides){
     const ear=bone(head,s*.354,.24,-.018);
     ear.rotation.z=s*.29;
     ell(ear,dark,0,-.16,0,.116,.258,.128);
     ell(ear,blue?0x6ec6b4:0xffb071,0,-.26,.096,.071,.099,.026);
     a.ears.push({o:ear,side:s,angle:s*.29});
     insetEye(a,s,.142,.072,.099,.116);
     const b=bone(head,s*.171,.274,face(.171,.274)-.0008);
     b.rotation.z=-s*.226;b.rotation.y=s*.21;b.rotation.x=-.6;
     ell(b,light,0,0,0,.095,.038,.036);
     a.brows.push({obj:b,y:.274,side:s,r:b.rotation.z});
     ell(body,s>0?dark:fur,s*.227,.6,.012,.062,.109,.132);
   }
   for(const s of sides)ell(body,blue?0xff924e:0x567cca,s*.101,.841,.184,.185,.068,.076).rotation.z=s*.3;
   star(body,0xffde73,0,.8,.256,.074,5,.57);
   const muzzleZ=(x,y)=>{
     const r=Math.hypot(x/.263,(y+.156)/.134);
     return lerp(.509-.046*r*r,face(x,y)+.0017,smooth((r-.59)/.41));
   };
   patch(head,muzzleZ,0,-.156,.263,.134,0,honey);
   // Rounded triangular nose with a broad bridge and a soft tapered base.
   const nose=grid(44,21,(u,v)=>{
     const t=pi*(v-.5),r=Math.cos(t),dy=Math.sin(t);
     return [.111*r*(1+.449*dy)*Math.sin(u*tau),-.073+.075*dy,.498+.084*r*Math.cos(u*tau)];
   },true);
   mesh(head,nose,blue?0x20233a:0x513327,0,0,0,'glaze');
   ell(head,blue?0x9999b8:0xb3927b,-.028,-.042,.572,.037,.011,.006).rotation.x=-.25;
   lips(a,(x,y)=>muzzleZ(x,y)+.0028,-.188,.101);
   box(body,fur,0,.656,0,.592,.72,.441,.18);
   ell(body,light,0,.581,.167,.235,.277,.083);
   const tail=bone(body,.188,.491,-.101);a.tail=tail;
   ell(tail,fur,.186,.008,-.105,.243,.088,.084).rotation.z=-.31;
   ell(tail,blue?dark:light,.411,.022,-.13,.139,.084,.069).rotation.z=.57;
   for(let i=0;i<3;i++)ell(tail,blue?dark:light,.50,.047+.032*i,-.13,.053,.028,.04);
   bake(tail);bake(head);bake(body);
 }
 function bear(a){
   const {head,body}=a,[fur,teal,honey]=hues.lili;
   const face=skull(a);
   for(const s of sides){
     earCup(a,s,.299,.203,-.089,.142,.148,fur,0xff9d83,.27);
     insetEye(a,s,.152,.029,.045,.058);
     patch(head,face,s*.257,-.062,.055,.026,.002,0xff8772);
     const b=bone(head,s*.164,.138,face(.164,.138)+.006);
     tapered(b,0x94442b,[[-.039*s,0,.012],[0,.013,0],[.035*s,0,-.013]],.009);
     a.brows.push({obj:b,y:.138,side:s,r:0});
   }
   const muzzleZ=(x,y)=>{
     const r=Math.hypot(x/.199,(y+.114)/.14);
     return lerp(.447-.054*r*r,face(x,y)+.002,smooth((r-.52)/.48));
   };
   patch(head,muzzleZ,0,-.114,.199,.14,0,honey);
   ell(head,0x673733,0,-.072,.447,.062,.043,.039,'glaze');
   lips(a,(x,y)=>muzzleZ(x,y)+.0028,-.151,.069);
   ell(body,fur,0,.585,0,.35,.419,.271);
   ell(body,teal,0,.521,.119,.301,.318,.201);
   star(body,0xffc15f,0,.57,.329,.073);
   bake(head);bake(body);
 }
 function limbs(a,id){
   const [skin,accent,light]=hues[id],human=isHuman(id),pig=id==='posy',dog=id==='bree'||id==='pip';
   for(const s of sides){
     const hip=bone(a.root,s*(pig?.223:dog?.159:.12),human?.365:.428,0);
     const shin=bone(hip,0,-.151,0);
     const sole=pig?light:id==='annabelle'?0x432e46:human?0x49bddb:dog?light:skin;
     const r=pig?.04:human?.057:.085;
     cyl(hip,skin,0,-.069,0,r,r,.151,18);
     cyl(shin,dog?light:skin,0,-.081,0,r*1.025,r,.18,18);
     if(pig)box(shin,sole,0,-.212,.044,.182,.13,.239,.05);
     else ell(shin,sole,0,human?-.138:-.196,.048,r*1.3,.079,r*1.68);
     a.legs.push({hip,shin,s});bake(shin);bake(hip);
     const shoulder=bone(a.body,s*(human?.21:pig?.29:.245),human?.923:pig?.767:.817,.016);
     const length=pig?.272:human?.231:.242;
     const elbow=bone(shoulder,0,-length,0),hand=bone(elbow,0,-length+.012,0);
     const w=pig?.023:human?.059:.066,handColor=dog?light:skin;
     for(const part of [shoulder,elbow]){
       const cc=id==='annabelle'?0x77c9d9:human?(part===shoulder?0x8be2f7:0xb2edfd):dog&&part===elbow?light:skin;
       cyl(part,cc,0,-length/2,0,w,w*(pig?1:.94),length,18);
       ell(part,cc,0,0,0,w*1.08,w*1.09,w*1.08);
     }
     ell(hand,handColor,0,-.013,0,pig?.03:w*1.03,pig?.033:w*1.26,pig?.026:w*.85);
     if(pig){
       for(let k=-1;k<2;k++){
         rod(hand,skin,[0,0,0],[k*.06,-.069+.021*Math.abs(k),.009],.016);
         ell(hand,skin,k*.06,-.069+.021*Math.abs(k),.009,.016);
       }
     }else{
       ell(hand,handColor,-s*.05,-.001,.037,.029,.048,.029).rotation.z=-s*.47;
       for(let k=-1;k<2;k++)ell(hand,handColor,k*.031,-.059+Math.abs(k)*.008,.01,.023,.035,.034);
     }
     const grip=bone(hand,0,-.043,.055);
     a.arms.push({s,shoulder,elbow,hand,grip,handColor});
     bake(hand);bake(elbow);bake(shoulder);
   }
 }
 function host(id){
   if(!hues[id])id='lili';
   const root=group(),body=bone(root),h=id==='posy'?1.282:isHuman(id)?1.405:id==='lili'?1.229:1.225,head=bone(body,0,h,0);
   const a={id,root,body,head,h,eyes:[],brows:[],arms:[],legs:[],ears:[]};
   if(isHuman(id))human(a);else if(id==='posy')pig(a);else if(id==='lili')bear(a);else puppy(a,id);
   limbs(a,id);return a;
 }
 function pose(a,t,opt={}){
   const {id,body,head}=a,phase={bree:1.45,posy:2.07,pip:2.44,lili:1.16,elara:.19,annabelle:.87}[id];
   const walk=opt.walk||0,wave=opt.wave||0,wash=opt.wash||0,point=opt.point||0,teach=opt.teach||0,bite=opt.bite||0,chew=opt.chew||0;
   const turn=opt.turn||0,look=opt.look||0,y=opt.eyesY||0,joy=opt.joy||0;
   const breath=Math.sin(t*2.82+phase),step=Math.sin(t*10.9),beat=Math.sin(t*5.5);
   const raise=opt.jump||0;
   body.scale.y=1+.006*breath-.024*walk*Math.abs(step);
   body.rotation.z=.022*Math.sin(t*1.95+phase)+.021*walk*step+.048*wave+.083*joy*beat-.086*bite;
   body.position.y=.006*breath+walk*.043*Math.abs(step)+joy*.032*Math.max(0,beat)+raise;
   body.rotation.y=turn+walk*.088*step;
   head.rotation.y=look*.36+.051*Math.sin(t*1.04+phase)-turn*.22+.094*wash*Math.sin(t*4);
   head.rotation.z=.052*Math.sin(t*1.39+phase)-.087*wave+.107*joy;
   head.rotation.x=.026*Math.sin(t*2.58+phase)-(y*.31)+bite*.156+chew*.039*Math.cos(t*13)+.125*teach;
   head.position.y=a.h+.005*Math.cos(t*2.47)+chew*.01*Math.cos(t*14);
   for(const {obj,o,angle,side} of a.ears)o.rotation.z=angle+side*(.027*Math.sin(t*2.35+phase)+wave*.104+joy*.09+Math.pow(Math.max(0,Math.cos(t*2.8+side)),16)*.09);
   if(a.braids)for(const [i,b] of a.braids.entries()){
     b.rotation.z=.026*Math.sin(t*2.36+i*.62)+walk*.103*step+.061*look+.036*wave;
     b.rotation.y=.085*look+.038*breath;
   }
   if(a.cape)a.cape.rotation.x=.07+.059*Math.sin(t*2.7)+walk*.35;
   if(a.tail){a.tail.rotation.z=.15+.213*Math.sin(t*(id==='posy'?3.1:4.9)+phase)+.25*joy;a.tail.rotation.y=.208*breath}
   for(const {hip,shin,s} of a.legs){hip.rotation.x=s*step*.76*walk+raise*2;shin.rotation.x=-Math.max(0,-s*step)*.62*walk;hip.position.y=(isHuman(id)?.365:.428)+raise}
   for(const {shoulder,elbow,hand,s} of a.arms){
     hand.rotation.y=0;
     const right=s===1,open=right?wave:0,p=right?point:0,grab=!right?bite:0;
     shoulder.rotation.order='YXZ';elbow.rotation.order='ZXY';
     shoulder.rotation.z=s*((id==='posy'?.94:.34)+.052*breath+.16*Math.sin(t*1.52+s)*(!walk)+open*(id==='posy'?.93:1.72)+p*1.005+joy*1.18+.55*teach);
     shoulder.rotation.x=-.168+s*step*walk*.59-.1*joy;
     shoulder.rotation.y=.1*s;
     elbow.rotation.x=-.25+.09*Math.sin(t*2+s)-teach*.96;
     elbow.rotation.z=s*(open*(.31+.37*Math.sin(t*8.21))+p*.19+joy*.33);
     if(right&&opt.greeting){
       // Keep the palm outside the face silhouette, even at the dining table.
       const reach=opt.greeting;
       shoulder.rotation.z+=(1.98-shoulder.rotation.z)*reach;
       shoulder.rotation.x+=(-.45-shoulder.rotation.x)*reach;
       shoulder.rotation.y+=(-.41-shoulder.rotation.y)*reach;
       elbow.rotation.z+=(.78+.30*Math.sin(8.5*t)-elbow.rotation.z)*reach;
       elbow.rotation.x+=(-.39-elbow.rotation.x)*reach;
     }
     if(wash>0){
       shoulder.rotation.z=s*.008;shoulder.rotation.x=-1.33+Math.sin(t*9+s)*.102;
       shoulder.rotation.y=-s*.50;elbow.rotation.x=.28;elbow.rotation.z=-s*.54;
       hand.rotation.x=s*(.59+Math.sin(t*9)*.43);
     }else hand.rotation.x=-.155;
     if(grab){
       const set=(v,end)=>v+(end-v)*grab;
       shoulder.rotation.z=set(shoulder.rotation.z,0);shoulder.rotation.x=set(shoulder.rotation.x,-1.48);
       shoulder.rotation.y=set(shoulder.rotation.y,.42);elbow.rotation.z=set(elbow.rotation.z,.29);
       elbow.rotation.x=set(elbow.rotation.x,-1.47);
     }
     hand.rotation.z=open*.52*Math.sin(t*8.21)+.06*breath;
   }
   const mood=opt.mood||(bite>.83?'bite':chew?'chew':joy>.35?'joy':'warm');
   animateFace(a,t,opt.speaking,look,y,mood,phase);
 }
 function flower(p,x,y,z,size,color=0xfff1ca){
   const head=group(p,x,y,z);
   for(let i=0;i<6;i++){
     const a=i*tau/6;
     ell(head,color,Math.sin(a)*.061,Math.cos(a)*.061,0,.042,.061,.031).rotation.z=-a;
   }
   ell(head,0xffac32,0,0,.027,.045,.045,.033);
   head.scale.setScalar(size);return head;
 }
 function duck(){
   const root=group(),gold=0xffc325,head=bone(root,0,.265,.024),wings=[],eyes=[];
   ell(root,gold,0,.157,0,.233,.154,.187);
   ell(head,0xffda37,.008,.064,.033,.172,.167,.16);
   for(const s of sides){
     const wing=bone(root,s*.158,.18,.016);
     ell(wing,0xffe278,s*.024,-.013,-.006,.077,.096,.132).rotation.x=-.267;
     wings.push(wing);
     const eye=bone(head,s*.081,.075,.172);
     ell(eye,eyeInk,0,0,0,.02,.029,.019);
     ell(eye,0xffffff,-.006,.01,.018,.0065,.007,.004);eyes.push(eye);
     ell(head,0xf89444,s*.112,.041,.157,.027,.012,.012);
   }
   ell(head,0xff8424,0,.027,.195,.089,.037,.057);
   const bill=bone(head,0,.009,.152);
   ell(bill,0xdd5114,0,0,.028,.074,.022,.04);
   ell(root,gold,.002,.197,-.167,.077,.089,.11).rotation.x=-.59;
   const scarf=bone(root,0,.239,.028);
   ring(scarf,0xe84e48,0,0,0,.169,.034);
   const corner=bone(scarf,.104,-.013,.147);
   box(corner,0xff6e46,0,-.063,0,.068,.159,.035,.015);
   box(corner,0xffdfab,0,-.111,.021,.064,.02,.009,.004);
   ell(scarf,0xef4f40,.09,.003,.155,.045,.034,.03);
   bake(scarf);bake(corner);scarf.visible=false;
   bake(head);bake(root);
   root.userData.duck={head,wings,eyes,bill,scarf,corner};
   return root;
 }
 function animateDuck(root,t,call=0,wrap=0){
   const d=root.userData.duck;if(!d)return;
   d.head.rotation.y=-.129*Math.sin(t*1.984)-.097*call;
   d.head.rotation.x=.063*Math.cos(t*2.414)-call*.179;
   d.head.position.y=.265+.009*Math.sin(t*3.21);
   for(const [j,wing] of d.wings.entries()){
     wing.rotation.z=sides[j]*(.08+.126*Math.sin(t*3)+call*.706);
     wing.position.x=sides[j]*(.161+call*.042);
   }
   for(const o of d.eyes)o.scale.y=Math.max(.04,1-arc(((t+1.614)%4.211)/.133));
   d.bill.rotation.x=.51*call;
   d.scarf.visible=wrap>0;
   d.scarf.position.y=.239+.089*arc(wrap);
   d.scarf.scale.setScalar(.35+.65*wrap);d.scarf.rotation.y=(wrap-1)*pi*1.24;
   d.corner.rotation.z=.362+.167*Math.sin(t*3.19)+.42*call;
 }
 return {host,pose,duck,animateDuck,flower};
})();

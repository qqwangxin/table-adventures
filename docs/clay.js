'use strict';
window.Clay=(()=>{
 const T=THREE,pi=Math.PI,tau=2*pi,v=(...a)=>new T.Vector3(...a);
 const geom=new Map(),materials=new Map(),shared=new Set();
 const pool=(key,make)=>{if(!geom.has(key)){const g=make();shared.add(g);geom.set(key,g)}return geom.get(key)};
 function paint(color,finish='silk'){
   if(color?.isMaterial)return color;
   const key=String(color)+finish;if(materials.has(key))return materials.get(key);
   const mat=finish==='flat'?new T.MeshBasicMaterial({color,toneMapped:false}):new T.MeshStandardMaterial({color,roughness:finish==='glaze'?.32:.74,metalness:0});
   if(finish==='velvet')mat.roughness=.99;
   if(finish==='two')mat.side=T.DoubleSide;
   if(finish==='glow'){mat.emissive.set(color);mat.emissiveIntensity=.45}
   if(finish==='merged'){mat.vertexColors=true;mat.side=T.DoubleSide}
   mat.name=finish;shared.add(mat);materials.set(key,mat);return mat;
 }
 function link(parent,obj,x=0,y=0,z=0){obj.position.set(x,y,z);if(parent)parent.add(obj);return obj}
 function group(p,x,y,z){return link(p,new T.Group(),x,y,z)}
 function mesh(p,g,c,x,y,z,finish){
   const ob=link(p,new T.Mesh(g,paint(c,finish)),x,y,z);ob.castShadow=!ob.material.transparent&&!ob.material.isMeshBasicMaterial;ob.receiveShadow=true;
   return ob;
 }
 function ell(p,c,x,y,z,w,h=w,d=w,finish,quality='normal'){
   const high=quality==='hi',low=quality==='low'||Math.max(w,h,d)<.071;
   const g=pool(high?'hi':low?'sm':'ell',()=>new T.SphereGeometry(1,high?40:low?10:20,high?28:low?7:13));
   const o=mesh(p,g,c,x,y,z,finish);o.scale.set(w,h,d);return o;
 }
 function box(p,c,x,y,z,w,h,d,r=0,finish){
   r=Math.min(r,w*.499,h*.499,d*.499);
   if(r<.001){const o=mesh(p,pool('cube',()=>new T.BoxGeometry()),c,x,y,z,finish);o.scale.set(w,h,d);return o}
   const g=new T.BoxGeometry(w,h,d,5,5,5),pos=g.attributes.position,norm=g.attributes.normal;
   const a=v(),b=v(),limit=v(w*.5-r,h*.5-r,d*.5-r);
   for(let i=0;i<pos.count;i++){
     a.fromBufferAttribute(pos,i);
     for(let j=0;j<3;j++){
       const n=a.getComponent(j),m=limit.getComponent(j),edge=m+r;
       a.setComponent(j,Math.sign(n)*(m+r*(Math.abs(n)/edge-.2)/.8));
     }
     b.copy(a).clamp(limit.clone().negate(),limit);
     a.sub(b).normalize();norm.setXYZ(i,a.x,a.y,a.z);b.addScaledVector(a,r);pos.setXYZ(i,b.x,b.y,b.z);
   }
   return mesh(p,g,c,x,y,z,finish);
 }
 function cyl(p,c,x,y,z,rt,rb,h,sides=28,finish){
   const g=rt===rb?pool('cyl'+sides,()=>new T.CylinderGeometry(1,1,1,sides)):new T.CylinderGeometry(rt,rb,h,sides);
   const ob=mesh(p,g,c,x,y,z,finish);if(rt===rb)ob.scale.set(rt,h,rt);return ob;
 }
 function ring(p,c,x,y,z,r,t,flat=true,finish){
   const o=mesh(p,new T.TorusGeometry(r,t,8,40),c,x,y,z,finish);if(flat)o.rotation.x=-pi/2;return o;
 }
 function rail(p,c,pts,r=.01,finish,steps=14){
   const spline=new T.CatmullRomCurve3(pts.map(x=>v(...x)));
   return mesh(p,new T.TubeGeometry(spline,steps,r,7,false),c,0,0,0,finish);
 }
 function rod(p,c,a,b,r,rt=r,finish){
   const delta=v(...b).sub(v(...a)),mid=v(...a).addScaledVector(delta,.5);
   const o=cyl(p,c,...mid.toArray(),rt,r,delta.length(),12,finish);
   o.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize());return o;
 }
 function lathe(p,c,x,y,z,pts,finish,n=40){
   const ob=mesh(p,new T.LatheGeometry(pts.map(([r,t])=>new T.Vector2(r,t)),n),c,x,y,z,finish);
   return ob;
 }
 function leaf(p,c,x,y,z,length,width,angle=0){
   const ob=group(p,x,y,z);ob.rotation.z=angle;
   ell(ob,c,0,length*.47,0,width,length*.53,width*.52);
   const vein=ell(ob,0xffedaa,0,length*.40,width*.48,width*.057,length*.31,width*.045);
   vein.rotation.x=.085;return ob;
 }
 function shape(p,c,points,x=0,y=0,z=0,depth=.012,bev=.002,finish){
   const s=new T.Shape(points.map(q=>new T.Vector2(...q)));
   s.closePath();
   return mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:bev>0,bevelSegments:2,steps:1,bevelSize:bev,bevelThickness:bev}),c,x,y,z,finish);
 }
 function star(p,c,x,y,z,r,n=5,inner=.53,finish){
   const pts=Array.from({length:n*2},(_,i)=>[Math.sin(i*pi/n)*(i%2?inner:1)*r,Math.cos(i*pi/n)*(i%2?inner:1)*r]);
   return shape(p,c,pts,x,y,z,.008,.002,finish);
 }
 function canvas(w,h,fn){
   const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);
   const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
   return tex;
 }
 let ao;
 function shadow(p,x,y,z,w,d,strength=.25){
   if(!ao){ao=canvas(96,96,(ctx)=>{const g=ctx.createRadialGradient(48,48,1,48,48,47);g.addColorStop(0,'#382131');g.addColorStop(.42,'#402632a1');g.addColorStop(1,'#49294400');ctx.fillStyle=g;ctx.fillRect(0,0,96,96)});shared.add(ao)}
   const m=new T.MeshBasicMaterial({map:ao,opacity:strength,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
   const ob=mesh(p,pool('plane',()=>new T.PlaneGeometry()),m,x,y,z);ob.rotation.x=-pi/2;ob.scale.set(w,d,1);ob.receiveShadow=false;return ob;
 }
 function release(tree){
   if(!tree)return;
   tree.traverse(o=>{
     if(o.geometry&&!shared.has(o.geometry))o.geometry.dispose();
     const m=o.material;
     if(m&&!shared.has(m)){if(m.map&&!shared.has(m.map))m.map.dispose();m.dispose()}
   });
   tree.removeFromParent();
 }
 // Merge rigid pieces once. Animated joints and ray targets remain separate.
 function bake(root,deep=true){
   const batch=[],inv=new T.Matrix4(),mat=new T.Matrix4(),linear=new T.Matrix3();
   root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
   const visit=ob=>{
     if(ob!==root&&(ob.userData.joint||ob.userData.action||!ob.visible))return;
     if(ob.isMesh&&['silk','velvet'].includes(ob.material.name)&&ob.children.length===0)batch.push(ob);
     if(deep||ob===root)for(const child of ob.children)visit(child);
   };
   visit(root);if(batch.length<2)return root;
   const pos=[],norm=[],colors=[],indices=[];let base=0;
   const pt=v(),no=v();
   for(const ob of batch){
     const geo=ob.geometry,idx=geo.index,a=geo.attributes.position,b=geo.attributes.normal,col=ob.material.color;
     mat.multiplyMatrices(inv,ob.matrixWorld);linear.getNormalMatrix(mat);
     for(let j=0;j<a.count;j++){
       pt.fromBufferAttribute(a,j).applyMatrix4(mat);no.fromBufferAttribute(b,j).applyNormalMatrix(linear);
       pos.push(pt.x,pt.y,pt.z);norm.push(no.x,no.y,no.z);colors.push(col.r,col.g,col.b);
     }
     if(idx)for(let j=0;j<idx.count;j++)indices.push(idx.getX(j)+base);
     else for(let j=0;j<a.count;j++)indices.push(base+j);
     base+=a.count;release(ob);
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);
   const out=mesh(root,geo,0xffffff,0,0,0,'merged');out.name='Clay batch';return root;
 }
 function joint(o){o.userData.joint=true;return o}
 function hot(o,action){o.userData.action=action;return o}
 function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 function arc(x){return Math.sin(pi*Math.min(1,Math.max(0,x)))}
 return {T,pi,tau,v,link,group,mesh,ell,box,cyl,ring,rail,rod,lathe,leaf,shape,star,canvas,paint,shadow,release,bake,joint,hot,smooth,arc};
})();

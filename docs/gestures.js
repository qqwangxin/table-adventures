'use strict';
// Pose hands in torso space. The touch ring is projected from the actual animated joint.
window.Gestures=(()=>{
 const {T,pi,tau,v,group,mesh,ell,star,bake,smooth,arc}=Clay;
 const down=v(0,-1,0),u=v(),w=v(),pole=v(),bone=v(),q=new T.Quaternion(),f=new T.Quaternion(),inv=new T.Quaternion();
 function reach(arm,to,amount,orientation){
   const {s,shoulder,elbow,hand}=arm;
   u.copy(to).sub(shoulder.position);
   const a=-elbow.position.y,b=-hand.position.y,d=Math.min(a+b-.0005,u.length());
   u.normalize();pole.set(s,-1.2,-.24);pole.addScaledVector(u,-pole.dot(u)).normalize();
   const along=(a*a-b*b+d*d)/(2*d);
   bone.copy(u).multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)));
   w.copy(u).multiplyScalar(d).sub(bone);
   q.setFromUnitVectors(down,bone.normalize());f.setFromUnitVectors(down,w.normalize());
   shoulder.quaternion.slerp(q,amount);
   elbow.quaternion.slerp(q.invert().multiply(f),amount);
   inv.copy(f).invert().multiply(orientation);
   hand.quaternion.slerp(inv,amount);
 }
 function create(actor){
   const {arms,body,id}=actor;
   const pink=0xff4769;
   const token=group(body),heart=group(token);
   const r=new T.Shape();
   r.moveTo(0,.062);r.bezierCurveTo(-.083,.186,-.271,.035,0,-.133);
   r.bezierCurveTo(.271,.035,.083,.186,0,.062);
   mesh(heart,new T.ExtrudeGeometry(r,{depth:.032,bevelSegments:5,bevelSize:.024,bevelThickness:.033,curveSegments:16}),pink);
   ell(heart,0xffb9b8,-.063,.067,.065,.028,.012,.008).rotation.z=.54;
   bake(heart);
   const sparks=Array.from({length:8},(_,i)=>star(body,[0xffcd4f,0xff7d80,0xfffcdb,0x81ede5][i%4],0,0,0,.032,i%2?4:5,.48,'glow'));
   const finger=arms[1].hand;
   const skin=arms[1].handColor;
   const palm=group(finger),fist=group(finger);
   // A larger open palm and curled knuckles distinguish the silhouettes in a phone close-up.
   ell(palm,skin,0,-.043,0,.097,.113,.059);
   for(let i=0;i<4;i++){
     const x=(i-1.5);
     ell(palm,skin,x*.054,-.146+.011*x*x,0,.029,.096-.013*x*x,.035).rotation.z=x*.174;
   }
   ell(palm,skin,.098,-.052,.012,.046,.082,.038).rotation.z=.878;
   ell(fist,skin,0,-.056,0,.118,.109,.108);
   for(let i=-1;i<=1;i++)ell(fist,skin,i*.059,-.083,.067,.045,.07,.067);
   ell(fist,skin,.035,-.012,.074,.082,.042,.059).rotation.z=.36;
   bake(palm);bake(fist);
   const normal=finger.children.find(ch=>ch.name==='Clay batch');
   const target=group(finger,0,-.078,.082);
   const point=v(),orientation=new T.Quaternion(),euler=new T.Euler();
   let active=null;
   function clear(){
     if(normal)normal.visible=true;
     palm.visible=fist.visible=token.visible=false;
     for(const spark of sparks)spark.visible=false;
     active=null;
   }
   clear();
   function tick(kind,elapsed,impact,t,reduced,meal){
     clear();
     if(!kind)return;
     const hit=impact>=0,heartMode=kind==='heart',open=kind==='five';
     const strength=reduced?1:smooth(elapsed/.55);
     const recoil=reduced?0:arc(impact/.314),bloom=arc(impact/.874);
     const h=arms[1].shoulder.position.y;
     const bob=reduced?0:.012*Math.sin(3.14*t);
     const mid=h+(meal?.102:-.008)+bob;
     body.rotation.y*=1-strength;body.rotation.z*=1-strength;
     actor.head.rotation.z+=strength*(heartMode?.11:-.058)+.083*bloom;
     actor.head.rotation.x+=.101*recoil;
     body.position.y+=.04*bloom;
     if(heartMode){
       token.visible=strength>0;
       token.position.set(0,mid+.015+.094*bloom,.495+.14*bloom);
       token.scale.setScalar(strength*(.883+.363*bloom+(reduced?0:.031*Math.sin(4*t))));
       token.rotation.y=reduced?0:.11*Math.sin(2*t);
       for(const arm of arms){
         const s=arm.s;
         point.set(.173*s,mid-.017,.409-.077*recoil);
         orientation.setFromEuler(euler.set(-.48,0,-s*2.09));
         reach(arm,point,strength,orientation);
       }
       active=token;
     }else{
       point.set(.327,h+(open?.203:.077)+bob,(open?.401:.445)-.147*recoil);
       orientation.setFromEuler(euler.set(open?-.148:-.465,0,pi-.19));
       reach(arms[1],point,strength,orientation);
       if(strength>.146){
         if(normal)normal.visible=false;
         palm.visible=open;fist.visible=!open;
       }
       active=target;
     }
     if(hit&&impact<.87&&!reduced){
       active.getWorldPosition(point);body.worldToLocal(point);
       for(const [i,k] of sparks.entries()){
         const a=tau*i/8+.22,r=.126+.236*smooth(impact/.88);
         k.visible=true;k.position.set(point.x+Math.cos(a)*r,point.y+Math.sin(a)*r+.074*impact,point.z+.038);
         k.scale.setScalar(bloom*(1+.25*(i%3)));k.rotation.z=a+impact*2;
       }
     }
   }
   return {tick,get target(){return active}};
 }
 return {create};
})();

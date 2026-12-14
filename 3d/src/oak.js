import * as T from 'three';
import { ImprovedNoise } from 'three/examples/jsm/math/ImprovedNoise.js';
import { heights } from './height.js';

const {sin,cos,PI,exp,sqrt,min,max,pow}=Math, tau=PI*2;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), up=V(0,1,0),front=V(0,0,1);
const clamp=(a,b,x)=>min(b,max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const noise=new ImprovedNoise();
const field=(p,k)=>noise.noise(p.x*k+.7,p.y*k+19.2,p.z*k+3.1);
function hgt(u,v){
 const x=(u-Math.floor(u))*192,y=(Math.ceil(v)-v)*192;
 const sample=(a,b)=>heights[(a%192)+192*(b%192)];
 let a=x|0,b=y|0;
 return mix(mix(sample(a,b),sample(a+1,b),x-a),mix(sample(a,b+1),sample(a+1,b+1),x-a),y-b)/255-.50;
}
class Batch {
 constructor(name,map=''){this.name=name;this.map=map;this.p=[];this.uv=[];this.c=[];this.i=[];this.seams=[];}
 get count(){return this.p.length/3}
 add(v,u,t,r,g,b){this.p.push(v.x,v.y,v.z);this.uv.push(u,t);this.c.push(r,g,b)}
 quad(a,b,c,d){this.i.push(a,b,c,b,d,c)}
 done(group) {
   if(!this.p.length)return;
   const geo=new T.BufferGeometry();
   for(const [key,ar,n] of [['position',this.p,3],['uv',this.uv,2],['color',this.c,3]])geo.setAttribute(key,new T.Float32BufferAttribute(ar,n));
   geo.setIndex(this.i);geo.computeVertexNormals();
   const n=geo.attributes.normal, v=V(),v2=V();
   for(const [a,b] of this.seams){
    v.fromBufferAttribute(n,a).add(v2.fromBufferAttribute(n,b)).normalize();
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z);
   }
   for(let i=0;i<n.count;i++) if(n.getX(i)===0&&n.getY(i)===0&&n.getZ(i)===0)n.setY(i,1);
   geo.computeBoundingSphere();
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.89}));
   mesh.name=this.name;mesh.userData.map=this.map;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
   this.p=this.c=this.uv=this.i=this.seams=null;
 }
}
export function makeOak(){
 let seed=381208;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const R=(a,b)=>mix(a,b,rnd());
 const unit=()=>{let a=tau*rnd(),y=R(-1,1),x=sqrt(1-y*y);return V(x*cos(a),y,x*sin(a))};
 const oak=new T.Group();oak.name='Quercus robur';
 const trunk=new Batch('Stamm und Wurzelfuß','bark'), roots=new Batch('Wurzelanläufe','bark'), boughs=new Batch('Kronengerüst','bark'),twigs=new Batch('Äste und Zweige','bark'),fine=new Batch('Junge Triebe','bark'), collar=new Batch('Überwallung','bark'),scar=new Batch('Alte Schnittfläche','scar'),moss=new Batch('Moospolster','moss'), leaves=new Batch('Eichenblätter','leaf'), sprays=new Batch('Laubzweige','twig'), buds=new Batch('Knospen');
 const groups=[trunk,roots,boughs,twigs,fine,collar,scar,moss,leaves,sprays,buds];
 const spokes=[-.13,.58,1.08,1.72,2.50,3.15,3.98,4.59,5.25];
 // A continuous tangent frame follows each crooked bough. The bark's height field
 // is sampled in the very same UV coordinates as its normal and color layers.
 function limb(batch,nodes,around=12,steps=12,style='arm',mossy=false){
   const ps=nodes.map(q=>V(...q)),curve=new T.CatmullRomCurve3(ps,false,'centripetal');
   const axis=curve.getTangent(0),N=(Math.abs(axis.z)>.92?V(1,0,0):front.clone());
   N.addScaledVector(axis,-N.dot(axis)).normalize();
   let prev=ps[0],distance=0;
   const theta0=R(0,tau),full=batch===trunk,root=style==='root';
   const uScale=full?3:Math.max(1,Math.round(nodes[0][3]*tau/1.53)),ustart=R(.01,.9),vstart=R(.03,.89);
   const vScale=full?.46:clamp(.65,4.2,1.15/(.27+nodes[0][3]*1.8));
   const phase=R(0,8),stride=around+1;
   let dark=R(.78,1.07);
   const sections=[];
   for(let j=0;j<=steps;j++){
     let t=j/steps,pos=curve.getPoint(t),tangent=curve.getTangent(t);
     let q=t*(nodes.length-1),lo=min(nodes.length-2,Math.floor(q));
     let r=mix(nodes[lo][3],nodes[lo+1][3],q-lo);
     distance+=prev.distanceTo(pos);prev=pos;
     N.addScaledVector(tangent,-N.dot(tangent)).normalize();
     const B=V().crossVectors(tangent,N).normalize();
     const start=batch.count;
     const row=[];
     for(let i=0;i<=around;i++){
       const f=i/around, ang=f*tau+(full?PI:theta0);
       let direction=N.clone().multiplyScalar(cos(ang)).addScaledVector(B,sin(ang));
       const along=phase+distance*.78, theta=ang+.048*sin(along+ang*3)+.024*cos(2*along-ang*4);
       const u=ustart+uScale*(f+.006*sin(ang*3+along)+.005*sin(ang*6-along*.35));
       const v=vstart+distance*vScale+.013*sin(ang*3+along*.74);
       let bulge=.049*sin(3*theta+phase)+.032*sin(7*theta+phase+distance*.41)+.018*sin(12*theta+along*.36)+.012*sin(18*theta+phase+along*.47);
       let flare=0;
       if(full){
         for(const a of spokes)flare+=exp(-22*(1-cos(a-theta)))*.34*exp(-max(pos.y,0)*1.25);
         bulge+=.028*sin(6*theta+pos.y*.95)+.011*sin(theta*29+pos.y*1.6)+.006*sin(theta*41+sin(pos.y)*1.1);
       }
       let relief=around>15?hgt(u,v):0;
       const rad=r*(1+bulge)+flare+relief*min(.084,r*.185);
       let p=pos.clone().addScaledVector(direction,rad);
       if(root) p.y+=direction.y*rad*.14;
       if(root && around>=36){
         const reliefPatch=field(p,4.4)*.026+field(p,13)*.013;
         p.addScaledVector(direction,reliefPatch);
       }
       let k=dark*(.99+1.35*bulge+relief*.89);
       if(root && around<30)k*=.69;
       if(around>16 && !full && !root && style!=='young')k*=.77+.22*clamp(0,1,distance*1.03);
       if(around>12)k*=1+.18*field(p,2.26)+.067*field(p,6.42);
       if(p.y<1.6)k*=.59+.40*clamp(0,1,p.y*1.17);
       if(style==='young') batch.add(p,u,v,.86*k,.86*k,.67*k);
       else batch.add(p,u,v,k*.73,k*.754,k*.90);
       if(mossy){
         const bias=full?.48-max(p.y,0)*.475:root?-.18:-.19;
         let value=bias+direction.y*.5+field(p,2.74)*.79+.41*field(p,8.4)+.2*field(p,28.2);
         let m=-1;
         if(value>-.42&&p.y>-.10){
           const mp=p.clone().addScaledVector(direction,clamp(-.032,.023,.048*(value-.18)+.017*field(p,24)+.011*field(p,47)));
           let tone=(.65+value*.51)*(1+.44*field(p,16)+.21*field(p,51));
           m=moss.count;moss.add(mp,u*2.35,v*2.32,tone*.69,tone*.62,tone*.54);
         }
         row.push(m);
       }
       if(j&&i){
         const a=start+i-stride-1;batch.quad(a,a+1,a+stride,a+stride+1);
         if(mossy){
           let prev=sections[j-1];const a=prev[i-1],b=prev[i],c=row[i-1],d=row[i];
           if(min(a,b,c)>=0)moss.i.push(a,b,c);if(min(b,d,c)>=0)moss.i.push(b,d,c);
         }
       }
     }
     if(mossy)sections.push(row);
     batch.seams.push([start,start+around]);
   }
   const end=batch.count-1-around;
   for(let i=1;i<around-1;i++)batch.i.push(end,end+i,end+i+1);
   return curve;
 }
 const stem=limb(trunk,[[0,-.24,0,1.36],[-.018,.12,0,1.24],[.035,.52,-.04,1.085],[.06,1.12,-.07,.966],[.025,1.94,-.045,.90],[-.068,2.84,-.032,.834],[-.098,3.39,-.048,.81],[-.152,4.20,-.025,.79],[-.219,4.84,.045,.821],[-.165,5.25,.04,.78],[-.1,5.9,-.055,.61],[-.17,6.63,-.23,.42],[-.45,7.53,-.42,.235]],196,179,'stem',true);
 for(let i=0;i<spokes.length;i++){
   let a=spokes[i],r=R(.82,1.16),s=R(.72,1.11);
   const at=(d,y,turn,radius)=>[sin(a+turn)*d,y,cos(a+turn)*d,radius];
   const bend=R(-.12,.12);
   const road=[at(.51,1.24*s,.04,.49*r),at(.91,.82*s,0,.444*r),at(1.24,.40*s,0,.402*r),at(1.67,.165*s,bend,.333*r),at(1.71+.55*s,.055,bend*1.1,.245*r),at(1.79+1.11*s,-.013,bend*.56,.18*r),at(1.86+1.81*s,-.061,bend-.05,.104*r),at(1.9+2.42*s,-.124,bend-.17,.048)];
   const root=limb(roots,road,48,53,'root',true);
   for(let b=0;b<3;b++){
     let frac=.47+b*.11,side=(b%2?1:-1)*R(.24,.44);
     let p=root.getPoint(frac),length=p.length();
     limb(roots,[[p.x,p.y-.036,p.z,.124*r],at(length+.44,-.006,bend+.46*side,.095*r),at(length+R(.81,1.31),-.022,bend+side,.066),at(length+R(1.5,2.1),-.091,bend+side*.7,.024 )],16,12,'root');
   }
 }
 // Eccentric old pruning wound. The folded cambial rim curves into the cut.
 const dir=V(.25,.113,.961).normalize(),uAxis=V().crossVectors(up,dir).normalize(),vAxis=V().crossVectors(dir,uAxis);
 const heart=V(-.098,3.35,-.048);
 const wound=(angle,rad,z)=>{
   const a=angle,ragged=1+.06*sin(a*3+1.65)+.03*cos(7*a+.5)+.013*sin(11*a);
   return heart.clone().addScaledVector(dir,z+.019*sin(2*a+.39)*rad*2.3).addScaledVector(uAxis,rad*ragged*(cos(a)+.11*sin(a))).addScaledVector(vAxis,rad*ragged*sin(a)*1.28);
 };
 let ring=[[.52,.493],[.456,.73],[.383,.877],[.348,.962],[.31,1.009],[.264,1.026],[.235,1.023],[.212,1.002],[.206,.966],[.22,.930]];
 for(let j=0;j<ring.length;j++){
  const [radius,d]=ring[j],start=collar.count;
  for(let i=0;i<=80;i++){
   const a=i/80*tau,q=wound(a,radius,d+.009*sin(18*a));
   let k=[.44,.72,.83,.97,.99,.96,.93,.68,.39,.25][j];
   collar.add(q,i/80*2,.18+j*.048,k*.82,k*.843,k*.92);
   if(j&&i){let h=start-82+i;collar.quad(h,h+1,h+81,h+82)}
  }
  collar.seams.push([start,start+80]);
 }
 scar.add(wound(0,0,.957),.5,.5,.75,.73,.68);
 for(let j=1;j<=16;j++){
   let t=j/16;
   for(let i=0;i<=80;i++){
    let a=i/80*tau,q=wound(a,.224*t,.955+.002*sin(6*t)-.008*t*t),k=.92-.52*pow(t,8);
    let b=scar.count;scar.add(q,.5+.483*t*cos(a),.5+.483*t*sin(a),k,k*.98,k*.945);
    if(i&&j===1)scar.i.push(0,b-1,b);
    else if(i)scar.quad(b-82,b-1,b-81,b);
   }
 }
 // A curved leaflet is fixed at its own petiole in object space. Its surface
 // bends across the midrib as well as along the vein. No camera-facing sprites.
 function lamina(p,d,n,size,batch,hero=false,tonality=1) {
   const single=batch===leaves;
   const cols=hero?12:single?4:2,rows=hero?18:single?5:2;
   let a=d.clone().normalize(),b=V().crossVectors(a,n);
   if(b.lengthSq()<.0001)b=V(1,0,0);
   b.normalize();const z=V().crossVectors(b,a).normalize();
   let width=(single?R(.60,.71):R(.91,1.10)),bow=R(.075,.21),sweep=R(-.12,.12),twist=R(-.3,.3);
   let bright=R(.72,1.06)*tonality,red=bright*R(.74,1.07),blue=bright*R(.70,1.12);
   let start=batch.count;
   for(let j=0;j<=rows;j++){
     let t=j/rows;
     for(let i=0;i<=cols;i++){
       let s=i/cols,u=s-.5;
       let pt=p.clone().addScaledVector(a,size*(t-.013)).addScaledVector(b,size*(width*(u+.021)+sweep*t*t)).addScaledVector(z,size*(bow*t*(1-t)*2.65+twist*u*t-(single?.22:.35)*u*u+.025*sin(3*PI*t)*u));
       let glow=.68+.34*t+.13*Math.abs(u);
       if(hero&&tonality>1.3)batch.add(pt,s,t,1,1,.65*glow);
       else batch.add(pt,s,t,red*glow,bright*glow,blue*glow);
       if(i&&j){let o=batch.count-1-cols-2;batch.quad(o,o+1,o+cols+1,o+cols+2)}
     }
   }
 }
 const asNode=(p,r)=>[p.x,p.y,p.z,r];
 const vec=(a,l,y=0)=>V(sin(a)*l,y,cos(a)*l);
 function sprout(p,tangent,length,tint) {
    for(let i=0;i<4;i++){
     let a=tau*i/4+R(-.6,.6);
     let v=vec(a,R(.41,.9),R(-.52,.62)).addScaledVector(tangent,.8).normalize();
     lamina(p,v,unit(),length*R(.7,1.1),sprays,false,tint);
    }
 }
 // The scaffold curves naturally to either side of the ascent.
 function avoid(p,limit=1){
    if(p.z<.52||p.z>5.8)return p;
    const dx=p.x-.45, r=Math.hypot(dx,p.z-.52);
    const angle=Math.atan2(Math.abs(dx),p.z-.52);
    const open=limit*(.98-.4*clamp(0,1,(p.y-9)/4.3))*(1-clamp(0,1,(r-3.5)/2.3));
    if(angle<open){
      p.x=.45+Math.sign(dx)*r*sin(open);
      p.z=.52+r*cos(open);
    }
    return p;
 }
 function corridor(q) {
   const a=clamp(0,1,(q.y-8.5)/4.4);
   return q.z>.30+1.94*a && q.z<5.55 && Math.abs(q.x-.48)<2.06-a*.84;
 }
 function cap(p){
   let r=Math.hypot(p.x,p.z);
   if(r>8.85){p.x*=8.85/r;p.z*=8.85/r}
   let top=14.12-.047*r*r-.00023*r**4+.52*sin(.75*p.x-.21*p.z)*cos(.6*p.z);
   if(p.y>top)p.y=top+R(-.38,.46);
   if(p.y<4.2)p.y=R(4.35,5.23);
   return p;
 }
 // Successive bifurcations; stout ascending scaffold limbs carry lighter,
 // crooked secondary boughs and fine outward fans.
 function fan(origin,tip,rad,tier,lightness=1){
    const dist=tip.distanceTo(origin),direction=tip.clone().sub(origin).normalize();
    if(dist<.085||corridor(tip)||corridor(origin.clone().lerp(tip,.5))||dist>5.5)return;
    const early=origin.clone().lerp(tip,.33).addScaledVector(unit(),.105*dist);
    const late=origin.clone().lerp(tip,.72).addScaledVector(unit(),.105*dist);
    early.y-=.088*dist;late.y-=.019*dist;
    const curve=limb(twigs,[asNode(origin,rad),asNode(early,rad*.81),asNode(late,rad*.48),asNode(tip,rad*.21)],tier>1?8:5,tier>1?7:4);
    if(tier===1){
      let brightness=clamp(.36,1.34,.66+.087*(tip.y-8)+R(-.23,.23))*lightness;
      sprout(tip,direction,R(.45,.82),brightness);
      const side=curve.getPoint(.58);
      let lateral=unit();lateral.y*=.63;
      lamina(side,lateral,unit(),R(.41,.7),sprays,false,brightness*.8);
      return;
    }
    let splits=tier>2?4:5;
    for(let n=0;n<splits;n++){
      const t=n===0?1:R(.18,.95),a=curve.getPoint(t);
      let ray=direction.clone().multiplyScalar(n===0?1.08:.53).addScaledVector(unit(),n===0?.45:1.01);
      ray.y+=.23;
      const b=cap(a.clone().addScaledVector(ray.normalize(),dist*R(.45,.83)));
      fan(a,b,rad*R(.365,.57),tier-1,lightness);
    }
 }
 function populate(c,radius,radial=1,number=6){
    for(let i=0;i<number;i++){
      const t=i===0?1:R(.37,.96),o=c.getPoint(t);
      const ray=c.getTangent(t).multiplyScalar(i===0?1.05:.39).addScaledVector(unit(),i===0?.4:1.0);ray.y+=.46;
      const reach=R(1.34,2.34)*radial;
      const b=avoid(cap(o.clone().addScaledVector(ray.normalize(),reach)));
      fan(o,b,Math.min(radius*.74,R(.067,.119)),3);
    }
 }
 // The front leader is the actual branch travelled by the camera.
 const leader=limb(boughs,[[-.16,4.76,.08,.56],[.124,5.40,.41,.534],[.64,6.20,.85,.474],[.955,6.88,1.178,.386],[.83,7.44,1.51,.334],[.483,8.06,1.72,.301],[.38,8.51,1.89,.242],[.184,9.12,2.13,.205],[-.085,9.74,2.26,.179],[.065,10.28,2.455,.156],[.393,10.92,2.626,.135],[.665,11.38,2.796,.118],[.565,11.87,2.89,.089],[.372,12.26,3.012,.071],[.49,12.64,3.10,.052],[.616,12.91,3.186,.042],[.45,13.31,3.265,.032],[.381,13.64,3.215,.024],[.495,13.875,3.31,.016]],48,136,'arm',true);
 const fork=limb(boughs,[[.53,7.96,1.70,.264],[.88,8.315,1.82,.235],[1.365,8.66,1.88,.18],[2.28,8.86,1.93,.137],[3.1,9.56,2.31,.095],[3.62,10.08,2.45,.061],[4.28,10.25,2.29,.032]],40,54,'arm',true);
 const fork2=limb(boughs,[[.90,6.76,1.107,.306],[1.36,7.09,1.03,.282],[2.26,7.42,.84,.244],[3.1,7.9,.97,.178],[3.65,8.57,.96,.138],[4.48,8.9,.73,.081]],24,28);
 const back=limb(boughs,[[-.3,6.23,-.224,.429],[-.53,7.53,-.42,.32],[-.34,8.29,-.53,.277],[-.64,9.27,-.55,.208],[-.25,10.1,-.28,.181],[-.14,11.0,.04,.122],[-.43,11.77,.066,.081],[-.36,12.51,.313,.045]],22,39);
 const older=[fork,fork2,back];
 const sk=[];
 // Azimuth, height on trunk, radius, horizontal reach, tip height, bend.
 const skeleton=[
   [-1.22,4.28,.435,6.26,6.43,.34],[1.645,4.69,.448,6.74,6.71,.32],[3.11,4.78,.41,6.1,6.17,-.33],
   [-2.26,5.03,.39,6.40,8.23,.31],[-.69,5.19,.408,5.72,7.66,-.28],[2.35,5.32,.405,6.20,8.51,-.22],
   [.83,5.73,.315,6.51,7.35,.17],[-1.53,5.61,.388,5.31,10.4,-.17],[2.95,6.10,.303,4.55,10.92,.17],
   [.32,5.9,.261,6.86,7.35,.63],[-.14,5.54,.254,6.73,7.75,-.68],
   [1.73,6.17,.315,5.34,10.37,.32],[-.78,6.75,.302,4.13,11.16,-.33],[-2.15,7.11,.26,4.2,11.72,.43],
   [2.26,7.53,.239,4.08,12.31,-.23],[.98,7.66,.214,3.7,11.6,.245],[-1.53,8.27,.191,2.49,12.37,-.29],
   [2.93,8.91,.182,2.32,12.96,.28],[-.43,9.45,.154,2.43,12.49,-.4],[1.08,9.6,.16,2.73,12.45,.52]
 ];
 for(const [a,y,r,len,end,bend] of skeleton){
    const v=y<6.45?V(-.16,y,-.04):back.getPoint(clamp(0,1,(y-6.23)/6.44));
    v.y=y;
    const nodes=[asNode(v,r*1.14)];
    for(let i=1;i<=8;i++){
      const t=i/8;
      let p=v.clone().add(vec(a+bend*sin(t*PI)+R(-.055,.055),len*pow(t,1.24),mix(0,end-y,pow(t,.84))+R(-.19,.19)+.34*sin(t*PI*2)));
      if(i<2&&end<9)p.y+=.12;
      if(i>1)p=avoid(p,.92);
      nodes.push(asNode(p,r*(1.015-.84*t)*R(.96,1.055)));
    }
    const c=limb(boughs,nodes, r>.28?19:13,23,'arm',r>.31);
    sk.push(c);
 }
 for(let i=0;i<sk.length;i++){
    const c=sk[i];populate(c,.17,i<14?1:.864,i<14?6:5);
    // Secondary low boughs diverge between trunk and crown.
    if(i<15){
     const t=R(.23,.48),origin=c.getPoint(t),a=skeleton[i][0]+R(.34,1.22)*(i%2?-1:1);
     let tip=avoid(cap(origin.clone().add(vec(a,R(2.4,3.88),R(1.23,3.42)))));
     fan(origin,tip,R(.097,.168),3);
    }
 }
 for(const c of older)populate(c,.12,.8,4);
 // Close secondary branches flanking the ascent
 for(let k=0;k<11;k++){
   let t=.26+.053*k,o=leader.getPoint(t);
   let sign=k%2?-1:1;
   let p=o.clone().add(V(sign*R(.43,.84),R(.25,.68),R(-.39,.14)));
   let b=o.clone().add(V(sign*R(1.27,2.1),R(.66,1.68),R(-.81,.16)));
   let r=mix(.119,.034,k/10);
   let c=limb(twigs,[asNode(o,r),asNode(p,r*.76),asNode(p.clone().lerp(b,.62).addScaledVector(unit(),.17),r*.44),asNode(b,r*.24)],11,13);
   fan(b,b.clone().add(V(sign*R(.74,1.15),R(.2,.8),-.2)),r*.3,2);
   for(let m=0;m<3;m++){
      let origin=c.getPoint(R(.37,.9));
      let v=V(sign*R(.43,.95),R(.05,.71),R(-.5,.1));
      let delta=origin.clone().add(v);
      const mid=origin.clone().lerp(delta,.5).add(V(sign*.041,-.052,.049));
      limb(fine,[asNode(origin,r*.21),asNode(mid,r*.13),asNode(delta,r*.059)],7,5,'young');
      sprout(delta,v.normalize(),R(.34,.55),.91);
   }
 }
 // Individually cupped leaves, a twig carrying axillary buds and a terminal flush.
 function knot(o,d,r){
   const b=d.clone().normalize(),p=o.clone().addScaledVector(b,r);
   limb(buds,[asNode(o,r*.37),asNode(p,r*.86),asNode(o.clone().addScaledVector(b,r*2.85),r*.12)],7,4,'young');
 }
 function twigDetail(o,p,rad,count){
    const mid=o.clone().lerp(p,.54).add(V(R(-.105,.105),.07,R(-.12,.04)));
    const c=limb(fine,[asNode(o,rad),asNode(mid,rad*.66),asNode(p,.0025)],8,8,'young');
    for(let i=0;i<count;i++){
       let u=.18+i*.81/count,center=c.getPoint(u),a=i*2.4+o.y*6;
       let tend=vec(a,R(.62,1.3),R(-.15,.88)).addScaledVector(c.getTangent(u),.57).normalize();
       lamina(center,tend,unit().add(V(0,.37,.45)),R(.109,.201),leaves,false,R(.78,1.15));
    }
    knot(p,c.getTangent(.992),.0042);
 }
 for(let m=0;m<22;m++){
   let f=.673+m*.0147,o=leader.getPoint(f),s=m%2?-1:1;
   let end=o.clone().add(V(s*R(.25,.78),R(.19,.62),R(-.44,.122)));
   let radius=m<8?.026:.014;
   twigDetail(o,end,radius,9);
   for(let j=0;j<4;j++){
     let to=end.clone().add(V(s*R(.086,.456),R(-.13,.37),R(-.237,.193)));
     twigDetail(end,to,.0062,7);
   }
 }
 const shoot=[[.48,13.835,3.291,.017],[.59,14.028,3.344,.013],[.543,14.140,3.386,.009],[.631,14.290,3.405,.007],[.645,14.413,3.398,.006],[.61,14.531,3.46,.0049],[.658,14.663,3.46,.0041],[.671,14.814,3.463,.0031],[.725,14.947,3.485,.002]];
 const s=limb(fine,shoot,14,44,'young');
 const heroStem=V(.591,14.167,3.443);
 limb(fine,[[.542,14.137,3.386,.0045],asNode(heroStem,.0026)],8,4,'young');
 const vein=V(.72,.79,.087).normalize();
 lamina(heroStem,vein,V(.075,.073,1),.259,leaves,true,1.41);
 for(let i=0;i<18;i++){
   let t=.025+.054*i,p=s.getPoint(t),a=i*2.34+.3;
   let d=vec(a,1,R(.23,1.08));
   if(t>.136&&t<.49){d.z=-.57;d.x=-Math.abs(d.x)-.24}
   d.normalize();
   const n=V(R(-.65,.58),R(-.2,.7),.93);
   lamina(p,d,n,R(.11,.178)*(1-.38*t),leaves,true,t>.77?1.52:1.04);
   knot(p,d,.0041);
 }
 const top=s.getPoint(1);
 for(let b=0;b<4;b++){
   let a=b*1.93;
   let d=b===3?V(.13,1,.045):vec(a,1,R(.2,.82)).normalize();
   lamina(top,d,front,.086,leaves,true,1.62);knot(top,d,.003);
 }
 for(const batch of groups)batch.done(oak);
 return oak;
}

import * as T from 'three';
import { ImprovedNoise } from 'three/examples/jsm/math/ImprovedNoise.js';
import { barkMap, mossMap } from './height.js';

const {sin,cos,PI,exp,sqrt,min,max,pow}=Math, tau=PI*2;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), up=V(0,1,0),front=V(0,0,1);
const clamp=(a,b,x)=>min(b,max(a,x)), mix=(a,b,t)=>a+(b-a)*t;
const noise=new ImprovedNoise();
const field=(p,k)=>noise.noise(p.x*k+.7,p.y*k+19.2,p.z*k+3.1);
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
function hgt(u,v,heights=barkMap){
 const x=(u-Math.floor(u))*512,y=(Math.ceil(v)-v)*512;
 const sample=(a,b)=>heights[(a%512)+512*(b%512)];
 let a=x|0,b=y|0;
 return mix(mix(sample(a,b),sample(a+1,b),x-a),mix(sample(a,b+1),sample(a+1,b+1),x-a),y-b)/255-.50;
}
class Batch {
 constructor(name,map=''){this.name=name;this.map=map;this.p=[];this.uv=[];this.c=[];this.i=[];this.seams=[];this.mask=[];this.joints=[];}
 get count(){return this.p.length/3}
 add(v,u,t,r,g,b){this.mask.push(-1);this.p.push(v.x,v.y,v.z);this.uv.push(u,t);this.c.push(r,g,b)}
 quad(a,b,c,d){this.i.push(a,b,c,b,d,c)}
 done(group) {
   if(!this.p.length)return;
   const geo=new T.BufferGeometry();
   for(const [key,ar,n] of [['position',this.p,3],['uv',this.uv,2],['color',this.c,3]])geo.setAttribute(key,new T.Float32BufferAttribute(ar,n));
   if(this.map==='bark'||this.map==='moss')geo.setAttribute('patina',new T.Float32BufferAttribute(this.mask,1));
   geo.setIndex(this.i);geo.computeVertexNormals();
   const n=geo.attributes.normal, v=V(),v2=V();
   for(const [i,target,amount] of this.joints){
     v.fromBufferAttribute(n,i).lerp(target,amount).normalize();
     n.setXYZ(i,v.x,v.y,v.z);
   }
   for(const [a,b] of this.seams){
    v.fromBufferAttribute(n,a).add(v2.fromBufferAttribute(n,b)).normalize();
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z);
   }
   for(let i=0;i<n.count;i++) if(n.getX(i)===0&&n.getY(i)===0&&n.getZ(i)===0)n.setY(i,1);
   geo.computeBoundingSphere();
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.89}));
   mesh.name=this.name;mesh.userData.map=this.map;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);
   this.p=this.c=this.uv=this.i=this.seams=this.mask=this.joints=null;
 }
}
export function makeOak(){
 let seed=381208;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const R=(a,b)=>mix(a,b,rnd());
 const unit=()=>{let a=tau*rnd(),y=R(-1,1),x=sqrt(1-y*y);return V(x*cos(a),y,x*sin(a))};
 const oak=new T.Group();oak.name='Quercus robur';
 const trunk=new Batch('Stamm und Wurzelfuß','bark'), roots=new Batch('Wurzelanläufe','bark'), boughs=new Batch('Kronengerüst','bark'),twigs=new Batch('Äste und Zweige','bark'),fine=new Batch('Junge Triebe','bark'), collar=new Batch('Überwallung','bark'),scar=new Batch('Alte Schnittfläche','scar'),moss=new Batch('Moospolster','moss'), leaves=new Batch('Eichenblätter','leaf'), sprays=new Batch('Laubzweige','twig'), buds=new Batch('Knospen und Mooskapseln');
 const groups=[trunk,roots,boughs,twigs,fine,collar,scar,moss,leaves,sprays,buds];
 const spokes=[-.13,.58,1.08,1.72,2.50,3.15,3.98,4.59,5.25];
 // Each carrier records rings of real radii. Project the base of its new
 // limb onto that surface and sweep a curved root collar along the bark.
 function foot(parent,node){
   if(!parent||!parent.rings)return;
   const rings=parent.rings;
   let nearest=0,mind=Infinity;
   const anchor=V(...node);
   for(let j=0;j<rings.length;j++){
     const d=rings[j].c.distanceToSquared(anchor);
     if(d<mind){nearest=j;mind=d}
   }
   const lo=max(0,nearest-1), hi=min(nearest+1,rings.length-1);
   const C=rings[nearest], axis=rings[hi].c.clone().sub(rings[lo].c).normalize();
   return {C,axis,rings,nearest,maxDist:3.1*(C.radius+node[3]),r:node[3]};
 }
 function blendFoot(p,outward,foot,scale,root){
   const {C,axis,rings,nearest,r}=foot;
   const axial=p.clone().sub(C.c).dot(axis);
   // Locate the nearest section locally. Each parent bends in three dimensions.
   let j=nearest;
   const step=axial<0?-1:1;
   let da=axis.dot(rings[j].c)-axis.dot(p);
   while(j+step>=0 && j+step<rings.length && da*step<0){
     const next=axis.dot(rings[j+step].c)-axis.dot(p);
     if(Math.abs(next)>Math.abs(da))break;
     j+=step;da=next;
   }
   const ref=rings[j],v=p.clone().sub(ref.c);
   const t=v.dot(ref.axis), N=v.addScaledVector(ref.axis,-t);
   let dist=N.length();
   if(dist<1e-5)return;
   N.divideScalar(dist);
   const profile=(ring)=>{
     const q=Math.atan2(N.dot(ring.B),N.dot(ring.N))-ring.az;
     const a=((q/tau)%1+1)%1*ring.n, k=Math.floor(a);
     return mix(ring.outer[k],ring.outer[k+1],a-k);
   };
   const adj=rings[clamp(0,rings.length-1,j+(t<0?-1:1))];
   const rad=mix(profile(ref),profile(adj),min(1,Math.abs(t)/max(.001,adj.c.distanceTo(ref.c))));
   const d=dist-rad;
   // Collar runs further down the underside. Its short upper ridge forms
   // the crease in the crotch and the lower shoulder fans out into the parent.
   const length=min(.49*rad,.67*r)*scale;
   if(d<-.72*length||d>1.3*length||length<.001)return;
   const proj=outward.dot(N);
   let along=outward.clone().addScaledVector(N,-proj);
   const a=along.length(); if(a<.11)return;
   along.divideScalar(a);
   const weight=clamp(0,1,1-d/length);
   const radius=length*(root?.72:.69-.32*along.y)*smooth(-.71,-.18,d/length);
   const spread=radius*weight*weight;
   const depth=d<0?d*.54:d*(1-.83*weight*weight);
   p.addScaledVector(along,spread).addScaledVector(N,depth-d-spread*spread/(2*rad));
   return {normal:N,amount:(1-smooth(-.04,.81,d/length))*.94,edge:Math.exp(-((d/length-.18)**2)*14)};
 }
 // Tiny asymmetric rosettes decorate the cushions where they catch the light.
 // This independent sequence leaves the branching pattern unchanged.
 let weedSeed=7187;
 function pick(){weedSeed=(Math.imul(weedSeed,1664525)+1013904223)>>>0;return weedSeed/4294967296}
 function feather(a,b,c,area){
   const get=(i)=>V().fromArray(moss.p,3*i);
   const A=get(a),B=get(b),C=get(c),AB=B.sub(A),AC=C.sub(A);
   const normal=AB.clone().cross(AC),near=A.z>-.15 && Math.abs(A.x)<2.35;
   const visible=near&&(A.y<1.6||A.y>6.75&&A.y<8.95);
   if(!visible||A.y<.025)return;
   const mass=normal.length()*.5;
   if(!mass)return;
   normal.normalize();
   if(normal.y<-.31||normal.z<-.6)return;
   const density=(A.y<1.6?1470:1950)*clamp(.06,1,area*3.1);
   const howMany=min(4,Math.floor(mass*density+pick()));
   if(!howMany)return;
   const x=AB.normalize(),y=normal.clone().cross(x);
   const P=get(b).sub(A);
   for(let m=0;m<howMany;m++){
     let u=pick(),v=pick();if(u+v>1){u=1-u;v=1-v}
     const pos=A.clone().addScaledVector(P,u).addScaledVector(AC,v).addScaledVector(normal,-.0017);
     const size=.004+.009*pick()+.005*area,phase=pick()*tau;
     const shade=.81+.57*pick(),texu=moss.uv[2*a],texv=moss.uv[2*a+1];
     if(A.y<1.38 && normal.y>-.11 && field(pos,5.32)>.25 && pick()>.74){
       const ht=.018+pick()*.024;
       const d=normal.clone().multiplyScalar(.48).addScaledVector(up,.77).normalize();
       const end=pos.clone().addScaledVector(d,ht).addScaledVector(x,ht*.27);
       const P=V().crossVectors(d,front).normalize(),Q=V().crossVectors(d,P);
       const tip=end.clone().addScaledVector(d,.005).addScaledVector(x,.004);
       const originIndex=buds.count;
       for(const [where,r,color] of [[pos,.00064,[.32,.19,.071]],[end,.00039,[.73,.39,.11]],[end.clone().lerp(tip,.5),.00156,[.79,.49,.18]],[tip,.0004,[.85,.56,.14]]]){

         for(let l=0;l<4;l++){
           const phi=tau*l/4;
           const pos=where.clone().addScaledVector(P,r*cos(phi)).addScaledVector(Q,r*sin(phi));
           buds.add(pos,0,0,...color);
         }
         if(buds.count>originIndex+4){
           const hi=buds.count-4;
           for(let l=0;l<4;l++)buds.quad(hi-4+l,hi-4+(l+1)%4,hi+l,hi+(l+1)%4);
         }
       }
     }
     for(let k=0;k<4;k++){
       const angle=phase+k*2.399, reach=size*(.35+.47*pick()),w=size*(.08+.085*pick());
       const ray=x.clone().multiplyScalar(cos(angle)).addScaledVector(y,sin(angle));
       const side=x.clone().multiplyScalar(-sin(angle)).addScaledVector(y,cos(angle));
       const tip=pos.clone().addScaledVector(normal,size*(.48+.65*pick())).addScaledVector(ray,reach);
       tip.y+=size*.24;
       const start=moss.count,mid=pos.clone().lerp(tip,.5).addScaledVector(normal,.0027);
       moss.add(pos,texu,texv,.34,.36,.19);
       moss.add(mid.clone().addScaledVector(side,-w),texu+.002,texv+.003,shade*.82,shade*.92,shade*.45);
       moss.add(mid.clone().addScaledVector(side,w),texu+.005,texv+.003,shade*.82,shade*.92,shade*.45);
       moss.add(tip,texu+.003,texv+.009,shade*1.41,shade*1.29,shade*.75);
       moss.quad(start,start+1,start+2,start+3);
     }
   }
 }
 function mossFace(a,b,c){
   if(a<0||b<0||c<0)return;
   const mask=(moss.mask[a]+moss.mask[b]+moss.mask[c])/3;
   moss.i.push(a,b,c);
   if(mask>.02)feather(a,b,c,mask);
 }
 // A continuous tangent frame follows each crooked bough. The bark's height field
 // is sampled in the very same UV coordinates as its normal and color layers.
 function limb(batch,nodes,around=12,steps=12,style='arm',mossy=false,parent=null){
   const joint=foot(parent,nodes[0]);
   const ps=nodes.map(q=>V(...q)),curve=new T.CatmullRomCurve3(ps,false,'centripetal');
   const axis=curve.getTangent(0),N=(Math.abs(axis.z)>.92?V(1,0,0):front.clone());
   N.addScaledVector(axis,-N.dot(axis)).normalize();
   let prev=ps[0],distance=0,vFlow=0;
   if(around>=13||around>=8&&style!=='young')curve.rings=[];
   const theta0=R(0,tau),full=batch===trunk,root=style==='root';
   const uScale=full?3:Math.max(1,Math.round(nodes[0][3]*tau/1.53)),ustart=R(.01,.9),vstart=R(.03,.89);
   const vScale=full?.46:clamp(.57,3.8,.89/(.36+nodes[0][3]*1.86));
   const phase=R(0,8),stride=around+1;
   let dark=R(.81,1.045);
   const sections=[];
   for(let j=0;j<=steps;j++){
     let t=j/steps,pos=curve.getPoint(t),tangent=curve.getTangent(t);
     let q=t*(nodes.length-1),lo=min(nodes.length-2,Math.floor(q));
     const x=q-lo, r0=nodes[lo][3],r1=nodes[lo+1][3];
     const m0=(r1-nodes[max(lo-1,0)][3])*.5,m1=(nodes[min(lo+2,nodes.length-1)][3]-r0)*.5;
     const r=mix(r0,r1,x*x*(3-2*x))+x*(1-x)*((1-x)*m0-x*m1);
     const segment=prev.distanceTo(pos);
     distance+=segment;prev=pos;
     // Keep the length of one bark repeat proportional to the circumference
     // instead of stretching it over the thinning extremities.
     const axial=full?vScale:clamp(.53,24,.87*uScale/(tau*r));
     vFlow+=segment*axial;
     N.addScaledVector(tangent,-N.dot(tangent)).normalize();
     const B=V().crossVectors(tangent,N).normalize();
     const start=batch.count;
     const row=[];
     const shell=curve.rings?{c:pos,N:N.clone(),B,axis:tangent,radius:r,outer:[],az:full?PI:theta0,n:around}:null;
     for(let i=0;i<=around;i++){
       const f=i/around, ang=f*tau+(full?PI:theta0);
       let direction=N.clone().multiplyScalar(cos(ang)).addScaledVector(B,sin(ang));
       const along=phase+distance*.78, theta=ang+.048*sin(along+ang*3)+.024*cos(2*along-ang*4);
       const u=ustart+uScale*(f+.009*sin(ang*3+along)+.006*sin(ang*6-along*.35)+.003*sin(ang*8+along*1.23));
       const v=vstart+vFlow+.013*sin(ang*3+along*.74);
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
       const roll=joint&&distance<joint.maxDist?blendFoot(p,direction,joint,root?1.17:1,root):null;
       if(roll)batch.joints.push([batch.count,roll.normal,roll.amount]);
       if(shell)shell.outer.push(p.distanceTo(pos));
       let k=dark*(.99+1.35*bulge+relief*.89);
       if(root && around<30)k*=.69;
       if(roll)k*=1-.13*roll.edge+.10*roll.amount;
       if(around>16 && !full && !root && style!=='young')k*=.77+.22*clamp(0,1,distance*1.03);
       if(around>12)k*=1+.18*field(p,2.26)+.067*field(p,6.42);
       if(p.y<1.6)k*=.59+.40*clamp(0,1,p.y*1.17);
       if(style==='young') batch.add(p,u,v,.84*k,.93*k,.70*k);
       else batch.add(p,u,v,k*.73,k*.754,k*.90);
       if(mossy){
         const lower=clamp(0,1,1.22-p.y*.94);
         const backFacing=clamp(0,1,direction.x*.36-direction.z*.2+.46);
         const basin=Math.exp(-((p.x-.83)**2/.24+(p.y-8.33)**2/.037+(p.z-1.947)**2/.235));
         const furrow=Math.exp(-((p.x-.47)**2/.042+(p.y-8.11)**2/.48+(p.z-1.96)**2/.109));
         const high=full?-.53+.78*lower:root?-.25:-.52+.67*basin+.35*furrow+.29*Math.exp(-((p.y-.51*p.x-7.98)**2/.017+(p.x-.99)**2/.56+(p.z-1.94)**2/.16));
         const slope=direction.y*(root?.57:.62);
         const vu=u*2.46,vv=v*2.46;
         const micro=hgt(vu,vv,mossMap)-.236;
         const base=high+slope+.16*backFacing+.47*field(p,1.9)+.36*field(p,4.45)+.21*field(p,12)+.13*field(p,26.8);
         const mask=base+micro*.64+.12*field(p,58)-.115*relief+.082*field(p,19.5);
         batch.mask[batch.count-1]=mask;
         let m=-1;
         if(mask>-.305 && p.y>-.11){
           const thickness=.027*smooth(-.045,.52,mask)+.008*smooth(.28,.65,mask);
           const tip=clamp(-.03,.047,thickness+micro*.025+.006*field(p,34)+.003*field(p,91)-.005+.065*min(mask,0));
           const mp=p.clone().addScaledVector(direction,tip);
           const light=(.58+.35*clamp(0,1,mask))*(1+.29*field(p,4.36)+.24*field(p,27)+micro*.81);
           m=moss.count;moss.add(mp,vu,vv,light*.97,light*.94,light*.68);
           moss.mask[m]=mask;
         }
         row.push(m);
       }
       if(j&&i){
         const a=start+i-stride-1;batch.quad(a,a+1,a+stride,a+stride+1);
         if(mossy){
           let prev=sections[j-1];const a=prev[i-1],b=prev[i],c=row[i-1],d=row[i];
           mossFace(a,b,c);mossFace(b,d,c);
         }
       }
     }
     if(shell)curve.rings.push(shell);
     if(mossy)sections.push(row);
     batch.seams.push([start,start+around]);
   }
   const end=batch.count-1-around;
   for(let i=1;i<around-1;i++)batch.i.push(end,end+i,end+i+1);
   return curve;
 }
 const stem=limb(trunk,[[0,-.24,0,1.36],[-.018,.12,0,1.24],[.035,.52,-.04,1.085],[.06,1.12,-.07,.966],[.025,1.94,-.045,.90],[-.068,2.84,-.032,.834],[-.098,3.39,-.048,.81],[-.152,4.20,-.025,.79],[-.219,4.84,.045,.821],[-.165,5.25,.04,.78],[-.1,5.9,-.055,.61],[-.17,6.63,-.23,.42],[-.45,7.53,-.42,.235]],232,216,'stem',true);
 for(let i=0;i<spokes.length;i++){
   let a=spokes[i],r=R(.82,1.16),s=R(.72,1.11);
   const at=(d,y,turn,radius)=>[sin(a+turn)*d,y,cos(a+turn)*d,radius];
   const bend=R(-.12,.12);
   const road=[at(.51,1.24*s,.04,.49*r),at(.91,.82*s,0,.444*r),at(1.24,.40*s,0,.402*r),at(1.67,.165*s,bend,.333*r),at(1.71+.55*s,.055,bend*1.1,.245*r),at(1.79+1.11*s,-.013,bend*.56,.18*r),at(1.86+1.81*s,-.061,bend-.05,.104*r),at(1.9+2.42*s,-.124,bend-.17,.048)];
   const root=limb(roots,road,58,66,'root',true,stem);
   for(let b=0;b<3;b++){
     let frac=.47+b*.11,side=(b%2?1:-1)*R(.24,.44);
     let p=root.getPoint(frac),length=p.length();
     limb(roots,[[p.x,p.y-.036,p.z,.124*r],at(length+.44,-.006,bend+.46*side,.095*r),at(length+R(.81,1.31),-.022,bend+side,.066),at(length+R(1.5,2.1),-.091,bend+side*.7,.024 )],16,18,'root',false,root);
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
   if(b.lengthSq()<.0001)b=V().crossVectors(a,Math.abs(a.z)>.9?up:front);
   b.normalize();const z=V().crossVectors(b,a).normalize();
   // Seven draws per surface keep the scaffold independent of leaf detail.
   const width=single?R(.526,.746):R(.89,1.12),bow=R(.051,.155),sweep=R(-.094,.094),twist=R(-.39,.39);
   const bright=R(.76,1.10)*tonality,red=bright*R(.74,1.07),blue=bright*R(.70,1.12);
   const phase=twist*11+width*9, curl=.085+.061*cos(phase);
   // Both textures have a short transparent margin. The middle column follows
   // the opaque midrib from the measured UV at its base towards its tip.
   const baseU=single?.4746:.4833,baseV=single?.013:.011;
   const rib=[];
   for(let j=0;j<=rows;j++){
     let t=j/rows;
     const center=baseU+t*(single?.036:.015);
     const mid=p.clone().addScaledVector(a,size*t).addScaledVector(b,size*sweep*t*t)
       .addScaledVector(z,size*(bow*t*(1-t)*2.5+.029*sin(PI*t*1.7)*t))
       .addScaledVector(up,-size*(single?.038:.065)*t*t);
     rib.push(mid);
     for(let i=0;i<=cols;i++){
       const u=i/cols-.5,tex=single&&sweep<0?-u:u;
       const s=center+tex*(tex<0?2*center:2*(1-center)),v=baseV+t*(1-baseV);
       const edge=Math.abs(u),ripple=single?.026*sin(9*PI*t+phase+u*5)*edge:0;
       const fold=single?-(curl*edge+.23*u*u):-.34*u*u;
       const pt=mid.clone().addScaledVector(b,size*width*u*(1+.05*sin(PI*t+phase)))
         .addScaledVector(z,size*(twist*u*t+fold+ripple));
       let glow=.69+.33*t+.16*edge;
       if(hero&&tonality>1.3)batch.add(pt,s,v,1,1,.65*glow);
       else batch.add(pt,s,v,red*glow,bright*glow,blue*glow);
       if(i&&j){let o=batch.count-1-cols-2;batch.quad(o,o+1,o+cols+1,o+cols+2)}
     }
   }
   // A narrow tapered stem remains visible even edge-on. Interpolation matches
   // the triangular surface at exactly the texture's central column.
   const sides=hero?7:single?4:3,steps=hero?4:1;
   let ring=fine.count;
   for(let k=0;k<=steps;k++){
     const progress=k/steps,t=(hero?.153:single?.105:.21)*progress,ix=Math.floor(t*rows);
     const c=rib[ix].clone().lerp(rib[ix+1],t*rows-ix);
     if(!k)c.addScaledVector(a,-size*.005);
     const r=size*mix(single?.0069:.009,single?.0017:.004,progress);
     for(let i=0;i<sides;i++){
       const angle=tau*i/sides;
       const q=c.clone().addScaledVector(b,r*cos(angle)).addScaledVector(z,-r*sin(angle));
       fine.add(q,.27+.009*cos(angle),.35+t*.17,single?.86:.68,single?1:.63,single?.32:.54);
       if(k){
         const j=(i+1)%sides;
         fine.quad(ring-sides+i,ring-sides+j,ring+i,ring+j);
       }
     }
     ring+=sides;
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
 function fan(origin,tip,rad,tier,lightness=1,source=null,base=.5){
    const dist=tip.distanceTo(origin),direction=tip.clone().sub(origin).normalize();
    if(dist<.085||corridor(tip)||corridor(origin.clone().lerp(tip,.5))||dist>5.5)return;
    const early=origin.clone().lerp(tip,.33).addScaledVector(unit(),.105*dist);
    const late=origin.clone().lerp(tip,.72).addScaledVector(unit(),.105*dist);
    early.y-=.088*dist;late.y-=.019*dist;
    if(source){
      let tang=source.getTangent(base);
      early.lerp(origin.clone().addScaledVector(tang,.31*dist),base===1?.49:.18);
      const ref=source.rings;
      if(ref){
        const parentRadius=ref[Math.round(base*(ref.length-1))].radius;
        rad=min(rad,parentRadius*(base===1?.97:.66));
      }
    }
    const curve=limb(twigs,[asNode(origin,rad),asNode(early,rad*.81),asNode(late,rad*.48),asNode(tip,rad*(tier>1?.37:.16))],tier>1?8:5,tier>1?9:5,'arm',false,tier>1?source:null);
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
      fan(a,b,rad*R(.365,.57),tier-1,lightness,curve,t);
    }
 }
 function populate(c,radius,radial=1,number=6){
    for(let i=0;i<number;i++){
      const t=i===0?1:R(.37,.96),o=c.getPoint(t);
      const ray=c.getTangent(t).multiplyScalar(i===0?1.05:.39).addScaledVector(unit(),i===0?.4:1.0);ray.y+=.46;
      const reach=R(1.34,2.34)*radial;
      const b=avoid(cap(o.clone().addScaledVector(ray.normalize(),reach)));
      fan(o,b,Math.min(radius*.74,R(.067,.119)),3,1,c,t);
    }
 }
 // The front leader is the actual branch travelled by the camera.
 const leader=limb(boughs,[[-.16,4.76,.08,.56],[.124,5.40,.41,.534],[.64,6.20,.85,.474],[.955,6.88,1.178,.386],[.83,7.44,1.51,.334],[.483,8.06,1.72,.301],[.38,8.51,1.89,.242],[.184,9.12,2.13,.205],[-.085,9.74,2.26,.179],[.065,10.28,2.455,.156],[.393,10.92,2.626,.135],[.665,11.38,2.796,.118],[.565,11.87,2.89,.089],[.372,12.26,3.012,.071],[.49,12.64,3.10,.052],[.616,12.91,3.186,.042],[.45,13.31,3.265,.032],[.381,13.64,3.215,.024],[.495,13.875,3.31,.016]],62,198,'arm',true,stem);
 const fork=limb(boughs,[[.53,7.96,1.70,.264],[.88,8.315,1.82,.235],[1.365,8.66,1.88,.18],[2.28,8.86,1.93,.137],[3.1,9.56,2.31,.095],[3.62,10.08,2.45,.061],[4.28,10.25,2.29,.032]],48,75,'arm',true,leader);
 const fork2=limb(boughs,[[.90,6.76,1.107,.306],[1.36,7.09,1.03,.282],[2.26,7.42,.84,.244],[3.1,7.9,.97,.178],[3.65,8.57,.96,.138],[4.48,8.9,.73,.081]],29,43,'arm',true,leader);
 const back=limb(boughs,[[-.3,6.23,-.224,.429],[-.53,7.53,-.42,.32],[-.34,8.29,-.53,.277],[-.64,9.27,-.55,.208],[-.25,10.1,-.28,.181],[-.14,11.0,.04,.122],[-.43,11.77,.066,.081],[-.36,12.51,.313,.045]],22,39,'arm',false,stem);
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
    const c=limb(boughs,nodes, r>.28?24:16,32,'arm',r>.31,y<6.45?stem:back);
    sk.push(c);
 }
 for(let i=0;i<sk.length;i++){
    const c=sk[i];populate(c,.17,i<14?1:.864,i<14?6:5);
    // Secondary low boughs diverge between trunk and crown.
    if(i<15){
     const t=R(.23,.48),origin=c.getPoint(t),a=skeleton[i][0]+R(.34,1.22)*(i%2?-1:1);
     let tip=avoid(cap(origin.clone().add(vec(a,R(2.4,3.88),R(1.23,3.42)))));
     fan(origin,tip,R(.097,.168),3,1,c,t);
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
   let c=limb(twigs,[asNode(o,r),asNode(p,r*.76),asNode(p.clone().lerp(b,.62).addScaledVector(unit(),.17),r*.44),asNode(b,r*.24)],16,24,'arm',false,leader);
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
 function knot(o,d,r,detail=false){
   const b=d.clone().normalize();
   const nodes=[[0,.43],[.85,.94],[1.68,.78],[2.46,.09]].map(([t,w])=>asNode(o.clone().addScaledVector(b,r*t),r*w));
   limb(buds,nodes,detail?8:5,detail?6:3,'young');
 }
 function twigDetail(o,p,axis,rad,count){
    const len=o.distanceTo(p),dir=p.clone().sub(o).normalize();
    const initial=dir.clone().lerp(axis,.37).normalize();
    const a=o.clone().addScaledVector(initial,len*.19);
    const mid=o.clone().lerp(p,.59).addScaledVector(unit(),len*.073);
    mid.y-=len*.055;
    const c=limb(fine,[asNode(o,rad*1.14),asNode(a,rad*.81),asNode(mid,rad*.55),asNode(p,.0021)],rad>.009?10:6,rad>.009?14:9,'young',false,rad>.009?leader:null);
    const start=R(0,tau);
    for(let i=0;i<count;i++){
       const u=.26+.716*pow(i/(count-1),.84)+R(-.019,.019),center=c.getPoint(u),angle=start+i*2.4;
       const tangent=c.getTangent(u);
       const radial=vec(angle,1,R(-.22,.47));
       radial.addScaledVector(tangent,-radial.dot(tangent)).normalize();
       const tend=radial.clone().addScaledVector(tangent,R(.28,.92)).addScaledVector(up,R(.06,.32)).normalize();
       const normal=unit().multiplyScalar(.69).add(V(0,.66,.42));
       lamina(center,tend,normal,R(.105,.18)*(1-.19*u),leaves,false,R(.78,1.21));
    }
    knot(p,c.getTangent(.992),.0032);
    return c;
 }
 for(let m=0;m<22;m++){
   const f=.665+m*.0147,o=leader.getPoint(f),s=m%2?-1:1;
   const extent=1-.46*pow(m/21,2);
   const end=o.clone().addScaledVector(V(s*R(.36,.78),R(.25,.58),R(-.45,.096)),extent);
   const radius=mix(.021,.0085,m/21);
   const branch=twigDetail(o,end,leader.getTangent(f),radius,8);
   for(let j=0;j<4;j++){
     const u=.37+j*.207+R(-.023,.01),base=branch.getPoint(u);
     const ray=V(s*R(.10,.41),R(-.089,.29),R(-.24,.177));
     ray.addScaledVector(branch.getTangent(u),.083);
     const to=base.clone().addScaledVector(ray,extent);
     twigDetail(base,to,branch.getTangent(u),mix(.0068,.0041,u),7);
   }
 }
 const shoot=[asNode(leader.getPoint(.995),.016),[.515,14.016,3.395,.0124],[.544,14.146,3.418,.0091],[.497,14.288,3.402,.0075],[.555,14.417,3.424,.0061],[.61,14.531,3.46,.0049],[.658,14.663,3.46,.0041],[.671,14.814,3.463,.0031],[.725,14.947,3.485,.002]];
 const s=limb(fine,shoot,14,56,'young');
 const origin=s.getPoint(.254),heroStem=V(.592,14.168,3.447),vein=V(.69,.86,.148).normalize();
 const petiole=limb(fine,[asNode(origin,.0039),[.565,14.151,3.439,.0027],asNode(heroStem,.0020)],9,7,'young');
 lamina(heroStem,vein,V(.075,.073,1),.254,leaves,true,1.41);
 knot(petiole.getPoint(.244),s.getTangent(.254).addScaledVector(vein,.36),.0036,true);
 // Staggering the points of emergence avoids a rosette of coincident stems.
 const flush=[
   [.032,-.8,.33,.41,.162],[.086,.86,.27,-.32,.148],[.132,-.46,.59,-.84,.151],
   [.19,-.90,.38,.22,.168],[.226,.62,.22,-.86,.13],[.346,-.92,.17,-.29,.138],
   [.401,-.37,.49,-.93,.129],[.474,-.88,.40,.22,.157],[.521,.91,.58,-.58,.127],
   [.584,-.66,.25,.68,.145],[.616,.84,.29,.15,.13],[.688,-.14,.36,-.92,.121],
   [.731,-.78,.44,.28,.126],[.782,.82,.39,-.56,.108],[.823,.41,.08,.91,.084],
   [.88,-.87,.42,-.22,.092],[.916,.51,.73,-.84,.097],[.949,.97,.45,.06,.113],
   [.968,-.81,.63,.24,.093],[.984,.07,.87,.41,.083]
 ];
 for(const [t,x,y,z,length] of flush){
   const p=s.getPoint(t),d=V(x,y,z).normalize(),axis=s.getTangent(t);
   const v=t*(shoot.length-1),lo=Math.floor(v),base=mix(shoot[lo][3],shoot[lo+1][3],v-lo);
   const lateral=d.clone().addScaledVector(axis,-axis.dot(d)).normalize();
   const n=V(R(-.45,.43),R(.09,.84),.91);
   lamina(p,d,n,length,leaves,true,t>.77?1.52:1.04);
   knot(p.clone().addScaledVector(lateral,.9*base),axis.addScaledVector(d,.27),mix(.0036,.0023,t),true);
 }
 const top=s.getPoint(1);
 knot(top,s.getTangent(.999),.0035,true);
 // A lateral shoot inclines toward the opening between the surrounding boughs.
 const side=limb(fine,[asNode(leader.getPoint(.985),.0085),[.354,13.946,3.25,.0066],[.179,14.037,3.204,.0048],[.127,14.17,3.175,.0036],[.024,14.326,3.208,.0019]],10,23,'young');
 for(let i=0;i<11;i++){
   const k=.127+.859*i/10,axis=side.getTangent(k),d=vec(.62+i*2.39,1,R(.15,.83)).addScaledVector(axis,.37);
   lamina(side.getPoint(k),d,V(R(-.75,.65),.45,.93),R(.113,.17)*(1-.32*k),leaves,true,1.08);
 }
 knot(side.getPoint(1),side.getTangent(.999),.0031,true);
 for(const batch of groups)batch.done(oak);
 return oak;
}

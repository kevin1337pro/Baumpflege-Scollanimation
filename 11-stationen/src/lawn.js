import * as T from 'three';

// Short grass in the approach to the tree. Thin out both at the woodland
// edge and around the root flare, leaving the original ground visible.
export function lawn() {
  let seed=0x63ac456;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const {sin,cos,hypot,PI}=Math, tau=2*PI;
  const ramp=(lo,hi,x)=>T.MathUtils.smoothstep(x,lo,hi);
  const palette=hex=>hex.map(c=>new T.Color(c));
  const greens=palette([0x728c33,0x829b31,0x9ca740,0x789036,0x758831,0x96a549,0x829237]);
  const straw=palette([0xb4a657,0xb5ab60,0xc0ad58]);
  const leaves=palette([0x679436,0x5c8528,0x749933,0x68852c]);
  const pick=a=>a[Math.floor(rand()*a.length)];
  const p=[],c=[],idx=[];
  function vertex(x,y,z,tone,k){
    p.push(x,y,z);
    c.push(tone.r*k,tone.g*k,tone.b*k);
    return p.length/3-1;
  }
  // Alternate broad islands of brighter growth with sparse, shorter patches.
  // Reserve the curved strips for the foreground of both camera views.
  let clumps=0;
  while(clumps<8800){
    const z=2.5+rand()*5.6, x=-1.52-.31*z+(rand()-.5)*5.35;
    const r=hypot(x,z), side=Math.abs(x+1.52+.31*z+.12*cos(5.3*z));
    const wave=sin(5.3*x+2.7*z)*cos(3.2*z+.4*x)+.38*sin(17*x+12*z);
    const edge=(1-ramp(1.05,2.64,side))*ramp(4.05,4.92,r)*(1-ramp(7.7,8.85,r));
    if(rand()>edge*(.88+.09*wave))continue;
    clumps++;
    const close=Math.min(hypot(x+3.46,z-6.57),hypot(x+2.97,z-4.9));
    const fine=rand()>(ramp(.68,1.78,close));
    const wind=.11+.18*sin(2.1*z-1.6*x);
    const height=(.058+.039*rand()+.015*wave)*(.78+.22*edge);
    const tint=pick(greens),lum=(.77+rand()*.41)*(1+.09*wave);
    const a=rand()*tau;
    for(let i=0;i<4;i++){
      const angle=a+i*2.4+.68*rand(),dx=cos(angle),dz=sin(angle);
      const spread=.022*rand(),bx=x+dx*spread,bz=z+dz*spread;
      const bend=rand(),curl=height*(.055+.73*bend);
      const h=height*(.68+.46*rand())*(1-.38*bend*bend);
      const w=(.0013+.00195*rand())*(fine?1:1.28);
      const normal=angle+1.05+rand(),wx=cos(normal)*w,wz=sin(normal)*w;
      const color=rand()<.036?pick(straw):rand()<.36?pick(greens):tint;
      const l=lum*(.83+.34*rand());
      const reachX=curl*dx+wind*h,reachZ=curl*dz;
      const k=vertex(bx-wx,-.009,bz-wz,color,l*.15);
      vertex(bx+wx,-.009,bz+wz,color,l*.23);
      if(fine){
        const tx=bx+.23*reachX,tz=bz+.23*reachZ;
        const turn=normal+rand()*.74-.37;
        const ux=cos(turn)*w*.67,uz=sin(turn)*w*.67;
        vertex(tx-ux,h*.59,tz-uz,color,l*.69);
        vertex(tx+ux,h*.59,tz+uz,color,l*.92);
        idx.push(k,k+1,k+2,k+2,k+1,k+3);
      }
      const tip=vertex(bx+reachX,h,bz+reachZ,color,l*1.52);
      idx.push(tip-2,tip-1,tip);
    }
  }

  // Small patches of white clover. A pale chevron crosses each cupped leaflet.
  for(const [x,z] of [[-3.26,6.53],[-3.72,6.15],[-3.08,6.85],[-3.61,7.15],
                      [-2.86,4.65],[-3.36,4.94],[-3.05,5.23],[-2.63,5.84]]){
    for(let n=0;n<14;n++){
      const a=rand()*tau,s=.19*Math.sqrt(rand()),bx=x+s*cos(a),bz=z+s*sin(a);
      const h=.065+rand()*.066,rx=bx+.031*cos(a),rz=bz+.031*sin(a);
      const color=pick(leaves),w=.00085;
      const j=vertex(bx-w,-.009,bz,color,.21);
      vertex(bx+w,-.009,bz,color,.21);
      vertex(rx-w,h,rz,color,.64);vertex(rx+w,h,rz,color,.64);
      idx.push(j,j+2,j+1,j+1,j+2,j+3);
      for(let m=0;m<3;m++){
        const d=a+tau*m/3+.12*rand(),dx=cos(d),dz=sin(d),size=.019+.012*rand();
        const tilt=rand()*.63-.23;
        const pt=(u,v,y,k)=>vertex(rx+size*(dx*u-dz*v),h+size*(u*tilt+y),rz+size*(dz*u+dx*v),color,k);
        const start=pt(0,0,0,.49);
        for(const sign of [-1,1]){
          const q=pt(.54,0,.048,1.3);
          pt(.30,sign*.34,.12,.87);
          pt(.55,sign*.43,.14,1.25);
          pt(.83,sign*.36,.08,1.02);
          pt(1,sign*.16,.01,1.11);
          pt(.97,0,-.045,.73);
          idx.push(start,q+1,q,q,q+1,q+2,q,q+2,q+3,q,q+3,q+4,q,q+4,q+5);
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
  mesh.name='Rasen und Weißklee';
  mesh.receiveShadow=true;
  const group=new T.Group();
  group.name='Wiese vor der Eiche';
  group.add(mesh);
  return group;
}

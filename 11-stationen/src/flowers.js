import * as T from 'three';

// Wood anemones at the edge of the ferns, dimensions in metres.
export function flowers() {
  const pos=[],rgb=[],idx=[];
  let seed=74219;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const {sin,cos,PI}=Math, tau=2*PI;
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0);
  const at=(p,a,r,h)=>v(p.x+r*cos(a),p.y+h,p.z+r*sin(a));
  const color=n=>new T.Color(n);
  const stem=color(0x9ca558),vein=color(0x9ea944),pollen=color(0xffbb1d);
  const heart=color(0xb4a32b),filament=color(0xffdc59);
  function vertex(p,c,l=1) {
    pos.push(p.x,p.y,p.z);
    rgb.push(c.r*l,c.g*l,c.b*l);
    return pos.length/3-1;
  }
  function strip(a,b,n,closed=false){
    for(let i=0;i<n;i++){
      const j=closed?(i+1)%n:i+1;
      idx.push(a+i,b+i,a+j, a+j,b+i,b+j);
    }
  }

  // A shared set of rings for each continuous stem or petiole.
  function stalk(points,radius,n,baseLight){
    const tangent=points.at(-1).clone().sub(points[0]).normalize();
    const u=v(0,0,1).cross(tangent).normalize(),w=tangent.clone().cross(u);
    for(let i=0;i<points.length;i++){
      const k=pos.length/3,f=i/(points.length-1);
      const r=radius*(1-f*.37);
      for(let j=0;j<n;j++){
        const a=tau*j/n;
        vertex(points[i].clone().addScaledVector(u,r*cos(a)).addScaledVector(w,r*sin(a)),
          stem,baseLight+f*.42);
      }
      if(i)strip(k-n,k,n,true);
    }
  }
  function foliage(p,a,size){
    const node=at(p,a,.32*size,.13*size);
    stalk([p,node],.0011,4,.45);
    const green=color(rand()>.46?0x739133:0x5c812f);
    // Three toothed segments, folded along the paler midvein.
    for(const side of [-1,0,1]){
      const angle=a+side*.88;
      const length=size*(side?.7:1)*(.87+rand()*.21);
      const sag=rand()*.36+.05;
      let prev;
      for(let j=0;j<=9;j++){
        const t=j/9;
        const mid=at(node,angle,t*length,length*(.22*sin(t*PI)-sag*t*t));
        const width=length*(.01+.235*sin(t*PI)*(j%2?1:.64));
        const left=vertex(at(mid,angle-PI/2,width,-width*.30),green,.45+t*.66);
        vertex(at(mid,angle,0,.0012),vein,.48+t*.53);
        vertex(at(mid,angle+PI/2,width,-width*.42),green,.48+t*.53);
        if(j)strip(prev,left,2);
        prev=left;
      }
    }
  }

  function bloom(x,z,h,size,nx,nz,openness){
    const head=v(x,h,z);
    const normal=v(nx,1,nz).normalize();
    const u=v(0,0,1).cross(normal).normalize(),w=normal.clone().cross(u);
    const ring=(a,r,y)=>head.clone().addScaledVector(u,size*cos(a)*r)
      .addScaledVector(w,size*sin(a)*r).addScaledVector(normal,y*size);
    const spin=rand()*tau;
    const foot=at(head,spin,.038,-h-.014);
    const collar=at(foot,spin+PI,.021,h*.59);
    const neck=head.clone().addScaledVector(normal,-h*.13);
    stalk([foot,at(foot,spin+.67,.009,h*.32),collar,at(collar,spin+1.6,.01,h*.21),neck,head],.0017,6,.22);
    for(let j=0;j<3;j++)foliage(collar,spin+tau*j/3,(.048+.025*rand())*h/.2);

    // Six overlapping tepals with alternating lift and a pinkish outer whorl.
    const cream=color(0xfffae7),shell=color(0xf6e1d9);
    for(let j=0;j<6;j++){
      const angle=spin+tau*j/6+.075*rand(),width=.455+.1*rand();
      const tilt=(j%2?.18:.02)+.11*rand(),tip=.95+.17*rand();
      const twist=.13*(rand()-.5);
      let prev;
      for(let i=0;i<=8;i++){
        const t=i/8;
        const breadth=width*(.03+Math.pow(sin(PI*Math.pow(t,1.34)),.60));
        const start=pos.length/3;
        for(let l=-3;l<=3;l++){
          const s=l/3;
          const radius=t*tip*openness;
          const lift=t*(tilt+1-openness)+.12*sin(PI*t)+breadth*(s*s*.34+s*twist);
          const p=ring(angle,radius,lift);
          p.addScaledVector(u,-sin(angle)*size*s*breadth*openness)
           .addScaledVector(w,cos(angle)*size*s*breadth*openness);
          const light=(.60+.49*Math.sqrt(t))*(l%2?.97:1.04);
          vertex(p,j%2||t>.46?cream:shell,light);
        }
        if(i)strip(prev,start,6);
        prev=start;
      }
    }

    // Central dome and a golden spiral of individual pollen-bearing filaments.
    const peak=vertex(ring(0,0,.235),heart);
    for(let i=0;i<10;i++)vertex(ring(tau*i/10,.18,.025),heart,.66);
    for(let i=0;i<10;i++)idx.push(peak,peak+1+i,peak+1+(i+1)%10);
    for(let i=0;i<27;i++){
      const a=i*2.39996,r=.133+.17*i/27,top=.215+.102*rand();
      const root=vertex(ring(a,r*.55,.052),filament,.65);
      for(let j=0;j<4;j++)vertex(ring(a,r,top).addScaledVector(u,size*.047*cos(j*PI/2))
        .addScaledVector(w,size*.037*sin(j*PI/2)),pollen,1.1);
      const tip=vertex(ring(a,r,top+.077),filament);
      for(let j=0;j<4;j++){
        const k=root+1+j,l=root+1+(j+1)%4;
        idx.push(root,l,k,tip,k,l);
      }
    }
  }

  // Position, height, flower radius, lean and opening angle vary per plant.
  for(const spec of [
    [-1.872,2.749,.238,.027,-.78,1.44,.98],
    [-1.798,2.684,.181,.022,.24,.89,.92],
    [-1.919,2.842,.158,.019,-1.23,.54,.79],
    [-1.749,2.856,.112,.014,-.4,.15,.46],
    [-2.119,2.716,.196,.025,-.55,1.11,.96],
    [-2.245,2.775,.143,.019,-.29,.49,.82],
    [-2.313,2.704,.18,.022,-.75,.27,.87],
    [-2.39,2.53,.125,.017,.32,.78,.72],
    [-1.563,2.545,.151,.02,-.34,.42,.98],
    [-1.637,2.449,.214,.022,-.52,1.05,.96],
    [-1.701,2.481,.124,.014,.61,.8,.58]
  ])bloom(...spec);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  geometry.setIndex(idx);
  geometry.computeVertexNormals();
  const group=new T.Group();
  group.name='Buschwindröschen';
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const plants=new T.Mesh(geometry,mat);
  plants.receiveShadow=true;
  plants.castShadow=true;
  group.add(plants);
  return group;
}

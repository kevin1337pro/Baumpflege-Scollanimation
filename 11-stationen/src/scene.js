import * as T from 'three';
import {partition} from './culling.js';
import {lawn} from './lawn.js';
import {flowers} from './flowers.js';
import levels from './levels.json';
import { makeOak } from './oak.js';
import { undergrowth } from './undergrowth.js';

const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
const mix=T.MathUtils.lerp,clamp=T.MathUtils.clamp;
const files={bark:'bark.jpg',normal:'bark-n.jpg',leaf:'leaf.webp',twig:'twig.webp',scar:'scar.jpg',moss:'moss.jpg',mossN:'moss-n.jpg',earth:'earth.jpg',earthN:'earth-n.jpg',meadow:'meadow.jpg',summit:'summit.jpg'};
const file=name=>(window.OAK_ASSETS||{})[name]||'assets/'+name;
const stops=[
 // Camera position, focal point on the model, vertical FOV, depth of field.
 [[-4.1,.81,8.48],[-.35,1.56,1.18],56,2],
 [[-4.45,.64,7.85],[-3.3,.09,6.4],50,2.4],
 [[-3.27,.26,5.15],[-2.86,.079,4.65],39,3.05],
 [[-2.42,.37,3.38],[-1.88,.184,2.73],41,3.15],
 [[-1.73,.63,3.45],[-1.11,.043,2.52],43,1.85],
 [[-1.03,.86,3.20],[-.31,.53,1.71],48,2.75],
 [[-.65,2.16,2.24],[-.188,2.20,.84],46,3.2],
 [[.49,3.498,2.149],[.143,3.459,.884],47,2.3],
 [[1.16,4.81,3.8],[.54,6.17,1.05],61,2.38],
 [[1.13,8.14,3.62],[.683,8.25,1.965],51,3.1],
 [[.031,12.63,4.37],[.57,12.953,3.15],54,3.36],
 [[.897,14.18,3.914],[.68,14.27,3.47],43,4.4],
 [[.542,14.818,3.991],[.71,14.928,3.494],47,4],
 [[.75,15.82,7.79],[.634,14.815,3.54],55,1.85],
 [[4.8,4.05,24.4],[.10,7.54,.12],47,2.75]
];
function rope(){
 const g=new T.Group();
 const cord=new T.CatmullRomCurve3([
    vec(2.94,.035,3.13),vec(2.46,.043,2.85),vec(1.71,.095,2.22),vec(1.59,.48,1.61),
    vec(1.592,2.84,1.48),vec(1.51,5.08,1.49),vec(1.38,7.07,1.441),vec(1.385,7.34,1.26),
    vec(1.4,7.41,.99),vec(1.416,7.32,.82),vec(1.46,7.11,.69),vec(1.56,6.2,.711),vec(1.81,3.31,.73),vec(1.89,.063,.76),vec(2.31,.01,.58)
 ]);
 const mat=new T.MeshStandardMaterial({color:0xf8781a,emissive:0x8e3505,emissiveIntensity:.31,roughness:.89});
 mat.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 cordUV;\n'+shader.vertexShader.replace('#include <project_vertex>','cordUV=uv;\n#include <project_vertex>');
   shader.fragmentShader='varying vec2 cordUV;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float stripe=sin(4071.*cordUV.x-12.56637*cordUV.y);
     float plait=sin(3021.*cordUV.x+18.8495*cordUV.y);
     outgoingLight*=.86+(.22*plait-.41*smoothstep(.35,.8,stripe))*(1.-smoothstep(.00045,.0022,fwidth(cordUV.x)));
     #include <opaque_fragment>`);
 };
 const strand=new T.TubeGeometry(cord,280,.014,12,false);
 let line=new T.Mesh(strand,mat);line.castShadow=true;g.add(line);

 g.userData.radius=distance=>{
   const w=smooth(6,23,distance);
   if(w===g.userData.prev)return;
   g.userData.prev=w;
   const {position,normal}=strand.attributes;
   const base=g.userData.base??=position.array.slice();
   for(let i=0;i<base.length;i++)position.array[i]=base[i]+normal.array[i]*w*.012;
   position.needsUpdate=true;
 };
 return g;
}
function makeSky(t){
 const mat=new T.ShaderMaterial({
  uniforms:{clearing:{value:t.meadow},summit:{value:t.summit},level:{value:0}},
  vertexShader:`varying vec3 ray;
    void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`,
  fragmentShader:`varying vec3 ray;
    uniform sampler2D clearing, summit;
    uniform float level;
    void main(){
      vec3 n=normalize(ray);float u=atan(n.x,-n.z)/6.2831853;
      float v=asin(n.y)/3.141593;
      vec3 a=texture2D(clearing,vec2(.302+u,.476+v*.87)).rgb;
      vec3 b=texture2D(summit,vec2(.532+u,.511+v*.46)).rgb;
      vec3 col=mix(a,b,level);
      col=col*vec3(1.14,1.04,.86)+vec3(.024,.022,.014);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
  side:T.BackSide,depthWrite:false,depthTest:true,fog:false
 });
 const sky=new T.Mesh(new T.SphereGeometry(80,48,32),mat);
 sky.frustumCulled=false;sky.renderOrder=30;return sky;
}
function optics(renderer,scene,camera,low){
 const makeBuffer=()=>new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)});
 const rt=makeBuffer(),travel=makeBuffer();
 const opt=new T.ShaderMaterial({
   uniforms:{picture:{value:rt.texture},depth:{value:rt.depthTexture},zPlanes:{value:new T.Vector2(camera.near,camera.far)},focus:{value:2},radius:{value:3},taps:{value:14},resolution:{value:new T.Vector2(1,1)}},
   vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
    varying vec2 coord;
    uniform sampler2D picture,depth;
    uniform vec2 zPlanes,resolution;
    uniform float focus,radius;
    uniform int taps;
    float zAt(vec2 uv){float z=texture2D(depth,uv).r;return zPlanes.x*zPlanes.y/(zPlanes.y-z*(zPlanes.y-zPlanes.x));}
    void main(){
     float z=zAt(coord);
     float blur=clamp(abs(1.-focus/z)-.068,0.,1.);
     float aperture=blur*radius*min(1.66,resolution.y/720.);
     vec3 outc=texture2D(picture,coord).rgb;
     if(aperture<.65){
       // A light reconstruction filter for sub-pixel moss tips and leaf edges.
       vec2 pixel=.57/resolution;
       vec3 mean=.25*(texture2D(picture,coord+pixel).rgb+texture2D(picture,coord-pixel).rgb
          +texture2D(picture,coord+vec2(pixel.x,-pixel.y)).rgb+texture2D(picture,coord+vec2(-pixel.x,pixel.y)).rgb);
       float scatter=length(mean-outc);
       outc=mix(outc,mean,.11+.43*smoothstep(.058,.23,scatter));
     }
     if(aperture>.30){
      float total=1.;vec2 duv=vec2(0.,1.);
      for(int i=0;i<${low?'7':'14'};i++){
        if(i>=taps)break;
        duv=mat2(-.73737,.67549,-.67549,-.73737)*duv;
        vec2 p=coord+duv*sqrt((float(i)+1.)/float(taps))*aperture/resolution;
        vec3 c=texture2D(picture,p).rgb;
        float w=clamp(zAt(p)/min(focus*2.,z),.04,1.);
        outc+=w*c;total+=w;
      }
      outc/=total;
     }
     outc=pow(outc,vec3(.99,1.,1.035));
     float lum=dot(outc,vec3(.22,.70,.08));
     outc=mix(vec3(lum),outc,1.028);
     outc=max(vec3(.001),outc*1.10-vec3(.006,.004,.004));
     outc*=1.-.24*dot(coord-.5,coord-.5);
     gl_FragColor=vec4(outc,1.);
     #include <colorspace_fragment>
    }`,
    depthTest:false,depthWrite:false
 });
 const lens=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,1);
 lens.add(new T.Mesh(new T.PlaneGeometry(2,2),opt));
 return {size(w,h){
   rt.setSize(w,h);
   const ratio=Math.min(1,Math.sqrt((low?470000:1100000)/(w*h)));
   travel.setSize(Math.round(w*ratio),Math.round(h*ratio));
 },draw(f,r,moving){
   const buffer=moving&&travel.width<rt.width?travel:rt;
   opt.uniforms.resolution.value.set(buffer.width,buffer.height);
   opt.uniforms.picture.value=buffer.texture;
   opt.uniforms.taps.value=low?(moving?5:7):(moving?8:14);
   opt.uniforms.depth.value=buffer.depthTexture;
   opt.uniforms.focus.value=f;opt.uniforms.radius.value=r;
   renderer.setRenderTarget(buffer);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(lens,screen);
 }};
}
// The same sunlight direction drives shadows, leaf transmission and bark detail.
const sunOffset=vec(13,11,11);
// Keep texture contrast in bright areas before writing the 8-bit lens buffer.
const softHighlights=`
   vec3 bright=max(outgoingLight-vec3(.50),vec3(0.));
   outgoingLight=min(outgoingLight,vec3(.50))+bright/(1.+bright*2.45);
`;
// Shared, repeatable field for soft gaps in the canopy, in light space.
// The shadow map still supplies the silhouettes of individual leaves.
function canopyMask(){
 const side=128, pixels=new Uint8Array(side*side);
 let seed=127;
 for(let j=0;j<pixels.length;j++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    pixels[j]=seed>>>24;
 }
 const mask=new T.DataTexture(pixels,side,side,T.RedFormat);
 mask.wrapS=mask.wrapT=T.RepeatWrapping;
 mask.magFilter=T.LinearFilter;
 mask.minFilter=T.LinearMipmapLinearFilter;
 mask.generateMipmaps=true;
 mask.needsUpdate=true;
 return mask;
}
function wood(map,t){
 const textured=map==='bark', moss=map==='moss', foliage=map==='leaf'||map==='twig';
 let m;
 if(foliage){
   m=new T.MeshLambertMaterial({map:t[map],vertexColors:true,side:T.DoubleSide,alphaTest:.425,shadowSide:T.DoubleSide});
   m.onBeforeCompile=shader=>{
     shader.uniforms.sunOffset={value:sunOffset};
     shader.fragmentShader='uniform vec3 sunOffset;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 ray=normalize(mat3(viewMatrix)*sunOffset);
       float facing=dot(normal,ray);
       // Transmitted sunlight warms the underside of foliage seen against the sky.
       float through=smoothstep(.02,.95,-facing);
       outgoingLight+=diffuseColor.rgb*(vec3(.26,.32,.14)+vec3(1.05,.96,.35)*through);
       ${softHighlights}
       #include <opaque_fragment>`);
   };
 }else if(!map){
   m=new T.MeshStandardMaterial({color:0x9b622f,vertexColors:true,roughness:.92});
 }else{
   const detail=moss?.61:1.06;
   m=new T.MeshStandardMaterial({
     map:t[map],normalMap:textured?t.normal:moss?t.mossN:null,
     normalScale:new T.Vector2(detail,detail),roughness:moss?.925:.96,vertexColors:true,
     side:moss?T.DoubleSide:T.FrontSide
   });
 }
 if(textured||moss||map==='scar'){
   m.customProgramCacheKey=()=>map;
   m.onBeforeCompile=shader=>{
     shader.uniforms.sunOffset={value:sunOffset};
     shader.uniforms.canopy={value:t.canopy};
     shader.uniforms.growth={value:t.moss};
     shader.vertexShader='varying vec3 surfaceP; varying float colonized; attribute float patina;\n'+shader.vertexShader.replace('#include <project_vertex>','surfaceP=position;colonized='+(map==='scar'?'-1.0':'patina')+';\n#include <project_vertex>');
     shader.fragmentShader='uniform vec3 sunOffset; uniform sampler2D growth,canopy; varying vec3 surfaceP; varying float colonized;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 pt=surfaceP;
       vec2 q=(pt.xz-pt.y*sunOffset.xz/sunOffset.y)/128.;
       vec3 sunDirection=normalize(mat3(viewMatrix)*sunOffset);
       vec3 sunV=normalize(mat3(viewMatrix)*vec3(-.72,.47,.21));
       float sunFace=max(0.,dot(normal,sunDirection));
       float sideFill=max(0.,dot(normal,sunV));
       vec2 tilted=mat2(.8,.6,-.6,.8)*q;
       float gaps=texture2D(canopy,q*2.35).r-.5;
       gaps+=.72*(texture2D(canopy,tilted*6.7).r-.5);
       gaps+=.45*(texture2D(canopy,q*16.1).r-.5);
       float sunfleck=smoothstep(.035,.34,gaps)*(1.-.39*smoothstep(3.,11.,pt.y));
       float contact=.38+.62*smoothstep(-.04,.28,pt.y);
       outgoingLight*=contact*(1.01+.36*sunFace+.16*sideFill);
       outgoingLight+=contact*diffuseColor.rgb*vec3(1.,.86,.59)*sunfleck*(.22+sunFace)*2.56;
       ${textured?`
         // A thinner film colonizes the fissures beyond the geometry of the mound.
         vec2 patchCoord=vMapUv*2.46;
         vec3 mossTint=texture2D(growth,patchCoord).rgb;
         float green=mossTint.g;
         float spread=smoothstep(-.225,.25,colonized+.72*(green-.16)-.48*(diffuseColor.g-.15));
         float base=1.04+sunFace*1.03+(.5+sunFace)*sunfleck*1.46;
         outgoingLight=mix(outgoingLight,contact*base*mossTint*vec3(.82,.71,.50),spread*.91);
         // Lichen colonies break up repeated bark in the transition zone.
         float fleck=texture2D(growth,vMapUv*1.054+.58).g;
         float patina=smoothstep(.35,.47,fleck+.22*green+.08*sin(dot(pt,vec3(11.9,6.3,9.1))));
         float mask=patina*smoothstep(-.45,-.08,colonized)*(1.-spread);
         outgoingLight=mix(outgoingLight,vec3(.28,.31,.205)*(.24+.54*base+sunFace*.23),mask*.7);
       
       `:moss?`
         // Soft, diffuse tips catch skylight, the cushion stays dark at the stem.
         float fuzz=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
         outgoingLight+=contact*diffuseColor.rgb*(vec3(.28,.29,.12)+vec3(.25,.23,.09)*fuzz);
         outgoingLight*=vec3(1.12,.99,.86);
         outgoingLight+=vec3(.009,.013,.002)*contact;
       `:''}
       ${softHighlights}
       #include <opaque_fragment>`);
   };
 }
 return m;
}
export async function makeView(canvas,report){
 const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
 renderer.shadowMap.needsUpdate=true;
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(54,1,.009,122),mobile=matchMedia('(pointer:coarse)').matches;
 const render=optics(renderer,scene,camera,mobile);
 const loader=new T.ImageLoader(), t={};
 const online=!window.OAK_ASSETS;
 let done=0;
 function scaled(image,k){
   if(!mobile)return image;
   const size=({bark:2048,normal:1536,moss:1536,mossN:1024,earth:1024,meadow:2048,summit:2048,twig:768,leaf:1024})[k];
   if(!size||image.width<=size)return image;
   const tmp=document.createElement('canvas');
   tmp.width=size; tmp.height=Math.round(size*image.height/image.width);
   const context=tmp.getContext('2d');
   if(!context)return image;
   context.imageSmoothingQuality='high';
   context.drawImage(image,0,0,tmp.width,tmp.height);
   return tmp;
 }
 // Only small, embedded texture levels block the first frame on the web.
 // An offline file already has all the originals in memory.
 await Promise.all(Object.entries(files).map(async([k,f])=>{
    const source=online?levels[f]:file(f);
    const img=new T.Texture(scaled(await loader.loadAsync(source),k));
    img.needsUpdate=true;
    img.colorSpace=['normal','earthN','mossN'].includes(k)?T.NoColorSpace:T.SRGBColorSpace;
    if(!['leaf','twig'].includes(k))img.wrapS=img.wrapT=T.RepeatWrapping;
    if(['meadow','summit'].includes(k))img.wrapT=T.ClampToEdgeWrapping;
    img.anisotropy=['leaf','twig','meadow','summit'].includes(k)?1:4;
    t[k]=img;report(++done/Object.keys(files).length*.78);
 }));
 t.canopy=canopyMask();
 const tree=makeOak();report(.87);
 let mats={};for(const mesh of tree.children){
    let key=mesh.userData.map;
    mesh.material=mats[key]??=wood(key,t);
 }
 const cushion=tree.children.find(m=>m.userData.map==='moss');
 const cords=rope();scene.add(tree,cords);
 const floor=new T.Mesh(new T.CircleGeometry(37,96),new T.MeshStandardMaterial({
    map:t.earth,normalMap:t.earthN,normalScale:new T.Vector2(.91,.91),color:0xb6b191,roughness:1
 }));
 floor.material.transparent=true;floor.material.depthWrite=false;
 floor.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 soil;\n'+shader.vertexShader.replace('#include <project_vertex>','soil=position.xy;\n#include <project_vertex>');
   shader.fragmentShader='varying vec2 soil;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float r=length(soil);
     float grass=smoothstep(2.4,5.5,r+.34*sin(4.*soil.x)*sin(2.1*soil.y));
     diffuseColor.a*=1.-smoothstep(5.2,12.6,r);
     outgoingLight=mix(outgoingLight*vec3(.68,.77,.71),outgoingLight*vec3(.54,1.04,.45)+vec3(.062,.088,.023),grass);
     outgoingLight*=.38+.62*smoothstep(.98,3.05,r);
     #include <opaque_fragment>`);
 };
 floor.rotation.x=-Math.PI*.5;floor.position.y=-.008;floor.receiveShadow=true;
 t.earth.repeat.set(28,28);t.earthN.repeat.set(28,28);
 const ground=undergrowth();ground.add(lawn(),flowers());scene.add(floor,ground);
 partition(tree);partition(ground);
 const sky=makeSky(t);scene.add(sky);
 const hemi=new T.HemisphereLight(0xfff9f0,0xb4b399,1.95);
 const sun=new T.DirectionalLight(0xffedca,5.95);
 sun.target.position.set(0,6,0);sun.position.copy(sun.target.position).add(sunOffset);
 sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1536:3072);
 Object.assign(sun.shadow.camera,{left:-10.6,right:10.6,bottom:-11,top:11,near:1,far:48});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.017;sun.shadow.radius=1.6;
 const rim=new T.DirectionalLight(0xfff3d9,1.58);rim.position.set(3.21,4.72,-6.11);
 const fill=new T.DirectionalLight(0xe0edff,.87);fill.position.set(-5.71,2.48,2.56);
 scene.add(hemi,sun,sun.target,rim,fill);
 scene.fog=new T.FogExp2(0xb6bda8,.0055);
 let W,H,small,positions,aims,distances;
 function size(w,h){
   W=w;H=h;small=w/h<=1.1;
   let dpr=Math.min(Math.max(1.18,window.devicePixelRatio||1),Math.sqrt((mobile?1170000:2700000)/(w*h)),1.8);
   renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);
   const v=renderer.getDrawingBufferSize(new T.Vector2());render.size(v.x,v.y);
   camera.aspect=w/h;
   const targets=stops.map(q=>vec(...q[1])),path=stops.map(q=>vec(...q[0]));
   if(small){
    path[0]=vec(-3.52,1.16,7.62);targets[0]=vec(-.14,1.64,.96);
    path[1]=vec(-4.42,.83,8.27);
    path[2]=vec(-3.24,.27,5.23);
    path[3]=vec(-2.39,.41,3.57);
    path[4]=vec(-1.77,.68,3.56);
    path[6]=vec(-.75,2.11,2.55);
    path[7]=vec(.59,3.49,2.326);
    path[9]=vec(1.116,8.03,4.045);
    path[11]=vec(.814,14.2,4.049);
    path[12]=vec(.602,14.785,4.079);
    path[13]=vec(.68,15.86,7.88);
    path[14]=vec(4.5,4.1,maxForPortrait(w,h));
   }
   positions=new T.CatmullRomCurve3(path,false,'centripetal');
   aims=new T.CatmullRomCurve3(targets,false,'centripetal');
   distances=Array.from({length:stops.length-3},(_,i)=>measure(i));
 }
 function maxForPortrait(w,h){return Math.min(62,Math.max(26,22*h/w))}
 const camAt=new T.Vector3();
 // The climb from 6 to 7 passes two extra camera keys without a pause.
 const key=t=>t+2*clamp(t-6,0,1);
 function pose(c){
    const n=stops.length-1;
    const i=Math.min(n-1,Math.floor(c)),v=c-i;
    const k=smooth(0,1,v);
    let p=positions.getPoint(c/n),target=aims.getPoint(c/n);
    let fov=mix(stops[i][2],stops[i+1][2],k);
    let blur=mix(stops[i][3],stops[i+1][3],k);
    if(small)fov+=mix(10,i===n-1?1:10,k);
    if(i===n-1) {p.y+=Math.sin(v*Math.PI)*2.21;p.x+=Math.sin(v*Math.PI)*3.49}
    return {p,target,fov,blur};
 }
 // Retain every camera pose, but distribute travel by the apparent motion.
 // A metre close to the bark moves the image more than a metre in the wide shot.
 function measure(stop){
    const start=key(stop),span=key(stop+1)-start,count=64*span;
    const lengths=new Float64Array(count+1);
    let prev,axis,focus;
    for(let j=0;j<=count;j++){
       const sample=pose(start+span*j/count);
       const direction=sample.target.clone().sub(sample.p);
       const distance=direction.length();
       if(prev){
          const depth=Math.max(.35,(distance+focus)/2);
          lengths[j]=lengths[j-1]+prev.p.distanceTo(sample.p)/depth
            +.65*axis.angleTo(direction)+.12*Math.abs(Math.log(distance/focus))
            +.01*Math.abs(sample.fov-prev.fov);
       }
       prev=sample;axis=direction;focus=distance;
    }
    const total=lengths[count];
    // Keep a small time component so very short spans remain well conditioned.
    for(let j=1;j<=count;j++)lengths[j]=.90*lengths[j]/total+.10*j/count;
    return lengths;
 }
 function parameter(at){
    if(Number.isInteger(at))return key(at);
    const stop=Math.floor(at),u=at-stop,table=distances[stop];
    let a=0,b=table.length-1;
    while(b-a>1){
       const mid=(a+b)>>1;
       if(table[mid]<u)a=mid;else b=mid;
    }
    const fraction=(u-table[a])/(table[b]-table[a]);
    return key(stop+(a+fraction)/(table.length-1));
 }
 function draw(at,orbit){
    const c=parameter(at);
    let {p,target,fov,blur}=pose(c);
    let shiftH=small?0:.19,shiftV=small?-.193:0;
    if(orbit){
       p=orbit.camera;target=orbit.target;fov=47;blur=1.75;shiftH=shiftV=0;
    }
    const altitude=orbit?0:smooth(8.8,15.2,p.y);
    sky.material.uniforms.level.value=altitude;
    sky.position.copy(p);
    camera.position.copy(p);camera.fov=fov;camera.lookAt(target);
    camera.setViewOffset(W,H,-W*shiftH,-H*shiftV,W,H);
    camera.updateMatrixWorld(true);
    ground.visible=!!orbit||p.y<6||p.distanceTo(target)>12;
    floor.visible=!!orbit||p.y<8||p.distanceTo(target)>14;
    const near=target.distanceTo(p);
    cushion.visible=!!orbit||c<10.45||c>13.30;
    cords.userData.radius(near);render.draw(near,blur,!orbit&&!Number.isInteger(at));
    camAt.copy(target).project(camera);
    return {x:(1+camAt.x)*W/2,y:(1-camAt.y)*H/2,p:camera.position.clone(),target,near};
 }
 // Keep the meshes, camera and material bindings intact while images stream in.
 function loadDetails(redraw){
   if(!online)return;
   let pending=false;
   const refresh=()=>{
     if(pending)return;
     pending=true;
     requestAnimationFrame(()=>{pending=false;redraw()});
   };
   const queue=['bark','moss','normal','leaf','twig','mossN','meadow','earth','earthN','scar','summit'];
   async function fetchNext(){
     while(queue.length){
       const k=queue.shift();
       try{
         const image=scaled(await loader.loadAsync(file(files[k])),k);
         const tex=t[k];
         // Release the previous allocation before changing dimensions.
         tex.dispose();
         tex.image=image;
         tex.needsUpdate=true;
         if(k==='twig'||k==='leaf')renderer.shadowMap.needsUpdate=true;
         refresh();
       }catch(error){
         console.warn('Vorschautextur bleibt aktiv',files[k],error);
       }
     }
   }
   for(let i=0;i<4;i++)fetchNext();
 }
 return {draw,size,tree,scene,camera,renderer,loadDetails};
}

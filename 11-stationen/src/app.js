import {Vector3} from 'three';
import {makeView} from './scene.js';
import {follow,cameraTime} from './motion.js';
import thumbs from './thumbs.json';

const id=s=>document.getElementById(s);
const stage=id('stage'),canvas=id('oakCanvas'),route=id('route'),pin=id('pin'),lead=id('leader'),next=id('next'),orbit=id('orbit');
const frames=Array.from(document.querySelectorAll('article.copy')),end=frames.length-1;
const names=frames.map((frame,i)=>i===0?'Einstieg':i===end?'Die ganze Eiche':frame.querySelector('h2').textContent);
const nextLabel=i=>i===0?'Rundgang starten':i===end?'Zum Anfang':i===end-1?'Die ganze Eiche':'Nächste Station';
const still=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(a,b,x)=>Math.min(b,Math.max(a,x));
const ease=t=>t*t*(3-2*t);
const cards=names.map((name,i)=>{
  const button=document.createElement('button');
  button.dataset.jump=i;
  const box=document.createElement('div'),crop=new Image(),label=document.createElement('span'),count=document.createElement('i');
  crop.alt='';crop.src=thumbs[i];
  box.append(crop);label.textContent=name;
  count.textContent=i===0?'↓':(i===end?'↗':String(i).padStart(2,'0'));
  button.append(box,label,count);id('chapters').append(button);return button;
});
let W=0,H=0,step=0,goal=0,pos=0,rounded=-1,active=-1,folded=false;
let velocity=0,dirty=false,touching=false;
let request=0,previous=0,settleTimer,direction=1,view,at=-1,projection,free=false;
function present(i,refresh=false){
  if(i===active&&!refresh)return;
  // Menu and hash jumps have no travel time separating the two titles.
  const direct=i>=0&&active>=0&&i!==active&&!folded;
  if(i!==active)folded=false;
  active=i;
  const details=i>0&&i<end;
  frames.forEach((card,j)=>{
    const show=j===i&&!folded;
    if(!show)card.classList.remove('direct');
    if(show&&direct)card.classList.add('direct');
    card.classList.toggle('shown',show);
    card.setAttribute('aria-hidden',String(!show));
    card.inert=!show;
  });
  pin.classList.toggle('visible',details);
  pin.inert=!details;
  pin.setAttribute('aria-expanded',String(details&&!folded));
  lead.classList.toggle('on',details&&!folded);
  if(!details)return;
  pin.setAttribute('aria-label',names[i]+(folded?' einblenden':' ausblenden'));
  pin.setAttribute('aria-controls',frames[i].id);
  const {x,y}=projection;
  pin.style.left=x+'px';pin.style.top=y+'px';
  const r=frames[i].querySelector('.service').getBoundingClientRect();
  const startX=Math.round(r.right+Math.min(32,.017*W)),startY=r.top+.45*r.height;
  const last=x-26,run=Math.min(Math.max(0,last-startX)*.53,Math.abs(y-startY));
  lead.querySelector('path').setAttribute('d',last>startX+15?'M'+last+' '+y+' L'+(last-run)+' '+startY+' H'+startX:'M0 0H0');
}
function paint(refresh=false){
 if(free){drawOrbit();return}
 const s=still.matches?Math.round(pos):pos, near=Math.round(s);
 // At high scroll speeds, glide past skipped stops without pulsing to a halt.
 const flyBy=ease(clamp(0,1,(Math.abs(velocity)-1.8)/1.55));
 const to=s+(cameraTime(s)-s)*(1-.88*flyBy);
 if(to!==at||refresh){
   projection=view.draw(to);
   at=to;
   id('skyShade').style.opacity=String(.17+.52*ease(clamp(0,1,(at-8)*.65)));
 }
 id('progress').style.transform='scaleX('+pos/end+')';
 if(rounded!==near){
   rounded=near;
   id('nextText').textContent=nextLabel(near);
   next.classList.toggle('restart',near===end);
   cards.forEach((link,j)=>j===near?link.setAttribute('aria-current','step'):link.removeAttribute('aria-current'));
 }
 // Start fading during the approach. Ignore intermediate stops during a fling.
 const distance=Math.abs(s-near);
 const arriving=Math.abs(goal-near)<.15 && (goal-near)*(s-near)<=0;
 const show=still.matches||distance<.075||(arriving&&distance<.165);
 const passing=near!==active&&!still.matches&&Math.abs(goal-near)>.19;
 present(show&&!passing?near:-1,refresh);
}
function tick(time){
 request=0;
 const dt=clamp(0,.055,(time-previous)/1000);previous=time;
 if(!free){
   if(still.matches){pos=goal;velocity=0}
   else [pos,velocity]=follow(pos,velocity,goal,dt);
 }
 paint(dirty);
 dirty=false;
 if(!free&&pos!==goal)request=requestAnimationFrame(tick);
}
function schedule(){
 if(!request){previous=performance.now();request=requestAnimationFrame(tick)}
}
function settle(){
 clearTimeout(settleTimer);
 if(touching||free||route.open||still.matches||Number.isInteger(goal))return;
 settleTimer=setTimeout(()=>{
   if(touching||free||route.open)return;
   const near=Math.round(goal),threshold=Math.min(.09,48/step);
   // Ignore small trackpad drift, otherwise complete the move in its direction.
   const stop=Math.abs(goal-near)<=threshold?near:direction>0?Math.ceil(goal):Math.floor(goal);
   jump(stop,{settling:true});
 },215);
}
function onScroll(){
 if(free||!step)return;
 const raw=clamp(0,end,window.scrollY/step),near=Math.round(raw);
 // Ignore subpixel differences after a programmatic jump.
 const target=Math.abs(raw-near)*step<1?near:raw;
 if(target!==goal)direction=target>goal?1:-1;
 goal=target;
 settle();
 schedule();
}
// Fit complete German service names without breaking compound words.
const headings=frames.slice(1,-1).map(frame=>frame.querySelector('h2'));
function sizeHeadings(){
 for(const title of headings)title.style.removeProperty('font-size');
 // Measure only on layout changes. A second pass covers optical sizing of the serif.
 for(let pass=0;pass<2;pass++){
   const smaller=[];
   for(const title of headings){
     const space=title.clientWidth-3;
     const width=title.firstElementChild.getBoundingClientRect().width;
     if(width>space && space>0)smaller.push([title,parseFloat(getComputedStyle(title).fontSize)*space/width*.985]);
   }
   if(!smaller.length)break;
   for(const [title,size] of smaller)title.style.fontSize=size+'px';
 }
}
function layout(){
 const w=stage.clientWidth,h=stage.clientHeight;
 const changed=W>0;
 W=w;H=h;
 document.body.style.height=Math.round(innerHeight+end*Math.max(.96*H,420))+'px';
 step=(document.documentElement.scrollHeight-innerHeight)/end;
 if(changed)window.scrollTo(0,goal*step);
 else goal=pos=clamp(0,end,window.scrollY/step);
 sizeHeadings();
 view.size(w,h);
 paint(true);
}
function jump(i,{instant=false,settling=false}={}){
 clearTimeout(settleTimer);
 if(route.open)route.close();
 if(free)setFree(false);
 const dest=clamp(0,end,i),far=instant||still.matches||(!settling&&Math.abs(dest-pos)>1.3);
 // The camera handles easing. A native smooth scroll here would ease twice.
 goal=dest;
 window.scrollTo({top:dest*step,behavior:'instant'});
 if(far){pos=dest;velocity=0;paint()}
 else schedule();
 if(folded&&dest===active){folded=false;present(active,true)}
}
function followLink(){
 const dest=frames.findIndex(el=>el.id===location.hash.slice(1));
 if(dest>=0)jump(dest,{instant:true});
}

// Orbit uses the same scene, preserving the scroll position while inspecting the tree.
let yaw=.36,pitch=-.12,radius=24;
let contacts=new Map();
function drawOrbit(){
 const target=new Vector3(0,7.36,0);
 const camera=new Vector3().setFromSphericalCoords(radius,Math.PI/2-Math.max(pitch,Math.asin(-6.78/radius)),yaw).add(target);
 view.draw(0,{target,camera});
}
function setFree(on){
 clearTimeout(settleTimer);
 free=on;contacts.clear();
 if(on){
   yaw=.36;pitch=-.12;radius=Math.min(62,Math.max(23.4,23.5*H/W));
   window.scrollTo({top:goal*step,behavior:'instant'});
 }
 stage.classList.toggle('free',on);
 id('controls').hidden=!on;
 orbit.setAttribute('aria-pressed',String(on));
 const label=on?'Zurück zum Aufstieg':'Eiche frei drehen';
 orbit.setAttribute('aria-label',label);orbit.title=label;
 orbit.querySelector('span').textContent=on?'Aufstieg':'Frei drehen';
 if(!on){velocity=0;pos=goal;orbit.focus({preventScroll:true});onScroll()}
 paint(true);
}
function zoom(f){radius=clamp(10.7,66,radius*f);schedule()}
function span(){
 const a=[...contacts.values()];
 return a.length===2?Math.hypot(a[1].clientX-a[0].clientX,a[1].clientY-a[0].clientY):0;
}
function bind(){
 document.querySelectorAll('[data-jump]').forEach(x=>x.addEventListener('click',()=>jump(+x.dataset.jump)));
 pin.addEventListener('click',()=>{folded=!folded;present(active,true)});
 next.addEventListener('click',()=>jump(rounded===end?0:rounded+1));
 id('menu').addEventListener('click',()=>{
   route.showModal();
   route.scrollTop=0;
   const row=cards[rounded];
   const bottom=row.getBoundingClientRect().bottom-route.getBoundingClientRect().bottom;
   if(bottom>0)route.scrollTop=bottom+50;
 });
 id('dismiss').addEventListener('click',()=>route.close());
 route.addEventListener('click',event=>{
  if(event.target!==route)return;
  const r=route.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)route.close()
 });
 route.addEventListener('close',()=>{if(!free)onScroll()});
 orbit.addEventListener('click',()=>setFree(!free));
 id('back').addEventListener('click',()=>setFree(false));
 id('near').addEventListener('click',()=>zoom(.82));
 id('far').addEventListener('click',()=>zoom(1/.82));
 canvas.addEventListener('pointerdown',e=>{
   if(!free)return;
   canvas.setPointerCapture(e.pointerId);
   contacts.set(e.pointerId,e);
 });
 canvas.addEventListener('pointermove',e=>{
   const prev=contacts.get(e.pointerId);
   if(!prev||!free)return;
   const d=span();contacts.set(e.pointerId,e);
   if(d>2&&span()>2){zoom(d/span());return}
   yaw-=(e.clientX-prev.clientX)*4.5/W;
   pitch=clamp(-.26,.89,pitch+(e.clientY-prev.clientY)*2.65/H);
   schedule();
 });
 for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,e=>contacts.delete(e.pointerId));
 canvas.addEventListener('wheel',e=>{
   if(!free)return;
   e.preventDefault();zoom(Math.exp(clamp(-.30,.30,e.deltaY*.0012)));
 },{passive:false});
 window.addEventListener('keydown',e=>{
   if(route.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey&&e.key!=='+')return;
   const d={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];
   if(free){
     if(e.key==='Escape'){setFree(false);return}
     if(e.key==='+'||e.key==='-'){zoom(e.key==='+'?.82:1/.82);return}
     if(d){e.preventDefault();if(e.key==='ArrowRight'||e.key==='ArrowLeft')yaw+=d*.16;
        else pitch=clamp(-.26,.89,pitch-d*.1);schedule()}
   }else if(d){e.preventDefault();jump(rounded+d)}
 });
 window.addEventListener('hashchange',followLink);
 window.addEventListener('touchstart',()=>{touching=true;clearTimeout(settleTimer)},{passive:true});
 for(const type of ['touchend','touchcancel'])window.addEventListener(type,e=>{
   touching=e.touches.length>0;
   settle();
 },{passive:true});
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',layout);
 still.addEventListener('change',()=>{velocity=0;pos=goal;layout();settle()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint(true)});
}
function fail(err){
 console.error(err);
 id('loading').hidden=false;
 id('bar').hidden=true;
 id('loadText').textContent='Die 3D-Ansicht konnte nicht geladen werden.';
 id('fallback').hidden=false;
 stage.inert=true;
}
async function start(){
 stage.inert=true;
 const meter=id('meter'),report=k=>{meter.style.transform='scaleX('+k+')'};
 if(!window.WebGL2RenderingContext||!canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'}))throw new Error('WebGL 2');
 view=await makeView(canvas,report);
 await document.fonts.ready;
 bind();layout();followLink();settle();report(1);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail(new Error('WebGL context lost'))});
 canvas.addEventListener('webglcontextrestored',()=>location.reload());
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
    stage.inert=false;
    id('loading').hidden=true;
    view.loadDetails(()=>{dirty=true;schedule()});
 }));
}
start().catch(fail);

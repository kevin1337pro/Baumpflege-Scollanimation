'use strict';
const byId=id=>document.getElementById(id);
const oak=byId('oak'),sprig=byId('sprig'),canopy=byId('canopy'),vista=byId('vista'),lookout=byId('lookout');
const meadow=byId('meadow'),wide=byId('wide'),pin=byId('pin'),lead=byId('leader'),route=byId('route'),next=byId('next'),chapters=byId('chapters');
const frames=Array.from(document.querySelectorAll('.copy')), end=frames.length-1;
const names=frames.map((frame,i)=>i===0?'Einstieg':i===end?'Die ganze Eiche':frame.querySelector('h2').textContent);
const labels=['Aufstieg starten','Zur Borke','Zur Astwunde','In die Krone','Zur Astgabel','Zu den Feinästen','Zum Eichenblatt','Zur Triebspitze','Zum Kronendach','Die ganze Eiche','Zum Anfang'];
const still=window.matchMedia('(prefers-reduced-motion: reduce)');
const edges=[.968,.795,.577,.41,.186,.807,.454,.23,.087,.428,.5];
const points=[[0,0],[.664,.79],[.593,.574],[.494,.413],[.619,.237],[.514,.824],[.824,.451],[.648,.262],[.67,.105],[.724,.466],[0,0]];
const clamp=(a,b,c)=>Math.min(c,Math.max(a,b));
const ease=t=>t*t*(3-2*t);
const blend=(a,b,t)=>a+(b-a)*t;
const coord=t=>Math.round(t*10)/10;
const artwork=i=>i<=4?oak:i<=8?sprig:i===9?vista:meadow;
const cards=names.map((name,i)=>{
  const button=document.createElement('button');
  button.dataset.jump=i;
  const box=document.createElement('div'),crop=new Image(),label=document.createElement('span'),count=document.createElement('i');
  crop.alt='';crop.src=artwork(i).src;
  crop.style.objectPosition='50% '+(i>=9?50:clamp(0,100*(edges[i]-.10)/.80,100))+'%';
  box.append(crop);label.textContent=name;
  count.textContent=i===0?'↓':(i===end?'↗':String(i).padStart(2,'0'));
  button.append(box,label,count);chapters.append(button);return button;
});
let W=0,H=0,portrait=false,step=0,shots=[],scrollGoal=0,pos=0,active=-1,folded=false,request=0,previous=0,rounded=-1;
function scene(i,reset=false){
  if(i===active&&!reset)return;
  if(i!==active)folded=false;
  active=i;
  const details=i>0&&i<end;
  frames.forEach((card,j)=>{
    const show=j===i&&!folded;
    card.classList.toggle('shown',show);
    card.setAttribute('aria-hidden',String(!show));
  });
  pin.classList.toggle('visible',details);
  pin.setAttribute('aria-expanded',String(details&&!folded));
  lead.classList.toggle('on',details&&!folded);
  if(!details)return;
  pin.setAttribute('aria-label',names[i]+(folded?' einblenden':' ausblenden'));
  pin.setAttribute('aria-controls',frames[i].id);
  const a=shots[i],x=coord(a.x+a.w*points[i][0]),y=coord(a.y+a.h*points[i][1]);
  pin.style.left=x+'px';pin.style.top=y+'px';
  const box=frames[i].querySelector('h2').getBoundingClientRect();
  const range=new Range();
  range.selectNodeContents(frames[i].querySelector('h2'));
  const r=range.getBoundingClientRect();
  const startX=Math.round(r.right+Math.min(32,.017*W)),startY=coord(box.top+.40*box.height);
  const last=x-26,run=Math.min(Math.max(0,last-startX)*.53,Math.abs(y-startY));
  lead.querySelector('path').setAttribute('d',last>startX+15?'M'+last+' '+y+' L'+(last-run)+' '+startY+' H'+startX:'M0 0H0');
}
function place(img,a){
  const native=img===oak||img===sprig?724:1672;
  img.style.transform='translate3d('+a.x+'px,'+a.y+'px,0) scale('+(a.w/native)+')';
}
function between(a,b,t){
  return {x:blend(a.x,b.x,t),y:blend(a.y,b.y,t),w:blend(a.w,b.w,t)};
}
function anchored(a,scale,x,y){
  return {x:a.x+(1-scale)*a.w*x,y:a.y+(1-scale)*a.h*y,w:a.w*scale};
}
function paint(){
 const s=still.matches?Math.round(pos):pos;
 const near=Math.round(s);
 const i=Math.min(end-1,Math.floor(s)),start=i===0?.025:.235,t=ease(clamp(0,(s-i-start)/(.765-start),1));
 const a=shots[i],b=shots[i+1];
 const climb=i===4&&t>0&&t<1;
 canopy.style.opacity=i>4||(i===4&&t>0)?1:0;
 if(!climb)canopy.style.maskImage='none';
 lookout.style.opacity=i===8?ease(clamp(0,(t-.23)/.33,1)):i>8?1:0;
 wide.style.opacity=i===9?ease(clamp(0,(t-.19)/.39,1)):0;
 byId('skyShade').style.opacity=i<6?0:i===6?t*.27:i===7?.27+.73*t:i===8?1-t*.37:.63*(1-t);
 if(i<4)place(oak,between(a,b,t));
 else if(i===4){
   // Move both views together at the overlap so the crown passes down the screen.
   const overlap=.10*H*Math.sin(t*Math.PI);
   const from=blend(a.y,H,t)-overlap, to=(b.y+b.h)*t+overlap;
   place(oak,{...a,y:from});
   place(sprig,{...b,y:to-b.h});
   if(climb)canopy.style.maskImage='linear-gradient(to bottom,#000 '+coord(from)+'px,transparent '+coord(to)+'px)';
 }else if(i<8)place(sprig,between(a,b,t));
 else if(i===8){
   // The topmost leaf stays in the same position while the horizon comes into focus.
   const k=ease(clamp(0,(t-.31)/.69,1));
   const close=anchored(a,1+.06*t,.697,.052);
   const panorama=anchored(b,1+(portrait?.69:1.04)*(1-k),.727,.322);
   panorama.x+=(1-k)*(a.x+.697*a.w-b.x-.727*b.w);
   panorama.y+=(1-k)*(a.y+.052*a.h-b.y-.322*b.h);
   place(sprig,close);
   place(vista,panorama);
 }else{
   place(vista,anchored(a,1+.04*t,.704,.395));
   place(meadow,anchored(b,1+.76*(1-t),.655,.14));
 }
 byId('progress').style.transform='scaleX('+pos/end+')';
 if(rounded!==near){
   rounded=near;
   byId('nextText').textContent=labels[near];
   next.classList.toggle('restart',near===end);
   cards.forEach((link,j)=>j===near?link.setAttribute('aria-current','step'):link.removeAttribute('aria-current'));
 }
 scene(Math.abs(s-near)<=(near===0?.105:.237)?near:-1);
}
function tick(time){
 const dt=clamp(5,time-previous,54);previous=time;
 const diff=scrollGoal-pos;
 if(still.matches||Math.abs(diff)<.0008)pos=scrollGoal;
 else pos+=diff*(1-Math.exp(-dt/92));
 paint();
 if(pos!==scrollGoal)request=requestAnimationFrame(tick);
 else request=0;
}
let settleTimer,direction=1;
function onScroll(){
 const nextPos=clamp(0,window.scrollY/step,end);
 if(Math.abs(nextPos-scrollGoal)>.0001)direction=nextPos>scrollGoal?1:-1;
 scrollGoal=nextPos;
 clearTimeout(settleTimer);
 if(!still.matches&&!route.open){
   settleTimer=setTimeout(()=>{
     const u=scrollGoal%1;
     if(!route.open && u>(scrollGoal<1?.104:.236) && u<.764)jump(direction>0?Math.ceil(scrollGoal):Math.floor(scrollGoal));
   },355);
 }
 if(!request){previous=performance.now()-16;request=requestAnimationFrame(tick)}
}
function layout(){
 const staged=byId('stage');
 const w=staged.clientWidth,h=staged.clientHeight;
 const changed=W>0 && (Math.abs(W-w)>1 || Math.abs(H-h)>150);
 const lastGoal=scrollGoal;
 W=w;H=h;portrait=W/H<=1.1;
 document.body.style.height=Math.round(H+end*Math.max(.95*H,420))+'px';
 step=(document.documentElement.scrollHeight-window.innerHeight)/end;
 const zoom=portrait?[1.29,.89,.97,.92,.78,1.08,.87,.91,1.08]:[.86,.94,1.05,.88,.875,.84,.99,1.08,1.06];
 const center=[.99,.786,.573,.414,.207,.805,.451,.235,.093];
 const ax=[.661,.63,.604,.486,.681,.502,.782,.699,.682];
 const focalH=[.309,.309,.309,.309,.386,.362,.312,.364,.342];
 shots=center.map((a,i)=>{
   const wid=portrait?Math.max(W*1.03,zoom[i]*H):zoom[i]*W;
   const high=wid*3;
   const x=portrait?clamp(W-wid,(i===4?.58:.57)*W-ax[i]*wid,0):Math.max(W-wid,(W-wid)*(i===7?.82:.64));
   const v=portrait?focalH[i]*H-points[i][1]*high:.5*H-a*high;
   const y=i===0?H-high:clamp(H-high,v,0);
   return {x,y,w:wid,h:high};
 });
 const ratio=1672/941;
 const viewW=Math.max(W,H*ratio),viewH=viewW/ratio;
 const viewX=clamp(W-viewW,(portrait?.58:.72)*W-.731*viewW,0);
 const viewY=clamp(H-viewH,.42*H-.42*viewH,0);
 shots.push({x:viewX,y:viewY,w:viewW,h:viewH});
 const mW=portrait?Math.min(1.30*W,Math.max(W,H*.61*ratio)):Math.min(Math.max(1.02*W,ratio*H),1.25*W);
 const mH=mW/ratio;
 meadow.style.maskImage=portrait?'':(mH<H?'linear-gradient(#000 85%,transparent 100%)':'none');
 const mX=portrait?clamp(W-mW,.5*W-.621*mW,0):W-mW;
 const mY=portrait?Math.max(-mH*.045,H*.264-mH*.5):Math.min(0,(H-mH)*.042);
 shots.push({x:mX,y:mY,w:mW,h:mH});
 if(changed)window.scrollTo(0,lastGoal*step);
 scrollGoal=clamp(0,window.scrollY/step,end);
 pos=scrollGoal;active=-2;paint();
}
function jump(i,instant=false){
 clearTimeout(settleTimer);
 if(route.open)route.close();
 const destination=clamp(0,i,end);
 const far=instant||Math.abs(destination-pos)>1.4;
 if(far||still.matches){pos=destination;scrollGoal=destination;paint()}
 window.scrollTo({top:destination*step,behavior:far||still.matches?'instant':'smooth'});
 if(folded&&destination===active){folded=false;scene(active,true)}
}
document.querySelectorAll('[data-jump]').forEach(x=>x.addEventListener('click',()=>jump(+x.dataset.jump)));
pin.addEventListener('click',()=>{folded=!folded;scene(active,true)});
next.addEventListener('click',()=>jump(rounded===end?0:rounded+1));
byId('menu').addEventListener('click',()=>{
 route.showModal();
 route.scrollTop=0;
 const row=cards[rounded];
 const bottom=row.getBoundingClientRect().bottom-route.getBoundingClientRect().bottom;
 if(bottom>0)route.scrollTop=bottom+50;
});
byId('dismiss').addEventListener('click',()=>route.close());
route.addEventListener('click',event=>{
 if(event.target!==route)return;
 const r=route.getBoundingClientRect();
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)route.close()
});
window.addEventListener('keydown',e=>{
 if(route.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 const direction={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];
 if(direction){e.preventDefault();jump(rounded+direction)}
});
function followLink(){
 const dest=frames.findIndex(el=>el.id===location.hash.slice(1));
 if(dest>=0)jump(dest,true);
}
window.addEventListener('hashchange',followLink);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',layout);
still.addEventListener('change',layout);
layout();document.fonts.ready.then(()=>{layout();followLink()});

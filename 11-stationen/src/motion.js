// Units: stops, seconds. Integrate the critically damped response analytically
// with small substeps because the speed limit depends on the remaining trip.
export function follow(position,velocity,goal,seconds){
  const count=Math.max(1,Math.ceil(seconds*120));
  const dt=seconds/count,omega=12,decay=Math.exp(-omega*dt);
  for(let i=0;i<count;i++){
    const distance=goal-position;
    const climbing=position>=6&&position<=7&&(distance>0?position<7:position>6);
    const lead=(climbing?.19:.30)+.33*Math.min(1,Math.max(0,Math.abs(distance)-1));
    let step;
    if(Math.abs(distance)>lead){
      // A capped pull approaches a constant speed, even at high refresh rates.
      const speed=Math.sign(distance)*omega*lead/2;
      step=speed*dt+(velocity-speed)*(1-decay*decay)/(2*omega);
      velocity=speed+(velocity-speed)*decay*decay;
    }else{
      const b=velocity-omega*distance;
      step=distance+(b*dt-distance)*decay;
      velocity=(velocity-omega*b*dt)*decay;
    }
    if((distance-step)*distance<=0)return [goal,0];
    position+=step;
  }
  if(Math.abs(position-goal)<.0005&&Math.abs(velocity)<.01)return [goal,0];
  return [position,velocity];
}

// A short stationary window around each key. Integrating a smoothstep
// velocity ramp gives a steady middle section and zero acceleration at rest.
function ramp(t){
  if(t>.5)return 1-ramp(1-t);
  const r=.20;
  return (t<r?t*t*t/(r*r)*(1-.5*t/r):t-.5*r)/(1-r);
}
export function cameraTime(position){
  const i=Math.floor(position),hold=.035;
  const u=Math.min(1,Math.max(0,(position-i-hold)/(1-2*hold)));
  return i+ramp(u);
}

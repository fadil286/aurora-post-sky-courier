// Aurora Post — Sky Courier: chase-view flight through aurora rings over a sunset archipelago.
// Steer with arrows/WASD or mouse, Shift boosts, Space brakes, land on the home runway to finish.
import {makeWorld,terrainHeight} from './world.js';
import {drawPlane} from './plane.js';
import {drawHud} from './hud.js';
import {startAudio,engine,chime} from './audio.js';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const W=1280,H=720,shot=new URLSearchParams(location.search).get('shot');
let world=makeWorld(7),keys={},mouse={x:.5,y:.5,down:false};
let st;
function reset(){world=makeWorld(7);st={x:0,y:520,z:0,heading:18,speed:46,bank:0,pitch:0,alt:520,fuel:100,rings:0,score:0,msg:'Fly through the gold ring!',mode:'title',t:0,wind:0,combo:0};}
reset();
if(shot==='cover'){st.mode='play';st.z=1150;st.x=-180;st.y=500;st.rings=3;st.score=1450;st.bank=.28;st.msg='Ring ahead — line it up!';}
if(shot==='rings'){st.mode='play';st.z=5200;st.x=420;st.y=610;st.rings=7;st.score=3900;st.bank=-.35;st.heading=42;st.msg='Combo x3 — keep threading!';}
if(shot==='runway'){st.mode='play';st.z=world.runwayZ-2600;st.x=60;st.y=300;st.rings=14;st.score=8200;st.speed=34;st.msg='Runway ahead — land gently!';}
if(shot==='title'){st.mode='title';st.z=900;st.bank=.18;}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;startAudio();
 if(e.key==='Enter'&&st.mode!=='play'){reset();st.mode='play';}
 if(e.key.toLowerCase()==='r'){reset();st.mode='play';}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
cv.addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth;mouse.y=e.clientY/innerHeight;});
cv.addEventListener('pointerdown',()=>{mouse.down=true;startAudio();if(st.mode!=='play'){reset();st.mode='play';}});
addEventListener('pointerup',()=>mouse.down=false);
function project(x,y,z){
  const dz=z-st.z; if(dz<20) return null;
  const dx=x-st.x,dy=y-st.y,f=620;
  return {x:W/2+dx*f/dz,y:H*.52-dy*f/dz,s:f/dz,dz};
}
function sky(){
  const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#172554');gr.addColorStop(.38,'#7c3aed');gr.addColorStop(.62,'#f97316');gr.addColorStop(.78,'#fbbf24');gr.addColorStop(1,'#0e7490');
  g.fillStyle=gr;g.fillRect(0,0,W,H);
  // sun + aurora ribbons
  const sun=g.createRadialGradient(W*.72,H*.58,10,W*.72,H*.58,260);sun.addColorStop(0,'rgba(255,240,180,.95)');sun.addColorStop(.25,'rgba(255,170,60,.55)');sun.addColorStop(1,'rgba(255,120,40,0)');
  g.fillStyle=sun;g.fillRect(0,0,W,H);g.fillStyle='#fff7cc';g.beginPath();g.arc(W*.72,H*.58,54,0,7);g.fill();
  for(let k=0;k<3;k++){g.strokeStyle=`rgba(${80+k*40},255,${190-k*30},${.34-k*.07})`;g.lineWidth=26-k*6;g.beginPath();
    for(let x=0;x<=W;x+=32){const y=70+k*46+Math.sin(x/210+st.t*.4+k)*34;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}
  g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<90;i++){const x=(i*173)%W,y=(i*97)%260;g.globalAlpha=.25+((i*37)%60)/100;g.fillRect(x,y,2,2);}g.globalAlpha=1;
}
function seaAndIslands(){
  // sea
  const horizon=H*.60-st.pitch*90;
  const gr=g.createLinearGradient(0,horizon,0,H);gr.addColorStop(0,'#f59e0b');gr.addColorStop(.18,'#0e7490');gr.addColorStop(1,'#082f49');
  g.fillStyle=gr;g.fillRect(0,horizon,W,H-horizon);
  g.strokeStyle='rgba(255,220,150,.35)';for(let i=0;i<26;i++){const y=horizon+12+i*i*.55;g.beginPath();g.moveTo(W*.64+Math.sin(i*3+st.t)*22,y);g.lineTo(W*.80,y);g.stroke();}
  const items=[...world.islands].sort((a,b)=>b.z-a.z);
  for(const is of items){const p=project(is.x,0,is.z);if(!p||p.dz>15000)continue;
    const w=is.r*p.s*1.7,h=Math.max(4,is.h*p.s);if(w<3)continue;
    g.fillStyle='#0f5132';g.beginPath();g.moveTo(p.x-w,p.y);g.quadraticCurveTo(p.x,p.y-h*1.7,p.x+w,p.y);g.closePath();g.fill();
    g.fillStyle=is.hue>.5?'#22c55e':'#16a34a';g.beginPath();g.moveTo(p.x-w*.72,p.y);g.quadraticCurveTo(p.x,p.y-h*1.35,p.x+w*.72,p.y);g.closePath();g.fill();
    g.fillStyle='#fde68a';g.beginPath();g.ellipse(p.x,p.y,w,Math.max(2,h*.16),0,0,7);g.fill();
    if(p.dz<3400){g.fillStyle='#14532d';for(let i=-2;i<=2;i++){const tx=p.x+i*w*.28,ty=p.y-h*.55-Math.abs(i)*-4;g.fillRect(tx-2,ty,4,h*.35);g.beginPath();g.arc(tx,ty,Math.max(3,w*.07),0,7);g.fill();}}
    if(is.h>150&&p.dz<9000){g.fillStyle='#fff';g.beginPath();g.moveTo(p.x-w*.16,p.y-h*1.28);g.lineTo(p.x,p.y-h*1.62);g.lineTo(p.x+w*.16,p.y-h*1.28);g.closePath();g.fill();}
  }
}
function cloudsBirds(){
  for(const c of [...world.clouds].sort((a,b)=>b.z-a.z)){const p=project(c.x,c.y,c.z);if(!p||p.dz>13000)continue;const s=90*c.s*p.s;if(s<4)continue;
    g.fillStyle='rgba(255,244,230,.82)';for(const [dx,dy,r] of [[-1,.1,.62],[0,-.18,1],[1,.12,.7]]){g.beginPath();g.ellipse(p.x+dx*s,p.y+dy*s,s*r,s*r*.42,0,0,7);g.fill();}}
  g.strokeStyle='rgba(20,30,60,.8)';g.lineWidth=2;
  for(const b of world.birds){const p=project(b.x+Math.sin(st.t+b.p)*80,b.y,b.z);if(!p||p.dz>7000)continue;const s=Math.max(3,26*p.s),f=Math.sin(st.t*8+b.p)*s*.5;
    g.beginPath();g.moveTo(p.x-s,p.y-f);g.quadraticCurveTo(p.x,p.y+s*.3,p.x,p.y);g.quadraticCurveTo(p.x,p.y+s*.3,p.x+s,p.y-f);g.stroke();}
}
function ringsAndRunway(){
  const next=world.rings.find(r=>!r.hit);
  for(const r of [...world.rings].sort((a,b)=>b.z-a.z)){if(r.hit)continue;const p=project(r.x,r.y,r.z);if(!p||p.dz>14000)continue;
    const rad=r.r*p.s;if(rad<3)continue;const isNext=r===next;
    g.strokeStyle=isNext?'#ffd700':'rgba(126,240,201,.75)';g.lineWidth=Math.max(2,rad*.11);
    g.shadowColor=isNext?'#ffd700':'#37d99a';g.shadowBlur=isNext?26:10;
    g.beginPath();g.ellipse(p.x,p.y,rad,rad*.94,0,0,7);g.stroke();g.shadowBlur=0;
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=Math.max(1,rad*.035);g.beginPath();g.ellipse(p.x,p.y,rad*.88,rad*.83,0,0,7);g.stroke();
    if(isNext){g.fillStyle='#fff7cc';g.font=`bold ${Math.max(13,rad*.22)}px Georgia`;g.textAlign='center';g.fillText('✉',p.x,p.y-rad-12);}
  }
  // runway island
  const rz=world.runwayZ,p=project(0,0,rz);if(p&&p.dz<16000){
    const w=520*p.s,len=1700*p.s;
    g.fillStyle='#166534';g.beginPath();g.ellipse(p.x,p.y,w*1.7,Math.max(8,len*.16),0,0,7);g.fill();
    g.fillStyle='#334155';g.beginPath();g.moveTo(p.x-w*.32,p.y);g.lineTo(p.x-w*.10,p.y-len*.34);g.lineTo(p.x+w*.10,p.y-len*.34);g.lineTo(p.x+w*.32,p.y);g.closePath();g.fill();
    g.strokeStyle='#fff';g.lineWidth=Math.max(1,4*p.s);g.setLineDash([18*p.s,16*p.s]);g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x,p.y-len*.34);g.stroke();g.setLineDash([]);
    g.fillStyle='#ffd166';for(let i=0;i<8;i++){const yy=p.y-i*len*.045,xx=w*(.30-i*.026);g.beginPath();g.arc(p.x-xx,yy,Math.max(2,7*p.s),0,7);g.arc(p.x+xx,yy,Math.max(2,7*p.s),0,7);g.fill();}
    g.fillStyle='#fff';g.font=`bold ${Math.max(14,54*p.s)}px Georgia`;g.textAlign='center';g.fillText('AURORA POST',p.x,p.y-len*.40);
  }
  // guide arrow to next ring
  if(next&&st.mode==='play'){const p=project(next.x,next.y,next.z);
    if(p){const ax=Math.max(70,Math.min(W-70,p.x)),ay=Math.max(110,Math.min(H-210,p.y));
      g.fillStyle='rgba(255,209,102,.92)';g.beginPath();g.arc(ax,ay,17,0,7);g.fill();g.fillStyle='#422006';g.font='bold 17px Georgia';g.textAlign='center';g.fillText('➤',ax,ay+6);}}
}
function update(dt){
  st.t+=dt; if(st.mode!=='play')return;
  const left=keys.arrowleft||keys.a,right=keys.arrowright||keys.d,up=keys.arrowup||keys.w,down=keys.arrowdown||keys.s;
  let steer=(right?1:0)-(left?1:0),climb=(up?1:0)-(down?1:0);
  if(mouse.down){steer+=(mouse.x-.5)*2.4;climb+=(0.5-mouse.y)*2.2;}
  st.wind=Math.sin(st.t*.35)*.35;
  st.bank+=((steer*.85)-st.bank)*Math.min(1,dt*4);
  st.pitch+=((climb*.55)-st.pitch)*Math.min(1,dt*3.4);
  st.heading=(st.heading+st.bank*34*dt+360)%360;
  const boost=keys.shift,brake=keys[' '];
  st.speed+=((boost?74:brake?27:48)-st.speed)*dt*.8;
  st.x+=(st.bank*260+st.wind*36)*dt; st.y+=st.pitch*250*dt; st.z+=st.speed*dt*9;
  st.y=Math.max(90,Math.min(1050,st.y)); st.x=Math.max(-2600,Math.min(2600,st.x));
  st.alt=st.y; st.fuel=Math.max(0,st.fuel-dt*(boost?1.5:.72)); engine(st.speed);
  const ground=terrainHeight(world,st.x,st.z);
  if(st.y<ground+55){st.mode='crash';st.msg='Too low over the island!';chime(false);}
  if(st.fuel<=0){st.mode='crash';st.msg='Out of fuel — glide home next time!';chime(false);}
  for(const r of world.rings){if(!r.hit&&Math.abs(st.z-r.z)<70){
    if(Math.hypot(st.x-r.x,st.y-r.y)<r.r){r.hit=true;st.rings++;st.combo++;st.score+=300+st.combo*100;st.fuel=Math.min(100,st.fuel+7);
      st.msg=st.rings>=14?'All mail threaded — land!':'Delivered! +'+(300+st.combo*100);chime(true);}
    else if(st.z>r.z+60){r.hit=true;st.combo=0;st.msg='Missed a ring — next one!';chime(false);}}}
  if(st.z>world.runwayZ-500&&st.z<world.runwayZ+900&&Math.abs(st.x)<260&&st.y<230){
    st.mode='win';st.score+=Math.round(st.fuel*20)+(st.rings===14?2000:0);st.msg='Perfect landing, courier!';chime(true);}
  if(st.z>world.runwayZ+2400){st.mode='crash';st.msg='You overshot the runway!';}
}
function title(){
  g.fillStyle='rgba(8,12,34,.42)';g.fillRect(0,0,W,H);g.textAlign='center';
  g.fillStyle='#ffd166';g.font='bold 82px Georgia';g.fillText('AURORA POST',W/2,190);
  g.fillStyle='#bfe9ff';g.font='italic 34px Georgia';g.fillText('Sky Courier of the Sunset Archipelago',W/2,242);
  g.fillStyle='#fff';g.font='25px Georgia';
  g.fillText('Thread 14 glowing mail rings, ride the wind, then land on the home runway.',W/2,330);
  g.fillText('← → steer    ↑ ↓ climb & dive    Shift boost    Space brake    Mouse drag also flies',W/2,382);
  g.fillStyle='#7ef0c9';g.font='bold 32px Georgia';g.fillText('Press ENTER or click to take off',W/2,470);
}
function endScreen(){
  g.fillStyle='rgba(8,12,34,.55)';g.fillRect(0,0,W,H);g.textAlign='center';
  g.fillStyle=st.mode==='win'?'#ffd166':'#ff8a75';g.font='bold 72px Georgia';
  g.fillText(st.mode==='win'?'✉ DELIVERY COMPLETE!':'FLIGHT OVER',W/2,250);
  g.fillStyle='#fff';g.font='30px Georgia';g.fillText(st.msg,W/2,320);
  g.fillText(`Rings ${st.rings}/14   •   Score ${st.score}   •   Fuel ${Math.round(st.fuel)}%`,W/2,385);
  g.fillStyle='#7ef0c9';g.font='bold 28px Georgia';g.fillText('Press ENTER to fly again',W/2,470);
}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(shot?0:dt);
  sky();seaAndIslands();ringsAndRunway();cloudsBirds();
  drawPlane(g,W/2,H*.68,1.18,st.bank,st.pitch,st.t||2.4);
  if(st.mode==='play')drawHud(g,W,H,st);
  if(st.mode==='title'){drawHud(g,W,H,{...st,msg:'Ready for takeoff'});title();}
  if(st.mode==='win'||st.mode==='crash')endScreen();
  requestAnimationFrame(frame);}
requestAnimationFrame(frame);

// Cockpit instruments: compass tape, altimeter, speed, fuel, ring counter.
export function drawHud(g,W,H,st){
  g.save();
  const panel=(x,y,w,h)=>{g.fillStyle='rgba(8,18,38,.72)';g.strokeStyle='rgba(126,240,201,.75)';g.lineWidth=2;g.beginPath();g.roundRect(x,y,w,h,14);g.fill();g.stroke();};
  // compass tape
  panel(W/2-210,16,420,54); g.fillStyle='#dff7ff'; g.font='bold 20px Georgia'; g.textAlign='center';
  const dirs=['N','NE','E','SE','S','SW','W','NW'];
  for(let i=-4;i<=4;i++){const d=((Math.round(st.heading/45)+i)%8+8)%8; g.globalAlpha=i?0.55:1; g.fillText(dirs[d],W/2+i*52,42); g.fillRect(W/2+i*52-1,48,2,10);}
  g.globalAlpha=1; g.fillStyle='#ffd166'; g.beginPath(); g.moveTo(W/2-8,16); g.lineTo(W/2+8,16); g.lineTo(W/2,30); g.fill();
  g.font='15px Georgia'; g.fillText(Math.round(st.heading)+'°',W/2,66);
  // left instruments
  panel(18,H-168,218,150); g.textAlign='left'; g.fillStyle='#7ef0c9'; g.font='bold 15px Georgia';
  g.fillText('ALTITUDE',36,H-138); g.fillText('AIRSPEED',36,H-92); g.fillText('FUEL',36,H-46);
  g.fillStyle='#fff'; g.font='bold 30px Georgia';
  g.fillText(Math.round(st.alt)+' m',36,H-108); g.fillText(Math.round(st.speed*3.6)+' km/h',36,H-62);
  g.fillStyle='#263b55'; g.fillRect(96,H-60,118,16); g.fillStyle=st.fuel>25?'#37d99a':'#e94f37'; g.fillRect(96,H-60,118*st.fuel/100,16);
  // right mission
  panel(W-252,H-168,234,150); g.fillStyle='#ffd166'; g.font='bold 17px Georgia'; g.fillText('✉ AURORA POST',W-232,H-138);
  g.fillStyle='#fff'; g.font='bold 27px Georgia'; g.fillText('Rings '+st.rings+' / 14',W-232,H-104);
  g.font='18px Georgia'; g.fillText('Score '+st.score,W-232,H-74);
  g.fillStyle='#bfe9ff'; g.fillText(st.msg,W-232,H-44);
  // artificial horizon mini
  g.save(); g.translate(W-88,88); g.beginPath(); g.arc(0,0,52,0,7); g.clip(); g.rotate(-st.bank*.6);
  g.fillStyle='#3a86c8'; g.fillRect(-60,-60+st.pitch*60,120,60); g.fillStyle='#7a4a2b'; g.fillRect(-60,st.pitch*60,120,60);
  g.restore(); g.strokeStyle='#ffd166'; g.lineWidth=3; g.beginPath(); g.arc(W-88,88,52,0,7); g.stroke();
  g.beginPath(); g.moveTo(W-118,88); g.lineTo(W-98,88); g.moveTo(W-78,88); g.lineTo(W-58,88); g.stroke();
  g.restore();
}

// The courier seaplane, drawn in code: fuselage, wings, floats, spinning prop.
export function drawPlane(g,x,y,scale,bank,pitch,t){
  g.save(); g.translate(x,y); g.rotate(bank*.55); g.scale(scale,scale*(1-Math.abs(pitch)*.12));
  // shadow glow / aurora trail
  g.globalAlpha=.35; g.fillStyle='#7ef0c9'; g.beginPath(); g.ellipse(0,58,150,16,0,0,7); g.fill(); g.globalAlpha=1;
  // wings
  const wg=g.createLinearGradient(-190,0,190,0); wg.addColorStop(0,'#e94f37'); wg.addColorStop(.5,'#ffb347'); wg.addColorStop(1,'#e94f37');
  g.fillStyle=wg; g.beginPath(); g.moveTo(-195,18); g.quadraticCurveTo(0,-22,195,18); g.quadraticCurveTo(0,34,-195,18); g.fill();
  g.fillStyle='#fff3d6'; for(const sx of[-150,-95,95,150]){g.beginPath();g.ellipse(sx,12,20,7,0,0,7);g.fill();}
  // tail
  g.fillStyle='#c73e2e'; g.beginPath(); g.moveTo(-52,44); g.lineTo(0,8); g.lineTo(52,44); g.lineTo(34,52); g.lineTo(-34,52); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0,-6); g.lineTo(10,38); g.lineTo(-10,38); g.closePath(); g.fillStyle='#ffb347'; g.fill();
  // fuselage
  const fg=g.createLinearGradient(0,-46,0,52); fg.addColorStop(0,'#fff7e0'); fg.addColorStop(.55,'#f4a259'); fg.addColorStop(1,'#bc4b2a');
  g.fillStyle=fg; g.beginPath(); g.ellipse(0,4,34,54,0,0,7); g.fill();
  // cockpit + pilot scarf
  g.fillStyle='#173a5e'; g.beginPath(); g.ellipse(0,-18,21,25,0,0,7); g.fill();
  g.fillStyle='#bfe9ff'; g.beginPath(); g.ellipse(-6,-26,10,13,-.4,0,7); g.fill();
  g.strokeStyle='#37d99a'; g.lineWidth=7; g.beginPath(); g.moveTo(8,-6); g.quadraticCurveTo(44,4+Math.sin(t*9)*7,72,-8+Math.sin(t*11)*9); g.stroke();
  // mail sacks + floats
  g.fillStyle='#8a5a33'; for(const sx of[-46,46]){g.beginPath();g.ellipse(sx,38,17,22,0,0,7);g.fill();}
  g.fillStyle='#fff3d6'; g.font='bold 15px Georgia'; g.textAlign='center'; g.fillText('✉',-46,44); g.fillText('✉',46,44);
  g.fillStyle='#274156'; for(const sx of[-58,58]){g.beginPath();g.ellipse(sx,66,42,10,0,0,7);g.fill();}
  // prop blur at nose (top)
  g.globalAlpha=.5; g.fillStyle='#e8f6ff'; g.beginPath(); g.ellipse(0,-52,58,9,Math.sin(t*40)*.15,0,7); g.fill(); g.globalAlpha=1;
  g.restore();
}

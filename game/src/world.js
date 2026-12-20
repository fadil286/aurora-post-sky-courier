// Archipelago world: islands, sea, rings and the home runway, all procedural.
export function makeWorld(seed=7){
  let s=seed*9973+11; const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
  const islands=[]; for(let i=0;i<46;i++) islands.push({x:(rnd()-.5)*9000,z:400+i*620+rnd()*500,r:260+rnd()*620,h:40+rnd()*170,hue:rnd()});
  const rings=[]; for(let i=0;i<14;i++) rings.push({x:Math.sin(i*1.35)*1500+(rnd()-.5)*500,y:420+Math.sin(i*.9)*210+rnd()*120,z:1800+i*1900,r:150,hit:false});
  const clouds=[]; for(let i=0;i<90;i++) clouds.push({x:(rnd()-.5)*9000,y:650+rnd()*700,z:rnd()*30000,s:.6+rnd()*1.8});
  const birds=[]; for(let i=0;i<26;i++) birds.push({x:(rnd()-.5)*5000,y:500+rnd()*500,z:1000+rnd()*24000,p:rnd()*6.28});
  return {islands,rings,clouds,birds,runwayZ:1800+14*1900+2600};
}
export function terrainHeight(w,x,z){
  let h=0; for(const is of w.islands){const d=Math.hypot(x-is.x,z-is.z); if(d<is.r) h=Math.max(h,is.h*(1-d/is.r)**1.4);} return h;
}

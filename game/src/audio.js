// WebAudio engine hum, ring chime and wind — no audio files.
let ctx=null,osc=null,gain=null;
export function startAudio(){ if(ctx) return; try{ctx=new AudioContext(); osc=ctx.createOscillator(); gain=ctx.createGain();
 osc.type='sawtooth'; osc.frequency.value=72; gain.gain.value=.035; const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=420;
 osc.connect(f).connect(gain).connect(ctx.destination); osc.start();}catch(e){} }
export function engine(speed){ if(osc) osc.frequency.value=58+speed*1.1; }
export function chime(ok=true){ if(!ctx) return; const o=ctx.createOscillator(),g=ctx.createGain(); o.type='sine';
 o.frequency.value=ok?880:220; g.gain.setValueAtTime(.12,ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.5);
 o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+.55); }

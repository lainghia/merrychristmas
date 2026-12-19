const $=q=>document.querySelector(q),rand=Math.random,pick=a=>a[Math.floor(rand()*a.length)],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,
 paths={
snow:'M12 1v22M2.5 6.5l19 11m0-11-19 11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4m12 0-1 4 4 1M3 14l4 1-1 4m12 0-1-4 4-1',
sound:'M6 10a6 6 0 0112 0q0 5 2.5 7h-17Q6 15 6 10M10 20q2 3 4 0M12 2v2M3 5l-1 3m19-3 1 3',
bag:'M8 7L6 2l4 1 2-2 2 2 4-1-2 5c10 11 5 15-4 15S-2 18 8 7h8m-6 6 2-2 2 2-2 3z',
back:'M20 12H4l7-7M4 12l7 7',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
hand:'M8 14V6a1.5 1.5 0 013 0v5q2-2 3 0 2-1 3 1 3-1 3 2v3l-2 5h-8l-6-7q-1-3 2-2l2 1M4 8a5.5 5.5 0 1111-2',
star:'M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z',
candy:'M4 21L14 5q3-4 6 0t-2 6M5 16l4 2m0-8 4 2m0-8 3 2',
cookie:'M9 8a4 4 0 116 0h5a2 2 0 010 4h-4l3 7q0 4-4 2l-3-5-3 5q-4 2-4-2l3-7H4a2 2 0 010-4zM12 10v1m0 2v1',
close:'M5 5l14 14M5 19L19 5'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
let ac,out,bus,music,beat,track,idx=0
function tone(f,d=.55,v=.055,delay=0,type='sine',end=f,b=out){
 if(!ac||!S.sound)return
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(b);o.start(t);o.stop(t+d)
}
function rustle(v=.05,d=.3){
 if(!ac||!S.sound)return
 let n=ac.createBuffer(1,Math.floor(ac.sampleRate*d),ac.sampleRate),a=n.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(rand()-.5)*v*(1-i/a.length)**3
 let o=ac.createBufferSource();o.buffer=n;o.connect(out);o.start()
}
function bell(f=660){[1,1.25,1.5,2].forEach((x,i)=>tone(x*f,1,.046,.099*i))}
async function loadMusic(player){
 const parts=[]
 const stream=window.MediaSource?.isTypeSupported('audio/mpeg') ? new MediaSource() : null
 let buffer
 if(stream){
  const ready=new Promise(resolve=>stream.addEventListener('sourceopen',resolve,{once:true}))
  player.src=URL.createObjectURL(stream)
  await ready
  try{buffer=stream.addSourceBuffer('audio/mpeg')}catch{}
 }
 for(let i=0;i<18;i++){
  const url='music/noel-'+String(i).padStart(2,'0')+'.bin'
  let part
  for(let attempt=0;!part;attempt++){
   try{
    const response=await fetch(url+'?v=2-'+attempt)
    if(!response.ok)throw Error('HTTP '+response.status)
    const bytes=await response.arrayBuffer()
    if(bytes.byteLength!==(i===17?282900:1500000))throw Error('Incomplete audio')
    part=bytes
   }catch(err){
    console.warn('Retrying music',i,err.message)
    await new Promise(resolve=>setTimeout(resolve,Math.min(8000,500*2**attempt)))
   }
  }
  parts.push(part)
  if(buffer){
   try{
    await new Promise((resolve,reject)=>{
     buffer.onupdateend=resolve
     buffer.onerror=reject
     buffer.appendBuffer(part)
    })
   }catch{buffer=null}
  }
 }
 if(buffer){
  try{stream.endOfStream();console.info('Music ready',player.duration);return}catch{}
 }
 console.info('Music ready',parts.length)
 player.src=URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'}))
 if(S.sound&&!document.hidden)player.play().catch(()=>{})
}
function score(){
 if(!ac||!S.sound||document.hidden)return
 if(!track){
  track=new Audio()
  loadMusic(track).catch(err=>{console.warn('Music unavailable',err);track=null})
  track.loop=true
  track.volume=.35
 }
 if(track.paused)track.play().catch(()=>{})
}
function audio(){
 if(!S.sound)return
 if(!ac){let A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;out=ac.createGain();out.connect(ac.destination)}
 ac.resume();out.gain.value=1;score()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){ac?.suspend();track?.pause()}else if(S.sound){ac?.resume();track?.play().catch(()=>{})}})
const canvas=$('#air'),ctx=canvas.getContext('2d'),flakes=Array.from({length:innerWidth<700?68:155},()=>[rand(),rand(),rand()**2]),parts=[]
let W,H,last=0,lit=false,next=0
function size(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
size();addEventListener('resize',size)
function spark(x,y,v,u,c,d=60,r=2){if(parts.length<950)parts.push({x,y,v,u,c,d,m:d,r})}
function burst(x,y,shape=Math.floor(rand()*4)){
 let c=pick(['#ffc45f','#fff0bc','#ff8fac','#9aeaff','#d1afff']),s=Math.min(W/98,6)
 rustle(.09,.65);tone(122,.42,.1,0,'sine',32)
 for(let i=0;i<(reduced?10:112);i++){
 let a=rand()*6.283,r=s*(.65+rand()*.45),v=Math.sin(a),u=Math.cos(a)
 if(shape===1){u=-(13*u-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;v=v**3;r=s}
 if(shape===2)r=s*(.48+.5*(1-Math.abs((a*5/Math.PI)%2-1)))
 if(shape===3){r*=rand();c='#ffdd91'}
 spark(x,y,v*r,u*r,c,45+rand()*45,1+rand()*1.4)
 }}
function frame(t){
 requestAnimationFrame(frame);if(t-last<(reduced?60:15))return
 let dt=Math.min(3,(t-last)/16.67);last=t;ctx.clearRect(0,0,W,H)
 if(lit&&!reduced&&t>next){next=t+900;let x=W*(rand()*.8+.1),y=H*(rand()*.42+.09);spark(x,H,0,(y-H)/27,'#fff9ae',27,3);setTimeout(()=>{if(lit)burst(x,y)},450)}
 if(S.n!==3&&S.n!==4&&!reduced){
 ctx.fillStyle='white';for(let f of flakes){
 let r=f[2];f[1]=(f[1]+(.24+r*.95)*dt/H)%1;f[0]=(1+f[0]+Math.sin(t/2000+r*50)*dt*.45/W)%1
 ctx.globalAlpha=.35+.29*Math.sin(t*.001+r*30)+.25*r;ctx.beginPath();ctx.arc(W*f[0],H*f[1],.55+2*r,0,7);ctx.fill()}}
 ctx.globalCompositeOperation='lighter'
 for(let i=parts.length-1;i>=0;i--){let p=parts[i];p.d-=dt;if(p.d<0){parts.splice(i,1);continue}
 ctx.globalAlpha=p.d/p.m;ctx.strokeStyle=p.c;ctx.lineWidth=p.r;ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=p.v*dt;p.y+=p.u*dt;ctx.lineTo(p.x+p.v*2,p.y+p.u*2+.8);ctx.stroke();if(p.m>30){p.v*=.98;p.u=p.u*.98+.049}}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}

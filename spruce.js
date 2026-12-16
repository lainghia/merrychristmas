// Project cylindrical coordinates onto a 600 × 760 stage. Cache only individual twigs.
function growFir(canvas,memory=false){
 const ctx=canvas.getContext('2d'),tau=2*Math.PI
 const density=Math.min(2,Math.max(1,innerWidth/980))
 canvas.width=Math.round(600*density);canvas.height=Math.round(760*density)
 ctx.scale(canvas.width/600,canvas.height/760)
 let seed=20261225
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const point=(c,x,y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
 function stroke(c,x,y,X,Y,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function sprig(){
  const card=document.createElement('canvas');card.width=340;card.height=220
  const c=card.getContext('2d');c.lineCap='round'
  function twig(x,y,a,l,depth){
   let dx=Math.cos(a),dy=Math.sin(a)
   stroke(c,x,y,x+l*dx,y+l*dy,'#23342e',depth*2+1)
   if(depth){
    for(let i=1;i<=12;i++){
     let t=i/13
     for(let side of [-1,1])twig(x+dx*l*t,y+dy*l*t,a+side*(.48+random()*.4),l*(.39-.28*t)*(.75+.4*random()),depth-1)
    }
   }else{
    const shades=['#082b29','#103d36','#185044','#2e6955','#568475','#8aa598']
    for(let i=0;i<34;i++){
     let t=random(),b=a+(random()-.5)*2.3,s=6+random()*11
     let X=x+l*t*dx,Y=y+l*t*dy
     stroke(c,X,Y,X+s*Math.cos(b),Y+s*Math.sin(b),shades[Math.floor(random()*4+t*1.9)],1+random()*1.6)
    }
    if(random()<.095)for(let i=0;i<10;i++)point(c,x+dx*l*random(),y+dy*l*random()-4,random()*3+1,'#d1e8f1bb')
   }
  }
  twig(5,109,0,310,2);return card
 }
 const twigs=Array.from({length:6},sprig)
 const branches=[],balls=[],lights=[],ribbons=[]
 const radius=t=>22+211*Math.pow(t,.92)
 for(let k=0;k<22;k++){
  let t=k/21,count=10+Math.floor(13*t)
  for(let j=0;j<count;j++)branches.push({a:tau*j/count+k*2.4+random()*.12,y:73+t*482+random()*15,r:radius(t)*((.90+random()*.18)+(.082*Math.sin(k*1.47))),t,card:twigs[j%6],dy:random()*24})
 }
 for(let k=0;k<8;k++){
  let n=3+k,t=(k+.82)/8.2
  for(let i=0;i<n;i++)balls.push({a:i*tau/n+k*2.37,y:87+t*580+random()*30-12,r:radius(t)*.98,size:10+random()*6+4*t,color:Math.floor(random()*5),hit:-Infinity})
 }
 for(let k=0;k<7;k++){
  let row=[]
  for(let i=0;i<=120;i++){
   let a=i*tau/120,t=.105+.145*k+.041*Math.cos(4*a+k*1.7),p={a,r:radius(t)*.93,y:82+566*t,phase:random()*tau}
   row.push(p);if(i%3===0&&i<120)lights.push(p)
  }ribbons.push(row)
 }
 const themes=[['#ffb541','#ffdb79','#fff6be'],['#9cfdf3','#6699ff','#fffaff'],['#ff4c79','#ffc960','#ab82ff','#59efbf']]
 let dirtyFlag=true
 const dressing=memory?null:dressTree(canvas,balls,()=>{dirtyFlag=true})
 let angle=dressing?.angle||0,speed=0,theme=0,progress=0,drag=null,lastTick=0,dirty=true,alive=true
 function project(p){let a=p.a+angle,z=Math.cos(a);p.x=300+Math.sin(a)*p.r;p.z=z;p.Y=p.y+z*p.r*.109}
 const halo=(x,y,r,color)=>{
  let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');point(ctx,x,y,r,g)
 }
 const layer=document.createElement('canvas')
 layer.width=canvas.width;layer.height=canvas.height
 const foliage=layer.getContext('2d');foliage.scale(canvas.width/600,canvas.height/760)
 let cachedAngle
 function paintBranches(ctx){
  ctx.clearRect(0,0,600,760)
  ctx.save();ctx.translate(300,699);ctx.scale(1,.135);halo(0,0,290,'#041325');ctx.restore()
  stroke(ctx,300,100,300,697,'#482626',38);stroke(ctx,289,605,289,697,'#956040',8)
  for(let p of branches)project(p)
  branches.sort((a,b)=>b.y-a.y+(a.z-b.z)*18)
  for(let p of branches){
   let dx=p.x-300,dy=22+69*p.t+p.dy+p.z*p.r*.13
   let len=Math.hypot(dx,dy),wide=(29+p.t*84)*(1+.14*p.z)
   ctx.save();ctx.translate(300,p.y);ctx.rotate(Math.atan2(dy,dx));ctx.drawImage(p.card,-4,-wide/2,len*1.09,wide);ctx.restore()
  }
 }
 function draw(time){
  if(angle!==cachedAngle){paintBranches(foliage);cachedAngle=angle}
  ctx.clearRect(0,0,600,760)
  ctx.save()
  ctx.filter=['none','hue-rotate(48deg) brightness(1.17)','grayscale(.92) brightness(1.92)','hue-rotate(178deg) brightness(1.52) saturate(1.8)'][dressing?.config.leaves||0]
  ctx.drawImage(layer,0,0,600,760);ctx.restore()
  const cfg=dressing?.config||{theme:0,leaves:0,rows:7}
  theme=cfg.theme
  for(let row of ribbons){
   const index=ribbons.indexOf(row)
   const enabled=cfg.rows===1?index===3:cfg.rows>1&&Array.from({length:cfg.rows},(_,i)=>Math.round(i*6/(cfg.rows-1))).includes(index)
   row.forEach(p=>p.enabled=enabled)
   if(!enabled)continue
   ctx.beginPath()
   for(let p of row){project(p);if(p.z<.02)ctx.moveTo(p.x,p.Y);else ctx.lineTo(p.x,p.Y)}
   ctx.strokeStyle='#794621';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#ffe39c';ctx.lineWidth=1.25;ctx.stroke()
  }
  for(let p of lights){
   if(!p.enabled||p.z<.03)continue
   let color=themes[theme][Math.floor(p.phase*12)%themes[theme].length]
   let on=progress>0&&(p.Y>680-progress*690)
   if(on){
    let b=reduced?1:.84+.16*Math.cos(time/340+p.phase)
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=b*.54;halo(p.x,p.Y,17*b,color);ctx.globalAlpha=1
    point(ctx,p.x,p.Y,4.1,color);point(ctx,p.x,p.Y,2.6,'#fffce8');ctx.globalCompositeOperation='source-over'
   }else point(ctx,p.x,p.Y,3.8,color)
  }
  if(dressing&&angle!==dressing.angle)dressing.project(angle)
 }
 function tick(t){
  if(!alive||!canvas.isConnected)return
  if(!pop.open&&t-lastTick>29&&(dirtyFlag||dirty||Math.abs(speed)>.0005||(!reduced&&progress>0))){
   if(!drag){if(Math.abs(speed)>.0005){angle+=speed;speed*=.91}else speed=0}
   if(dressing&&!drag&&Math.abs(speed)<=.0005&&angle!==S.treeAngle){S.treeAngle=angle;save()}
   draw(t);lastTick=t;dirty=false;dirtyFlag=false
  }
  requestAnimationFrame(tick)
 }
 function touch(e){dressing?.tap(e)}
 canvas.onpointerdown=e=>{if(!e.isPrimary||canvas.parentElement.inert)return;canvas.setPointerCapture(e.pointerId);speed=0;drag={x:e.clientX,start:e.clientX,y:e.clientY,moved:false}}
 canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  let dx=e.clientX-drag.x
  if(Math.hypot(e.clientX-drag.start,e.clientY-drag.y)>5)drag.moved=true
  if(drag.moved){angle+=dx*.011;speed=reduced?0:Math.max(-.14,Math.min(.14,dx*.008));dirty=true}
  drag.x=e.clientX
 }
 canvas.onpointerup=e=>{if(drag&&e.isPrimary){if(!drag.moved)touch(e);drag=null}}
 canvas.onpointercancel=()=>{drag=null;speed=0}
 canvas.onkeydown=e=>{if(!canvas.parentElement.inert&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.25:.25;dirty=true}}
 draw(0);requestAnimationFrame(tick)
 return {
  set level(v){progress=v;dirty=true},
  lock(viewing){
   canvas.parentElement.inert=viewing
   drag=null;speed=0;dressing?.cancel()
   if(dressing)S.treeAngle=angle
  },
  rotate(){if(!canvas.parentElement.inert){angle+=Math.PI/5;dirty=true}},
  stop(){alive=false;dressing?.cancel()}
 }
}

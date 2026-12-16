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
 const paints=[['#ff8d7e','#ce142d','#51041c'],['#fff2ba','#f6ab2c','#934212'],['#adf6ed','#19a79a','#074456'],['#fffaff','#cddcf3','#535d80'],['#ffcfe6','#da598d','#812650']]
 const dressing=memory?null:dressTree(canvas)
 let angle=dressing?.angle||0,speed=0,theme=0,progress=0,visible=[],drag=null,lastTick=0,dirty=true,alive=true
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
  ctx.clearRect(0,0,600,760);ctx.drawImage(layer,0,0,600,760)
  for(let row of ribbons){
   ctx.beginPath()
   for(let p of row){project(p);if(p.z<.02)ctx.moveTo(p.x,p.Y);else ctx.lineTo(p.x,p.Y)}
   ctx.strokeStyle='#794621';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#ffe39c';ctx.lineWidth=1.25;ctx.stroke()
  }
  for(let p of lights){
   if(p.z<.03)continue
   let color=themes[theme][Math.floor(p.phase*12)%themes[theme].length]
   let on=progress>0&&(p.Y>680-progress*690)
   if(on){
    let b=reduced?1:.84+.16*Math.cos(time/340+p.phase)
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=b*.54;halo(p.x,p.Y,17*b,color);ctx.globalAlpha=1
    point(ctx,p.x,p.Y,4.1,color);point(ctx,p.x,p.Y,2.6,'#fffce8');ctx.globalCompositeOperation='source-over'
   }else point(ctx,p.x,p.Y,3.2,'#f5d276')
  }
  if(dressing&&angle!==dressing.angle)dressing.project(angle)
  if(memory)return
  visible=[]
  for(let p of balls){project(p);if(p.z>=.22)visible.push(p)}
  visible.sort((a,b)=>a.z-b.z)
  for(let p of visible){
   let elapsed=time-p.hit,wave=elapsed<1450&&!reduced?Math.sin(elapsed/61)*Math.exp(-elapsed/420):0
   let r=p.size*(.78+.24*p.z)*(1+.32*Math.abs(wave)),x=p.x+wave*21,y=p.Y
   let [light,base,shade]=paints[p.color]
   if(elapsed<600)halo(x,y,r*2.9,light)
   stroke(ctx,p.x,p.Y-r-15,x,y,'#ffe3a5',1.7)
   ctx.fillStyle='#d8a24e';ctx.fillRect(x-r*.28,y-r-4,r*.56,7)
   let g=ctx.createRadialGradient(x-r*.4,y-r*.5,1,x,y,r)
   g.addColorStop(0,light);g.addColorStop(.52,base);g.addColorStop(.9,shade);g.addColorStop(1,base)
   point(ctx,x,y,r,g);point(ctx,x-r*.34,y-r*.46,r*.19,'#ffffffec')
   ctx.beginPath();ctx.arc(x,y,r*.78,.27,1.26);ctx.strokeStyle=light;ctx.lineWidth=1.3;ctx.stroke()
  }
 }
 function tick(t){
  if(!alive||!canvas.isConnected)return
  if(!pop.open&&t-lastTick>29&&(dirty||Math.abs(speed)>.0005||(!reduced&&progress>0))){
   if(!drag){if(Math.abs(speed)>.0005){angle+=speed;speed*=.91}else speed=0}
   if(dressing&&!drag&&Math.abs(speed)<=.0005&&angle!==S.treeAngle){S.treeAngle=angle;save()}
   draw(t);lastTick=t;dirty=!reduced&&visible.some(p=>t-p.hit<1500)
  }
  requestAnimationFrame(tick)
 }
 function touch(e){
  if(dressing?.tap(e))return
  let rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*600/rect.width,y=(e.clientY-rect.top)*760/rect.height
  let near=visible.map(p=>[Math.hypot(p.x-x,p.Y-y),p]).sort((a,b)=>a[0]-b[0])[0]
  if(near&&near[0]<Math.max(32,22*600/rect.width)){
   let p=near[1];p.hit=performance.now();p.color=(p.color+1)%5
   tone([523,587,659,784,880,1046,1175][Math.min(6,Math.floor((700-p.Y)/90))],1.35,.13)
  }else{speed=reduced?0:(x<300?-.035:.035);rustle(.1)}
  for(let i=0;i<32;i++)spark(e.clientX,e.clientY,rand()*6-3,rand()*6-4,'#ffe591',40,2)
  dirty=true
 }
 canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);speed=0;drag={x:e.clientX,start:e.clientX,y:e.clientY,moved:false};speed=0}
 canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  let dx=e.clientX-drag.x
  if(Math.hypot(e.clientX-drag.start,e.clientY-drag.y)>5)drag.moved=true
  if(drag.moved){angle+=dx*.011;speed=reduced?0:Math.max(-.14,Math.min(.14,dx*.008));dirty=true}
  drag.x=e.clientX
 }
 canvas.onpointerup=e=>{if(drag&&e.isPrimary){if(!drag.moved)touch(e);drag=null}}
 canvas.onpointercancel=()=>{drag=null;speed=0}
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.25:.25;dirty=true}}
 draw(0);requestAnimationFrame(tick)
 return {set level(v){progress=v;dirty=true},palette(){theme=(theme+1)%themes.length;dirty=true;bell(440);return ['Nắng vàng','Băng xanh','Kẹo ngọt'][theme]},stop(){alive=false;dressing?.cancel()}}
}

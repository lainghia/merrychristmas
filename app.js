const main=$('main'),pop=$('dialog'),extras=$('#extras'),bong=$('#bong'),world=$('#world'),key='winter-'+D.year
const fresh=()=>({n:1,name:'',sound:true,g:[],found:[],wish:'',fortune:'',done:false,picked:[],decorations:[],treeAngle:0})
let S=fresh(),timers=[],idle,msg,album=0,taps=0,pressed,opening=false,voice
try{Object.assign(S,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{}}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),nameOf=()=>safe(S.name||'người bạn ĐVP'),img=n=>'images/'+n+'.webp',pic=(n,c='')=>'<img class="'+c+'" src="'+img(n)+'" alt="" draggable="false">',btn=(label,act,c='primary')=>'<button class="'+c+'" onclick="'+act+'">'+label+'</button>',later=(fn,ms)=>timers.push(setTimeout(fn,reduced?Math.min(ms,150):ms)),dots=(num,total)=>'<div class="dots">'+Array.from({length:total},(_,i)=>'<i class="'+(i<num?'on':'')+'"></i>').join('')+'</div>'
const bg=['','village','village','room','room','pine','lake','village','village'],items=['sound','candy','cookie','snow','star'],labels=['Chuông vàng','Kẹo gậy','Bánh gừng','Tuyết pha lê','Ngôi sao nhỏ'],scenes=[1,2,3,5,6]
function modal(html,c=''){pop.className=c;pop.innerHTML=btn(icon('close'),'pop.close()','close')+html;pop.querySelector('button').ariaLabel='Đóng';if(!pop.open)pop.showModal();pop.scrollTop=0}
function say(s){let a=$('aside');a.textContent=s;a.classList.add('show');clearTimeout(msg);msg=setTimeout(()=>a.classList.remove('show'),3400)}
function jump(el){el?.animate([{transform:'rotate(-6deg)'},{transform:'translateY(-17px) rotate(8deg)'},{transform:'none'}],{duration:550})}
function snooze(){clearTimeout(idle);idle=setTimeout(()=>{if(!pop.open&&!lit){bong.classList.add('sleep');say('Ngáp… Bông chợp mắt một chút nha.');setTimeout(()=>bong.classList.remove('sleep'),3500)}},35000)}
bong.onclick=()=>{jump(bong);tone(610,.34,.08,0,'triangle',190);rustle(.11);say('Hắt xì! '+pick(D.talk))}
function soundUI(){$('#sound').innerHTML=icon('sound');$('#sound').classList.toggle('off',!S.sound);$('#sound').ariaLabel=S.sound?'Tắt âm thanh':'Bật âm thanh'}
$('#sound').onclick=()=>{S.sound=!S.sound;if(!S.sound){if(out)out.gain.value=0;track?.pause();voice?.pause()}else{audio();track?.play().catch(()=>{});bell()}soundUI();save()}
$('#brand').innerHTML=(D.logo?'<img src="'+D.logo+'">':icon('snow'))+'<span>'+D.team+'<small>CHRISTMAS '+D.year+'</small></span>'
for(let k of ['back','map','bag'])$('#'+k).innerHTML=icon(k)
$('#back').onclick=()=>{
 if(S.n===7&&stage!=='off')return editTree()
 go(S.n===5&&!S.fortune?3:S.n-1)
}
$('#map').onclick=atlas
$('#bag').onclick=()=>modal('<small>TRUY TÌM PHÉP MÀU</small><h2>Túi của Bông</h2>'+items.map((k,i)=>btn(icon(k)+labels[i]+(S.found.includes(i)?' ✓':'  ·  Tìm ngay'),'go('+scenes[i]+')','row')).join('')+(S.found.length===5?btn('Vào phòng bí mật','secret()'):'<p>Tìm đủ 5 món để mở căn phòng bí mật.</p>'))
function collect(i,e){if(S.found.includes(i))return;S.found.push(i);save();bell(400+i*100);let a=e.getBoundingClientRect(),b=$('#bag').getBoundingClientRect();e.animate([{filter:'brightness(3)'},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale(.2)'}],{duration:600}).onfinish=()=>{e.remove();jump($('#bag'));if(S.found.length===5)$('#bag').click();else say(labels[i]+' · '+S.found.length+'/5 vật phẩm')}}
function secret(){modal('<small>CHRISTMAS EXPLORER · ĐVP '+D.year+'</small><h2>Phòng bí mật</h2>'+btn(pic('toy0'),'musicBox(this)','model')+'<p>Chạm để mở hộp nhạc</p>')}
function musicBox(el){el.classList.add('spin');bell();[392,523,659,784,659,587,523].forEach((x,i)=>tone(x,1,.09,i*.3));el.nextElementSibling.innerHTML='Bạn đã tìm được tất cả những món quà nhỏ, nhưng có một món quà mà Bông nghĩ bạn đã có từ rất lâu rồi.<br>Đó là những người đã cùng bạn tạo nên những năm tháng thanh xuân thật đẹp.<hr><b>Thư từ Ban Chỉ huy</b><br>'+D.secret}
function atlas(){modal('<h2>Làng Giáng sinh</h2><div class="atlas">'+[1,3,5,6,7,8].map((x,i)=>btn(['Hộp thư Bắc Cực','Xưởng quà','Cây thông ký ức','Hồ điều ước','Quảng trường','Thiệp của bạn'][i],'go('+x+')','pin')).join('')+'</div>'+(S.found.length===5?btn('Phòng bí mật','secret()'):''))}
function restart(){S={...fresh(),sound:S.sound};go(1)}
function go(n){
 if(fir){fir.stop();fir=null;cancelAnimationFrame(showId)}
 timers.forEach(clearTimeout);timers=[];clearTimeout(pressed);opening=lit=false;voice?.pause();pop.close();$('aside').classList.remove('show')
 S.n=n;if(n===8)S.done=true;save();score();snooze()
 document.body.className='s'+n;world.style.backgroundImage='url('+img(bg[n])+')';world.style.transform='';$('#back').hidden=n===1;$('#map').hidden=!S.done
 extras.innerHTML='';main.innerHTML='';main.scrollTop=0
 let j=scenes.indexOf(n)
 if(j>=0&&!S.found.includes(j))extras.innerHTML='<button aria-label="'+labels[j]+'" class="find" onclick="collect('+j+',this)">'+(j===2?pic('toy4'):icon(items[j]))+'</button>'
 ;[null,home,letter,workshop,magic,memories,wish,square,end][n]()
 if(n<8)new Image().src=img(bg[n+1])
 if(!reduced)main.animate([{opacity:0,transform:['','scale(.95)','translateY(25vh) scale(.4)','scale(1.16)','translateY(-10vh)','rotateY(35deg)','scale(.72)','scale(1.23)','translateY(4vh)'][n]},{opacity:1,transform:'none'}],{duration:740,easing:'ease-out'})
}
function clock(){let el=$('#count');if(!el)return;let d=(Date.parse(D.year+'-12-25T00:00:00+07:00')-Date.now())/1000;el.innerHTML=d>0?'CÒN '+Math.floor(d/86400)+' NGÀY  ·  '+[3600,60,1].map((x,i)=>String(Math.floor(d/x)%(i?60:24)).padStart(2,'0')).join(' : '):'MERRY CHRISTMAS · '+D.year}
setInterval(clock,1000)
function home(){
 main.innerHTML='<section class="home"><div class="tag"><i></i> ✦ <span>One little letter, lots of love.</span> ✦ <i></i></div><div class="float"><button id="mail" aria-label="Mở phong thư">'+pic('mail')+'<span>To: <b id="to">Đại gia đình ĐVP</b><br>From: Santa Claus</span></button></div><h1>Có một bức thư dành cho bạn…</h1>'+btn(icon('hand')+'Chạm nhẹ để khám phá nhé!','ask()','invite')+'</section><footer id="count"></footer>';clock()
 $('#mail').onclick=ask;$('#mail').onpointermove=e=>{if(reduced||opening)return;let r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*17+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*17+'deg)'}
 $('#mail').onpointerleave=e=>e.currentTarget.style.transform=''
 extras.innerHTML+='<button class="moon" aria-label="Mặt trăng" onclick="santa()"></button>'
}
function ask(){if(opening)return;bell();modal('<small>BƯU ĐIỆN BẮC CỰC</small><h2>Khoan đã! Ông già Noel quên mất một điều…</h2><form id="who"><label for="nickname">Bông nên viết tên ai lên tấm thiệp này nhỉ?</label><input id="nickname" placeholder="Tên hoặc biệt danh" maxlength="32" autocomplete="given-name"><button class="primary">Đó chính là mình!</button></form>'+btn('Bỏ qua','openMail("")'.replaceAll('"',"'"),'link'));$('#nickname').value=S.name;$('#who').onsubmit=e=>{e.preventDefault();openMail($('#nickname').value.trim())}}
function openMail(v){if(opening)return;opening=true;S.name=v;save();pop.close();$('#to').textContent=v||'Đại gia đình ĐVP';$('#mail').classList.add('open');rustle();bell();later(()=>burst(W/2,H*.43,2),750);later(()=>go(2),1650)}
function letter(){
 main.innerHTML='<article class="paper letter"><small>✧　 BẮC CỰC　·　25.12.'+D.year+'　 ✧</small><h2>Merry Christmas!</h2><b>Gửi '+nameOf()+' thân mến,</b>'+D.letter.map((s,i)=>'<p style="animation-delay:'+i*.68+'s">'+s+'</p>').join('')+'<div class="sign">Thương gửi,<br>Đại gia đình '+D.team+' ♡</div><center>Ơ kìa… hình như vẫn còn điều gì đó ở dưới gốc cây!<br>'+btn('Đi tìm quà thôi!','go(3)')+'</center></article>'
 $('.letter').onclick=e=>e.currentTarget.classList.add('read');later(()=>bell(494),4300)
}
function workshop(){
 main.innerHTML='<section><h2>Những món quà nhỏ,<br>những yêu thương lớn</h2><div id="progress"></div><div class="grid">'+D.gifts.map(([t],i)=>'<button aria-label="'+t+'" style="--i:'+i+'" class="gift '+(S.g.includes(i)?'used':'')+'" onclick="gift('+i+',this)">'+pic('g'+i%9)+'</button>').join('')+'</div>'+btn('Tiếp tục  →','go(S.g.length===D.gifts.length?4:5)')+'</section>';progress()
 extras.innerHTML+=['Quả cầu tuyết','Người tuyết','Mèo ngủ','Chocolate'].map((s,i)=>'<button class="toy t'+i+'" aria-label="'+s+'" onclick="toy('+i+',this)">'+pic('toy'+i)+'</button>').join('')+'<button class="fire" aria-label="Lò sưởi" onclick="rustle(.2);flash()"></button>'
 let start;$('.t0').onpointerdown=e=>start=e.clientX;$('.t0').onpointermove=e=>{if(e.buttons)e.currentTarget.style.transform='rotateY('+(e.clientX-start)+'deg)'};$('.t0').onpointerup=e=>e.currentTarget.style.transform=''
}
function flash(){$('#light').animate([{opacity:.75},{opacity:0}],{duration:900})}
function toy(i,e){jump(e);if(i===0){bell();burst(W*.2,H*.7);say(pick(['Mong bạn gặp thật nhiều người tử tế.','Một cái ôm ấm áp đang trên đường tới!','Hôm nay, hãy dành chút dịu dàng cho mình nhé.']))}if(i===1)bell(400);if(i===2){tone(520,.25,.08,0,'triangle',890);tone(860,.45,.08,.21,'triangle',390)}if(i===3)say('♡ Một cốc ấm áp dành cho bạn!')}
function progress(){$('#progress').innerHTML=(S.g.length?'Đã mở '+S.g.length+' / '+D.gifts.length:'Có '+D.gifts.length+' món quà đang chờ bạn khám phá đấy!')+dots(S.g.length,D.gifts.length)}
function gift(i,e){
 if(opening)return;opening=true;let fresh=!S.g.includes(i)
 if(fresh)S.g.push(i);save();progress();if(fresh)e.classList.add('opening');e.classList.add('used');jump(bong);rustle();bell(360+i*52)
 let r=e.getBoundingClientRect();burst(r.x+r.width/2,r.y,i%4)
 later(()=>{opening=false;modal('<small>MÓN QUÀ SỐ '+(i+1)+'</small>'+pic('g'+i%9,'prize')+'<h2>'+D.gifts[i][0]+'</h2><p>'+D.gifts[i][1]+'</p>'+btn(fresh&&S.g.length===D.gifts.length?'Nghe tiếng chuông lạ…':'Cất vào tim',fresh&&S.g.length===D.gifts.length?'go(4)':'pop.close()'));if(fresh&&S.g.length===D.gifts.length)pop.onclose=()=>{pop.onclose=null;if(S.n===3)go(4)}},fresh?520:0)
}
function magic(){
 bell();main.innerHTML='<section><h2>Ủa… món này không có trong<br>danh sách của Bông mà?</h2><button id="gold" aria-label="Giữ để mở">'+pic('g2')+'</button><small>SPECIAL DELIVERY FROM '+(+D.year+1)+'</small><p>Nhấn giữ hộp quà trong 2 giây</p>'+btn('Bỏ qua','go(5)','link')+'</section>'
 let g=$('#gold'),stop=()=>{clearTimeout(pressed);g.classList.remove('hold')},start=()=>{stop();g.classList.add('hold');tone(210,2,.06,0,'sine',1050);pressed=setTimeout(()=>{S.fortune||=pick(D.fortunes);save();bell();burst(W/2,H/2);main.innerHTML='<section class="paper ticket"><small>VÉ VÀNG　✦　'+(+D.year+1)+'</small><h2>'+nameOf()+' ơi…</h2><p>'+S.fortune+'</p>'+btn('Lưu vé vàng','downloadCard(true)')+btn('Cây thông ký ức →','go(5)','link')+'</section>'},2000)}
 g.onpointerdown=e=>{g.setPointerCapture(e.pointerId);start()};g.oncontextmenu=e=>e.preventDefault();g.onpointerup=g.onpointercancel=g.onkeyup=stop;g.onkeydown=e=>{if(!e.repeat&&[' ','Enter'].includes(e.key))start()}
}
let currentFrame=-1
function photos(i){
 const m=D.memories[i]
 return [m.photo,...(m.photos||[])].filter(Boolean).map(x=>x.includes('/')?x:img(x))
}
const chapter=['Big Game','Đông Ấm','Tuyển quân','Sinh hoạt Đội','Đời thường']
const keepsakes=[[50,22],[32,45],[68,45],[24,73],[76,73]]
function memories(){
 if(S.memoryVersion!==2){S.picked=[];S.memoryVersion=2;save()}
 const seen=S.picked||[]
 const charms=D.memories.map((m,i)=>{
  const [x,y]=keepsakes[i]
  return '<button class="keepsake '+(seen.includes(i)?'seen':'')+'" style="left:'+x+'%;top:'+y+'%;--delay:-'+(.58*i)+'s" onclick="pluck(this,'+i+')" aria-label="'+safe(chapter[i])+'"><span class="locket"><span class="orb"><img src="'+photos(i)[0]+'" alt="" draggable="false"></span><strong>'+safe(chapter[i])+'</strong></span></button>'
 }).join('')
 main.innerHTML='<section class="grove"><div class="groveIntro"><small>ĐVP　✦　SỔ LƯU NIỆM</small><h2>Cây thông <em>ký ức</em></h2><p>Hái một quả châu để mở lại những ngày mình đã cùng nhau đi qua.</p><div class="tally" aria-live="polite"></div></div><div class="memoryFir"><canvas aria-hidden="true"></canvas><div class="crest">✦</div>'+charms+'</div><div class="groveFoot">'+btn('Đến hồ điều ước →','go(6)')+'</div></section>'
 fir=growFir($('.memoryFir canvas'),true);fir.level=1
 tally()
}
function tally(){
 const n=S.picked?.length||0
 $('.tally').innerHTML=dots(n,D.memories.length)+(n===D.memories.length?'Cảm ơn vì thanh xuân này có chúng ta.':'Đã hái '+n+' / '+D.memories.length+' kỷ niệm')
}
function pluck(el,i){
 if(opening)return
 opening=true;bell(460+i*42)
 let r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
 el.classList.add('picked')
 if(!reduced){
  for(let j=0;j<30;j++)spark(x,y,rand()*5-2.5,rand()*-4,'#ffdb78',50,2)
  const dx=innerWidth/2-x,dy=innerHeight*.54-y
  el.animate([{transform:'rotate(0)'},{transform:'translate(0,12px) rotate(-12deg)',offset:.23},{transform:'translate('+dx+'px,'+dy+'px) rotate(7deg) scale(1.65)',opacity:1,offset:.86},{transform:'translate('+dx+'px,'+dy+'px) scale(2)',opacity:0}],{duration:680,easing:'ease-in-out',fill:'forwards'})
 }
 later(()=>{
  opening=false;book(i)
  el.getAnimations?.().forEach(a=>a.cancel())
  el.classList.remove('picked')
 },reduced?0:670)
}
function book(i,j=-1){
 album=(i+D.memories.length)%D.memories.length
 if(S.n===5){
  S.picked||=[]
  if(!S.picked.includes(album)){S.picked.push(album);save()}
  document.querySelectorAll('.keepsake')[album]?.classList.add('seen');tally()
 }
 const m=D.memories[album],list=photos(album),grid=j===-1
 currentFrame=grid?-1:(j+list.length)%list.length
 const frame=k=>'<img '+(grid?'loading="lazy" ':'')+'src="'+list[k]+'" alt="'+safe(chapter[album]||m.title)+' · '+(k+1)+'" draggable="false"><span>'+(m.captions?.[k]?safe(m.captions[k]):'Kỷ niệm '+(k+1))+'</span>'
 let body=grid?'<div class="prints'+(m.realPhotos?' realPhotos':'')+'">'+list.map((_,k)=>'<button class="print" onclick="book(album,'+k+')" style="--k:'+k+'">'+frame(k)+'</button>').join('')+'</div><p>'+safe(m.note)+'</p>':'<figure class="print enlarged">'+frame(currentFrame)+'</figure>'
 const nav=grid?'Chương trình '+(album+1)+' / '+D.memories.length:'Ảnh '+(currentFrame+1)+' / '+list.length
 rustle()
 modal('<div class="scrap"><small>'+(m.date?safe(m.date)+'　·　':'')+(grid?list.length+' KHUNG HÌNH':'ĐVP　✦　'+D.year)+'</small><h2>'+safe(m.title)+'</h2>'+body+'<div class="turn"><button aria-label="Trước" onclick="turnPage(-1)">←</button><b>'+nav+'</b><button aria-label="Sau" onclick="turnPage(1)">→</button></div>'+(grid?'<div class="hint">Chạm ảnh để phóng to · Vuốt để đổi chương trình</div>':btn('Xem tất cả ảnh','book(album)','link'))+'</div>','journal')
 let el=$('.scrap'),start=null,swiped=false
 el.onpointerdown=e=>{start=[e.clientX,e.clientY];swiped=false}
 el.onpointercancel=()=>start=null
 el.onpointerup=e=>{
  if(!start)return
  let dx=start[0]-e.clientX,dy=start[1]-e.clientY
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;turnPage(Math.sign(dx))}
  start=null
 }
 el.addEventListener('click',e=>{if(swiped){e.stopPropagation();e.preventDefault()}},true)
}
function turnPage(d){
 if(currentFrame===-1)book(album+d)
 else book(album,(currentFrame+d+photos(album).length)%photos(album).length)
}
pop.addEventListener('keydown',e=>{
 if(!pop.classList.contains('journal'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turnPage(e.key==='ArrowRight'?1:-1)}
 if(e.key==='Escape'&&currentFrame>=0){e.preventDefault();book(album)}
})
function wish(){
 main.innerHTML='<section class="wish"><h2>Nếu được ước một điều vào đêm Giáng sinh này, bạn sẽ ước điều gì?</h2><form><textarea required maxlength="300" aria-label="Điều ước" placeholder="Mình ước…">'+safe(S.wish)+'</textarea><div id="left"></div><p>Chỉ lưu trên trình duyệt của bạn</p><button class="primary">Gửi lên những vì sao</button></form>'+btn('Đi thẳng đến quảng trường →','go(7)','link')+'</section>'
 let ta=$('textarea');ta.oninput=()=>{$('#left').textContent=ta.value.length+'/300';ta.setCustomValidity('')};ta.oninput()
 $('.wish form').onsubmit=e=>{e.preventDefault();if(!ta.value.trim()){ta.setCustomValidity('Viết một điều ước nhé!');ta.reportValidity();return}S.wish=ta.value.trim();save();rustle();bell();main.innerHTML='<section class="wish"><div class="plane">➤</div><h2>Điều ước của bạn đã được gửi đi.</h2><p>Mong rằng một ngày nào đó, khi nhìn lên bầu trời, bạn sẽ mỉm cười vì điều ấy đã trở thành hiện thực.</p>'+btn('Đọc lại','readWish()','link')+btn('Đến quảng trường','go(7)')+'</section>';later(()=>burst(W*.66,H*.18,2),1200)}
}
function readWish(){modal('<h2>Điều ước đêm đông</h2><p style="white-space:pre-wrap">'+safe(S.wish||'Bạn chưa viết điều ước nào.')+'</p>'+btn(S.wish?'Viết lại':'Viết điều ước','go(6)'))}
// Small vector ornaments rendered in the tray and on their own branches.
const charmsArt=[
 ['Nơ nhung','<path fill="url(#ruby)" d="M25 29L10 55 21 51 25 62 34 36 44 60 48 50 59 53 39 28Z"/><path fill="url(#ruby)" d="M31 25Q2 -1 4 19L5 34Q9 46 32 31Q61 46 60 29L59 14Q57 3 31 25Z"/><path fill="#840d28" d="M9 22L30 27 8 30M54 19L35 26 56 29"/><rect fill="url(#gold)" x="25" y="20" width="14" height="15" rx="5"/>'],
 ['Chuông vàng','<circle cx="32" cy="53" r="7" fill="#ed9935"/><path fill="url(#gold)" d="M7 47Q16 41 16 28C16 5 48 5 48 28Q48 40 57 47V52H7Z"/><path d="M10 45H54" stroke="#9b5316" stroke-width="3"/><path fill="url(#ruby)" d="M32 10Q8 -6 17 16L32 13Q56 24 48 3Z"/>'],
 ['Kẹo gậy','<g transform="rotate(26 32 32)" fill="none" stroke-linecap="round"><path d="M44 55V20a13 13 0 0 0-26 0" stroke="#fff5d5" stroke-width="13"/><path d="M44 55V20a13 13 0 0 0-26 0" stroke="#e42338" stroke-width="12" stroke-dasharray="6 7" stroke-linecap="butt"/></g>'],
 ['Bông tuyết','<g stroke="#e9ffff" stroke-width="4" stroke-linecap="round" fill="none">'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 32 32)" d="M32 3V32M23 10L32 18 41 10"/>').join('')+'</g><circle cx="32" cy="32" r="7" fill="#6edcff"/>'],
 ['Trái tim','<path fill="url(#ruby)" d="M32 58C-22 22 14 -8 32 15C52 -8 86 22 32 58Z"/><path d="M12 24Q12 16 20 15" fill="none" stroke="#fff0da" stroke-width="4" stroke-linecap="round"/>'],
 ['Sao vàng','<path fill="url(#gold)" d="M32 2L41 21 62 24 46 39 50 60 32 49 13 60 17 39 2 24 23 21Z"/><path fill="#fff8c5" d="M32 2V33L23 21M62 24L32 33 41 21M50 60L32 33 46 39M13 60L32 33 32 49M2 24L32 33 17 39"/>']
].map(([label,art])=>[label,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 64 64"><defs><linearGradient id="gold"><stop stop-color="#b05a12"/><stop offset=".33" stop-color="#fff6ab"/><stop offset=".7" stop-color="#ffb025"/><stop offset="1" stop-color="#d67516"/></linearGradient><radialGradient id="ruby" cx=".35" cy=".28" r=".8"><stop stop-color="#ff786a"/><stop offset=".5" stop-color="#e72136"/><stop offset="1" stop-color="#880423"/></radialGradient></defs><g stroke="#ffe9a8" stroke-width="1.25" stroke-linejoin="round">'+art+'</g></svg>')])
const glassTones=['#de1832','#ffb838','#188b8e','#b9d9fc','#ec6090']
charmsArt.push(['Quả châu',bauble(0)],['Bánh gừng',img('toy4')],['Người tuyết',img('toy1')],['Bông',img('bong')],['Quà xanh',img('g1')],['Quà đỏ',img('g0')])
function bauble(i){
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="0 0 100 100"><defs><radialGradient id="g" cx=".33" cy=".29" r=".74"><stop stop-color="#fff9ca"/><stop offset=".4" stop-color="'+glassTones[i]+'"/><stop offset=".76" stop-color="'+glassTones[i]+'"/><stop offset="1" stop-color="#45152e"/></radialGradient></defs><rect x="39" y="2" width="22" height="19" rx="3" fill="#ffd476"/><circle cx="50" cy="54" r="42" fill="url(#g)" stroke="#ffe5a8" stroke-width="2"/><path d="M10 50Q50 80 90 50M12 57Q50 87 88 57" stroke="#ffedb2" fill="none" stroke-width="3"/><ellipse cx="32" cy="34" rx="10" ry="6" transform="rotate(-42 32 34)" fill="white" opacity=".85"/></svg>')
}
function wardrobe(){
 return `<div class="studio">
 <div class="modes"><button data-page="shelf">Đồ treo</button><button data-page="settings">Cây & đèn</button><button data-page="adjust">Chỉnh món</button></div>
 <div class="drawer shelf"><div class="rack">${charmsArt.map(([name,url],k)=>'<button aria-pressed="false" title="'+name+'" aria-label="'+name+'" data-kind="'+k+'"><img alt="" draggable="false" src="'+url+'"></button>').join('')}</div>
 <button class="import">＋ Treo ảnh của mình</button><input hidden type="file" accept="image/jpeg,image/png,image/webp" class="localPhoto"></div>
 <div class="drawer settings" hidden>
 <label>Màu lá<select data-opt="leaves"><option value="0">Xanh thông</option><option value="1">Xanh băng</option><option value="2">Phủ bạc</option><option value="3">Hồng phấn</option></select></label>
 <label>Đỉnh cây<select data-opt="top"><option value="0">Sao vàng</option><option value="1">Nơ nhung</option><option value="2">Bông tuyết</option><option value="3">Để trống</option></select></label>
 <label>Dây đèn<select data-opt="rows">${[0,1,2,3,4,5,6,7].map(n=>'<option value="'+n+'">'+(n?n+' dây':'Không treo')+'</option>').join('')}</select></label>
 <label>Màu đèn<select data-opt="theme"><option value="0">Nắng vàng</option><option value="1">Băng xanh</option><option value="2">Kẹo ngọt</option></select></label>
 <div class="presents">Quà dưới gốc ${['Xanh','Đỏ','Vàng'].map((name,i)=>'<button aria-label="Quà '+name+'" data-present="'+i+'">'+pic(['g1','g0','g2'][i])+'</button>').join('')}</div>
 <button class="defaults">Khôi phục mẫu ban đầu</button></div>
 <div class="drawer adjust" hidden>
 <div class="focusName"></div>
 <label>Cỡ<input type="range" aria-label="Kích thước" min="4" max="24" data-prop="size"></label>
 <label>Xoay<input type="range" aria-label="Góc xoay" min="-180" max="180" step="5" data-prop="tilt"></label>
 <label>Màu<input type="range" aria-label="Đổi màu" min="0" max="360" step="5" data-prop="hue"></label>
 <div class="itemOps"><button class="copyItem">Nhân đôi</button><button class="removeItem">Gỡ món</button></div>
 </div>
 <div class="toolbar"><button class="undo" aria-label="Hoàn tác" title="Hoàn tác">↶</button><button class="redo" aria-label="Làm lại" title="Làm lại">↷</button><button class="clearTree">Cây trống</button></div>
 <div class="directions" aria-live="polite"></div></div>`
}
function dressTree(canvas,balls,redraw){
 const root=canvas.parentElement,owner=canvas.closest('.plaza'),get=q=>owner.querySelector(q),all=q=>Array.from(owner.querySelectorAll(q))
 const tip=get('.directions'),buttons=all('[data-kind]'),panels=all('[data-page]'),star=get('#topStar'),starArt=star.innerHTML
 const base=()=>({leaves:0,top:0,theme:0,rows:7,gifts:[true,true,true]})
 const factory=()=>balls.map(p=>({k:6,a:p.a,r:p.r,y:p.y,z:0,size:Math.round(p.size/3),tone:p.color}))
 let state=S.studio||{...base(),items:[...factory(),...(S.decorations||[])]}
 let angle=S.treeAngle||0,chosen=-1,tool=-1,ghost=null,nodes=[],page='shelf',beforeEdit=null
 let past=[],future=[]
 const art=p=>p.src||((p.k===6)?bauble(p.tone||0):charmsArt[p.k][1])
 const title=p=>p.src?'Ảnh của mình':charmsArt[p.k][0]
 const clone=()=>({...state,items:state.items.map(p=>({...p})),gifts:[...state.gifts]})
 function persist(){
  S.studio=state;S.treeAngle=angle;delete S.decorations
  try{localStorage.setItem(key,JSON.stringify(S))}catch{tip.textContent='Bộ nhớ đầy. Cây này chỉ giữ được trong lần mở hiện tại.'}
 }
 function mode(next){
  if(next==='adjust'&&!state.items[chosen])next='shelf'
  page=next
  for(const b of panels){
   b.disabled=b.dataset.page==='adjust'&&chosen<0
   b.setAttribute('aria-pressed',String(b.dataset.page===page))
   get('.'+b.dataset.page).hidden=b.dataset.page!==page
  }
  if(page==='adjust'){
   const p=state.items[chosen]
   get('.focusName').textContent=title(p)
   for(const s of all('[data-prop]'))s.value=p[s.dataset.prop]??(s.dataset.prop==='size'?11:0)
  }
  selectTool(-1)
  nodes.forEach(({el},i)=>el.classList.toggle('editing',i===chosen&&page==='adjust'))
 }
 function selectTool(k){
  tool=k
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
  canvas.style.cursor=k<0?'':'crosshair'
  tip.textContent=k>=0?charmsArt[k][0]+' · Chạm lên cành để treo.':page==='adjust'?'Kéo món đã chọn đến vị trí mới.':page==='settings'?'Thay từng phần hoặc chọn cây trống để bắt đầu lại.':'Kéo đồ lên cây. Chạm vào món đã treo để chỉnh hoặc gỡ.'
 }
 function project(a){
  angle=a
  nodes.forEach(({el,p},i)=>{
   const z=Math.cos(a+p.a)
   el.hidden=z<.025
   el.style.left=(50+Math.sin(a+p.a)*p.r/6)+'%'
   el.style.top=(p.y+(z-p.z)*p.r*.108)/7.6+'%'
   el.style.transform='translate(-50%,-50%) scale('+(.74+.26*z)+')'
   el.style.zIndex=String(2+Math.round(z*10))
  })
 }
 function styleItem(el,p){
  el.style.width=(p.size||11)+'%'
  const icon=el.querySelector('img')
  icon.style.transform='rotate('+(p.tilt||0)+'deg)'
  icon.style.filter='hue-rotate('+(p.hue||0)+'deg)'
 }
 function historyUI(){get('.undo').disabled=!past.length;get('.redo').disabled=!future.length}
 function record(old){
  past.push(old);if(past.length>50)past.shift();future=[];historyUI()
 }
 function apply(fn,next=page,id=chosen){
  if(root.inert)return
  record(clone());fn();chosen=id;beforeEdit=null;refresh(next);persist()
 }
 function refresh(next){
  nodes.forEach(({el})=>el.remove())
  nodes=state.items.map((p,i)=>{
   const el=document.createElement('button')
   el.className='hanging'+(p.src?' portrait':'')
   el.ariaLabel='Chỉnh '+title(p)+' '+(i+1);el.title='Chỉnh '+title(p)
   const image=document.createElement('img');image.alt='';image.src=art(p);image.draggable=false;el.append(image)
   root.append(el);styleItem(el,p)
   gesture(el,()=>{if(tool>=0)return add({k:tool},...center(el))
    chosen=i;mode('adjust');tone(392*2**((i%12)/12),.7,.065)
   },(x,y)=>move(i,x,y))
   el.onkeydown=e=>{if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();drop(i)}}
   return {el,p}
  })
  project(angle)
  star.hidden=state.top===3
  star.innerHTML=state.top===0?starArt:state.top===3?'':'<img draggable="false" alt="" src="'+charmsArt[state.top===1?0:3][1]+'">'
  all('.under img').forEach((im,i)=>im.hidden=!state.gifts[i])
  all('[data-present]').forEach((b,i)=>b.setAttribute('aria-pressed',String(state.gifts[i])))
  all('[data-opt]').forEach(s=>s.value=state[s.dataset.opt])
  mode(next);historyUI();redraw()
 }
 function coordinates(X,Y){
  const box=canvas.getBoundingClientRect(),x=600*(X-box.left)/box.width-300,y=760*(Y-box.top)/box.height,r=28+215*(y-77)/590
  if(y<106||y>666||Math.abs(x)>r+18){tip.textContent='Thả món vào phần tán lá nhé!';return null}
  const a=Math.asin(Math.max(-.98,Math.min(.98,x/r)))
  return {a:a-angle,r,y,z:Math.cos(a)}
 }
 function add(item,x,y){
  let spot=coordinates(x,y)
  if(!spot)return
  if(state.items.length>=150){tip.textContent='Đã đủ 150 món. Gỡ bớt một món nhé.';return}
  apply(()=>state.items.push({size:11,...item,...spot}),'adjust',state.items.length)
  bell(420);for(let i=0;i<14;i++)spark(x,y,rand()*5-2.5,rand()*5-3,'#ffdc85',30,2)
 }
 function move(i,x,y){
  const spot=coordinates(x,y)
  if(spot)apply(()=>Object.assign(state.items[i],spot),'adjust',i)
 }
 function drop(i){apply(()=>state.items.splice(i,1),'shelf',-1);tone(330)}
 const center=el=>{let b=el.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]}
 function cancel(){ghost?.remove();ghost=null}
 function gesture(el,tap,release){
  let start=null,moved=false
  el.onpointerdown=e=>{
   if(root.inert||!e.isPrimary||e.button!==0)return
   cancel();moved=false;start=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)
  }
  el.onpointermove=e=>{
   if(root.inert||!start||!el.hasPointerCapture(e.pointerId))return
   if(!ghost&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>6){
    moved=true;ghost=el.querySelector('img').cloneNode();ghost.className='dragCharm';ghost.style.transform='translate(-50%,-50%)';document.body.append(ghost)
   }
   if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
  }
  el.onpointerup=e=>{if(!start)return;start=null;cancel();if(moved&&!root.inert)release(e.clientX,e.clientY)}
  el.onpointercancel=()=>{start=null;cancel()}
  el.onclick=e=>{if(!root.inert&&(!moved||!e.detail))tap();moved=false}
 }
 buttons.forEach((b,k)=>gesture(b,()=>selectTool(tool===k?-1:k),(x,y)=>add({k},x,y)))
 panels.forEach(b=>b.onclick=()=>mode(b.dataset.page))
 all('[data-opt]').forEach(s=>s.onchange=()=>apply(()=>state[s.dataset.opt]=Number(s.value)))
 all('[data-present]').forEach((b,i)=>b.onclick=()=>apply(()=>state.gifts[i]=!state.gifts[i]))
 all('[data-prop]').forEach(s=>{
  s.oninput=()=>{
   if(root.inert||chosen<0)return
   beforeEdit||=clone()
   const p=state.items[chosen];p[s.dataset.prop]=Number(s.value);styleItem(nodes[chosen].el,p)
  }
  s.onchange=()=>{if(beforeEdit){record(beforeEdit);beforeEdit=null;persist()}}
 })
 get('.removeItem').onclick=()=>drop(chosen)
 get('.copyItem').onclick=()=>{
  const p=state.items[chosen]
  if(p.src&&JSON.stringify(state).length+p.src.length>1900000){tip.textContent='Hãy gỡ bớt ảnh trước khi nhân đôi.';return}
  if(state.items.length>=150){tip.textContent='Đã đủ 150 món.';return}
  const a=Math.asin(Math.sin(p.a+angle)),offset=a>0?-.55:.55
  apply(()=>state.items.push({...p,a:a+offset-angle}),'adjust',state.items.length)
 }
 get('.clearTree').onclick=()=>apply(()=>{state={...base(),leaves:state.leaves,top:3,rows:0,gifts:[false,false,false],items:[]}},'shelf',-1)
 get('.defaults').onclick=()=>apply(()=>{state={...base(),items:factory()}},'settings',-1)
 function rewind(from,to){
  if(root.inert||!from.length)return
  to.push(clone());state=from.pop();chosen=-1;beforeEdit=null;refresh(page==='adjust'?'shelf':page);persist()
 }
 get('.undo').onclick=()=>rewind(past,future)
 get('.redo').onclick=()=>rewind(future,past)
 const photo=get('.localPhoto')
 get('.import').onclick=()=>photo.click()
 photo.onchange=async()=>{
  const file=photo.files[0];photo.value=''
  if(!file)return
  const url=URL.createObjectURL(file)
  try{
   const image=new Image();image.src=url;await image.decode()
   if(!canvas.isConnected||root.inert)return
   const c=document.createElement('canvas');c.width=c.height=256
   let size=Math.min(image.naturalWidth,image.naturalHeight)
   c.getContext('2d').drawImage(image,(image.naturalWidth-size)/2,(image.naturalHeight-size)/2,size,size,0,0,256,256)
   const src=c.toDataURL('image/webp',.85)
   if(JSON.stringify(state).length+src.length>1900000){tip.textContent='Hãy gỡ bớt ảnh trước khi thêm ảnh mới.';return}
   add({src,size:17},...center(canvas))
  }catch{tip.textContent='Không đọc được ảnh. Thử ảnh JPG hoặc PNG nhé.'}
  finally{URL.revokeObjectURL(url)}
 }
 refresh('shelf')
 return {project,cancel,get angle(){return angle},get config(){return state},
  tap(e){if(tool>=0)add({k:tool},e.clientX,e.clientY);else{chosen=-1;mode('shelf')}}}
}
let fir=null,stage='off',showId=0,editorScroll=0
function square(){
 stage='off';editorScroll=0
 main.innerHTML='<section class="plaza">'+wardrobe()+'<div class="treeStage"><canvas tabindex="0" aria-label="Cây thông. Kéo ngang hoặc dùng phím mũi tên để xoay, chọn đồ trang trí để chỉnh sửa."></canvas><button id="topStar" aria-label="Thắp sáng cây thông" onclick="ignite()"><svg viewBox="0 0 100 100"><path d="M50 3L63 34 98 38 71 61 80 95 50 76 20 95 29 61 2 38 37 34Z" fill="#ffd063"/><path fill="#fff4ba" d="M50 3V51L37 34ZM98 38L50 51 63 34ZM80 95L50 51 71 61ZM20 95L50 51 50 76ZM2 38L50 51 29 61Z"/></svg></button><div class="under">'+pic('g1')+pic('g0')+pic('g2')+'</div></div><div class="treeControls"><h2>Cây thông của bạn</h2><div class="treeActions"><button class="palette" onclick="fir.rotate()">Xoay cây</button><button class="primary" onclick="ignite()">Thắp sáng ✦</button></div></div></section>'
 fir=growFir($('.treeStage canvas'))
 if(S.treeLit){showTree(true,false);celebrate(false)}
}
function showTree(viewing,animate=true){
 const tree=$('.treeStage'),plaza=$('.plaza')
 const before=animate&&!reduced?tree.getBoundingClientRect():null
 if(viewing)editorScroll=main.scrollTop
 stage=viewing?'rising':'off'
 S.treeLit=viewing
 fir.lock(viewing)
 $('.studio').inert=viewing
 document.body.classList.toggle('glowing',viewing)
 document.body.classList.remove('litTree')
 plaza.role=viewing?'img':'group'
 plaza.ariaLabel=viewing?'Cây thông Giáng sinh của bạn':'Trang trí cây thông'
 main.scrollTop=viewing?0:editorScroll
 if(before){
  const after=tree.getBoundingClientRect()
  const dx=before.left-after.left,dy=before.top-after.top
  tree.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+before.width/after.width+')'},{transform:'none'}],
   {duration:530,easing:'cubic-bezier(.22,.8,.23,1)'})
 }
 save()
}
function editTree(){
 cancelAnimationFrame(showId)
 timers.forEach(clearTimeout);timers=[]
 voice?.pause();lit=false;parts.length=0
 extras.innerHTML=''
 fir.level=0;showTree(false)
 $('.treeControls .primary').focus({preventScroll:true})
}
function ignite(){
 if(stage!=='off'||S.n!==7)return
 showTree(true);bell()
 $('#back').focus({preventScroll:true})
 const start=performance.now()
 function light(t){
  if(stage!=='rising'||!fir||S.n!==7)return
  fir.level=Math.min(1,(t-start)/3400)
  if(t-start<3400)showId=requestAnimationFrame(light)
  else{flash();lit=true;bell(784);burst(W*.25,H*.32,1);santa();later(celebrate,1250)}
 }
 if(reduced)celebrate()
 else{showId=requestAnimationFrame(light);[392,494,587,659,784,988,1175].forEach((f,i)=>later(()=>tone(f,1,.06),i*465))}
}
function celebrate(playVoice=true){
 if(!fir||stage!=='rising'||S.n!==7)return
 cancelAnimationFrame(showId);stage='lit';fir.level=1;lit=true;document.body.classList.add('litTree')
 if(playVoice&&D.voice&&S.sound){voice=new Audio(D.voice);voice.play().catch(()=>{})}
}
function treeMessage(){
 modal('<small>ĐẠI GIA ĐÌNH '+D.team+'</small><h2>Một mùa đông có nhau</h2><p>Có thể chúng ta không cùng lớn lên…<br>Nhưng thật may mắn vì đã cùng nhau đi qua một phần thanh xuân.</p><p>Chúc cho những ngày tháng sau này, dù có đi đâu, làm gì, chúng ta vẫn luôn nhớ đến nhau bằng những điều thật đẹp.</p><i>Together, We Make Winter Warmer.</i><br>'+btn('Mở thiệp của mình','go(8)'))
}
function end(){
 main.innerHTML='<section class="paper final"><small>ĐVP　✦　'+D.year+'</small><h2>Merry Christmas,<br>'+nameOf()+'!</h2><p>'+D.card.join('</p><p>')+'</p><i>With love, '+D.team+'</i><br>'+btn('Lưu thiệp PNG','downloadCard(false)')+btn('Chia sẻ','shareCard()')+'<div>'+btn('Xem quà','go(3)','link')+btn('Điều ước','readWish()','link')+btn('Bản đồ','atlas()','link')+'</div>'+btn('Lời nhắn cuối cùng  →','outro()','link')+btn('Chơi lại','resetAsk()','link')+'</section>';jump(bong)
}
function resetAsk(){modal('<h2>Bắt đầu lại?</h2><p>Tên, điều ước, ảnh riêng, đồ trang trí và tiến trình cũ sẽ được xóa khỏi trình duyệt này.</p>'+btn('Bắt đầu lại','restart()')+btn('Hủy','pop.close()','link'))}
function outro(){jump(bong);main.innerHTML='<section class="outro">'+D.ending.map((v,i)=>'<p style="animation-delay:'+i*1.4+'s">'+v+'</p>').join('')+'<p>Mùa đông có thể lạnh, nhưng thanh xuân của chúng ta thì không.</p><small>ĐỘI SINH VIÊN TÌNH NGUYỆN VĨNH PHÚC – VNU<br>Christmas '+D.year+' · Made with Love.</small><br>'+btn('Về thiệp của mình','end()')+'</section>'}
async function makeCard(ticket){
 let cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=1080;cv.height=1920
 let a=new Image();a.src=img(ticket?'pine':'village');await a.decode();await Promise.all([document.fonts.load("400 68px Display", "Vé vàng Nguyễn Đỗ"),document.fonts.load("400 44px Body", "Đội Sinh viên Tình nguyện Vĩnh Phúc"),document.fonts.load("italic 400 44px Display", "ĐVP")]);await document.fonts.ready
 c.drawImage(a,(a.width-a.height*9/16)/2,0,a.height*9/16,a.height,0,0,1080,1920)
 c.fillStyle=ticket?'#ffe2a1':'#fff4df';c.fillRect(74,320,932,1220);c.strokeStyle='#b88b45';c.lineWidth=4;c.strokeRect(96,342,888,1176)
 c.textAlign='center';c.fillStyle='#8b1e2b';c.font='68px Display,serif';c.fillText(ticket?'Vé vàng '+(+D.year+1):'Merry Christmas!',540,510,840)
 c.font='60px Display,serif';c.fillText(S.name||'Người bạn ĐVP',540,649,836)
 c.font='44px Body,sans-serif';c.fillStyle='#412524';let y=ticket?935:820
 for(let p of ticket?[S.fortune]:D.card){let line='';for(let w of p.split(' ')){if(c.measureText(line+w).width>780){c.fillText(line.trim(),540,y);line='';y+=64}line+=w+' '}c.fillText(line.trim(),540,y);y+=95}
 c.font='italic 44px Display,serif';c.fillText('With love, '+D.team,540,1430)
 return new Promise(r=>cv.toBlob(r))
}
function saveBlob(blob,t){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=t?'Ve-vang.png':'Noel-DVP.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
async function downloadCard(t){try{saveBlob(await makeCard(t),t)}catch{say('Hãy mở trang qua máy chủ web để lưu ảnh nhé.')}}
async function shareCard(){try{let f=new File([await makeCard(false)],'Noel-DVP.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{saveBlob(f);say('Đã tải thiệp để bạn gửi cho bạn bè.')}}catch(e){if(e.name!=='AbortError')downloadCard(false)}}
function santa(){if($('.sleigh'))return;extras.insertAdjacentHTML('beforeend',pic('toy5','sleigh'));later(()=>$('.sleigh')?.remove(),6200);bell()}
document.addEventListener('pointerdown',e=>{snooze();audio();for(let i=0;i<7;i++)spark(e.clientX,e.clientY,rand()*4-2,rand()*4-2,'#ffdb86',20)
 if(!pop.open&&!e.target.closest('button,article,.paper,textarea,form,canvas')&&[1,7,8].includes(S.n)){
 if(e.clientY<H*.66)burst(e.clientX,e.clientY)
 else if(!(S.n===7&&stage!=='off')&&++taps%4===0&&!$('.t1'))extras.insertAdjacentHTML('beforeend',btn(pic('toy1'),'toy(1,this)','toy t1'))}
},true)
document.addEventListener('keydown',audio)
document.onpointermove=e=>{if(reduced||e.pointerType==='touch')return;spark(e.clientX,e.clientY,rand()-.5,1,'#ffe392',17,1.6);if(S.n===1)world.style.transform='scale(1.025) translate('+(W/2-e.clientX)*.012+'px,'+(H/2-e.clientY)*.012+'px)'}
async function boot(){
 soundUI();let done=0,old=S.n,returning=old>1||S.name
 await Promise.all(['village','mail','bong','toy5'].map(async n=>{let a=new Image();a.src=img(n);await a.decode().catch(()=>{});$('#load div').innerHTML=dots(++done,4);$('#load p').textContent=['','Đang gói ghém những yêu thương…','Đang gọi ông già Noel…','Sắp xong rồi…','Mọi thứ đã sẵn sàng!'][done]}))
 await Promise.allSettled([document.fonts.load('400 26px Display','Giáng sinh cùng nhau'),document.fonts.load('700 16px Body','Đội Sinh viên Tình nguyện'),document.fonts.load('400 17px Body','Tiếng Việt')]);
 $('#load').remove();requestAnimationFrame(frame);go(old)
 if(returning)modal('<h2>Ơ, '+nameOf()+' quay lại rồi à?</h2><p>Bông nhớ bạn lắm đấy!</p>'+btn('Tiếp tục','pop.close()')+btn('Chơi lại','resetAsk()','link'))
}
boot()
let lastShake=0
window.addEventListener('devicemotion',e=>{
 const a=e.acceleration
 if(S.n===3&&a&&Math.hypot(a.x,a.y,a.z)>15&&Date.now()-lastShake>2000&&!pop.open){lastShake=Date.now();$('.t0')?.click()}
})
window.addEventListener('deviceorientation',e=>{
 if(!reduced&&S.n===2&&e.gamma&&$('.letter'))$('.letter').style.transform='perspective(1200px) rotateY('+Math.max(-2,Math.min(2,e.gamma/12))+'deg)'
})

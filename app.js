const main=$('main'),pop=$('dialog'),extras=$('#extras'),bong=$('#bong'),world=$('#world'),key='winter-'+D.year
const fresh=()=>({n:1,name:'',sound:true,g:[],found:[],wish:'',fortune:'',done:false})
let S=fresh(),timers=[],idle,msg,album=0,taps=0,pressed,opening=false,voice
try{Object.assign(S,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{}}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),nameOf=()=>safe(S.name||'người bạn ĐVP'),img=n=>'images/'+n+'.webp',pic=(n,c='')=>'<img class="'+c+'" src="'+img(n)+'" alt="" draggable="false">',btn=(label,act,c='primary')=>'<button class="'+c+'" onclick="'+act+'">'+label+'</button>',later=(fn,ms)=>timers.push(setTimeout(fn,reduced?Math.min(ms,150):ms)),dots=(num,total)=>'<div class="dots">'+Array.from({length:total},(_,i)=>'<i class="'+(i<num?'on':'')+'"></i>').join('')+'</div>'
const bg=['','village','village','room','room','pine','lake','tree','village'],items=['sound','candy','cookie','snow','star'],labels=['Chuông vàng','Kẹo gậy','Bánh gừng','Tuyết pha lê','Ngôi sao nhỏ'],scenes=[1,2,3,5,6]
function modal(html,c=''){pop.className=c;pop.innerHTML=btn(icon('close'),'pop.close()','close')+html;pop.querySelector('button').ariaLabel='Đóng';if(!pop.open)pop.showModal();pop.scrollTop=0}
function say(s){let a=$('aside');a.textContent=s;a.classList.add('show');clearTimeout(msg);msg=setTimeout(()=>a.classList.remove('show'),3400)}
function jump(el){el?.animate([{transform:'rotate(-6deg)'},{transform:'translateY(-17px) rotate(8deg)'},{transform:'none'}],{duration:550})}
function snooze(){clearTimeout(idle);idle=setTimeout(()=>{if(!pop.open&&!lit){bong.classList.add('sleep');say('Ngáp… Bông chợp mắt một chút nha.');setTimeout(()=>bong.classList.remove('sleep'),3500)}},35000)}
bong.onclick=()=>{jump(bong);tone(610,.34,.08,0,'triangle',190);rustle(.11);say('Hắt xì! '+pick(D.talk))}
function soundUI(){$('#sound').innerHTML=icon('sound');$('#sound').classList.toggle('off',!S.sound);$('#sound').ariaLabel=S.sound?'Tắt âm thanh':'Bật âm thanh'}
$('#sound').onclick=()=>{S.sound=!S.sound;if(!S.sound){if(out)out.gain.value=0;track?.pause();voice?.pause()}else{audio();track?.play().catch(()=>{});bell()}soundUI();save()}
$('#brand').innerHTML=(D.logo?'<img src="'+D.logo+'">':icon('snow'))+'<span>'+D.team+'<small>CHRISTMAS '+D.year+'</small></span>'
for(let k of ['back','map','bag'])$('#'+k).innerHTML=icon(k)
$('#back').onclick=()=>go(S.n===5&&!S.fortune?3:S.n-1)
$('#map').onclick=atlas
$('#bag').onclick=()=>modal('<small>TRUY TÌM PHÉP MÀU</small><h2>Túi của Bông</h2>'+items.map((k,i)=>btn(icon(k)+labels[i]+(S.found.includes(i)?' ✓':'  ·  Tìm ngay'),'go('+scenes[i]+')','row')).join('')+(S.found.length===5?btn('Vào phòng bí mật','secret()'):'<p>Tìm đủ 5 món để mở căn phòng bí mật.</p>'))
function collect(i,e){if(S.found.includes(i))return;S.found.push(i);save();bell(400+i*100);let a=e.getBoundingClientRect(),b=$('#bag').getBoundingClientRect();e.animate([{filter:'brightness(3)'},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale(.2)'}],{duration:600}).onfinish=()=>{e.remove();jump($('#bag'));if(S.found.length===5)$('#bag').click();else say(labels[i]+' · '+S.found.length+'/5 vật phẩm')}}
function secret(){modal('<small>CHRISTMAS EXPLORER · ĐVP '+D.year+'</small><h2>Phòng bí mật</h2>'+btn(pic('toy0'),'musicBox(this)','model')+'<p>Chạm để mở hộp nhạc</p>')}
function musicBox(el){el.classList.add('spin');bell();[392,523,659,784,659,587,523].forEach((x,i)=>tone(x,1,.09,i*.3));el.nextElementSibling.innerHTML='Bạn đã tìm được tất cả những món quà nhỏ, nhưng có một món quà mà Bông nghĩ bạn đã có từ rất lâu rồi.<br>Đó là những người đã cùng bạn tạo nên những năm tháng thanh xuân thật đẹp.<hr><b>Thư từ Ban Chỉ huy</b><br>'+D.secret}
function atlas(){modal('<h2>Làng Giáng sinh</h2><div class="atlas">'+[1,3,5,6,7,8].map((x,i)=>btn(['Hộp thư Bắc Cực','Xưởng quà','Cây thông ký ức','Hồ điều ước','Quảng trường','Thiệp của bạn'][i],'go('+x+')','pin')).join('')+'</div>'+(S.found.length===5?btn('Phòng bí mật','secret()'):''))}
function restart(){S={...fresh(),sound:S.sound};go(1)}
function go(n){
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
function photo(i){return D.memories[i].photo||img(['village','room','pine','tree','lake','toy0','toy3','bong'][i%8])}
function memories(){main.innerHTML='<section><h2>Những mảnh ghép thanh xuân</h2><p>Chạm vào từng quả châu để mở album</p><div class="orbs">'+D.memories.map((m,i)=>'<button aria-label="'+m.title+'" onclick="book('+i+')" style="--i:'+i+'"><img src="'+photo(i)+'" draggable="false" alt=""></button>').join('')+'</div><p>Cảm ơn vì thanh xuân này có chúng ta.</p>'+btn('Đến hồ điều ước →','go(6)')+'</section>'}
function book(i){
 album=(i+D.memories.length)%D.memories.length;let m=D.memories[album];rustle()
 modal('<div class="page"><img src="'+photo(album)+'" draggable="false" alt=""><h3>'+m.title+'</h3>'+m.date+'<p>'+m.note+'</p></div>'+btn('←','book(album-1)','link')+(album+1)+' / '+D.memories.length+btn('→','book(album+1)','link'),'album')
 let x,el=$('.page');el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);x=e.clientX};el.onpointerup=e=>{if(Math.abs(e.clientX-x)>30)book(album+Math.sign(x-e.clientX))}
}
function wish(){
 main.innerHTML='<section class="wish"><h2>Nếu được ước một điều vào đêm Giáng sinh này, bạn sẽ ước điều gì?</h2><form><textarea required maxlength="300" aria-label="Điều ước" placeholder="Mình ước…">'+safe(S.wish)+'</textarea><div id="left"></div><p>Chỉ lưu trên trình duyệt của bạn</p><button class="primary">Gửi lên những vì sao</button></form>'+btn('Đi thẳng đến quảng trường →','go(7)','link')+'</section>'
 let ta=$('textarea');ta.oninput=()=>{$('#left').textContent=ta.value.length+'/300';ta.setCustomValidity('')};ta.oninput()
 $('.wish form').onsubmit=e=>{e.preventDefault();if(!ta.value.trim()){ta.setCustomValidity('Viết một điều ước nhé!');ta.reportValidity();return}S.wish=ta.value.trim();save();rustle();bell();main.innerHTML='<section class="wish"><div class="plane">➤</div><h2>Điều ước của bạn đã được gửi đi.</h2><p>Mong rằng một ngày nào đó, khi nhìn lên bầu trời, bạn sẽ mỉm cười vì điều ấy đã trở thành hiện thực.</p>'+btn('Đọc lại','readWish()','link')+btn('Đến quảng trường','go(7)')+'</section>';later(()=>burst(W*.66,H*.18,2),1200)}
}
function readWish(){modal('<h2>Điều ước đêm đông</h2><p style="white-space:pre-wrap">'+safe(S.wish||'Bạn chưa viết điều ước nào.')+'</p>'+btn(S.wish?'Viết lại':'Viết điều ước','go(6)'))}
function square(){
 main.innerHTML='<button id="star" aria-label="Thắp sáng cây thông" onclick="ignite()">★</button><section class="bottom"><h2>Còn một điều cuối cùng…</h2>Chạm vào ngôi sao để cùng Bông thắp sáng mùa Giáng sinh này!</section>'
}
function ignite(){
 bell();document.body.classList.add('shine');main.innerHTML='<section class="bottom">'+btn('Bỏ qua hiệu ứng','celebrate()','primary')+'</section>'
 for(let i=0;i<70;i++){let y=rand()*.67+.13;later(()=>{let x=W/2+(rand()-.5)*y*H*.84;spark(x,y*H,0,-.27,'#ffde77',80,4);if(i%10===0)tone(300+i*10)},1000+(1-y)*6800)}
 later(()=>{flash();bell(784)},6750);later(()=>{lit=true;burst(W*.28,H*.32)},9000);later(()=>$('.bottom').insertAdjacentHTML('afterbegin','<h2>Merry Christmas · '+D.year+'</h2>'),12000);later(()=>{burst(W*.68,H*.24,1);santa()},16000);later(celebrate,19500)
}
function celebrate(){
 timers.forEach(clearTimeout);timers=[];lit=true;document.body.classList.add('bright');burst(W*.3,H*.35,1)
 main.innerHTML='<section class="bottom"><small>ĐẠI GIA ĐÌNH '+D.team+'</small><h2>Merry Christmas · '+D.year+'</h2><p>Có thể chúng ta không cùng lớn lên…<br>Nhưng thật may mắn vì đã cùng nhau đi qua một phần thanh xuân.</p><p>Chúc cho những ngày tháng sau này, dù có đi đâu, làm gì, chúng ta vẫn luôn nhớ đến nhau bằng những điều thật đẹp.</p><b>MỘT MÙA ĐÔNG CÓ NHAU</b><br>Together, We Make Winter Warmer.<br>'+btn('Nhận thiệp của mình','go(8)')+'</section>'
 if(D.voice&&S.sound){voice=new Audio(D.voice);voice.play().catch(()=>{})}
}
function end(){
 main.innerHTML='<section class="paper final"><small>ĐVP　✦　'+D.year+'</small><h2>Merry Christmas,<br>'+nameOf()+'!</h2><p>'+D.card.join('</p><p>')+'</p><i>With love, '+D.team+'</i><br>'+btn('Lưu thiệp PNG','downloadCard(false)')+btn('Chia sẻ','shareCard()')+'<div>'+btn('Xem quà','go(3)','link')+btn('Điều ước','readWish()','link')+btn('Bản đồ','atlas()','link')+'</div>'+btn('Lời nhắn cuối cùng  →','outro()','link')+btn('Chơi lại','resetAsk()','link')+'</section>';jump(bong)
}
function resetAsk(){modal('<h2>Bắt đầu lại?</h2><p>Tên, điều ước và tiến trình cũ sẽ được xóa khỏi trình duyệt này.</p>'+btn('Bắt đầu lại','restart()')+btn('Hủy','pop.close()','link'))}
function outro(){jump(bong);main.innerHTML='<section class="outro">'+D.ending.map((v,i)=>'<p style="animation-delay:'+i*1.4+'s">'+v+'</p>').join('')+'<p>Mùa đông có thể lạnh, nhưng thanh xuân của chúng ta thì không.</p><small>ĐỘI SINH VIÊN TÌNH NGUYỆN VĨNH PHÚC – VNU<br>Christmas '+D.year+' · Made with Love.</small><br>'+btn('Về thiệp của mình','end()')+'</section>'}
async function makeCard(ticket){
 let cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=1080;cv.height=1920
 let a=new Image();a.src=img(ticket?'pine':'village');await a.decode();await document.fonts.ready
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
 if(!pop.open&&!e.target.closest('button,article,.paper,textarea,form')&&[1,7,8].includes(S.n)){
 if(e.clientY<H*.66)burst(e.clientX,e.clientY)
 else if(++taps%4===0&&!$('.t1'))extras.insertAdjacentHTML('beforeend',btn(pic('toy1'),'toy(1,this)','toy t1'))}
},true)
document.addEventListener('keydown',audio)
document.onpointermove=e=>{if(reduced||e.pointerType==='touch')return;spark(e.clientX,e.clientY,rand()-.5,1,'#ffe392',17,1.6);if(S.n===1)world.style.transform='scale(1.025) translate('+(W/2-e.clientX)*.012+'px,'+(H/2-e.clientY)*.012+'px)'}
async function boot(){
 soundUI();let done=0,old=S.n,returning=old>1||S.name
 await Promise.all(['village','mail','bong','toy5'].map(async n=>{let a=new Image();a.src=img(n);await a.decode().catch(()=>{});$('#load div').innerHTML=dots(++done,4);$('#load p').textContent=['','Đang gói ghém những yêu thương…','Đang gọi ông già Noel…','Sắp xong rồi…','Mọi thứ đã sẵn sàng!'][done]}))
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

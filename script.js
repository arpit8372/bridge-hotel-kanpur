
const WA='919696755955'; // PLACEHOLDER-CONFIRM: hotel listed phone, confirm WhatsApp enabled / replace if needed
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
document.getElementById('wafloat').href=waLink('Hello The Bridge Hotel, I want to enquire about a booking.');
const _wm=document.getElementById('wamobile');if(_wm)_wm.href=waLink('Hello The Bridge Hotel, I want to enquire about a booking.');
const rooms=[
['Executive Room',['photo-1611892440504-42a792e24d32','photo-1582719478250-c89cae4dc85b','photo-1578683010236-d716f9a3f461','photo-1445019980597-93fa8acb246c'],'Single & double occupancy.',['AC room','Free Wi-Fi','Room service','Safety deposit locker','24x7 front desk']],
['Family Suite',['photo-1590490360182-c33d57733427','photo-1566073771259-6a8506099945','photo-1551882547-ff40c63fe5fa','photo-1571896349842-33c89424de2d'],'For families and wedding guests.',['AC suite','Free Wi-Fi','Room service','Safety deposit locker','Free parking']]];
function carouselHTML(imgs,label,badge){return `<div class="carousel" data-carousel aria-label="${label} photos">${badge?`<span class="photo-badge">${badge}</span>`:''}<div class="car-track">${imgs.map((im,i)=>`<img width="800" height="600" decoding="async" loading="lazy" src="https://images.unsplash.com/${im}?q=75&w=800&auto=format&fit=crop" alt="${label} photo ${i+1}">`).join('')}</div><button type="button" class="car-btn prev" aria-label="Previous photo">&#8249;</button><button type="button" class="car-btn next" aria-label="Next photo">&#8250;</button><div class="car-dots"></div><span class="car-count"></span></div><p class="car-hint dark-hint">Swipe to see more photos &middot; tap a photo to view</p>`}
var _rc=document.getElementById('roomcards');if(_rc)_rc.innerHTML=rooms.map(r=>{var top=r[3].slice(0,3),extra=r[3].length-top.length;return `<article class="card">${carouselHTML(r[1],r[0],'Check-in 12 noon')}<div class="card-body"><h3>${r[0]}</h3><span class="price-note direct-badge">Direct booking enquiry</span><p>${r[2]}</p><p class="amen-line" title="${r[3].join(', ')}">${top.join(' &middot; ')}${extra?` <span class="amen-more">+${extra} more</span>`:''}</p><a class="btn dark" href="contact.html#book" onclick="setType('${r[0]}')">Enquire on WhatsApp</a></div></article>`}).join('');
const oldGal=['https://thebridgehotel.in/img/banner1.jpg','https://thebridgehotel.in/img/banner2.jpg','https://thebridgehotel.in/img/banner3.jpg','https://thebridgehotel.in/img/banner4.jpg'];
const gal=['photo-1566073771259-6a8506099945','photo-1519167758481-83f550bb49b3','photo-1611892440504-42a792e24d32','photo-1414235077428-338989a2e8c0','photo-1551882547-ff40c63fe5fa','photo-1582719478250-c89cae4dc85b','photo-1578683010236-d716f9a3f461','photo-1445019980597-93fa8acb246c'];
var _gal=document.getElementById('gal');if(_gal)_gal.innerHTML=oldGal.map(g=>`<img width="800" height="600" decoding="async" loading="lazy" src="${g}" alt="The Bridge Hotel photo" onclick="openLb(this.src)">`).join('')+gal.map(g=>`<img width="800" height="600" decoding="async" loading="lazy" src="https://images.unsplash.com/${g}?q=75&w=800&auto=format&fit=crop" alt="Hotel photo" onclick="openLb(this.src)">`).join('');
const lb=document.getElementById('lb');function openLb(s){document.getElementById('lbimg').src=s.replace('w=800','w=1600');lb.classList.add('open')}
if(lb)lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
function setType(t){try{sessionStorage.setItem('bookingType',t)}catch(e){} var i=document.getElementById('type');if(i)i.value=t;document.querySelectorAll('.chipgroup[data-input=type] .chip').forEach(function(c){c.classList.toggle('on',c.dataset.value===t)})}
addEventListener('scroll',()=>document.getElementById('top').classList.toggle('scrolled',scrollY>40));
document.getElementById('y').textContent=new Date().getFullYear();
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const today=new Date().toISOString().slice(0,10);document.querySelectorAll('input[type=date]').forEach(d=>d.min=today);
var _qb=document.getElementById('quickbook');if(_qb)_qb.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);
open(waLink(`Hello The Bridge Hotel, I want to book a ${f.get('room')}.\nCheck-in: ${f.get('in')}\nCheck-out: ${f.get('out')}\nGuests: ${f.get('guests')} guest(s)\nPlease confirm availability and rate.`),'_blank')});
function enquiryText(){const f=new FormData(document.getElementById('enquiry'));
return `Hello The Bridge Hotel,\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nBooking: ${f.get('type')}\nCheck-in: ${f.get('in')||'-'}  Check-out: ${f.get('out')||'-'}\nGuests: ${f.get('guests')} guest(s)\n${f.get('msg')||''}`}
var _en=document.getElementById('enquiry');if(_en)_en.addEventListener('submit',e=>{e.preventDefault();open(waLink(enquiryText()),'_blank')});
var _mb=document.getElementById('mailbtn');if(_mb)_mb.addEventListener('click',()=>{location.href=`mailto:thebridge.knp@gmail.com?subject=${encodeURIComponent('Website Booking Enquiry')}&body=${encodeURIComponent(enquiryText())}`});


(function(){var fmt=function(d){return d.toISOString().slice(0,10)};var t=new Date(),tm=new Date(Date.now()+864e5);
document.querySelectorAll('input[type=date][name=in]').forEach(function(i){if(!i.value)i.value=fmt(t);i.min=fmt(t)});
document.querySelectorAll('input[type=date][name=out]').forEach(function(i){if(!i.value)i.value=fmt(tm);i.min=fmt(tm)});})();


window.tabType=function(b,t){document.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');setType(t)};
document.querySelectorAll('.chipgroup').forEach(function(g){
  var input=document.getElementById(g.dataset.input);
  g.querySelectorAll('.chip').forEach(function(c){
    c.addEventListener('click',function(){
      g.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});
      c.classList.add('on');
      if(input)input.value=c.dataset.value;
    });
  });
});


// Audit fixes: menu close, date validation, readable WhatsApp dates handled in forms below
document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){document.querySelector('nav').classList.remove('open')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var l=document.getElementById('lb');l&&l.classList.remove('open')}});
document.querySelectorAll('form').forEach(function(f){
 var i=f.querySelector('input[name=in]'),o=f.querySelector('input[name=out]');
 if(i&&o){i.addEventListener('change',function(){var d=new Date(i.value);d.setDate(d.getDate()+1);var v=d.toISOString().slice(0,10);o.min=v;if(o.value<=i.value)o.value=v});}
});


document.querySelectorAll('[data-custom-for]').forEach(function(inp){
 inp.addEventListener('input',function(){
  var v=inp.value.trim(); if(!v)return;
  var hidden=document.getElementById(inp.dataset.customFor);
  if(hidden)hidden.value=v+(v==='1'?' Guest':' Guests');
  var g=document.querySelector('.chipgroup[data-input="'+inp.dataset.customFor+'"]');
  if(g)g.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});
 });
});
document.querySelectorAll('.chipgroup').forEach(function(g){
 g.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
  var inp=document.querySelector('[data-custom-for="'+g.dataset.input+'"]'); if(inp)inp.value='';
 })});
});


document.querySelectorAll('.reel').forEach(function(card){var v=card.querySelector('video');card.addEventListener('click',function(){if(v.paused){document.querySelectorAll('.reel video').forEach(function(o){if(o!==v){o.pause();o.closest('.reel').classList.remove('playing')}});v.play();card.classList.add('playing')}else{v.pause();card.classList.remove('playing')}})});


(function(){
 document.querySelectorAll('[data-carousel]').forEach(function(car){
  var track=car.querySelector('.car-track'),imgs=track.querySelectorAll('img'),
      dots=car.querySelector('.car-dots'),count=car.querySelector('.car-count'),idx=0;
  imgs.forEach(function(_,i){var d=document.createElement('i');if(i===0)d.className='on';dots.appendChild(d)});
  function show(i){
    idx=Math.max(0,Math.min(imgs.length-1,i));
    dots.querySelectorAll('i').forEach(function(d,j){d.classList.toggle('on',j===idx)});
    if(count)count.textContent=(idx+1)+' / '+imgs.length;
  }
  function go(i){show(i);track.scrollTo({left:idx*track.clientWidth,behavior:'smooth'})}
  car.querySelector('.prev').addEventListener('click',function(){go(idx-1)});
  car.querySelector('.next').addEventListener('click',function(){go(idx+1)});
  var tick=false;
  track.addEventListener('scroll',function(){
    if(tick)return;tick=true;
    requestAnimationFrame(function(){tick=false;
      if(track.clientWidth)show(Math.round(track.scrollLeft/track.clientWidth));
    });
  },{passive:true});
  var downX=null;
  track.addEventListener('pointerdown',function(e){downX=e.clientX});
  imgs.forEach(function(img){
    img.addEventListener('click',function(e){
      if(downX!==null&&Math.abs(e.clientX-downX)>8)return; /* was a swipe, not a tap */
      if(typeof openLb==='function')openLb(img.src);
    });
  });
  show(0);
 });
})();

// restore booking type chosen on another page
try{var _bt=sessionStorage.getItem('bookingType');if(_bt&&document.getElementById('type'))setType(_bt);}catch(e){}

setTimeout(function(){var h=document.querySelector(".hero");if(h)h.classList.add("hide-text")},5000);

// Hero slider: automatic crossfade every 4 seconds, dots/arrows, pause on touch/hover
(function(){
 var hero=document.getElementById('hero'),wrap=document.getElementById('heroSlides');
 if(!hero||!wrap)return;
 var imgs=wrap.querySelectorAll('img'),dotsWrap=document.getElementById('heroDots'),idx=0,timer=null,paused=false;
 imgs.forEach(function(_,i){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Show slide '+(i+1));if(i===0)d.className='active';d.addEventListener('click',function(){show(i);restart()});dotsWrap.appendChild(d)});
 var dots=dotsWrap.querySelectorAll('button');
 function show(i){idx=(i+imgs.length)%imgs.length;imgs.forEach(function(im,j){im.classList.toggle('active',j===idx)});dots.forEach(function(d,j){d.classList.toggle('active',j===idx)})}
 function next(){show(idx+1)}
 function start(){if(timer||paused)return;timer=setInterval(next,4000)}
 function stop(){clearInterval(timer);timer=null}
 function restart(){stop();start()}
 var prev=document.getElementById('heroPrev'),nxt=document.getElementById('heroNext');
 if(prev)prev.addEventListener('click',function(){show(idx-1);restart()});
 if(nxt)nxt.addEventListener('click',function(){show(idx+1);restart()});
 // pause on touch / hover / focus, resume after
 ['touchstart','mouseenter','focusin'].forEach(function(ev){hero.addEventListener(ev,function(){paused=true;stop()},{passive:true})});
 ['touchend','touchcancel','mouseleave','focusout'].forEach(function(ev){hero.addEventListener(ev,function(){paused=false;restart()},{passive:true})});
 // swipe left/right on hero
 var startX=null;
 hero.addEventListener('touchstart',function(e){startX=e.touches[0].clientX},{passive:true});
 hero.addEventListener('touchend',function(e){if(startX===null)return;var dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45)show(idx+(dx<0?1:-1));startX=null},{passive:true});
 document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(!paused)restart()});
 show(0);start();
})();

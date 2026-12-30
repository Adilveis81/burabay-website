(()=>{
"use strict";
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const wide=matchMedia('(min-width:900px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');

const previews=[
'Проверить макет|Собрать каталог|Запустить сайт|Защита на работе|Промышленное снабжение|Экипировка|Огнетушитель|Аптечка|Ваш расчёт|Дизайн|Контент|Разработка',
'Макетті тексеру|Каталог құру|Сайтты іске қосу|Еңбекті қорғау|Өнеркәсіпті жабдықтау|Жабдық|Өрт сөндіргіш|Дәрі қобдишасы|Есебіңіз|Дизайн|Мазмұн|Әзірлеу',
'Review layout|Build catalogue|Launch website|Safety at work|Industrial supply|Safety gear|Extinguisher|First aid kit|Your quote|Design|Content|Development',
'Tasarımı incele|Katalog oluştur|Siteyi yayınla|İş güvenliği|Endüstriyel tedarik|Ekipman|Yangın tüpü|İlk yardım seti|Teklifiniz|Tasarım|İçerik|Geliştirme',
'Maketni tekshirish|Katalog tuzish|Saytni ishga tushirish|Mehnat muhofazasi|Sanoat ta’minoti|Jihozlar|O‘t o‘chirgich|Dori qutisi|Hisobingiz|Dizayn|Kontent|Dasturlash'
];
function art(key,idx){
 const a=previews[idx].split('|'),photo=i=>`<img src="./${['ppe','extinguisher','medkit'][i]}_object.jpg" alt="">`;
 const views={
 work:`<strong>WorkHub <small> / 03</small></strong>${[0,1,2].map(i=>`<span class="row"><b>${['✓','◐','○'][i]}</b>${a[i]}<small>${a[9+i]}</small><time>${['10:30','14:00','17:30'][i]}</time></span>`).join('')}`,
 site:`<small>01 / DEMO</small><strong>${a[3]}</strong><b>↗</b>${photo(0)}`,
 corporate:`<small>02 / DEMO</small><strong>${a[4]}</strong><span class="tower"></span><span class="tower twin"></span><b>01 — 03</b>`,
 catalog:`<small>03 / DEMO　　⌕</small><span class="goods">${[0,1,2].map(i=>`<span>${photo(i)}${a[i+5]}</span>`).join('')}</span>`,
 sales:`${photo(1)}<span class="bill"><small>04 / DEMO</small><strong>${a[8]}</strong>${a[6]}<hr>−　 2　 ＋<hr><b>36 000 ₸　↗</b></span>`
 };
 return `<span class="stage" aria-hidden="true"><span class="print ${key}-view">${views[key]}</span></span>`;
}
/* Қошқар мүйіз: линия маршрута, закрученная в рога */
const horn='M0 400V210C0 60 190 40 190 160C190 250 70 245 80 165C84 132 126 134 128 162';
const orn=cls=>`<svg class="orn ${cls}" viewBox="-240 0 480 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round"><path d="${horn}"/><path d="${horn}" transform="scale(-1 1)"/></g></svg>`;

let timer;
function machine(t){
 const el=document.createElement('div');el.className='machine';
 el.innerHTML=`<div class="track"><i></i></div>
 <div class="nodes">${t.st.map(s=>`<button type="button"><b></b>${s}</button>`).join('')}</div>
 <div class="panes">
 <div class="pane web"><div class="bar"><i></i><i></i><i></i></div><p class="lab">${t.need}</p><p class="field">${t.msg}</p><button type="button" class="send">${t.send}</button></div>
 <div class="pane board"><div class="col"><p class="lab">${t.fresh}</p><div class="deal"><strong>${t.deal}</strong><span>${t.src}</span></div></div><div class="col"><p class="lab">${t.later}</p><s></s><s></s></div></div>
 <div class="pane task"><p class="lab">${t.due}</p><p class="todo"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6"/><path d="M7 12.500l3.500 3.500 7-8"/></svg><strong>${t.todo}</strong></p><p class="who"><i></i>${t.who}</p></div>
 <div class="pane res"><p class="lab">${t.calc}</p><s></s><s></s><p class="ok">${t.done}</p></div>
 </div><div class="foot"><p class="mark">${t.mark}</p><button type="button" class="again">${t.again}</button></div><p class="sr" role="status"></p>`;
 const nodes=$$('.nodes button',el),panes=$$('.pane',el),send=$('.send',el);
 const show=(i,say)=>{el.style.setProperty('--i',i);el.dataset.i=i;nodes.forEach((n,k)=>{n.setAttribute('aria-pressed',k===i);n.classList.toggle('past',k<i)});panes.forEach((n,k)=>n.classList.toggle('on',k===i));if(say)$('[role=status]',el).textContent=t.st[i]+'. '+[t.msg,t.deal,t.todo,t.done][i]};
 nodes.forEach((n,i)=>n.onclick=()=>{clearTimeout(timer);show(i,1)});
 const run=()=>{clearTimeout(timer);const go=i=>{show(i,1);if(i===1?!wide.matches||document.activeElement===$('.again',el):document.activeElement===nodes[i-1])nodes[i].focus({preventScroll:true});if(i<3)timer=setTimeout(go,calm.matches?2200:1700,i+1)};go(1)};
 send.onclick=run;$('.again',el).onclick=run;
 show(0);return el;
}
function build(){
 clearTimeout(timer);
 const lang=selector.value,t=COPY[lang],idx=Object.keys(languages).indexOf(lang);
 document.documentElement.lang=lang;document.title=t.h+' — ALSAT DIGITAL';
 $('meta[name=description]').content=t.desc;selector.setAttribute('aria-label',t.language);
 $('#home-menu').textContent=t.menu;
 const wa=`<a class="primary" href="https://wa.me/77064244277">${t.ask}</a>`;
 const url=path=>{const u=new URL(path,'https://alsat.asia');u.searchParams.set('lang',lang);return u.href};
 $('#home-nav').innerHTML=`<a href="#system">${t.task}</a><a href="#sites">${t.site}</a><a href="#demos">${t.examples}</a>${wa}`;
 $('#home-content').innerHTML=`<section class="hero" id="system">${orn('orn-hero')}
 <div class="hero-copy"><h1>${t.h}</h1><div class="hero-act"><p class="hero-desc">${t.desc}</p><div class="buttons">${wa.replace('</a>',' · WhatsApp</a>')}<a class="outline" href="#services">${t.offer}</a></div></div></div></section>
 <section class="content" id="services"><div class="section-head"><h2>${t.offer}</h2></div><div class="service-grid">
 ${[[t.task,t.td,'#work'],[t.site,t.sd,'#sites']].map(([title,text,href])=>`<article class="service-card"><h3>${title}</h3><p>${text}</p><a class="service-demo" href="${href}">${t.examples} →</a></article>`).join('')}</div></section>
 <section class="content" id="demos"><div class="section-head"><h2>${t.examples}</h2></div><div class="grid">
 ${EXAMPLES.map(([key,path,title,desc],i)=>`<article id="${i===1?'sites':key}" class="demo-card" data-k="${key}"><a class="demo-card-link" href="${url(path)}">${art(key,idx)}<div><h3>${title[idx]}</h3><p>${desc[idx]}</p><span class="open-link">${t.open} →</span></div></a></article>`).join('')}</div></section>
 <section id="contact" class="content contact">${orn('orn-end')}<h2>${t.talk}</h2><div class="buttons">${wa.replace('</a>',' · WhatsApp</a>')}</div></section>`;
 $('.hero').append(machine(t));$('#home-footer').textContent='ALSAT DIGITAL · '+t.h;
}
build();
const menu=$('#home-menu'),head=$('header'),shut=()=>{head.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.onclick=()=>menu.setAttribute('aria-expanded',head.classList.toggle('open'));
$('#home-language').addEventListener('change',()=>{shut();build()});
addEventListener('pointerdown',e=>{if(!e.target.closest('header'))shut()});
$('#home-nav').addEventListener('click',e=>{if(e.target.closest('a'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){shut();menu.focus()}});
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
// Distance, not position: a reversal or a diagonal still advances the palette.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let last=null, pending=0, hue=0, frame=0, time=0;
 function paint(now){
   const dt=time?Math.min(40,now-time):16;
   time=now;
   const step=pending<.02?pending:Math.min(.12*dt,pending*(1-Math.exp(-dt/320)));
   pending-=step;
   hue=(hue+step)%360;
   document.documentElement.style.setProperty('--travel',hue.toFixed(3));
   frame=pending?requestAnimationFrame(paint):0;
   if(!frame)time=0;
 }
 function move(e){
   if(reduced.matches || !e.isPrimary)return;
   if(last && last.pointerId===e.pointerId){
     const distance=Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY);
     pending=Math.min(84,pending+distance*360/Math.max(650,innerWidth));
     if(pending&&!frame)frame=requestAnimationFrame(paint);
   }
   last=e;
 }
 addEventListener('pointermove',move,{passive:true,capture:true});
 addEventListener('pointerdown',move,{passive:true,capture:true});
 for(const event of ['pointercancel','blur','pointerleave'])addEventListener(event,()=>last=null);
 reduced.addEventListener('change',()=>{
   cancelAnimationFrame(frame); last=null; frame=time=pending=hue=0;
   document.documentElement.style.removeProperty('--travel');
 });
})();
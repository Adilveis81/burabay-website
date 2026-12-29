/* ALSAT V3: визуальный слой поверх demo-home.js.
   demo-home.js рисует содержимое, ссылки и цены; этот файл перестраивает разметку после каждой смены языка. */
(()=>{
"use strict";
const T={
ru:{menu:'Меню',h:'Соединяем сайты, CRM и автоматизацию в одну систему',ask:'Обсудить проект',mark:'Демонстрационные данные',
 st:['Заявка с сайта','Карточка CRM','Задача менеджеру','Результат'],need:'Что вас интересует?',msg:'Хочу узнать стоимость доставки в Алматы',send:'Отправить заявку',again:'Пройти ещё раз',
 fresh:'Новые',work:'В работе',deal:'Доставка → Алматы',src:'Источник: сайт',todo:'Уточнить адрес и отправить расчёт',due:'Сегодня, 15:00',who:'Менеджер продаж',calc:'Расчёт доставки',done:'Клиент получил расчёт и подтвердил заказ',
 offer:'Задача, решение, цена',pre:'предварительно',more:'Состав, срок и сопровождение',proc:'Как работаем',steps:['Разбираем путь заявки','Согласуем прототип и смету','Подключаем и проверяем систему','Передаём доступы и обучаем команду'],mat:'Материалы и расчёт',talk:'Расскажите о вашей задаче'},
kk:{menu:'Мәзір',h:'Сайттарды, CRM мен автоматтандыруды бір жүйеге біріктіреміз',ask:'Жобаны талқылау',mark:'Демо деректер',
 st:['Сайттан өтінім','CRM картасы','Менед\u00adжерге тапсырма','Нәтиже'],need:'Сізді не қызықтырады?',msg:'Алматыға жеткізу қанша тұрады?',send:'Өтінім жіберу',again:'Қайта көру',
 fresh:'Жаңа',work:'Жұмыста',deal:'Жеткізу → Алматы',src:'Дереккөзі: сайт',todo:'Мекенжайды нақтылап, есеп жіберу',due:'Бүгін, 15:00',who:'Сату менеджері',calc:'Жеткізу есебі',done:'Клиент есепті алып, тапсырысты растады',
 offer:'Міндет, шешім, баға',pre:'алдын ала',more:'Құрамы, мерзімі және сүйемелдеу',proc:'Қалай жұмыс істейміз',steps:['Өтінім жолын зерттейміз','Прототип пен сметаны келісеміз','Жүйені қосып, тексереміз','Қолжетімділік беріп, топты оқытамыз'],mat:'Материалдар және есеп',talk:'Міндетіңіз туралы айтыңыз'},
en:{menu:'Menu',h:'We connect websites, CRM and automation in one system',ask:'Discuss a project',mark:'Demo data',
 st:['Website enquiry','CRM record','Manager’s task','Result'],need:'What do you need?',msg:'How much is delivery to Almaty?',send:'Send enquiry',again:'Run it again',
 fresh:'New',work:'In progress',deal:'Delivery → Almaty',src:'Source: website',todo:'Confirm the address and send a quote',due:'Today, 15:00',who:'Sales manager',calc:'Delivery quote',done:'Customer received the quote and confirmed the order',
 offer:'Problem, solution, price',pre:'preliminary',more:'Scope, lead time and support',proc:'How we work',steps:['Map the enquiry’s path','Agree on prototype and budget','Connect and test the system','Hand over access and train your team'],mat:'Materials and estimate',talk:'Tell us what you need'},
tr:{menu:'Menü',h:'Web sitelerini, CRM ve otomasyonu tek sistemde birleştiriyoruz',ask:'Projeyi görüşelim',mark:'Örnek veriler',
 st:['Site talebi','CRM kartı','Satış görevi','Sonuç'],need:'Neye ihtiyacınız var?',msg:'Almatı’ya teslimat ne kadar?',send:'Talep gönder',again:'Tekrar izle',
 fresh:'Yeni',work:'İşlemde',deal:'Teslimat → Almatı',src:'Kaynak: web sitesi',todo:'Adresi doğrula ve teklif gönder',due:'Bugün, 15:00',who:'Satış yöneticisi',calc:'Teslimat teklifi',done:'Müşteri teklifi aldı ve siparişi onayladı',
 offer:'İhtiyaç, çözüm, fiyat',pre:'ön fiyat',more:'Kapsam, süre ve destek',proc:'Nasıl çalışıyoruz',steps:['Talep akışını inceliyoruz','Prototip ve bütçeyi netleştiriyoruz','Sistemi bağlayıp test ediyoruz','Erişimi devredip ekibi eğitiyoruz'],mat:'Materyaller ve hesaplama',talk:'İhtiyacınızı anlatın'},
uz:{menu:'Menyu',h:'Saytlar, CRM va avtomatlashtirishni yagona tizimga birlashtiramiz',ask:'Loyihani muhokama qilish',mark:'Namuna ma’lumotlar',
 st:['Saytdan so‘rov','CRM kartasi','Menejer vazifasi','Natija'],need:'Sizni nima qiziqtiradi?',msg:'Olmaotaga yetkazish qancha turadi?',send:'So‘rov yuborish',again:'Qayta ko‘rish',
 fresh:'Yangi',work:'Jarayonda',deal:'Yetkazish → Olmaota',src:'Manba: sayt',todo:'Manzilni aniqlash va hisobni yuborish',due:'Bugun, 15:00',who:'Savdo menejeri',calc:'Yetkazish hisobi',done:'Mijoz hisobni oldi va buyurtmani tasdiqladi',
 offer:'Vazifa, yechim, narx',pre:'dastlabki',more:'Tarkib, muddat va xizmat',proc:'Qanday ishlaymiz',steps:['So‘rov yo‘lini o‘rganamiz','Prototip va smetani kelishamiz','Tizimni ulab tekshiramiz','Kirish huquqini beramiz va jamoani o‘qitamiz'],mat:'Materiallar va hisob-kitob',talk:'Vazifangiz haqida gapirib bering'}
};
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const wide=matchMedia('(min-width:900px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');

/* ---- Авторская графика: четыре цвета, плоские формы ---- */
const B='#1f35ff',G='#14161c',Y='#ffd02e',W='#fff',S='#dfe3ea',M='#8b93a3';
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w=6)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const win=(x,y,w,h,f=W)=>r(x+8,y+8,w,h,'#0003',10)+r(x,y,w,h,f,10)+c(x+14,y+12,3.5,M)+c(x+26,y+12,3.5,M);
const ART={
 site:[B,win(56,28,208,190)+r(74,64,110,14,G,3)+r(74,86,84,14,G,3)+r(74,112,120,6,S,3)+r(74,124,96,6,S,3)+r(74,144,66,22,Y,5)+p('M224 78a19 19 0 0 1 19 19c0 15-19 33-19 33s-19-18-19-33a19 19 0 0 1 19-19z',B)+c(224,97,7,W)],
 corporate:[S,win(40,26,240,190)+r(190,34,24,6,S,3)+r(220,34,24,6,S,3)+l('M160 88v24M92 136v-24h136v24M160 112v24',B,4)+r(128,60,64,30,B,6)+r(64,134,56,26,G,6)+r(132,134,56,26,G,6)+r(200,134,56,26,G,6)],
 catalog:[Y,win(40,26,240,190)+r(56,50,150,16,S,8)+r(214,50,50,16,B,8)+[0,1,2].map(i=>r(56+72*i,76,64,62,'#eef0f4',6)+r(56+72*i,146,64,62,'#eef0f4',6)).join('')+p('M88 88l20 10v20l-20 10-20-10V98z',B)+c(160,107,19,G)+p('M232 86l20 40h-40z',B)+r(76,162,24,34,G,4)+p('M142 192a18 18 0 0 1 36 0z',B)+r(216,164,32,26,G,13)],
 sales:[G,p('M176 22h92v158l-11.500-9-11.500 9-11.500-9-11.500 9-11.500-9-11.500 9-11.500-9-11.500 9z',W)+r(190,42,40,7,G,3)+[62,78,94].map(y=>r(190,y,34,6,S,3)+r(240,y,16,6,M,3)).join('')+r(190,118,64,20,Y,4)+l('M40 66h20l16 74h70l14-52H66',W,8)+c(86,164,10,Y)+c(136,164,10,Y)+r(84,58,28,26,B,4)+r(116,48,28,36,'#6f7dff',4)],
 crm:[B,win(30,26,260,190)+[0,1,2].map(i=>r(44+80*i,50,72,150,'#eef0f4',6)+r(52+80*i,58,36,6,G,3)).join('')+r(50,72,60,30,W,4)+r(50,108,60,30,W,4)+r(50,144,60,30,W,4)+r(130,72,60,30,W,4)+r(130,108,60,30,W,4)+r(210,72,60,30,Y,4)+[80,116,152].map(y=>r(56,y,32,5,M,2)).join('')+r(136,80,32,5,M,2)+r(136,116,32,5,M,2)+r(216,80,40,5,G,2)],
 office:[S,p('M160 34l116 58-116 58L44 92z',W)+p('M44 92l116 58v40L44 132z',B)+p('M276 92l-116 58v40l116-58z','#1426c4')+l('M102 63l116 58M218 63l-116 58',M,3)+p('M160 44l22 11-22 11-22-11z',Y)+p('M96 78l22 11-22 11-22-11z',G)+p('M224 78l22 11-22 11-22-11z',G)+p('M160 112l22 11-22 11-22-11z',B)],
 legal:[Y,r(98,30,138,176,'#0002',6)+p('M90 22h104l34 34v142H90z',W)+p('M194 22v34h34z',S)+r(108,66,70,8,G,3)+[88,102,116].map(y=>r(108,y,100,5,S,2)).join('')+l('M108 172c14-22 20 14 32-6s14 8 26 2',B,4)+c(200,162,19,B)+l('M191 162l7 7 12-14',W,4)],
 ot:[Y,p('M76 142a84 84 0 0 1 168 0z',W)+p('M160 58a84 84 0 0 1 84 84h-50c0-40-14-70-34-84z',S)+r(146,48,28,66,B,10)+r(58,138,204,20,G,10)],
 ind:[S,l('M0 160h92M228 160h92',B,30)+r(84,136,14,48,G,3)+r(222,136,14,48,G,3)+c(160,112,72,G)+c(160,112,58,W)+l('M120 132a45 45 0 1 1 80 0',S,9)+l('M187 76a45 45 0 0 1 13 56',Y,9)+l('M160 112l24-24',B,7)+c(160,112,9,G)],
 fire:[B,r(126,70,68,136,W,24)+r(126,112,68,40,Y)+r(146,46,28,26,G,4)+l('M140 40h46',G,9)+l('M174 58c40 0 48 26 46 74',G,8)+r(211,130,18,30,G,4)+l('M160 122v20M150 132h20',G,5)]
};
const art=k=>`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${r(0,0,320,200,ART[k][0])}${ART[k][1]}</svg>`;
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
 <div class="pane crm"><div class="col"><p class="lab">${t.fresh}</p><div class="deal"><strong>${t.deal}</strong><span>${t.src}</span></div></div><div class="col"><p class="lab">${t.work}</p><s></s><s></s></div></div>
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
function terms(){$$('.offer-more').forEach(d=>d.open=wide.matches)}
function build(){
 clearTimeout(timer);
 const lang=document.documentElement.lang,t=T[lang],main=$('#home-content');
 $('body>#contact')?.remove();
 const menu=$('#home-menu');menu.textContent=t.menu;
 const nav=$('#home-nav'),go=$('.hero .primary').cloneNode();go.textContent=t.ask;nav.append(go);
 const foot=$('#home-footer span');foot.textContent=foot.textContent.replace(' · ',' · '+nav.firstElementChild.textContent+': ');

 /* Первый экран */
 const hero=$('.hero'),media=$('.hero-media');hero.id='system';hero.removeAttribute('style');
 $('.hero-copy .eyebrow').remove();$('.hero-copy h1').textContent=t.h;
 const act=document.createElement('div');act.className='hero-act';act.append($('.hero-desc'),$('.hero .buttons'));$('.hero-copy').append(act);
 const [cta,cmp]=$$('.hero .buttons a');cta.textContent=t.ask+' · WhatsApp';cmp.href='#services';
 hero.prepend(document.createRange().createContextualFragment(orn('orn-hero')));hero.append(machine(t));

 /* Решения и цены */
 const sv=$('#services');$('h2',sv).textContent=t.offer;hero.after(sv);
 $$('.service-card',sv).forEach((a,i)=>{
  a.id='offer'+i;const dl=$('dl',a),first=dl.firstElementChild,inc=document.createElement('dl'),more=document.createElement('details');
  inc.className='offer-inc';inc.append(first);more.className='offer-more';more.innerHTML=`<summary>${t.more}</summary>`;more.append(dl);
  const price=$('.service-price',a);
  a.prepend($('.service-task',a));price.after(inc,more);
 });terms();

 /* Демо: порядок карточек задаёт demo-home.js */
 const demos=$('#demos'),hse=$('#hse-modules'),keys=['site','corporate','catalog','sales','crm','work','office','legal'];
 $('.eyebrow',demos).remove();
 const dress=(card,k)=>{card.dataset.k=k;if(k!=='work')$('img',card).outerHTML=art(k)};
 $$('.demo-card',demos).forEach((x,i)=>dress(x,keys[i]));$$('.demo-card',hse).forEach((x,i)=>dress(x,['ot','ind','fire'][i]));
 const g=$('.grid',demos);g.append(...['work','crm','sales','site','corporate','catalog','office','legal'].map(k=>$(`[data-k=${k}]`,g)));

 /* Обзорный ролик */
 const film=document.createElement('section');film.className='film';film.id='video';
 const note=document.createElement('div');note.append($('.video-label',media),...$$('.video-note',media));
 const h=document.createElement('h2');h.textContent=$('.video-label',note).textContent;$('.video-label',note).replaceWith(h);
 film.append(note,$('video',media));media.remove();demos.after(film);

 /* Процесс */
 const ex=$('#industry-templates');
 demos.insertAdjacentHTML('afterend',`<section class="process"><h2>${t.proc}</h2><ol>${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol></section>`);
 $('h2',ex).textContent=t.mat;$('p',ex)?.remove();

 /* Контакт — последним, после консультанта */
 const ct=$('#contact');$('h2',ct).textContent=t.talk;$('.buttons',ct).after($('p',ct));ct.prepend(document.createRange().createContextualFragment(orn('orn-end')));$('.voice-wrap').after(ct);
}
build();
wide.addEventListener('change',terms);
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

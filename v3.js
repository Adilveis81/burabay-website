(()=>{
"use strict";
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),hover=matchMedia('(hover:hover) and (pointer:fine)');
const LANGS=Object.keys(languages);

/* Слова на миниатюрах демо */
const previews=[
'Проверить макет|Собрать каталог|Запустить сайт|Защита на работе|Промышленное снабжение|Каска|Огнетушитель|Аптечка|Ваш расчёт|Дизайн|Контент|Разработка',
'Макетті тексеру|Каталог құру|Сайтты іске қосу|Еңбекті қорғау|Өнеркәсіпті жабдықтау|Каска|Өрт сөндіргіш|Дәрі қобдишасы|Есебіңіз|Дизайн|Мазмұн|Әзірлеу',
'Review layout|Build catalogue|Launch website|Safety at work|Industrial supply|Hard hat|Extinguisher|First aid kit|Your quote|Design|Content|Development',
'Tasarımı incele|Katalog oluştur|Siteyi yayınla|İş güvenliği|Endüstriyel tedarik|Baret|Yangın tüpü|İlk yardım seti|Teklifiniz|Tasarım|İçerik|Geliştirme',
'Maketni tekshirish|Katalog tuzish|Saytni ishga tushirish|Mehnat muhofazasi|Sanoat ta’minoti|Kaska|O‘t o‘chirgich|Dori qutisi|Hisobingiz|Dizayn|Kontent|Dasturlash'
].map(s=>s.split('|'));
/* Доска в шкафу: статусы, подсказка, дополнительные задачи */
const BOARD=[
{st:['К выполнению','В работе','Готово'],hint:'Пример доски. Нажмите на задачу, и она перейдёт в следующий статус.',more:['Написать тексты','Проверить формы'],reset:'Начать сначала',to:'Перевести в статус'},
{st:['Орындау керек','Орындалуда','Дайын'],hint:'Тақта үлгісі. Тапсырманы бассаңыз, ол келесі күйге өтеді.',more:['Мәтін жазу','Формаларды тексеру'],reset:'Басынан бастау',to:'Келесі күй'},
{st:['To do','In progress','Done'],hint:'Sample board. Press a task to move it to the next status.',more:['Write page copy','Test the forms'],reset:'Start over',to:'Move to'},
{st:['Yapılacak','Devam ediyor','Bitti'],hint:'Örnek pano. Göreve basın, sonraki duruma geçsin.',more:['Metinleri yaz','Formları dene'],reset:'Baştan başla',to:'Yeni durum'},
{st:['Bajarish kerak','Jarayonda','Tayyor'],hint:'Taxta namunasi. Vazifani bossangiz, u keyingi holatga o‘tadi.',more:['Matn yozish','Formalarni tekshirish'],reset:'Boshidan boshlash',to:'Keyingi holat'}
];
const EXTRA_HEAD=[
['Что ещё можно добавить на сайт','Каждый раздел можно посмотреть в примерах.'],
['Сайтқа тағы не қосуға болады','Әр бөлімді мысалдардан көруге болады.'],
['What else your website can have','You can see each of these in the examples.'],
['Sitenize başka neler eklenebilir','Her birini örneklerde görebilirsiniz.'],
['Saytga yana nima qo‘shish mumkin','Har bir bo‘limni misollarda ko‘rish mumkin.']
];
const WORK='/taskbook/premium/workhub/',plan=p=>'/package-demo.html?plan='+p;
/* ключ, путь, заголовки ×5, описания ×5 */
const TASK_CARDS=[
['tasks',WORK,['Задачи','Тапсырмалар','Tasks','Görevler','Vazifalar'],['Все дела в одном списке','Барлық іс бір тізімде','Everything in one list','Tüm işler tek listede','Barcha ishlar bitta ro‘yxatda']],
['dates',WORK,['Сроки','Мерзімдер','Due dates','Süreler','Muddatlar'],['Видно, что нужно сдать сегодня','Бүгін не бітуі керегі көрінеді','See what’s due today','Bugün bitecek işleri görün','Bugun nima tugashi kerakligi ko‘rinadi']],
['status',WORK,['Статусы','Күйлер','Statuses','Durumlar','Holatlar'],['Понятно, как продвигается работа','Жұмыстың барысы түсінікті','Know how the work is going','İşin nasıl ilerlediğini bilin','Ish qanday borayotgani tushunarli']],
['people',WORK,['Ответственные','Жауаптылар','Assignees','Sorumlular','Mas’ullar'],['У каждой задачи есть исполнитель','Әр тапсырманың орындаушысы бар','Every task has an owner','Her görevin bir sorumlusu var','Har bir vazifaning ijrochisi bor']]
];
const EXTRA_CARDS=[
['search',plan('basic'),['Поиск и фильтры','Іздеу және сүзгілер','Search and filters','Arama ve filtreler','Qidiruv va filtrlar'],['Товар находится за пару шагов','Тауар бірнеше қадамда табылады','Find a product in a few steps','Ürün birkaç adımda bulunur','Mahsulot bir necha qadamda topiladi']],
['quote',plan('sales'),['Расчёт стоимости','Құнын есептеу','Price calculator','Fiyat hesaplama','Narxni hisoblash'],['Покупатель сразу видит сумму','Сатып алушы соманы бірден көреді','Customers see the total at once','Müşteri tutarı hemen görür','Xaridor summani darhol ko‘radi']],
['news',plan('corporate'),['Новости','Жаңалықтар','News','Haberler','Yangiliklar'],['Рассказывайте о событиях компании','Компания жаңалықтарымен бөлісіңіз','Share what’s new at your company','Şirketinizdeki gelişmeleri paylaşın','Kompaniya yangiliklarini ulashing']],
['contact',plan('landing'),['Контакты','Байланыс','Contacts','İletişim','Aloqa'],['Телефон, адрес и WhatsApp рядом','Телефон, мекенжай және WhatsApp','Phone, address and WhatsApp','Telefon, adres ve WhatsApp','Telefon, manzil va WhatsApp']]
];
const NEWS=[['Новости компании','Открыт новый раздел'],['Компания жаңалықтары','Жаңа бөлім ашылды'],['Company news','A new section is open'],['Şirket haberleri','Yeni bölüm açıldı'],['Kompaniya yangiliklari','Yangi bo‘lim ochildi']];

/* Браузеры не всегда знают казахские и узбекские названия дат */
const DATES={
kk:['қаңтар,ақпан,наурыз,сәуір,мамыр,маусым,шілде,тамыз,қыркүйек,қазан,қараша,желтоқсан','жексенбі,дүйсенбі,сейсенбі,сәрсенбі,бейсенбі,жұма,сенбі',(d,m,y)=>`${y} ж. ${d} ${m}`],
uz:['yanvar,fevral,mart,aprel,may,iyun,iyul,avgust,sentabr,oktabr,noyabr,dekabr','yakshanba,dushanba,seshanba,chorshanba,payshanba,juma,shanba',(d,m,y)=>`${y}-yil ${d}-${m}`]
};
const today=lang=>{const d=new Date(),own=DATES[lang],f=o=>new Intl.DateTimeFormat(lang,o).format(d);
 if(own){const m=own[0].split(',')[d.getMonth()];return{month:m,day:own[1].split(',')[d.getDay()],full:own[2](d.getDate(),m,d.getFullYear())}}
 return{month:f({month:'long'}),day:f({weekday:'long'}),full:f({day:'numeric',month:'long',year:'numeric'})}};
const at=(l,t,w,h)=>`style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"`;
const lights=(name,mobile,eager)=>{
 const load=eager?'':' loading="lazy"';
 const pic=k=>`${mobile?'<picture>':''}${mobile?`<source media="(max-width:899px)" srcset="./assets/${name}m-${k}.webp">`:''}<img src="./assets/${name}-${k}.webp" alt="" draggable="false"${load}>${mobile?'</picture>':''}`;
 return `${pic('key')}<span class="led l">${pic('l')}</span><span class="led r">${pic('r')}</span>`;
};
const clock=()=>`<svg class="clock" viewBox="-50 -50 100 100">${Array.from({length:12},(_,i)=>`<path d="M0-45V${i%3?-40:-36}" transform="rotate(${i*30})" stroke="#1a1820" stroke-width="${i%3?2:4}"/>`).join('')}<g stroke="#1a1820" stroke-linecap="round"><path class="hh" d="M0 6V-24" stroke-width="6"/><path class="mm" d="M0 7V-36" stroke-width="4"/></g><path class="ss" d="M0 10V-38" stroke="#d2261c" stroke-width="1.6"/><circle r="3.4" fill="#d2261c"/></svg>`;
const person=c=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="${c}"/><circle cx="20" cy="15.500" r="6.500" fill="#fff"/><path d="M7.500 34a12.500 11 0 0 1 25 0A20 20 0 0 1 7.500 34" fill="#fff"/></svg>`;
const lens='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15.500 15.500 21 21"/></svg>';

/* Настоящие страницы демо: снимок, положение экрана в витрине, высота экрана к ширине, с какого места (в % высоты) показывать */
const SHOTS={site:['landing',[14.75,23.22,61.58,39.27],.638,0],corporate:['corporate',[14.75,23.22,61.58,39.27],.638,34.5],catalog:['basic',[14.54,23.65,63.74,42.2],.662,56],sales:['sales',[18.32,22.7,32.14,61.53],1.914,15]};
const shot=(key,lang)=>{const[plan,pos,ratio,rest]=SHOTS[key],img=`<img src="./assets/previews/${plan}-${lang}.webp" alt="" draggable="false" loading="lazy" decoding="async">`;
 return`<span class="screen live-screen" ${at(...pos).slice(0,-1)};--sh:${ratio*100}cqw;--rest:${-rest}%"><span class="shot">${img}</span></span><span class="spill" style="left:${pos[0]}%;width:${pos[2]}%">${img}</span>`};

/* Что напечатано на предметах внутри витрины. Координаты посчитаны по камере съёмки. */
function ink(key,n,lang){
 const a=previews[n],t=COPY[lang],b=BOARD[n],photo=i=>`<img src="./${['ppe','extinguisher','medkit'][i]}_object.jpg" alt="">`;
 const now=today(lang);
 const scr=(pos,cls,html)=>`<span class="screen" ${at(...pos)}><span class="print ${cls}">${html}</span></span>`;
 switch(key){
 case'tasks':return`<span class="ink sheet" ${at(22.4,29.5,42.5,51)}>${[[a[0],10,1],[a[1],14],[t.msg,15]].map(([s,h,ok])=>`<span${ok?' class="ok"':''}><i></i><b>${s}</b><small>${h===10?'10:30':h+':00'}</small></span>`).join('')}</span>`;
 case'dates':return`<span class="ink band" ${at(17.39,37.8,45.3,9.06)}>${now.month}</span><span class="ink page" ${at(17.44,47.6,45.22,34)}><b>${new Date().getDate()}</b><small>${now.day}</small></span><span class="ink dial" ${at(66.4,64.93,20.55,20.55)}>${clock()}</span>`;
 case'status':return[[11.36,75.1],[38.07,58.9],[64.79,42.7]].map((p,i)=>`<span class="ink step" ${at(...p,23.85,11.45)}>${b.st[i]}</span>`).join('');
 case'people':return[13.93,39.79,65.65].map((l,i)=>`<span class="ink badge" ${at(l,43.15,20.42,29.04)}>${person(['#1c46c9','#d79200','#0b7a45'][i])}<b>${a[9+i]}</b></span>`).join('');
 case'site':case'corporate':case'catalog':case'sales':return shot(key,lang);
 case'search':return[19.16,43.09,67.03].map((l,i)=>`<span class="ink tab" ${at(l,36.92,13.81,4.24)}>${(n<2?['А–Ж','З–О','П–Я']:['A–H','I–P','Q–Z'])[i]}</span>`).join('');
 case'quote':return`<span class="ink lit sum" ${at(21.64,24.09,38.42,13.72)}>36 000 ₸</span><span class="ink lit keys" ${at(20.09,43.41,41.42,41.42)}>${[7,8,9,'÷',4,5,6,'×',1,2,3,'−',0,',','%','='].map(k=>`<b>${k}</b>`).join('')}</span>`;
 case'news':return`<span class="ink news" ${at(17.33,24.55,49.23,59.97)}><small>${now.full}</small><strong>${NEWS[n][0]}</strong><small>${NEWS[n][1]}</small><em><u></u></em></span>`;
 case'contact':return`<span class="ink wa" ${at(74.51,73.06,16.34,15)}><svg viewBox="0 0 24 24"><path fill="#0b8a4e" d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Z"/><path fill="#fff" d="M8.600 6.800c.5-.2.9 0 1.100.5l.7 1.700c.1.4 0 .7-.7 1.500.8 1.600 2 2.700 3.700 3.400.8-1 1.100-1.200 1.500-1l1.700.8c.5.3.6.6.4 1.200-.5 1.400-1.900 2-3.300 1.600-3.600-1-6.100-3.500-6.900-6.700-.3-1.300.6-2.600 1.800-3Z"/></svg></span>`;
 }
 return'';
}

let tasks=[],seq=0;
function board(t,n){
 const b=BOARD[n],a=previews[n],el=document.createElement('div');el.className='board';
 const text=k=>k<3?a[k]:k===3?t.msg:b.more[k-4],role=k=>a[[9,10,11,10,10,11][k]],due=k=>['10:30','14:00','17:30','15:00','12:00','16:30'][k];
 el.innerHTML=`<div class="bays">${b.st.map((s,i)=>`<section class="bay" data-s="${i}" data-light aria-label="${s}"><div class="box">${lights('bay'+(i+1),1,1)}</div><p class="plate"><i></i>${s}</p>${i===1?`<span class="dial" aria-hidden="true">${clock()}</span>`:''}<div class="slips"></div></section>`).join('')}</div>
 <div class="foot"><p>${b.hint}</p><button type="button" class="outline reset">${b.reset}</button><button type="button" class="primary add">${t.send}</button></div><p class="sr" role="status"></p>`;
 const cols=$$('.slips',el),add=$('.add',el),status=$('[role=status]',el);
 const label=x=>x.el.setAttribute('aria-label',`${text(x.k)}. ${role(x.k)}, ${due(x.k)}. ${b.st[x.s]}. ${b.to}: ${b.st[(x.s+1)%3]}`);
 const slip=x=>{const e=document.createElement('button');e.type='button';e.className='slip';e.innerHTML=`<strong>${text(x.k)}</strong><span><i></i><em>${role(x.k)}</em><time>${due(x.k)}</time></span>`;e.onclick=()=>step(x);x.el=e;label(x);return e};
 const flip=(change,moved)=>{
  const old=new Map(tasks.map(x=>[x,x.el.getBoundingClientRect()]));change();
  if(calm.matches)return;
  for(const x of tasks){const o=old.get(x),r=x.el.getBoundingClientRect();if(!o||!o.width)continue;const dx=o.left-r.left,dy=o.top-r.top;if(!dx&&!dy)continue;
   const main=x===moved,bay=x.el.closest('.bay');if(main){$$('.bay',el).forEach(q=>q.classList.toggle('fly',q===bay))}
   x.el.animate(main?[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.5}px,${dy*.5-34}px) rotate(${dx<0?5:-5}deg) scale(1.09)`,offset:.5},{transform:'none'}]:[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:main?620:380,easing:'cubic-bezier(.35,0,.2,1)'})}
 };
 const put=(x,s)=>{x.s=s;const line=tasks.filter(y=>y.s===s&&y!==x);if(line.length>3){const first=line[0];if(s===2){first.el.remove();tasks.splice(tasks.indexOf(first),1)}else put(first,s+1)}cols[s].append(x.el);tasks.splice(tasks.indexOf(x),1);tasks.push(x);label(x)};
 const sync=()=>add.disabled=[4,5].every(k=>tasks.some(x=>x.k===k));
 const step=x=>{const had=document.activeElement===x.el;flip(()=>put(x,(x.s+1)%3),x);if(had)x.el.focus({preventScroll:true});status.textContent=`${text(x.k)}: ${b.st[x.s]}`;sync()};
 const start=()=>{cols.forEach(c=>c.replaceChildren());tasks=[[3,0],[2,0],[1,1],[0,2]].map(([k,s])=>({k,s,id:seq++}));tasks.forEach(x=>cols[x.s].append(slip(x)));sync()};
 $('.reset',el).onclick=()=>{start();status.textContent=b.reset};
 add.onclick=()=>{const k=[4,5].find(k=>!tasks.some(x=>x.k===k));if(k===undefined)return;const x={k,s:0,id:seq++};slip(x);flip(()=>{tasks.push(x);put(x,0)});if(!calm.matches)x.el.animate([{transform:'translateY(-46px) rotate(-6deg)',opacity:0},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.9,.3,1.2)'});status.textContent=`${text(k)}: ${b.st[0]}`;sync()};
 start();return el;
}

function tick(){const d=new Date(),m=d.getMinutes()+d.getSeconds()/60,h=d.getHours()%12+m/60;
 $$('.clock').forEach(c=>{$('.hh',c).setAttribute('transform',`rotate(${h*30})`);$('.mm',c).setAttribute('transform',`rotate(${m*6})`);$('.ss',c).setAttribute('transform',`rotate(${d.getSeconds()*6})`)})}
setInterval(()=>{if(!document.hidden)tick()},1000);

function build(){
 const lang=selector.value,t=COPY[lang],n=LANGS.indexOf(lang);
 document.documentElement.lang=lang;document.title=t.h+' — ALSAT DIGITAL';
 $('meta[name=description]').content=t.desc;selector.setAttribute('aria-label',t.language);
 $('#home-menu').textContent=t.menu;
 const wa=`<a class="primary" href="https://wa.me/77080802588">${t.ask}</a>`,waLong=wa.replace('</a>',' · WhatsApp</a>');
 const url=path=>{const u=new URL(path,'https://alsat.asia');u.searchParams.set('lang',lang);return u.href};
 const card=([key,path,title,desc])=>`<article class="demo-card" id="card-${key}" data-k="${key}"><a class="demo-card-link" href="${url(path)}"><span class="cab" data-light aria-hidden="true"><span class="tilt"><span class="box">${lights(key)}${ink(key,n,lang)}</span><span class="door"></span></span></span><h4>${title[n]}</h4><p>${desc[n]}</p><span class="open-link">${t.open} →</span></a></article>`;
 const calc=window.AlsatSiteCalc;
 const siteCard=([key,path,title,desc])=>{const o=calc?.offer(SHOTS[key][0],lang);return`<article class="demo-card site-card" id="card-${key}" data-k="${key}"><a class="demo-card-link" href="${url(path)}"><span class="cab" data-light aria-hidden="true"><span class="tilt"><span class="box">${lights(key)}${ink(key,n,lang)}</span><span class="door"></span></span></span>${o?`<span class="plate">${o.start}</span>`:''}<h4>${title[n]}</h4><p>${desc[n]}</p>${o?`<p class="monthly">${o.month}</p>`:''}<span class="open-link">${t.open} →</span></a>${o?`<button type="button" class="calc-open" data-calc="${SHOTS[key][0]}" aria-haspopup="dialog" aria-label="${o.button}: ${title[n]}">${o.button}</button>`:''}</article>`};
 const group=(id,title,text,cards,make=card)=>`<section class="group" id="${id}"><div class="group-head"><h3>${title}</h3><p>${text}</p></div><div class="cards">${cards.map(make).join('')}</div></section>`;
 $('#home-nav').innerHTML=`<a href="#system">${t.task}</a><a href="#sites">${t.site}</a><a href="#demos">${t.examples}</a>${wa}`;
 $('#home-content').innerHTML=`<section class="hero" id="system" data-light><div class="wall" aria-hidden="true">${lights('wall',0,1)}</div>
 <div class="hero-copy"><h1>${t.h}</h1><div><p class="hero-desc">${t.desc}</p><div class="buttons">${waLong}<a class="outline" href="#services">${t.offer}</a></div></div></div></section>
 <div class="content show" id="demos"><h2 id="services">${t.offer}</h2>
 ${group('work',t.task,t.td,TASK_CARDS)}${group('sites',t.site,t.sd,EXAMPLES.slice(1),siteCard)}${group('more',...EXTRA_HEAD[n],EXTRA_CARDS)}</div>
 <section id="contact" class="content contact" data-light><div class="wall" aria-hidden="true">${lights('end')}</div><h2>${t.talk}</h2><div class="buttons">${waLong}</div></section>`;
 $('.hero').append(board(t,n));$('#home-footer').textContent='ALSAT DIGITAL · '+t.h;
 tick();watch();
}

/* Свет следует за курсором, дверца открывается у карточки под курсором (на телефоне — у карточки в центре экрана) */
const seen=new Set();let near,mid,aim=null,pos=null,raf=0;
function watch(){
 near?.disconnect();mid?.disconnect();seen.clear();
 near=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('lit-now',e.isIntersecting);e.isIntersecting?seen.add(e.target):seen.delete(e.target)}),{rootMargin:'80px'});
 $$('[data-light]').forEach(e=>near.observe(e));
 const links=$$('.demo-card-link');
 for(const a of links){
  a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')a.classList.add('on')});
  a.addEventListener('pointerleave',()=>{if(hover.matches){a.classList.remove('on');$('.tilt',a).style.transform=''}});
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))a.classList.add('on')});a.addEventListener('blur',()=>a.classList.remove('on'));
  a.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm.matches)return;const r=a.firstElementChild.getBoundingClientRect();$('.tilt',a).style.transform=`rotateX(${((r.top+r.height/2-e.clientY)/r.height*7).toFixed(2)}deg) rotateY(${((e.clientX-r.left-r.width/2)/r.width*7).toFixed(2)}deg)`});
 }
 if(!hover.matches){mid=new IntersectionObserver(es=>es.forEach(e=>e.target.closest('a').classList.toggle('on',e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'});links.forEach(a=>mid.observe(a.firstElementChild))}
}
function shine(){
 pos=pos===null?aim:pos+(aim-pos)*.13;const w=innerWidth*.42;
 const list=[...seen].map(e=>{const r=e.getBoundingClientRect();return[e,Math.max(-1,Math.min(1,(pos-r.left-r.width/2)/w))]});
 for(const[e,v]of list)e.style.setProperty('--lx',v.toFixed(3));
 raf=Math.abs(aim-pos)>.6?requestAnimationFrame(shine):0;
}
addEventListener('pointermove',e=>{if(calm.matches||!e.isPrimary)return;aim=e.clientX;if(!raf)raf=requestAnimationFrame(shine)},{passive:true});

document.addEventListener('click',e=>{const b=e.target.closest('[data-calc]');if(b)window.AlsatSiteCalc.open(b.dataset.calc,selector.value)});

build();
const menu=$('#home-menu'),head=$('header'),shut=()=>{head.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.onclick=()=>menu.setAttribute('aria-expanded',head.classList.toggle('open'));
$('#home-language').addEventListener('change',()=>{shut();build()});
addEventListener('pointerdown',e=>{if(!e.target.closest('header'))shut()});
$('#home-nav').addEventListener('click',e=>{if(e.target.closest('a'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){shut();menu.focus()}});
if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
// Цвет зависит от пройденного пути, а не от положения: смена направления тоже двигает палитру. Прокрутка добавляет путь на телефоне.
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let last=null, pending=0, hue=0, frame=0, time=0, top=scrollY;
 function paint(now){
   const dt=time?Math.min(40,now-time):16;
   time=now;
   const step=pending<.02?pending:Math.min(.12*dt,pending*(1-Math.exp(-dt/320)));
   pending-=step;
   hue=(hue+step)%360;
   document.documentElement.style.setProperty('--travel',hue.toFixed(2));
   frame=pending?requestAnimationFrame(paint):0;
   if(!frame)time=0;
 }
 function push(distance){
   pending=Math.min(84,pending+distance*360/Math.max(650,innerWidth));
   if(pending&&!frame)frame=requestAnimationFrame(paint);
 }
 function move(e){
   if(reduced.matches || !e.isPrimary)return;
   if(last && last.pointerId===e.pointerId)push(Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)*.6);
   last=e;
 }
 addEventListener('pointermove',move,{passive:true,capture:true});
 addEventListener('pointerdown',move,{passive:true,capture:true});
 addEventListener('scroll',()=>{const d=Math.abs(scrollY-top);top=scrollY;if(!reduced.matches&&matchMedia('(hover:none)').matches)push(d*.12)},{passive:true});
 for(const event of ['pointercancel','blur','pointerleave'])addEventListener(event,()=>last=null);
 reduced.addEventListener('change',()=>{
   cancelAnimationFrame(frame); last=null; frame=time=pending=hue=0;
   document.documentElement.style.removeProperty('--travel');
 });
})();

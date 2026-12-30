/* TIKTAQ — одностраничный сайт условной часовой мастерской.
   Границы пакета SITE START: одна страница, до 8 блоков, одна форма, контакты и карта. Без каталога и расчётов. */
(()=>{
'use strict';
const{$,$$,pick,esc,calm}=Demo,A='/assets/demos/landing/';
const T={
 title:['TIKTAQ. Часовая мастерская','TIKTAQ. Сағат шеберханасы','TIKTAQ. Saat atölyesi','TIKTAQ. Clock workshop','TIKTAQ. Soat ustaxonasi'],
 nav:[['Механизм','Что чиним','Записаться','Адрес'],['Механизм','Не жөндейміз','Жазылу','Мекенжай'],['Mekanizma','Neler onarıyoruz','Randevu','Adres'],['Movement','What we repair','Book a visit','Address'],['Mexanizm','Nimani tuzatamiz','Yozilish','Manzil']],
 h1:['Вернём ход вашим часам','Сағатыңызды қайта жүргіземіз','Saatiniz yeniden işlesin','We’ll get your clock ticking again','Soatingizni yana yurgizamiz'],
 lead:['Ремонтируем настенные, настольные и семейные часы. Слушаем, разбираем, чистим и возвращаем с ровным ходом.','Қабырға, үстел және отбасылық сағаттарды жөндейміз. Тыңдаймыз, бөлшектейміз, тазалаймыз, бірқалыпты жүрісімен қайтарамыз.','Duvar, masa ve aile yadigârı saatleri onarıyoruz. Dinliyor, söküyor, temizliyor ve düzgün çalışır halde teslim ediyoruz.','We repair wall, mantel and family clocks. We listen, take them apart, clean them and return them running true.','Devor, stol va oilaviy soatlarni tuzatamiz. Tinglaymiz, ajratamiz, tozalaymiz va bir tekis yuradigan qilib qaytaramiz.'],
 book:['Записать часы на осмотр','Сағатты қарауға жазу','Saat için randevu al','Book your clock in','Soatni ko‘rikka yozish'],
 day:['Поверните стрелки или передвиньте время','Тілдерін айналдырыңыз немесе уақытты жылжытыңыз','Kolları çevirin ya da zamanı kaydırın','Turn the hands or slide the time','Millarni aylantiring yoki vaqtni suring'],
 open:['мастерская открыта','шеберхана ашық','atölye açık','the workshop is open','ustaxona ochiq'],shut:['мастерская закрыта, откроемся в 10:00','шеберхана жабық, 10:00-де ашыламыз','atölye kapalı, 10:00’da açılıyoruz','the workshop is closed, we open at 10:00','ustaxona yopiq, 10:00 da ochamiz'],
 now:['Вернуть текущее время','Қазіргі уақытқа қайту','Şimdiki saate dön','Back to the current time','Hozirgi vaqtga qaytish'],
 mechH:['Заведите механизм','Механизмді бұраңыз','Mekanizmayı kurun','Wind it up','Mexanizmni burang'],
 mechP:['Держите ключ нажатым. Пружина отдаёт силу зубчатым колёсам, анкерное колесо отмеряет её по одному зубу.','Кілтті басып тұрыңыз. Серіппе күшін тісті дөңгелектерге береді, анкерлік дөңгелек оны бір-бір тістен өлшейді.','Anahtarı basılı tutun. Zemberek gücünü dişlilere verir, maşa çarkı onu diş diş ölçer.','Hold the key down. The spring drives the wheels, and the escape wheel lets the power out one tooth at a time.','Kalitni bosib turing. Prujina kuchini tishli g‘ildiraklarga beradi, anker g‘ildiragi uni bittadan tish bilan o‘lchaydi.'],
 key:['Завести','Бұрау','Kur','Wind','Burash'],left:['Запас хода','Жүріс қоры','Çalışma süresi','Power reserve','Yurish zaxirasi'],days:['сут.','тәул.','gün','days','kun'],still:['Механизм стоит','Механизм тоқтап тұр','Mekanizma duruyor','The movement has stopped','Mexanizm to‘xtagan'],
 svcH:['С какими часами вы придёте?','Қандай сағатпен келесіз?','Hangi saatle geleceksiniz?','Which clock are you bringing?','Qaysi soat bilan kelasiz?'],
 svc:[
  [['Настенные','Отстают, останавливаются, не бьют или бьют не вовремя.'],['Настольные','Хрипит бой, лопнула пружина, разболтались стрелки.'],['Семейные','Долго стояли, нет деталей, хочется сохранить каждую царапину.']],
  [['Қабырға сағаты','Қалып қояды, тоқтайды, соқпайды немесе уақытында соқпайды.'],['Үстел сағаты','Соғуы қырылдайды, серіппесі үзілген, тілі босап қалған.'],['Отбасылық сағат','Ұзақ тұрған, бөлшегі жоқ, әр сызатын сақтағыңыз келеді.']],
  [['Duvar saati','Geri kalıyor, duruyor, çalmıyor ya da yanlış zamanda çalıyor.'],['Masa saati','Çanı kısık, zembereği kopmuş, kolları gevşemiş.'],['Aile yadigârı','Uzun süre durmuş, parçası eksik, her çiziği korunsun istiyorsunuz.']],
  [['Wall clock','Runs slow, stops, or strikes at the wrong time.'],['Mantel clock','The chime rasps, the spring has snapped, the hands are loose.'],['Family clock','Silent for years, parts missing, and every scratch should stay.']],
  [['Devor soati','Orqada qoladi, to‘xtaydi, urmaydi yoki noto‘g‘ri vaqtda uradi.'],['Stol soati','Zangi xirillaydi, prujinasi uzilgan, millari bo‘shagan.'],['Oilaviy soat','Uzoq turgan, qismi yo‘q, har bir chizig‘ini saqlagingiz keladi.']]],
 pickIt:['Выбрать','Таңдау','Seç','Choose','Tanlash'],
 wayH:['Что будет с часами','Сағатпен не болады','Saatinize ne olacak','What happens to your clock','Soatingiz bilan nima bo‘ladi'],
 way:[
  ['Послушаем ход и покажем вам, что износилось.','Разберём, промоем детали, восстановим недостающие.','Соберём и оставим идти на стене, пока ход не станет ровным.','Отдадим вам и расскажем, как заводить.'],
  ['Жүрісін тыңдап, не тозғанын көрсетеміз.','Бөлшектеп, жуып, жетпейтінін қалпына келтіреміз.','Жинап, жүрісі біркелкі болғанша қабырғада қалдырамыз.','Сізге беріп, қалай бұрауды үйретеміз.'],
  ['Çalışmasını dinler, aşınan yeri size gösteririz.','Söker, parçaları yıkar, eksikleri yeniden yaparız.','Toplar ve düzgün çalışana kadar duvarda izleriz.','Size teslim eder, nasıl kurulacağını anlatırız.'],
  ['We listen to it and show you what has worn.','We take it apart, wash the parts and remake what is missing.','We put it together and let it run on our wall until it keeps time.','We hand it back and show you how to wind it.'],
  ['Yurishini tinglab, nima yeyilganini ko‘rsatamiz.','Ajratamiz, qismlarni yuvamiz, yo‘g‘ini tiklaymiz.','Yig‘amiz va yurishi tekis bo‘lguncha devorda kuzatamiz.','Sizga beramiz va qanday burashni aytamiz.']],
 formH:['Записать часы на осмотр','Сағатты қарауға жазу','Saatiniz için randevu','Book your clock in','Soatni ko‘rikka yozish'],
 formP:['Демонстрация: запись останется на этом экране. Не вводите настоящие данные.','Демонстрация: жазба осы экранда ғана қалады. Нақты деректерді енгізбеңіз.','Demo: randevu yalnızca bu ekranda kalır. Gerçek bilgi girmeyin.','Demo: the booking stays on this screen. Please do not enter real data.','Namoyish: yozuv faqat shu ekranda qoladi. Haqiqiy ma’lumot kiritmang.'],
 name:['Как к вам обращаться','Сізге қалай жүгінейік','Adınız','Your name','Ismingiz'],need:['Впишите имя, можно вымышленное','Есіміңізді жазыңыз, ойдан шығарсаңыз да болады','Bir ad yazın, uydurma da olabilir','Enter a name, a made-up one is fine','Ism yozing, o‘ylab topilgani ham bo‘ladi'],
 which:['Часы','Сағат','Saat','Clock','Soat'],when:['Когда удобно','Қашан ыңғайлы','Ne zaman uygun','When suits you','Qachon qulay'],
 slots:[['Утром, 10–13','Днём, 13–16','Вечером, 16–19'],['Таңертең, 10–13','Күндіз, 13–16','Кешке, 16–19'],['Sabah, 10–13','Öğlen, 13–16','Akşam, 16–19'],['Morning, 10–13','Afternoon, 13–16','Evening, 16–19'],['Ertalab, 10–13','Kunduzi, 13–16','Kechqurun, 16–19']],
 send:['Записаться','Жазылу','Randevu al','Book','Yozilish'],
 okH:['Ждём вас и ваши часы','Сізді және сағатыңызды күтеміз','Sizi ve saatinizi bekliyoruz','See you and your clock soon','Sizni va soatingizni kutamiz'],okP:['На рабочем сайте запись ушла бы мастеру. Здесь отправки нет.','Жұмыс істейтін сайтта жазба шеберге барар еді. Мұнда жіберілмейді.','Gerçek sitede randevu ustaya giderdi. Burada gönderilmez.','On a live site this would go to the clockmaker. Nothing is sent here.','Ishchi saytda yozuv ustaga borardi. Bu yerda yuborilmaydi.'],edit:['Изменить','Өзгерту','Değiştir','Edit','O‘zgartirish'],
 mapH:['Мастерская во дворе с синей дверью','Көк есікті ауладағы шеберхана','Mavi kapılı avludaki atölye','In the courtyard, behind the blue door','Ko‘k eshikli hovlidagi ustaxona'],
 addr:['Алматы, условная улица Часовая, 12','Алматы, шартты Сағат көшесі, 12','Almatı, örnek Saat Sokağı 12','Almaty, 12 Sample Clock Street','Olmaota, shartli Soat ko‘chasi, 12'],hours:['Каждый день, 10:00–19:00','Күн сайын, 10:00–19:00','Her gün, 10:00–19:00','Every day, 10:00–19:00','Har kuni, 10:00–19:00'],mapA:['Условная карта: двор между двумя улицами','Шартты карта: екі көше арасындағы аула','Örnek harita: iki sokak arasında bir avlu','Illustrative map: a courtyard between two streets','Shartli xarita: ikki ko‘cha orasidagi hovli']
};
let min=(()=>{const d=new Date();return d.getHours()*60+d.getMinutes()})(),kind=0,done=null,form={name:'',slot:0},energy=.35,wind=false,raf=0,tick=0,ang=0;
/* Свет в мастерской по времени суток: стена, яркость часов, тёплая лампа */
const DAY=[[0,[17,38,33],.5,1],[330,[22,48,46],.58,.8],[480,[62,104,92],.98,0],[780,[58,107,84],1.04,0],[1050,[54,98,74],1,.15],[1170,[38,72,58],.86,.75],[1290,[24,48,42],.64,1],[1440,[17,38,33],.5,1]];
function light(){let i=1;while(DAY[i][0]<min)i++;const[a,c,b,l]=DAY[i-1],[a2,c2,b2,l2]=DAY[i],k=(min-a)/(a2-a),m=(x,y)=>x+(y-x)*k,r=document.documentElement.style;
 r.setProperty('--wall',`rgb(${c.map((v,j)=>Math.round(m(v,c2[j]))).join()})`);r.setProperty('--lit',m(b,b2).toFixed(3));r.setProperty('--lamp',m(l,l2).toFixed(3))}
const clockText=()=>`${String(Math.floor(min/60)).padStart(2,'0')}:${String(Math.floor(min%60)).padStart(2,'0')}`;
function setTime(v,from){min=((Math.round(v)%1440)+1440)%1440;Cuckoo.hands(min);light();const on=min>=600&&min<1140,s=$('.k-time');if(s){$('output',s).innerHTML=`<b>${clockText()}</b>, ${pick(on?T.open:T.shut)}`;if(from!=='range')$('input',s).value=min;$('input',s).setAttribute('aria-valuetext',clockText())}}
/* Колёса: центры и числа зубьев те же, что в рендере, поэтому зацепление настоящее */
const G=[[0,-2.1,.25,1.72,60],[1,-.236,-.716,.78,24],[2,-.236,-.716,1.55,54],[3,1.516,-.303,.62,18],[4,1.516,-.303,1.12,30]],UW=9.474,UH=5.4;
const TAU=Math.PI*2,mesh=(a,b,ra)=>{const th=Math.atan2(b[2]-a[2],b[1]-a[1]),sa=TAU/a[4],sb=TAU/b[4],f=((th-ra)/sa)%1;return th+Math.PI-sb*(.5-f)};
const p1=mesh(G[0],G[1],0),p3=mesh(G[2],G[3],0);
function gears(){$$('.k-gear').forEach((e,i)=>{const r=[ang,p1-ang*2.5,-ang*2.5,p3+ang*7.5,ang*7.5][i];e.style.transform=`translate(-50%,-50%) rotate(${r}rad)`})}
function reserve(){const e=$('.k-res');if(!e)return;e.style.setProperty('--e',energy);$('b',e).textContent=energy>.004?`${(energy*8).toFixed(1).replace('.',Demo.lang==='en'?'.':',')} ${pick(T.days)}`:pick(T.still)}
let prev=0,step=0,seen=false;
function loop(t){raf=0;const dt=Math.min(50,t-prev);prev=t;if(!$('.k-mech'))return;
 if(wind)energy=Math.min(1,energy+dt/2600);else if(energy>0)energy=Math.max(0,energy-dt/90000);
 if(wind)ang+=dt*.0006;
 else if(energy>0){tick+=dt;if(tick>500){tick-=500;step=1}if(step>0){const d=Math.min(step,dt/110);step-=d;ang+=d*TAU/30/7.5}}
 gears();reserve();if(seen&&(wind||energy>0))run()}
const run=()=>{if(!raf&&!calm.matches){raf=requestAnimationFrame(loop)}};
const html=()=>`<header class="k-head"><a class="k-logo" href="#app-main">TIKTAQ</a><nav>${pick(T.nav).map((x,i)=>`<a href="#${['mechanism','services','contact','map'][i]}">${x}</a>`).join('')}</nav></header>
<main id="app-main" tabindex="-1"><section class="k-hero"><div class="k-copy"><h1>${pick(T.h1)}</h1><p>${pick(T.lead)}</p><div class="k-btns"><a class="k-btn" href="#contact">${pick(T.book)}</a><button type="button" class="k-btn line" data-cuckoo aria-expanded="${Cuckoo.state==='open'}">${Cuckoo.label()}</button></div>
 <div class="k-time"><output></output><label for="k-range">${pick(T.day)}</label><input id="k-range" type="range" min="0" max="1439" step="5" value="${min}"><button type="button" data-now>${pick(T.now)}</button></div></div>
 <div class="k-wall"><div class="ck-host">${Cuckoo.clock(true)}<span class="k-dial" aria-hidden="true"></span><button type="button" class="k-door" data-cuckoo aria-label="${Cuckoo.label()}"></button></div></div></section>
<section class="k-mech" id="mechanism"><div class="k-mt"><h2>${pick(T.mechH)}</h2><p>${pick(T.mechP)}</p><button type="button" class="k-key"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M20 9V22M20 9C15-1 3 1 3 8s11 8 17 1c6 7 17 6 17-1S25-1 20 9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${pick(T.key)}</button><p class="k-res"><span>${pick(T.left)}</span><b></b><i></i></p></div>
 <div class="k-plate" aria-hidden="true"><img src="${A}plate.webp" alt="" loading="lazy">${G.map(([i,x,y,h])=>`<img class="k-gear" src="${A}gear-${i}.webp" alt="" loading="lazy" style="left:${50+x/UW*100}%;top:${50+y/UH*100}%;width:${2*h/UW*100}%">`).join('')}</div></section>
<section class="k-svc" id="services"><h2>${pick(T.svcH)}</h2><div>${pick(T.svc).map(([h,p],i)=>`<label data-in><input type="radio" name="k-kind" value="${i}"${i===kind?' checked':''}><span class="k-ico">${ICON[i]}</span><b>${h}</b><span>${p}</span></label>`).join('')}</div></section>
<section class="k-way"><h2>${pick(T.wayH)}</h2><ol>${pick(T.way).map((x,i)=>`<li data-in><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><path d="M0 0V-34M0 0 ${[[24,0],[0,24],[-24,0],[0,-24]][i].join(' ')}"/></svg><p>${x}</p></li>`).join('')}</ol></section>
<section class="k-form" id="contact"><div>${done?receipt():`<h2>${pick(T.formH)}</h2><p>${pick(T.formP)}</p><form novalidate><label>${pick(T.name)}<input name="name" maxlength="60" autocomplete="off" value="${esc(form.name)}" aria-describedby="k-err"></label><p id="k-err" role="alert"></p><label>${pick(T.which)}<select name="kind">${pick(T.svc).map(([h],i)=>`<option value="${i}"${i===kind?' selected':''}>${h}</option>`).join('')}</select></label><fieldset><legend>${pick(T.when)}</legend>${pick(T.slots).map((x,i)=>`<label><input type="radio" name="slot" value="${i}"${i===form.slot?' checked':''}><span>${x}</span></label>`).join('')}</fieldset><button class="k-btn">${pick(T.send)}</button></form>`}</div></section>
<section class="k-map" id="map"><div><h2>${pick(T.mapH)}</h2><p>${pick(T.addr)}</p><p>${pick(T.hours)}</p></div>${MAP()}</section></main>`;
const ICON=['<svg viewBox="0 0 60 70"><path d="M12 44V22a18 18 0 0 1 36 0v22z"/><circle cx="30" cy="25" r="10"/><path d="M30 19v6l4 3M30 44v14"/><circle cx="30" cy="62" r="5"/></svg>','<svg viewBox="0 0 60 70"><path d="M6 60h48M10 60V48h40v12M17 48V30a13 13 0 0 1 26 0v18"/><circle cx="30" cy="32" r="8"/><path d="M30 27v5l3 2"/></svg>','<svg viewBox="0 0 60 70"><circle cx="30" cy="42" r="21"/><path d="M30 21v-6M25 15h10M30 29v13l8 5"/><circle cx="30" cy="9" r="6"/></svg>'];
const MAP=()=>`<svg class="k-svg" viewBox="0 0 700 460" role="img" aria-label="${pick(T.mapA)}"><rect width="700" height="460" class="g"/><g class="b"><path d="M20 20h190v120H20zM250 20h200v70H250zM490 20h190v150H490zM20 200h110v240H20zM170 200h90v90h-90zM170 330h200v110H170zM340 200h110v60H340zM490 230h190v210H490z"/></g><g class="r"><path d="M0 170H470M230 0V170M470 0V460M150 170V460M0 170V170M150 310H470" /></g><path class="way" d="M230 0V170H300V245"/><g transform="translate(300 245)"><circle r="26" class="pin"/><path d="M0 0V-15M0 0 9 6" class="pinh"/></g></svg>`;
const receipt=()=>`<div class="k-ok" tabindex="-1"><h2>${pick(T.okH)}</h2><dl><div><dt>${pick(T.name)}</dt><dd>${esc(done.name)}</dd></div><div><dt>${pick(T.which)}</dt><dd>${pick(T.svc)[done.kind][0]}</dd></div><div><dt>${pick(T.when)}</dt><dd>${pick(T.slots)[done.slot]}</dd></div></dl><p>${pick(T.okP)}</p><button type="button" class="k-btn" data-edit>${pick(T.edit)}</button></div>`;
let io;
function mount(root){Cuckoo.dock();const h=$('.ck-host',root);Cuckoo.attach(h);setTime(min);
 $('#k-range',root).addEventListener('input',e=>setTime(+e.target.value,'range'));
 const dial=$('.k-dial',root);let last=null;const at=e=>{const r=dial.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))};
 dial.addEventListener('pointerdown',e=>{last=at(e);dial.setPointerCapture(e.pointerId)});dial.addEventListener('pointermove',e=>{if(last===null)return;const a=at(e);let d=a-last;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;const m=d/TAU*60;if(Math.abs(m)>=1){last=a;setTime(min+m)}});for(const n of['pointerup','pointercancel'])dial.addEventListener(n,()=>last=null);
 const key=$('.k-key',root),down=()=>{wind=true;key.classList.add('on');if(calm.matches){energy=Math.min(1,energy+.2);ang+=.1;gears();reserve()}else{prev=performance.now();run()}},up=()=>{wind=false;key.classList.remove('on')};
 key.addEventListener('pointerdown',down);for(const n of['pointerup','pointerleave','pointercancel','blur'])key.addEventListener(n,up);key.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();down()}});key.addEventListener('keyup',up);key.addEventListener('contextmenu',e=>e.preventDefault());
 gears();reserve();io?.disconnect();io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){prev=performance.now();run()}});io.observe($('.k-plate',root));
 root.onclick=e=>{if(e.target.closest('[data-now]')){const d=new Date();setTime(d.getHours()*60+d.getMinutes());return}
  const c=e.target.closest('[data-cuckoo]');if(c)return Cuckoo.state==='open'?Cuckoo.close():Cuckoo.open(c);
  if(e.target.closest('[data-edit]')){done=null;redraw()}};
 root.onchange=e=>{if(e.target.name==='k-kind'){kind=+e.target.value;const s=$('[name=kind]');if(s)s.value=kind}if(e.target.name==='kind'){kind=+e.target.value;$(`[name=k-kind][value="${kind}"]`).checked=true}};
 const f=$('form',$('.k-form',root));if(f){f.addEventListener('input',()=>{const d=new FormData(f);form={name:String(d.get('name')),slot:+d.get('slot')}});f.addEventListener('submit',e=>{e.preventDefault();const n=form.name.trim();if(!n){$('#k-err').textContent=pick(T.need);const i=f.querySelector('[name=name]');i.setAttribute('aria-invalid','true');i.focus();return}done={name:n,kind,slot:form.slot};redraw()})}}
function redraw(){const y=scrollY,a=$('#app');a.innerHTML=html();mount(a);scrollTo({top:y,behavior:'instant'});const o=$('.k-ok')||$('.k-form input');o?.focus({preventScroll:true})}
light();Demo.start({title:T.title,html,mount});
})();

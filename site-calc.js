/* Калькулятор сайта. Все цены, лимиты и названия тарифов берутся из pricing-catalog.js (window.ALSAT_PRICING).
   Здесь нет ни одной своей цены: если тарифа нет или его условия не выполнены, позиция показывается «по запросу». */
window.AlsatSiteCalc=(()=>{
"use strict";
const D=window.ALSAT_PRICING;
if(!D)return null;
const PHONE='77064244277',WEB=['landing','corporate','basic','sales'],R=D.detail.rates,RATE_IDS=Object.keys(R);
/* тариф: [что уже входит (ключ specs), сколько единиц добавляет одна доплата, предел выбора] */
const UNITS={page:['pages',1,40],block:['blocks',1,30],cardBatch:['cards',100,30],manualCard:[null,1,999],form:['forms',1,10],languageSmall:['languages',1,4],languageCatalog:['languages',1,4],category:['categories',1,30],filter:['filters',1,20],calculator:['calculator',1,5],showcase:['showcase',1,5],read:['connectors',1,5],write:[null,1,5],revision:['rounds',1,10],storage20:['storage',20,10],storage50:['storage',50,10]};
const VOLUME=['page','block','cardBatch','manualCard','form'],LANGS=['languageSmall','languageCatalog'],EXTRA=['category','filter','calculator','showcase','read','write','revision','storage20','storage50'];

const UI={
ru:{button:'Рассчитать стоимость',start:'Старт',per:'мес',support:'сопровождение',opt:'по желанию',title:'Расчёт стоимости сайта',close:'Закрыть',type:'Тип сайта',volume:'Страницы и объём',langs:'Языки сайта',extras:'Дополнительно',hosting:'Домен, хостинг и сопровождение',
 incl:'Входит',add:'Доплата',less:'Меньше',more:'Больше',ask:'по запросу',infoPages:'Дополнительные страницы',content:'Подготовка текстов и фото',pay:'Онлайн-оплата и доставка',domain:'Домен',have:'Уже есть',fresh:'Нужен новый',host:'Хостинг',base:'Базовый хостинг ALSAT',own:'На своём сервере',care:'Сопровождение',hours:'плановых часов поддержки',
 hostYes:'входит в сопровождение',domainNote:'Новый домен оплачивается по счёту регистратора.',hostNote:'Базовый хостинг входит только вместе с сопровождением.',
 estimate:'Ваш расчёт',once:'Разово',month:'Регулярно',total:'Итого разово',totalM:'Итого в месяц',part:'Известная часть разово',partM:'Известная часть в месяц',open:'Не вошло, цена по запросу',std:'Стандартная цена этого тарифа',reset:'Сбросить',demo:'Открыть пример',
 wa:'Открыть черновик в WhatsApp',waNote:'Откроется WhatsApp с готовым текстом. Отправляете вы сами.',draft:'Посмотреть текст',hello:'Здравствуйте! Хочу обсудить сайт.',scope:'Состав',toEstimate:'К расчёту'},
kk:{button:'Құнын есептеу',start:'Бастапқы',per:'ай',support:'сүйемелдеу',opt:'қалауыңызша',title:'Сайт құнын есептеу',close:'Жабу',type:'Сайт түрі',volume:'Беттер мен көлем',langs:'Сайт тілдері',extras:'Қосымша',hosting:'Домен, хостинг және сүйемелдеу',
 incl:'Кіреді',add:'Қосымша ақы',less:'Азайту',more:'Көбейту',ask:'сұраныс бойынша',infoPages:'Қосымша беттер',content:'Мәтін мен фото дайындау',pay:'Онлайн төлем және жеткізу',domain:'Домен',have:'Бар',fresh:'Жаңасы керек',host:'Хостинг',base:'ALSAT базалық хостингі',own:'Өз серверімде',care:'Сүйемелдеу',hours:'жоспарлы қолдау сағаты',
 hostYes:'сүйемелдеуге кіреді',domainNote:'Жаңа домен тіркеушінің шоты бойынша төленеді.',hostNote:'Базалық хостинг тек сүйемелдеумен бірге кіреді.',
 estimate:'Сіздің есебіңіз',once:'Бір реттік',month:'Тұрақты төлемдер',total:'Бір реттік жиыны',totalM:'Айына жиыны',part:'Бір реттік белгілі бөлігі',partM:'Айлық белгілі бөлігі',open:'Кірмеген, бағасы сұраныс бойынша',std:'Осы тарифтің стандартты бағасы',reset:'Тазарту',demo:'Мысалды ашу',
 wa:'WhatsApp жобасын ашу',waNote:'WhatsApp дайын мәтінмен ашылады. Хабарламаны өзіңіз жібересіз.',draft:'Мәтінді көру',hello:'Сәлеметсіз бе! Сайт туралы сөйлескім келеді.',scope:'Құрамы',toEstimate:'Есепке өту'},
en:{button:'Calculate the price',start:'Launch',per:'month',support:'support',opt:'optional',title:'Website price calculator',close:'Close',type:'Website type',volume:'Pages and volume',langs:'Website languages',extras:'Extras',hosting:'Domain, hosting and support',
 incl:'Includes',add:'Extra charge',less:'Less',more:'More',ask:'on request',infoPages:'Extra pages',content:'Text and photo preparation',pay:'Online payment and delivery',domain:'Domain',have:'I have one',fresh:'I need a new one',host:'Hosting',base:'ALSAT base hosting',own:'On my own server',care:'Support',hours:'planned support hours',
 hostYes:'included in support',domainNote:'A new domain is billed at the registrar’s invoice.',hostNote:'Base hosting is included only together with support.',
 estimate:'Your estimate',once:'One-off',month:'Recurring',total:'One-off total',totalM:'Monthly total',part:'Known one-off part',partM:'Known monthly part',open:'Not included, price on request',std:'Standard price of this plan',reset:'Reset',demo:'Open the example',
 wa:'Open the draft in WhatsApp',waNote:'WhatsApp opens with the text ready. You send it yourself.',draft:'View the text',hello:'Hello! I would like to discuss a website.',scope:'Scope',toEstimate:'See the estimate'},
tr:{button:'Fiyatı hesapla',start:'Başlangıç',per:'ay',support:'destek',opt:'isteğe bağlı',title:'Site fiyatı hesaplama',close:'Kapat',type:'Site türü',volume:'Sayfalar ve kapsam',langs:'Site dilleri',extras:'Ek hizmetler',hosting:'Alan adı, barındırma ve destek',
 incl:'Dahil',add:'Ek ücret',less:'Azalt',more:'Artır',ask:'talep üzerine',infoPages:'Ek sayfalar',content:'Metin ve fotoğraf hazırlığı',pay:'Çevrimiçi ödeme ve teslimat',domain:'Alan adı',have:'Zaten var',fresh:'Yeni gerekiyor',host:'Barındırma',base:'ALSAT temel barındırma',own:'Kendi sunucumda',care:'Destek',hours:'planlı destek saati',
 hostYes:'desteğe dahil',domainNote:'Yeni alan adı, kayıt firmasının faturasına göre ödenir.',hostNote:'Temel barındırma yalnızca destekle birlikte dahildir.',
 estimate:'Hesabınız',once:'Tek seferlik',month:'Düzenli ödemeler',total:'Tek seferlik toplam',totalM:'Aylık toplam',part:'Bilinen tek seferlik kısım',partM:'Bilinen aylık kısım',open:'Dahil değil, fiyatı talep üzerine',std:'Bu paketin standart fiyatı',reset:'Sıfırla',demo:'Örneği aç',
 wa:'Taslağı WhatsApp’ta aç',waNote:'WhatsApp hazır metinle açılır. Mesajı siz gönderirsiniz.',draft:'Metni gör',hello:'Merhaba! Bir site hakkında görüşmek istiyorum.',scope:'Kapsam',toEstimate:'Hesaba git'},
uz:{button:'Narxni hisoblash',start:'Boshlang‘ich',per:'oy',support:'xizmat',opt:'ixtiyoriy',title:'Sayt narxini hisoblash',close:'Yopish',type:'Sayt turi',volume:'Sahifalar va hajm',langs:'Sayt tillari',extras:'Qo‘shimcha',hosting:'Domen, xosting va xizmat',
 incl:'Kiradi',add:'Qo‘shimcha to‘lov',less:'Kamaytirish',more:'Ko‘paytirish',ask:'so‘rov bo‘yicha',infoPages:'Qo‘shimcha sahifalar',content:'Matn va surat tayyorlash',pay:'Onlayn to‘lov va yetkazish',domain:'Domen',have:'Bor',fresh:'Yangisi kerak',host:'Xosting',base:'ALSAT asosiy xostingi',own:'O‘z serverimda',care:'Oylik xizmat',hours:'rejali xizmat soati',
 hostYes:'oylik xizmatga kiradi',domainNote:'Yangi domen registrator hisobi bo‘yicha to‘lanadi.',hostNote:'Asosiy xosting faqat oylik xizmat bilan birga kiradi.',
 estimate:'Sizning hisobingiz',once:'Bir martalik',month:'Doimiy to‘lovlar',total:'Bir martalik jami',totalM:'Oylik jami',part:'Bir martalik ma’lum qismi',partM:'Oylik ma’lum qismi',open:'Kirmagan, narxi so‘rov bo‘yicha',std:'Bu tarifning standart narxi',reset:'Tozalash',demo:'Misolni ochish',
 wa:'WhatsApp qoralamasini ochish',waNote:'WhatsApp tayyor matn bilan ochiladi. Xabarni o‘zingiz yuborasiz.',draft:'Matnni ko‘rish',hello:'Salom! Sayt haqida gaplashmoqchiman.',scope:'Tarkibi',toEstimate:'Hisobga o‘tish'}
};

const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₸';
const range=(a,b)=>a===b?money(a):money(a)+' – '+money(b);
const index=id=>D.plans.findIndex(p=>p.id===id),specs=id=>D.detail.specs[index(id)];
/* Предлагаем только доплаты, которые в тарифах относятся к этому продукту */
const allowed=(id,list)=>list.filter(r=>D.detail.productRateIDs[index(id)].includes(r)&&R[r]);
const fresh=id=>({n:{},content:false,pay:false,support:id!=='landing'});
const common=()=>({domain:'have',host:'alsat'});

/* Чистый расчёт. min=null означает «по запросу», included — входит без отдельной цены. */
function compute(id,state,shared){
 const plan=D.plans[index(id)],sp=specs(id),n=r=>state.n[r]||0;
 const once=[{id:'base',min:plan.start,max:plan.start}],month=[];
 const cards=(sp.cards||0)+n('cardBatch')*100+n('manualCard'),hosted=shared.host==='alsat'&&state.support;
 /* Условия из самих тарифов: язык сайта — до 10 страниц, язык каталога — до объёма карточек тарифа, хранилище — при согласованном хостинге */
 const covered={languageSmall:()=>(sp.pages||0)+n('page')<=10,languageCatalog:()=>cards<=sp.cards,storage20:()=>hosted,storage50:()=>hosted};
 for(const r of allowed(id,[...VOLUME,...LANGS,...EXTRA])){
  const qty=n(r);if(!qty)continue;const[a,b,monthly]=R[r],ok=!covered[r]||covered[r]();
  (monthly?month:once).push({id:r,qty,min:ok?a*qty:null,max:ok?(b||a)*qty:null});
 }
 if(!sp.pages&&n('infoPages'))once.push({id:'infoPages',qty:n('infoPages'),min:null});
 for(const k of['content','pay'])if(state[k]&&(k!=='pay'||id==='sales'))once.push({id:k,min:null});
 if(state.support)month.unshift({id:'support',min:plan.month,max:plan.month});
 month.push(hosted?{id:'host',included:true}:{id:'host',min:null});
 if(shared.domain==='new')month.push({id:'domain',min:null});
 const sum=list=>{const known=list.filter(x=>x.min!=null&&!x.included),open=list.filter(x=>x.min==null&&!x.included);return{known:known.length,open:open.map(x=>x.id),min:known.reduce((s,x)=>s+x.min,0),max:known.reduce((s,x)=>s+x.max,0)}};
 return{once,month,onceSum:sum(once),monthSum:sum(month)};
}

let lang='ru',id='landing',box,states={},shared=common();
const T=()=>UI[lang],L=()=>D.lang[lang],DT=()=>D.detail.lang[lang];
const rateName=r=>DT().rateNames[RATE_IDS.indexOf(r)],specName=k=>DT().labels[D.detail.labelsKeys.indexOf(k)];
const state=()=>states[id]||(states[id]=fresh(id));
const $=q=>box.querySelector(q);
const lineName=x=>{const t=T();switch(x.id){case'base':return L().names[index(id)];case'support':return t.care;case'host':return shared.host==='own'?`${t.host}: ${t.own}`:t.base;case'domain':return`${t.domain} (${t.fresh.toLocaleLowerCase(L().locale)})`;case'content':case'pay':case'infoPages':return t[x.id];}return rateName(x.id)};
const lineSum=x=>x.included?T().hostYes:x.min==null?T().ask:range(x.min,x.max);
const heading=(s,full,part)=>s.open.length?part:full;
const total=s=>s.known?range(s.min,s.max):T().ask;

function offer(plan,l){const p=D.plans[index(plan)],t=UI[l];return{start:`${t.start} ${money(p.start)}`,month:`+ ${money(p.month)}/${t.per}, ${t.support}${plan==='landing'?` ${t.opt}`:''}`,button:t.button}}

const stepper=(r,label,hint,base,unit,max)=>`<div class="c-row"><div><b id="c-l-${r}">${label}</b><small id="c-h-${r}">${hint}</small></div><div class="c-step"><button type="button" data-step="-1" aria-label="${T().less}: ${label}">−</button><input type="number" inputmode="numeric" data-rate="${r}" data-base="${base}" data-unit="${unit}" data-max="${max}" min="${base}" max="${base+unit*max}" step="${unit}" value="${base+(state().n[r]||0)*unit}" aria-labelledby="c-l-${r}" aria-describedby="c-h-${r}"><button type="button" data-step="1" aria-label="${T().more}: ${label}">+</button></div></div>`;
const rateRow=r=>{const[k,unit,max]=UNITS[r],base=k?specs(id)[k]||0:0,[a,b,m]=R[r],t=T();
 return stepper(r,k?specName(k):rateName(r),`${base?`${t.incl}: ${base}. `:''}${t.add} (+${unit}): ${range(a,b||a)}${m?'/'+t.per:''}`,base,unit,max)};
const tick=(k,label,hint,on)=>`<label class="c-row c-tick"><span><b>${label}</b><small>${hint}</small></span><input type="checkbox" data-flag="${k}"${on?' checked':''}></label>`;
const choose=(k,label,opts,note)=>`<fieldset class="c-choice"><legend>${label}</legend><div>${opts.map(([v,s])=>`<label><input type="radio" name="c-${k}" value="${v}" data-shared="${k}"${shared[k]===v?' checked':''}><span>${s}</span></label>`).join('')}</div><small>${note}</small></fieldset>`;

function fields(){
 const t=T(),i=index(id),s=state(),p=D.plans[i],sp=specs(id),sec=(h,x)=>`<section><h3>${h}</h3>${x}</section>`;
 $('.c-fields').innerHTML=`<p class="c-scope">${L().scope[i]} ${L().limits[i]} <a href="/package-demo.html?plan=${id}&lang=${lang}" target="_blank" rel="noopener">${t.demo} →</a></p>`+
 sec(t.volume,allowed(id,VOLUME).map(rateRow).join('')+(sp.pages?'':stepper('infoPages',t.infoPages,t.ask,0,1,40)))+
 sec(t.langs,allowed(id,LANGS).map(rateRow).join(''))+
 sec(t.extras,allowed(id,EXTRA).map(rateRow).join('')+tick('content',t.content,t.ask,s.content)+(id==='sales'?tick('pay',t.pay,t.ask,s.pay):''))+
 sec(t.hosting,choose('domain',t.domain,[['have',t.have],['new',t.fresh]],t.domainNote)+choose('host',t.host,[['alsat',t.base],['own',t.own]],t.hostNote)+tick('support',t.care,`${money(p.month)}/${t.per}. ${t.hours}: ${sp.hours}`,s.support));
}

function draft(c){
 const t=T(),line=x=>`• ${lineName(x)}${x.qty?` × ${x.qty}`:''}: ${lineSum(x)}`;
 const scope=[...box.querySelectorAll('input[data-rate]')].filter(e=>UNITS[e.dataset.rate]?.[0]).map(e=>`${specName(UNITS[e.dataset.rate][0])}: ${e.value}`);
 return[t.hello,'',`${t.type}: ${L().names[index(id)]}`,`${t.scope}: ${scope.join('; ')}`,'',t.once.toUpperCase(),...c.once.map(line),`${heading(c.onceSum,t.total,t.part)}: ${total(c.onceSum)}`,'',t.month.toUpperCase(),...c.month.map(line),`${heading(c.monthSum,t.totalM,t.partM)}: ${total(c.monthSum)}`,...(shared.domain==='new'?[]:['',`${t.domain}: ${t.have}`]),'',L().termLines[5]].join('\n').replace(/\u00a0/g,' ');
}

function update(){
 const t=T(),c=compute(id,state(),shared),p=D.plans[index(id)];
 const part=(title,list,s,full,partial)=>`<h3>${title}</h3><ul>${list.map(x=>`<li${x.min==null&&!x.included?' class="ask"':''}><span>${lineName(x)}${x.qty?` × ${x.qty}`:''}${x.id==='base'?`<small>${L().launch}</small>`:''}</span><b>${lineSum(x)}</b></li>`).join('')}</ul><p class="c-total"><span>${heading(s,full,partial)}</span><strong>${total(s)}</strong></p>${s.open.length?`<p class="c-open">${t.open}: ${list.filter(x=>s.open.includes(x.id)).map(lineName).join('; ')}</p>`:''}`;
 $('.c-lines').innerHTML=`<div data-part="once">${part(t.once,c.once,c.onceSum,t.total,t.part)}</div><div data-part="month">${part(t.month,c.month,c.monthSum,t.totalM,t.partM)}</div><p class="c-std">${t.std}: ${money(p.std)}</p>`;
 $('.c-bar').innerHTML=`<span><small>${heading(c.onceSum,t.total,t.part)}</small><b>${total(c.onceSum)}</b></span><span><small>${heading(c.monthSum,t.totalM,t.partM)}</small><b>${total(c.monthSum)}</b></span>`;
 $('.c-live').textContent=`${heading(c.onceSum,t.total,t.part)}: ${total(c.onceSum)}. ${heading(c.monthSum,t.totalM,t.partM)}: ${total(c.monthSum)}`;
 const text=draft(c);$('.c-draft').value=text;$('.c-wa').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
 box.querySelectorAll('.c-step').forEach(e=>{const i=e.querySelector('input');e.firstElementChild.disabled=+i.value<=+i.min;e.lastElementChild.disabled=+i.value>=+i.max});
}

/* Введённое число округляем вверх до целой доплаты и держим в пределах */
function setRate(input){const{rate,base,unit,max}=input.dataset,v=Number(input.value),q=Math.min(+max,Math.max(0,Math.ceil(((Number.isFinite(v)?v:0)-base)/unit)));state().n[rate]=q;input.value=+base+q*unit;update()}

function make(){
 box=document.createElement('dialog');box.className='site-calc';box.setAttribute('aria-labelledby','c-title');document.body.append(box);
 box.addEventListener('click',e=>{
  if(e.target===box||e.target.closest('.c-close'))return box.close();
  const s=e.target.closest('[data-step]');if(s){const i=s.parentElement.querySelector('input');i.value=+i.value+s.dataset.step*i.dataset.unit;setRate(i);if(s.disabled)i.focus();return}
  if(e.target.closest('.c-reset')){states[id]=fresh(id);shared=common();fields();update();return}
  if(e.target.closest('.c-bar'))$('.c-sheet').scrollIntoView({block:'start'});
 });
 box.addEventListener('change',e=>{const i=e.target,d=i.dataset;
  if(i.name==='c-plan'){id=i.value;fields();update()}
  else if(d.rate)setRate(i);
  else if(d.flag){state()[d.flag]=i.checked;update()}
  else if(d.shared){shared[d.shared]=i.value;update()}
 });
}

function open(plan,l){
 if(!box)make();lang=UI[l]?l:'ru';id=WEB.includes(plan)?plan:'landing';const t=T();
 box.innerHTML=`<header class="c-head"><h2 id="c-title" tabindex="-1" autofocus>${t.title}</h2><button type="button" class="c-close" aria-label="${t.close}">×</button></header>
 <div class="c-body"><div class="c-main"><fieldset class="c-types"><legend>${t.type}</legend><div>${WEB.map(p=>`<label data-p="${p}"><input type="radio" name="c-plan" value="${p}"${p===id?' checked':''}><span class="c-thumb"><img src="./assets/previews/${p}-${lang}.webp" alt=""></span><b>${L().names[index(p)].split(' · ')[1]}</b><small>${money(D.plans[index(p)].start)}</small></label>`).join('')}</div></fieldset><div class="c-fields"></div></div>
 <aside class="c-sheet" aria-label="${t.estimate}"><div class="c-paper"><div class="c-paper-head"><h2>${t.estimate}</h2><button type="button" class="c-reset">${t.reset}</button></div><div class="c-lines"></div><a class="c-wa" target="_blank" rel="noopener">${t.wa}</a><p class="c-note">${t.waNote}</p><details><summary>${t.draft}</summary><textarea class="c-draft" readonly rows="12" aria-label="${t.draft}"></textarea></details><p class="c-note">${L().termLines[5]}</p></div></aside></div>
 <button type="button" class="c-bar" aria-label="${t.toEstimate}"></button><p class="sr c-live" role="status"></p>`;
 fields();update();box.showModal();$('.c-body').scrollTop=0;
}
return{open,compute,offer,fresh,common};
})();

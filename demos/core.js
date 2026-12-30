/* Общее ядро демонстрационных сайтов: язык, плашка «демо», блок тарифа, калькулятор, штатный консультант.
   Цены и границы пакета берутся только из pricing-catalog.js. Ничего не отправляется и не оплачивается. */
window.Demo=(()=>{
'use strict';
const langs=['ru','kk','tr','en','uz'],names=['Русский','Қазақша','Türkçe','English','O‘zbekcha'],locales=['ru-KZ','kk-KZ','tr-TR','en-GB','uz-UZ'];
const q=new URLSearchParams(location.search),mode=DemoShell.mode,S=window.DemoStrings;
let lang=langs.includes(q.get('lang'))?q.get('lang'):'ru',app=null;
const n=()=>langs.indexOf(lang),pick=v=>Array.isArray(v)?v[n()]:v,s=k=>pick(S[k]);
const $=(x,e=document)=>e.querySelector(x),$$=(x,e=document)=>[...e.querySelectorAll(x)];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const money=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₸';
const num=x=>new Intl.NumberFormat(locales[n()]).format(x);
const norm=x=>String(x).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘'ʻʼ`]/g,'').toLocaleLowerCase(locales[n()]);
const P=window.ALSAT_PRICING,i=P?.plans?.findIndex(p=>p.id===mode)??-1,plan=P?.plans?.[i];
const withLang=path=>{const u=new URL(path,location.origin);u.searchParams.set('lang',lang);return u.pathname+u.search+u.hash};
const UI={
 demo:['Демо-сайт условной компании','Шартты компанияның демо-сайты','Kurgusal şirketin demo sitesi','Demo site of a fictional company','Shartli kompaniyaning demo-sayti'],
 about:['О пакете','Пакет туралы','Paket hakkında','About the plan','Paket haqida'],
 want:['Такой сайт для вашего бизнеса','Сіздің бизнесіңізге осындай сайт','İşletmeniz için böyle bir site','A website like this for your business','Biznesingiz uchun shunday sayt'],
 calc:['Рассчитать стоимость','Құнын есептеу','Fiyatı hesapla','Calculate the price','Narxni hisoblash'],
 ask:['Вопросы о пакете и условиях','Пакет пен шарттар туралы сұрақтар','Paket ve koşullar hakkında sorular','Questions about the plan and terms','Paket va shartlar haqida savollar'],
 close:['Закрыть','Жабу','Kapat','Close','Yopish'],skip:['К содержанию','Мазмұнға өту','İçeriğe geç','Skip to content','Mazmunga o‘tish']
};
const ribbon=()=>`<a class="d-skip" href="#app-main">${pick(UI.skip)}</a><div class="d-ribbon" role="region" aria-label="${pick(UI.demo)}"><a class="d-logo" href="${withLang('/')}">ALSAT DIGITAL</a><span class="d-mark"><b>${pick(UI.demo)}</b></span><a class="d-about" href="#alsat">${pick(UI.about)}${plan?`<span>, ${money(plan.start)}</span>`:''}</a><select class="d-lang" id="lang-select" aria-label="${s('language')}">${langs.map((l,k)=>`<option value="${l}"${l===lang?' selected':''}>${names[k]}</option>`).join('')}</select></div>`;
function alsat(){
 const l=P?.lang?.[lang];if(!plan||!l)return`<section class="d-alsat" id="alsat"><p>${s('priceUnavailable')}</p></section>`;
 const name=l.names[i],std=`${l.standard}: ${money(plan.std)}`,start=`${l.launch}: ${money(plan.start)}`,month=`${l.monthly}: ${money(plan.month)}${mode==='landing'?l.optional:''}`;
 const wa='https://wa.me/77064244277?text='+encodeURIComponent(s('greeting').replace('{name}',name).replace('{standard}',std+'.').replace('{start}',start+'.').replace('{monthly}',month+'.'));
 return`<section class="d-alsat" id="alsat" aria-labelledby="d-want"><div class="d-in"><div class="d-lead"><p class="d-plan" id="plan-name">${name}</p><h2 id="d-want">${pick(UI.want)}</h2><p id="plan-scope">${l.scope[i]} ${l.limits[i]}</p><p class="d-small" id="demo-scope-note">${s('scopeNote')}</p><div class="d-btns"><button type="button" class="d-calc">${pick(UI.calc)}</button><a id="whatsapp" href="${wa}" target="_blank" rel="noopener noreferrer">${s('whatsapp')}</a></div></div>
 <dl class="d-price" id="plan-price"><div><dt>${l.launch}</dt><dd>${money(plan.start)}</dd></div><div><dt>${l.standard}</dt><dd>${money(plan.std)}</dd></div><div><dt>${l.monthly}${mode==='landing'?l.optional:''}</dt><dd>${money(plan.month)}</dd></div></dl>
 <div class="d-voice" data-alsat-voice="main"></div>
 <p class="d-notice">${s('notice')}</p><nav class="d-foot" aria-label="ALSAT DIGITAL"><span>ALSAT DIGITAL, ${s('country')}</span><a href="${withLang('/')}">${s('compare')}</a><a href="${withLang('/')}">${s('pricing')}</a><a href="${withLang('/solutions.html')}">${s('overview')}</a></nav></div></section>`;
}
function draw(){
 const y=scrollY,old=$('.d-voice');
 document.documentElement.lang=lang;document.title=`${pick(app.title)} — ${pick(UI.demo)}`;
 let root=$('#demo-root');if(!root){root=document.createElement('div');root.id='demo-root';document.body.prepend(root)}
 app.leave?.();
 root.innerHTML=ribbon()+`<div id="app">${app.html()}</div>`+alsat();
 if(old)$('.d-voice').replaceWith(old); // консультант сам переключает язык, его состояние не теряем
 app.mount($('#app'));reveal();
 scrollTo({top:y,behavior:'instant'});
}
let io;function reveal(){io?.disconnect();if(calm.matches||!('IntersectionObserver'in window))return;io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('[data-in]').forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight)e.classList.add('in');else e.classList.add('wait');io.observe(e)})}
document.addEventListener('change',e=>{if(e.target.id!=='lang-select')return;lang=e.target.value;const u=new URL(location.href);u.searchParams.set('lang',lang);u.searchParams.set('plan',mode);history.replaceState(history.state,'',u);draw();$('#lang-select').focus()});
document.addEventListener('click',e=>{if(e.target.closest('.d-calc'))window.AlsatSiteCalc?.open(mode,lang)});
/* Скачивание таблицы: файл создаётся в браузере */
function csv(rows,name){const cell=v=>'"'+String(v).replace(/"/g,'""')+'"',a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),250)}
const store={get(k,d){try{return JSON.parse(localStorage.getItem('alsat-demo-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('alsat-demo-'+k,JSON.stringify(v))}catch{}}};
return{get lang(){return lang},get n(){return n()},mode,pick,s,$,$$,esc,money,num,norm,calm,csv,store,reveal,redraw:draw,
 start(a){app=a;draw();if(location.hash&&!app.route){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));t?.scrollIntoView()}DemoShell.voice()}};
})();
/* Подсказка об ошибке исчезает, как только поле начали заполнять */
document.addEventListener('input',e=>{const f=e.target;if(!f.matches?.('[aria-invalid]')||!f.value.trim())return;f.removeAttribute('aria-invalid');const m=document.getElementById(f.getAttribute('aria-describedby'));if(m)m.textContent=''});

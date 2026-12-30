/* Консультант в виде настенных часов с кукушкой.
   Ответы и подбор вопроса — штатный консультант ALSAT (window.AlsatFAQ из taskbook/voice.js, база /api/alsat-faq). Новых API нет. */
window.Cuckoo=(()=>{
'use strict';
const A='/assets/demos/landing/',{$,$$,pick,esc,calm}=Demo;
const T={
 call:['Спросить кукушку','Көкектен сұрау','Guguk kuşuna sor','Ask the cuckoo','Kakkudan so‘rash'],
 hi:['Ку-ку! Спросите о сайтах ALSAT: цены, состав, сопровождение.','Көк-көк! ALSAT сайттары туралы сұраңыз: баға, құрамы, сүйемелдеу.','Guguk! ALSAT sitelerini sorun: fiyat, kapsam, destek.','Cuckoo! Ask me about ALSAT websites: prices, scope, support.','Ku-ku! ALSAT saytlari haqida so‘rang: narx, tarkib, xizmat.'],
 base:['Отвечаю из готовой базы, без передачи данных','Дайын базадан жауап беремін, деректер жіберілмейді','Hazır bilgi tabanından yanıtlarım, veri gönderilmez','I answer from a prepared base, no data is sent','Tayyor bazadan javob beraman, ma’lumot yuborilmaydi'],
 voice:['Читать вслух','Дауыстап оқу','Sesli oku','Read aloud','Ovoz chiqarib o‘qish'],
 close:['Закрыть дверцы','Есікшені жабу','Kapakları kapat','Close the doors','Eshikchani yopish']};
const POP=['pricing','landing','corporate','support','hosting','contact'];
/* геометрия рендера: проём дверец в процентах кадра 900×1520 */
const arch=side=>{const L=39.2,R=60.8,cx=50,top=12.0,bot=25.7,sp=18.45,pts=[],a=(R-L)/2;
 const at=t=>[cx+a*Math.cos(t),sp-(sp-top)*Math.sin(t)];
 if(side<0){pts.push([cx,bot],[L,bot]);for(let i=0;i<=8;i++)pts.push(at(Math.PI-i*Math.PI/16))}else{pts.push([cx,bot],[R,bot]);for(let i=0;i<=8;i++)pts.push(at(i*Math.PI/16))}
 return`polygon(${pts.map(p=>p.map(v=>v.toFixed(2)+'%').join(' ')).join(',')})`};
const clock=(big)=>`<span class="ck${big?' ck-big':''}" aria-hidden="true"><img class="ck-pend" src="${A}pendulum.webp" alt=""><img class="ck-body" src="${A}clock-open.webp" alt=""><span class="ck-bird"><img src="${A}bird-0.webp" alt=""><img src="${A}bird-1.webp" alt=""><img src="${A}bird-2.webp" alt=""></span><span class="ck-doors"><img src="${A}clock-closed.webp" alt="" style="clip-path:${arch(-1)}"><img src="${A}clock-closed.webp" alt="" style="clip-path:${arch(1)}"></span><svg class="ck-hands" viewBox="-100 -100 200 200"><g class="h"><path d="M-3.4 12 -2-40a7 7 0 1 1 4 0L3.4 12z"/><path d="M-1.500-52 0-64 1.500-52z"/></g><g class="m"><path d="M-2.800 16-1.300-88 0-92 1.300-88 2.800 16z"/></g><circle r="6.500"/></svg></span>`;
let state='closed',host=null,rows=null,rowsLang='',log=[],opener=null,voice=false,timers=[],hero=null;
const later=(f,ms)=>timers.push(setTimeout(f,calm.matches?0:ms));
const wrap=()=>$('.cw'),box=()=>$('.cd');
function dock(){let w=wrap();if(!w){w=document.createElement('div');w.className='cw';document.body.append(w);
  w.addEventListener('click',onClick);w.addEventListener('submit',onSubmit);w.addEventListener('change',e=>{if(e.target.matches('[data-voice]')){voice=e.target.checked;if(!voice)AlsatFAQ.stop()}});
  w.addEventListener('input',e=>{if(e.target.matches('.cd input[type=text]'))pose(e.target.value?2:0)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state==='open')close()});
  document.addEventListener('pointerdown',e=>{if(state==='open'&&!e.target.closest('.cw,.ck-host,.d-ribbon'))close(false)})}
 const was=state;w.innerHTML=`<button type="button" class="cw-call" aria-expanded="${was==='open'}">${clock()}<span class="cw-label">${pick(T.call)}</span></button><section class="cd" role="dialog" aria-label="${AlsatFAQ_labels()[0]}" ${was==='open'?'':'hidden'}></section>`;
 if(was==='open'){panel();load()}
 hands(minutes)}
const AlsatFAQ_labels=()=>window.AlsatFAQ?.labels[Demo.lang]||['ALSAT','','','','','','','','','','','','','','','','','','…',''];
function panel(){const l=AlsatFAQ_labels();
 box().innerHTML=`<header><div><h2 tabindex="-1">${l[0]}</h2><p>${pick(T.base)}</p></div><button type="button" class="cd-x" aria-label="${pick(T.close)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></button></header>
 <div class="cd-log" role="log" aria-live="polite" tabindex="0" aria-label="${l[17]}"><p class="cd-a">${pick(T.hi)}</p></div><div class="cd-quick"></div>
 <form><label class="sr" for="cd-q">${l[17]}</label><input type="text" id="cd-q" maxlength="300" autocomplete="off" placeholder="${l[1]}"><button>${l[2]}</button></form><label class="cd-voice" hidden><input type="checkbox" data-voice${voice?' checked':''}>${pick(T.voice)}</label>`;
 for(const m of log)bubble(m,true)}
function bubble(m,quiet){const g=$('.cd-log'),q=document.createElement('p'),a=document.createElement('p');q.className='cd-u';a.className='cd-a';
 const r=rows?.find(x=>x.id===m.id)||m;q.textContent=m.asked&&rowsLang===m.lang?m.asked:r.question;a.textContent=r.answer;
 if(r.link){const k=document.createElement('a');k.href=r.link;k.target='_blank';k.rel='noopener noreferrer';k.textContent=AlsatFAQ_labels()[20];a.append(document.createElement('br'),k)}
 g.append(q,a);if(!quiet)g.scrollTo({top:q.offsetTop-8,behavior:calm.matches?'auto':'smooth'})}
async function load(){const lang=Demo.lang;try{await DemoShell.voice();const d=await AlsatFAQ.get(lang);if(lang!==Demo.lang||!box())return;rows=d.items;rowsLang=lang;const had=box().contains(document.activeElement);panel();if(had)$('h2',box()).focus({preventScroll:true});const v=$('.cd-voice');if(v)v.hidden=!d.voice;
  $('.cd-quick').innerHTML=POP.map(id=>rows.find(r=>r.id===id)).filter(Boolean).map(r=>`<button type="button" data-q="${r.id}">${esc(r.question)}</button>`).join('')}
 catch{const q=$('.cd-quick');if(q)q.innerHTML=`<p>${AlsatFAQ_labels()[19]}</p>`}}
function answer(row,asked){if(!row)return;const m={...row,asked,lang:Demo.lang};log.push(m);bubble(m);speakBeak();if(voice)AlsatFAQ.speak(Demo.lang,row.id,()=>{})}
function pose(n){const b=host&&$('.ck-bird',host);if(b)b.dataset.p=n}
function speakBeak(){if(calm.matches){pose(1);later(()=>pose(0),0);return}for(let i=0;i<6;i++)later(()=>pose(i%2?0:1),i*150)}
function onSubmit(e){e.preventDefault();const i=$('#cd-q'),t=i.value.trim();if(!t||!rows)return;AlsatFAQ.unlock();i.value='';answer(AlsatFAQ.match(rows,t),t)}
function onClick(e){if(e.target.closest('.cd-x'))return close();const q=e.target.closest('[data-q]');if(q){AlsatFAQ.unlock();return answer(rows.find(r=>r.id===q.dataset.q))}
 const c=e.target.closest('.cw-call');if(c)state==='open'?close():open(c)}
/* Дверцы → птица → реплика. Большие часы на первом экране открываются сами, если рядом хватает места */
function open(from){if(state!=='closed')return;state='open';opener=from;timers.forEach(clearTimeout);timers=[];
 const big=hero&&matchMedia('(min-width:1080px)').matches&&heroSeen;host=big?hero:$('.cw-call');wrap().classList.toggle('at-hero',!!big);wrap().classList.add('open');document.body.classList.add('ck-open');
 host.classList.add('doors');later(()=>host.classList.add('out'),380);
 later(()=>{const d=box();panel();d.hidden=false;d.style.cssText='';if(big)place();load();$('h2',d).focus({preventScroll:true});speakBeak()},980);
 $$('[aria-expanded].cw-call,[data-cuckoo]').forEach(b=>b.setAttribute('aria-expanded','true'))}
function close(back=true){if(state!=='open')return;state='closing';window.AlsatFAQ?.stop();timers.forEach(clearTimeout);timers=[];box().hidden=true;pose(0);const h=host;h.classList.remove('out');
 later(()=>h.classList.remove('doors'),560);later(()=>{state='closed';wrap().classList.remove('open','at-hero');document.body.classList.remove('ck-open')},980);
 $$('[aria-expanded].cw-call,[data-cuckoo]').forEach(b=>b.setAttribute('aria-expanded','false'));if(back)opener?.isConnected&&opener.focus({preventScroll:true})}
function place(){const h=hero.getBoundingClientRect(),d=box(),x=h.left+h.width*.2,w=Math.min(420,x-32),y=h.top+h.height*.19;d.style.cssText=`--w:${w}px;left:${Math.max(16,x-w)}px;top:${Math.max(16,Math.min(innerHeight-576,y-100))}px`;d.style.setProperty('--tail',`${y-parseFloat(d.style.top)-13}px`)}
let heroSeen=false,io,minutes=0;
function hands(min){minutes=min;$$('.ck-hands').forEach(s=>{$('.h',s).style.transform=`rotate(${min/2}deg)`;$('.m',s).style.transform=`rotate(${min*6}deg)`})}
function attach(el){hero=el;io?.disconnect();io=new IntersectionObserver(([e])=>{heroSeen=e.intersectionRatio>.35;document.body.classList.toggle('ck-hero',heroSeen);if(!heroSeen&&state==='open'&&host===hero)close(false)},{threshold:[0,.35,.7]});io.observe(el);
 if(state==='open'&&host&&!host.isConnected){host=wrap().classList.contains('at-hero')?hero:$('.cw-call');host.classList.add('doors','out');if(host===hero)requestAnimationFrame(place)}}
addEventListener('resize',()=>{if(state==='open'&&host===hero){if(innerWidth<1080)close(false);else place()}});
return{clock,dock,attach,open,close,hands,get state(){return state},label:()=>pick(T.call)};
})();

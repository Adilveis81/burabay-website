(()=>{
"use strict";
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
 board:[B,win(30,26,260,190)+[0,1,2].map(i=>r(44+80*i,50,72,150,'#eef0f4',6)+r(52+80*i,58,36,6,G,3)).join('')+r(50,72,60,30,W,4)+r(50,108,60,30,W,4)+r(50,144,60,30,W,4)+r(130,72,60,30,W,4)+r(130,108,60,30,W,4)+r(210,72,60,30,Y,4)+[80,116,152].map(y=>r(56,y,32,5,M,2)).join('')+r(136,80,32,5,M,2)+r(136,116,32,5,M,2)+r(216,80,40,5,G,2)],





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
 ${EXAMPLES.map(([key,path,title,desc],i)=>`<article id="${i===1?'sites':key}" class="demo-card" data-k="${key}"><a class="demo-card-link" href="${url(path)}">${art(i?key:'board')}<div><h3>${title[idx]}</h3><p>${desc[idx]}</p><span class="open-link">${t.open} →</span></div></a></article>`).join('')}</div></section>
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
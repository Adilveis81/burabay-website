(() => {
'use strict';
const E=id=>document.getElementById(id);
const rooms={
 safety:{name:'Безопасность труда',kind:'Учебный класс',mark:'01',cab:'Журнал допуска',photo:'room-safety.webp',color:'#3e6052'},
 flow:{name:'Задачи и процессы',kind:'Операционный кабинет',mark:'02',cab:'Журнал поручений',photo:'room-flow.webp',color:'#345766'},
 budget:{name:'Экономика',kind:'Кабинет экономики',mark:'03',cab:'Журнал план-факт',photo:'room-budget.webp',color:'#745534'},
 inspect:{name:'Контроль и приёмка',kind:'Кабинет приёмки',mark:'04',cab:'Журнал приёмки',photo:'room-inspect.webp',color:'#664939'}
};
const key='alsat-kontur-visit-v1';
let records={};
try{const t=JSON.parse(localStorage.getItem(key)||'{}');if(t&&typeof t==='object'&&!Array.isArray(t))records=t}catch{}
function roomState(id){if(!records[id]||!Array.isArray(records[id].notes))records[id]={open:false,notes:[]};return records[id]}
function save(){try{localStorage.setItem(key,JSON.stringify(records))}catch{}}
let active=false, location='hall', direction=0,pitch=0, drag=null, shot=null, rev=0, raf=0;
const span=2.96, vertical=1.66, scene=window.CabinetScene;
let shotKey='', motion=null, openness=0, camera=null, optedAtCabinet=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas=E('panorama'), out=canvas.getContext('2d',{alpha:false});
const cache=new Map();

const floor=(v,l,h)=>Math.min(h,Math.max(l,v));
const lockLog=(s)=>{E('tourStatus').textContent=s||''};
function size(){
 const rect=canvas.getBoundingClientRect();
 if(rect.width<1||rect.height<1)return;
 const k=Math.min(window.devicePixelRatio||1,1.75,1600/rect.width,1150/rect.height,Math.sqrt(1400000/(rect.width*rect.height)));
 const w=Math.max(2,Math.round(rect.width*k)),h=Math.max(2,Math.round(rect.height*k));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;shot=null}
}
function format(){
 if(location==='hall')return;
 const r=rooms[location], st=roomState(location);
 E('openCab').textContent=optedAtCabinet?(st.open?'Закрыть шкаф':'Открыть шкаф'):(st.open?'К открытому шкафу':'Открыть шкаф');
 E('openCab').setAttribute('aria-expanded',String(!!st.open));
 E('cabinetPin').setAttribute('aria-label',st.open?'Закрыть дверцы шкафа':'Открыть дверцы шкафа');
 E('tourRoomName').textContent=r.name;E('tourKicker').textContent=r.mark+' / '+r.kind;E('tour').dataset.room=location;
}
function load(im){
 if(cache.has(im))return cache.get(im);
 const p=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>{
   try{
    const work=document.createElement('canvas');
    work.width=img.naturalWidth;work.height=img.naturalHeight;
    const ctx=work.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(img,0,0);
    resolve({w:work.width,h:work.height,img,p:ctx.getImageData(0,0,work.width,work.height).data});
   }catch(e){reject(e)}
  };
  img.onerror=reject;img.src='panos/'+im;
 });
 cache.set(im,p);
 p.catch(()=>cache.delete(im));
 return p;
}
let source;
function redraw(){
 cancelAnimationFrame(raf);
 raf=requestAnimationFrame(()=>{
  if(!out||!active||location==='hall'||!source)return;
  size();
  const W=canvas.width,H=canvas.height, w=source.w,h=source.h, src=source.p;
  const f=Math.max(W*.51,H*.68);
  const halfV=Math.atan(H*.5/f);
  pitch=floor(pitch,-vertical*.5+halfV+.006,vertical*.5-halfV-.006);
  const cp=Math.cos(pitch),sp=Math.sin(pitch);
  const halfU=Math.atan2(W*.5/f,cp-H*.5/f*Math.abs(sp));
  direction=floor(direction,-span*.5+halfU+.004,span*.5-halfU-.004);
  if(!shot||shot.width!==W||shot.height!==H){shot=out.createImageData(W,H);shotKey=''}
  const key=location+'|'+direction+'|'+pitch;
  if(shotKey!==key){
   const dp=shot.data, dxs=new Float64Array(W);
   for(let i=0;i<W;i++)dxs[i]=(i-W*.5)/f;
   let idx=0;
   for(let j=0;j<H;j++){
    const v=(H*.5-j)/f,dy=sp+v*cp,dz=cp-v*sp;
    for(let i=0;i<W;i++){
     const dx=dxs[i];
     const lon=direction+Math.atan2(dx,dz);
     const lat=Math.atan2(dy,Math.sqrt(dx*dx+dz*dz));
     const xx=floor((.5+lon/span)*w-.5,0,w-1.0001),yy=floor((.5-lat/vertical)*h-.5,0,h-1.0001);
     const xi=xx|0,yi=yy|0,u=xx-xi,v=yy-yi,k=(yi*w+xi)*4,jj=k+w*4;
     const a=(1-u)*(1-v),b=u*(1-v),c=(1-u)*v,d=u*v;
     for(let channel=0;channel<3;channel++)dp[idx++]=a*src[k+channel]+b*src[k+4+channel]+c*src[jj+channel]+d*src[jj+4+channel];
     dp[idx++]=255;
    }
   }
   shotKey=key;
  }
  out.putImageData(shot,0,0);
  const ray=(x,y)=>{
   const theta=(x/1774-.5)*span-direction,lat=(.5-y/887)*vertical;
   return [Math.cos(lat)*Math.sin(theta),Math.sin(lat),Math.cos(lat)*Math.cos(theta)];
  };
  const project=(x,y,z)=>{
   const q=z*cp+y*sp;if(q<.06)return [NaN,NaN];
   return [W*.5+f*x/q,H*.5-f*(y*cp-z*sp)/q];
  };
  camera={ray,project,point:(x,y)=>project(...ray(x,y)),f,W,H,cp,sp};
  if(motion){
   const t=floor((performance.now()-motion.start)/620,0,1);
   openness=motion.from+(motion.to-motion.from)*(t*t*(3-2*t));
   if(t===1)motion=null;
  }
  scene.draw(out,location,source.img,camera,openness);
  if(motion)redraw();
  const position=(el,p,canShow=true)=>{
   const [x,y]=camera.point(...p),sx=x/W,sy=y/H;
   el.hidden=!canShow||!Number.isFinite(sx)||sx<.075||sx>.925||sy<.17||sy>.78;
   if(!el.hidden){el.style.left=sx*100+'%';el.style.top=sy*100+'%'}
  };
  const open=roomState(location).open;
  position(E('cabinetPin'),scene.point(location,.5,.53),!open&&!motion);
  E('cabinetShelfMarkers').hidden=!open||!!motion;
  const shelfItems=[...E('cabinetShelfMarkers').querySelectorAll('button')];
  if(open&&!motion)shelfItems.forEach((el,i)=>position(el,scene.point(location,.49,.22+i*.31)));
  E('cabinetTray').hidden=!open||!E('deskActions').hidden||(!motion&&shelfItems.every(el=>!el.hidden));
  E('roomObjectMarkers').hidden=false;
  for(const el of E('roomObjectMarkers').querySelectorAll('[data-object]')){
   const [u,n]=objPoints[location][el.dataset.object];
   const th=(u-.5)*span-direction,la=(.5-n)*vertical;
   const vy=Math.sin(la),vz=Math.cos(la)*Math.cos(th),vx=Math.cos(la)*Math.sin(th),zd=vz*cp+vy*sp,yd=vy*cp-vz*sp;
   const x=.5+f*vx/Math.max(.001,zd)/W,y=.5-f*yd/Math.max(.001,zd)/H;
   el.hidden=zd<.12||x<.11||x>.9||y<.17||y>.76;
   if(!el.hidden){el.style.left=(x*100)+'%';el.style.top=(y*100)+'%'}
  }
 });
}
const objPoints={
 safety:{book:[.395,.665],journal:[.46,.666],screen:[.516,.59]},
 flow:{book:[.45,.60],journal:[.554,.606],screen:[.621,.536]},
 budget:{book:[.397,.60],journal:[.529,.612],screen:[.563,.53]},
 inspect:{book:[.407,.647],journal:[.581,.647],screen:[.628,.565]}
};
let journalOrigin='cab';
function clearDesk(){E('deskActions').hidden=true;E('deskButton').setAttribute('aria-expanded','false');E('roomObjectMarkers').hidden=true;E('cabinetShelfMarkers').hidden=true;E('cabinetTray').hidden=true}
function move(h,v){
 if(location==='hall'||!active)return;
 optedAtCabinet=false;direction=floor(direction+h,-.80,1.22);pitch=floor(pitch+v,-.42,.42);format();
 redraw();
}
function show(){active=true;E('tour').hidden=false;document.body.classList.add('on-tour')}
function hall(){
 clearDesk();E('walkSafety').hidden=true;show();rev++;location='hall';source=null;
 E('tour').dataset.room='hall';E('tourRoomName').textContent='Общая галерея';E('tourKicker').textContent='ЭТАЖ 01 / ЧЕТЫРЕ КАБИНЕТА';
 E('tourRoomControls').hidden=true;E('tourChoices').hidden=false;canvas.hidden=true;E('cabinetPin').hidden=true;E('panoFallback').hidden=true;
 lockLog('');
}
function enter(id){
 clearDesk();const r=rooms[id];if(!r){hall();return}
 show();location=id;source=null;motion=null;optedAtCabinet=false;camera=null;openness=roomState(id).open?1:0;shotKey='';format();let token=++rev;direction=0;pitch=0;
 E('walkSafety').hidden=!(id==='safety'&&window.DemoWork.canEnterSafety()||id==='flow'&&window.DemoWork.canEnterFlow()||id==='budget'&&window.DemoWork.canEnterBudget()||id==='inspect'&&window.DemoWork.canEnterInspect());
 E('tourChoices').hidden=true;E('tourRoomControls').hidden=false;
 canvas.hidden=true;E('cabinetPin').hidden=true;let fb=E('panoFallback');fb.hidden=false;fb.src='panos/'+r.photo;fb.alt='Панорама кабинета «'+r.name+'»';
 lockLog('Загружаю обзор кабинета…');
 load(r.photo).then(data=>{
  if(token!==rev||!active||location!==id)return;
  source=data;canvas.hidden=false;fb.hidden=true;redraw();lockLog('');if(roomState(id).open&&!scene.ready())scene.whenReady(redraw);
 }).catch(()=>{
  if(token===rev)lockLog('Панораму не удалось загрузить. Предметы на столе доступны через меню.');
 });
}
function hide(){
 clearDesk();active=false;rev++;source=null;
 E('tour').hidden=true;
 document.body.classList.remove('on-tour');
 cancelAnimationFrame(raf);
}
function frameCabinet(){
 const [x,y]=scene.point(location,.51,.47);
 direction=(x/1774-.5)*span;pitch=(.5-y/887)*vertical;
 optedAtCabinet=true;redraw();
}
function showCabinetDocuments(){
 E('deskActions').hidden=true;E('deskButton').setAttribute('aria-expanded','false');
 E('cabinetTray').hidden=!roomState(location).open;
 format();
}
function swingCabinet(pin=false){
 if(!rooms[location]||!source)return;
 if(!scene.ready()){lockLog('Полки ещё загружаются. Попробуйте снова.');return}
 const st=roomState(location);
 if(st.open&&!optedAtCabinet&&!pin){frameCabinet();showCabinetDocuments();return}
 frameCabinet();st.open=!st.open;save();showCabinetDocuments();lockLog('');
 if(reduced.matches){openness=st.open?1:0;motion=null}
 else motion={from:openness,to:st.open?1:0,start:performance.now()};
 redraw();
}
function returnToCabinet(){if(!active||!rooms[location])return;frameCabinet();showCabinetDocuments()}
function close(id){if(E(id).open)E(id).close()}
function openJournal(origin='cab'){
 journalOrigin=origin;
 const r=rooms[location];if(!r)return;
 E('journalName').textContent=r.cab;E('journalClose').textContent=journalOrigin==='desk'?'На стол':'К шкафу';
 E('noteText').value='';
 drawNotes();
 E('journalDialog').showModal();
}
function drawNotes(){
 const st=roomState(location),p=E('noteList');
 p.replaceChildren();
 if(!st.notes.length){
  let li=document.createElement('li');li.className='no-notes';li.textContent='Пока нет записей.';p.append(li);return
 }
 st.notes.slice().reverse().forEach(row=>{
  const li=document.createElement('li'),time=document.createElement('time'),t=document.createElement('p');
  time.dateTime=row.at;time.textContent=new Date(row.at).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  t.textContent=row.text;li.append(time,t);p.append(li);
 });
}
E('noteForm').addEventListener('submit',ev=>{
 ev.preventDefault();
 const text=E('noteText').value.trim();if(!text||!rooms[location])return;
 const st=roomState(location);
 st.notes.push({at:new Date().toISOString(),text:text.slice(0,600)});
 save();E('noteText').value='';drawNotes();E('noteSaved').textContent='Запись сохранена в этом браузере.';
});
E('openCab').onclick=()=>swingCabinet();E('cabinetPin').onclick=()=>swingCabinet(true);
E('bookJournal').onclick=()=>openJournal('cab');
E('bookCase').onclick=()=>window.DemoWork.open(location);
E('journalClose').onclick=()=>{close('journalDialog');E('noteSaved').textContent='';if(journalOrigin==='cab')returnToCabinet()};
E('cabinetShelfMarkers').querySelectorAll('button').forEach(el=>el.onclick=()=>{
 if(el.dataset.shelf==='journal')E('bookJournal').click();
 if(el.dataset.shelf==='case')E('bookCase').click();
 if(el.dataset.shelf==='registry')E('bookRegistry').click();
});
E('tourBack').onclick=hall;
E('tourExit').onclick=hide;
E('tourDraft').onclick=()=>{hide();window.DemoWork.walk()};
E('walkSafety').onclick=()=>{const work=window.DemoWork;if(location==='flow'&&work.canEnterFlow()){hide();work.enterFlow()}else if(location==='budget'&&work.canEnterBudget()){hide();work.enterBudget()}else if(location==='inspect'&&work.canEnterInspect()){hide();work.enterInspect()}else if(location==='safety'&&work.canEnterSafety()){hide();work.enterSafety()}};
E('lookLeft').onclick=()=>move(-.55,0);
E('lookRight').onclick=()=>move(.55,0);
window.addEventListener('resize',redraw);
canvas.addEventListener('pointerdown',ev=>{
 if(location==='hall')return;drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,moved:false};
 canvas.setPointerCapture(ev.pointerId);canvas.focus();
});
canvas.addEventListener('pointermove',ev=>{
 if(!drag||drag.id!==ev.pointerId)return;
 const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
 if(!drag.moved&&Math.hypot(ev.clientX-drag.x0,ev.clientY-drag.y0)<6)return;
 drag.moved=true;drag.x=ev.clientX;drag.y=ev.clientY;
 move(-dx*.0058,dy*.0042);
});
canvas.addEventListener('pointerup',ev=>{
 if(!drag||drag.moved||!camera||!rooms[location]||motion)return;
 const rect=canvas.getBoundingClientRect(),{W,H,cp,sp,f}=camera;
 const dx=((ev.clientX-rect.left)*W/rect.width-W*.5)/f;
 const v=(H*.5-(ev.clientY-rect.top)*H/rect.height)/f,dy=sp+v*cp,dz=cp-v*sp;
 const x=(.5+(direction+Math.atan2(dx,dz))/span)*1774,y=(.5-Math.atan2(dy,Math.hypot(dx,dz))/vertical)*887;
 if(scene.hit(location,x,y))swingCabinet(true);
});
canvas.addEventListener('lostpointercapture',()=>{drag=null});
canvas.addEventListener('keydown',ev=>{
 if(ev.key==='ArrowLeft'){ev.preventDefault();move(-.18,0)}
 if(ev.key==='ArrowRight'){ev.preventDefault();move(.18,0)}
 if(ev.key==='ArrowUp'){ev.preventDefault();move(0,.14)}
 if(ev.key==='ArrowDown'){ev.preventDefault();move(0,-.14)}
});
E('tourChoices').querySelectorAll('[data-pano]').forEach(b=>b.onclick=()=>enter(b.dataset.pano));
E('enter').addEventListener('click',ev=>{ev.stopImmediatePropagation();hall()},true);
document.querySelectorAll('#nav [data-room]').forEach(b=>b.addEventListener('click',ev=>{
 if(window.DemoWork.isWalking())return;
 ev.stopImmediatePropagation();
 enter(b.dataset.room);
},true));

const guide={
 safety:['Книга мер безопасности','Что проверять перед началом работ','Для учебного дела фиксируются риски, необходимые меры и ответственный до начала работ.','Что проверять при изменениях','Если условия изменились, исполнитель фиксирует замечание, а ответственный повторно сверяет меры.'],
 flow:['Книга рабочих процедур','От постановки к исполнению','У дела есть цель, владелец, этапы и критерии результата. Статусы меняются отдельно от документов.','Как завершить дело','Закройте исполнение и передайте результат на независимую проверку. Если пришло замечание, верните дело на доработку.'],
 budget:['Книга план-факт','Как читать показатели','План показывает согласованный бюджет. Факт показывает уже отражённые затраты. Отклонение само по себе не подтверждает результат.','Что проверять отдельно','Сопоставьте данные с подтверждающими документами и статусом приёмки. Учебная отметка не является платежом.'],
 inspect:['Книга правил приёмки','Как сверять результат','Проверьте соответствие требованиям, количество и комплект документов. Итог должен иметь основание.','Что делать при отклонении','Зафиксируйте замечание, верните исполнителю и проверьте повторно. Принятие не означает оплату.']
};
const registers={
 safety:[['БТ-01','Риски и меры','Учебный список рисков и согласованных мер до работ.'],['БТ-02','Условия допуска','Дело № 001 и контроль допуска.'],['БТ-03','Замечания','Проверки и открытия на доработку.']],
 flow:[['ПР-01','Поручения','Учебное дело № 001 «Замена насоса».'],['ПР-02','Этапы работы','Исполнение, завершение и доработка.'],['ПР-03','История','Зафиксированные действия по делу.']],
 budget:[['ЭК-01','План расходов','Учебный бюджет: 1 250 000 ₸.'],['ЭК-02','Фактические расходы','Учебный факт: 1 100 000 ₸; отклонение: 150 000 ₸ ниже плана.'],['ЭК-03','Отметки оплаты','Состояние учебной оплаты смотрите в карточке дела.']],
 inspect:[['КП-01','Требования','Модель, количество, комплектность и обязательные документы.'],['КП-02','Замечания','Отклонения и сведения об их устранении.'],['КП-03','Приёмка','Учебное решение о соответствии и история действий.']]
};
let bookPage=0;
function route(which){
 if(!rooms[location])return;
 if(which==='book'){bookPage=0;drawBook();E('deskBook').showModal()}
 if(which==='journal')openJournal('desk');
 if(which==='screen')window.DemoWork.open(location);
}
function drawBook(){
 const b=guide[location],i=1+bookPage*2;
 E('deskBookName').textContent=b[0];E('deskBookChapter').textContent=b[i];E('deskBookCopy').textContent=b[i+1];
 E('deskBookCount').textContent=(bookPage+1)+' / 2';
 E('deskPrev').disabled=bookPage===0;E('deskNext').disabled=bookPage===1;
}
E('deskPrev').onclick=()=>{bookPage=0;drawBook()};
E('deskNext').onclick=()=>{bookPage=1;drawBook()};
E('deskBookClose').onclick=()=>close('deskBook');
function drawRegistry(){
 const rows=registers[location]??[],needle=E('filterRegistry').value.trim().toLowerCase(),list=E('registryRows');
 list.replaceChildren();
 let kept=0;
 for(const row of rows){
  if(needle&&!row.join(' ').toLowerCase().includes(needle))continue;
  kept++;
  const det=document.createElement('details'),sum=document.createElement('summary'),title=document.createElement('strong'),p=document.createElement('p');
  title.textContent=row[0]+' · '+row[1];p.textContent=row[2];sum.append(title);det.append(sum,p);
  if(row===rows[rows.length-1]){
   const l=document.createElement('ul'),hist=window.DemoWork.history();
   for(const action of hist){const e=document.createElement('li');e.textContent=action;l.append(e)}
   if(hist.length)det.append(l);
  }
  list.append(det);
 }
 E('registryCount').textContent='Записей: '+kept;
}
function openRegistry(code){
 E('registryTitle').textContent='Регистры · '+rooms[location].name;
 E('filterRegistry').value=typeof code==='string'?code:'';drawRegistry();
 if(typeof code==='string')E('registryRows').querySelector('details')?.setAttribute('open','');
 E('registryDialog').showModal();
 window.dispatchEvent(new CustomEvent('kontur:registry',{detail:{room:location,code}}));
}
E('filterRegistry').oninput=drawRegistry;
E('registryBack').onclick=()=>{close('registryDialog');returnToCabinet()};
E('bookRegistry').onclick=openRegistry;
E('deskButton').onclick=()=>{
 const on=E('deskActions').hidden;E('deskActions').hidden=!on;E('cabinetTray').hidden=on||!roomState(location).open;
 E('deskButton').setAttribute('aria-expanded',String(on));
};
E('deskActions').querySelectorAll('[data-object]').forEach(b=>b.onclick=()=>route(b.dataset.object));
E('roomObjectMarkers').querySelectorAll('[data-object]').forEach(b=>b.onclick=()=>route(b.dataset.object));


window.KonturTour={isActive:()=>active,enter,hall,hide,useObject:(id,kind,code)=>{
 if(!rooms[id])return;
 location=id;
 if(kind==='shelfJournal')openJournal('cab');
 else if(kind==='shelfRegistry')openRegistry(code);
 else if(kind==='shelfCase')window.DemoWork.open(id);
 else route(kind);
}};
const viewParams=new URLSearchParams(window.location.search);
if(viewParams.get('view')==='inspect3d'){
 const work=window.DemoWork;
 if(viewParams.get('detail')==='sample'&&work.showInspect())return;
 if(!work.enterInspect())enter('inspect');
 if(viewParams.get('detail')==='sample'||viewParams.get('detail')==='case')work.open('inspect',viewParams.get('detail')==='sample'?'docs':'summary');
}
if(viewParams.get('view')==='budget3d'){
 if(!window.DemoWork.enterBudget())enter('budget');
 if(viewParams.get('detail')==='case'||viewParams.get('detail')==='payment')window.DemoWork.open('budget',viewParams.get('detail')==='payment'?'payment':'summary');
}
if(viewParams.get('view')==='flow3d'){
 if(!window.DemoWork.enterFlow())enter('flow');
 if(viewParams.get('detail')==='case')window.DemoWork.open('flow');
}
if(viewParams.get('view')==='safety3d'){
 if(viewParams.get('detail')==='desk'&&window.DemoWork.showDesk())return;
 if(viewParams.get('detail')==='cabinet'&&window.DemoWork.showCabinet())return;
 if(!window.DemoWork.enterSafety())enter('safety');
}
})();

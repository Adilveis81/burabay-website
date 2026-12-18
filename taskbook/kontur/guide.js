(()=>{
 "use strict";
 const get=id=>document.getElementById(id);
 const panel=get('buyerGuide'),next=get('guideNext'),work=window.DemoWork,tour=window.KonturTour;
 const tabs=get('guideRooms'),sessionKey='alsat-kontur-buyer-route-1';
 const stages=['Охрана труда','Задачи','Приёмка','Экономика'];
 const capitalize=id=>id[0].toUpperCase()+id.slice(1);
 let step=0,nearCabinet=false,nearDesk=false,previousFocus=null;
 function focus(){next.focus({preventScroll:true})}
 function query(active){
  const url=new URL(location.href);
  if(active)url.searchParams.set('guide','1');else url.searchParams.delete('guide');
  history.replaceState(history.state,'',url.pathname+url.search+url.hash);
 }
 function remember(value){try{if(value)sessionStorage.setItem(sessionKey,'1');else sessionStorage.removeItem(sessionKey)}catch{}}
 function remembered(){try{return sessionStorage.getItem(sessionKey)==='1'}catch{return false}}
 function removeNote(){document.querySelectorAll('.guide-in-document').forEach(e=>e.remove())}
 function openRoom(id){
  if(tour.isActive())tour.hide();
  if(!work['enter'+capitalize(id)]())tour.enter(id);
 }
 function modal(id,view){work.open(id,view)}
 function paint(title,copy,action,text){
  const s=work.caseProgress(),active=step<=3?1:step-2;
  const done=[s.safety==='approved',s.process==='done',s.accept==='accepted',s.pay==='paid'];
  tabs.replaceChildren(...stages.map((label,i)=>{
   const li=document.createElement('li');li.textContent=label;
   if(active===i+1)li.setAttribute('aria-current','step');
   if(done[i])li.classList.add('guide-done');
   return li;
  }));
  get('guideProgress').textContent=step===7?'МАРШРУТ ЗАВЕРШЁН':'ДЕЛО № 001 · ЭТАП '+active+' ИЗ 4';
  get('guideTitle').textContent=title;get('guideCopy').textContent=copy;
  next.textContent=text;next.onclick=action;get('guideCatalog').hidden=step!==7;
 }
 function close(){
  step=0;panel.hidden=true;removeNote();query(false);remember(false);
  if(previousFocus instanceof HTMLElement&&previousFocus!==document.body&&!previousFocus.closest('.hidden,[hidden]')){
   previousFocus.focus({preventScroll:true});
  }else if(document.body.dataset.engine==='webgl')get('world').focus({preventScroll:true});
 }
 function start(resume=false){
  if(step)return;
  previousFocus=document.activeElement;panel.hidden=false;query(true);
  nearCabinet=false;nearDesk=false;step=1;
  if(resume){
   const s=work.caseProgress();
   if(s.pay==='paid')return move(7);
   if(s.accept==='accepted')return move(6,'budget');
   if(s.process==='done')return move(5,'inspect');
   if(s.safety==='approved')return move(4,'flow');
   return move(2,'safety');
  }
  render();focus();
 }
 function move(n,room){
  for(const id of ['panel','registryDialog'])if(get(id).open)get(id).close();
  removeNote();step=n;remember(true);
  if(room)openRoom(room);
  if(n===3)nearDesk=work.canEnterSafety()?work.showDesk():true;
  render();focus();
 }
 function render(){
  const s=work.caseProgress();
  if(step===1)paint('Четыре кабинета, одно дело','Подтвердите допуск, назначьте и выполните работу, проверьте результат и сверьте расходы. Все данные и действия учебные.',()=>move(2,'safety'),'Начать в охране труда');
  if(step===2)paint('Найдите условия допуска',nearCabinet||!work.canEnterSafety()?'Откройте папку «БТ‑02» на полке. Можно нажать на папку или на кнопку ниже.':'Подойдите к шкафу и найдите папку «БТ‑02». Кнопка покажет нужную полку.',()=>{
   if(work.closeTarget()==='cabinet'||nearCabinet||!work.canEnterSafety())tour.useObject('safety','shelfRegistry','БТ-02');
   else{nearCabinet=work.showCabinet();render();focus()}
  },nearCabinet||!work.canEnterSafety()?'Открыть БТ‑02':'Подойти к шкафу');
  if(step===3)paint('Подтвердите учебный допуск','На мониторе открывается дело «Работы по заявке». Допуск из этого кабинета появится в остальных.',()=>{
   if(!nearDesk&&work.canEnterSafety()){nearDesk=work.showDesk();render();focus();return}
   tour.useObject('safety','screen');
  },nearDesk||!work.canEnterSafety()?'Открыть дело на мониторе':'Подойти к столу');
  if(step===4)paint(s.process==='rework'?'Устраните замечание':'Проведите задачу до результата',
   s.process==='rework'?'Откройте замечание, исправьте комплект и передайте его повторно.':'Назначьте исполнителя и срок, начните работу и передайте учебные документы на приёмку.',()=>modal('flow'),'Открыть задачу');
  if(step===5)paint('Проверьте результат','Откройте акт и паспорт. Если пакет неполный, верните его на доработку. Если полный, отметьте три проверки и примите результат.',()=>modal('inspect'),'Открыть приёмку');
  if(step===6)paint('Сверьте план и факт','Посмотрите расходы и остаток бюджета. После приёмки можно внести учебную отметку оплаты. Деньги не переводятся.',()=>modal('budget'),'Открыть сводку расходов');
  if(step===7)paint('Дело № 001 прошло весь маршрут','Допуск, исполнение, приёмка и учебная отметка оплаты записаны в одной истории. Можно вернуться к прогулке по кабинетам.',close,'Продолжить прогулку');
 }
 function note(dialog,copy,label,action){
  removeNote();
  const wrap=document.createElement('div');wrap.className='guide-in-document';
  const title=document.createElement('p');title.textContent=copy;wrap.append(title);
  let button;
  if(action){button=document.createElement('button');button.type='button';button.textContent=label;button.onclick=action;wrap.append(button)}
  (dialog.id==='panel'?dialog.querySelector('#panelInside'):dialog).append(wrap);
  button?.focus();
 }
 window.addEventListener('kontur:registry',event=>{
  if(step!==2||event.detail?.room!=='safety')return;
  const d=get('registryDialog');
  if(event.detail.code==='БТ-02')note(d,'Регистр БТ‑02 найден. Теперь откройте дело на рабочем столе.','К рабочему столу',()=>move(3));
  else note(d,'Для маршрута нужен регистр «БТ‑02 · Условия допуска».','Открыть БТ‑02',()=>{
   d.close();tour.useObject('safety','shelfRegistry','БТ-02');
  });
 });
 window.addEventListener('kontur:case',event=>{
  if(!step)return;
  const s=event.detail,d=get('panel');render();
  if(step===3&&s.room==='safety'){
   if(s.safety==='approved')note(d,'Допуск отмечен. Та же заявка ждёт вас в соседнем кабинете.','В кабинет задач',()=>move(4,'flow'));
   else note(d,'Подтвердите учебный допуск. Это не разрешение на реальные работы.');
  }
  if(step===4&&s.room==='flow'){
   if(s.process==='done')note(d,'Документы переданы по этому же делу. Проверьте их в кабинете приёмки.','В кабинет приёмки',()=>move(5,'inspect'));
   else if(s.process==='rework')note(d,'Исправьте пакет по замечанию и передайте на повторную приёмку.');
   else if(s.process==='started')note(d,'Передайте акт и паспорт. Чтобы увидеть возврат, оставьте только акт.');
   else note(d,s.assigned?'Назначение сохранено. Теперь начните работу.':'Выберите исполнителя и сохраните назначение.');
  }
  if(step===5&&s.room==='inspect'){
   if(s.accept==='accepted')note(d,'Результат принят. Откройте расходы по этому делу.','В кабинет экономики',()=>move(6,'budget'));
   else if(s.accept==='rejected')note(d,'Замечание осталось в истории. Вернитесь в кабинет задач и устраните его.','На доработку',()=>move(4,'flow'));
   else note(d,'Проверьте документы и заполните три пункта проверки. Неполный пакет верните на доработку.');
  }
  if(step===6&&s.room==='budget'){
   if(s.pay==='paid')note(d,'Учебная отметка сохранена в истории. Фактической оплаты не было.','Завершить маршрут',()=>move(7));
   else note(d,'Сверьте план и факт, затем нажмите «Отметить учебную оплату».');
  }
 });
 for(const id of ['panel','registryDialog'])get(id).addEventListener('close',()=>{
  if(!get(id).open){
   get(id).querySelector('.guide-in-document')?.remove();
   if(step&&!get('panel').open&&!get('registryDialog').open)focus();
  }
 });
 window.addEventListener('kontur:reset',()=>{if(step){nearCabinet=false;nearDesk=false;move(2,'safety')}});
 get('guideQuit').onclick=close;
 get('guideStart').onclick=()=>start();
 if(new URLSearchParams(location.search).get('guide')==='1')start(remembered());
})();

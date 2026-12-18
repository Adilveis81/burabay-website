(()=>{
 "use strict";
 const get=id=>document.getElementById(id);
 const panel=get('buyerGuide'), next=get('guideNext');
 const desk=window.DemoWork, tour=window.KonturTour;
 const params=new URLSearchParams(location.search);
 let step=0, nearCabinet=false, nearDesk=false, previousFocus=null;
 function withinGuide(el){return el?.closest('#buyerGuide')===panel}
 function removeNote(){document.querySelectorAll('.guide-in-document').forEach(e=>e.remove())}
 function paint(title,copy,action,text){
  get('guideProgress').textContent=step===4?'МАРШРУТ ЗАВЕРШЁН':'МАРШРУТ ПОКУПАТЕЛЯ · '+step+' / 3';
  get('guideTitle').textContent=title;get('guideCopy').textContent=copy;
  next.textContent=text;next.onclick=action;
  get('guideCatalog').hidden=step!==4;
  get('guideFlow').hidden=step!==4;
 }
 function start(){
  if(step)return;
  previousFocus=document.activeElement;
  step=1;nearCabinet=false;nearDesk=false;
  panel.hidden=false;
  render();
  next.focus({preventScroll:true});
 }
 function close(){
  step=0;panel.hidden=true;removeNote();
  if(params.has('guide')){
   params.delete('guide');const query=params.toString();
   history.replaceState(history.state,'',location.pathname+(query?'?'+query:'')+location.hash);
  }
  if(previousFocus instanceof HTMLElement&&previousFocus!==document.body&&!previousFocus.closest('.hidden,[hidden]')){
   previousFocus.focus({preventScroll:true});
  }else if(document.body.dataset.engine==='webgl')get('world').focus({preventScroll:true});
 }
 function goDesk(){
  get('registryDialog').close();
  removeNote();
  step=3;
  if(desk.canEnterSafety())nearDesk=desk.showDesk();
  else nearDesk=true;
  render();
  next.focus({preventScroll:true});
 }
 function render(){
  if(step===1){
   paint('Войдите в кабинет охраны труда','Вы пройдёте путь от рабочего регистра до отметки допуска. Все данные учебные.',()=>{
    step=2;if(tour.isActive())tour.hide();
    if(!desk.enterSafety())tour.enter('safety');
    render();next.focus({preventScroll:true});
   },'Войти в кабинет');
  }else if(step===2){
   paint('Найдите условия допуска',nearCabinet?'Откройте папку «БТ‑02» на полке. Можно нажать на саму папку или на кнопку ниже.':'Подойдите к шкафу и найдите папку «БТ‑02». Кнопка покажет нужную полку.',()=>{
    if(desk.closeTarget()==='cabinet'||nearCabinet||!desk.canEnterSafety()){
     tour.useObject('safety','shelfRegistry','БТ-02');
    }else{
     nearCabinet=desk.showCabinet();render();next.focus({preventScroll:true});
    }
   },nearCabinet||!desk.canEnterSafety()?'Открыть БТ‑02':'Подойти к шкафу');
  }else if(step===3){
   paint('Проверьте допуск по делу № 001','На мониторе открывается «Работы по заявке». Посмотрите статус и подтвердите учебный допуск, если он ещё не отмечен.',()=>{
    if(!nearDesk&&desk.canEnterSafety()){nearDesk=desk.showDesk();render();next.focus({preventScroll:true});return}
    tour.useObject('safety','screen');
   },nearDesk||!desk.canEnterSafety()?'Открыть дело на мониторе':'Подойти к столу');
  }else{
   paint('Учебный допуск подтверждён','Условия проверены, отметка видна в истории дела № 001. Это демонстрация, а не разрешение на реальные работы.',close,'Продолжить прогулку');
  }
 }
 function note(dialog,eyebrow,label,action){
  removeNote();
  const wrap=document.createElement('div');wrap.className='guide-in-document';
  const title=document.createElement('p');title.textContent=eyebrow;wrap.append(title);
  if(action){
   const button=document.createElement('button');button.type='button';button.textContent=label;button.onclick=action;wrap.append(button);
  }
  (dialog.id==='panel'?dialog.querySelector('#panelInside'):dialog).append(wrap);
 }
 window.addEventListener('kontur:registry',event=>{
  if(step!==2||event.detail?.room!=='safety')return;
  const d=get('registryDialog');
  if(event.detail.code==='БТ-02'){
   note(d,'Шаг 2 из 3. Условия допуска к учебной работе найдены.','К рабочему столу',goDesk);
  }else{
   note(d,'В этом маршруте нужен регистр «БТ‑02 · Условия допуска».','Открыть БТ‑02',()=>{
    d.close();tour.useObject('safety','shelfRegistry','БТ-02');
   });
  }
 });
 window.addEventListener('kontur:case',event=>{
  if(step!==3||event.detail?.room!=='safety')return;
  const d=get('panel');
  if(event.detail.safety!=='approved'){
   note(d,'Шаг 3 из 3. Нажмите «Подтвердить учебный допуск», чтобы оставить отметку в истории дела.');
   return;
  }
  note(d,'Допуск отмечен в истории дела. Реальные работы не разрешены.','Завершить маршрут',()=>{
   d.close();removeNote();step=4;render();next.focus({preventScroll:true});
  });
  d.querySelector('.guide-in-document button')?.focus({preventScroll:true});
 });
 for(const x of ['panel','registryDialog'])get(x).addEventListener('close',()=>{
  // Reopening the same dialog in its click handler must not remove its new guide note.
  if(!get(x).open){
   get(x).querySelector('.guide-in-document')?.remove();
   if(step&&panel.isConnected&&!withinGuide(document.activeElement))next.focus({preventScroll:true});
  }
 });
 get('guideQuit').onclick=close;
 get('guideStart').onclick=start;
 if(params.get('guide')==='1')start();
})();

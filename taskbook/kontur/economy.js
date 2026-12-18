(function(root,factory){
 const state=factory();
 if(typeof module==='object'&&module.exports)module.exports=state;
 else root.KonturEconomy=state;
})(globalThis,()=>{
 "use strict";
 const ledger=Object.freeze([
  Object.freeze({id:'eq',title:'Оборудование',detail:'По учебной заявке',plan:850000,actual:770000}),
  Object.freeze({id:'work',title:'Работы',detail:'Монтаж и проверка',plan:250000,actual:230000}),
  Object.freeze({id:'sup',title:'Материалы',detail:'Комплект и расходники',plan:150000,actual:100000})
 ]);
 const sums=rows=>rows.reduce((a,b)=>({plan:a.plan+b.plan,actual:a.actual+b.actual}),{plan:0,actual:0});
 function report(filter='all'){
  const rows=filter==='all'?ledger:ledger.filter(r=>r.id===filter);
  const out=sums(rows), variance=out.plan-out.actual;
  return {...out,variance,used:out.plan?out.actual/out.plan*100:0,rows};
 }
 const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(n)+' ₸';
 const percent=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:1}).format(n)+'%';
 function payStatus(state){
  if(state.pay==='paid')return {short:'Учебная отметка есть',text:'Учебная отметка записана в историю.',kind:'done'};
  if(state.accept==='accepted')return {short:'Доступна отметка',text:'Результат принят. Можно отдельно отметить учебную оплату.',kind:'ready'};
  if(state.accept==='rejected')return {short:'Возврат на доработку',text:'Результат возвращён. Отметка оплаты недоступна до повторной приёмки.',kind:'blocked'};
  return {short:'Ожидает приёмки',text:'Отметка оплаты недоступна, пока результат не принят.',kind:'blocked'};
 }
 const el=(tag,txt,cls)=>{const x=document.createElement(tag);if(txt!==undefined&&txt!==null)x.textContent=txt;if(cls)x.className=cls;return x};
 const option=(id,title)=>{const x=el('option',title);x.value=id;return x};
 const add=(parent,...nodes)=>{parent.append(...nodes);return parent};
 function card(title,value,context){return add(el('article',null,'econ-card'),el('small',title),el('strong',value),el('span',context))}
 function drawTable(root,out){
  const table=el('table',null,'econ-table'), thead=el('thead'),tr=el('tr');
  for(const name of ['Статья','План','Факт','Остаток']){const h=el('th',name);h.scope='col';tr.append(h)}
  table.append(add(thead,tr));
  const tbody=el('tbody');
  for(const row of out.rows){
   const h=el('th');h.scope='row';h.append(el('strong',row.title),el('small',row.detail));
   tbody.append(add(el('tr'),h,el('td',money(row.plan)),el('td',money(row.actual)),el('td',money(row.plan-row.actual))));
  }
  const h=el('th','Итого');h.scope='row';
  table.append(tbody,add(el('tfoot'),add(el('tr'),h,el('td',money(out.plan)),el('td',money(out.actual)),el('td',money(out.variance)))));
  root.replaceChildren(table);
 }
 function render(body,state,perform,currentView='summary'){
  const status=payStatus(state);
  const section=el('section',null,'econ-app');
  section.append(el('p','Учебная сводка по расходам • Дело № 001','econ-label'));
  const ks=el('div',null,'econ-kpis'),table=el('div',null,'econ-table-container');
  const intro=el('div',null,'econ-intro');
  const title=el('h3','План и факт расходов');
  const label=el('label','Статья расходов','econ-filter');
  const pick=el('select');pick.id='econFilter';pick.append(option('all','Все статьи'),...ledger.map(x=>option(x.id,x.title)));label.append(pick);
  intro.append(title,label);
  const bar=el('meter');bar.min=0;bar.max=100;bar.setAttribute('aria-label','Доля использованного бюджета');
  const progressLabel=el('strong'),progress=add(el('div',null,'econ-progress'),progressLabel,bar);
  const finance=el('div',null,'econ-payment');finance.dataset.status=status.kind;finance.id='econPayment';
  const pay=el('button',state.pay==='paid'?'Учебная оплата уже отмечена':'Отметить учебную оплату','econ-action');
  pay.type='button';pay.dataset.action='pay';pay.disabled=!globalThis.Cases.can(state,'pay');
  pay.onclick=()=>perform('pay');
  finance.append(el('p','Приёмка и отметка оплаты','econ-label'),el('h3',status.short),el('p',status.text),pay,el('small','Деньги не переводятся. Отметка действует только в этом демо.'));
  const noted=state.history.findLast?.(x=>x.action==='pay')??[...state.history].reverse().find(x=>x.action==='pay');
  if(noted&&Number.isFinite(Date.parse(noted.at))){
    const t=el('time','Записано: '+new Intl.DateTimeFormat('ru',{dateStyle:'short',timeStyle:'short'}).format(new Date(noted.at)));
    t.dateTime=noted.at;finance.append(t);
  }
  function refresh(){
   const v=report(pick.value);
   ks.replaceChildren(card('Бюджет',money(v.plan),'Утверждённый учебный план'),card('Фактические расходы',money(v.actual),'Не означает, что деньги перечислены'),card('Остаток бюджета',money(v.variance),percent(v.used)+' бюджета израсходовано'));
   bar.value=v.used;progressLabel.textContent='Исполнение бюджета: '+percent(v.used);
   drawTable(table,v);
  }
  pick.onchange=refresh;refresh();
  section.append(intro,ks,progress,table,el('p','Доход по этому делу не предусмотрен. Остаток бюджета сам по себе не означает экономию или прибыль.','econ-note'),finance);
  body.append(section);
  if(currentView==='payment')requestAnimationFrame(()=>finance.scrollIntoView({block:'nearest'}));
 }
 return {ledger,report,money,percent,payStatus,render};
});

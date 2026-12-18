(()=>{
 "use strict";
 const C=window.Cases;
 const ce=(tag,txt,cl)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cl)n.className=cl;return n};
 const btn=(text,fn,cl)=>{const b=ce('button',text,cl);b.type='button';b.onclick=fn;return b};
 const option=(value,label)=>{const o=ce('option',label);o.value=value;return o};
 const section=(title)=>{const n=ce('section',null,'flow-form');n.append(ce('h3',title));return n};
 function field(name,input){const l=ce('label',null,'flow-field');l.append(ce('span',name),input);return l}
 function check(name,selected,enabled=true){const x=ce('input');x.type='checkbox';x.checked=selected;x.disabled=!enabled;const l=ce('label',null,'flow-check');l.append(x,ce('span',name));return [l,x]}
 function fixedCard(title,text){const n=ce('div',null,'flow-chip');n.append(ce('span',title),ce('strong',text));return n}
 function dueDefault(){const d=new Date();d.setDate(d.getDate()+3);return d.getFullYear()+'-'+[d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')}
 function actualButton(text,key,value,s,perform){
  const b=btn(text,()=>perform(key,value()),'flow-primary');b.dataset.action=key;
  const update=()=>{b.disabled=!C.can(s,key,value())};update();
  return [b,update];
 }
 function evidence(body,s,perform){
  const mayResend=s.process==='rework', action=mayResend?'rework':'finish';
  const f=section(mayResend?'Пакет после доработки':'Передача результата');
  f.append(ce('p',mayResend?'Добавьте недостающий документ и отправьте результат повторно.':'Выберите учебные документы. Можно показать возврат, отправив акт без паспорта.','flow-help'));
  const initial=s.evidence??['act'];
  const inputs=Object.entries(C.docLabels).map(([k,v])=>[k,...check(v,initial.includes(k))]);
  const correction=mayResend&&s.returned&&s.returned.code!=='passport'?check('Уточнение по замечанию внесено',false):null;
  const value=()=>({evidence:inputs.filter(x=>x[2].checked).map(x=>x[0]),corrected:!!correction?.[1].checked});
  const [button,update]=actualButton(mayResend?'Повторно передать на приёмку':'Передать на приёмку',action,value,s,perform);
  for(const [,l,x] of inputs){f.append(l);x.onchange=update}
  if(correction){f.append(correction[0]);correction[1].onchange=update}
  f.append(button);body.append(f);
 }
 function assignment(body,s,perform){
  const permit=s.safety==='approved';
  if(s.process!=='todo')return;
  const f=section('Назначение');
  const owner=ce('select');owner.id='flowOwner';owner.append(option('','Выберите исполнителя'));
  C.assignees.forEach(o=>owner.append(option(o,o)));owner.value=s.assignment?.owner??'';
  const due=ce('input');due.id='flowDue';due.type='date';due.value=s.assignment?.due??dueDefault();
  const row=ce('div',null,'flow-fields');row.append(field('Ответственный',owner),field('Срок исполнения',due));f.append(row);
  const value=()=>({owner:owner.value,due:due.value});
  const [save,update]=actualButton(s.assignment?'Сохранить назначение':'Назначить задачу','assign',value,s,perform);
  owner.onchange=due.onchange=update;
  f.append(save);
  if(s.assignment){
   const [b]=actualButton('Начать работу','start',()=>({}),s,perform);
   const dirty=()=>{update();b.disabled=!permit||owner.value!==s.assignment.owner||due.value!==s.assignment.due};
   owner.onchange=due.onchange=dirty;f.append(b);
  }
  if(!permit)f.append(ce('p','Начать работу можно после подтверждения допуска в кабинете охраны труда.','flow-help'));
  body.append(f);
 }
 function evidenceSummary(body,s,force=false){
  const e=s.evidence;
  if(!Array.isArray(e)&&!force)return;
  const group=section('Переданные документы');group.id='inspectEvidence';
  if(!Array.isArray(e)){group.append(ce('p','В деле пока нет переданных документов. Решение о приёмке откроется после передачи результата.','flow-help'));body.append(group);return;}
  const list=ce('ul',null,'flow-evidence');
  for(const [id,label] of Object.entries(C.docLabels)){
   const li=ce('li',null,e.includes(id)?'present':'missing');
   const present=e.includes(id);
   li.append(ce('span',label),ce('strong',present?'Приложен':'Не приложен'));list.append(li);
   if(present){
    const detail=ce('details',null,'flow-document');
    detail.append(ce('summary','Посмотреть: '+label),ce('p',id==='act'
     ?'Учебный акт № 001‑А. Работы по заявке выполнены. Результат передан службе контроля вместе с комплектом документов.'
     :'Учебный паспорт № 001‑П. Условное изделие соответствует заявке № 001. Приведён только пример документа, не паспорт реального изделия.'));
    group.append(detail);
   }
  }
  group.prepend(list);body.append(group);
 }
 function inspect(body,s,perform){
  if(s.accept==='accepted'){body.append(ce('p','Результат принят. Учебная отметка оплаты ведётся отдельно.','callout'));return}
  if(s.accept==='rejected'){body.append(ce('p','Результат возвращён. Повторная проверка откроется после доработки.','callout warning'));return}
  if(s.process!=='done'){body.append(ce('p','Ожидается результат из кабинета задач.','callout'));return}
  const form=section('Проверка результата');
  form.append(ce('p','Сверьте исполнение с учебной заявкой, проверьте комплектность и наличие акта и паспорта.','flow-help'));
  const rows=[['spec','Соответствует спецификации',true],['quantity','Комплектность подтверждена',true],['docs','Паспорт и акт проверены',C.hasPassport(s)]]
   .map(([k,v,enabled])=>[k,...check(v,false,enabled)]);
  const value=()=>({checks:rows.filter(x=>x[2].checked).map(x=>x[0])});
  const [accept,refresh]=actualButton('Принять результат','accept',value,s,perform);
  for(const [,label,x] of rows){form.append(label);x.onchange=refresh}
  if(!C.hasPassport(s))form.append(ce('p','Паспорт не приложен. Принять такой пакет нельзя.','flow-help'));
  const reason=ce('select');reason.id='flowReturnReason';
  for(const [k,v] of Object.entries(C.reasons)){if(k==='passport'&&Array.isArray(s.evidence)&&C.hasPassport(s))continue;reason.append(option(k,v))}
  if(!C.hasPassport(s))reason.value='passport';
  const [sendBack,refreshReturn]=actualButton('Вернуть с замечанием','reject',()=>({reason:reason.value}),s,perform);
  sendBack.classList.add('flow-secondary');reason.onchange=refreshReturn;
  form.append(accept,field('Причина возврата',reason),sendBack);body.append(form);
 }
 function render(body,room,s,perform,view='summary'){
  const a=s.assignment,chips=ce('div',null,'flow-chips');
  chips.append(fixedCard('Ответственный',a?.owner??'Не назначен'),fixedCard('Срок',a?C.dateLabel(a.due):'Не задан'),fixedCard('Принимает','Учебная служба контроля'));
  body.append(chips);
  if(s.returned)body.append(ce('p','Последнее замечание: '+s.returned.reason,'callout warning'));
  if(room==='flow'){
   assignment(body,s,perform);
   if(s.process==='started'||s.process==='rework')evidence(body,s,perform);
   if(s.process==='done')body.append(ce('p',s.accept==='accepted'?'Результат принят службой контроля.':'Результат передан. До приёмки выполнение не считается принятым.','callout'));
   if(s.process==='done')evidenceSummary(body,s);
  }else{
   evidenceSummary(body,s,view==='docs');inspect(body,s,perform);
   if(view==='docs')requestAnimationFrame(()=>body.querySelector('#inspectEvidence')?.scrollIntoView({block:'nearest'}));
  }
 }
 window.KonturFlow={render};
})();

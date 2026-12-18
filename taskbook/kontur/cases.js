(function (root, factory) {
 const out=factory();if(typeof module==='object')module.exports=out;else root.Cases=out;
})(globalThis,function(){
 const assignees=['Техническая служба','Ремонтная бригада'];
 const docs=['act','passport'];
 const reasons={passport:'Не приложен паспорт изделия',spec:'Уточнить соответствие спецификации',quantity:'Уточнить комплектность'};
 const docLabels={act:'Акт выполненных работ',passport:'Паспорт изделия'};
 const initial=()=>({safety:'todo',process:'todo',accept:'todo',pay:'todo',assignment:null,evidence:null,returned:null,history:[]});
 function restore(v){
  const state={...initial(),...v};
  const adapt=x=>typeof x==='string'?x.replace(/паспорт\s+насоса/giu,m=>m[0]+'аспорт изделия'):x;
  state.history=state.history.map(row=>({...row,label:adapt(row.label)}));
  if(state.returned?.code==='passport')state.returned={...state.returned,reason:reasons.passport};
  return state;
 }
 const distinct=v=>Array.isArray(v)?[...new Set(v.filter(x=>docs.includes(x)))]:[];
 const fixedDate=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
 const dateLabel=v=>fixedDate(v)?v.split('-').reverse().join('.'):String(v||'');
 const hasPassport=s=>s.evidence===null||distinct(s.evidence).includes('passport');
 function can(s,a,v={}){
  switch(a){
   case 'approve':return s.safety==='todo';
   case 'assign':return s.process==='todo'&&assignees.includes(v.owner)&&fixedDate(v.due);
   case 'start':return s.safety==='approved'&&s.process==='todo'&&!!s.assignment;
   case 'finish':return s.process==='started'&&distinct(v.evidence).includes('act');
   case 'reject':return s.process==='done'&&s.accept==='todo'&&Object.hasOwn(reasons,v.reason)&&
     (v.reason!=='passport'||!hasPassport(s)||s.evidence===null);
   case 'rework':return s.process==='rework'&&s.accept==='rejected'&&distinct(v.evidence).includes('act')&&
     (s.returned?.code==='passport'?distinct(v.evidence).includes('passport'):(!s.returned||v.corrected===true));
   case 'accept':return s.process==='done'&&s.accept==='todo'&&hasPassport(s)&&Array.isArray(v.checks)&&['spec','quantity','docs'].every(x=>v.checks.includes(x));
   case 'pay':return s.accept==='accepted'&&s.pay==='todo';
   default:return false;
  }
 }
 function action(s,a,v={}){
  if(!can(s,a,v))return null;
  const at=new Date().toISOString(), n={...s};let label;
  switch(a){
   case 'approve':n.safety='approved';label='Условия допуска подтверждены';break;
   case 'assign':n.assignment={owner:v.owner,due:v.due};label='Назначено: '+v.owner+' · срок '+dateLabel(v.due);break;
   case 'start':n.process='started';label='Работа начата';break;
   case 'finish':
   case 'rework':
    n.evidence=distinct(v.evidence);n.process='done';n.accept='todo';
    label=(a==='rework'?'Повторно передано на приёмку: ':'Передано на приёмку: ')+n.evidence.map(k=>docLabels[k]).join(', ');
    if(a==='rework'&&s.returned?.code!=='passport'&&v.corrected===true)label+=' · уточнение внесено';break;
   case 'reject':n.accept='rejected';n.process='rework';n.returned={code:v.reason,reason:reasons[v.reason],at};label='Возвращено: '+n.returned.reason;break;
   case 'accept':n.accept='accepted';label='Результат принят: проверены спецификация, комплектность и документы';break;
   case 'pay':n.pay='paid';label='Отметка об учебной оплате внесена';break;
  }
  n.history=[...s.history,{action:a,label,at}];
  return n;
 }
 return {initial,restore,assignees,docLabels,reasons,dateLabel,can,action,hasPassport};
});

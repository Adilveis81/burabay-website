(function (root, factory) {
  const out=factory(); if(typeof module==='object') module.exports=out; else root.Cases=out;
})(globalThis, function(){
 const initial=()=>({safety:'todo',process:'todo',accept:'todo',pay:'todo',history:[]});
 const messages={approve:'Условия допуска подтверждены',start:'Работа начата',finish:'Работа завершена; ожидает приёмки',reject:'Зафиксировано отклонение: требуется доработка',rework:'Доработка выполнена; требуется повторная проверка',accept:'Результат принят',pay:'Отметка об учебной оплате внесена'};
 function can(s,a,checks=[]) {
   switch(a) {
    case 'approve':return s.safety==='todo';
    case 'start':return s.safety==='approved' && s.process==='todo';
    case 'finish':return s.process==='started';
    case 'reject':return s.process==='done' && s.accept==='todo';
    case 'rework':return s.accept==='rejected';
    case 'accept':return s.process==='done' && s.accept==='todo' && ['spec','quantity','docs'].every(x=>checks.includes(x));
    case 'pay':return s.accept==='accepted' && s.pay==='todo';
    default:return false;
   }
 }
 function action(s,a,checks){
  if(!can(s,a,checks))return null;
  let v={...s,history:[...s.history,{action:a,label:messages[a],at:new Date().toISOString()}]};
  if(a==='approve')v.safety='approved';
  if(a==='start')v.process='started';
  if(a==='finish')v.process='done';
  if(a==='reject'){v.accept='rejected';v.process='rework';}
  if(a==='rework'){v.accept='todo';v.process='done';}
  if(a==='accept')v.accept='accepted';
  if(a==='pay')v.pay='paid';
  return v;
 }
 return {initial,can,action};
});

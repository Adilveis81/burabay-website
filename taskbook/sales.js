(()=>{
const dialog=document.querySelector('#mansur'),opener=document.querySelector('#mansur-open'),log=document.querySelector('#mansur-log'),input=document.querySelector('#mansur-input');
const history=[];
const guidance=[
[/цен|стои|тариф|бюдж|сколько|оплат/i,'Стоимость зависит от состава внедрения: число подразделений, модель размещения, настройки и обучение. Стандартные темы и фотореалистичные комнаты — разные варианты оформления. Для расчёта укажите, сколько подразделений и пользователей начнут пилот.'],
[/пилот|внедр|нача|демо|показ|срок/i,'Начните с одного подразделения и одного процесса, например проверки выполнения поручений. На пилоте согласуем роли, уведомления, размещение и критерий приёмки. Чтобы подобрать пример, расскажите, где сейчас чаще теряются задачи: сроки, отчёты или подтверждения?'],
[/3d|тем|фоторе|шаблон|оформл/i,'В каталоге 25 вариантов под разные рабочие процессы. Для мебельной фабрики начните со шкафа «Раскрой», для продаж — с «CRM продаж». Фотореалистичные сцены проектируются отдельно от основных функций задачника.'],
[/прав|безоп|сервер|доступ|локал/i,'В демо используется только локальное сохранение в браузере. Размещение, доступы сотрудников и требования безопасности для предприятия согласуем на пилоте. Не присылайте в чат документы или пароли.'],
[/задач|отч[её]т|предпис|наруш|контрол/i,'У поручения видны исполнитель, срок и подтверждение. Промежуточный отчёт показывает ход работы, но поручение закрывается после приёмки. Попробуйте «Цель» в каталоге шаблонов.']
];
function line(text,mine=false){const p=document.createElement('p');p.className=mine?'asked':'';p.textContent=text;log.append(p);while(log.children.length>20)log.firstChild.remove();log.scrollTop=log.scrollHeight;return p;}
function local(q){return guidance.find(([re])=>re.test(q))?.[1]||'Для точного ответа опишите подразделение и процесс, который хотите вести в задачнике. Например: «склад, 15 сотрудников, контроль сроков инвентаризации». Можно обсудить это с человеком по ссылке ниже.';}
let pending=false;
async function ask(q){if(!q||pending)return;line(q,true);const placeholder=line('Разбираю вопрос…');pending=true;
try{
 if(!['alsat.asia','www.alsat.asia'].includes(location.hostname)) throw Error('preview');
 const response=await fetch('/api/amir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,mode:"taskbook-sales",history:history.slice(-6)}),signal:AbortSignal.timeout(10000)});
 if(!response.ok||!response.body||!response.headers.get('content-type')?.includes('text/event-stream'))throw Error('offline');
 const reader=response.body.getReader(),decoder=new TextDecoder();let carry='',answer='';
 function consume(row){if(!row.startsWith('data:'))return;const raw=row.slice(5).trim();if(!raw||raw==='[DONE]')return;try{const d=JSON.parse(raw);const piece=d.choices?.[0]?.delta?.content||d.delta?.text||'';if(typeof piece==='string')answer=(answer+piece).slice(0,2400);}catch{}}
 try{while(answer.length<2400){const {done,value}=await reader.read();if(done){consume(carry+decoder.decode());break;}carry+=decoder.decode(value,{stream:true});if(carry.length>40000)throw Error('malformed stream');const lines=carry.split(/\r?\n/);carry=lines.pop();lines.forEach(consume);}}finally{await reader.cancel().catch(()=>{});}
 if(!answer.trim())throw Error('empty');
 placeholder.textContent=answer;history.push({role:'user',content:q},{role:'assistant',content:placeholder.textContent});
}catch{placeholder.textContent=local(q);const s=document.createElement('small');s.className='mansur-note';s.textContent=' Ответ из справочника.';placeholder.append(s);}finally{pending=false;log.scrollTop=log.scrollHeight;}}
opener.onclick=()=>{if(!log.children.length)line('Здравствуйте! Я Мансур. Помогу подобрать шаблон, понять условия пилота и подготовить вопросы для показа задачника.');dialog.showModal();input.focus()};
dialog.addEventListener('close',()=>opener.focus());dialog.querySelector('.mansur-human').onclick=()=>dialog.close();
document.querySelector('#mansur-form').onsubmit=e=>{e.preventDefault();const q=input.value.trim();if(!q||pending)return;input.value='';ask(q);};
for(const q of ['Сколько стоит внедрение?','Как начать пилот?','Какой шаблон выбрать?']){const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>ask(q);document.querySelector('#mansur-options').append(b);}
})();

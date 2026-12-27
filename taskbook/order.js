(()=>{
"use strict";
const f=document.querySelector('#order-form'); if(!f)return;
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),selectedPlan=params.get('plan');
const offer={id:"safety100",users:100,teams:10,rooms:10};
const rates={maxUsers:100,maxTeams:10,maxRooms:10,maxIntegrations:2};
const money=value=>new Intl.NumberFormat('ru-KZ').format(value)+' ₸';
const preset=params.get('offer')===offer.id;
if(preset){
 Object.assign(f.elements.scenario,{value:'safety'});
 Object.assign(f.elements.plan,{value:'photo'});
 Object.assign(f.elements.host,{value:'existing'});
 for(const field of ['users','teams','rooms']) f.elements[field].value=offer[field];
 for(const item of f.querySelectorAll('[name=extra]')) item.checked=true;
 f.elements.integration_count.value='2';
 $('offer-preset').hidden=true;
}else if(selectedPlan==='base'||selectedPlan==='photo')f.elements.plan.value=selectedPlan;
const host={
existing:['Установка и проверка на сервере предприятия','Без обслуживания ALSAT: сервер и копии ведёт ИТ-служба клиента','Подойдёт, если ИТ-служба выделит ресурсы, доступы и согласует резервное копирование.'],
mac:['Mac mini, отдельный диск резервного копирования, ИБП при необходимости и настройка','Мониторинг и проверка восстановления по соглашению','Рассматриваем для небольшого локального пилота. До покупки проверяем совместимость ПО с Apple Silicon, сеть, объём хранения и требования к простоям.'],
linux:['Мини-ПК или сервер Linux, диск резервного копирования, ИБП при необходимости и настройка','Мониторинг, обновления и резервное копирование по соглашению','Подбираем по одновременным пользователям, размеру базы и вложений; для критичной работы сравниваем с серверным оборудованием.'],
cloud:['Настройка облачной машины, защищённого доступа и переноса','Облачная VM, диски, резервные копии; трафик и мониторинг по тарифу','Не нужно покупать железо. Выбор региона и провайдера согласуется с ИТ-службой.'],
dedicated:['Архитектура серверов, настройка, миграция и проверка восстановления','Аренда или обслуживание серверов, резервные копии, при необходимости резервная площадка','Для высокой доступности уточняем допустимые простои и время восстановления.'],
help:['Аудит текущей инфраструктуры и подбор двух подходящих вариантов','Уточняется после выбора размещения','Сравним имеющийся сервер, локальное оборудование и облако в одной смете.']
};
const scenario={
pilot:['Выберем одно подразделение, настроим роли и проверим приёмку результата на одном процессе.','Настройка пилота и критериев приёмки'],
assignments:['Покажем путь от выдачи поручения до подтверждения исполнения: срок, ответственный и история.','Настройка поручений, сроков и приёмки'],
safety:['Настроим рабочий реестр: предписание, ответственный, срок и подтверждение устранения.','Настройка реестра предписаний и согласования'],
custom:['Опишите процесс своими словами, без закрытых сведений. Состав работ уточним с вами.','Разбор процесса и настройка ролей']
};
const draft=$('order-message'),request=$('order-request'),status=$('order-status');
function list(id,rows){$(id).replaceChildren(...rows.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));}
function clean(field){return field.value.trim().replace(/\s+/g,' ');}
function update(){
 const {plan:p,host:h,scenario:k,rooms:room,users,teams,company,process,integration_count:count,complex_scope:complex}=f.elements;
 const photo=p.value==='photo',x=host[h.value],config=scenario[k.value];
 room.disabled=!photo;room.required=photo;$('order-rooms').hidden=!photo;
 const n=field=>Number.isFinite(field.valueAsNumber)?field.valueAsNumber:'—';
 const extra=new Set(Array.from(f.querySelectorAll('[name=extra]:checked'),e=>e.value));
 const serviced=extra.has('Техническая поддержка');
 const integrated=extra.has('Интеграции'),migrate=extra.has('Перенос данных');
 count.disabled=!integrated;count.required=integrated;$('integration-count-label').hidden=!integrated;
 const selectedRooms=photo?room.valueAsNumber:0;
 const selectedIntegrations=integrated?count.valueAsNumber:0;
 const maxes=[[users,rates.maxUsers],[teams,rates.maxTeams],...(photo?[[room,rates.maxRooms]]:[]),...(integrated?[[count,rates.maxIntegrations]]:[])];
 const validCounts=maxes.every(([x])=>Number.isInteger(x.valueAsNumber)&&x.valueAsNumber>=1&&x.validity.valid);
 const withinLimits=maxes.every(([x,cap])=>x.valueAsNumber<=cap);
 const matches=false; // Each quote is individually scoped under the approved product catalog.
 const lines=[];
 const upfront=0;
 const once=[config[1],x[0]],monthly=[x[1]];
 if(photo)once.push('Интерактивные рабочие комнаты: '+n(room));
 if(migrate)once.push(complex.checked?'Перенос данных: объём уточнить':'Перенос данных из одного источника');
 if(integrated)once.push('Интеграции: '+n(count));
 if(complex.checked)once.push('Уточнить сложность архива, обмена или особых требований');
 once.push('Инструкции и знакомство с системой включены');
 if(serviced){const service='Поддержка, обновления, мониторинг и контроль резервных копий';if(h.value==='existing')monthly[0]=service;else monthly.push(service);}
 $('order-offer-price').hidden=!matches;
 $('order-custom-price').hidden=matches;
 const catalog=window.ALSAT_PRICING,l=catalog.lang.ru,small=Number.isFinite(users.valueAsNumber)&&Number.isFinite(teams.valueAsNumber)&&users.valueAsNumber<=50&&teams.valueAsNumber<=3,mid=Number.isFinite(users.valueAsNumber)&&Number.isFinite(teams.valueAsNumber)&&users.valueAsNumber<=100&&teams.valueAsNumber<=6;let target=small?'work':mid?'premium':'enterprise';const plan=catalog.plans.find(x=>x.id===target),label=l.names[catalog.plans.indexOf(plan)],summary=x=>{const name=l.names[catalog.plans.indexOf(x)];return name+' — стандарт '+(x.id==='enterprise'?'от ':'')+money(x.std)+(x.start?' · старт '+money(x.start):'')+(serviced?' · сопровождение '+money(x.month)+(x.maxMonth?'–'+money(x.maxMonth):'')+' / месяц':' · без сопровождения ALSAT')};const comparisons=small?[catalog.plans.find(x=>x.id==='work'),catalog.plans.find(x=>x.id==='premium')]:mid?[catalog.plans.find(x=>x.id==='premium'),catalog.plans.find(x=>x.id==='work')]:[catalog.plans.find(x=>x.id==='enterprise'),catalog.plans.find(x=>x.id==='premium')];const canStarter=small&&selectedRooms<=8&&selectedIntegrations<=1&&!complex.checked;let note=validCounts?'Сравните базовые варианты (без доплат за превышения): '+comparisons.map(summary).join('; ')+(canStarter?'; OFFICE START — '+money(catalog.special.find(x=>x.id==='office-start').start)+(serviced?' + '+money(catalog.special.find(x=>x.id==='office-start').month)+' / месяц':'')+', только первые 7 подтверждённых заказов и после согласования комплектации':''):'Уточните количество пользователей, подразделений, комнат и подключений.';note+=' Это не смета: направления интеграций, журналы, роли, процессы, сцены, размещение, миграция и доплаты уточняются в подробном калькуляторе.';$('order-custom-reason').textContent=note;const calcLink=document.querySelector('a[href^="/offline-calculator.html"]');if(calcLink){const q=new URLSearchParams({brief:'1',tier:target,users:String(Number.isFinite(users.valueAsNumber)?users.valueAsNumber:0),departments:String(Number.isFinite(teams.valueAsNumber)?teams.valueAsNumber:0),rooms:String(Number.isFinite(selectedRooms)?selectedRooms:0),briefIntegrations:String(Number.isFinite(selectedIntegrations)?selectedIntegrations:0),support:serviced?'yes':'no',host:h.value==='cloud'?'cloud':'local'});const requested=params.get('lang');if(['ru','kk','tr','en','uz'].includes(requested))q.set('lang',requested);calcLink.href='/offline-calculator.html?'+q.toString();}
 $('offer-items').replaceChildren(...(matches?lines.map(([label,amount])=>{const row=document.createElement('div'),term=document.createElement('dt'),value=document.createElement('dd');term.textContent=label;value.textContent=money(amount);row.append(term,value);return row;}):[]));
 $('offer-run').textContent=matches?money(upfront):'';
 $('offer-service').textContent='';
 $('offer-year').textContent='';
 for(const id of ['offer-service-line','offer-year-line','offer-service-note']) $(id).hidden=!serviced;
 const info=p.selectedOptions[0].text+' · '+h.selectedOptions[0].text+' · '+n(users)+' польз. / '+n(teams)+' подр.';
 $('order-config').textContent=info;$('order-fit').textContent=x[2];$('order-scenario-note').textContent=config[0];
 list('order-once',once);list('order-month',monthly);
 const msg=['Здравствуйте! Прошу расчёт внедрения задачника ALSAT.','Процесс: '+k.selectedOptions[0].text+'.'];
 if(clean(company))msg.push('Организация или подразделение: '+clean(company)+'.');
 if(clean(process))msg.push('Задача: '+clean(process));
 msg.push('Комплектация: '+info,'Разово: '+once.join('; ')+';','Регулярно: '+monthly.join('; ')+'.');
 msg.push('Ориентир по продукту: '+label+'. Прошу согласовать индивидуальное ТЗ и смету.');
 draft.value=msg.join('\n');
 request.href='https://wa.me/77064244277?text='+encodeURIComponent(draft.value);
}
function valid(){update();return f.reportValidity();}
f.addEventListener('input',()=>{status.textContent='';update()});
f.addEventListener('change',update);
f.addEventListener('submit',e=>e.preventDefault());
request.addEventListener('click',e=>{if(!valid())e.preventDefault()});
$('order-copy').addEventListener('click',async()=>{
 if(!valid())return;
 try{await navigator.clipboard.writeText(draft.value);status.textContent='Бриф скопирован.';}
 catch(_){draft.closest('details').open=true;draft.focus();draft.select();status.textContent='Бриф выделен. Скопируйте его через меню или Ctrl+C.';}
});
update();
})();

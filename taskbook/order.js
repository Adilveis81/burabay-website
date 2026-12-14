(()=>{
"use strict";
const f=document.querySelector('#order-form'); if(!f)return;
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),selectedPlan=params.get('plan');
if(selectedPlan==='base'||selectedPlan==='photo')f.elements.plan.value=selectedPlan;
const host={
existing:['Проверка совместимости и настройка имеющегося сервера','Мониторинг и резервные копии по соглашению','Подойдёт, если ИТ-служба выделит ресурсы, доступы и согласует резервное копирование.'],
mac:['Mac mini, отдельный диск резервного копирования, ИБП при необходимости и настройка','Мониторинг и проверка восстановления по соглашению','Рассматриваем для небольшого локального пилота. До покупки проверяем совместимость ПО с Apple Silicon, сеть, объём хранения и требования к простоям.'],
linux:['Мини-ПК или сервер Linux, диск резервного копирования, ИБП при необходимости и настройка','Мониторинг, обновления и резервное копирование по соглашению','Подбираем по одновременным пользователям, размеру базы и вложений; для критичной работы сравниваем с серверным оборудованием.'],
cloud:['Настройка облачной машины, защищённого доступа и переноса','Облачная VM, диски, резервные копии; трафик и мониторинг по тарифу','Не нужно покупать железо. Выбор региона и провайдера согласуется с ИТ-службой.'],
dedicated:['Архитектура серверов, настройка, миграция и проверка восстановления','Аренда или обслуживание серверов, резервные копии, при необходимости резервная площадка','Для высокой доступности уточняем допустимые простои и время восстановления.'],
help:['Аудит текущей инфраструктуры и подбор двух подходящих вариантов','Уточняется после выбора размещения','Сравним имеющийся сервер, локальное оборудование и облако в одной смете.']
};
const scenario={
pilot:['Выберем одно подразделение, настроим роли и проверим приёмку результата на одном процессе.','Настройка пилота и критериев приёмки'],
assignments:['Покажем путь от выдачи поручения до подтверждения исполнения: срок, ответственный и история.','Настройка поручений, сроков и приёмки'],
safety:['Настроим роли и демонстрационный процесс: замечание, срок устранения, подтверждение и проверка.','Настройка реестра предписаний и согласования'],
custom:['Опишите процесс своими словами, без закрытых сведений. Состав работ уточним с вами.','Разбор процесса и настройка ролей']
};
const draft=$('order-message'),request=$('order-request'),status=$('order-status');
function list(id,rows){$(id).replaceChildren(...rows.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));}
function clean(field){return field.value.trim().replace(/\s+/g,' ');}
function update(){
 const {plan:p,host:h,scenario:k,rooms:room,users,teams,company,process}=f.elements;
 const photo=p.value==='photo',x=host[h.value],config=scenario[k.value];
 room.disabled=!photo;room.required=photo;$('order-rooms').hidden=!photo;
 const n=field=>Number.isFinite(field.valueAsNumber)?field.valueAsNumber:'—';
 const once=[config[1],x[0]],monthly=[x[1]];
 if(photo)once.push('Фотореалистичная проработка: '+n(room)+' комн.');
 for(const e of f.querySelectorAll('[name=extra]:checked'))(e.value==='Техническая поддержка'?monthly:once).push(e.value);
 const info=p.selectedOptions[0].text+' · '+h.selectedOptions[0].text+' · '+n(users)+' польз. / '+n(teams)+' подр.';
 $('order-config').textContent=info;$('order-fit').textContent=x[2];$('order-scenario-note').textContent=config[0];
 list('order-once',once);list('order-month',monthly);
 const msg=['Здравствуйте! Прошу расчёт внедрения задачника ALSAT.','Процесс: '+k.selectedOptions[0].text+'.'];
 if(clean(company))msg.push('Организация или подразделение: '+clean(company)+'.');
 if(clean(process))msg.push('Задача: '+clean(process));
 msg.push('Комплектация: '+info,'Разово: '+once.join('; ')+';','Регулярно: '+monthly.join('; ')+'.');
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

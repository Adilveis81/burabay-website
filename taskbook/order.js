(()=>{
const f=document.querySelector('#order-form');if(!f)return;const plan=new URLSearchParams(location.search).get('plan');if(plan==='base'||plan==='photo')f.elements.plan.value=plan;
const host={
existing:['Проверка совместимости и настройка имеющегося сервера','Мониторинг и резервные копии по соглашению','Подойдёт, если ИТ-служба выделит ресурсы, доступы и согласует резервное копирование.'],
mac:['Mac mini, отдельный диск резервного копирования, ИБП при необходимости и настройка','Мониторинг и проверка восстановления по соглашению','Рассматриваем для небольшого локального пилота. До покупки проверяем совместимость ПО с Apple Silicon, сеть, объём хранения и требования к простоям.'],
linux:['Мини-ПК или сервер Linux, диск резервного копирования, ИБП при необходимости и настройка','Мониторинг, обновления и резервное копирование по соглашению','Подбираем по одновременным пользователям, размеру базы и вложений; для критичной работы сравниваем с серверным оборудованием.'],
cloud:['Настройка облачной машины, защищённого доступа и переноса','Облачная VM, диски, резервные копии; трафик и мониторинг по тарифу','Не нужно покупать железо. Выбор региона и провайдера согласуется с ИТ-службой.'],
dedicated:['Архитектура серверов, настройка, миграция и проверка восстановления','Аренда или обслуживание серверов, резервные копии, при необходимости резервная площадка','Для высокой доступности уточняем допустимые простои и время восстановления.'],
help:['Аудит текущей инфраструктуры и подбор двух подходящих вариантов','Уточняется после выбора размещения','Сравним имеющийся сервер, локальное оборудование и облако в одной смете.']
};
const $=id=>document.getElementById(id);
function list(id,rows){$(id).replaceChildren(...rows.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));}
function update(){const p=f.elements.plan,h=f.elements.host,photo=p.value==='photo',x=host[h.value],rooms=f.elements.rooms.valueAsNumber||1;f.elements.rooms.disabled=!photo;$('order-rooms').hidden=!photo;
const once=['Настройка задачника и ролей',x[0]],monthly=[x[1]];if(photo)once.push('Фотореалистичная проработка: '+rooms+' комн.');for(const e of f.querySelectorAll('[name=extra]:checked'))(e.value==='Техническая поддержка'?monthly:once).push(e.value);
const info=p.selectedOptions[0].text+' · '+h.selectedOptions[0].text+' · '+(f.elements.users.valueAsNumber||1)+' польз. / '+(f.elements.teams.valueAsNumber||1)+' подр.';
$('order-config').textContent=info;$('order-fit').textContent=x[2];list('order-once',once);list('order-month',monthly);
$('order-request').href='https://wa.me/77064244277?text='+encodeURIComponent(['Здравствуйте! Прошу расчёт и счёт после согласования.',info,'Разово: '+once.join('; '),'Регулярно: '+monthly.join('; ')].join('\n'));}
f.addEventListener('input',update);f.addEventListener('change',update);f.addEventListener('submit',e=>e.preventDefault());$('order-request').addEventListener('click',e=>{if(!f.reportValidity())e.preventDefault()});update();
})();

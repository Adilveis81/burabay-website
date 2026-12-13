const sheet=document.querySelector("#officeDoc"), contents=sheet.querySelector(".doc-content");
const documents={
table:`<p>Сводка по подразделениям. Условные данные.</p><table><thead><tr><th scope="col">Подразделение</th><th scope="col">В работе</th><th scope="col">Просрочено</th></tr></thead><tbody><tr><td>Эксплуатация</td><td>4</td><td>1</td></tr><tr><td>Логистика</td><td>3</td><td>0</td></tr><tr><td>Охрана труда</td><td>2</td><td>1</td></tr></tbody></table>`,
tasks:`<p>В карточке видно исполнителя, срок и следующий шаг.</p><ul class="doc-list"><li><strong>Заменить освещение</strong><span>Эксплуатация · срок истёк</span></li><li><strong>Собрать материалы к совещанию</strong><span>Административный отдел · в работе</span></li><li><strong>Сверить журнал ознакомления</strong><span>Охрана труда · выполнено</span></li></ul><a class="office-link" href="#flow">Открыть интерактивное поручение</a>`,
reports:`<p>Сотрудник может приложить фото, PDF или скан и указать получателя.</p><ul class="doc-list"><li><strong>Отчёт об устранении</strong><span>Фото и акт · на проверке</span></li><li><strong>Сводка за неделю</strong><span>Получатель: руководитель подразделения</span></li></ul>`,
acts:`<p>Предписание: заменить освещение.</p><ul class="doc-list"><li><strong>Подготовка закупки</strong><span>Зафиксирована как ход работ. Нарушение остаётся открытым.</span></li><li><strong>Устранение</strong><span>Только после проверки фактической замены.</span></li></ul>`,
history:`<p>Действия по одному поручению в хронологическом порядке.</p><ol class="doc-list"><li><strong>Назначен исполнитель</strong><span>Срок отражён в карточке.</span></li><li><strong>Добавлен промежуточный отчёт</strong><span>Статус не закрыт.</span></li><li><strong>Получено подтверждение</strong><span>Результат принят руководителем.</span></li></ol>`
};
const slides=[["Задачник для предприятий","Поручения, сроки и отчёты в одном рабочем пространстве."],["Контроль исполнения","Руководитель видит просрочки, а исполнитель знает следующий шаг."],["Пилот в одном подразделении","Согласуем роли и проверим один сценарий на ваших процессах."]];
function slide(n){const [title,copy]=slides[n];contents.innerHTML='<div class="slide"><span>Слайд '+(n+1)+' из '+slides.length+'</span><h3>'+title+'</h3><p>'+copy+'</p></div><div class="slide-nav"><button type="button" data-slide="-1">Назад</button><button type="button" data-slide="1">Далее</button></div>';const prev=contents.querySelector('[data-slide="-1"]'),next=contents.querySelector('[data-slide="1"]');prev.disabled=n===0;next.disabled=n===slides.length-1;prev.onclick=()=>{slide(n-1);contents.querySelector('[data-slide="'+(n-1===0?'1':'-1')+'"]').focus()};next.onclick=()=>{slide(n+1);contents.querySelector('[data-slide="'+(n+1===slides.length-1?'-1':'1')+'"]').focus()};}
const D=(title,key)=>[title,key];
const data={
office:{name:"Деловой офис",role:"Кабинет руководителя",tag:"РУКОВОДСТВО",kind:"drawers",view:"/taskbook/winter.svg",paint:"#54483f",wood:"#3c271f",edge:"#b78a5d",light:"#ffe5ae",face:["Рабочий кабинет","Шкаф контроля","Кабинеты коллег","Архив руководителя"],menus:[[D("Сводка","table"),D("Поручения","tasks"),D("На проверке","reports")],[D("Предписания","acts"),D("История","history"),D("Презентация","slides")],[D("Сроки","table")],[D("Решения","history"),D("Отчёты","reports")]],doors:["finance","workshop"]},
ship:{name:"Космический корабль",role:"Капитанский мостик",tag:"ОРБИТАЛЬНАЯ СТАНЦИЯ",kind:"console",view:"/taskbook/vista-space.svg",paint:"#242745",wood:"#111829",edge:"#6878a6",light:"#79edf1",face:["Командный пульт","Контроль систем","Стыковочный шлюз","Бортовой журнал"],menus:[[D("Сводка миссии","table"),D("Задачи экипажа","tasks"),D("Бортовой отчёт","reports")],[D("Отклонения","acts"),D("Журнал связи","history"),D("О станции","slides")],[D("Сроки миссии","table")],[D("Архив полётов","history"),D("Телеметрия","reports")]],doors:["observatory","office"]},
library:{name:"Библиотека",role:"Читальный зал",tag:"КАТАЛОГ И АРХИВ",kind:"books",view:"/taskbook/vista-forest.svg",paint:"#48352b",wood:"#442c20",edge:"#bd8c59",light:"#f2d298",face:["Главный каталог","Стеллаж отчётов","Внутренние фонды","Исторический фонд"],menus:[[D("Поручения","tasks"),D("Указатель","table"),D("Документы","reports")],[D("Отчёты","reports"),D("Предписания","acts"),D("Обзор","slides")],[D("Опись","table")],[D("История","history"),D("Архив","reports")]],doors:["museum","office"]},
finance:{name:"Бухгалтерия",role:"Кабинет бухгалтера",tag:"УЧЁТ И СВЕРКА",kind:"files",view:"/taskbook/vista-city.svg",paint:"#4b6468",wood:"#263a3a",edge:"#86a6a0",light:"#c7f0e2",face:["Текущие реестры","Картотека","Смежные кабинеты","Архив сверок"],menus:[[D("Календарь сверок","table"),D("На согласование","tasks"),D("Входящие акты","reports")],[D("Отчёты периода","reports"),D("Замечания","acts"),D("Журнал сверок","history")],[D("Регламенты","slides")],[D("История","history"),D("Сверка","table")]],doors:["office","workshop"]},
workshop:{name:"Мастер цеха",role:"Диспетчерская цеха",tag:"СМЕНА И ОБОРУДОВАНИЕ",kind:"tools",view:"/taskbook/vista-field.svg",paint:"#41494a",wood:"#222b2e",edge:"#906d3b",light:"#ffe287",face:["Доска смены","Шкаф мастера","Проходная","Журнал цеха"],menus:[[D("Задания смены","tasks"),D("График работ","table"),D("Сдача смены","reports")],[D("Предписания","acts"),D("Контроль работ","reports"),D("Журнал смен","history")],[D("Инструктаж","slides")],[D("Ремонт","tasks"),D("Отчёты","reports")]],doors:["logistics","office"]},
observatory:{name:"Обсерватория",role:"Купол наблюдения",tag:"АНАЛИТИКА",kind:"instruments",view:"/taskbook/vista-earth.svg",paint:"#292745",wood:"#262135",edge:"#7b70ac",light:"#dfcdff",face:["Пульт наблюдения","Приборная стойка","Коридор станции","Хранилище наблюдений"],menus:[[D("Показатели","table"),D("План наблюдений","tasks"),D("Аналитика","reports")],[D("Отклонения","acts"),D("Журнал наблюдений","history"),D("Методика","slides")],[D("Календарь","table")],[D("Сводки","reports"),D("История","history")]],doors:["ship","lab"]},
lab:{name:"Лаборатория",role:"Лаборатория качества",tag:"ПРОВЕРКА И ПРИЁМКА",kind:"samples",view:"/taskbook/vista-coast.svg",paint:"#386267",wood:"#123c42",edge:"#66aaa9",light:"#b8fcdf",face:["Стол образцов","Холодный архив","Шлюз лаборатории","Протокол испытаний"],menus:[[D("На испытании","tasks"),D("Реестр проб","table"),D("Протоколы","reports")],[D("Несоответствия","acts"),D("История проб","history"),D("Методики","slides")],[D("График испытаний","table")],[D("Принято","reports"),D("Архив","history")]],doors:["observatory","workshop"]},
logistics:{name:"Логистический терминал",role:"Склад и отгрузка",tag:"МАТЕРИАЛЫ И МАРШРУТЫ",kind:"cargo",view:"/taskbook/vista-desert.svg",paint:"#4e5142",wood:"#31372b",edge:"#9c9a52",light:"#f0de91",face:["Стеллаж приёмки","Стеллаж отгрузки","Погрузочный выход","Складской журнал"],menus:[[D("Приёмка","tasks"),D("Остатки","table"),D("Накладные","reports")],[D("Отклонения","acts"),D("Движение","history"),D("Маршрут","slides")],[D("График отгрузки","table")],[D("Ревизия","tasks"),D("История","history")]],doors:["workshop","finance"]},
museum:{name:"Галерея",role:"Зал результатов",tag:"ПРОЕКТЫ И ВЫСТАВКИ",kind:"frames",view:"/taskbook/vista-mountain.svg",paint:"#625457",wood:"#3f313c",edge:"#b59497",light:"#ffded0",face:["Экспозиция","Портфолио отделов","Выход в атриум","Прошлые выставки"],menus:[[D("Итоги проектов","reports"),D("В цифрах","table"),D("Презентация","slides")],[D("Что в работе","tasks"),D("История","history"),D("Замечания","acts")],[D("План выставок","table")],[D("Архив проектов","reports"),D("Хроника","history")]],doors:["library","garden"]},
garden:{name:"Зимний сад",role:"Рабочая оранжерея",tag:"ПЛАНИРОВАНИЕ",kind:"planters",view:"/taskbook/vista-summer.svg",paint:"#465f4a",wood:"#233f32",edge:"#79a681",light:"#d8f2b0",face:["План на неделю","Грядки проектов","Садовые двери","Сезонный дневник"],menus:[[D("Приоритеты","tasks"),D("Календарь","table"),D("Итоги недели","reports")],[D("Идеи","slides"),D("Проверки","acts"),D("Дневник","history")],[D("План месяца","table")],[D("Сезонные итоги","reports"),D("История","history")]],doors:["museum","office"]}
};
const names=["Главный вид","Правая стена","За спиной","Левая стена"];
const glyph={table:"▦",tasks:"☷",reports:"▤",acts:"✓",history:"◷",slides:"▣"};
const app=document.querySelector("#spatial"),viewport=document.querySelector("#sp-view"),world=document.querySelector("#sp-world"),picker=document.querySelector("#sp-picker"),dir=document.querySelector("#sp-direction"),expand=document.querySelector("#sp-expand");
const spMotion=matchMedia("(prefers-reduced-motion: reduce)");
let look="photo";
let room="office",yaw=0,pitch=0,angleSide=0,drag=null,locked=false,opener=null;
function ui(tag,cl,content){const el=document.createElement(tag);if(cl)el.className=cl;if(content!==undefined)el.textContent=content;return el;}
function cssPose(){world.style.setProperty("--yaw",yaw+"deg");world.style.setProperty("--pitch",pitch+"deg");const side=((Math.round(yaw/90)%4)+4)%4;if(angleSide!==side || !dir.textContent){angleSide=side;dir.textContent=names[side]+" · "+data[room].face[side];}world.querySelectorAll("[data-side]").forEach((w,i)=>{const delta=Math.abs((((yaw-i*90+180)%360)+360)%360-180);w.inert=delta>66;});}
function turn(d){world.classList.add("sp-smooth");yaw=(Math.round(yaw/90)+d)*90;pitch=0;cssPose();}
function showItem(e,label,key){
 if(locked||sheet.open||performance.now()<suppress)return;opener=e.currentTarget;opener.classList.add("sp-pull");locked=true;
 const go=()=>{locked=false;document.querySelector("#officeDocTitle").textContent=label;if(key==="slides")slide(0);else contents.innerHTML=documents[key];sheet.showModal();sheet.querySelector(".doc-close").focus();};
 if(spMotion.matches)go();else setTimeout(go,280);
}
sheet.addEventListener("close",()=>{opener?.classList.remove("sp-pull");opener?.focus()});
sheet.addEventListener("click",e=>{if(e.target===sheet||e.target.matches(".office-link"))sheet.close();});
function build(key,transition=false){
 if(locked)return; const r=data[key];room=key;app.dataset.kind=r.kind;app.dataset.look=key==="ship"?look:"standard";document.querySelector("#sp-look").hidden=key!=="ship";document.querySelectorAll("[data-look]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.look===look)));
 for(const prop of ["paint","wood","edge","light"])app.style.setProperty("--"+prop,r[prop]);
 document.querySelector("#sp-room").textContent=r.role;
 for(const b of picker.children)b.setAttribute("aria-pressed",String(b.dataset.room===room));
 world.classList.remove("sp-smooth");world.replaceChildren();yaw=0;pitch=0;angleSide=-1;dir.textContent="";
 for(let i=0;i<4;i++){
  const wall=ui("div","sp-wall sp-wall-"+i);wall.dataset.side=i;wall.style.setProperty("--wall-angle",(-i*90)+"deg");
  wall.append(ui("div","sp-trim"),ui("div","sp-lamp"),ui("div","sp-lamp secondary"));
  const plaque=ui("div","sp-plaque");plaque.append(ui("small","",r.tag),ui("strong","",r.face[i]));wall.append(plaque);
  if(i===0 || (i===1 && ["office","ship","observatory","garden"].includes(key))){
   const w=ui("div","sp-window");w.style.setProperty("--vista","url("+r.view+")");
   if(key==="office"&&i===0){const sleigh=ui("img","sp-sleigh");sleigh.src="/taskbook/sleigh.svg";sleigh.alt="";w.append(sleigh)}
   w.append(ui("i","sp-glass"));wall.append(w);
  }
  if(i===2){
    const row=ui("div","sp-doors");
    for(const to of r.doors){const b=ui("button","sp-door");b.type="button";b.append(ui("b","",data[to].name),ui("i","sp-knob"),ui("span","","Войти"));b.addEventListener("click",()=>{if(performance.now()>=suppress){build(to,true);viewport.focus({preventScroll:true});}});row.append(b);}
    wall.append(row);
  }
  const fixture=ui("div","sp-fixture");fixture.append(ui("div","sp-fixture-head",r.face[i]));
  for(const [label,kind] of r.menus[i]){
   const b=ui("button","sp-object");b.type="button";b.append(ui("span","sp-mark",glyph[kind]),ui("b","",label));b.addEventListener("click",e=>showItem(e,label,kind));fixture.append(b);
  }
  if(key==="ship"&&i===0){const goal=ui("button","sp-object sp-goal","Цель");goal.type="button";goal.addEventListener("click",()=>{if(performance.now()>=suppress)document.dispatchEvent(new CustomEvent("alsat:ship-goal",{detail:goal}));});fixture.append(goal);}
  wall.append(fixture);if(i===0 || i===1){const furniture=ui("div","sp-furniture");furniture.setAttribute("aria-hidden","true");furniture.append(ui("i",""),ui("i",""),ui("i",""));wall.append(furniture);}world.append(wall);
 }
 world.append(ui("div","sp-floor"),ui("div","sp-ceiling"));cssPose();
 if(transition&&!spMotion.matches)viewport.animate([{opacity:.35,filter:"blur(5px)"},{opacity:1,filter:"blur(0px)"}],{duration:430,easing:"ease-out"});
}
for(const [key,r] of Object.entries(data)){const b=ui("button","",r.name);b.type="button";b.dataset.room=key;b.onclick=()=>build(key,true);picker.append(b);}
expand.onclick=()=>{const active=app.classList.toggle("sp-full");document.body.classList.toggle("sp-no-scroll",active);expand.setAttribute("aria-pressed",String(active));expand.textContent=active?"Свернуть":"На весь экран";};
document.querySelectorAll("[data-turn]").forEach(b=>b.onclick=()=>turn(+b.dataset.turn));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.open&&app.classList.contains("sp-full"))expand.click()});
viewport.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowRight"?1:-1)}else if(e.target===viewport&&e.key==="Tab") {const focus=world.children[angleSide]?.querySelector("button");if(focus&&!e.shiftKey){e.preventDefault();focus.focus();}}});
let suppress=0;
viewport.addEventListener("pointerdown",e=>{if(e.button!==0||!e.isPrimary)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};world.classList.remove("sp-smooth");});
viewport.addEventListener("pointermove",e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<9)return;if(!drag.moved){drag.moved=true;viewport.setPointerCapture(e.pointerId);}yaw=drag.yaw-dx*155/viewport.clientWidth;pitch=Math.max(-37,Math.min(37,drag.pitch+dy*62/viewport.clientHeight));cssPose();});
function end(e){if(drag?.id!==e.pointerId)return;if(drag.moved)suppress=performance.now()+270;drag=null;}
viewport.addEventListener("pointerup",end);viewport.addEventListener("pointercancel",end);viewport.addEventListener("lostpointercapture",end);
new ResizeObserver(()=>{viewport.style.setProperty("--f",Math.max(90,viewport.clientWidth*.51)+"px");viewport.style.setProperty("--scene-h",viewport.clientHeight+"px");}).observe(viewport);
document.querySelectorAll("[data-look]").forEach(b=>b.onclick=()=>{look=b.dataset.look;build("ship",true);});
document.querySelectorAll("[data-open-theme]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.openTheme==="photo"){look="photo";build("ship",true);}else build("office",true);}));
if(location.hash==="#bridge"){build("ship");requestAnimationFrame(()=>document.querySelector("#office").scrollIntoView());}
else build(room);

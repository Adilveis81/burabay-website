(()=> {"use strict";
const $=id=>document.getElementById(id);
const C=window.Cases, G=window.BUILDING;
const reducedView=matchMedia('(prefers-reduced-motion: reduce)');
const rooms=[
 {id:'safety',name:'Безопасность труда',short:'ДОПУСК И РИСКИ',plane:13,x:8.95,into:1, color:'#406b53'},
 {id:'flow',name:'Задачи и процессы',short:'ПОРУЧЕНИЯ И СРОКИ',plane:13,x:22.95,into:1,color:'#416572'},
 {id:'budget',name:'Экономика',short:'БЮДЖЕТ И ФАКТ',plane:9,x:10.05,into:-1,color:'#7f6943'},
 {id:'inspect',name:'Контроль и приёмка',short:'ПРОВЕРКА РЕЗУЛЬТАТА',plane:9,x:21.95,into:-1,color:'#845746'}
];
const key='alsat-kontur-demo-case-1';
let state=C.initial(), current, budgetView, reviewView, inWalk=false, sceneReady=false;
try {let v=JSON.parse(localStorage.getItem(key)||'null'); if(v&&Array.isArray(v.history)&&typeof v.safety==='string')state={...C.initial(),...v};} catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const modalOpen=()=>!!document.querySelector("dialog[open]");
const notice=t=>{$('notices').textContent=t;$('notices').classList.remove('hidden')};
const names={todo:'Ожидает',approved:'Подтверждён',started:'В работе',done:'Завершено',rework:'Доработка',rejected:'Есть отклонение',accepted:'Принято',paid:'Оплата отмечена'};
const e=(name,txt,cls)=>{const n=document.createElement(name);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;};
function append(p,...items){items.forEach(n=>p.append(n));return p}
function button(text,fn,cls){const btn=e('button',text,cls);btn.type='button';btn.onclick=fn;return btn}
function open(room,view='summary') {current=room;budgetView=view;reviewView=view;render();if(!$('panel').open)$('panel').showModal();caseChanged()}
function caseChanged(){window.dispatchEvent(new CustomEvent('kontur:case',{detail:{room:current,safety:state.safety}}))}
function render() {
 const room=rooms.find(r=>r.id===current);if(!room)return;
 $('panel').dataset.room=current;
 const content=$('panelInside');content.replaceChildren();
 const hd=e('div',null,'dhead');hd.append(append(e('div'),e('small','КОНТУР · УЧЕБНОЕ ДЕЛО № 001'),e('h2',room.name)));
 hd.lastChild.lastChild.id='panelTitle';hd.append(button('Закрыть',()=>$('panel').close()));content.append(hd);
 if(current==='safety'&&!(closeView&&closeTarget==='desk')){const pic=e('img',null,'dcover');pic.src='gallery/safety.webp';pic.alt='Фотореалистичный эскиз класса: оливковый диван, учебные столы и стенды.';content.append(pic,e('div','Эскиз интерьера · учебная сцена','dcaption'));}

 const body=e('div',null,'dcontent');
 body.append(e('p','Замена насоса · вымышленные данные','meta'));
 const facts=e('div',null,'facts');
 [['Допуск',state.safety],['Исполнение',state.process],['Приёмка',state.accept]].forEach(([k,v])=>facts.append(append(e('div'),e('small',k),e('strong',names[v]))));
 body.append(facts);
 const controls=e('div',null,'actions');
 function perform(a,v={}){
  const next=C.action(state,a,v);
  if(next){state=next;save();flowRoom?.update(state);budgetRoom?.update(state);inspectRoom?.update(state);render();caseChanged()}
 }
 function step(a,label){const b=button(label,()=>perform(a));b.dataset.action=a;b.disabled=!C.can(state,a);controls.append(b)}
 if(current==='safety'){
  body.append(e('p','Условия допуска фиксируются отдельно. В учебном примере ответственный подтверждает меры безопасности до начала работ.'));
  step('approve','Подтвердить учебный допуск');
  if(state.safety==='approved')body.append(e('p','Допуск подтверждён. Можно перейти к задачам.','callout'));
 }
 if(current==='flow'||current==='inspect')window.KonturFlow.render(body,current,state,perform,reviewView);
 if(current==='budget')window.KonturEconomy.render(body,state,perform,budgetView);
 if(controls.children.length)body.append(controls);
 const other=e('div');rooms.filter(r=>r.id!==room.id).forEach(r=>other.append(button(r.name,()=>window.KonturTour?.isActive()?open(r.id):go(r.id,true),'switch')));body.append(other);
 const log=e('details');log.append(e('summary','История дела · '+state.history.length));
 const list=e('ol');state.history.forEach(v=>{const li=e('li',v.label);if(['flow','inspect','budget'].includes(current)&&!isNaN(new Date(v.at))){const t=e('time',new Intl.DateTimeFormat('ru',{dateStyle:'short',timeStyle:'short'}).format(new Date(v.at)));t.dateTime=v.at;li.append(t)}list.append(li)});log.append(list);body.append(log);content.append(body);
}
$('panel').addEventListener('close',()=>{if(sceneReady&&!closeView)$('world').focus()});
$('panel').addEventListener('pointerdown',ev=>{if(ev.target===$('panel'))$('panel').close()});
$('reset').onclick=()=>{if(confirm('Сбросить все отметки учебного дела?')){state=C.initial();save();flowRoom?.update(state);budgetRoom?.update(state);inspectRoom?.update(state);if($('panel').open)render();goHall()}};
$('hall').onclick=goHall;
$('designView').onclick=()=>{leaveClose(false);leaveInspect(false);if($('panel').open)$('panel').close();inWalk=false;document.body.classList.remove('walking','walk-safety','walk-flow','walk-budget','walk-inspect','sections-open');$('walkingSections').hidden=true;$('walkingSections').setAttribute('aria-expanded','false');$('intro').classList.remove('hidden');$('crosshair').classList.add('hidden');$('touch').classList.add('hidden');$('prompt').classList.add('hidden');pressed.clear();};
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>go(b.dataset.room,true));
$('enter').onclick=walk;
let engine,scene,cam,safetyRoom,flowRoom,budgetRoom,inspectRoom,inspectLook=false,inspectBlend=0,closeView=false,closeTarget='cabinet',closeBlend=0;let pos={x:16,z:3.3,yaw:0,pitch:0};
function walk(){inWalk=true;document.body.classList.add('walking');$('intro').classList.add('hidden');if(sceneReady)$('crosshair').classList.remove('hidden');if(sceneReady&&touchMode)$('touch').classList.remove('hidden');if(sceneReady)$('world').focus()}
function point(x,z,yaw){leaveClose(false);leaveInspect(false);pos={x,z,yaw,pitch:0};if(cam){cam.position.x=x;cam.position.z=z;cam.rotation.y=yaw}}
function go(id,modal){if(modal&&window.KonturTour?.isActive()){if($('panel').open)$('panel').close();window.KonturTour.enter(id);return}const r=rooms.find(q=>q.id===id);if(!r)return;walk();if(sceneReady){doorState[id]=true;point(r.x,r.plane+r.into*1.6,r.into===1?0:Math.PI)}if(modal)open(id)}
function enterFlow(){if(!flowRoom)return false;go('flow',false);point(flowRoom.entry.x,flowRoom.entry.z,0);return true}
$('flowOpenCase').onclick=()=>open('flow');
$('flowOpenReview').onclick=()=>{if(!enterInspect())open('inspect')};
function enterBudget(){if(!budgetRoom)return false;go('budget',false);point(budgetRoom.entry.x,budgetRoom.entry.z,Math.PI);return true}
$('budgetOpenSummary').onclick=()=>open('budget');
$('budgetOpenPayment').onclick=()=>open('budget','payment');
function enterInspect(){if(!inspectRoom)return false;go('inspect',false);point(inspectRoom.entry.x,inspectRoom.entry.z,Math.PI);return true}
function lookInspect(force=false){
 if(inspectLook||!inspectRoom||modalOpen())return false;
 leaveClose(false);inspectLook=true;pressed.clear();document.body.classList.add('inspect-look');
 $('inspectOverlay').hidden=false;$('inspectRoomActions').hidden=true;
 if(force||reducedView.matches)inspectBlend=1;
 $('inspectBack').focus({preventScroll:true});return true;
}
function leaveInspect(animate=true){
 if(!inspectLook&&!inspectBlend)return;
 inspectLook=false;pressed.clear();if(!animate||reducedView.matches)inspectBlend=0;
 $('inspectOverlay').hidden=true;document.body.classList.remove('inspect-look');
 if(animate&&inWalk)$('world').focus({preventScroll:true});
}
function rotateInspect(dir){
 if(!inspectLook||modalOpen())return;
 const a=inspectRoom.rotate(dir);$('inspectAngle').textContent='Поворот образца: '+a+'°';
}
$('inspectBack').onclick=()=>leaveInspect();
$('inspectLeft').onclick=()=>rotateInspect(-1);
$('inspectRight').onclick=()=>rotateInspect(1);
$('inspectOpenSample').onclick=()=>lookInspect();
$('inspectOpenCase').onclick=()=>open('inspect');
$('inspectOverlayCase').onclick=()=>open('inspect');
$('inspectOverlayDocs').onclick=()=>open('inspect','docs');
function goHall(){if($('panel').open)$('panel').close();point(16,3.3,0);$('prompt').classList.add('hidden')}
const pressed=new Set(), doorState={}, hinges={}, hotspots=[], barriers=[];
const obstacles=rooms.flatMap((r,i)=>{const a=G.sections[i],x=a.x+a.w/2,z=r.plane+r.into*5.9;return [
 [x,z,3.05,.94],[a.x+2.13,z-r.into*.35,2.48,.89],[a.x+a.w-1.1,z-r.into*.85,1.25,.54]
]});
function mk3d(){
 if(!window.BABYLON||!G)throw Error('Missing 3D engine');
 const B=window.BABYLON,canvas=$('world');
 if(!B.Engine.isSupported())throw Error('WebGL unavailable');
 engine=new B.Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true},true);
 engine.setHardwareScalingLevel(1/Math.min(devicePixelRatio||1,1.6));
 scene=new B.Scene(engine);scene.clearColor=new B.Color4(.69,.78,.77,1);scene.ambientColor=new B.Color3(.34,.32,.26);
 cam=new B.UniversalCamera('Пешеход',new B.Vector3(pos.x,1.63,pos.z),scene);cam.minZ=.065;cam.maxZ=160;cam.fov=1.02;scene.activeCamera=cam;
 const hemi=new B.HemisphericLight('Рассеянный свет',new B.Vector3(.12,1,.33),scene);hemi.intensity=.82;hemi.groundColor=new B.Color3(.33,.24,.15);
 const sun=new B.DirectionalLight('Дневной свет',new B.Vector3(-.44,-.84,.31),scene);sun.intensity=1.1;sun.diffuse=new B.Color3(1,.91,.74);
 const m=(n,h,opt={})=>{let a=new B.StandardMaterial(n,scene);a.diffuseColor=B.Color3.FromHexString(h);a.specularColor=new B.Color3(.15,.15,.15);if(opt.alpha!==undefined)a.alpha=opt.alpha;if(opt.em)a.emissiveColor=B.Color3.FromHexString(opt.em);return a};
 let plaster=m('Известковая штукатурка','#cec8b2'),trim=m('Тёмная бронза','#28332d'),bronze=m('Латунь','#987244'),wood=m('Орех','#633f27'),light=m('Светильники','#fff3cf',{em:'#ceb984'}),glass=m('Стекло','#8ab7bc',{alpha:.22}),stone=m('Тёплый пол','#827865'),roof=m('Потолок','#b9b8a6'),dark=m('Асфальт улицы','#535e54'),paper=m('Бумага','#f4ead0');
 function surface(material,path,u,v,tint){
  const tex=new B.Texture('materials/'+path+'.webp',scene);
  tex.uScale=u;tex.vScale=v;tex.anisotropicFilteringLevel=4;
  material.diffuseTexture=tex;
  if(tint)material.diffuseColor=B.Color3.FromHexString(tint);
  return material;
 }
 surface(plaster,'plaster',2.5,2,'#d9d3c0');surface(wood,'wood',1.55,1.4,'#baa080');
 surface(stone,'stone',7,3,'#c5ba9f');surface(roof,'plaster',6,4,'#e5dfcf');
 const wool=surface(m('Тактильный ковёр','#aa946a'),'fabric',4,3,'#b9a684');
 const olive=surface(m('Оливковая ткань','#6b754f'),'fabric',3,3,'#728258');
 const walnut=surface(m('Ореховые рейки','#714b31'),'wood',1,2,'#866447');

 const box=(name,x,y,z,w,h,d,mat)=>{if(Math.min(w,h,d)<.001)return null;let o=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene);o.position.set(x,y,z);o.material=mat;o.isPickable=false;return o};
 const addWall=(w,u,v,lo,hi,mt,t=w.t)=>w.axis==='x'?box('Стена',(u+v)/2,(lo+hi)/2,w.p,v-u,hi-lo,t,mt):box('Стена',w.p,(lo+hi)/2,(u+v)/2,t,hi-lo,v-u,mt);
 function solid(w,a,b){if(b>a+.01)barriers.push({axis:w.axis,p:w.p,a,b,t:w.t})}
 let occ=G.walls;
 for(const w of occ){let a=w.a, coll=w.a;
  for(const [u,v,k] of w.openings){
   addWall(w,a,u,0,3.28,plaster);
   if(k==='win'){
    addWall(w,u,v,0,.75,plaster);addWall(w,u,v,2.84,3.28,plaster);addWall(w,u+.027,v-.027,.79,2.80,glass,.04);
    addWall(w,u,v,.75,.80,trim,.12);addWall(w,u,v,2.79,2.84,trim,.12);
    for(let t=0,N=Math.ceil((v-u)/1.4);t<=N;t++){let p=u+t*(v-u)/N;addWall(w,p-.026,p+.026,.75,2.84,trim,.12)}
   }else{
    solid(w,coll,u);coll=v;
    addWall(w,u,v,2.42,3.28,plaster);addWall(w,u,u+.045,0,2.42,bronze,.15);addWall(w,v-.045,v,0,2.42,bronze,.15);addWall(w,u,v,2.36,2.42,bronze,.15);
   } a=v;
  }addWall(w,a,w.b,0,3.28,plaster);solid(w,coll,w.b)
 }
 box('Потолок',16,3.38,11,32.3,.23,22.3,roof);
 box('Основание',16,-.18,11,32.4,.32,22.4,trim);
 box('Холл',16,-.025,4.5,4,.05,9,stone);box('Галерея',16,-.025,11,32,.05,4,stone);
 box('Улица',16,-.36,12,85,.4,65,dark);
 for(let i=0;i<32;i++)for(let j=0;j<4;j++)if((i+j)%3===0)box('Шов',i+.5,.001,9+j+.5,.98,.002,.98,stone);
 box('Центральная полоса',16,.007,11,31.2,.014,.55,trim);
 box('Ковровая дорожка',16,.01,4.5,1.62,.02,8.38,wool);
 for(let z=1.1;z<8.7;z+=.22){
  box('Рейка холла',14.102,1.57,z,.048,3.10,.09,walnut);
  box('Рейка холла',17.898,1.57,z,.048,3.10,.09,walnut);
 }
 for(const x of [14.125,17.875]){
  box('Латунная нижняя кромка',x,.11,4.5,.05,.12,8.64,bronze);
  box('Тёплый отражённый свет',x,2.95,4.5,.062,.035,8.4,light);
 }
 for(let x=2;x<32;x+=4)box('Потолочная линия',x,3.19,11,2.0,.055,.095,light);
 for(let z=1.6;z<9;z+=2.2)box('Свет холла',16,3.19,z,.085,.053,1.25,light);
 function label(name,subtitle,bg,x,y,z,wide=2.1,height=.39,toward=1){
  const tex=new B.DynamicTexture(name,{width:1024,height:230},scene,true);
  const ctx=tex.getContext();ctx.fillStyle=bg;ctx.fillRect(0,0,1024,230);ctx.strokeStyle='#dec591';ctx.lineWidth=4;ctx.strokeRect(12,12,1000,206);
  ctx.textAlign='center';ctx.fillStyle='#f4ecda';ctx.font='bold 64px sans-serif';ctx.fillText(name,512,100,960);
  ctx.font='bold 25px sans-serif';ctx.fillStyle='#ead9ae';ctx.fillText(subtitle,512,168,940);tex.update();
  const mat=new B.StandardMaterial(name,scene);mat.diffuseTexture=tex;mat.emissiveTexture=tex;mat.disableLighting=true;mat.backFaceCulling=false;
  const o=B.MeshBuilder.CreatePlane(name,{width:wide,height,sideOrientation:B.Mesh.DOUBLESIDE},scene);
  o.position.set(x,y,z);o.rotation.y=toward===1?0:Math.PI;o.material=mat;o.isPickable=false;return o;
 }
 label('ЧЕТЫРЕ ВЕТКИ','БЕЗОПАСНОСТЬ · ПРОЦЕССЫ · ЭКОНОМИКА · ПРИЁМКА','#284238',16,2.35,12.84,4.4,.76,1);
 rooms.forEach((r,i)=>{
   doorState[r.id]=false;
   let hinge=new B.TransformNode('Петля '+r.id,scene);hinge.position.set(r.x-.82,0,r.plane);
   let leaf=box('Дверь '+r.id,0,0,0,1.62,2.33,.066,wood);leaf.parent=hinge;leaf.position.set(.81,1.175,0);
   const plate=box('Вставка двери',0,0,0,.98,1.57,.074,trim);plate.parent=hinge;plate.position.set(.83,1.39,0);
   const handle=box('Ручка',0,0,0,.17,.036,.18,bronze);handle.parent=hinge;handle.position.set(1.38,1.02,0);
   hinges[r.id]=hinge;
   label(r.name,r.short,r.color,r.x,2.79,r.plane-r.into*.12,2.88,.47,r.into);
   hotspots.push({x:r.x,z:r.plane,room:r,kind:'door'});
   if(i===0&&window.buildSafetyRoom){
    safetyRoom=window.buildSafetyRoom({B,scene,box,m,surface,label,wood,walnut,trim,bronze,paper,stone,olive,wool,light,sun,hemi,room:r,spots:hotspots});
    obstacles.splice(0,3,...safetyRoom.obstacles);
    return;
   }
   if(i===1&&window.buildFlowRoom&&safetyRoom?.finish){
    flowRoom=window.buildFlowRoom({B,scene,box,m,surface,label,light,trim,room:r,spots:hotspots,finish:safetyRoom.finish});
    flowRoom.update(state);obstacles.splice(safetyRoom.obstacles.length,3,...flowRoom.obstacles);
    return;
   }
   if(i===2&&window.buildBudgetRoom&&safetyRoom?.finish){
    budgetRoom=window.buildBudgetRoom({B,scene,box,m,surface,label,light,room:r,spots:hotspots,finish:safetyRoom.finish});
    budgetRoom.update(state);
    obstacles.splice(safetyRoom.obstacles.length+(flowRoom?.obstacles.length??3),3,...budgetRoom.obstacles);
    return;
   }
   if(i===3&&window.buildInspectRoom&&safetyRoom?.finish){
    inspectRoom=window.buildInspectRoom({B,scene,box,m,surface,label,light,room:r,spots:hotspots,finish:safetyRoom.finish});
    inspectRoom.update(state);
    obstacles.splice(safetyRoom.obstacles.length+(flowRoom?.obstacles.length??3)+(budgetRoom?.obstacles.length??3),3,...inspectRoom.obstacles);
    return;
   }
   const sect=G.sections[i],fl=m(r.id+'-floor',r.color);
   box(r.name,sect.x+sect.w/2,-.02,sect.y+sect.h/2,sect.w,.045,sect.h,fl);
   const x=sect.x+sect.w/2, z=r.plane+r.into*5.9;
   const seat=i===0?olive:fl;
   if(i===0){
    box('Металлическая аптечка',14.4,1.45,13.34,.40,.42,.235,trim);
    box('Красная станция пожарного оповещения',14.4,.96,13.29,.18,.24,.105,m('Пожарный красный','#a73b2f'));
    label('АПТЕЧКА','ПЕРВАЯ ПОМОЩЬ','#295f45',14.4,1.90,13.33,.66,.25,-1);
    label('Действия при ЧС','УЧЕБНЫЙ СТЕНД','#245a4b',12.65,1.80,13.14,1.70,.58,-1);
    label('Безопасность труда','УЧЕБНЫЙ СТЕНД','#36584a',5.2,1.80,13.12,1.76,.65,-1);
   }

   const woodTop=box('Стол · '+r.id,x,.78,z,3.05,.115,.94,wood);
   for(let a of [-1.32,1.32])for(let b of [-.36,.36]) box('Стойка стола',x+a,.37,z+b,.11,.74,.12,trim);
   box('Учебное дело № 001',x,.88,z-.05,.5,.086,.36,paper);
   box('Настольный линейный светильник',x+1.2,.94,z,.16,.32,.12,light);
   box('Шкаф '+r.id,sect.x+sect.w-1.1,1.02,z-r.into*.85,1.25,2.0,.54,wood);
   box('Диван · основание',sect.x+2.13,.25,z-r.into*.35,2.48,.43,.89,trim);
   box('Диван · сиденье',sect.x+2.13,.51,z-r.into*.38,2.2,.17,.73,seat);
   box('Диван · спинка',sect.x+2.13,.79,z+r.into*.04,2.44,.6,.2,seat);
   box('Ковёр',sect.x+2.3,.009,z-r.into*1.1,3.1,.015,2.4,wool);
   const bz=r.plane+r.into*8.94;
   label(r.name,'УЧЕБНОЕ ДЕЛО № 001',r.color,x,2.1,bz,4,.79,r.into);
   box('Линия потолка',x,3.19,z,4,.045,.11,light);
   hotspots.push({x,z:z-r.into*.54,room:r,kind:'desk'});
 });
 // Exterior is a neutral training landscape and contains no real workplace data.
 const ground=m('Дальний участок','#6b7658'),fac=m('Павильон','#a0a69a');
 for(let i=0;i<6;i++)if(!safetyRoom||i<1||i>2)box('Внешний павильон',-7+i*8,1.8,30+(i%2)*4,5.7,4,4,fac);
 for(let i=0;i<7;i++)box('Зелёный островок',-5+i*7,.02,25,4,.14,1.9,ground);
 sceneReady=true;point(16,3.3,0);
 engine.runRenderLoop(()=>{try{if(window.KonturTour?.isActive())return;tick(Math.min(engine.getDeltaTime()/1000,.045));scene.render()}catch(e){engine.stopRenderLoop();sceneReady=false;notice('3D недоступно. Все четыре раздела можно открыть из списка.');console.error(e)}});
 window.addEventListener('resize',()=>engine.resize());
}
function hitWall(x,z) {
 const R=.245;
 if(x<R||z<R||x>G.width-R||z>G.depth-R)return true;
 const block=barriers.some(w=> (w.axis==='x'?Math.abs(z-w.p)<R+w.t/2 && x>w.a-R && x<w.b+R:Math.abs(x-w.p)<R+w.t/2 && z>w.a-R && z<w.b+R));
 return block||safetyRoom?.collide(x,z,R)||flowRoom?.collide(x,z,R)||obstacles.some(([ox,oz,w,d])=>Math.abs(x-ox)<R+w/2&&Math.abs(z-oz)<R+d/2)||rooms.some(r=>!doorState[r.id]&&Math.abs(z-r.plane)<R+.04&&Math.abs(x-r.x)<.85+R);
}
function eligible(h){
 if(safetyRoom&&!safetyRoom.isVisible(h))return false;
 if(h.kind!=='door'&&h.room.id==='safety'&&(pos.z<13.20||pos.x>=16))return false;
 if(h.room.id==='inspect'&&h.kind!=='door'&&(pos.z>=8.85||pos.x<=18.1))return false;
 if(h.room.id==='budget'&&h.kind!=='door'&&(pos.z>=8.85||pos.x>=14.00))return false;
 if(h.room.id==='flow'&&h.kind!=='door'){
  if(pos.z<13.20||pos.x<=16)return false;
  if(flowRoom&&!flowRoom.visible(h))return false;
 }
 return true;
}
function nearest(){
 const points=hotspots.filter(eligible).map(h=>{
  let dx=h.x-pos.x,dz=h.z-pos.z,ds=Math.hypot(dx,dz);
  const facing=(Math.sin(pos.yaw)*dx+Math.cos(pos.yaw)*dz)/Math.max(.01,ds);
  return {...h,ds,facing};
 });
 return points.filter(h=>h.ds<(h.kind==='door'?2.15:h.kind.startsWith('shelf')?2.16:2.45)&&h.facing>.51)
  .sort((a,b)=>((1-a.facing)*1.75+a.ds)-((1-b.facing)*1.75+b.ds))[0];
}
function nearCabinet(){
 const c=safetyRoom?.anchor;
 if(!c||!inWalk||!cam)return false;
 const x=c.x-pos.x,z=c.face-pos.z;
 return z>.55&&z<2.85&&Math.abs(x)<1.7&&Math.sin(pos.yaw)*x+Math.cos(pos.yaw)*z>.30;
}
function nearDesk(){
 const d=safetyRoom?.desk;
 if(!d||!inWalk||!cam)return false;
 const x=d.x-pos.x,z=d.z-pos.z;
 return z>.81&&z<3.05&&Math.abs(x)<2.15&&Math.sin(pos.yaw)*x+Math.cos(pos.yaw)*z>.30;
}
function enterClose(force=false,target='cabinet'){
 if(closeView||!safetyRoom||modalOpen()||(!force&&!(target==='desk'?nearDesk():nearCabinet())))return false;
 closeTarget=target;
 if(target==='cabinet')safetyRoom.open();
 pressed.clear();closeView=true;
 document.body.classList.add('cabinet-close-up');
 document.body.classList.toggle('desk-close-up',target==='desk');
 $(target==='desk'?'deskCloseUp':'closeUp').hidden=false;$('lookClose').hidden=true;
 if(force||reducedView.matches)closeBlend=1;
 const section=$(target==='desk'?'deskCloseUp':'closeUp').querySelector('button');
 requestAnimationFrame(()=>{if(closeView&&!modalOpen())section.focus({preventScroll:true})});
 return true;
}
function leaveClose(animate=true){
 if(!closeView&&!closeBlend)return;
 const focusRoot=$(closeTarget==='desk'?'deskCloseUp':'closeUp');
 const focused=focusRoot.contains(document.activeElement);
 closeView=false;if(!animate||reducedView.matches)closeBlend=0;
 focusRoot.hidden=true;document.body.classList.remove('cabinet-close-up','desk-close-up');
 clearTimeout(deskTimer);safetyRoom?.selectDesk(null);
 pressed.clear();
 if(focused&&animate&&inWalk)$('world').focus({preventScroll:true});
}
let deskTimer;
function cabinetDocument(kind,code){
 if(!closeView||modalOpen())return;
 const desk=closeTarget==='desk';
 if(!(desk?['book','journal','screen']:['shelfJournal','shelfCase','shelfRegistry']).includes(kind))return;
 if(desk){
  clearTimeout(deskTimer);safetyRoom.selectDesk(kind);
  if(kind!=='screen'&&!reducedView.matches){
   deskTimer=setTimeout(()=>{if(closeView&&closeTarget==='desk'&&!modalOpen())window.KonturTour?.useObject('safety',kind,code)},240);
   return;
  }
 }
 window.KonturTour?.useObject('safety',kind,code);
}
$('lookClose').onclick=()=>enterClose(false,nearCabinet()?'cabinet':'desk');
const closeLabel=$('closeLabel');
$('deskCloseUpBack').onclick=()=>leaveClose();
document.querySelectorAll('[data-desk-document]').forEach(btn=>btn.onclick=()=>cabinetDocument(btn.dataset.deskDocument));
$('closeUpBack').onclick=()=>leaveClose();
document.querySelectorAll('[data-close-document]').forEach(btn=>btn.onclick=()=>cabinetDocument(btn.dataset.closeDocument));
// A search box can otherwise consume Escape before the dialog closes.
for(const id of ['panel','journalDialog','registryDialog','deskBook']){
 $(id).addEventListener('close',()=>{
  if(closeView&&closeTarget==='desk'){safetyRoom?.selectDesk(null);$('world').focus({preventScroll:true})}
 });
 $(id).addEventListener('keydown',event=>{
  if(!closeView||event.code!=='Escape')return;
  event.preventDefault();event.stopPropagation();event.currentTarget.close();
 },true);
}

function activate(h){
 if(!h||modalOpen()||!eligible(h))return;
 if(closeView){cabinetDocument(h.kind,h.code);return}
 if(h.kind==='door'){
  if(!doorState[h.room.id])doorState[h.room.id]=true;
  else if(h.room.id!=='safety')point(h.room.x,h.room.plane+h.room.into*1.28,h.room.into===1?0:Math.PI);
  return;
 }
 if(h.kind==='cabinet'){safetyRoom.toggle();return}
 if(h.kind==='inspectSample'){lookInspect();return}
 if(h.kind==='inspectCase'||h.kind==='inspectDocs'){pressed.clear();open('inspect',h.kind==='inspectDocs'?'docs':'summary');return}
 if(h.kind==='flowCabinet'){flowRoom.toggle();return}
 if(h.kind==='flowCase'){pressed.clear();open('flow');return}
 if(h.kind==='budgetSummary'||h.kind==='budgetPayment'){pressed.clear();open('budget',h.kind==='budgetPayment'?'payment':'summary');return}
 if(h.kind==='desk'){open(h.room.id);return}
 pressed.clear();window.KonturTour?.useObject(h.room.id,h.kind,h.code);
}
function interact(){if(!inWalk){walk();return}activate(nearest())}
function tick(dt){
 rooms.forEach(r=>{const h=hinges[r.id];if(h){let to=doorState[r.id]?-r.into*1.29:0;h.rotation.y+=(to-h.rotation.y)*Math.min(1,dt*10)}});
 safetyRoom?.tick(dt);flowRoom?.tick(dt);inspectRoom?.tick(dt);
 if(inWalk&&!modalOpen()&&!closeView&&!inspectLook&&closeBlend<.01&&inspectBlend<.01){
  let f=+(pressed.has('KeyW')||pressed.has('ArrowUp'))-+(pressed.has('KeyS')||pressed.has('ArrowDown'));
  let s=+(pressed.has('KeyD')||pressed.has('ArrowRight'))-+(pressed.has('KeyA')||pressed.has('ArrowLeft'));
  let n=Math.hypot(f,s)||1,k=2.75*dt/n;
  let x=pos.x+k*(Math.sin(pos.yaw)*f+Math.cos(pos.yaw)*s),z=pos.z+k*(Math.cos(pos.yaw)*f-Math.sin(pos.yaw)*s);
  if(!hitWall(x,pos.z))pos.x=x;if(!hitWall(pos.x,z))pos.z=z;
  let p=nearest();
  const cabNear=nearCabinet(), closeNear=cabNear||nearDesk();$('lookClose').hidden=!closeNear;
  closeLabel.textContent=cabNear?'Рассмотреть шкаф':'Рассмотреть стол';
  $('lookClose').setAttribute('aria-controls',cabNear?'closeUp':'deskCloseUp');$('act').hidden=!p;
  if(p){$('promptLabel').textContent=p.caption||(p.kind==='desk'?'Открыть дело № 001':doorState[p.room.id]?'Войти · '+p.room.name:'Открыть · '+p.room.name);$('prompt').classList.remove('hidden');}
  else $('prompt').classList.toggle('hidden',!closeNear);
 }else $('prompt').classList.add('hidden');
 const inSafety=!!safetyRoom&&inWalk&&pos.z>13.14&&pos.x<15.9;
 document.body.classList.toggle('walk-safety',inSafety);
 const inFlow=!!flowRoom&&inWalk&&pos.z>13.14&&pos.x>16.12;
 document.body.classList.toggle('walk-flow',inFlow);
 $('flowRoomActions').hidden=!inFlow||modalOpen();
 const inBudget=!!budgetRoom&&inWalk&&pos.z<8.86&&pos.x<13.90;
 document.body.classList.toggle('walk-budget',inBudget);
 $('budgetRoomActions').hidden=!inBudget||modalOpen();
 const inInspect=!!inspectRoom&&inWalk&&pos.z<8.86&&pos.x>18.10;
 document.body.classList.toggle('walk-inspect',inInspect);
 $('inspectRoomActions').hidden=!inInspect||modalOpen()||inspectLook;
 const hasSections=inSafety||inFlow||inBudget||inInspect;
 if($('walkingSections').hidden===hasSections){
  $('walkingSections').hidden=!hasSections;
  if(!hasSections){document.body.classList.remove('sections-open');$('walkingSections').setAttribute('aria-expanded','false')}
 }
 if(cam){
  const aim=inspectLook?1:0;
  if(reducedView.matches)inspectBlend=aim;
  else if(inspectBlend!==aim){
   inspectBlend+=(aim-inspectBlend)*Math.min(1,dt*8.4);
   if(Math.abs(aim-inspectBlend)<.009)inspectBlend=aim;
  }
  if(inspectBlend>0&&inspectRoom){
   const a=inspectBlend, p=inspectRoom.close, ratio=engine.getAspectRatio(cam),dist=ratio<.8?2.21:1.69;
   const lerp=(u,v)=>u+(v-u)*a;
   cam.position.set(lerp(pos.x,p.x),lerp(1.63,1.56),lerp(pos.z,p.z+dist));
   const d=Math.PI-pos.yaw;
   cam.rotation.set(lerp(pos.pitch,.117),pos.yaw+Math.atan2(Math.sin(d),Math.cos(d))*a,0);
   cam.fov=lerp(1.02,ratio<.8?1.25:.93);
   return;
  }
  const to=closeView?1:0;
  if(reducedView.matches)closeBlend=to;
  else if(closeBlend!==to){
   closeBlend+=(to-closeBlend)*Math.min(1,dt*8.4);
   if(Math.abs(to-closeBlend)<.009)closeBlend=to;
  }
  if(closeBlend>0&&safetyRoom){
   const a=closeBlend,lerp=(u,v)=>u+(v-u)*a;
   if(closeTarget==='desk'){
    const d=safetyRoom.desk, ratio=engine.getAspectRatio(cam);
    const lens=ratio<1?1.16+Math.min(.38,(1-ratio)*.71):1.16;
    const dist=Math.max(2.10,Math.min(4.72,2.02/(Math.max(.43,ratio)*Math.tan(lens/2))+.12));
    cam.position.set(lerp(pos.x,d.x),lerp(1.63,1.72),lerp(pos.z,d.z-dist));
    cam.rotation.set(lerp(pos.pitch,Math.atan2(.57,dist)),pos.yaw+Math.atan2(-Math.sin(pos.yaw),Math.cos(pos.yaw))*a,0);
    cam.fov=lerp(1.02,lens);
   }else{
   const c=safetyRoom.anchor;
   const ratio=engine.getAspectRatio(cam);
   const d=Math.max(1.65,Math.min(3.0,1.37/(Math.max(.54,ratio)*Math.tan(.54))));
   cam.position.set(lerp(pos.x,c.x),lerp(1.63,1.43),lerp(pos.z,c.face-d));
   cam.rotation.set(lerp(pos.pitch,.055),pos.yaw+Math.atan2(-Math.sin(pos.yaw),Math.cos(pos.yaw))*a,0);
   cam.fov=lerp(1.02,1.08);
   }
  }else{cam.position.set(pos.x,1.63,pos.z);cam.rotation.set(pos.pitch,pos.yaw,0);cam.fov=1.02;}
 }
}
$('act').onclick=interact;
$('walkingSections').onclick=()=>{
 const expanded=document.body.classList.toggle('sections-open');
 $('walkingSections').setAttribute('aria-expanded',String(expanded));
};
const mov=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
window.addEventListener('keydown',e=>{
 if(!inWalk||modalOpen()||e.ctrlKey||e.altKey||e.metaKey)return;
 if(inspectLook){
  if(e.code==='Escape'){e.preventDefault();leaveInspect()}
  else if(!e.repeat&&['ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();rotateInspect(e.code==='ArrowLeft'?-1:1)}
  return;
 }
 if(closeView){
  if(e.code==='Escape'||e.code==='KeyF'&&!e.repeat){e.preventDefault();leaveClose()}
  else if(!e.repeat&&['Digit1','Digit2','Digit3'].includes(e.code)){e.preventDefault();cabinetDocument((closeTarget==='desk'?['book','journal','screen']:['shelfJournal','shelfCase','shelfRegistry'])[Number(e.code.slice(-1))-1])}
  return;
 }
 if(mov.has(e.code)){e.preventDefault();pressed.add(e.code)}
 if(e.code==='KeyE'&&!e.repeat){e.preventDefault();interact()}
 if(e.code==='KeyF'&&!e.repeat&&(nearCabinet()||nearDesk())){e.preventDefault();enterClose(false,nearCabinet()?'cabinet':'desk')}
});
window.addEventListener('keyup',e=>pressed.delete(e.code));
window.addEventListener('blur',()=>pressed.clear());
let drag=null;let touchMode=matchMedia('(any-pointer:coarse)').matches;
const v=$('world');
v.addEventListener('pointerdown',ev=>{if(ev.pointerType==='touch'){touchMode=true;if(sceneReady)$('touch').classList.remove('hidden')}if(!inWalk)walk();drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,moved:false};v.setPointerCapture(ev.pointerId);v.focus()});
v.addEventListener('pointermove',ev=>{if(!drag||drag.id!==ev.pointerId)return;if(!drag.moved&&Math.hypot(ev.clientX-drag.x0,ev.clientY-drag.y0)<5)return;drag.moved=true;if(closeView||closeBlend>0||inspectLook||inspectBlend>0)return;pos.yaw+=(ev.clientX-drag.x)*.0052;pos.pitch=Math.max(-1.02,Math.min(1.02,pos.pitch+(ev.clientY-drag.y)*.004));drag.x=ev.clientX;drag.y=ev.clientY});
v.addEventListener('pointerup',ev=>{
 if(!drag||drag.moved||!scene||!inWalk||modalOpen())return;
 const bounds=v.getBoundingClientRect();
 const hit=scene.pick(ev.clientX-bounds.left,ev.clientY-bounds.top,m=>m.isPickable, false,cam);
 const target=hit?.pickedMesh?.metadata?.kontur;
 if(target&&inspectLook){
  if(target.kind==='inspectSample')rotateInspect(1);
  else if(target.kind==='inspectCase'||target.kind==='inspectDocs')open('inspect',target.kind==='inspectDocs'?'docs':'summary');
  return;
 }
 if(target&&closeView){cabinetDocument(target.kind,target.code);return}
 if(target&&hit.distance<2.8&&Math.hypot(pos.x-target.x,pos.z-target.z)<2.65)activate(target);
});
v.addEventListener('lostpointercapture',()=>drag=null);
document.querySelectorAll('[data-key]').forEach(btn=>{const k=btn.dataset.key;btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);pressed.add(k)};btn.onlostpointercapture=()=>pressed.delete(k)});
function touchLabel(){$('controls').textContent=touchMode?'Стрелки · свайп · кнопка у двери':'WASD / стрелки · перетаскивание · E открыть'}
touchLabel();
$('touchToggle').onclick=()=>{if(!sceneReady)return;touchMode=!touchMode;if(!inWalk)walk();$('touch').classList.toggle('hidden',!touchMode);$('touchToggle').setAttribute('aria-pressed',String(touchMode));touchLabel()};

function software3d(){
 const cv=$('world'),ctx=cv.getContext('2d',{alpha:false});
 const tiles={};
 for(const n of ['plaster','wood','stone','fabric']){const im=new Image();im.src='materials/'+n+'.webp';tiles[n]=im}

 if(!ctx)throw Error('Canvas 2D unavailable');
 const segs=[];
 function s(axis,p,a,b,h,color,kind='wall'){if(b-a>.001)segs.push({axis,p,a,b,h,color,kind});}
 function rgb(h){return h.match(/.{2}/g).map(x=>parseInt(x,16))}
 const colors={wall:rgb('a49579'),accent:rgb('6e5740'),glass:rgb('8ba79c'),door:rgb('5b4731'),wood:rgb('875e3d'),sofa:rgb('345647'),filing:rgb('3e5750')};
 for(const w of G.walls){
  let last=w.a,coll=w.a;
  for(const [u,v,k] of w.openings){
   s(w.axis,w.p,last,u,3.3,colors.wall);
   if(k==='win'){s(w.axis,w.p,u,v,3.3,colors.glass,'glass');}
   else {if(u>coll)barriers.push({axis:w.axis,p:w.p,a:coll,b:u,t:w.t});coll=v;}
   last=v;
  }
  s(w.axis,w.p,last,w.b,3.3,colors.wall);
  if(w.b>coll)barriers.push({axis:w.axis,p:w.p,a:coll,b:w.b,t:w.t});
 }
 function cub(x,z,w,d,h,color){
  s('x',z-d/2,x-w/2,x+w/2,h,color,'prop');s('x',z+d/2,x-w/2,x+w/2,h,color,'prop');
  s('y',x-w/2,z-d/2,z+d/2,h,color,'prop');s('y',x+w/2,z-d/2,z+d/2,h,color,'prop');
 }
 rooms.forEach((r,i)=>{
  doorState[r.id]=false;
  const R=G.sections[i],x=R.x+R.w/2,z=r.plane+r.into*5.9;
  hotspots.push({x:r.x,z:r.plane,room:r,kind:'door'},{x,z:z-r.into*.54,room:r,kind:'desk'});
  cub(x,z,3.05,.94,.8,colors.wood);
  cub(R.x+2.13,z-r.into*.35,2.48,.89,.96,colors.sofa);
  cub(R.x+R.w-1.1,z-r.into*.85,1.25,.54,2.05,colors.filing);
 });
 sceneReady=true;point(16,3.3,0);document.body.dataset.engine='canvas';
 function resize(){const w=Math.max(280,cv.clientWidth),h=Math.max(260,cv.clientHeight);const k=Math.min(1,950/w);cv.width=Math.round(w*k);cv.height=Math.round(h*k)}
 resize();window.addEventListener('resize',resize);
 function draw(){
  const W=cv.width,H=cv.height;const horizon=H*.5-pos.pitch*H*.72,eye=1.63,fx=W*.83,dx=Math.sin(pos.yaw),dz=Math.cos(pos.yaw),rx=Math.cos(pos.yaw),rz=-Math.sin(pos.yaw);
  const active=segs.concat(rooms.filter(r=>!doorState[r.id]).map(r=>({axis:'x',p:r.plane,a:r.x-.83,b:r.x+.83,h:2.34,color:colors.door,kind:'door'})));
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#706d58');sky.addColorStop(.48,'#cac0a4');sky.addColorStop(.52,'#a39b7f');sky.addColorStop(1,'#44392e');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  const depth=[];
  for(let i=0;i<W;i+=2){
   const xp=(i-W/2)/fx,vx=dx+rx*xp,vz=dz+rz*xp;
   const ix=Math.abs(vx)<.000001?1e8:1/vx,iz=Math.abs(vz)<.000001?1e8:1/vz;
   let best=150,wall=null,u=0, prop=null, pt=150,pu=0;
   for(let j=0;j<active.length;j++){
    const q=active[j],is=q.axis==='x';const t=is?(q.p-pos.z)*iz:(q.p-pos.x)*ix;
    if(t<=.03||t>=(q.kind==='prop'?pt:best))continue;
    const along=is?pos.x+t*vx:pos.z+t*vz;
    if(along>=q.a&&along<=q.b){
     if(q.kind==='prop'){pt=t;prop=q;pu=along-q.a}
     else{best=t;wall=q;u=along-q.a}
    }
   }
   depth[i]=depth[i+1]=best;
   function paint(o,d,a){
    if(!o)return;
    const T=horizon-(o.h-eye)*fx/d,D=horizon+eye*fx/d, tex=1-Math.pow(.5+.5*Math.sin(a*11.4),10)*.08;
    const k=Math.max(.30,1/(1+d*.042))*(o.axis==='x'?1:.89)*tex;
    const rgb=(v=1)=>'rgb('+o.color.map(n=>Math.round(n*k*v)).join(',')+')';
    ctx.fillStyle=rgb();ctx.fillRect(i,T,2,D-T);
    const choice=o.kind==='door'?'wood':o.kind==='prop'?'fabric':o.kind==='wall'?'plaster':null;
    const tx=choice&&tiles[choice];
    if(tx&&tx.complete&&tx.naturalWidth&&D>T){
     const u=((a*.64)%1)*tx.naturalWidth;
     ctx.globalAlpha=o.kind==='door'?.48:o.kind==='prop'?.33:.24;
     const top=Math.max(0,T),end=Math.min(H,D), len=end-top;
     if(len>0)ctx.drawImage(tx,Math.max(0,Math.min(tx.naturalWidth-1,u)),(top-T)/(D-T)*tx.naturalHeight,1,len/(D-T)*tx.naturalHeight,i,top,2,len);
     ctx.globalAlpha=1;
    }
    if(o.kind==='glass'){
     ctx.fillStyle=rgb(.64);ctx.fillRect(i,T,2,(D-T)*.22);ctx.fillRect(i,D-(D-T)*.18,2,(D-T)*.18);
     if(a%1.2<.035){ctx.fillStyle='#4d5c50';ctx.fillRect(i,T+(D-T)*.22,2,(D-T)*.6)}
     else {ctx.fillStyle='#c7cfac42';ctx.fillRect(i,T+(D-T)*.23,2,(D-T)*.59)}
    }else if(o.kind==='wall'){
     ctx.fillStyle=rgb(.65);ctx.fillRect(i,D-.1*fx/d,2,.10*fx/d);
     ctx.fillStyle=rgb(1.15);ctx.fillRect(i,T,2,.05*fx/d)
    }else if(o.kind==='prop'){
     ctx.fillStyle=rgb(1.23);ctx.fillRect(i,T,2,Math.max(2,.05*fx/d));
    }
   }
   paint(wall,best,u); if(pt<best)paint(prop,pt,pu);
  }
  const labels=rooms.map(r=>{
   const z=r.plane-r.into*.11,x=r.x,vx=x-pos.x,vz=z-pos.z;
   return {r,m:vx*dx+vz*dz,u:vx*rx+vz*rz};
  }).filter(v=>v.m>1.3&&v.m<24).sort((a,b)=>b.m-a.m);
  for(const t of labels){
   const X=W/2+t.u*fx/t.m,Y=horizon-(2.67-eye)*fx/t.m;
   if(X<0||X>W||Y<0||depth[Math.round(X)]<t.m-.23)continue;
   const fs=Math.max(9,Math.min(24,155/t.m));
   ctx.font='600 '+fs+'px system-ui';const wide=ctx.measureText(t.r.name).width+fs*1.5;
   ctx.fillStyle=t.r.color;ctx.fillRect(X-wide/2,Y-fs*.85,wide,fs*1.35);
   ctx.strokeStyle='#bf9d69';ctx.strokeRect(X-wide/2,Y-fs*.85,wide,fs*1.35);
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff5df';ctx.fillText(t.r.name,X,Y-fs*.14);
  }
 }
 let prev=performance.now();
 function frame(now){if(!window.KonturTour?.isActive()){tick(Math.min((now-prev)/1000,.042));draw()}prev=now;requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}


try{mk3d();document.body.dataset.engine='webgl'}catch(err){console.warn('WebGL scene unavailable',err);try{software3d()}catch(err2){notice('3D недоступно на этом устройстве. Откройте любой раздел из списка.');$('enter').textContent='Перейти к разделам';console.warn(err2.message)}}
window.DemoWork={open,walk,canEnterSafety:()=>!!safetyRoom,canEnterFlow:()=>!!flowRoom,enterFlow,canEnterBudget:()=>!!budgetRoom,enterBudget,canEnterInspect:()=>!!inspectRoom,enterInspect,showInspect:()=>enterInspect()&&lookInspect(true),enterSafety:()=>{if(!safetyRoom)return false;go('safety',false);return true},showCabinet:()=>{if(!safetyRoom)return false;go('safety',false);const c=safetyRoom.anchor;point(c.x,c.face-2.28,0);return enterClose(true)},showDesk:()=>{if(!safetyRoom)return false;go('safety',false);const d=safetyRoom.desk;point(d.x,d.z-2.24,0);return enterClose(true,'desk')},closeTarget:()=>closeView?closeTarget:null,isWalking:()=>inWalk,history:()=>state.history.map(x=>x.label)};
})();

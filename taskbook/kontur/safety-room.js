(()=>{"use strict";
window.buildSafetyRoom=({B,scene,box,m,surface,label,wood,walnut,trim,bronze,paper,stone,olive,wool,light,sun,hemi,room,spots})=>{
 const x=8.4,z=18.2;
 const first=scene.meshes.length;
 const F=window.konturSafetyFinish({B,scene,m,box});
 const {enamel:forest,paint:edge,anod:black,walnut:darkw,oak:floor,rug,leather,linen,brass,concrete}=F;
 const walnutFine=surface(m('Внутренние панели · шпон','#8c7356'),'wood',1.8,1.15,'#907455');
 const red=F.tint('Переплёт · глина','#915140',25,.12),white=F.tint('Бумага · слоновая кость','#e8ddc5',12,.06);
 const moss=F.tint('Грунт','#5a5140',10,.04),leaf=F.tint('Листья фикуса','#546c44',40,.19);
 const cush=F.hide, muted=surface(F.tint('Декоративная подушка','#c3a885',20,.09),'fabric',2.2,2.2,'#c4af90');
 const b=box;
 const bevel=(name,x,y,z,w,h,d,mat,r=.025)=>F.bevel(name,x,y,z,w,h,d,mat,r);
 const px=12.05,pz=20.94,face=pz-.435;
 const floorTop=B.MeshBuilder.CreateGround('Дубовый пол',{width:15.82,height:8.82},scene);floorTop.position.set(8,.004,17.5);floorTop.material=floor;floorTop.isPickable=false;
 const seams=[];
 const p3=(x,z)=>new B.Vector3(x,.006,z);
 for(let i=1;i<61;i++){
  const x=.09+i*.259, z0=13.11, z1=21.9;
  seams.push([p3(x,z0),p3(x,z1)]);
  for(let zz=z0+((i*17)%19)*.096+.11;zz<z1;zz+=1.94)seams.push([p3(x-.259,zz),p3(x,zz)]);
 }
 const seamsMesh=B.MeshBuilder.CreateLineSystem('Стыки дубовых досок',{lines:seams},scene);
 seamsMesh.color=new B.Color3(.21,.16,.110);seamsMesh.alpha=.27;seamsMesh.isPickable=false;
 const ceilingMat=F.tint('Штукатурка · тёплый белый','#eee9df',7,.03);
 ceilingMat.emissiveColor=new B.Color3(.075,.072,.067);
 b('Кабинет · светлый потолок',8,3.275,17.5,15.78,.024,8.78,ceilingMat);
 for(const zz of [14.1,16.1,18.1,20.1]){
  b('Теневой шов потолка',8,3.261,zz,15.52,.008,.018,walnutFine);
 }
 for(const xx of [1.1,14.9]){
  b('Скрытая подсветка · узкая линия',xx,3.221,17.5,.029,.018,8.6,light);
 }
 b('Кабинет · боковая стена',15.89,1.64,17.5,.026,3.26,8.76,concrete);
 b('Кабинет · панель под окнами',8,.375,21.816,15.66,.748,.043,concrete);
 b('Плинтус',8,.08,21.81,15.8,.16,.043,walnut);
 b('Плинтус',.19,.08,17.5,.04,.16,8.7,walnut);
 b('Плинтус',15.86,.08,17.5,.04,.16,8.7,walnut);
 b('Фриз',8,2.99,21.78,15.6,.09,.15,walnut);
 b('Ковёр под рабочим столом',8.1,.012,17.51,5.65,.014,3.65,rug);

 b('Ковёр в зоне отдыха',3.12,.012,19.38,3.82,.019,3.55,wool);
 // Low lounge seating and a layered architectural wall.
 bevel('Диван · основание',2.87,.248,20.52,3.1,.27,.98,cush,.11);
 for(const xx of [1.46,4.27])for(const zz of [20.13,20.91])bevel('Диван · ножка',xx,.115,zz,.13,.23,.13,walnutFine,.012);
 bevel('Диван · спинка',2.87,.76,20.92,3.20,.69,.28,cush,.13);
 for(const xx of [1.41,4.33])bevel('Диван · подлокотник',xx,.61,20.49,.29,.46,1.06,cush,.13);
 for(const xx of [1.95,2.87,3.79]){
  bevel('Диван · подушка сиденья',xx,.442,20.48,.886,.17,.77,cush,.075);
  const pillow=bevel('Диван · подушка спинки',xx,.78,20.72,.86,.48,.20,cush,.095);pillow.rotation.x=-.12;
 }
 const cushion=bevel('Диван · валик с фактурой',1.69,.67,20.42,.38,.37,.20,muted,.095);cushion.rotation.set(-.26,.21,-.24);
 bevel('Журнальный стол · столешница',3.1,.51,18.85,1.53,.085,.76,darkw,.036);
 for(const xx of [2.52,3.68])for(const zz of [18.59,19.11])b('Журнальный стол · опора',xx,.25,zz,.07,.5,.07,trim);
 b('Книга в зоне отдыха',2.79,.58,18.82,.32,.05,.24,linen);
 for(let xx=5.18;xx<=8.02;xx+=.12)b('Рейка в кабинете',xx,1.48,21.62,.065,2.9,.105,walnut);
 b('Рамка стенда',6.58,1.88,21.48,2.36,.69,.10,walnut);
 label('ОХРАНА ТРУДА','ДОПУСК · РИСКИ · ЖУРНАЛЫ','#173b33',6.58,1.88,21.417,2.28,.61,1);
 // Desk objects are independently clickable, while standing next to them.
 bevel('Стол · столешница',x,.82,z,3.95,.105,1.24,darkw,.034);
 b('Стол · экран',x,.46,z+.51,3.8,.57,.07,walnut);
 for(const xx of [x-1.80,x+1.80])for(const zz of [z-.46,z+.46])b('Стол · опора',xx,.39,zz,.105,.78,.12,trim);
 bevel('Стол · настольный коврик',x+.1,.878,z-.11,1.52,.015,.67,leather,.006);
 b('Стол · окантовка',x,.782,z-.602,3.86,.018,.015,brass);
 const hot=(dx,dz,caption,kind)=>{const o={x:dx,z:dz,caption,kind,room};spots.push(o);return o};
 const pick=(asset,h)=>{asset.isPickable=true;asset.metadata={kontur:h};return asset};
 const book=hot(x-1.16,z-.33,'Книга · меры безопасности','book');
 const journal=hot(x-.18,z-.39,'Журнал на столе','journal');
 const screen=hot(x+1.11,z+.09,'Монитор · открыть дело','screen');
 const volumes=[];let deskSelected=null;
 function volume(name,xx,zz,c,h){
  pick(bevel(name,xx,.923,zz,.55,.083,.40,c,.016),h);
  pick(bevel(name+' · страницы',xx,.925,zz-.01,.506,.057,.387,white,.013),h);
  const pivot=new B.TransformNode(name+' · переплёт',scene);pivot.position.set(xx-.273,.970,zz);
  const cover=pick(bevel(name+' · обложка',0,0,0,.55,.014,.401,c,.006),h);
  cover.parent=pivot;cover.position.set(.273,0,0);
  volumes.push([pivot,h.kind]);
  const pageTex=F.tx(name+' · печатная страница',512,(q,n)=>{
   q.fillStyle='#f2e6cb';q.fillRect(0,0,n,n);
   q.fillStyle='#3b5044';q.font='700 34px Georgia';q.fillText(name==='Книга'?'Меры безопасности':'Журнал проверок',37,75,438);
   q.fillStyle='#958261';q.fillRect(37,104,435,3);
   if(name==='Журнал'){for(let i=0;i<4;i++)q.fillRect(37+i*143,132,2,294);}
   for(let i=0;i<10;i++){q.fillStyle=i%3===0?'#9a8a71':'#c2af8a';q.fillRect(38,135+i*29,name==='Журнал'?433:410-(i*33)%124,2);}
   q.font='600 17px system-ui';q.fillText('КОНТУР  ·  01',37,474);
  });
  const pg=B.MeshBuilder.CreateGround(name+' · разворот',{width:.492,height:.373},scene);
  pg.position.set(xx,.956,zz);const pgMat=F.tint(name+' · лист','#f4ead7',8,.02);pgMat.diffuseTexture=pageTex;pg.material=pgMat;pick(pg,h);
  const ink=F.tx(name+' · обложка',512,(ctx,n)=>{
   ctx.fillStyle=c===forest?'#293b33':'#713e33';ctx.fillRect(0,0,n,n);
   ctx.lineWidth=4;ctx.strokeStyle='#b79a65';ctx.strokeRect(26,25,460,462);
   ctx.lineWidth=1.5;ctx.strokeRect(38,37,436,438);
   ctx.fillStyle='#e7cf9f';ctx.textAlign='center';ctx.font='700 58px serif';ctx.fillText(name.toUpperCase(),256,210,392);
   ctx.font='500 24px sans-serif';ctx.fillText(c===forest?'МЕРЫ БЕЗОПАСНОСТИ':'УЧЕБНЫЕ ЗАПИСИ',256,284);
   ctx.fillStyle='#b99d6d';ctx.fillRect(212,333,88,3);ctx.font='500 18px sans-serif';ctx.fillText('КОНТУР · 01',256,403);
  });
  const top=B.MeshBuilder.CreateGround(name+' · тиснение',{width:.50,height:.36},scene);
  top.parent=pivot;top.position.set(.273,.009,0);const coverM=F.tint(name+' · фольга','#ede0ce',28,.08);coverM.diffuseTexture=ink;top.material=coverM;pick(top,h);
  return cover;
 }
 volume('Книга',book.x,book.z,forest,book);
 volume('Журнал',journal.x,journal.z,red,journal);
 b('Подставка',screen.x,.906,z+.33,.48,.045,.34,black);
 b('Стойка монитора',screen.x,1.12,z+.38,.065,.43,.072,trim);
 pick(bevel('Монитор',screen.x,1.44,z+.32,.95,.55,.076,black,.035),screen);
 pick(bevel('Клавиатура',screen.x,.902,z-.17,.70,.035,.24,black,.014),screen);
 const keys=F.tx('Клавиши монитора',512,(c,n)=>{
  c.fillStyle='#242829';c.fillRect(0,0,n,n);
  for(let j=0;j<5;j++)for(let i=0;i<14;i++){c.fillStyle=(i+j)%7===0?'#454b49':'#363b3a';c.fillRect(12+i*35,16+j*98,29,77);c.fillStyle='#a4a69c';c.fillRect(19+i*35,32+j*98,7,9)}
 });
 const keymat=F.tint('Рельеф клавиш','#c9cac0',25,.07);keymat.diffuseTexture=keys;
 const keytop=B.MeshBuilder.CreateGround('Панель клавиш',{width:.66,height:.209},scene);keytop.position.set(screen.x,.922,z-.17);keytop.material=keymat;pick(keytop,screen);
 const screenTex=F.tx('Экран · карточка учебного дела',1024,(c,n)=>{
  c.fillStyle='#19221f';c.fillRect(0,0,n,n);
  c.fillStyle='#253732';c.fillRect(0,0,n,124);
  c.fillStyle='#d9bea0';c.fillRect(47,51,18,26);
  c.fillStyle='#f1ebdd';c.textAlign='left';c.font='700 35px system-ui';c.fillText('КОНТУР  /  ОХРАНА ТРУДА',90,78);
  c.fillStyle='#32453c';c.fillRect(58,174,905,286);
  c.fillStyle='#ddc8a0';c.font='600 32px system-ui';c.fillText('УЧЕБНОЕ ДЕЛО',103,254);
  c.fillStyle='#fff9ee';c.font='700 74px system-ui';c.fillText('Работы по заявке',103,365);
  c.font='500 34px system-ui';c.fillStyle='#d0dbd4';c.fillText('№ 001   ·   Допуск и риски',103,420);
  for(const [j,title] of ['Проверка условий','Карта работ','Регистрация допуска'].entries()){
   const y=508+j*104;c.fillStyle='#21312c';c.fillRect(58,y,905,88);
   c.fillStyle='#78a48a';c.beginPath();c.arc(96,y+44,9,0,Math.PI*2);c.fill();
   c.font='500 36px system-ui';c.fillStyle='#e6eee8';c.fillText(title,126,y+58);
  }
  c.fillStyle='#c9b28b';c.font='500 27px system-ui';c.fillText('НАЖМИТЕ, ЧТОБЫ ОТКРЫТЬ ДЕЛО',58,928);
 });
 const screenMat=new B.StandardMaterial('Дисплей · антибликовое стекло',scene);
 screenMat.diffuseTexture=screenTex;screenMat.emissiveTexture=screenTex;screenMat.emissiveColor=new B.Color3(.36,.37,.32);screenMat.specularColor=B.Color3.Black();screenMat.disableLighting=true;
 const displayLabel=B.MeshBuilder.CreatePlane('Интерфейс монитора',{width:.89,height:.489},scene);
 displayLabel.position.set(screen.x,1.44,z+.277);displayLabel.material=screenMat;pick(displayLabel,screen);
 // Objects close to the eye have independent geometry rather than a painted backdrop.
 const mouse=bevel('Мышь · корпус',screen.x+.485,.915,z-.184,.109,.065,.175,black,.032);
 mouse.rotation.y=.06;
 bevel('Мышь · колесо',screen.x+.485,.948,z-.146,.016,.009,.039,trim,.003);
 bevel('Стопка бумаги · кромка',x+.448,.893,z-.35,.285,.012,.35,white,.004).rotation.y=-.13;
 bevel('Стопка бумаги · верхний лист',x+.448,.902,z-.35,.287,.005,.354,white,.002).rotation.y=-.085;
 const pencil=bevel('Карандаш с латунным кольцом',x+.58,.913,z-.344,.013,.016,.22,forest,.006);pencil.rotation.y=.38;
 bevel('Основание лампы',x-1.58,.895,z+.40,.26,.032,.21,brass,.023);
 const saucer=B.MeshBuilder.CreateCylinder('Кружка · блюдце',{diameter:.188,height:.012,tessellation:28},scene);
 const cup=B.MeshBuilder.CreateCylinder('Кружка · керамика',{diameterTop:.106,diameterBottom:.084,height:.101,tessellation:28},scene);
 const coffee=B.MeshBuilder.CreateDisc('Кружка · напиток',{radius:.043,tessellation:28},scene);
 const handle=B.MeshBuilder.CreateTorus('Кружка · ручка',{diameter:.055,thickness:.012,tessellation:18},scene);
 for(const [mesh,xx,y,zz,mat] of [[saucer,x-1.57,.877,z-.124,white],[cup,x-1.57,.933,z-.124,white],[coffee,x-1.57,.984,z-.124,darkw],[handle,x-1.508,.934,z-.124,white]]){
  mesh.position.set(xx,y,zz);mesh.material=mat;mesh.isPickable=false;
 }
 coffee.rotation.x=Math.PI/2;handle.rotation.x=Math.PI/2;
 // Desk chair occupies the rear edge of the workstation, clear of the front aisle.
 const chrome=F.tint('Сталь · антрацит','#3b403f',73,.22),chairFabric=F.tint('Рабочее кресло · тёмный текстиль','#555f58',23,.12);
 const cx=8.40,cz=19.31;
 bevel('Кресло · сиденье',cx,.506,cz,.57,.12,.55,chairFabric,.055);
 const backrest=bevel('Кресло · спинка',cx,.928,cz+.28,.58,.64,.14,chairFabric,.064);
 backrest.rotation.x=.125;
 b('Кресло · газлифт',cx,.29,cz,.075,.34,.075,chrome);
 for(const dx of [-.285,.285]){
  bevel('Кресло · подлокотник',cx+dx,.691,cz,.061,.063,.32,black,.024);
  b('Кресло · крепление',cx+dx,.605,cz+.08,.046,.18,.055,chrome);
 }
 for(let i=0;i<5;i++){
  const a=i*Math.PI*2/5;
  const spoke=bevel('Кресло · опора',cx+Math.sin(a)*.17,.095,cz+Math.cos(a)*.17,.048,.046,.35,chrome,.016);spoke.rotation.y=a;
  const wheel=B.MeshBuilder.CreateCylinder('Кресло · ролик',{diameter:.078,height:.052,tessellation:12},scene);wheel.material=black;wheel.rotation.set(0,a,Math.PI/2);wheel.position.set(cx+Math.sin(a)*.33,.043,cz+Math.cos(a)*.33);wheel.isPickable=false;
 }
 bevel('Лампа · стойка',x-1.58,1.05,z+.40,.055,.41,.06,brass,.018);
 bevel('Лампа · рассеиватель',x-1.55,1.27,z+.29,.39,.045,.24,light,.02);
 // Cabinet frame, separate hinged leaves, books and registers at real 3D positions.
 const width=2.86, mid=2.26;
 const cab=hot(px,face-.08,'Открыть дверцы шкафа','cabinet');
 const binderA=hot(px-.79,face+.15,'Журнал в шкафу','shelfJournal');
 const binderB=hot(px+.16,face+.15,'Дело № 001','shelfCase');
 const binderC=hot(px+.82,face+.15,'Регистры','shelfRegistry');
 const boards=[];
 boards.push(b('Шкаф · задняя панель',px,1.19,pz+.401,width,2.30,.08,walnutFine));
 for(const xx of [px-width/2+.052,px+width/2-.052])boards.push(b('Шкаф · боковина',xx,1.19,pz,.104,2.30,.87,walnutFine));
 for(const yy of [.11,.74,1.35,1.91,mid+.05])boards.push(b('Шкаф · полка',px,yy,pz,width-.12,.075,.88,darkw));
 boards.push(b('Шкаф · цоколь',px,.055,pz,width-.15,.11,.75,edge));
 // Catalogue spines: cloth cover, recessed paper block, pocket label and finger ring.
 const shelves=[
  {h:binderA,tag:'ЖУРНАЛ',name:'Журнал проверок',code:['I','II','III'],mat:red,color:'#6e392e'},
  {h:binderB,tag:'ДЕЛО',name:'Учебное дело',code:['I','II','III'],mat:forest,color:'#273d33'},
  {h:binderC,tag:'РЕГИСТРЫ',name:'Рабочие регистры',code:['БТ-01','БТ-02','БТ-03'],mat:linen,color:'#745b3c'}
 ];
 const coverPageMat=F.tint('Бумага в папках','#e9ddc7',13,.043);
 const mountMat=F.tint('Латунь · потемневший кант','#876944',74,.25);
 for(const {h,tag,name,code,mat,color} of shelves){
  for(let i=0;i<3;i++){
   const target=h.kind==='shelfRegistry'?{...h,code:code[i]}:h;
   const xx=h.x+(i-1)*.165, yy=.762, z0=pz-.065+(i%2===0?0:.008), thick=.136;
   pick(bevel(tag+' · папка',xx,yy+.237,z0,thick,.410,.367,mat,.010),target);
   pick(bevel(tag+' · бумажный блок',xx+.006,yy+.240,z0+.020,thick*.76,.365,.319,coverPageMat,.006),target);
   pick(bevel(tag+' · корешок',xx,yy+.241,z0-.184,thick,.405,.028,mat,.013),target);
   pick(bevel(tag+' · металлическая рамка',xx,yy+.279,z0-.201,.112,.152,.012,mountMat,.005),target);
   const codeTex=F.tx(tag+' '+code[i]+' · этикетка',256,(q,n)=>{
    q.fillStyle='#ede4d1';q.fillRect(0,0,n,n);
    q.fillStyle=color;q.fillRect(0,0,n,53);q.textAlign='center';
    q.fillStyle='#fff3dc';q.font='700 23px system-ui';q.fillText(tag==='ДЕЛО'?'ДЕЛО № 001':tag,128,35,231);
    q.fillStyle='#292622';q.font='700 57px Georgia';q.fillText(code[i],128,139,218);
    q.fillStyle='#5d5140';q.font='600 18px system-ui';q.fillText(tag==='РЕГИСТРЫ'?'КОНТУР / 01':'РАЗДЕЛ',128,199);
    q.fillStyle='#987f56';q.fillRect(27,216,202,3);
   });
   const labelMat=F.tint(tag+' · печатная этикетка '+code[i],'#e4dac4',22,.05);
   labelMat.diffuseTexture=codeTex;labelMat.emissiveTexture=codeTex;labelMat.emissiveColor=new B.Color3(.16,.154,.131);
   const index=B.MeshBuilder.CreatePlane(tag+' · этикетка '+code[i],{width:.103,height:.141},scene);
   index.position.set(xx,yy+.279,z0-.209);index.material=labelMat;pick(index,target);
   const eye=B.MeshBuilder.CreateTorus(tag+' · латунное кольцо',{diameter:.039,thickness:.006,tessellation:16},scene);
   eye.rotation.x=Math.PI/2;eye.position.set(xx,yy+.13,z0-.207);eye.material=brass;pick(eye,target);
   const hole=B.MeshBuilder.CreateDisc(tag+' · отверстие',{radius:.013,tessellation:16},scene);
   hole.position.set(xx,yy+.13,z0-.211);hole.material=edge;pick(hole,target);
  }
  pick(bevel(tag+' · основание таблички',h.x,1.318,pz-.438,.59,.108,.030,mountMat,.009),h);
  pick(label(tag,name.toUpperCase(),'#263831',h.x,1.318,pz-.457,.568,.092,1),h);
 }
 for(const y of [.152,.792,1.405,1.966]){
  bevel('Шкаф · край полки',px,y,pz-.43,width-.20,.016,.028,walnutFine,.005);
 }
 const led=F.tint('Шкаф · рассеиватель подсветки','#dcc8a8',10,.05);led.emissiveColor=new B.Color3(.56,.42,.27);
 bevel('Шкаф · световая линия',px,1.296,pz-.295,width-.23,.017,.031,led,.004);
 for(let row=0;row<2;row++)for(let i=0;i<12;i++){
  const xx=px-1.22+.205*i, zz=pz-.055+(i%3)*.016, height=.27+(i%4)*.014, yy=(row===0?1.39:1.95)+height/2;
  bevel('Архивная папка',xx,yy,zz,.182,height,.30,i%4===0?red:i%4===1?leather:i%4===2?linen:forest,.014);
  b('Архив · корешок',xx,yy+.006,zz-.153,.112,.095,.006,paper);
  for(let l=0;l<3;l++)b('Архив · индекс',xx,yy+.026-l*.017,zz-.157,.070-l*.006,.004,.002,edge);
 }
 const doors=[-1,1].map(sign=>{
  const pivot=new B.TransformNode('Петля шкафа '+sign,scene);pivot.position.set(px+sign*(width/2-.083),0,face-.024);
  function panel(name,lx,y,depth,w,h,d,mat){
   const o=pick(bevel(name,0,0,0,w,h,d,mat,.020),cab);o.parent=pivot;o.position.set(lx,y,depth);return o;
  }
  const center=-sign*.657;
  panel('Дверца шкафа',center,1.19,0,1.302,2.17,.069,forest);
  panel('Филёнка дверцы',center,1.19,-.039,1.14,1.97,.027,edge);
  panel('Вставка дверцы',center,1.19,-.057,1.08,1.91,.026,forest);
  for(const y of [.37,1.19,2.00]){
   panel('Петля · монтажная пластина',-sign*.053,y,.042,.077,.094,.013,mountMat);
   panel('Петля · головка винта',-sign*.070,y+.027,.051,.011,.016,.007,brass);
   panel('Петля · головка винта',-sign*.070,y-.027,.051,.011,.016,.007,brass);
  }
  for(const y of [1.045,1.235])panel('Крепление ручки',-sign*1.15,y,-.093,.044,.048,.095,brass);
  panel('Ручка шкафа',-sign*1.15,1.14,-.149,.036,.24,.042,brass);
  return [pivot,sign];
 });
 const dl=label('ШКАФ ДОКУМЕНТОВ','ЖУРНАЛЫ · ДЕЛА · РЕГИСТРЫ','#234036',px,2.58,face-.087,2.37,.35,1);pick(dl,cab);
 for(const lx of [4.4,8.4,12.1]){
  b('Подвесной свет · крепление',lx,3.05,18.3,.065,.30,.065,trim);
  b('Подвесной свет · корпус',lx,2.892,18.3,2.4,.079,.192,edge);
  b('Подвесной свет · рассеиватель',lx,2.845,18.3,2.27,.025,.153,light);
 }
 for(const [xx,zz] of [[4.8,21.34],[14.2,21.42]]){
  const pot=B.MeshBuilder.CreateCylinder('Кашпо',{diameterTop:.44,diameterBottom:.33,height:.50,tessellation:24},scene);pot.material=concrete;pot.position.set(xx,.25,zz);pot.isPickable=false;
  const earth=B.MeshBuilder.CreateDisc('Грунт',{radius:.208,tessellation:24},scene);earth.rotation.x=Math.PI/2;earth.position.set(xx,.504,zz);earth.isPickable=false;earth.material=moss;
  for(let i=0;i<9;i++){
   const a=i*2.4, d=.19+(i%4)*.055;
   const o=B.MeshBuilder.CreateSphere('Лист',{diameter:1,segments:12},scene);o.material=leaf;o.isPickable=false;
   o.scaling.set(.115,.38+(i%3)*.07,.045);
   o.position.set(xx+Math.cos(a)*d,.78+(i%4)*.12,zz+Math.sin(a)*d);
   o.rotation.set(Math.sin(a)*.65,a,Math.cos(a)*.65);
  }
 }
 // Exterior seen through the real window openings. Mullions also project narrow shadows.
 const masonry=F.tint('Фасад · песчаник','#a29786',16,.055), outdoorGlass=F.tint('Фасад · тонированные окна','#435c63',85,.22);
 const casters=[];
 for(const xx of [1.3125,2.65,3.99,5.33,6.67,8.01,9.35,10.69,12.03,13.37,14.69]){
  casters.push(b('Оконный импост',xx,1.79,21.91,.06,2.0,.086,black));
 }
 b('Карниз у окон',8,2.89,21.62,13.5,.095,.29,walnutFine);
 for(const xx of [1.43,4.75,10.70,13.90])for(let i=0;i<6;i++){
  const slat=b('Ламели у окна',xx,2.72-i*.072,21.64,1.16,.023,.17,linen);
  slat.rotation.x=.23;casters.push(slat);
 }
 const exteriorStart=scene.meshes.length;
 b('Двор · мощение',7,-.11,26.35,15.6,.12,8.4,masonry);
 b('Павильон во дворе',8,1.62,31.05,12.9,3.6,1.1,masonry);
 b('Павильон · козырёк',8,3.475,30.40,13.5,.17,1.4,black);
 b('Полоса остекления',8,1.87,30.473,12.5,1.47,.038,outdoorGlass);
 for(let i=0;i<15;i++)b('Фасад · шов',1.71+i*.896,1.87,30.437,.043,1.5,.025,masonry);
 for(const xx of [2.7,5.1,10.7,13.1]){
  b('Внешний бордюр',xx,.15,26.05,1.0,.34,.9,masonry);
  const top=B.MeshBuilder.CreateSphere('Куст во дворе',{diameter:1,segments:12},scene);top.position.set(xx,.63,26.05);top.scaling.set(.83,.82,.80);top.material=leaf;top.isPickable=false;
 }
 const inside=scene.meshes.slice(first,exteriorStart);
 const groups=new Map();
 for(const mesh of inside){
  if(mesh.isPickable||!/^Архив · (корешок|индекс)$/.test(mesh.name))continue;
  const group=groups.get(mesh.material)||[];group.push(mesh);groups.set(mesh.material,group);
 }
 for(const group of groups.values()){
  const merged=B.Mesh.MergeMeshes(group,true,true);
  if(!merged)continue;
  merged.name='Архив · этикетки';merged.isPickable=false;
  for(const old of group){const j=inside.indexOf(old);if(j>=0)inside.splice(j,1)}
  inside.push(merged);
 }
 const refreshShadows=F.lights(inside,casters,sun,hemi);
 const shadow=new B.DynamicTexture('Контактная тень',{width:128,height:128},scene,true);
 const c=shadow.getContext(),g=c.createRadialGradient(64,64,10,64,64,63);
 g.addColorStop(0,'rgba(0,0,0,.43)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,128,128);shadow.hasAlpha=true;shadow.update();
 const sh=new B.StandardMaterial('Мягкие тени от мебели',scene);sh.diffuseTexture=shadow;sh.useAlphaFromDiffuseTexture=true;sh.disableLighting=true;sh.emissiveColor=B.Color3.Black();sh.specularColor=B.Color3.Black();
 for(const [sx,sz,w,d] of [[x,z,5.7,2.9],[px,pz,4,2.4],[2.87,20.3,4.3,2.2],[3.1,18.85,2.8,1.72]]){
  const o=B.MeshBuilder.CreateGround('Тень мебели',{width:w,height:d},scene);o.position.set(sx,.032,sz);o.material=sh;o.isPickable=false;
 }
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let opened=false;
 return {
  finish:F,
  anchor:{x:px,face},
  desk:{x:x+.055,z},
  selectDesk(kind){deskSelected=kind},
  obstacles:[[x,z,3.95,1.24],[cx,cz,.72,.76],[px,pz,width,.96],[2.87,20.54,3.23,1.09],[3.1,18.85,1.53,.76],[4.8,21.34,.47,.47],[14.2,21.42,.47,.47]],
  isVisible:h=>h.room.id!=='safety'||(!h.kind.startsWith('shelf')||opened),
  open(){opened=true;cab.caption='Закрыть дверцы шкафа'},
  toggle(){opened=!opened;cab.caption=opened?'Закрыть дверцы шкафа':'Открыть дверцы шкафа'},
  collide(cx,cz,R){
   if(!opened&&doors.every(([d])=>Math.abs(d.rotation.y)<.04))return false;
   return doors.some(([d,sign])=>{
    const theta=d.rotation.y,vx=-sign*Math.cos(theta),vz=sign*Math.sin(theta),dx=cx-d.position.x,dz=cz-d.position.z;
    const u=Math.min(1.30,Math.max(0,dx*vx+dz*vz));
    return Math.hypot(dx-u*vx,dz-u*vz)<R+.047;
   });
  },
  tick(dt){
   let moved=false;for(const [d,sign] of doors){const next=opened?-sign*1.61:0;if(Math.abs(next-d.rotation.y)>.002){d.rotation.y+=(next-d.rotation.y)*(reduce?1:Math.min(1,dt*8));moved=true}}
   for(const [pivot,kind] of volumes){
    const next=deskSelected===kind?2.68:0;
    if(Math.abs(next-pivot.rotation.z)>.002){
     pivot.rotation.z+=(next-pivot.rotation.z)*(reduce?1:Math.min(1,dt*11));
     moved=true;
    }
   }
   if(moved)refreshShadows();
  }
 };
};
})();

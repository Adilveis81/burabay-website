(()=>{
 "use strict";
 window.buildFlowRoom=({B,scene,box,m,surface,label,light,trim,room,spots,finish})=>{
  const X=24.1,Z=18.65;
  const first=scene.meshes.length;
  const soft=finish.bevel, tex=finish.tx,tint=finish.tint;
  const b=box;
  const wood=surface(tint('Кабинет задач · светлый орех','#a88668',45,.13),'wood',1.35,1.7,'#b89a75');
  const floor=surface(tint('Кабинет задач · широкая доска','#c1af90',31,.11),'wood',7,3.4,'#bb9d78');
  const stone=surface(tint('Кабинет задач · рельефная штукатурка','#d9d2c0',14,.05),'plaster',3.2,2.4,'#ddd9cb');
  const blue=surface(tint('Диван · сине-серое букле','#4a626c',22,.09),'fabric',3.7,3.7,'#557078');
  const sand=surface(tint('Подушки · песочный лён','#bfa77f',19,.065),'fabric',2.6,2.6,'#c5b08d');
  const pad=surface(tint('Настольная кожа · серо-синяя','#3c5458',24,.08),'fabric',4,4,'#657d80');
  const slate=tint('Шкаф задач · сланцевый лак','#3b5358',42,.14);
  const matte=tint('Чёрный анодированный металл','#27312d',61,.14), brass=finish.brass;
  const rug=tint('Ковёр · тёмно-синий геометрический','#e1dfd5',18,.044);
  rug.diffuseTexture=tex('Ковёр · бордюр и ткань',1024,(c,n)=>{
   c.fillStyle='#44565b';c.fillRect(0,0,n,n);
   c.fillStyle='#56696d';c.fillRect(32,32,n-64,n-64);
   c.strokeStyle='#bca584';c.lineWidth=4;c.strokeRect(47,51,930,922);
   c.strokeStyle='#99a293';c.lineWidth=2;c.strokeRect(67,69,890,886);
   for(let a=0;a<24;a++){c.beginPath();c.moveTo(72,114+a*32);c.lineTo(505,163+a*30);c.lineTo(951,116+a*32);c.strokeStyle=a%3===0?'#b69f754e':'#242e365a';c.stroke()}
   for(let y=0;y<n;y+=2)for(let x=0;x<n;x+=5){c.fillStyle=(x*17+y*13)%13>6?'#eee6d427':'#15202635';c.fillRect(x+(y%4?0:2),y,2,1)}
  });
  b('Кабинет задач · пол',24.01,-.014,17.52,15.84,.034,8.77,floor);
  b('Кабинет задач · потолок',24.01,3.279,17.52,15.83,.030,8.78,stone);
  b('Кабинет задач · цоколь у окон',24,.351,21.77,15.77,.7,.054,stone);
  b('Кабинет задач · ковёр',23.9,.016,18.24,5.35,.018,3.65,rug);
  for(const x of [21.0,27.1]){
   b('Потолочный свет · подвес',x,3.036,18.4,.07,.36,.06,matte);
   soft('Потолочный свет · корпус',x,2.86,18.4,3.17,.084,.165,matte,.023);
   b('Потолочный свет · рассеиватель',x,2.812,18.4,3.05,.022,.114,light);
  }
  for(let x=21.35;x<27;x+=.134)b('Панель за доской · рейка',x,1.57,21.57,.066,2.95,.12,wood);
  const hot=(x,z,caption,kind)=>{const h={x,z,caption,kind,room};spots.push(h);return h};
  const pick=(mesh,h)=>{mesh.isPickable=true;mesh.metadata={kontur:h};return mesh};
  const board=hot(24.16,21.42,'Доска · открыть этапы дела','flowCase');
  const monitor=hot(X+.58,Z+.13,'Монитор · открыть дело № 001','flowCase');
  const journal=hot(X-.64,Z-.37,'Журнал исполнения','journal');
  const book=hot(X-1.26,Z-.18,'Справочник на столе','book');
  const cab=hot(29.52,19.8,'Открыть ящик регистров','flowCabinet');
  const regs=hot(29.52,19.56,'Открыть регистры процессов','shelfRegistry');
  const panel=b('Доска процессов · корпус',24.16,2.34,21.37,4.45,1.58,.082,matte);pick(panel,board);
  const dt=new B.DynamicTexture('Доска процессов · этапы',{width:1536,height:576},scene,true);
  const screenMat=new B.StandardMaterial('Доска процессов · дисплей',scene);
  screenMat.emissiveTexture=dt;screenMat.diffuseTexture=dt;screenMat.emissiveColor=new B.Color3(.44,.45,.43);screenMat.disableLighting=true;screenMat.specularColor=B.Color3.Black();
  const boardFace=B.MeshBuilder.CreatePlane('Доска процессов · экран',{width:4.32,height:1.47},scene);
  boardFace.position.set(24.16,2.34,21.319);boardFace.material=screenMat;pick(boardFace,board);
  function rounded(c,x,y,w,h,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function update(s){
   const c=dt.getContext(),r=s.accept==='accepted',waiting=s.process==='done'&&!r,returned=s.process==='rework';
   c.fillStyle='#192e34';c.fillRect(0,0,1536,576);
   c.fillStyle='#e1c991';c.font='700 27px system-ui';c.fillText('КОНТУР / ЗАДАЧИ И ПРОЦЕССЫ',63,61);
   c.font='700 56px system-ui';c.fillStyle='#fff0d5';c.fillText('№ 001   Работы по заявке',64,145);
   const stage=[
    ['01','Назначение',s.assignment?.owner??'Не назначено',!!s.assignment],
    ['02','Исполнение',returned?'На доработке':s.process==='started'?'В работе':s.process==='done'?'Передано':'Ожидает',s.process==='done'],
    ['03','Приёмка',r?'Принято':waiting?'На проверке':returned?'Возвращено':'Ожидает',r]
   ];
   stage.forEach(([i,title,text,on],n)=>{
    const x=64+476*n;
    rounded(c,x,215,448,234,15,on?'#316454':'#2c444a');
    c.fillStyle='#e4c690';c.font='700 29px system-ui';c.fillText(i,x+27,273);
    c.fillStyle='#f4ebd8';c.font='650 43px system-ui';c.fillText(title,x+27,347,399);
    c.fillStyle='#e0e5de';c.font='500 34px system-ui';c.fillText(text,x+27,410,397);
   });
   c.fillStyle='#d6c7a6';c.font='650 24px system-ui';
   c.fillText('УЧЕБНОЕ ДЕЛО  ·  НАЖМИТЕ, ЧТОБЫ ОТКРЫТЬ',64,522);
   dt.update();
  }
  soft('Рабочий стол · орех',X,.817,Z,3.46,.105,1.20,wood,.033);
  soft('Рабочий стол · боковины',X-1.41,.40,Z,.14,.77,1.06,matte,.04);
  soft('Рабочий стол · боковины',X+1.41,.40,Z,.14,.77,1.06,matte,.04);
  soft('Рабочий стол · настольная кожа',X+.43,.877,Z-.11,1.33,.017,.68,pad,.007);
  soft('Рабочий стол · тонкая кромка',X,.78,Z-.59,3.4,.018,.018,brass,.008);
  const cx=X+.45;
  soft('Кресло задач · сиденье',cx,.53,Z+.97,.66,.16,.61,slate,.075);
  soft('Кресло задач · спинка',cx,.915,Z+1.23,.65,.60,.125,blue,.061);
  b('Кресло задач · опора',cx,.255,Z+.98,.10,.51,.10,matte);
  soft('Монитор задач · основание',monitor.x,.902,Z+.29,.43,.056,.31,matte,.025);
  b('Монитор задач · стойка',monitor.x,1.101,Z+.32,.06,.39,.065,matte);
  pick(soft('Монитор задач · корпус',monitor.x,1.41,Z+.275,1.03,.563,.061,matte,.025),monitor);
  const mt=new B.DynamicTexture('Монитор · дело № 001',{width:1024,height:576},scene,true);
  const mc=mt.getContext();mc.fillStyle='#183138';mc.fillRect(0,0,1024,576);mc.fillStyle='#d6ba8b';mc.font='700 36px system-ui';mc.fillText('КОНТУР · ДЕЛО № 001',65,104);mc.fillStyle='#fff3dc';mc.font='700 72px system-ui';mc.fillText('Работы по заявке',60,265);
  mc.fillStyle='#c1d7d2';mc.font='500 39px system-ui';mc.fillText('Исполнитель · срок · документы',65,373);
  mc.fillStyle='#dbb860';mc.font='700 30px system-ui';mc.fillText('ОТКРЫТЬ КАРТОЧКУ',65,481);mt.update();
  const mm=new B.StandardMaterial('Монитор задач · дисплей',scene);mm.disableLighting=true;mm.diffuseTexture=mt;mm.emissiveTexture=mt;mm.emissiveColor=new B.Color3(.42,.42,.40);mm.specularColor=B.Color3.Black();
  const ms=B.MeshBuilder.CreatePlane('Монитор задач · карточка',{width:.977,height:.504},scene);
  ms.position.set(monitor.x,1.41,Z+.242);ms.material=mm;pick(ms,monitor);
  pick(soft('Клавиатура · задачи',monitor.x,.896,Z-.20,.71,.040,.235,matte,.017),monitor);
  for(let i=0;i<12;i++)for(let j=0;j<4;j++)b('Клавиша',monitor.x-.303+i*.055,.92,Z-.278+j*.052,.044,.009,.04,slate);
  for(const [h,cover,title] of [[journal,slate,'ЖУРНАЛ'],[book,finish.linen,'СПРАВОЧНИК']]){
   pick(soft(title,h.x,.91,h.z,.47,.08,.36,cover,.018),h);
   pick(soft(title+' · бумага',h.x,.913,h.z-.030,.432,.056,.316,finish.linen,.012),h);
   const t=label(title,title==='ЖУРНАЛ'?'ИСПОЛНЕНИЕ':'ПОРУЧЕНИЯ','#1d3b42',h.x,.959,h.z,.44,.30,1);
   t.rotation.x=Math.PI/2;pick(t,h);
  }
  // The second cabinet has real drawers and a different silhouette from the safety wardrobe.
  const kx=cab.x,kz=20.20, kw=2.7;
  soft('Архив задач · основание',kx,.79,kz,kw,1.38,.74,slate,.03);
  soft('Архив задач · крышка',kx,1.51,kz,kw+.052,.10,.78,wood,.035);
  const tray=new B.TransformNode('Ящик задач · на направляющих',scene);tray.position.set(kx,1.15,kz-.40);
  const front=pick(soft('Ящик задач · фасад',0,-.022,0,kw-.065,.276,.08,slate,.029),cab);front.parent=tray;
  for(const y of [.648,.269]){
   soft('Закрытая секция архива',kx,y,kz-.399,kw-.064,.35,.077,slate,.025);
   soft('Ручка нижней секции',kx,y,kz-.465,.33,.047,.085,brass,.018);
  }
  const handle=pick(soft('Ручка ящика задач',0,.0,-.073,.33,.048,.09,brass,.020),cab);handle.parent=tray;
  const inner=pick(b('Ящик задач · основание',0,-.147,.31,kw-.12,.096,.62,wood),regs);inner.parent=tray;
  for(let i=0;i<6;i++){
   const target={...regs,code:'ПР-0'+(i%3+1)};
   const file=pick(soft('Регистры процессов · папка',-.89+i*.35,.096,.238,.285,.081,.35,i%2?finish.linen:finish.leather,.009),target);
   file.parent=tray;file.rotation.x=-.18;
   const marker=label('ПР-0'+(i%3+1),'РЕГИСТР','#284751',0,0,0,.235,.122,1);
   marker.parent=tray;marker.position.set(-.89+i*.35,.148,.150);marker.rotation.x=Math.PI/2-.18;pick(marker,target);
  }
  const card=label('РЕГИСТРЫ','ПОРУЧЕНИЯ · ЭТАПЫ · ИСТОРИЯ','#254148',kx,1.73,kz-.365,2.42,.25,1);pick(card,cab);
  // Conversation area, a lower blue sofa on a cream woven rug.
  b('Ковёр зоны переговоров',18.94,.015,19.28,3.76,.018,3.13,finish.linen);
  soft('Диван задач · основание',18.94,.24,20.62,3.03,.29,1.01,blue,.10);
  soft('Диван задач · спинка',18.94,.775,20.99,3.13,.68,.24,blue,.097);
  for(const x of [17.51,20.37])soft('Диван задач · подлокотник',x,.59,20.60,.30,.43,1.03,blue,.11);
  for(const x of [18.05,18.94,19.83]){
   soft('Диван задач · сиденье',x,.443,20.56,.86,.17,.79,blue,.082);
   const pillow=soft('Диван задач · подушка',x,.767,20.80,.87,.46,.22,blue,.084);pillow.rotation.x=-.19;
  }
  soft('Диван задач · песочная подушка',18.10,.683,20.51,.43,.41,.22,sand,.079).rotation.z=.24;
  soft('Стол для переговоров',18.93,.503,19.02,1.38,.086,.72,wood,.052);
  for(const x of [18.39,19.48])b('Стол для переговоров · опора',x,.25,19.02,.083,.50,.57,matte);
  b('Переплёт на журнальном столе',18.82,.571,18.96,.34,.045,.23,finish.linen);
  const inside=scene.meshes.slice(first);
  const glow=new B.PointLight('Кабинет задач · свет над столом',new B.Vector3(24,2.85,18.25),scene);
  glow.includedOnlyMeshes=inside;glow.diffuse=new B.Color3(1,.88,.74);glow.range=10;glow.intensity=.43;
  const shadow=tex('Тени кабинета задач',128,(c,n)=>{
   const g=c.createRadialGradient(n/2,n/2,n*.10,n/2,n/2,n*.48);
   g.addColorStop(0,'rgba(0,0,0,.40)');g.addColorStop(1,'rgba(0,0,0,0)');
   c.fillStyle=g;c.fillRect(0,0,n,n);
  });
  shadow.hasAlpha=true;
  const sm=new B.StandardMaterial('Тени задач · контактные',scene);
  sm.diffuseTexture=shadow;sm.useAlphaFromDiffuseTexture=true;sm.disableLighting=true;sm.specularColor=B.Color3.Black();
  for(const [x,z,w,d] of [[X,Z,5.6,2.7],[18.93,20.68,4.1,1.8],[18.93,19.02,2.22,1.38],[kx,kz,3.65,1.7]]){
   const o=B.MeshBuilder.CreateGround('Тень · кабинет задач',{width:w,height:d},scene);
   o.position.set(x,.033,z);o.material=sm;o.isPickable=false;
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let opened=false;
  return {
   entry:{x:X,z:15.73},
   obstacles:[[X,Z,3.46,1.20],[cx,Z+.99,.67,.64],[kx,kz,kw,.8],[18.94,20.62,3.12,1.1],[18.93,19.02,1.38,.72]],
   update,
   visible:h=>h.kind!=='shelfRegistry'||opened,
   toggle(){opened=!opened;cab.caption=opened?'Закрыть ящик регистров':'Открыть ящик регистров'},
   tick(dt){const target=kz-.40-(opened?.57:0);if(Math.abs(tray.position.z-target)>.001)tray.position.z+=(target-tray.position.z)*(reduce?1:Math.min(1,dt*9))},
   collide(x,z,R){return opened&&Math.abs(x-kx)<kw/2+R&&Math.abs(z-(tray.position.z+.21))<.30+R}
  };
 };
})();

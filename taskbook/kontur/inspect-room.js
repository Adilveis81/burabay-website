(()=>{
 "use strict";
 window.buildInspectRoom=({B,scene,box,m,surface,label,light,room,spots,finish})=>{
  const x=23.3,z=3.63,b=box,v=finish.bevel,tint=finish.tint,tx=finish.tx;
  const first=scene.meshes.length;
  const ash=surface(tint('Приёмка · светлый ясень','#a78c73',46,.115),'wood',2.1,1.65,'#c3aa8c');
  const stone=surface(tint('Приёмка · светлый камень','#c2c4bf',57,.14),'stone',7.7,4.2,'#bec2bb');
  const wall=surface(tint('Приёмка · штукатурка','#cbd3ce',26,.07),'plaster',3,.95,'#cbd5ce');
  const folder=tint('Приёмка · синий корешок','#46666c',48,.14),dark=tint('Приёмка · анодированный металл','#252f32',67,.14);
  const copper=tint('Образец · латунная табличка','#ad8858',58,.20);
  const textile=surface(tint('Приёмка · серо-синяя шерсть','#506a6e',22,.1),'fabric',2.6,2.6,'#59777d');
  const rug=tint('Приёмка · ковёр с ромбами','#d2c7b4',20,.045);
  rug.diffuseTexture=tx('Приёмка · плетёный ковёр',768,(c,n)=>{
   c.fillStyle='#5b6868';c.fillRect(0,0,n,n);
   c.fillStyle='#687476';c.fillRect(28,30,n-56,n-60);
   c.strokeStyle='#ae9880';c.lineWidth=3;c.strokeRect(35,37,n-70,n-74);
   for(let i=-n;i<2*n;i+=72){
    c.strokeStyle=(i%3===0?'#d6c2a56f':'#273c467f');c.beginPath();c.moveTo(i,45);c.lineTo(i+535,n-45);c.stroke();c.beginPath();c.moveTo(i,n-45);c.lineTo(i+535,45);c.stroke();
   }
   for(let y=2;y<n;y+=2)for(let x=3;x<n;x+=4){c.fillStyle=(x*19+y*7)%13>6?'#eedbc73e':'#292b2d3e';c.fillRect(x+y%3,y,2,1)}
  });
  b('Приёмка · пол',25,-.016,4.51,13.80,.038,8.8,stone);
  b('Приёмка · потолок',25,3.27,4.51,13.80,.024,8.8,wall);
  b('Ковёр зоны осмотра',23.4,.014,4.49,5.9,.020,4.12,rug);
  b('Ковёр зоны ожидания',29.43,.014,4.03,3.62,.020,3.05,rug);
  for(const xx of [21.8,26.15,29.42]){
   b('Приёмка · потолочное крепление',xx,3.052,4.0,.075,.35,.081,dark);
   v('Приёмка · трековый корпус',xx,2.88,4.0,2.55,.088,.18,dark,.023);
   b('Приёмка · рассеиватель трека',xx,2.827,4.0,2.37,.027,.14,light);
  }
  b('Панель приёмки · штукатурка',23.43,1.60,.54,7.08,2.94,.15,wall);
  for(let i=0;i<22;i++)b('Приёмка · рейка из ясеня',19.99+i*.321,1.5,.641,.053,2.74,.104,ash);
  label('КОНТРОЛЬ И ПРИЁМКА','УЧЕБНОЕ ДЕЛО № 001','#253d42',23.35,2.57,.713,5.7,.52,-1);
  label('ЭТАПЫ ПРИЁМКИ','МОДЕЛЬ  ·  КОМПЛЕКТ  ·  ДОКУМЕНТЫ','#29434a',23.35,1.98,.719,4.46,.33,-1);
  const hot=(xx,zz,caption,kind)=>{const o={x:xx,z:zz,caption,kind,room};spots.push(o);return o};
  const pick=(o,h)=>{o.isPickable=true;o.metadata={kontur:h};return o};
  const docs=hot(x-.58,z+.12,'Проверить акт и паспорт','inspectDocs');
  const monitor=hot(x+1.24,z-.17,'Открыть приёмку дела','inspectCase');
  const registry=hot(27.63,1.67,'Открыть регистры приёмки','shelfRegistry');
  v('Стол приёмки · ясень',x,.831,z,4.26,.109,1.36,ash,.034);
  for(const xx of [x-1.84,x+1.84]){
   v('Стол приёмки · ножка',xx,.405,z,.105,.78,1.12,dark,.028);
   b('Стол приёмки · опора',xx,.054,z,.238,.073,1.15,dark);
  }
  b('Приёмка · рейка стола',x,.76,z+.665,4.13,.019,.022,copper);
  // Only the case monitor and document folders belong on the review desk.
  for(let i=0;i<2;i++){
   const file=pick(v(i?'Папка «Паспорт»':'Папка «Акт»',docs.x-.02+i*.38,.928,docs.z-.12,.331,.078,.39,i?finish.leather:folder,.012),docs);
   const top=label(i?'ПАСПОРТ':'АКТ','ДЕЛО № 001','#2f494a',file.position.x,.97,file.position.z,.318,.36,-1);
   top.rotation.x=Math.PI/2;pick(top,docs);
  }
  const dt=new B.DynamicTexture('Монитор приёмки · карточка',{width:1024,height:576},scene,true);
  const sm=new B.StandardMaterial('Монитор приёмки · дисплей',scene);
  sm.diffuseTexture=dt;sm.emissiveTexture=dt;sm.emissiveColor=new B.Color3(.46,.46,.44);sm.disableLighting=true;sm.specularColor=B.Color3.Black();
  v('Монитор приёмки · основание',monitor.x,.915,z-.354,.47,.047,.30,dark,.025);
  v('Монитор приёмки · стойка',monitor.x,1.10,z-.365,.074,.363,.077,dark,.019);
  pick(v('Монитор приёмки · корпус',monitor.x,1.419,z-.302,1.03,.60,.079,dark,.028),monitor);
  const monitorFace=B.MeshBuilder.CreatePlane('Монитор приёмки · карточка',{width:.973,height:.542},scene);
  monitorFace.position.set(monitor.x,1.419,z-.259);monitorFace.rotation.y=Math.PI;monitorFace.material=sm;pick(monitorFace,monitor);
  function update(state){
   const c=dt.getContext();c.fillStyle='#20343b';c.fillRect(0,0,1024,576);
   c.fillStyle='#dec194';c.font='700 35px system-ui';c.fillText('ДЕЛО № 001 · ПРИЁМКА',65,110);
   c.fillStyle='#fff3d9';c.font='700 65px system-ui';c.fillText('Работы по заявке',64,237,900);
   c.fillStyle='#c3d8d7';c.font='500 40px system-ui';
   c.fillText(state.accept==='accepted'?'Результат принят':state.accept==='rejected'?'Возврат на доработку':state.process==='done'?'Ожидает проверки':'Ожидает передачи результата',66,345,900);
   c.fillStyle='#e5c282';c.font='700 29px system-ui';c.fillText('ОТКРЫТЬ ПРОВЕРКУ',66,488);dt.update();
  }
  b('Приёмка · корпус картотеки',27.65,.842,1.42,1.55,1.54,.57,dark);
  for(const y of [.38,.79,1.21]){
   pick(v('Приёмка · фасад картотеки',27.65,y,1.729,1.47,.337,.074,ash,.025),registry);
   pick(v('Приёмка · ручка картотеки',27.65,y,1.787,.25,.052,.093,copper,.017),registry);
  }
  pick(label('КАРТОТЕКА','ТРЕБОВАНИЯ · ЗАМЕЧАНИЯ', '#2b4347',27.65,1.84,1.75,1.53,.26,-1),registry);
  v('Приёмка · банкетка основание',29.62,.288,2.71,2.96,.341,.90,textile,.10);
  v('Приёмка · спинка банкетки',29.62,.722,2.38,3.04,.62,.22,textile,.10);
  for(const xx of [28.75,29.62,30.49]){
   v('Приёмка · подушка банкетки',xx,.483,2.72,.87,.13,.70,textile,.055);
  }
  v('Приёмка · журнальный стол',29.65,.451,4.02,1.41,.080,.63,ash,.045);
  for(const xx of [29.14,30.15])b('Приёмка · ножка журнального столика',xx,.22,4.02,.074,.45,.44,dark);
  const inside=scene.meshes.slice(first);
  const halo=new B.PointLight('Приёмка · свет над столом',new B.Vector3(x,2.67,z+1.05),scene);
  halo.includedOnlyMeshes=inside;halo.diffuse=new B.Color3(.95,.96,1);halo.intensity=.37;halo.range=6.8;
  const sh=tx('Приёмка · контактная тень',128,(c,n)=>{
   const g=c.createRadialGradient(n/2,n/2,n*.1,n/2,n/2,n*.48);
   g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,n,n);
  });
  sh.hasAlpha=true;
  const darken=new B.StandardMaterial('Приёмка · контактная тень',scene);darken.diffuseTexture=sh;darken.useAlphaFromDiffuseTexture=true;darken.disableLighting=true;darken.specularColor=B.Color3.Black();
  for(const [px,pz,w,h,py] of [[x,z,5.6,2.8,.033],[29.62,2.71,3.92,1.73,.034],[27.65,1.42,2.1,1.46,.034]]){
   const q=B.MeshBuilder.CreateGround('Приёмка · пятно тени',{width:w,height:h},scene);
   q.position.set(px,py,pz);q.material=darken;q.isPickable=false;
  }
  return {
   entry:{x:x-.145,z:6.53},
   update,
   obstacles:[[x,z,4.26,1.36],[27.65,1.42,1.55,.66],[29.62,2.71,2.96,.91],[29.65,4.02,1.41,.63]]
  };
 };
})();

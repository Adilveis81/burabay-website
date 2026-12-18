(()=>{
 "use strict";
 window.buildBudgetRoom=({B,scene,box,m,surface,label,light,room,spots,finish})=>{
  const E=window.KonturEconomy, x=9.8,z=3.28, b=box, v=finish.bevel, tint=finish.tint, texture=finish.tx;
  const first=scene.meshes.length;
  const oak=surface(tint('Экономика · орех со светлым волокном','#ab926d',38,.11),'wood',2.1,1.5,'#bca786');
  const plaster=surface(tint('Экономика · минеральная штукатурка','#c8c3b3',24,.065),'plaster',2.9,2.2,'#bdb9aa');
  const floor=surface(tint('Экономика · светлый камень','#b4b1a6',45,.13),'stone',7,4,'#c0bdb0');
  const cloth=surface(tint('Экономика · светлая обивка','#cbbaa1',18,.067),'fabric',3,3,'#a49376');
  const pad=surface(tint('Экономика · кожаный коврик','#563d30',27,.13),'fabric',3.5,3.5,'#6d4d3c');
  const black=tint('Экономика · оксидированный металл','#293532',62,.13);
  const jade=tint('Экономика · стекло тёмно-зелёное','#273e37',73,.22);
  const amber=finish.brass;
  const rug=tint('Экономика · шерсть с орнаментом','#d5c8b4',23,.055);
  rug.diffuseTexture=texture('Бежевый ковёр · геометрическое плетение',1024,(c,n)=>{
   c.fillStyle='#9f8669';c.fillRect(0,0,n,n);
   c.fillStyle='#c0aa86';c.fillRect(28,30,n-56,n-60);
   c.strokeStyle='#715d48';c.lineWidth=4;c.strokeRect(36,39,952,949);
   for(let i=0;i<10;i++){c.lineWidth=i%2===0?6:2;c.strokeStyle=i%2===0?'#685445aa':'#efe3c3a0';c.strokeRect(63+i*33,68+i*29,898-i*66,888-i*58)}
   for(let j=1;j<n;j+=2)for(let i=2;i<n;i+=4){c.fillStyle=(j*13+i*11)%7>3?'#eee2c14a':'#64513c56';c.fillRect(i+(j%3),j,2,1)}
  });
  b('Экономика · пол',7,-.014,4.53,13.79,.034,8.81,floor);
  b('Экономика · потолок',7,3.268,4.53,13.76,.028,8.81,plaster);
  b('Экономика · ковёр у стола',9.1,.014,3.68,7.9,.018,4.18,rug);
  b('Экономика · ковёр переговоров',3.34,.014,3.94,4.05,.018,3.30,rug);
  for(const ax of [2.6,5.5,8.42,11.36]){
   b('Экономика · подвес',ax,3.07,3.65,.075,.32,.07,black);
   v('Экономика · светильник',ax,2.89,3.65,1.86,.08,.16,black,.023);
   b('Экономика · рассеиватель',ax,2.835,3.65,1.72,.022,.12,light);
  }
  const hot=(xx,zz,caption,kind)=>{const o={x:xx,z:zz,caption,kind,room};spots.push(o);return o};
  const pick=(o,h)=>{o.isPickable=true;o.metadata={kontur:h};return o};
  const large=hot(9.81,.9,'Экран · план и факт','budgetSummary');
  const monitor=hot(x-.58,z-.12,'Монитор · приёмка и оплата','budgetPayment');
  const ledger=hot(x+.69,z+.27,'Папка · расходы по статьям','budgetSummary');
  const audit=hot(5.97,1.62,'Регистры и записи по затратам','shelfRegistry');
  b('Экономика · фон экрана',9.80,1.72,.57,6.23,2.48,.13,jade);
  b('Экономика · верхняя полка',9.8,3.027,.62,6.27,.098,.23,oak);
  for(let i=0;i<15;i++){
   b('Экономика · расшивка стены',6.82+i*.426,1.68,.647,.011,2.38,.012,amber);
  }
  const largeTex=new B.DynamicTexture('Экономика · показатели',{width:1536,height:564},scene,true);
  const payTex=new B.DynamicTexture('Экономика · статус',{width:1024,height:576},scene,true);
  function screen(name,xx,yy,zz,w,h,t,spot){
   pick(v(name+' · корпус',xx,yy,zz,w+.11,h+.095,.09,black,.029),spot);
   const material=new B.StandardMaterial(name+' · антиблик',scene);
   material.diffuseTexture=t;material.emissiveTexture=t;material.emissiveColor=new B.Color3(.44,.43,.38);material.disableLighting=true;material.specularColor=B.Color3.Black();
   const mesh=B.MeshBuilder.CreatePlane(name+' · дисплей',{width:w,height:h},scene);
   mesh.position.set(xx,yy,zz+.048);mesh.rotation.y=Math.PI;mesh.material=material;pick(mesh,spot);
  }
  screen('Панель экономики',9.8,2.41,.75,5.05,1.55,largeTex,large);
  screen('Монитор экономики',monitor.x,1.43,z-.27,1.02,.565,payTex,monitor);
  function paint(s){
   const out=E.report(),a=largeTex.getContext(),p=payTex.getContext(),pay=E.payStatus(s);
   a.fillStyle='#1d312c';a.fillRect(0,0,1536,564);
   a.fillStyle='#ddc297';a.font='700 28px system-ui';a.fillText('КОНТУР / ЭКОНОМИКА  ·  УЧЕБНОЕ ДЕЛО № 001',61,55);
   a.fillStyle='#fff1d6';a.font='700 67px system-ui';a.fillText('Работы по заявке',60,147);
   for(const [i,[title,num,sub]] of [['План',out.plan,'БЮДЖЕТ'],['Факт',out.actual,'РАСХОДЫ'],['Остаток',out.variance,'НЕ ПРИБЫЛЬ']].entries()){
    const xx=60+i*476;
    a.fillStyle=i===2?'#3c5241':'#304940';a.fillRect(xx,210,459,235);
    a.fillStyle='#dec496';a.font='650 26px system-ui';a.fillText(sub,xx+28,255);
    a.fillStyle='#f0e9d9';a.font='600 40px system-ui';a.fillText(title,xx+28,328);
    a.fillStyle='#fff7e8';a.font='700 53px system-ui';a.fillText(E.money(num),xx+28,403,401);
   }
   a.fillStyle='#d1dbc9';a.font='600 30px system-ui';a.fillText('Бюджет использован на '+E.percent(out.used)+'     ·     '+pay.short,60,523,1418);
   p.fillStyle='#172d29';p.fillRect(0,0,1024,576);
   p.fillStyle='#dfc08d';p.font='700 36px system-ui';p.fillText('ДЕЛО № 001 / РАСЧЁТЫ',67,104);
   p.fillStyle='#fff5dc';p.font='700 61px system-ui';p.fillText(pay.short,65,261,914);
   p.fillStyle='#d3dcd2';p.font='500 37px system-ui';p.fillText('Учебная отметка без платежа',68,377);
   p.fillStyle='#dfc08d';p.font='700 30px system-ui';p.fillText('ОТКРЫТЬ КОНТРОЛЬ ОПЛАТЫ',69,492);
   largeTex.update();payTex.update();
  }
  v('Экономика · столешница',x,.826,z,3.69,.118,1.27,oak,.041);
  for(const xx of [x-1.58,x+1.58]){
    v('Экономика · дуга стола',xx,.375,z,.088,.746,1.01,black,.023);
    b('Экономика · пятка опоры',xx,.042,z,.14,.075,1.08,black);
  }
  v('Экономика · кожаная подложка',x-.52,.894,z+.148,1.45,.019,.68,pad,.008);
  v('Экономика · стойка монитора',monitor.x,1.088,z-.322,.068,.40,.079,black,.016);
  v('Экономика · основание монитора',monitor.x,.914,z-.322,.42,.043,.31,black,.022);
  pick(v('Экономика · клавиатура',monitor.x,.919,z+.212,.69,.034,.223,black,.016),monitor);
  for(let i=0;i<13;i++)for(let j=0;j<4;j++)b('Экономика · клавиша',monitor.x-.313+i*.052,.941,z+.133+j*.049,.045,.009,.038,jade);
  pick(v('Экономика · учётная папка',ledger.x,.934,ledger.z,.59,.084,.43,finish.leather,.017),ledger);
  pick(v('Экономика · блок страниц',ledger.x,.94,ledger.z+.022,.531,.054,.405,finish.linen,.012),ledger);
  const cover=label('РАСХОДЫ','ПЛАН И ФАКТ','#2a4339',ledger.x,.98,ledger.z,.54,.38,-1);
  cover.rotation.x=Math.PI/2;pick(cover,ledger);
  v('Экономика · кресло сиденье',x+.14,.535,z-.94,.68,.17,.64,cloth,.080);
  v('Экономика · кресло спинка',x+.14,.9,z-1.18,.69,.58,.135,cloth,.071);
  v('Экономика · кресло основание',x+.14,.26,z-.952,.10,.50,.10,black,.019);
  b('Экономика · стойка архива',5.92,.91,1.31,1.60,1.81,.54,jade);
  for(const y of [.31,.66,1.01,1.36]){
   pick(v('Экономика · фасад архива',5.92,y,1.60,1.53,.292,.075,oak,.015),audit);
   pick(v('Экономика · ручка архива',5.92,y,1.657,.28,.035,.081,amber,.013),audit);
  }
  pick(label('РЕГИСТРЫ','ПЛАН · ФАКТ · ОПЛАТА','#253e37',5.92,1.94,1.63,1.58,.27,-1),audit);
  const sofaX=3.1,sofaZ=2.67;
  v('Экономика · диван основание',sofaX,.258,sofaZ,3.01,.30,.98,cloth,.1);
  v('Экономика · диван спинка',sofaX,.81,sofaZ-.36,3.11,.65,.23,cloth,.102);
  for(const xx of [1.68,4.52])v('Экономика · диван подлокотник',xx,.61,sofaZ,.302,.44,1.06,cloth,.11);
  for(const xx of [2.22,3.1,3.98]){
   v('Экономика · диван сиденье',xx,.44,sofaZ,.85,.17,.77,cloth,.076);
   v('Экономика · диван подушка',xx,.80,sofaZ-.24,.85,.43,.18,cloth,.088).rotation.x=.18;
  }
  const cushion=v('Экономика · акцентная подушка',3.78,.696,sofaZ+.11,.42,.42,.16,jade,.078);cushion.rotation.z=.22;
  v('Экономика · переговорный стол',sofaX,.502,3.99,1.56,.094,.74,oak,.055);
  for(const sx of [2.52,3.68])b('Экономика · опора стола',sx,.256,3.99,.073,.51,.54,black);
  const inside=scene.meshes.slice(first);
  const sunLamp=new B.PointLight('Экономика · рассеянный тёплый свет',new B.Vector3(8.77,2.78,4.27),scene);
  sunLamp.includedOnlyMeshes=inside;sunLamp.diffuse=new B.Color3(1,.89,.74);sunLamp.range=9;sunLamp.intensity=.48;
  const shadow=texture('Экономика · мягкая тень',128,(c,n)=>{
   const grad=c.createRadialGradient(n/2,n/2,n*.1,n/2,n/2,n*.49);
   grad.addColorStop(0,'rgba(0,0,0,.37)');grad.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=grad;c.fillRect(0,0,n,n);
  });
  shadow.hasAlpha=true;
  const sm=new B.StandardMaterial('Экономика · контактные тени',scene);
  sm.diffuseTexture=shadow;sm.useAlphaFromDiffuseTexture=true;sm.disableLighting=true;sm.specularColor=B.Color3.Black();
  for(const [sx,sz,w,d] of [[x,z,5.2,2.46],[3.1,2.67,4.0,1.5],[3.1,3.99,2.2,1.4],[5.92,1.31,2.3,1.5]]){
   const mesh=B.MeshBuilder.CreateGround('Экономика · тень',{width:w,height:d},scene);
   mesh.position.set(sx,.031,sz);mesh.material=sm;mesh.isPickable=false;
  }
  return {entry:{x:x-.09,z:6.22},update:paint,obstacles:[[x,z,3.69,1.27],[x+.14,z-.95,.75,.72],[5.92,1.31,1.60,.56],[3.1,2.67,3.03,1.00],[3.1,3.99,1.56,.74]]};
 };
})();

(()=>{"use strict";
window.buildSafetyRoom=({B,scene,box,m,surface,label,wood,walnut,trim,bronze,paper,stone,olive,wool,light,room,spots})=>{
 const x=8.4,z=18.2;
 const forest=m('Эмаль шкафа','#263f38'),edge=m('Кромка шкафа','#192826'),black=m('Корпус монитора','#151d20');
 const darkw=surface(m('Натуральный орех','#897051'),'wood',1,1,'#827057');
 const floor=surface(m('Дубовые доски','#c4a98b'),'wood',10,14,'#ceba9f');
 const rug=surface(m('Шерсть · тёплый графит','#323b36'),'fabric',9,7,'#4e584d');
 const leather=surface(m('Седельная кожа','#755236'),'fabric',3,3,'#8c6446');
 const red=m('Корешок','#943e32'),linen=m('Лён','#b7a288'),white=m('Страницы','#f4e8d0');
 const moss=m('Мох','#4c6244'),leaf=m('Листья','#536d41');
 const b=box;
 const px=12.05,pz=20.94,face=pz-.435;
 b('Дубовый пол',8,-.021,17.5,15.82,.05,8.82,floor);
 b('Плинтус',8,.08,21.81,15.8,.16,.043,walnut);
 b('Плинтус',.19,.08,17.5,.04,.16,8.7,walnut);
 b('Плинтус',15.86,.08,17.5,.04,.16,8.7,walnut);
 b('Фриз',8,2.99,21.78,15.6,.09,.15,walnut);
 b('Ковёр под рабочим столом',8.1,.012,17.51,5.65,.014,3.65,rug);
 for(const xx of [5.38,10.82])b('Кант ковра',xx,.019,17.51,.046,.009,3.53,linen);
 for(const zz of [15.77,19.25])b('Кант ковра',8.1,.019,zz,5.45,.009,.042,linen);
 b('Ковёр в зоне отдыха',3.12,.012,19.38,3.82,.019,3.55,wool);
 // Low lounge seating and a layered architectural wall.
 b('Диван · цоколь',2.87,.22,20.52,3.1,.27,.98,walnut);
 b('Диван · спинка',2.87,.76,20.92,3.20,.69,.24,olive);
 for(const xx of [1.41,4.33])b('Диван · подлокотник',xx,.61,20.49,.27,.46,1.06,olive);
 for(const xx of [1.95,2.87,3.79]){
  b('Диван · подушка сиденья',xx,.44,20.48,.886,.16,.77,olive);
  const pillow=b('Диван · подушка спинки',xx,.78,20.72,.86,.48,.19,olive);pillow.rotation.x=-.12;
 }
 b('Журнальный стол · столешница',3.1,.51,18.85,1.53,.085,.76,darkw);
 for(const xx of [2.52,3.68])for(const zz of [18.59,19.11])b('Журнальный стол · опора',xx,.25,zz,.07,.5,.07,trim);
 b('Книга в зоне отдыха',2.79,.58,18.82,.32,.05,.24,linen);
 for(let xx=5.18;xx<=8.02;xx+=.12)b('Рейка в кабинете',xx,1.48,21.62,.065,2.9,.105,walnut);
 b('Рамка стенда',6.58,1.88,21.48,2.36,.69,.10,walnut);
 label('ОХРАНА ТРУДА','ДОПУСК · РИСКИ · ЖУРНАЛЫ','#173b33',6.58,1.88,21.417,2.28,.61,1);
 // Desk objects are independently clickable, while standing next to them.
 b('Стол · столешница',x,.82,z,3.95,.105,1.24,darkw);
 b('Стол · экран',x,.46,z+.51,3.8,.57,.07,walnut);
 for(const xx of [x-1.80,x+1.80])for(const zz of [z-.46,z+.46])b('Стол · опора',xx,.39,zz,.105,.78,.12,trim);
 b('Стол · настольный коврик',x+.1,.878,z-.11,1.52,.015,.67,leather);
 const hot=(dx,dz,caption,kind)=>{const o={x:dx,z:dz,caption,kind,room};spots.push(o);return o};
 const pick=(asset,h)=>{asset.isPickable=true;asset.metadata={kontur:h};return asset};
 const book=hot(x-1.16,z-.33,'Книга · меры безопасности','book');
 const journal=hot(x-.18,z-.39,'Журнал на столе','journal');
 const screen=hot(x+1.11,z+.09,'Монитор · открыть дело','screen');
 function volume(name,xx,zz,c,h){
  pick(b(name,xx,.923,zz,.55,.083,.40,c),h);pick(b(name+' · страницы',xx,.925,zz-.01,.506,.057,.387,white),h);
  const cover=pick(b(name+' · обложка',xx,.969,zz,.55,.014,.401,c),h);
  for(let k=0;k<2;k++)pick(b(name+' · тиснение',xx,.978,zz+.10-k*.043,.33-k*.05,.0035,.012,bronze),h);
  return cover;
 }
 volume('Книга',book.x,book.z,forest,book);
 volume('Журнал',journal.x,journal.z,red,journal);
 b('Подставка',screen.x,.906,z+.33,.48,.045,.34,black);
 b('Стойка монитора',screen.x,1.12,z+.38,.065,.43,.072,trim);
 pick(b('Монитор',screen.x,1.44,z+.32,.95,.55,.076,black),screen);
 pick(b('Клавиатура',screen.x,.902,z-.17,.70,.035,.24,black),screen);
 const displayLabel=label('ДЕЛО № 001','УЧЕБНАЯ КАРТОЧКА · ОХРАНА ТРУДА','#18363c',screen.x,1.44,z+.277,.89,.48,1);
 pick(displayLabel,screen);
 b('Лампа · стойка',x-1.58,1.05,z+.40,.055,.41,.06,bronze);
 b('Лампа · рассеиватель',x-1.55,1.27,z+.29,.32,.045,.29,light);
 // Cabinet frame, separate hinged leaves, books and registers at real 3D positions.
 const width=2.86, mid=2.26;
 const cab=hot(px,face-.08,'Открыть дверцы шкафа','cabinet');
 const binderA=hot(px-.79,face+.15,'Журнал в шкафу','shelfJournal');
 const binderB=hot(px+.16,face+.15,'Дело № 001','shelfCase');
 const binderC=hot(px+.82,face+.15,'Регистры','shelfRegistry');
 const boards=[];
 boards.push(b('Шкаф · задняя панель',px,1.19,pz+.401,width,2.30,.08,walnut));
 for(const xx of [px-width/2+.052,px+width/2-.052])boards.push(b('Шкаф · боковина',xx,1.19,pz,.104,2.30,.87,walnut));
 for(const yy of [.11,.74,1.35,1.91,mid+.05])boards.push(b('Шкаф · полка',px,yy,pz,width-.12,.075,.88,darkw));
 boards.push(b('Шкаф · цоколь',px,.055,pz,width-.15,.11,.75,edge));
 for(const [s,h,yy,c,tag] of [[0,binderA,.756,red,'ЖУРНАЛ'],[1,binderB,.756,forest,'ДЕЛО'],[2,binderC,.756,linen,'РЕГИСТРЫ']]){
  for(let i=0;i<3;i++){
   const xx=h.x+(i-1)*.16;
   pick(b(tag+' · папка',xx,yy+.24,pz-.064,.14,.414,.36,c),h);
   pick(b(tag+' · этикетка',xx,yy+.265,pz-.249,.086,.13,.008,paper),h);
   pick(b(tag+' · кольцо',xx,yy+.133,pz-.25,.032,.035,.013,bronze),h);
  }
  pick(label(tag,'УЧЕБНЫЕ ДАННЫЕ','#243d33',h.x,1.32,pz-.455,.53,.105,1),h);
 }
 for(let row=0;row<2;row++)for(let i=0;i<8;i++)b('Архивная папка',px-1.10+.30*i,1.56+.53*row,pz-.045,.20,.32,.29,i%3===0?red:i%3===1?leather:linen);
 const doors=[-1,1].map(sign=>{
  const pivot=new B.TransformNode('Петля шкафа '+sign,scene);pivot.position.set(px+sign*(width/2-.083),0,face-.024);
  function panel(name,lx,y,depth,w,h,d,mat){
   const o=pick(b(name,0,0,0,w,h,d,mat),cab);o.parent=pivot;o.position.set(lx,y,depth);return o;
  }
  const center=-sign*.657;
  panel('Дверца шкафа',center,1.19,0,1.302,2.17,.069,forest);
  panel('Филёнка дверцы',center,1.19,-.039,1.14,1.97,.027,edge);
  panel('Вставка дверцы',center,1.19,-.057,1.08,1.91,.026,forest);
  panel('Ручка шкафа',-sign*1.15,1.14,-.098,.039,.234,.068,bronze);
  return [pivot,sign];
 });
 const dl=label('ШКАФ ДОКУМЕНТОВ','ЖУРНАЛЫ · ДЕЛА · РЕГИСТРЫ','#234036',px,2.58,face-.087,2.37,.35,1);pick(dl,cab);
 for(const lx of [4.4,8.4,12.1]){
  b('Подвесной свет · крепление',lx,3.05,18.3,.065,.30,.065,trim);
  b('Подвесной свет · корпус',lx,2.892,18.3,2.4,.079,.192,edge);
  b('Подвесной свет · рассеиватель',lx,2.845,18.3,2.27,.025,.153,light);
 }
 for(const [xx,zz] of [[4.8,21.34],[14.2,21.42]]){
  b('Кашпо',xx,.25,zz,.42,.50,.43,trim);
  b('Мох',xx,.52,zz,.40,.065,.40,moss);
  for(let i=0;i<9;i++){
   const a=i*2.4, d=.19+(i%4)*.055;
   const o=B.MeshBuilder.CreateSphere('Лист',{diameter:1,segments:7},scene);o.material=leaf;o.isPickable=false;
   o.scaling.set(.115,.38+(i%3)*.07,.045);
   o.position.set(xx+Math.cos(a)*d,.78+(i%4)*.12,zz+Math.sin(a)*d);
   o.rotation.set(Math.sin(a)*.65,a,Math.cos(a)*.65);
  }
 }
 const shadow=new B.DynamicTexture('Контактная тень',{width:128,height:128},scene,true);
 const c=shadow.getContext(),g=c.createRadialGradient(64,64,10,64,64,63);
 g.addColorStop(0,'rgba(0,0,0,.46)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,128,128);shadow.hasAlpha=true;shadow.update();
 const sh=new B.StandardMaterial('Мягкие тени от мебели',scene);sh.diffuseTexture=shadow;sh.useAlphaFromDiffuseTexture=true;sh.disableLighting=true;sh.emissiveColor=B.Color3.Black();sh.specularColor=B.Color3.Black();
 for(const [sx,sz,w,d] of [[x,z,5.7,2.9],[px,pz,4,2.4],[2.87,20.3,4.3,2.2],[3.1,18.85,2.8,1.72]]){
  const o=B.MeshBuilder.CreateGround('Тень мебели',{width:w,height:d},scene);o.position.set(sx,.032,sz);o.material=sh;o.isPickable=false;
 }
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let opened=false;
 return {
  obstacles:[[x,z,3.95,1.24],[px,pz,width,.96],[2.87,20.54,3.23,1.09],[3.1,18.85,1.53,.76],[4.8,21.34,.47,.47],[14.2,21.42,.47,.47]],
  isVisible:h=>h.room.id!=='safety'||(!h.kind.startsWith('shelf')||opened),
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
   for(const [d,sign] of doors){const next=opened?-sign*1.61:0;d.rotation.y+=(next-d.rotation.y)*(reduce?1:Math.min(1,dt*8));}
  }
 };
};
})();

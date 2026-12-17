(function(root){
  'use strict';
  const SVG='http://www.w3.org/2000/svg', W=1672, H=941;
  const here=document.currentScript?.src || document.baseURI;
  const defs=[
    {id:'tasks',title:'Кабинет задач',lines:['Кабинет','задач'],quad:[[113,25],[293,136],[293,899],[245,941],[113,941]],hinge:293,cx:206,cy:329,w:98,h:64,skew:.23},
    {id:'reports',title:'Отчёты',lines:['Отчёты'],quad:[[486,253],[533,292],[533,704],[486,739]],hinge:486,cx:505,cy:402,w:27,h:35,skew:.16},
    {id:'leader',title:'Руководитель',lines:['Руководитель'],quad:[[762,340],[898,340],[898,646],[762,646]],hinge:762,cx:829,cy:425,w:65,h:26,skew:0},
    {id:'supply',title:'Закупки',lines:['Закупки'],quad:[[1140,294],[1193,245],[1193,743],[1140,704]],hinge:1193,cx:1173,cy:402,w:28,h:35,skew:-.16},
    {id:'safety',title:'Охрана труда',lines:['Охрана','труда'],quad:[[1390,136],[1582,25],[1582,941],[1434,941],[1390,902]],hinge:1390,cx:1482,cy:328,w:104,h:64,skew:-.24},
  ];
  const path=d=>'M'+d.map(p=>p.join(' ')).join(' L')+' Z';
  const e=(name,attrs={})=>{
    const n=document.createElementNS(SVG,name);
    Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v))); return n;
  };
  const html=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n};
  const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
  const ease=q=>1-(1-q)**3;
  let count=0;
  function mount(container, options={}){
    if(!(container instanceof Element)) throw new TypeError('Corridor container is required');
    const uid='ssaphall'+(++count)+'-', scene=html('section','ssap-corridor');
    scene.setAttribute('aria-label','Коридор рабочих кабинетов');
    const view=html('div','ssap-corridor__viewport');
    const guide=html('div','ssap-corridor__guide'), heading=html('strong',''), note=html('span','');
    heading.textContent='Коридор ALSAT';
    note.textContent=matchMedia('(pointer:coarse)').matches?'Коснитесь двери. Проведите вбок для обзора.':'Наведите указатель на дверь или нажмите, чтобы войти';
    guide.append(heading,note);
    const svg=e('svg',{viewBox:'0 0 '+W+' '+H,class:'ssap-corridor__scene',role:'group','aria-label':'Двери кабинетов'});
    const lib=e('defs');
    const mkGrad=(grad,attrs,stops)=>{
      const g=e(grad,attrs);stops.forEach(([at,color,opacity])=>{const v=e('stop',{offset:at,'stop-color':color});if(opacity!=null)v.setAttribute('stop-opacity',opacity);g.append(v)});lib.append(g);
    };
    mkGrad('linearGradient',{id:uid+'metal',x1:'2%',y1:'6%',x2:'90%',y2:'96%'},[['0%','#695844'],['22%','#41372d'],['53%','#3e3024'],['57%','#3a2e24'],['92%','#211a16'],['100%','#221812']]);
    mkGrad('linearGradient',{id:uid+'edge',x1:'0%',y1:'0%',x2:'100%',y2:'100%'},[['0%','#c4a37d'],['35%','#84694b'],['72%','#503a27'],['100%','#917657']]);
    mkGrad('radialGradient',{id:uid+'screw',cx:'33%',cy:'25%'},[['0%','#fff2cd'],['42%','#c3a284'],['100%','#4b3623']]);
    mkGrad('linearGradient',{id:uid+'void',x1:'0%',y1:'0%',x2:'100%',y2:'100%'},[['0%','#180e09'],['57%','#543522'],['100%','#9b673c']]);
    mkGrad('linearGradient',{id:uid+'floor',x1:'0%',y1:'0%',x2:'0%',y2:'100%'},[['0%','#936c4a'],['100%','#c99b6d']]);
    svg.append(lib);
    const imageHref=options.background||new URL('corridor.webp',here).href;
    const photo=()=>e('image',{href:imageHref,x:0,y:0,width:W,height:H,preserveAspectRatio:'none'});
    svg.append(photo());
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let busy=false,alive=true,openFrame=0,activeClip=null;
    const timers=new Map();
    const parts=new Map();
    const rooms=options.rooms?defs.flatMap(item=>options.rooms[item.id]?[{...item,...options.rooms[item.id]}]:[]):defs;
    const hitLayer=e('g'),front=e('g',{'pointer-events':'none'}),plates=e('g',{'pointer-events':'none'});
    svg.append(front,plates,hitLayer);
    const dim=e('rect',{x:0,y:0,width:W,height:H,class:'ssap-corridor__dim'});
    svg.append(dim);
    function drawSign(part, hover){
      const {room:r,sign}=part;
      const factor=clamp(hover,0,1), base=Math.max(r.w*1.2,61);
      const width=base+(Math.min(255,Math.max(200,base*1.65))-base)*factor;
      const height=width*.4;
      const targetX=clamp(r.cx+(r.cx<W/2?54:-54),142,W-142);
      const x=r.cx+(targetX-r.cx)*factor, y=r.cy-14*factor;
      const shear=r.skew*(1-factor);
      sign.setAttribute('transform',`matrix(${width/200} ${shear*width/200} 0 ${height/80} ${x} ${y})`);
      part.hover=factor;
    }
    function setHover(part,target){
      if(busy||!alive)return;
      const existing=timers.get(part);
      if(existing) cancelAnimationFrame(existing);
      const startValue=part.hover, start=performance.now(), duration=motion.matches?0:265;
      if(target>0)plates.append(part.sign);
      if(!duration){drawSign(part,target);return}
      const frame=(now)=>{
        const t=Math.min(1,(now-start)/duration);
        drawSign(part,startValue+(target-startValue)*ease(t));
        if(t<1)timers.set(part,requestAnimationFrame(frame));else timers.delete(part);
      };
      timers.set(part,requestAnimationFrame(frame));
    }
    function makeSign(room){
      const plate=e('g',{class:'ssap-corridor__plate'});
      plate.append(e('rect',{x:-101,y:-39,width:202,height:82,rx:5,fill:'#170e0b',opacity:.58}),
        e('rect',{x:-100,y:-40,width:200,height:80,rx:4,fill:`url(#${uid}metal)`,stroke:`url(#${uid}edge)`,'stroke-width':2}));
      for(let i=0;i<13;i++)plate.append(e('path',{d:`M -94 ${-33+i*5.4} h 188`,stroke:i%2?'#f2d3a9':'#050402','stroke-opacity':i%2?.115:.29,'stroke-width':.7}));
      for(const x of [-89,89])for(const y of [-29,29])plate.append(e('circle',{cx:x,cy:y,r:4,fill:`url(#${uid}screw)`}),e('path',{d:`M ${x-1.8} ${y+1.5} l 3.6 -3`,stroke:'#492f19','stroke-width':.85}));
      const lines=room.lines||[room.title];
      const font=Math.min(lines.length===1?30:25,155/(Math.max(...lines.map(v=>v.length))*.61));
      let index=0;
      for(const row of lines){
        const y=font*.35+(index++-(lines.length-1)/2)*font*1.13;
        const txt=e('text',{class:'ssap-corridor__lettering',x:0,y,'font-size':font});
        txt.textContent=row;plate.append(txt);
      }
      return plate;
    }
    function hideAllHover(){
      for(const p of parts.values()){
        const timer=timers.get(p);if(timer)cancelAnimationFrame(timer);
        drawSign(p,0);
      }
      timers.clear();
    }
    function fire(room){
      const detail={id:room.id,title:room.title};
      const ev=new CustomEvent('alsat:cabinet-enter',{detail,bubbles:true});
      scene.dispatchEvent(ev);
      options.onEnter?.(detail);
    }
    function reset(){
      if(!alive)return;
      if(openFrame)cancelAnimationFrame(openFrame);
      front.replaceChildren();activeClip?.remove();activeClip=null;dim.style.opacity='0';
      busy=false;scene.removeAttribute('data-opening');scene.removeAttribute('aria-busy');
      for(const p of parts.values()){
        plates.append(p.sign);
        if(!p.room.locked)p.target.removeAttribute('aria-disabled');
      }
      hideAllHover();
    }
    function open(room){
      if(room.locked)return;
      const part=parts.get(room.id);
      if(busy||!alive||!part)return;
      busy=true;hideAllHover();scene.dataset.opening=room.id;scene.setAttribute('aria-busy','true');
      for(const item of parts.values())item.target.setAttribute('aria-disabled','true');
      const clip=e('clipPath',{id:uid+room.id+'leaf',clipPathUnits:'userSpaceOnUse'});clip.append(e('path',{d:path(room.quad)}));lib.append(clip);activeClip=clip;
      const inset=e('g',{'clip-path':`url(#${uid+room.id}leaf)`});
      const allX=room.quad.map(pt=>pt[0]), allY=room.quad.map(pt=>pt[1]);
      const left=Math.min(...allX), right=Math.max(...allX), top=Math.min(...allY), bottom=Math.max(...allY);
      inset.append(e('rect',{x:left,y:top,width:right-left,height:bottom-top,fill:`url(#${uid}void)`}));
      if(options.interior){
        const url=typeof options.interior==='function'?options.interior(room):options.interior;
        if(url)inset.append(e('image',{href:url,x:left,y:top,width:right-left,height:bottom-top,preserveAspectRatio:'xMidYMid slice',opacity:.68}));
      }
      inset.append(e('path',{d:`M ${left} ${bottom} L ${left+(right-left)*.29} ${bottom-(bottom-top)*.2} H ${right-(right-left)*.21} L ${right} ${bottom} Z`,fill:`url(#${uid}floor)`,opacity:.85}));
      const leaf=e('g'), photograph=e('g',{'clip-path':`url(#${uid+room.id}leaf)`});
      photograph.append(photo(),part.sign);
      leaf.append(photograph,e('path',{d:path(room.quad),fill:'none',stroke:'#3c2516','stroke-width':3,opacity:.77}));
      front.append(inset,leaf);
      const started=performance.now(), duration=motion.matches?0:510;
      if(!duration){fire(room);return}
      const hinge=room.hinge, side=room.cx>hinge?1:-1;
      const f=now=>{
        if(!alive)return;
        const raw=Math.min(1,(now-started)/duration), q=ease(raw);
        const angle=q*1.42, scale=Math.cos(angle), shear=Math.sin(angle)*.38*side;
        leaf.setAttribute('transform',`matrix(${scale} ${shear} 0 1 ${hinge*(1-scale)} ${-hinge*shear})`);
        dim.style.opacity=String(Math.max(0,(raw-.62)/.38)*.82);
        if(raw<1)openFrame=requestAnimationFrame(f);else{openFrame=0; fire(room)}
      };
      openFrame=requestAnimationFrame(f);
    }
    for(const room of rooms){
      const group=e('g',{class:'ssap-corridor__target',role:'button',tabindex:0,'aria-label':'Открыть: '+room.title,'data-room':room.id});
      if(room.locked){group.removeAttribute('role');group.removeAttribute('tabindex');group.setAttribute('aria-disabled','true');group.setAttribute('aria-label',room.title);}
      group.append(e('path',{d:path(room.quad),fill:'#000','fill-opacity':0,'pointer-events':'all'}));
      const p={room,sign:makeSign(room),target:group,hover:0};parts.set(room.id,p);drawSign(p,0);plates.append(p.sign);hitLayer.append(group);
      group.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse'||ev.pointerType==='pen')setHover(p,1)});
      group.addEventListener('pointerleave',()=>{if(!group.matches(':focus-visible'))setHover(p,0)});
      group.addEventListener('focus',()=>{if(group.matches(':focus-visible'))setHover(p,1)});
      group.addEventListener('blur',()=>{if(!group.matches(':hover'))setHover(p,0)});
      group.addEventListener('click',()=>open(room));
      group.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();open(room)}});
    }
    view.append(svg);scene.append(view);if(options.guide!==false)scene.append(guide);
    container.replaceChildren(scene);
    return {element:scene, reset, open(id){open(parts.get(id)?.room||{})},destroy(){reset();alive=false;scene.remove()}};
  }
  root.AlsatCorridor={mount};
})(window);

(function(root){
  'use strict';
  const scaleX=1672/1344, scaleY=941/756;
  const point=([x,y])=>[x*scaleX,y*scaleY];
  const geom=(quad,hinge,x,y,w,h,skew)=>({quad:quad.map(point),hinge:hinge*scaleX,cx:x*scaleX,cy:y*scaleY,w:w*scaleX,h:h*scaleY,skew});
  root.AlsatLoungeRooms={
    reports:geom([[78,0],[276,96],[276,756],[78,756]],78,188.5,253,81,57,.23),
    leader:geom([[326,123],[406,176],[406,623],[326,711]],326,367,293,43,36,.18),
    supply:geom([[939,177],[1022,122],[1022,711],[939,635]],1022,982,296,41,36,-.20),
    safety:geom([[1068,99],[1271,0],[1271,756],[1068,756]],1271,1170,255,85,57,-.26)
  };
})(window);

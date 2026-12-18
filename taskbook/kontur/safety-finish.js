(()=>{"use strict";
// Small procedural textures and rounded solid meshes. No view-dependent image substitutes.
window.konturSafetyFinish=({B,scene,m,box})=>{
 const rng=(seed=713)=>()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 function tx(name,size,draw,sampling=B.Texture.TRILINEAR_SAMPLINGMODE){
  const t=new B.DynamicTexture(name,{width:size,height:size},scene,true,sampling);
  draw(t.getContext(),size);t.update();t.anisotropicFilteringLevel=8;return t;
 }
 function tint(name,hex,gloss,spec){
  const a=m(name,hex);a.specularPower=gloss;a.specularColor=new B.Color3(spec,spec*.89,spec*.74);return a;
 }
 function applyImage(material,path,u,v){
  const t=new B.Texture('materials/'+path+'.webp',scene,false,false,B.Texture.TRILINEAR_SAMPLINGMODE);
  t.uScale=u;t.vScale=v;t.anisotropicFilteringLevel=8;material.diffuseTexture=t;return material;
 }
 const oak=tint('Дуб · матовое масло','#ebd0af',35,.085);
 const plank=tx('Дуб · половицы',1024,(c,n)=>{
  const r=rng(721), width=n/8;
  c.fillStyle='#695741';c.fillRect(0,0,n,n);
  for(let i=0;i<8;i++){
   const left=i*width, shift=Math.round(r()*n), rows=[shift-n,shift,shift+n];
   for(const row of rows){
    const h=47+Math.round(r()*8), s=33+Math.round(r()*9), lum=50+Math.round(r()*15);
    const base=c.createLinearGradient(left,0,left+width,0);
    for(const [j,add] of [[0,-11],[.017,5],[.15,1],[.55,-2],[.8,1],[.986,5],[1,-15]])base.addColorStop(j,'hsl('+h+' '+s+'% '+(lum+add)+'%)');
    c.fillStyle=base;c.fillRect(left+1,row+2,width-2,n-3);
    c.save();c.beginPath();c.rect(left+2,row+3,width-4,n-5);c.clip();
    for(let a=0;a<270;a++){
     const p=left+r()*width,k=r()*6,q=r()*6.28;
     c.beginPath();c.lineWidth=.3+r()*.8;
     c.strokeStyle=(a%3===0?'rgba(255,235,202,':'rgba(72,47,29,')+(r()*.13+.025)+')';
     for(let y=-10;y<=n+10;y+=20){
      const w=p+Math.sin(y*.003+q)*k+Math.sin(y*.019+q)*1.2;
      if(y===-10)c.moveTo(w,row+y);else c.lineTo(w,row+y);
     }c.stroke();
    }
    for(let a=0;a<20;a++){
     const xx=left+3+r()*(width-6), yy=row+r()*n;
     c.fillStyle='rgba(65,42,26,.13)';c.beginPath();c.ellipse(xx,yy,.58+r(),4+r()*35,0,0,Math.PI*2);c.fill();
    }
    c.restore();
   }
  }
 });
 oak.diffuseTexture=plank;plank.uScale=8;plank.vScale=4;
 const hide=tint('Оливковая шерсть · букле','#718065',21,.105);
 const fabric=tx('Шерстяное плетение',256,(c,n)=>{
  const r=rng(73);c.fillStyle='#848678';c.fillRect(0,0,n,n);
  for(let y=0;y<n;y+=3)for(let x=0;x<n;x+=3){
   const s=Math.round(120+r()*67), a=(y/3)%2===0?1:0;
   c.fillStyle='rgb('+s+','+(s+2)+','+(s-6)+')';c.fillRect(x+a,y,2,2);
   c.fillStyle='rgba(255,255,255,.14)';c.fillRect(x+a,y+2,2,1);
  }
 });
 hide.diffuseTexture=fabric;fabric.uScale=3.2;fabric.vScale=3.2;
 const textile=tx('Ковёр · рельефная графика',1024,(c,n)=>{
  const r=rng(91);c.fillStyle='#4c5049';c.fillRect(0,0,n,n);c.fillStyle='#343e39';c.fillRect(31,28,n-62,n-56);
  c.strokeStyle='#9b8b70';c.lineWidth=2.4;c.strokeRect(22,22,n-44,n-44);
  c.strokeStyle='#b3a18c';c.lineWidth=1;c.strokeRect(31,29,n-62,n-58);
  c.lineWidth=2;
  for(let i=-1000;i<1700;i+=36){
   c.strokeStyle=i%5===0?'rgba(199,177,138,.20)':'rgba(144,153,128,.16)';
   c.beginPath();c.moveTo(i,49);c.lineTo(i+n*.56,n-48);c.stroke();
   c.beginPath();c.moveTo(i,n-49);c.lineTo(i+n*.56,48);c.stroke();
  }
  c.strokeStyle='#a69677';c.lineWidth=5;c.strokeRect(48,44,n-96,n-88);
  for(let y=2;y<n;y+=2)for(let x=0;x<n;x+=3){c.fillStyle=r()<.42?'rgba(20,21,19,.13)':'rgba(246,233,213,.15)';c.fillRect(x+(y&1),y,2,1)}
 });
 const rug=tint('Шерстяной ковёр · рельеф','#ebdac2',20,.049);rug.diffuseTexture=textile;
 const walnut=applyImage(tint('Орех · сатинированное масло','#a98764',64,.16),'wood',1.1,1.7);
 const leather=applyImage(tint('Кожа · коньяк','#b48560',48,.13),'fabric',5,5);
 const brass=tint('Латунь · матовая щётка','#a78554',82,.32);
 const enamel=tint('Лак шкафа · зелёный графит','#31473d',60,.24);
 const paint=tint('Теневой паз','#212a26',38,.12);
 const anod=tint('Анодированный алюминий','#252c2d',85,.23);
 const linen=tint('Лён · тёплый песок','#c9b492',17,.06);
 const concrete=applyImage(tint('Микроцемент · известь','#e8ded0',26,.08),'plaster',3,1);
 function bevel(name,x,y,z,w,h,d,mat,radius){
  const H=[w*.5,h*.5,d*.5], rad=Math.min(radius,...H.map(v=>v*.89));
  const core=H.map(v=>v-rad),positions=[], uv=[],normals=[],index=[];
  const sums=ax=>[-H[ax],-H[ax]+rad*.25,-core[ax],core[ax],H[ax]-rad*.25,H[ax]];
  for(let ax=0;ax<3;ax++)for(const sign of [-1,1]){
   const au=(ax+1)%3,av=(ax+2)%3,rows=sums(av),cols=sums(au),first=positions.length/3;
   for(const yy of rows)for(const xx of cols){
    const a=[0,0,0];a[ax]=sign*H[ax];a[au]=xx;a[av]=yy;
    const o=a.map((v,j)=>Math.max(-core[j],Math.min(core[j],v)));
    const n=a.map((v,j)=>v-o[j]);const l=Math.hypot(...n);
    positions.push(...o.map((v,j)=>v+rad*n[j]/l));normals.push(...n.map(v=>v/l));
    uv.push((xx+H[au])/(2*H[au]),(yy+H[av])/(2*H[av]));
   }
   for(let row=0;row<5;row++)for(let col=0;col<5;col++){
    const i=first+row*6+col;
    if(sign<0)index.push(i,i+1,i+7,i,i+7,i+6);else index.push(i,i+7,i+1,i,i+6,i+7);
   }
  }
  const v=new B.VertexData();v.positions=positions;v.indices=index;v.normals=normals;v.uvs=uv;
  const mesh=new B.Mesh(name,scene);v.applyToMesh(mesh);mesh.position.set(x,y,z);mesh.material=mat;mesh.isPickable=false;return mesh;
 }
 // Directional daylight reaches each solid, warm downlights fill the window shadows.
 function lights(meshes,outside,globalSun,globalSky){
  globalSun.excludedMeshes.push(...meshes);globalSky.excludedMeshes.push(...meshes);
  const sky=new B.HemisphericLight('Кабинет · отражённый свет',new B.Vector3(.15,1,.4),scene);
  sky.diffuse=new B.Color3(.79,.88,1);sky.groundColor=new B.Color3(.43,.36,.29);sky.intensity=.92;
  sky.includedOnlyMeshes=meshes;
  const day=new B.DirectionalLight('Кабинет · свет из окон',new B.Vector3(.40,-.72,-.68).normalize(),scene);
  day.position.set(4.8,10,25.7);day.intensity=.86;day.diffuse=new B.Color3(1,.92,.79);
  day.includedOnlyMeshes=meshes;
  day.shadowFrustumSize=22;day.shadowMinZ=.2;day.shadowMaxZ=34;
  const warm=new B.PointLight('Кабинет · тёплые светильники',new B.Vector3(8.5,2.76,18.28),scene);
  warm.diffuse=new B.Color3(1,.72,.44);warm.specular=new B.Color3(.75,.64,.49);warm.intensity=.45;warm.range=8;warm.includedOnlyMeshes=meshes;
  const windowGlow=new B.PointLight('Кабинет · боковой свет',new B.Vector3(2.7,2.57,19.95),scene);
  windowGlow.diffuse=new B.Color3(.80,.89,1);windowGlow.intensity=.29;windowGlow.range=8;windowGlow.includedOnlyMeshes=meshes;
  if(!scene.getEngine().getCaps().depthTextureExtension)return ()=>{};
  const less=matchMedia('(any-pointer:coarse)').matches;
  const sg=new B.ShadowGenerator(less?512:1024,day);
  sg.usePoissonSampling=true;sg.bias=.0009;sg.normalBias=.022;sg.setDarkness(.37);
  const map=sg.getShadowMap();map.refreshRate=B.RenderTargetTexture.REFRESHRATE_RENDER_ONCE;
  for(const item of [...meshes,...outside]){
   if(/Пол$|Дубовый пол|Ковёр|Контакт|Тень|Этикетка|Страницы|рассеиватель|Стыки дубовых досок/i.test(item.name))continue;
   sg.addShadowCaster(item,false);
  }
  for(const item of meshes)item.receiveShadows=true;
  return ()=>map.resetRefreshCounter();
 }
 return {oak,hide,rug,walnut,leather,brass,enamel,paint,anod,linen,concrete,bevel,lights,tint,tx};
};
})();

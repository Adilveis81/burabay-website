(() => {
'use strict';
// Pixel coordinates on the original 1774×887 panoramas, clockwise from TL.
const rooms={
 safety:{quad:[[1489,249],[1674,222],[1674,647],[1489,630]],middle:.47,edges:[0,.47,1]},
 flow:{quad:[[1269,363],[1504,348],[1505,593],[1269,552]],middle:.45,edges:[0,.45,1]},
 budget:{quad:[[1291,283],[1516,234],[1517,623],[1291,574]],middle:.43,edges:[0,.43,1]},
 inspect:{quad:[[1322,280],[1574,239],[1574,622],[1322,587]],middle:.49,edges:[0,.19,.42,.70,1]}
};
const W=1774,H=887;
const mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t));
function surface(q,u,v){
 return lerp(lerp(q[0],q[1],u),lerp(q[3],q[2],u),v);
}
function polygon(ctx,points){
 ctx.beginPath();ctx.moveTo(...points[0]);
 for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
 ctx.closePath();
}
function triangle(ctx,img,s,d){
 const [a,b,c]=s,[i,j,k]=d;
 const dx1=b[0]-a[0],dy1=b[1]-a[1],dx2=c[0]-a[0],dy2=c[1]-a[1],det=dx1*dy2-dx2*dy1;
 if(Math.abs(det)<1e-6||d.some(p=>!p.every(Number.isFinite)))return;
 const x1=j[0]-i[0],y1=j[1]-i[1],x2=k[0]-i[0],y2=k[1]-i[1];
 const A=(dy2*x1-dy1*x2)/det,B=(dy2*y1-dy1*y2)/det,C=(dx1*x2-dx2*x1)/det,D=(dx1*y2-dx2*y1)/det;
 const mid=[(i[0]+j[0]+k[0])/3,(i[1]+j[1]+k[1])/3];
 const clip=d.map(p=>{const len=Math.hypot(p[0]-mid[0],p[1]-mid[1])||1;return [p[0]+(p[0]-mid[0])*.62/len,p[1]+(p[1]-mid[1])*.62/len]});
 ctx.save();polygon(ctx,clip);ctx.clip();
 ctx.setTransform(A,B,C,D,i[0]-A*a[0]-C*a[1],i[1]-B*a[0]-D*a[1]);ctx.drawImage(img,0,0);ctx.restore();
}
function mesh(ctx,img,from,to,nx,ny){
 const pts=[];
 for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)pts.push([from(x/nx,y/ny),to(x/nx,y/ny)]);
 for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
  const i=y*(nx+1)+x, j=i+nx+1;
  for(const indices of [[i,i+1,j],[i+1,j+1,j]])triangle(ctx,img,indices.map(n=>pts[n][0]),indices.map(n=>pts[n][1]));
 }
}
const shelf=new Image();shelf.src='panos/cabinet-shelves.webp';
function draw(ctx,room,photo,cam,t){
 if(t<=0.001||!rooms[room]||!shelf.complete||!shelf.naturalWidth)return;
 const {quad:q,edges}=rooms[room], local=(u,v)=>surface(q,u,v), fixed=(u,v)=>cam.point(...local(u,v));
 const hull=[q[0],q[1],q[2],q[3]].map(p=>cam.point(...p));
 if(hull.some(p=>!Number.isFinite(p[0]))||Math.max(...hull.map(p=>p[0]))<0||Math.min(...hull.map(p=>p[0]))>ctx.canvas.width)return;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
 ctx.save();
 const border=[];
 for(let i=0;i<=12;i++)border.push(fixed(i/12,0));
 for(let i=1;i<=12;i++)border.push(fixed(1,i/12));
 for(let i=1;i<=12;i++)border.push(fixed(1-i/12,1));
 for(let i=1;i<12;i++)border.push(fixed(0,1-i/12));
 polygon(ctx,border);ctx.clip();
 mesh(ctx,shelf,(u,v)=>[u*shelf.naturalWidth,v*shelf.naturalHeight],fixed,7,9);
 ctx.fillStyle=room==='flow'||room==='inspect'?'rgba(22,23,23,.25)':'rgba(32,15,5,.14)';
 polygon(ctx,border);ctx.fill();
 ctx.restore();
 const angle=t*1.39,co=Math.cos(angle),sn=Math.sin(angle);
 // The hinges stay fixed on the photographed frame. Near edges move toward the camera.
 for(let l=0;l<edges.length-1;l++){
  const left=edges[l],right=edges[l+1],hinge=l%2===0?left:right;
  const swing=(u,v)=>{
   const h=cam.ray(...local(hinge,v)),p=cam.ray(...local(mix(left,right,u),v));
   const length=Math.hypot(p[0]-h[0],p[2]-h[2]),rad=Math.hypot(h[0],h[2]);
   return cam.project(h[0]+(p[0]-h[0])*co-h[0]/rad*length*sn,
    mix(h[1],p[1],co),h[2]+(p[2]-h[2])*co-h[2]/rad*length*sn);
  };
  const from=(u,v)=>{const p=local(mix(left,right,u),v);return [p[0]*photo.naturalWidth/W,p[1]*photo.naturalHeight/H]};
  const outline=[];
  for(let i=0;i<=7;i++)outline.push(swing(i/7,0));
  for(let i=1;i<=8;i++)outline.push(swing(1,i/8));
  for(let i=1;i<=7;i++)outline.push(swing(1-i/7,1));
  for(let i=1;i<8;i++)outline.push(swing(0,1-i/8));
  if(outline.some(p=>!p.every(Number.isFinite)))continue;
  ctx.save();polygon(ctx,outline);ctx.clip();mesh(ctx,photo,from,swing,5,9);
  if(t>.1){ctx.fillStyle='rgba(25,16,10,'+(t*.17)+')';polygon(ctx,outline);ctx.fill()}
  ctx.restore();
  ctx.strokeStyle='rgba(36,23,12,'+(t*.55)+')';ctx.lineWidth=1.2;
  polygon(ctx,outline);ctx.stroke();
 }
}
function hit(room,x,y){
 const q=rooms[room]?.quad;if(!q)return false;
 return q.every((a,i)=>{const b=q[(i+1)%4];return (b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])>=0});
}
window.CabinetScene={draw,hit,point:(room,u,v)=>surface(rooms[room].quad,u,v),ready:()=>shelf.complete&&shelf.naturalWidth>0,whenReady:fn=>shelf.addEventListener('load',fn,{once:true})};
})();

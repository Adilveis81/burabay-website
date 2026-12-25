// Privacy gate: no form body read, contact collection, storage or forwarding.
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
export async function onRequestPost(){return json({error:"Приём персональных данных на сайте отключён. Выберите официальный канал связи самостоятельно.",code:"intake_disabled",contact:"https://alsat.asia/#contact"},503)}
export function onRequestGet(){return json({ok:false,accepting:false,service:"alsat-safety-leads"})}

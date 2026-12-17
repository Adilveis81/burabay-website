const FEED = 'https://nationalbank.kz/rss/rates_all.xml';
export async function onRequestGet(){
  try {
    const response=await fetch(FEED,{headers:{Accept:'application/rss+xml, application/xml, text/xml'},cf:{cacheTtl:900,cacheEverything:true},signal:AbortSignal.timeout(5000)});
    if(!response.ok)throw new Error('Feed unavailable');
    const xml=await response.text();
    const item=xml.match(/<item>\s*<title>\s*USD\s*<\/title>[\s\S]*?<\/item>/)?.[0];
    const date=item?.match(/<pubDate>\s*(\d{2}\.\d{2}\.\d{4})\s*<\/pubDate>/)?.[1];
    const val=item?.match(/<description>\s*([0-9]+(?:[.,][0-9]+)?)\s*<\/description>/)?.[1];
    const quant=Number(item?.match(/<quant>\s*([0-9]+)\s*<\/quant>/)?.[1]||1);
    const rate=Number(val?.replace(',','.'))/quant;
    if(!date||!Number.isFinite(rate)||rate<=0)throw new Error('USD quotation unavailable');
    return Response.json({currency:'USD',rate,date},{headers:{'Cache-Control':'public, max-age=900','X-Content-Type-Options':'nosniff'}});
  }catch{
    return Response.json({error:'Rate unavailable'},{status:503,headers:{'Cache-Control':'no-store'}});
  }
}

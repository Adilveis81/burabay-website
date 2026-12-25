// Public legacy fallback remains closed; never reads vendor data or forwards free text.
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 return res.status(410).json({error:'free_text_disabled',message:'Используйте подготовленные ответы ALSAT. Свободные сообщения не отправляются внешней модели.',faq:'https://alsat.asia/api/alsat-faq?lang=ru'});
}
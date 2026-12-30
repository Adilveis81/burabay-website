'use strict';
(()=>{
 const locale={ru:'ru-RU',kk:'kk-KZ',tr:'tr-TR',en:'en-US',uz:'uz-UZ'};
 const labels={
 ru:['Консультант ALSAT','Задайте вопрос о тарифах и услугах','Спросить','🎙 Микрофон','⏹ Закончить запись','Ответ голосом','Остановить озвучку','Популярные вопросы','Все вопросы','Я явно соглашаюсь передать запись внешнему провайдеру Microsoft Azure Speech для распознавания. Не сообщайте персональные, медицинские, служебные и конфиденциальные данные.','Записываю, говорите…','Распознаю вопрос…','Не получилось распознать. Попробуйте ещё раз или напишите вопрос.','Не удалось включить микрофон. Проверьте разрешение браузера.','Озвучка недоступна. Точный ответ показан текстом.','Скачать коммерческое предложение','Прочитайте ответ ещё раз','Вопрос','Загрузка базы ответов…','База ответов недоступна. Попробуйте обновить страницу.','Подробнее'],
 kk:['ALSAT кеңесшісі','Тарифтер мен қызметтер туралы сұрақ қойыңыз','Сұрау','🎙 Микрофон','⏹ Жазуды аяқтау','Дауысты жауап','Оқуды тоқтату','Жиі қойылатын сұрақтар','Барлық сұрақтар','Сыртқы Microsoft Azure Speech провайдеріне жазбаны тану үшін жіберуге нақты келісемін. Жеке, медициналық, қызметтік және құпия деректерді айтпаңыз.','Жазылып жатыр, сөйлеңіз…','Сұрақ танылып жатыр…','Сұрақты тану мүмкін болмады. Қайта көріңіз немесе жазыңыз.','Микрофонды қосу мүмкін болмады. Браузер рұқсатын тексеріңіз.','Дауыс қолжетімсіз. Жауап мәтін түрінде көрсетілді.','Коммерциялық ұсынысты жүктеу','Жауапты қайта тыңдау','Сұрақ','Жауаптар жүктелуде…','Жауаптар қолжетімсіз. Бетті жаңартыңыз.','Толығырақ'],
 tr:['ALSAT danışmanı','Paketler ve hizmetler hakkında sorun','Sor','🎙 Mikrofon','⏹ Kaydı bitir','Sesli yanıt','Sesi durdur','Popüler sorular','Tüm sorular','Kaydı tanıma için haricî Microsoft Azure Speech sağlayıcısına göndermeyi açıkça kabul ediyorum. Kişisel, sağlık, personel veya gizli bilgi vermeyin.','Kayıt yapılıyor, konuşun…','Soru tanınıyor…','Soru tanınamadı. Tekrar deneyin veya yazın.','Mikrofon açılamadı. Tarayıcı iznini kontrol edin.','Ses kullanılamıyor. Yanıt metin olarak gösterildi.','Ticari teklifi indir','Yanıtı tekrar dinle','Soru','Yanıtlar yükleniyor…','Yanıtlar kullanılamıyor. Sayfayı yenileyin.','Ayrıntılar'],
 en:['ALSAT consultant','Ask about packages and services','Ask','🎙 Microphone','⏹ Finish recording','Voice reply','Stop narration','Popular questions','All questions','I explicitly agree to send this recording to Microsoft Azure Speech (external provider) for transcription. Do not include any personal, health, employee or confidential information.','Recording, please speak…','Recognizing your question…','Could not recognize the question. Retry or type it.','Could not start the microphone. Check browser permission.','Voice unavailable. The exact answer is displayed as text.','Download commercial proposal','Listen to the answer again','Question','Loading prepared answers…','Answer database unavailable. Please refresh.','Details'],
 uz:['ALSAT maslahatchisi','Paketlar va xizmatlar haqida savol bering','So‘rash','🎙 Mikrofon','⏹ Yozishni tugatish','Ovozli javob','Ovozni to‘xtatish','Ko‘p beriladigan savollar','Barcha savollar','Yozuvni tashqi Microsoft Azure Speech provayderiga tanish uchun yuborishga aniq roziman. Shaxsiy, tibbiy, xodimlar yoki maxfiy ma’lumotlarni aytmang.','Yozilmoqda, gapiring…','Savol aniqlanmoqda…','Savol aniqlanmadi. Qayta urinib ko‘ring yoki yozing.','Mikrofonni yoqib bo‘lmadi. Brauzer ruxsatini tekshiring.','Ovoz mavjud emas. Javob matn ko‘rinishida ko‘rsatildi.','Tijorat taklifini yuklab olish','Javobni qayta tinglash','Savol','Javoblar yuklanmoqda…','Javoblar mavjud emas. Sahifani yangilang.','Batafsil']
 };
 const norm=x=>String(x||'').toLowerCase().replace(/ё/g,'е').replace(/[’‘ʼ]/g,"'").replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/\s+/g,' ').trim();
 const langOf=()=>{const l=String(document.documentElement.lang||'ru').toLowerCase().split(/[-_]/)[0];return labels[l]?l:'ru'};
 const all=new Map(); let playing=null,output=null,playToken=0,activeCapture=null;
 function askMatch(items,text){
  const p=norm(text);const match=items.find(r=>norm(r.question)===p);if(match)return match;let best=null,max=0;
  for(const r of items){if(r.id==='unknown')continue;const matches=r.keywords.split('|').filter(Boolean).map(norm).filter(k=>k&&p.includes(k));if(!matches.length)continue;const len=Math.max(...matches.map(k=>k.length)),w=(r.id==='overview'||r.id==='pricing'?Math.max(1,len*.6):10+len)+(matches.length-1)*2;if(w>max){max=w;best=r}}
  return best||items.find(r=>r.id==='unknown');
 }
 function getFAQ(l){if(!all.has(l))all.set(l,fetch('/api/alsat-faq?lang='+encodeURIComponent(l),{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('FAQ');return r.json()}).catch(e=>{all.delete(l);throw e}));return all.get(l)}
 function unlock(){try{const C=window.AudioContext||window.webkitAudioContext;if(C){if(!output||output.state==='closed')output=new C();if(output.state==='suspended')output.resume().catch(()=>{});}}catch{}}
 function stopAudio(){playToken++;if(playing){try{playing.stop?.();playing.pause?.();}catch{}playing=null}}
 async function speak(l,id,onError){const token=++playToken;try{
  const url='/api/alsat-voice?lang='+encodeURIComponent(l)+'&section=faq-'+encodeURIComponent(id)+'&v=7';
  if(output&&output.state==='running'){const r=await fetch(url);if(!r.ok)throw Error('speech');const decoded=await output.decodeAudioData(await r.arrayBuffer());if(token!==playToken)return;const src=output.createBufferSource();src.buffer=decoded;src.connect(output.destination);playing=src;src.start();src.onended=()=>{if(token===playToken)playing=null};}
  else{const a=new Audio(url);playing=a;await a.play();a.onended=()=>{if(token===playToken)playing=null};}
 }catch{if(token===playToken)onError()}}
 function wav(chunks,rate){
  let count=chunks.reduce((n,c)=>n+c.length,0);let data=new Float32Array(count),offset=0;
  for(const c of chunks){data.set(c,offset);offset+=c.length}const n=Math.min(240000,Math.floor(count*16000/rate)),buf=new ArrayBuffer(44+n*2),v=new DataView(buf),s=(i,t)=>{for(let j=0;j<t.length;j++)v.setUint8(i+j,t.charCodeAt(j))};
  s(0,'RIFF');v.setUint32(4,buf.byteLength-8,true);s(8,'WAVE');s(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){let x=i*rate/16000,y=(i+1)*rate/16000,a=Math.floor(x),b=Math.max(a+1,Math.floor(y)),sum=0,k=0;for(let j=a;j<Math.min(b,data.length);j++){sum+=data[j];k++}let f=Math.max(-1,Math.min(1,k?sum/k:0));v.setInt16(44+i*2,f<0?f*32768:f*32767,true)}return buf;
 }
 function mount(el){
  const p=document.createElement('section');p.className='alsat-faq-player';
  p.innerHTML='<div class="faq-head"><strong data-f-title></strong><select data-f-lang aria-label="Language"><option value="ru">Русский</option><option value="kk">Қазақша</option><option value="tr">Türkçe</option><option value="en">English</option><option value="uz">O‘zbekcha</option></select><label class="faq-voice"><input type="checkbox" data-f-voice checked><span data-f-voice-label></span></label></div><form data-f-form><label class="faq-input"><span data-f-question></span><input data-f-input type="text" maxlength="300" autocomplete="off"></label><div class="faq-actions"><button type="submit" data-f-ask></button><button type="button" data-f-mic></button><button type="button" data-f-stop></button></div></form><label class="faq-consent"><input type="checkbox" data-f-consent><span data-f-notice></span></label><p data-f-status role="status" aria-live="polite"></p><div data-f-answer class="faq-answer" hidden><h3 data-f-answer-title></h3><p data-f-answer-text></p><div class="faq-actions"><button type="button" data-f-repeat></button><a data-f-link target="_blank" rel="noopener noreferrer"></a></div></div><strong data-f-popular></strong><div data-f-quick class="faq-quick"></div><details><summary data-f-more></summary><div data-f-all class="faq-quick"></div></details><a class="faq-proposal" href="/commercial-proposal.html" data-f-proposal></a>';
  el.appendChild(p);
  const q=k=>p.querySelector('[data-f-'+k+']'),lang=q('lang'),form=q('form'),input=q('input'),voice=q('voice'),mic=q('mic'),consent=q('consent'),status=q('status'),answer=q('answer');
  let rows=[],selected=null,loaded=false,configured=false,cap=null,recognizing=false,starting=false,generation=0;
  const t=()=>labels[lang.value]||labels.ru;
  function setBusy(){const busy=!!cap||recognizing||starting;q('ask').disabled=!loaded||busy;mic.disabled=!loaded||!configured||!navigator.mediaDevices?.getUserMedia||recognizing||starting;mic.textContent=cap?t()[4]:t()[3];lang.disabled=busy;}
  function localize(){const a=t();for(const [key,i] of Object.entries({title:0,question:16,ask:2,mic:3,'voice-label':5,stop:6,popular:7,more:8,notice:9,proposal:15,repeat:16,link:20}))q(key).textContent=a[i];q('question').textContent=a[17];q('repeat').textContent=a[16];input.placeholder=a[1];input.setAttribute('aria-label',a[1]);p.setAttribute('aria-label',a[0]);setBusy()}
  function renderRows(){const quick=q('quick'),all=q('all');quick.replaceChildren();all.replaceChildren();
   for(const row of rows.filter(r=>r.id!=='unknown')){const button=()=>{const b=document.createElement('button');b.type='button';b.textContent=row.question;b.addEventListener('click',()=>{if(cap||recognizing||starting)return;unlock();show(row)});return b};if(['pricing','landing','full','premium','support','proposal'].includes(row.id))quick.appendChild(button());all.appendChild(button());}
  }
  async function loadLang(){const g=++generation;loaded=false;configured=false;selected=null;answer.hidden=true;localize();status.textContent=t()[18];
   try{const d=await getFAQ(lang.value);if(g!==generation)return;rows=d.items||[];configured=d.voice===true;loaded=rows.length>0;renderRows();status.textContent='';}catch{if(g===generation)status.textContent=t()[19];}finally{if(g===generation)setBusy()}}
  function show(row,forceVoice=false){if(!row)return;stopAudio();selected=row;answer.hidden=false;q('answer-title').textContent=row.question;q('answer-text').textContent=row.answer;q('link').hidden=!row.link;if(row.link)q('link').href=row.link;status.textContent='';if((voice.checked||forceVoice)&&configured)speak(lang.value,row.id,()=>{status.textContent=t()[14]});}
  function ask(){const txt=input.value.trim();if(!txt||!loaded)return;unlock();show(askMatch(rows,txt));}
  function cleanup(c){if(!c)return;clearTimeout(c.timer);try{c.proc.disconnect();c.source.disconnect();c.mute.disconnect()}catch{}try{c.stream.getTracks().forEach(tr=>tr.stop())}catch{}c.ctx.close().catch(()=>{});if(activeCapture===c)activeCapture=null}
  async function endCapture(send=true){const c=cap;if(!c)return;cap=null;cleanup(c);setBusy();if(!send||!consent.checked){status.textContent=t()[9];return;}
   recognizing=true;setBusy();status.textContent=t()[11];
   try{const body=wav(c.chunks,c.rate);c.chunks=[];if(body.byteLength<3244)throw Error('short');const r=await fetch('/api/alsat-mic?lang='+encodeURIComponent(lang.value),{method:'POST',headers:{'Content-Type':'audio/wav','X-ALSAT-Voice-Consent':'azure-speech-v2'},body,cache:'no-store'});if(!r.ok)throw Error('recognition');const d=await r.json();if(!d.text)throw Error('empty');input.value=d.text;show(askMatch(rows,d.text),true);}
   catch{status.textContent=t()[12];}finally{recognizing=false;setBusy()}}
  async function startCapture(){if(starting||recognizing)return;if(cap){await endCapture();return}if(!consent.checked){status.textContent=t()[9];consent.focus();return}if(activeCapture){status.textContent=t()[13];return}
   unlock();stopAudio();starting=true;setBusy();let stream,ctx;
   try{stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false});const C=window.AudioContext||window.webkitAudioContext;ctx=new C();await ctx.resume();const source=ctx.createMediaStreamSource(stream),proc=ctx.createScriptProcessor(4096,1,1),mute=ctx.createGain();mute.gain.value=0;
    const c={stream,ctx,source,proc,mute,chunks:[],rate:ctx.sampleRate,timer:null};cap=c;activeCapture=c;proc.onaudioprocess=e=>{if(cap===c)c.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)))};source.connect(proc);proc.connect(mute);mute.connect(ctx.destination);c.timer=setTimeout(()=>{if(cap===c)endCapture()},12000);status.textContent=t()[10];}
   catch{if(stream)stream.getTracks().forEach(tr=>tr.stop());if(ctx)ctx.close().catch(()=>{});status.textContent=t()[13];}finally{starting=false;setBusy();}}
  form.addEventListener('submit',e=>{e.preventDefault();ask()});
  mic.addEventListener('click',startCapture);q('stop').addEventListener('click',()=>{stopAudio();if(cap)endCapture(false);status.textContent=''});
  q('repeat').addEventListener('click',()=>{if(selected){unlock();stopAudio();show(selected,true)}});
  voice.addEventListener('change',()=>{if(!voice.checked)stopAudio()});lang.addEventListener('change',()=>{stopAudio();if(cap)endCapture(false);loadLang()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&cap)endCapture(false)});
  window.addEventListener('pagehide',()=>{if(cap)endCapture(false);stopAudio()});
  el.closest('dialog')?.addEventListener('close',()=>{if(cap)endCapture(false);stopAudio()});
  new MutationObserver(()=>{if(!cap&&!recognizing){lang.value=langOf();loadLang()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  lang.value=langOf();loadLang();
 }
 /* Та же база и тот же подбор ответа для других видов консультанта (например, часов с кукушкой) */
 window.AlsatFAQ={labels,get:getFAQ,match:askMatch,speak,stop:stopAudio,unlock};
 if(location.hostname==='alsat.asia'||location.hostname==='www.alsat.asia')document.querySelectorAll('[data-alsat-voice]').forEach(mount);
})();

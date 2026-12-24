'use strict';
(()=>{
  const synth=window.speechSynthesis;
  const strings={
    ru:['Голосовое чтение','Язык','Голос','Озвучить страницу / раздел','Стоп','Выберите доступный голос устройства. Можно выделить нужный текст.','На этом устройстве не найден голос для выбранного языка.','Браузер не поддерживает голосовое чтение.','Читаю…','Чтение остановлено.','Чтение завершено.','Не удалось озвучить текст. Проверьте голос и настройки устройства.','Нет текста для чтения.'],
    kk:['Дауыстап оқу','Тіл','Дауыс','Бетті / бөлімді оқу','Тоқтату','Құрылғыдағы қолжетімді дауысты таңдаңыз. Қажетті мәтінді белгілеуге болады.','Осы тіл үшін дауыс табылмады.','Браузер дауыстап оқуды қолдамайды.','Оқылып жатыр…','Оқу тоқтатылды.','Оқу аяқталды.','Мәтінді оқу мүмкін болмады. Дауыс параметрлерін тексеріңіз.','Оқылатын мәтін жоқ.'],
    en:['Read aloud','Language','Voice','Read page / section','Stop','Choose an available device voice. You can select text first.','No installed voice found for this language.','This browser does not support speech synthesis.','Reading…','Reading stopped.','Reading finished.','Could not read the text. Check the device voice and settings.','No text to read.'],
    tr:['Sesli okuma','Dil','Ses','Sayfayı / bölümü oku','Durdur','Cihazda kullanılabilen sesi seçin. Önce metni seçebilirsiniz.','Bu dil için ses bulunamadı.','Tarayıcı sesli okumayı desteklemiyor.','Okunuyor…','Okuma durduruldu.','Okuma tamamlandı.','Metin okunamadı. Cihaz sesini ve ayarlarını kontrol edin.','Okunacak metin yok.']
  };
  const langCodes={ru:'ru-RU',kk:'kk-KZ',en:'en-US',tr:'tr-TR',uz:'uz-UZ'};strings.uz=['Ovozli o‘qish','Til','Ovoz','Qurilma ovozida o‘qish','To‘xtatish','Qurilmadagi ovozni tanlang.','Bu til uchun ovoz topilmadi.','Brauzer ovozli o‘qishni qo‘llamaydi.','O‘qilmoqda…','O‘qish to‘xtatildi.','O‘qish yakunlandi.','Matnni o‘qib bo‘lmadi.','Matn topilmadi.'];
  const normalise=(x)=>String(x||'').toLowerCase().split(/[-_]/)[0];
  const support=!!(synth && window.SpeechSynthesisUtterance);
  const uiLang=()=>strings[normalise(document.documentElement.lang)]?normalise(document.documentElement.lang):'ru';
  const msg=(i)=>strings[uiLang()][i];
  const players=[];
  let current=0,owner=null,activeUtterance=null,cloudAudio=null,cloudReady=false;
  const cloudLabels={ru:['🔊 Озвучить обзор','Microsoft Speech · нейронная озвучка публичного обзора.','Голос Microsoft недоступен.','Чтение выделенного текста голосом устройства'],kk:['🔊 Шолуды тыңдау','Microsoft Speech · ашық шолуды дауыстап оқу.','Microsoft дауысы қолжетімсіз.','Таңдалған мәтінді құрылғы дауысы арқылы оқу'],tr:['🔊 Özeti dinle','Microsoft Speech · herkese açık özet.','Microsoft sesi kullanılamıyor.','Seçili metni cihaz sesiyle oku'],en:['🔊 Listen to overview','Microsoft Speech · neural narration of the public overview.','Microsoft voice is unavailable.','Read selected text with device voice'],uz:['🔊 Sharhni tinglang','Microsoft Speech · ochiq sharh ovozli o‘qiladi.','Microsoft ovozi mavjud emas.','Tanlangan matnni qurilma ovozida o‘qish']};
  function cloudSection(){const p=location.pathname,plan=new URLSearchParams(location.search).get('plan');if(p.startsWith('/legal'))return 'legal';if(p.includes('/taskbook/premium'))return 'office';if(p.includes('/taskbook/kontur'))return 'safety';if(p.includes('package-demo')&&['landing','basic','sales','full','premium'].includes(plan))return plan;if(p.includes('solutions')||p.includes('showrooms'))return 'services';return location.hash==='#pricing'?'pricing':'overview';}
  const cl=()=>cloudLabels[uiLang()]||cloudLabels.ru;
  function clearSpeech(){
    current++;
    activeUtterance=null;
    if(cloudAudio){cloudAudio.pause();cloudAudio.removeAttribute('src');cloudAudio.load();cloudAudio=null;}
    if(support)try{synth.cancel()}catch{}
    if(owner)owner.setBusy(false);
    owner=null;
  }
  function chunkText(text){
    const words=text.replace(/\s+/g,' ').trim().split(' ').filter(Boolean);
    let chunks=[],part='';
    for(const w of words){
      if(part && part.length+w.length+1>180){chunks.push(part);part=''}
      part+=(part?' ':'')+w;
      if(part.length>=140 && /[.!?;:]$/.test(part)){chunks.push(part);part=''}
    }
    if(part)chunks.push(part);
    return chunks;
  }
  function textToRead(){
    const selected=window.getSelection()?.toString().trim();
    if(selected)return selected;
    const open=[...document.querySelectorAll('dialog[open]')].pop();
    if(open){const selectedBody=open.querySelector('#mansur-log, #moduleBody');return selectedBody?.innerText||open.innerText||'';}
    const main=document.querySelector('main');
    if(!main)return document.body.innerText||'';
    return main.innerText||'';
  }
  function voicesFor(l){
    try{return synth.getVoices().filter(v=>normalise(v.lang)===l)}catch{return []}
  }
  function makePlayer(el){
    const p=document.createElement('div');p.className='alsat-voice-player';p.setAttribute('aria-label',msg(0));
    p.innerHTML='<strong data-vtitle></strong><label><span data-vlanglabel></span><select data-vlang aria-label="Language"><option value="ru">Русский</option><option value="kk">Қазақша</option><option value="en">English</option><option value="tr">Türkçe</option><option value="uz">O‘zbekcha</option></select></label><button type="button" data-vcloud></button><button type="button" data-vstop disabled></button><p data-vstatus role="status" aria-live="polite"></p><details class="alsat-device-voice"><summary data-vdevice></summary><label><span data-vvoicelabel></span><select data-vvoice aria-label="Voice"></select></label><button type="button" data-vread></button></details>';
    el.appendChild(p);
    const q=(key)=>p.querySelector('[data-v'+key+']');
    const l=q('lang'),v=q('voice'),r=q('read'),cloud=q('cloud'),stop=q('stop'),status=q('status');
    let lastSelection='';
    const ctl={busy:false,voices:[],setBusy(b){this.busy=b;r.disabled=b||!this.voices.length;cloud.disabled=b||!cloudReady;stop.disabled=!b}};
    l.value=uiLang();
    const labels=()=>{q('title').textContent=msg(0);q('langlabel').textContent=msg(1);q('voicelabel').textContent=msg(2);r.textContent=msg(3);q('device').textContent=cl()[3];cloud.textContent=cl()[0];cloud.title=cl()[1];stop.textContent=msg(4);p.setAttribute('aria-label',msg(0))};
    const refresh=()=>{
      labels();
      const old=v.value;ctl.voices=support?voicesFor(l.value):[];
      v.replaceChildren();
      if(!ctl.voices.length){const opt=document.createElement('option');opt.textContent='—';opt.value='';v.appendChild(opt)}
      else for(const voice of ctl.voices){const opt=document.createElement('option');opt.value=voice.voiceURI;opt.textContent=voice.name+' ('+voice.lang+')';v.appendChild(opt)}
      if(ctl.voices.some(x=>x.voiceURI===old))v.value=old;
      l.disabled=!support&&!cloudReady;v.disabled=!ctl.voices.length;r.disabled=ctl.busy||!ctl.voices.length;cloud.disabled=ctl.busy||!cloudReady;stop.disabled=!ctl.busy;
      if(!ctl.busy)status.textContent=cloudReady?cl()[1]:cl()[2];
    };
    ctl.refresh=refresh;ctl.followLang=()=>{if(!ctl.busy){l.value=uiLang();refresh()}else labels()};
    l.addEventListener('change',()=>{if(owner===ctl)clearSpeech();refresh()});
    v.addEventListener('change',()=>{if(owner===ctl)clearSpeech();refresh()});
    r.addEventListener('pointerdown',()=>{lastSelection=window.getSelection()?.toString().trim()||''});
    r.addEventListener('click',()=>{
      const voice=ctl.voices.find(x=>x.voiceURI===v.value)||ctl.voices[0];
      if(!voice){refresh();return}
      const text=lastSelection||textToRead(),chunks=chunkText(text);lastSelection='';
      if(!chunks.length){status.textContent=msg(12);return}
      clearSpeech();owner=ctl;const token=current;ctl.setBusy(true);status.textContent=msg(8);
      let index=0;
      const next=()=>{
        if(token!==current||owner!==ctl)return;
        if(index>=chunks.length){owner=null;activeUtterance=null;ctl.setBusy(false);status.textContent=msg(10);return}
        try{const u=new window.SpeechSynthesisUtterance(chunks[index++]);activeUtterance=u;u.voice=voice;u.lang=voice.lang||langCodes[l.value];u.rate=1;u.onend=next;u.onerror=()=>{if(token===current&&owner===ctl){clearSpeech();status.textContent=msg(11)}};synth.speak(u)}
        catch{clearSpeech();status.textContent=msg(11)}
      };
      next();
    });
    cloud.addEventListener('click',()=>{
      if(!cloudReady)return;clearSpeech();owner=ctl;const token=current;ctl.setBusy(true);status.textContent=msg(8);
      const audio=new Audio('/api/alsat-voice?lang='+encodeURIComponent(l.value)+'&section='+encodeURIComponent(cloudSection()));cloudAudio=audio;
      const finish=(msgText)=>{if(token!==current||owner!==ctl)return;clearSpeech();status.textContent=msgText;};
      audio.onended=()=>finish(msg(10));audio.onerror=()=>finish(cl()[2]);audio.play().catch(()=>finish(cl()[2]));
    });
    stop.addEventListener('click',()=>{if(owner===ctl){clearSpeech();status.textContent=msg(9)}});
    const dialog=el.closest('dialog');if(dialog)dialog.addEventListener('close',()=>{if(owner===ctl){clearSpeech();status.textContent=msg(9)}});
    refresh();players.push(ctl);
  }
  document.querySelectorAll('[data-alsat-voice]').forEach(makePlayer);
  if(support)synth.addEventListener?.('voiceschanged',()=>players.forEach(p=>p.refresh()));window.addEventListener('pagehide',clearSpeech);if(location.hostname==='alsat.asia'||location.hostname==='www.alsat.asia')fetch('/api/alsat-voice',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{cloudReady=d?.configured===true;players.forEach(p=>p.refresh());}).catch(()=>{});
  new MutationObserver(()=>players.forEach(p=>p.followLang())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();

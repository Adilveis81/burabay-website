/* TÄTTI — интернет-магазин условной шоколадной мастерской.
   Границы пакета SALES: корзина, заявка, калькулятор и витрина. Оплата и доставка только показаны, ничего не списывается и не отправляется. */
(()=>{
'use strict';
const{$,$$,pick,s,esc,num,money,norm,calm,csv,store}=Demo,A='/assets/demos/sales/';
const T={
 title:['TÄTTI. Шоколад поштучно','TÄTTI. Даналап шоколад','TÄTTI. Tane tane çikolata','TÄTTI. Chocolate by the piece','TÄTTI. Donalab shokolad'],
 nav:[['Собрать коробку','Готовые наборы','Для компаний'],['Қорап жинау','Дайын жиынтықтар','Компанияларға'],['Kutu hazırla','Hazır setler','Şirketler için'],['Build a box','Ready boxes','For companies'],['Quti yig‘ish','Tayyor to‘plamlar','Kompaniyalar uchun']],
 h1:['Соберите свою коробку','Өз қорабыңызды жинаңыз','Kendi kutunu hazırla','Build your own box','O‘z qutingizni yig‘ing'],
 tip:['Нажимайте на конфеты или перетаскивайте их в ячейки.','Кәмпиттерді басыңыз немесе ұяшықтарға сүйреңіз.','Çikolatalara dokunun ya da gözlere sürükleyin.','Tap the chocolates or drag them into the slots.','Shokoladlarni bosing yoki uyachalarga torting.'],
 size:['Размер коробки','Қорап өлшемі','Kutu boyu','Box size','Quti o‘lchami'],pcs:['конфет','кәмпит','çikolata','chocolates','shokolad'],
 mix:['Удивите меня','Мені таңғалдыр','Beni şaşırt','Surprise me','Meni hayratda qoldir'],wipe:['Очистить','Тазалау','Temizle','Clear','Tozalash'],
 left:['Осталось мест','Бос орын','Kalan yer','Slots left','Qolgan joy'],full:['Коробка полная','Қорап толды','Kutu doldu','The box is full','Quti to‘ldi'],
 toCart:['В корзину','Себетке','Sepete ekle','Add to cart','Savatga'],box:['Своя коробка','Өз қорабым','Kendi kutum','Your own box','O‘z qutim'],slot:['Ячейка','Ұяшық','Göz','Slot','Uyacha'],emptyS:['пусто','бос','boş','empty','bo‘sh'],takeOut:['убрать','алып тастау','çıkar','take out','olib tashlash'],
 fake:['Цены условные','Бағалар шартты','Fiyatlar örnektir','Prices are illustrative','Narxlar shartli'],
 setsH:['Готовые наборы','Дайын жиынтықтар','Hazır setler','Ready boxes','Tayyor to‘plamlar'],
 cats:{all:null,dark:['Тёмный шоколад','Қара шоколад','Bitter','Dark','Qora shokolad'],nut:['С орехами','Жаңғақпен','Fındıklı','With nuts','Yong‘oqli'],fruit:['С фруктами','Жеміспен','Meyveli','With fruit','Mevali']},
 none:['Такого набора нет. Соберите свою коробку выше.','Мұндай жиынтық жоқ. Жоғарыда өз қорабыңызды жинаңыз.','Böyle bir set yok. Yukarıda kendi kutunuzu hazırlayın.','No such box. Build your own above.','Bunday to‘plam yo‘q. Yuqorida o‘z qutingizni yig‘ing.'],
 open:['Взять за основу','Негізге алу','Temel al','Use as a base','Asos qilib olish'],
 calcH:['Подарки для всей команды','Бүкіл командаға сыйлық','Tüm ekibe hediye','Gifts for the whole team','Butun jamoaga sovg‘a'],calcP:['Двигайте ползунок: сумма считается сразу. Скидки в демо не показываем.','Жүгірткіні жылжытыңыз: сома бірден есептеледі. Демода жеңілдік көрсетілмейді.','Kaydırıcıyı oynatın, tutar hemen hesaplanır. Demoda indirim gösterilmez.','Move the slider and the total updates at once. No discounts in this demo.','Surgichni suring: summa darhol hisoblanadi. Demoda chegirma ko‘rsatilmaydi.'],
 people:['Человек','Адам','Kişi','People','Odam'],which:['Что дарим','Не сыйлаймыз','Ne hediye ediyoruz','What to give','Nima sovg‘a qilamiz'],ribbon:['Лента с именем','Аты жазылған таспа','İsimli kurdele','Name ribbon','Ismli lenta'],
 cart:['Корзина','Себет','Sepet','Cart','Savat'],cartE:['Пусто. Самое время собрать коробку.','Бос. Қорап жинайтын уақыт келді.','Boş. Kutu hazırlamanın tam zamanı.','Empty. A good moment to build a box.','Bo‘sh. Quti yig‘ish vaqti keldi.'],close:['Закрыть','Жабу','Kapat','Close','Yopish'],
 go:['Оформить','Рәсімдеу','Siparişi tamamla','Check out','Rasmiylashtirish'],back:['Назад к корзине','Себетке қайту','Sepete dön','Back to cart','Savatga qaytish'],
 get:['Как получить','Қалай аласыз','Teslimat','How to get it','Qanday olasiz'],ways:[['Самовывоз','Курьер'],['Өзім аламын','Курьер'],['Mağazadan','Kurye'],['Pick up','Courier'],['Olib ketish','Kuryer']],free:['бесплатно','тегін','ücretsiz','free','bepul'],
 pay:['Оплата','Төлем','Ödeme','Payment','To‘lov'],payP:['Демонстрация: оплата не проводится, данные карты не нужны.','Демонстрация: төлем жүргізілмейді, карта деректері керек емес.','Demo: ödeme alınmaz, kart bilgisi gerekmez.','Demo: no payment is taken and no card details are needed.','Namoyish: to‘lov olinmaydi, karta ma’lumoti kerak emas.'],
 name:['Имя для заказа','Тапсырысқа есім','Sipariş için ad','Name for the order','Buyurtma uchun ism'],namePh:['Можно вымышленное','Ойдан шығарылған болады','Uydurma olabilir','A made-up one is fine','O‘ylab topilgani ham bo‘ladi'],need:['Впишите имя','Есіміңізді жазыңыз','Bir ad yazın','Enter a name','Ism yozing'],
 place:['Завершить демо-заказ','Демо-тапсырысты аяқтау','Demo siparişi tamamla','Place the demo order','Demo-buyurtmani yakunlash'],
 okH:['Заказ собран','Тапсырыс дайын','Sipariş hazır','Order complete','Buyurtma tayyor'],okP:['Это показ сценария: заказ никуда не отправлен, деньги не списаны.','Бұл сценарий көрсетілімі: тапсырыс жіберілмеді, ақша алынбады.','Bu bir gösterimdir: sipariş gönderilmedi, para çekilmedi.','This is a walkthrough: nothing was sent and no money was taken.','Bu ssenariy namoyishi: buyurtma yuborilmadi, pul yechilmadi.'],fresh:['Собрать ещё одну','Тағы біреуін жинау','Bir tane daha hazırla','Build another','Yana bittasini yig‘ish'],
 added:['Добавлено в корзину','Себетке қосылды','Sepete eklendi','Added to cart','Savatga qo‘shildi']
};
/* название, цена (условная), разделы */
const C=[
 [['Горький трюфель с полосками','Жолақты ащы трюфель','Çizgili bitter trüf','Striped dark truffle','Yo‘l-yo‘l qora tryufel'],650,'dark'],
 [['Космос с солёной карамелью','Тұзды карамельді ғарыш','Tuzlu karamelli evren','Salted caramel cosmos','Tuzli karamelli kosmos'],950,''],
 [['Миндаль в тёмном шоколаде','Қара шоколадтағы бадам','Bitter çikolatalı badem','Almond in dark chocolate','Qora shokoladdagi bodom'],700,'dark nut'],
 [['Малиновое сердце','Таңқурай жүрек','Ahududu kalp','Raspberry heart','Malinali yurak'],850,'fruit'],
 [['Молочный завиток','Сүтті бұйра','Sütlü girdap','Milk swirl','Sutli o‘rama'],600,''],
 [['Трюфель в какао','Какаолы трюфель','Kakaolu trüf','Cocoa truffle','Kakaoli tryufel'],600,'dark'],
 [['Фисташка','Пісте','Antep fıstığı','Pistachio','Pista'],900,'dark nut'],
 [['Вишнёвый цветок','Шие гүлі','Vişne çiçeği','Cherry blossom','Olcha guli'],750,'fruit'],
 [['Золотая пирамида','Алтын пирамида','Altın piramit','Golden pyramid','Oltin piramida'],1200,'dark'],
 [['Три фундука','Үш фундук','Üç fındık','Three hazelnuts','Uch funduk'],800,'dark nut'],
 [['Клубника со сливками','Кілегейлі құлпынай','Kremalı çilek','Strawberries and cream','Qaymoqli qulupnay'],750,'fruit'],
 [['Апельсиновый тигр','Апельсин жолбарыс','Portakallı kaplan','Orange tiger','Apelsinli yo‘lbars'],700,'fruit']];
const BOX={3:1500,4:2500},RIB=600,COURIER=1500;
const SETS=[
 {n:['Ночь','Түн','Gece','Night','Tun'],c:'dark',b:[0,5,8,5,2,5,8,5,0]},
 {n:['Орешник','Жаңғақ бағы','Fındık bahçesi','Nut grove','Yong‘oqzor'],c:'nut',b:[2,6,9,6,9,2,9,2,6]},
 {n:['Сад','Бақ','Bahçe','Garden','Bog‘'],c:'fruit',b:[10,3,7,11,10,11,7,3,10]},
 {n:['Большой праздник','Үлкен той','Büyük bayram','Big celebration','Katta bayram'],c:'dark nut fruit',b:[3,8,1,7,6,10,11,9,4,0,2,5,1,7,8,3]}];
let n=3,box=Array(9).fill(null),cart=store.get('tatti',[]),step='cart',f={q:'',c:'all'},g={people:25,set:0,rib:false},form={name:'',way:0},done=null,drag=null;
if(!Array.isArray(cart)||!cart.every(x=>[3,4].includes(x?.n)&&Array.isArray(x.b)&&x.b.length===x.n**2&&x.b.every(i=>i===null||C[i])&&x.q>0&&x.q<10000))cart=[];
const nm=i=>pick(C[i][0]),price=(b,k)=>BOX[k]+b.reduce((a,i)=>a+(i===null?0:C[i][1]),0);
const total=()=>cart.reduce((a,x)=>a+x.q*(price(x.b,x.n)+(x.rib?RIB:0)),0),cnt=()=>cart.reduce((a,x)=>a+x.q,0);
const compose=b=>{const m={};b.forEach(i=>{if(i!==null)m[i]=(m[i]||0)+1});return Object.entries(m).map(([i,k])=>`${nm(i)}${k>1?` × ${k}`:''}`).join(', ')};
const label=x=>x.set!=null?pick(SETS[x.set].n):pick(T.box);
/* положение ячейки на рендере коробки: шаг ячейки 2,12 единицы, полукадр n·1,06+0,55 */
const pos=(i,k)=>{const h=k*1.06+.55,x=(i%k-(k-1)/2)*2.12,y=(Math.floor(i/k)-(k-1)/2)*2.12*.981;return`left:${50+x/h*50}%;top:${50+y/h*50}%;width:${2.38/h*50}%`};
const boxPic=(b,k)=>`<span class="b-pic" aria-hidden="true"><img src="${A}box-${k}.webp" alt="" loading="lazy">${b.map((c,i)=>c===null?'':`<img class="b-c" src="${A}c${c}.webp" alt="" loading="lazy" style="${pos(i,k)}">`).join('')}</span>`;
const html=()=>`<header class="s-head"><a class="s-logo" href="#app-main">TÄTTI</a><nav>${pick(T.nav).map((x,i)=>`<a href="#${['builder','catalog','quote'][i]}">${x}</a>`).join('')}</nav><button type="button" class="s-cart" data-cart>${pick(T.cart)} <b>${cnt()}</b></button></header>
<main id="app-main" tabindex="-1"><section class="s-build" id="builder"><div class="s-left"><h1>${pick(T.h1)}</h1><div class="s-box" id="s-box"></div></div>
 <div class="s-right"><div class="s-bar"><fieldset><legend class="sr">${pick(T.size)}</legend>${[3,4].map(k=>`<label><input type="radio" name="s-n" value="${k}"${k===n?' checked':''}><span>${k*k} ${pick(T.pcs)}</span></label>`).join('')}</fieldset><button type="button" data-mix>${pick(T.mix)}</button><button type="button" data-wipe>${pick(T.wipe)}</button></div>
 <p class="s-tip">${pick(T.tip)}</p><div class="s-shelf">${C.map((c,i)=>`<button type="button" data-c="${i}"><img src="${A}c${i}.webp" alt="" width="400" height="400" draggable="false"><b>${nm(i)}</b><span>${money(c[1])}</span></button>`).join('')}</div></div>
 <div class="s-sum" id="s-sum"></div></section>
<section class="s-sets" id="catalog"><div class="s-sh"><h2>${pick(T.setsH)}</h2><label><span class="sr">${s('searchAria')}</span><input type="search" id="search" placeholder="${s('searchPlaceholder')}" value="${esc(f.q)}"></label></div><div class="s-tabs" id="filters">${Object.entries(T.cats).map(([k,x])=>`<button type="button" data-cat="${k}" aria-pressed="${f.c===k}">${x?pick(x):s('all')}</button>`).join('')}</div><div class="s-grid" id="products"></div><p class="sr" id="catalog-status" role="status"></p></section>
<section class="s-calc" id="quote"><div><h2>${pick(T.calcH)}</h2><p>${pick(T.calcP)}</p></div><div class="s-cf"><label class="s-ppl"><span>${pick(T.people)}</span><output>${g.people}</output><input type="range" min="1" max="300" value="${g.people}" id="s-ppl"></label><fieldset><legend>${pick(T.which)}</legend>${SETS.map((x,i)=>`<label><input type="radio" name="s-set" value="${i}"${i===g.set?' checked':''}><span>${pick(x.n)}</span></label>`).join('')}</fieldset><label class="s-rib"><input type="checkbox" id="s-rib"${g.rib?' checked':''}><span>${pick(T.ribbon)}, + ${money(RIB)}</span></label><p class="s-ct" aria-live="polite"></p><button type="button" class="s-btn" data-calc-add>${pick(T.toCart)}</button></div></section></main>
<dialog class="s-dlg" aria-labelledby="s-dt"></dialog><p class="s-toast" role="status"></p>`;
function drawBox(pop){const full=box.every(x=>x!==null),free=box.filter(x=>x===null).length;
 $('#s-box').innerHTML=`<img src="${A}box-${n}.webp" alt="" width="1000" height="1000">${box.map((c,i)=>`<button type="button" class="s-slot" data-s="${i}" style="${pos(i,n)}" aria-label="${pick(T.slot)} ${i+1}: ${c===null?pick(T.emptyS):`${nm(c)}, ${pick(T.takeOut)}`}"${c===null?' data-empty':''}>${c===null?'':`<img src="${A}c${c}.webp" alt="" draggable="false"${pop===i||pop==='all'?` class="pop" style="--d:${pop==='all'?i*45:0}ms"`:''}>`}</button>`).join('')}`;
 $('#s-sum').innerHTML=`<a class="s-mini" href="#builder" aria-label="${pick(T.box)}">${boxPic(box,n)}</a><p><span>${free?`${pick(T.left)}: ${free}`:pick(T.full)}</span><strong>${money(price(box,n))}</strong><small>${pick(T.fake)}</small></p><button type="button" class="s-btn" data-add${full?'':' disabled'}>${pick(T.toCart)}</button>`}
function fly(from,to,c,end){if(calm.matches||!from)return end();const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),im=new Image();im.src=`${A}c${c}.webp`;im.className='s-fly';im.style.cssText=`left:${b.left}px;top:${b.top}px;width:${b.width}px`;document.body.append(im);const x=a.left-b.left,y=a.top-b.top,k=a.width/b.width;
 im.animate([{transform:`translate(${x}px,${y}px) scale(${k})`},{transform:`translate(${x*.45}px,${y*.45-90}px) scale(${Math.max(1.35,k*1.15)}) rotate(${x>0?-14:14}deg)`,offset:.55},{transform:'none'}],{duration:480,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=()=>{im.remove();end()}}
/* место занимаем сразу, чтобы быстрые нажатия не попадали в одну ячейку */
function put(c,slot,from){const i=slot??box.indexOf(null);if(i<0){$('#s-sum').animate?.([{transform:'none'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:260});return}
 box[i]=c;const to=$(`[data-s="${i}"]`);drawBox();const now=$(`[data-s="${i}"]`),im=$('img',now);if(!from||calm.matches){im.classList.add('pop');return}im.style.opacity=0;fly(from,now,c,()=>{const e=$(`[data-s="${i}"] img`);if(e){e.style.opacity='';e.classList.add('pop')}})}
function sets(){const q=norm(f.q.trim()),r=SETS.map((x,i)=>i).filter(i=>{const x=SETS[i];return(f.c==='all'||x.c.split(' ').includes(f.c))&&(!q||norm([...x.n,...x.b.flatMap(k=>C[k][0])].join(' ')).includes(q))});
 $('#products').innerHTML=r.length?r.map(i=>{const x=SETS[i],k=Math.sqrt(x.b.length);return`<article>${boxPic(x.b,k)}<h3>${pick(x.n)}</h3><p>${compose(x.b)}</p><p class="s-pr"><b>${money(price(x.b,k))}</b> ${s('illustrativePrice')}</p><div><button type="button" class="s-btn" data-set="${i}">${pick(T.toCart)}</button><button type="button" class="s-link" data-base="${i}">${pick(T.open)}</button></div></article>`}).join(''):`<p class="s-none">${pick(T.none)}</p>`;
 $('#catalog-status').textContent=r.length?`${s('found')}: ${num(r.length)}`:s('notFound')}
function calc(){const x=SETS[g.set],one=price(x.b,Math.sqrt(x.b.length))+(g.rib?RIB:0);$('.s-ppl output').textContent=g.people;$('.s-ct').innerHTML=`<span>${num(g.people)} × ${money(one)}</span><strong>${money(one*g.people)}</strong>`}
const same=(a,b)=>a.n===b.n&&!!a.rib===!!b.rib&&a.set===b.set&&a.b.join()===b.b.join();
function addCart(x){const e=cart.find(y=>same(x,y));if(e)e.q=Math.min(9999,e.q+x.q);else cart.push(x);save();toast()}
function save(){store.set('tatti',cart);$('.s-cart b').textContent=cnt()}
let tt;function toast(){const t=$('.s-toast');t.textContent=pick(T.added);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200);if(!calm.matches)$('.s-cart').animate([{transform:'none'},{transform:'scale(1.18) rotate(-4deg)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,1.4,.4,1)'})}
const sum=()=>total()+(form.way===1?COURIER:0);
function drawer(focus=true){const d=$('.s-dlg'),x=`<button type="button" class="s-x" data-close aria-label="${pick(T.close)}">×</button>`;
 if(done)d.innerHTML=`${x}<div class="s-ok"><h2 id="s-dt" tabindex="-1">${pick(T.okH)}</h2><p>№ ${done.id}. ${esc(done.name)}, ${pick(T.ways)[done.way].toLowerCase()}</p>${boxPic(done.b,done.n)}<p class="s-tot"><span>${s('total')}</span><strong id="total">${money(done.sum)}</strong></p><p>${pick(T.okP)}</p><button type="button" class="s-btn" data-fresh>${pick(T.fresh)}</button></div>`;
 else if(!cart.length)d.innerHTML=`${x}<h2 id="s-dt" tabindex="-1">${pick(T.cart)}</h2><p>${pick(T.cartE)}</p><button type="button" class="s-btn" data-close>${pick(T.nav)[0]}</button>`;
 else if(step==='cart')d.innerHTML=`${x}<h2 id="s-dt" tabindex="-1">${pick(T.cart)}</h2><ul id="quote-rows">${cart.map((y,i)=>`<li>${boxPic(y.b,y.n)}<div><b>${label(y)}</b><small>${compose(y.b)}${y.rib?`. ${pick(T.ribbon)}`:''}</small><div class="s-q"><label><span class="sr">${s('quantity')}: ${label(y)}</span><input type="number" min="1" max="9999" inputmode="numeric" data-qty="${i}" value="${y.q}"></label><span>${money(y.q*(price(y.b,y.n)+(y.rib?RIB:0)))}</span><button type="button" data-del="${i}" aria-label="${s('remove')}: ${label(y)}">×</button></div></div></li>`).join('')}</ul><p class="s-tot"><span>${s('total')}</span><strong id="total">${money(total())}</strong></p><p class="s-sm">${pick(T.fake)}</p><button type="button" class="s-btn" data-go>${pick(T.go)}</button><button type="button" class="s-link" id="export">${s('export')}</button>`;
 else d.innerHTML=`${x}<button type="button" class="s-link" data-back>← ${pick(T.back)}</button><h2 id="s-dt" tabindex="-1">${pick(T.go)}</h2><form novalidate><label>${pick(T.name)}<input name="name" maxlength="60" autocomplete="off" placeholder="${pick(T.namePh)}" value="${esc(form.name)}" aria-describedby="s-err"></label><p id="s-err" role="alert"></p><fieldset><legend>${pick(T.get)}</legend>${pick(T.ways).map((w,i)=>`<label><input type="radio" name="way" value="${i}"${i===form.way?' checked':''}><span>${w}<small>${i?money(COURIER):pick(T.free)}</small></span></label>`).join('')}</fieldset><div class="s-pay"><b>${pick(T.pay)}</b><p>${pick(T.payP)}</p></div><p class="s-tot"><span>${s('total')}</span><strong id="total">${money(sum())}</strong></p><button class="s-btn">${pick(T.place)}</button></form>`;
 if(!d.open)d.showModal();if(focus)$('h2',d).focus({preventScroll:true});d.scrollTop=0}
function mount(root){drawBox();sets();calc();
 const d=$('.s-dlg',root);d.addEventListener('close',()=>{if(done)done=null;step='cart'});
 root.onclick=e=>{const t=e.target,h=q=>t.closest(q);let b;
  if(b=h('[data-c]')){if(drag?.moved)return;return put(+b.dataset.c,null,$('img',b))}
  if(b=h('[data-s]')){const i=+b.dataset.s;if(box[i]!==null){box[i]=null;drawBox();$(`[data-s="${i}"]`).focus({preventScroll:true})}return}
  if(h('[data-mix]')){const pool=[];while(pool.length<n*n)pool.push(...C.map((_,i)=>i).sort(()=>Math.random()-.5));box=pool.slice(0,n*n);return drawBox('all')}
  if(h('[data-wipe]')){box=Array(n*n).fill(null);return drawBox()}
  if(h('[data-add]')){if(box.includes(null))return;addCart({n,b:[...box],q:1});return}
  if(b=h('[data-cat]')){f.c=b.dataset.cat;$$('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));return sets()}
  if(b=h('[data-set]')){const x=SETS[b.dataset.set];return addCart({n:Math.sqrt(x.b.length),b:x.b,q:1,set:+b.dataset.set})}
  if(b=h('[data-base]')){const x=SETS[b.dataset.base];n=Math.sqrt(x.b.length);box=[...x.b];$(`[name=s-n][value="${n}"]`).checked=true;drawBox('all');$('#builder').scrollIntoView();return}
  if(h('[data-calc-add]')){const x=SETS[g.set];return addCart({n:Math.sqrt(x.b.length),b:x.b,q:g.people,set:g.set,rib:g.rib||undefined})}
  if(h('[data-cart]')){step='cart';return drawer()}
  if(h('[data-close]')||t===d)return d.close();
  if(h('[data-go]')){step='pay';return drawer()}if(h('[data-back]')){step='cart';return drawer()}
  if(b=h('[data-del]')){cart.splice(+b.dataset.del,1);save();return drawer()}
  if(h('#export'))return csv([[s('item'),s('quantity'),s('priceCsv'),s('amountCsv')],...cart.map(y=>{const p=price(y.b,y.n)+(y.rib?RIB:0);return[`${label(y)} (${compose(y.b)}${y.rib?`; ${pick(T.ribbon)}`:''})`,y.q,p,p*y.q]}),[s('total'),cnt(),'',total()]],`ALSAT-demo-quote-${Demo.lang}.csv`);
  if(h('[data-fresh]')){box=Array(n*n).fill(null);drawBox();d.close();$('#builder').scrollIntoView()}};
 root.oninput=e=>{const t=e.target;if(t.id==='search'){f.q=t.value;sets()}if(t.id==='s-ppl'){g.people=+t.value;calc()}if(t.name==='name')form.name=t.value};
 root.onchange=e=>{const t=e.target;if(t.name==='s-n'){const k=+t.value,old=box.filter(x=>x!==null);n=k;box=Array.from({length:k*k},(_,i)=>old[i]??null);drawBox('all')}
  if(t.name==='s-set'){g.set=+t.value;calc()}if(t.id==='s-rib'){g.rib=t.checked;calc()}if(t.name==='way'){form.way=+t.value;$('#total').textContent=money(sum())}
  if(t.dataset.qty){cart[t.dataset.qty].q=Math.max(1,Math.min(9999,Math.floor(+t.value)||1));save();drawer(false)}};
 root.onsubmit=e=>{e.preventDefault();const name=form.name.trim();if(!name){$('#s-err').textContent=pick(T.need);const i=$('.s-dlg [name=name]');i.setAttribute('aria-invalid','true');i.focus();return}
  const x=cart[0];done={id:'DEMO-'+String(1000+Math.floor(Math.random()*9000)),name,way:form.way,sum:sum(),b:x.b,n:x.n};cart=[];save();drawer()};
 /* Перетаскивание мышью и пальцем; список при этом прокручивается вертикально как обычно */
 const sh=$('.s-shelf',root);sh.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-c]');if(!b||e.button)return;drag={c:+b.dataset.c,b,x:e.clientX,y:e.clientY,moved:false}});
 sh.addEventListener('pointermove',e=>{if(!drag||!e.buttons)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved){if(Math.hypot(dx,dy)<9)return;drag.moved=true;drag.b.setPointerCapture(e.pointerId);const r=$('img',drag.b).getBoundingClientRect();drag.im=Object.assign(new Image(),{src:`${A}c${drag.c}.webp`,className:'s-fly'});drag.im.style.width=r.width+'px';document.body.append(drag.im)}
  drag.im.style.left=e.clientX-drag.im.offsetWidth/2+'px';drag.im.style.top=e.clientY-drag.im.offsetWidth/2+'px';const o=over(e);$$('.s-slot').forEach(s=>s.classList.toggle('hot',s===o))});
 const end=e=>{if(!drag)return;const o=drag.moved&&e.type==='pointerup'?over(e):null;drag.im?.remove();if(o)put(drag.c,+o.dataset.s);const m=drag;setTimeout(()=>{if(drag===m)drag=null},0);$$('.hot').forEach(s=>s.classList.remove('hot'))};sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end)}
const over=e=>document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest('.s-slot')).find(Boolean);
Demo.start({title:T.title,html,mount});
})();

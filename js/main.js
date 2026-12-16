/* PLANET MARKET — логика каталога, стихотворных карточек, корзины и заказа. */

// 1. Единый каталог: стихи заменяют обычные описания, а факты остаются в характеристиках.
const planets = [
 {id:'mercury',name:'Меркурий',en:'MERCURY',category:'planet',type:'Каменистая планета',group:'rocky',price:15000000,diameter:'4 879 км',distance:'57,9 млн км',year:'88 земных дней',temp:'от −180 до +430 °C',moons:'0',poem:'Вот Меркурий — первый лот,\nОн у Солнца круглый год!\nНе нужны вам батареи —\nОн любую дачу греет.\nПравда, ночью там дубак,\nНо со скидкой — просто смак!',tag:'Компактный мир'},
 {id:'venus',name:'Венера',en:'VENUS',category:'planet',type:'Каменистая планета',group:'rocky',price:25000000,diameter:'12 104 км',distance:'108,2 млн км',year:'225 земных дней',temp:'около +465 °C',moons:'0',poem:'Продаю красу Венеру —\nС нею в жизни нет барьеров!\nЖарит лучше сковородок,\nИ в дождях из кислот прок:\nУберёт налёт в квартире...\nВместе с домом в этом мире!',tag:'Облачная загадка'},
 {id:'earth',name:'Земля',en:'EARTH',category:'planet',type:'Каменистая планета',group:'rocky',price:999000000,diameter:'12 742 км',distance:'149,6 млн км',year:'365,25 суток',temp:'в среднем +15 °C',moons:'1',poem:'Отдаю свой лучший шарик —\nЗдесь и море, и фонарик!\nВсюду зелень, красота,\nНо есть проблема иногда:\nСемь миллиардов «жильцов» внутри —\nПопробуй с ними побори!',tag:'Дом человечества'},
 {id:'mars',name:'Марс',en:'MARS',category:'planet',type:'Каменистая планета',group:'rocky',price:75000000,diameter:'6 779 км',distance:'227,9 млн км',year:'687 земных дней',temp:'в среднем −65 °C',moons:'2',poem:'Хит сезона — красный шар!\nНастоящий эко-бар:\nПыль, песочек, тишина,\nИпотека не нужна!\nПокупай под огород —\nСвой космический курорт!',tag:'Будущее исследований'},
 {id:'jupiter',name:'Юпитер',en:'JUPITER',category:'planet',type:'Газовый гигант',group:'giant',price:150000000,diameter:'139 820 км',distance:'778,6 млн км',year:'11,86 земных лет',temp:'около −110 °C (облака)',moons:'95 известных',poem:'Кто мечтал о бане с газом?\nВот планета — всё и сразу!\nВлезет дом, гараж и тёща,\nИ соседи, и вся роща!\nТолько стул не ставь на пол —\nПровалишься под самый стол!',tag:'Король гигантов'},
 {id:'saturn',name:'Сатурн',en:'SATURN',category:'planet',type:'Газовый гигант',group:'giant',price:200000000,diameter:'116 460 км',distance:'1,43 млрд км',year:'29,4 земных лет',temp:'около −140 °C',moons:'274 известных',poem:'Продаётся модный бренд —\nВ моде главный тренд-момент!\nСам в полоску, с ободком,\nБудто шляпа с ветерком.\nЗабирайте на витрину —\nБудет стильная картина!',tag:'Властелин колец'},
 {id:'uranus',name:'Уран',en:'URANUS',category:'planet',type:'Ледяной гигант',group:'giant',price:120000000,diameter:'50 724 км',distance:'2,87 млрд км',year:'84 земных года',temp:'около −195 °C',moons:'28 известных',poem:'Вот Уран — сплошной прикол,\nОн летит, как будто в пол!\nНе поймёшь, где верх, где низ,\nВечный в космосе сюрприз.\nПокупай, если устал\nОт того, что ровно встал!',tag:'Мир на боку'},
 {id:'neptune',name:'Нептун',en:'NEPTUNE',category:'planet',type:'Ледяной гигант',group:'giant',price:180000000,diameter:'49 244 км',distance:'4,5 млрд км',year:'164,8 земных лет',temp:'около −200 °C',moons:'16 известных',poem:'Свежий лот из глубины —\nСиний цвет, как у волны!\nЗдесь прохладно круглый год,\nХолодильник отдохнёт.\nЗабирай скорей в запас —\nЛучший «морозильник» класс!',tag:'Голубая даль'},
 {id:'pluto',name:'Плутон',en:'PLUTO',category:'planet',type:'Карликовая планета',group:'dwarf',price:9000000,diameter:'2 377 км',distance:'около 5,9 млрд км',year:'248 земных лет',temp:'около −230 °C',moons:'5',poem:'Отдаю почти даром\nМалыша с большим двором!\nБыл в элите, но списали,\nИ в «малютки» записали.\nЗаберите в добрый дом —\nБудет верным он дружком!',tag:'Бонус: Плутон'},
 {id:'blackhole',name:'Чёрная дыра',en:'BLACK HOLE',category:'blackhole',type:'Гравитационный объект',price:500000000,diameter:'Зависит от массы',distance:'Не привязана к Солнцу',year:'Не применимо',temp:'У горизонта событий — экстремальные условия',moons:'Неизвестно',poem:'Продаю дыру в пространстве,\nВ ней исчезнет весь ваш хлам!\nНикаких вещей ненужных —\nВсё затянет по углам.\nБезопасна и компактна,\nТолько... эй, куда диван?!',tag:'Космическая бездна'},
 {id:'sun',name:'Солнце',en:'THE SUN',category:'star',type:'Звезда главной последовательности',price:999000000,diameter:'≈ 1,39 млн км',distance:'≈ 149,6 млн км от Земли',year:'≈ 225–250 млн лет вокруг центра Галактики',temp:'≈ 5 500 °C на поверхности',moons:'Планеты и другие тела обращаются вокруг него',poem:'Покупай огонь небесный —\nСветлый, жаркий, всем известный!\nДнём разбудит целый мир,\nНочью скроется за тир.\nЭто звёздный главный лот —\nБез него кто свет найдёт?',tag:'Звезда нашей системы'},
 {id:'b612',name:'Астероид B-612',en:'B-612',category:'asteroid',type:'Астероид Маленького принца',price:612000,diameter:'Очень маленький (в сказке)',distance:'Вымышленная система',year:'Не указан в книге',temp:'Не указана',moons:'3 вулкана и одна роза — соседи на астероиде',poem:'Маленький мир — всего лишь дом,\nНо столько заботится о нём!\nТри вулкана, роза рядом,\nЗакат встречать — одна отрада.\nНаведи порядок поутру —\nИ береги свою звезду!',tag:'Дом Маленького принца'},
 {id:'king',name:'Астероид 325 — Король',en:'ASTEROID 325',category:'asteroid',type:'Астероид из «Маленького принца»',price:325000,diameter:'Размер не указан',distance:'Первый астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Планета для тех, кто устал от чужих указаний —\nЗдесь ты абсолютный монарх без лишних терзаний.\nЗабирай свой законный трон посреди вселенной,\nГде каждое слово становится правдой нетленной.',tag:'Королевская власть'},
 {id:'conceited',name:'Астероид 326 — Честолюбец',en:'ASTEROID 326',category:'asteroid',type:'Астероид из «Маленького принца»',price:326000,diameter:'Размер не указан',distance:'Второй астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Отличный выбор для тех, кому важен почёт —\nЗдесь каждый прохожий тебе похвалу пропоёт.\nКупи эту сцену, где ты всегда в главной роли,\nИ наслаждайся признанием в полной воле.',tag:'Аплодисменты без конца'},
 {id:'drunkard',name:'Астероид 327 — Пьяница',en:'ASTEROID 327',category:'asteroid',type:'Астероид из «Маленького принца»',price:327000,diameter:'Размер не указан',distance:'Третий астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Тихий уголок для тех, кто хочет забыться\nИ от тяжёлых мыслей надёжно укрыться.\nЗабирай этот мир, чтобы начать всё с чистого листа\nИ вернуть в свою душу покой и чистоту.',tag:'Тихое убежище'},
 {id:'businessman',name:'Астероид 328 — Деловой человек',en:'ASTEROID 328',category:'asteroid',type:'Астероид из «Маленького принца»',price:328000,diameter:'Размер не указан',distance:'Четвёртый астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Солидный актив для ценителей точного счёта —\nЗдесь в собственности звёзды, и это лучшая работа.\nПриобретай владение с огромным капиталом,\nЧтобы владеть целым небом, пускай и в малом.',tag:'Космический капитал'},
 {id:'lamplighter',name:'Астероид 329 — Фонарщик',en:'ASTEROID 329',category:'asteroid',type:'Астероид из «Маленького принца»',price:329000,diameter:'Размер не указан',distance:'Пятый астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Планета для тех, кто верен своему долгу\nИ не привык откладывать дела в долгий ящик надолго.\nКупи этот ритм, где свет побеждает тьму,\nИ стань тем, кто дарит надежду миру всему.',tag:'Свет в темноте'},
 {id:'geographer',name:'Астероид 330 — Географ',en:'ASTEROID 330',category:'asteroid',type:'Астероид из «Маленького принца»',price:330000,diameter:'Размер не указан',distance:'Шестой астероид в путешествии принца',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Спокойный кабинет для любителей вечных знаний —\nЗдесь создают карты без суеты и скитаний.\nЗабирай этот мир, чтобы открывать горизонты,\nСохраняя в душе порядок и мудрость по нотам.',tag:'Атлас вселенной'},
 {id:'denis-a408',name:'Denis-a408',en:'DENIS-A408',category:'asteroid',type:'Авторский астероид',price:4080000,oldPrice:6800000,discount:40,diameter:'Не установлен',distance:'Дальний сектор каталога planet.x',year:'Не указан',temp:'Не указана',moons:'Не указано',poem:'Знакомьтесь — Denis-a408,\nОсобенный космический лот!\nСейчас на него цена снижена —\nУспей купить свой новый дом!\nПускай сияет в коллекции,\nКак редкий приз из экспедиции!',tag:'Скидка 40%'}
];

// 2. Справочные подписи категорий и форматирование цен.
const categoryNames={planet:'Планеты',blackhole:'Чёрные дыры',star:'Звёзды',asteroid:'Астероиды'};
const money=n=>'$'+n.toLocaleString('en-US');
const grid=document.getElementById('planetGrid');
let cart=JSON.parse(localStorage.getItem('planetMarketCart')||'{}');
let activeFilter='all';

// 3. Изображения, карточки каталога, фильтрация по четырём категориям и поиск.
function planetImage(p,className='planet-image'){return `<img class="${className}" src="images/${p.id}.svg" alt="${p.name}" loading="lazy">`;}
function renderCards(){
 const q=document.getElementById('searchInput').value.trim().toLowerCase();
 const list=planets.filter(p=>(activeFilter==='all'||p.category===activeFilter)&&(`${p.name} ${p.en} ${p.type} ${p.tag}`).toLowerCase().includes(q));
 grid.innerHTML=list.length?list.map(p=>`<article class="planet-card">
  <div class="planet-visual">${planetImage(p)}</div>
  <div class="planet-info"><div class="planet-top"><h3>${p.name}</h3><span class="badge">${categoryNames[p.category]}</span></div><div class="planet-type">${p.type}</div>
  <div class="planet-price">${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span> `:'' }${money(p.price)} ${p.discount?`<span class="sale-pill">−${p.discount}%</span>`:''}</div><div class="card-bottom"><button class="details-link" onclick="showDetails('${p.id}')">Стихи и факты ↗</button><button class="add-btn" onclick="addToCart('${p.id}')">＋ В корзину</button></div></div></article>`).join(''):'<p style="color:var(--muted);grid-column:1/-1;padding:30px">Ничего не нашлось. Попробуй другое название или категорию.</p>';
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderCards()}));
document.getElementById('searchInput').addEventListener('input',renderCards);

// 4. Корзина: сохранение, добавление, изменение количества и удаление объектов.
function persist(){localStorage.setItem('planetMarketCart',JSON.stringify(cart));renderCart()}
function addToCart(id){const p=planets.find(x=>x.id===id);if(!p)return;cart[id]=(cart[id]||0)+1;persist();toast(`${p.name} теперь в корзине`)}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];persist()}
function removeItem(id){delete cart[id];persist()}
function renderCart(){
 const entries=Object.entries(cart).filter(([id,q])=>q>0&&planets.some(p=>p.id===id));
 const count=entries.reduce((s,[id,q])=>s+q,0);document.getElementById('cartCount').textContent=count;
 const total=entries.reduce((s,[id,q])=>s+planets.find(p=>p.id===id).price*q,0);document.getElementById('cartTotal').textContent=money(total);
 document.getElementById('cartItems').innerHTML=entries.length?entries.map(([id,q])=>{const p=planets.find(x=>x.id===id);return `<div class="cart-item">${planetImage(p,'mini-planet')}<div class="cart-item-info"><b>${p.name}</b><small>${p.oldPrice?`<s>${money(p.oldPrice)}</s> → `:'' }${money(p.price)} / шт.</small><div class="qty"><button onclick="changeQty('${id}',-1)">−</button><span>${q}</span><button onclick="changeQty('${id}',1)">+</button></div></div><button class="remove" onclick="removeItem('${id}')">Убрать</button></div>`}).join(''):'<div class="empty">Пока здесь пусто.<br>Загляни в каталог и выбери что-нибудь интересное ✦</div>';
 if(entries.some(([id])=>id==='mars')) document.getElementById('cartItems').innerHTML += '<div class="gift-note">🎁 Подарок к Марсу: два спутника — Фобос и Деймос — бесплатно!</div>';
 document.getElementById('checkoutBtn').disabled=!entries.length;document.getElementById('checkoutBtn').style.opacity=entries.length?1:.45;
}

// 5. Выдвижная корзина и модальные окна.
const overlay=document.getElementById('overlay'),drawer=document.getElementById('cartDrawer');
function openCart(){overlay.classList.add('open');drawer.classList.add('open')}
function closeCart(){overlay.classList.remove('open');drawer.classList.remove('open')}
document.getElementById('openCart').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;
function openModal(id){document.getElementById(id).classList.add('open')}
function closeModal(id){document.getElementById(id).classList.remove('open')}
document.querySelectorAll('.modal-wrap').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));

// 6. В окне объекта показываем авторский/пользовательский стих и отдельный блок фактов.
function showDetails(id){
 const p=planets.find(x=>x.id===id);if(!p)return;
 document.getElementById('detailBody').innerHTML=`<div class="modal-content"><div class="modal-planet">${planetImage(p,'modal-planet-image')}</div><div><div class="badge">${p.tag}</div><h2>${p.name.toUpperCase()}</h2><p class="object-poem">${p.poem}</p><div class="specs"><div class="spec"><small>Диаметр / размер</small><b>${p.diameter}</b></div><div class="spec"><small>Расположение</small><b>${p.distance}</b></div><div class="spec"><small>Период обращения</small><b>${p.year}</b></div><div class="spec"><small>Спутники / особенности</small><b>${p.moons}</b></div><div class="spec"><small>Температура</small><b>${p.temp}</b></div><div class="spec"><small>Категория</small><b>${p.type}</b></div></div><div class="planet-price">${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span> `:'' }${money(p.price)} ${p.discount?`<span class="sale-pill">−${p.discount}%</span>`:''}</div>${p.id==='mars'?'<p class="gift-note">🎁 Акция: при покупке Марса два спутника — Фобос и Деймос — в подарок!</p>':''}<button class="btn" onclick="addToCart('${p.id}');closeModal('detailModal');openCart()">Добавить в корзину →</button></div></div><p class="notice" style="margin:20px 0 0">Астрономические значения приведены в справочных целях и округлены. Для объектов из «Маленького принца» часть сведений в книге не указана; это сказочные миры. Цены вымышленные.</p>`;
 openModal('detailModal');
}

// 7. Демонстрационное оформление заказа и выдача сертификата.
document.getElementById('checkoutBtn').onclick=()=>{closeCart();openModal('checkoutModal')};
document.getElementById('checkoutForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const name=data.get('name').trim();const items=Object.entries(cart).filter(([id])=>planets.some(p=>p.id===id)).map(([id,q])=>`${planets.find(p=>p.id===id).name} × ${q}`).join(', ');document.getElementById('successName').textContent=name.toUpperCase();document.getElementById('successText').textContent=`Готово! В твоей коллекции теперь есть: ${items}. ${cart.mars?' Подарок к Марсу: Фобос и Деймос.':''} Это учебная симуляция: реальные платежи не проводятся, а космические объекты остаются на своих местах.`;cart={};persist();e.target.reset();closeModal('checkoutModal');openModal('successModal')});

// 8. Уведомления, мобильное меню и закрытие окон клавишей Escape.
let toastTimer;function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
document.getElementById('mobileMenu').onclick=()=>{const nav=document.querySelector('.navlinks');nav.style.display=nav.style.display==='flex'?'none':'flex';nav.style.cssText='display:flex;position:absolute;top:65px;left:0;right:0;padding:20px;background:#0b1225;flex-direction:column;border-bottom:1px solid var(--line)'};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();document.querySelectorAll('.modal-wrap').forEach(m=>m.classList.remove('open'))}});

// 9. Первоначальная загрузка каталога и корзины.
renderCards();renderCart();

const assetBase=document.currentScript.getAttribute('src').startsWith('..')?'../':''
const $=s=>document.querySelector(s), panel=$('#panel')
const paths={heart:'M12 21 3 12C-3 4 7 0 12 6C17 0 27 4 21 12Z',user:'M3 22C3 11 21 11 21 22 M17 7A5 5 0 1 1 7 7A5 5 0 1 1 17 7',cart:'M1 3H4L7 16H19L22 6H5M10 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0M19 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0',menu:'M3 5H21M3 12H21M3 19H21',search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L22 22',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0Q20 14 12 22M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0',moon:'M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16Z'}
const icon=n=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const btn=(a,t,c='',label='')=>'<button data-do="'+a+'" class="'+c+'" '+(label?'aria-label="'+label+'"':'')+'>'+t+'</button>'
const asset=n=>assetBase+'assets/'+n+'.webp',img=(n,alt='')=>'<img alt="'+alt+'" src="'+asset(n)+'">'
paths.scale='M12 2V21M6 21H18M3 6H21M5 6L1 15Q5 20 9 15ZM19 6L15 15Q19 20 23 15Z'
const products=[
 ['Массажное масло «Амбра»',1690,1990],['Шёлковая маска для сна',2190],['Массажная свеча «Гранат»',1490,1890],['Подарочный набор «Вечер вдвоём»',4990,5990],
 ['Парфюмерная вода «Нуар»',3490],['Гель на водной основе',990,1290],['Кружевное бра «Бордо»',3290],['Игра для двоих «Поговорим»',1190],
 ['Массажёр из розового кварца',2390],['Крем для тела «Кашемир»',1590,1990],['Парфюмерная вода «Роза»',4290],['Жемчужины для ванны',1390]]
const groups=['Для неё','Для него','Для двоих','Бельё','Косметика','Подарки','Массаж','Гели и смазки','Свечи','Парфюмерия','Игры для пар','Аксессуары']
const ids=[[6,8,10,9],[4,0,1,5],[2,3,7,5],[6],[9,0,11],[3,10,7,11],[0,2,8],[5],[2],[4,10],[7],[1,8]]
const stories=['Ольга Мур','Фонд помощи','Книга','Подкасты','Журнал','События','Сертификаты','Клуб','Подбор','Подарки']
const routes=['go:olga','go:charity','book','podcast','go:journal','events','cert','club','quiz','cat:5']
const articles=[['Как обозначить границы в переписке','Начните с того, какой формат общения Вам удобен. Например, «Мне приятнее сначала пообщаться здесь». Если собеседник продолжает настаивать, Вы можете закончить разговор.'],['Первая встреча без спешки','Выберите знакомое людное место, договоритесь о короткой встрече и заранее продумайте дорогу домой. Расскажите близкому человеку о своих планах.'],['Три вопроса для разговора вдвоём','Какой наш день Вам хотелось бы повторить? Что помогает Вам чувствовать заботу? Чему нам было бы интересно научиться вместе? Предложите отвечать по очереди и пропускать любой вопрос.']]
const details={book:['Амурные дела','Книга о безопасных знакомствах. От первой переписки до личной встречи. Книга в работе.'],podcast:['Видеоподкаст','Разговоры об отношениях, близости и доверии. Первый выпуск готовится.'],events:['События','Даты встреч пока не объявлены. Выберите тему «Мероприятия» внизу страницы, чтобы посмотреть форму подписки.'],cert:['Сертификаты','Условия выпуска сертификатов пока обсуждаются.'],club:['Клуб','Здесь появятся условия программы лояльности.'],charity:['Помощь детям','Формат участия и партнёрский фонд пока не выбраны. Сбор средств не ведётся.'],delivery:['Доставка по России','Выберите город в шапке сайта. Тарифы, сроки и условия упаковки пока не подключены.'],pay:['Оплата и возврат','Покупки в прототипе отключены. Условия оплаты и возврата появятся перед запуском.'],profile:['Личный кабинет','Вход пока не подключён. Избранное и корзина работают до перезагрузки.'],contact:['Контакты','Телефон в шапке приведён для примера. Рабочие контакты появятся перед запуском.'],privacy:['Конфиденциальность','Поиск, избранное и корзина работают в пределах открытой страницы. Форма подписки не отправляет адрес.']}
let cart={},fav=new Set(),compare=new Set(),slide=0
const price=n=>n.toLocaleString('ru-RU')+' ₽',logo=btn('go:home','Амурные дела <i>♡</i>','logo')
const action=(a,n,t)=>btn(a,icon(n)+'<b id="'+a+'Count"></b>','tool',t)
const head=(name,a='',label='Смотреть все →')=>'<div class="head"><h2>'+name+'</h2>'+(a?btn(a,label,'link'):'')+'</div>'
const arrows=(n)=>'<div class="arrows">'+btn('prev:'+n,'‹','','Назад')+btn('next:'+n,'›','','Далее')+'</div>'
const shelf=(n,title,arr)=>'<section id="'+n+'"><div class="head"><h2>'+title+'</h2>'+arrows(n)+'</div><div class="shelf rail">'+arr.map(card).join('')+'</div></section>'
function card(i){
 const [name,p,old]=products[i]
 return `<article class="card"><div class="photo">${btn('item:'+i,img(i)+'<span>Быстрый просмотр</span>','pic',name)}${old?'<small>−'+Math.round(100-p*100/old)+'%</small>':''}${btn('like:'+i,icon('heart'),'like','В избранное · '+name)}</div>
 ${btn('item:'+i,name,'name')}<div><strong>${price(p)}</strong> ${old?'<del>'+price(old)+'</del>':''}</div>
 <div class="buy">${btn('add:'+i,'В корзину','wine')}${btn('compare:'+i,icon('scale'),'scale','Сравнить · '+name)}</div></article>`
}
const collection=(title,a,art,desc,cta)=>`<article class="feature">${img(art)}<div><h2>${title}</h2><p>${desc}</p>${btn(a,cta+' →','gold')}</div></article>`
$('#app').innerHTML=`
<div id="home"><header><div class="wrap"><div class="top">${logo}${btn('city','Москва ⌄','city')}<form id="search"><input type="search" aria-label="Поиск по каталогу" placeholder="Поиск по каталогу"><button aria-label="Найти">${icon('search')}</button></form>
${btn('contact','8 800 555-01-02','phone','Телефон для примера')}<div class="tools">${action('comparison','scale','Сравнение')}${action('favs','heart','Избранное')}${action('bag','cart','Корзина')}${action('profile','user','Профиль')}${action('theme','moon','Сменить тему')}${btn('age','18+','age')}</div></div>
<nav>${btn('menu',icon('menu')+' Каталог')}${btn('go:offers','Акции')}${groups.slice(0,6).map((t,i)=>btn('cat:'+i,t)).join('')}${btn('go:brands','Бренды')}</nav></div></header>
<div class="hero wrap"><div><h1></h1><button class="gold" id="cta"></button></div></div>
${btn('back','‹','back','Предыдущий баннер')}${btn('forward','›','forward','Следующий баннер')}
<div class="dots">${[0,1,2].map(n=>btn('slide:'+n,'','','Баннер '+(n+1))).join('')}</div></div>
<main class="wrap">
<section id="world"><div class="head"><h2>Мир Амурных дел</h2>${arrows('world')}</div><div class="stories rail">${stories.map((t,i)=>btn(routes[i],img('story'+i)+t)).join('')}</div></section>
<section id="catalog">${head('Каталог товаров','menu','Все категории →')}<div class="trio">${groups.slice(0,3).map((t,i)=>btn('cat:'+i,img('cat'+i)+'<b>'+t+' →</b>')).join('')}</div></section>
<section>${head('Популярные категории')}<div class="cats">${[6,7,3,4,8,9,10,11].map(i=>btn('cat:'+i,img(ids[i][0])+groups[i])).join('')}</div></section>
${shelf('offers','Лучшие предложения',[0,2,3,5,9])}
<section id="olga"><div class="intro"><i>ОМ</i><h2>Выбор Ольги Мур</h2><p>Для вечера вдвоём</p>${btn('picks','Вся подборка →','link')}</div>${[1,7,11].map(i=>btn('item:'+i,img(i)+products[i][0]+'<strong>'+price(products[i][1])+'</strong>')).join('')}</section>
${shelf('new','Новинки',[10,6,8,4,11,7])}
<section class="quiz">${img('5-14')}<div><h2>Что подойдёт Вам?</h2><p>Ответьте на два вопроса, чтобы подобрать подарок.</p>${btn('quiz','Пройти тест →','wine')}</div></section>
${shelf('hits','Хиты продаж',[3,1,9,7,0,4])}
<section id="brands">${head('Бренды')}<div>${['Velour','ÉCLAT','Sérénité','NOIR','Muse'].map((t,i)=>btn('brand:'+i,t)).join('')}</div></section>
<section class="benefits">${[['delivery','Доставка по России'],['privacy','Конфиденциальность'],['quiz','Персональный подбор'],['club','Клубные предложения']].map(([a,t])=>btn(a,t+' ↗')).join('')}</section>
<section class="features">${collection('Книга «Амурные дела»','book','1-11','О безопасных знакомствах','О книге')}${collection('Видеоподкаст','podcast','1-10','О близости и доверии','О подкасте')}</section>
<section id="journal">${head('Журнал')}<div class="articles">${articles.map(([t],i)=>btn('article:'+i,img(12+i)+'<b>'+t+' ↗</b>')).join('')}</div></section>
<section id="charity">${img('1-12')}<div><h2>Помощь детям</h2><p>Благотворительное направление «Амурных дел»</p>${btn('charity','О проекте →','link')}</div></section>
</main>
<div class="news"><div class="wrap"><h2>Будьте ближе<br>к Амурным делам</h2><form id="mail"><p>Какие темы Вам интересны?</p>${['Акции','Новинки','Мероприятия','Персональные скидки'].map(n=>'<label><input type="checkbox"> '+n+'</label>').join('')}<div><input type="email" placeholder="Ваш e-mail" aria-label="Электронная почта" required><button class="gold">Подписаться</button></div><small>Демонстрационная форма. Адрес не сохраняется.</small></form></div></div>
<footer class="wrap"><div>${logo}<p>Интернет-магазин · 18+</p></div>
<div><b>Покупателям</b>${btn('menu','Каталог')}${btn('delivery','Доставка')}${btn('pay','Оплата и возврат')}</div>
<div><b>Проекты</b>${btn('go:olga','Выбор Ольги Мур')}${btn('go:journal','Журнал')}${btn('book','Книга')}${btn('go:charity','Благотворительность')}</div>
<div><b>Информация</b>${btn('contact','Контакты')}${btn('privacy','Конфиденциальность')}${btn('go:home','Наверх ↑')}</div></footer>`
function banner(n){
 slide=(n+3)%3
 const [id,title,action,text]=[[1,'Искусство<br>близости','go:catalog','Смотреть коллекцию'],[3,'Подарки<br>для двоих','cat:5','Выбрать подарок'],[5,'Ваш новый<br>аромат','cat:9','Смотреть ароматы']][slide]
 $('#home').style.setProperty('--shot','url("'+asset('hero-'+id)+'")')
 $('h1').innerHTML=title
 $('#cta').dataset.do=action;$('#cta').textContent=text+'　→'
 document.querySelectorAll('.dots button').forEach((el,i)=>el.classList.toggle('on',i===slide))
}
function pop(title,s){
 $('#inside').innerHTML='<h2 id="title">'+title+'</h2>'+s
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function sync(){
 $('#comparisonCount').textContent=compare.size||''
 $('#favsCount').textContent=fav.size||''
 $('#bagCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0)||''
 for(const [a,set] of [['like',fav],['compare',compare]])document.querySelectorAll('[data-do^="'+a+':"]').forEach(el=>el.setAttribute('aria-pressed',String(set.has(+el.dataset.do.split(':')[1]))))
}
function list(title,arr){
 pop(title,arr.map(i=>btn('item:'+i,img(i)+'<span>'+products[i][0]+'</span><b>'+price(products[i][1])+'</b>','row')).join('')||'<p>Здесь пока пусто</p>'+btn('menu','Открыть каталог','wine'))
}
function detail(i){
 pop(products[i][0],img(i)+'<h3>'+price(products[i][1])+'</h3>'+btn('add:'+i,'В корзину','wine')+btn('like:'+i,fav.has(i)?'Убрать из избранного':'В избранное','link')+btn('compare:'+i,compare.has(i)?'Убрать из сравнения':'Сравнить','link'))
 sync()
}
function basket(){
 let sum=0
 const rows=Object.keys(cart).map(i=>{
 sum+=products[i][1]*cart[i]
 return '<div class="row">'+img(i)+'<span>'+products[i][0]+'</span>'+btn('minus:'+i,'−','','Уменьшить')+cart[i]+btn('add:'+i,'+','','Увеличить')+'</div>'
 }).join('')
 pop('Корзина',rows+'<h3>Итого '+price(sum)+'</h3>'+btn('close','Продолжить выбор','wine'))
}
const cities=['Москва','Санкт-Петербург','Казань','Екатеринбург','Новосибирск']
let gift=[]
function openAge(){
 $('.close').hidden=true
 panel.oncancel=e=>e.preventDefault()
 pop('Вам уже есть 18 лет?',btn('adult','Да, мне есть 18','wine')+btn('no','Нет','link'))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el)return
 const [a,key]=el.dataset.do.split(':'),i=Number(key)
 if(details[a])return pop(...details[a])
 switch(a){
 case 'go':panel.close();$('#'+key).scrollIntoView();break
 case 'close':panel.close();break
 case 'theme':document.body.classList.toggle('dark');break
 case 'age':openAge();break
 case 'adult':$('.close').hidden=false;panel.oncancel=null;$('#app').hidden=false;panel.close();break
 case 'no':$('#app').hidden=true;pop('Доступ с 18 лет',btn('age','Вернуться к проверке','wine'));break
 case 'city':pop('Ваш город',cities.map((t,j)=>btn('choose:'+j,t,'row')).join(''));break
 case 'choose':$('.city').textContent=cities[i]+' ⌄';panel.close();break
 case 'slide':banner(i);break
 case 'back':banner(slide-1);break
 case 'forward':banner(slide+1);break
 case 'prev':case 'next':{
 const rail=$('#'+key+' .rail'),dir=a==='prev'?-1:1
 if(rail.scrollWidth>rail.clientWidth+1){
 const max=rail.scrollWidth-rail.clientWidth
 rail.scrollLeft=dir>0&&rail.scrollLeft>=max-2?0:dir<0&&rail.scrollLeft<2?max:rail.scrollLeft+dir*rail.clientWidth*.8
 }else if(dir===1)rail.append(rail.firstElementChild);else rail.prepend(rail.lastElementChild)
 break}
 case 'menu':pop('Каталог',groups.map((s,j)=>btn('cat:'+j,s+' →','row')).join(''));break
 case 'cat':list(groups[i],ids[i]);break
 case 'picks':list('Выбор Ольги Мур',[1,7,11,2]);break
 case 'brand':list(el.textContent,products.map((_,j)=>j).filter(j=>j%5===i));break
 case 'article':pop(...articles[i]);break
 case 'item':detail(i);break
 case 'like':case 'compare':{
 const set=a==='like'?fav:compare
 if(set.has(i))set.delete(i);else set.add(i)
 sync();if(panel.open)detail(i);break}
 case 'favs':list('Избранное',[...fav]);break
 case 'comparison':list('Сравнение цен',[...compare].sort((a,b)=>products[a][1]-products[b][1]));break
 case 'add':case 'minus':cart[i]=(cart[i]||0)+(a==='add'?1:-1);if(!cart[i])delete cart[i];sync();basket();break
 case 'bag':basket();break
 case 'quiz':pop('1 из 2 · Для кого подарок?',['Для неё','Для него','Для двоих'].map((t,j)=>btn('recipient:'+j,t,'row')).join(''));break
 case 'recipient':gift=ids[i];pop('2 из 2 · Какой бюджет?',btn('budget:2500','До 2 500 ₽','row')+btn('budget:5000','До 5 000 ₽','row'));break
 case 'budget':list('Ваша подборка',gift.filter(j=>products[j][1]<=i));break
 }
})
$('#search').onsubmit=e=>{
 e.preventDefault();const q=e.target.querySelector('input').value.toLowerCase().trim().replaceAll('ё','е')
 const found=products.map((p,i)=>i).filter(i=>products[i][0].toLowerCase().replaceAll('ё','е').includes(q))
 groups.forEach((g,j)=>{if(g.toLowerCase().replaceAll('ё','е').includes(q))found.push(...ids[j])})
 list('Результаты поиска',[...new Set(found)])
}
$('#mail').onsubmit=e=>{e.preventDefault();pop('Настройки рассылки','Это демонстрация. Подписка не оформлена, адрес не сохранён.')}
banner(0);sync()

// Compare both treatments without changing the cart, current slide or scroll.
const picker=document.createElement('div')
picker.className='picker'
picker.innerHTML='<button data-look="7" aria-pressed="false">№7</button><button data-look="8" aria-pressed="true">№8 · Стекло</button>'
document.body.append(picker)
picker.addEventListener('click',e=>{
 const look=e.target.dataset.look
 if(!look)return
 document.body.classList.toggle('crystal',look==='8')
 picker.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===look)))
 document.title='Амурные дела · №'+look
})
if(!document.body.classList.contains('crystal'))picker.querySelector('[data-look="7"]').click()

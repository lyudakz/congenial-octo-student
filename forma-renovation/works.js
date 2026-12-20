'use strict';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const data=[
{id:'light',room:'living',category:'Гостиная',title:'Тишина и свет',summary:'Светлая отделка · натуральный дуб',photo:'tile detail tl',kind:'cosmetic',type:'Косметический',size:55,description:'Спокойный интерьер с мягкими природными оттенками, воздушными шторами и естественным светом. Нейтральная основа легко адаптируется к разной мебели.',features:['Обновление стен и потолка в тёплых белых оттенках','Светлый деревянный пол','Мягкая мебель и многослойное освещение']},
{id:'walnut',room:'kitchen',category:'Кухня',title:'Тёплый орех',summary:'Кухня-гостиная · каменная столешница',photo:'tile detail tr',kind:'capital',type:'Капитальный',size:80,description:'Контраст дерева и природного камня в выразительной кухне. Рабочие поверхности, хранение и свет организованы для повседневного комфорта.',features:['Продуманная разводка электричества и воды','Крупноформатная облицовка рабочей зоны','Встроенное освещение и функциональное хранение']},
{id:'hotel',room:'bedroom',category:'Спальня',title:'Мягкий минимализм',summary:'Фактурные стены · вечерний свет',photo:'tile detail bl',kind:'designer',type:'Дизайнерский',size:95,description:'Спальня, где важно спокойствие. Тактильные материалы, приглушённый свет и сдержанная палитра помогают создать ощущение уюта.',features:['Декоративная отделка стен','Деревянные панели и встроенные светильники','Текстильные акценты и скрытые карнизы']},
{id:'spa',room:'bathroom',category:'Ванная',title:'Домашний SPA',summary:'Камень · стекло · мягкий свет',photo:'tile portfolio tl',kind:'capital',type:'Капитальный',size:70,description:'Уютная ванная с визуально лёгкой душевой зоной. Натуральная фактура камня и спокойная палитра создают атмосферу домашнего спа.',features:['Гидроизоляция и подготовка стен','Крупноформатная плитка','Ниши, подсветка зеркала и продуманная сантехника']},
{id:'entry',room:'hall',category:'Прихожая',title:'Порядок с порога',summary:'Встроенное хранение · тёплое дерево',photo:'tile portfolio tr',kind:'capital',type:'Капитальный',size:65,description:'Функциональная входная зона с лаконичной встроенной мебелью, зеркалом и местом для обуви. Пространство выглядит спокойным и цельным.',features:['Износостойкая отделка пола','Встроенные системы хранения','Подсветка и полноразмерное зеркало']},
{id:'graphite',room:'living',category:'Гостиная',title:'Графит и тепло',summary:'Выразительная гостиная · натуральные материалы',photo:'tile portfolio bl',kind:'designer',type:'Дизайнерский',size:110,description:'Выразительное пространство с графитовыми акцентами, натуральной древесиной и продуманными сценариями света. Комната не перегружена декором.',features:['Отделка стен и потолка в единой концепции','Скрытые инженерные решения','Планирование функциональных зон и света']},
{id:'soft',room:'bedroom',category:'Спальня',title:'Время для себя',summary:'Тактильный текстиль · спокойная палитра',photo:'tile portfolio br',kind:'cosmetic',type:'Косметический',size:50,description:'Лёгкое обновление спальни с мягкими оттенками, тактильными поверхностями и комфортным освещением. Подход для тех, кто хочет изменить атмосферу без масштабных работ.',features:['Окраска стен','Обновление напольного покрытия','Сочетание общего и локального освещения']},
{id:'panorama',room:'living',category:'Гостиная',title:'Панорама города',summary:'Дизайнерский интерьер · простор и свет',photo:'portfolio-hero-tile',kind:'designer',type:'Дизайнерский',size:120,description:'Открытая гостиная с панорамными окнами, выразительной архитектурой и нейтральным интерьером, который подчёркивает вид и естественный свет.',features:['Дизайн-проект и зонирование','Премиальные стеновые панели и отделка','Архитектурное освещение и индивидуальные решения']}
];
const grid=q('#portfolioGrid'),dialog=q('#projectDialog');
let currentFilter='all';
function countWord(n){return n===1?'проект':n>=2&&n<=4?'проекта':'проектов'}
function renderGallery(){
 const list=data.filter(x=>currentFilter==='all'||x.room===currentFilter);
 grid.replaceChildren(...list.map(item=>{
  const card=document.createElement('button');card.type='button';card.className='portfolio-card';card.setAttribute('aria-label','Подробнее: '+item.title);
  const picture=document.createElement('div');picture.className='portfolio-image '+item.photo;picture.setAttribute('role','img');picture.setAttribute('aria-label',item.category+' — '+item.title);
  const action=document.createElement('span');action.className='image-action';action.setAttribute('aria-hidden','true');action.textContent='＋';picture.append(action);
  const copy=document.createElement('div');copy.className='portfolio-card-text';
  const title=document.createElement('h3');title.textContent=item.title;
  const category=document.createElement('span');category.className='room';category.textContent=item.category;
  const description=document.createElement('p');description.className='card-description';description.textContent=item.summary;copy.append(title,category,description);card.append(picture,copy);card.addEventListener('click',()=>openProject(item));return card
 }));
 q('#galleryCount').textContent=list.length+' '+countWord(list.length)
}
qa('.filter').forEach(button=>button.addEventListener('click',()=>{
 currentFilter=button.dataset.filter;qa('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});renderGallery()
}));
function openProject(item){
 q('#detailPhoto').className='detail-photo '+item.photo;q('#detailPhoto').setAttribute('aria-label',item.title+' — визуализация интерьера');
 q('#detailTitle').textContent=item.title;q('#detailCategory').textContent=item.category+' · Концепция';q('#detailDescription').textContent=item.description;
 q('#detailType').textContent=item.type;q('#detailSize').textContent=item.size+' м²';q('#detailFeatures').replaceChildren(...item.features.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
 q('#detailCalc').href='index.html?repair='+encodeURIComponent(item.kind)+'&area='+item.size+'#calculator';dialog.showModal();document.body.classList.add('dialog-open')
}
q('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const range=q('#compareRange'),comparison=q('#comparison');function updateCompare(){comparison.style.setProperty('--pos',range.value+'%')}range.addEventListener('input',updateCompare);
qa('.project-tab').forEach(b=>b.addEventListener('click',()=>{const kitchen=b.dataset.project==='kitchen';qa('.project-tab').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});q('#before').className='compare-image tile project before '+(kitchen?'bl':'tl');q('#after').className='compare-image tile project '+(kitchen?'br':'tr');q('#before').setAttribute('aria-label',kitchen?'Кухня до ремонта':'Гостиная до ремонта');q('#after').setAttribute('aria-label',kitchen?'Кухня после ремонта':'Гостиная после ремонта');q('#projectTitle').textContent=kitchen?'Современная кухня':'Светлая гостиная';q('#projectDesc').textContent=kitchen?'Новая отделка, продуманное хранение, удобная рабочая зона.':'Чистовая отделка, естественное дерево, продуманное освещение.';range.value=50;updateCompare()}));
const menu=q('.menu-btn'),nav=q('#nav');function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('open')}});qa('#nav a').forEach(a=>a.addEventListener('click',closeMenu));window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});renderGallery();updateCompare();

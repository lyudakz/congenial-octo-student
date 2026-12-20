'use strict';
const q=(selector)=>document.querySelector(selector);
const qa=(selector)=>[...document.querySelectorAll(selector)];
const fmt=(n)=>new Intl.NumberFormat('ru-RU').format(Math.round(n))+' ₸';
const repairs={cosmetic:{label:'Косметический',price:25000},capital:{label:'Капитальный',price:50000},designer:{label:'Дизайнерский',price:85000}};
const calc=q('#calculator'),area=q('#area'),areaNumber=q('#areaNumber');
let estimate={},pickedStyle='';
function updateEstimate(){
 const size=Number(area.value), kind=q('input[name="repairType"]:checked').value, condition=Number(q('input[name="condition"]:checked').value);
 const work=size*repairs[kind].price*condition, materials=q('#materials').checked?Math.round(work*.55):0, design=q('#design').checked?size*8500:0, total=work+materials+design;
 estimate={size,kind,condition,work,materials,design,total,style:pickedStyle||null};
 q('#cost').textContent=fmt(total);q('#costPer').textContent=fmt(total/size)+' / м²';
 q('#workCost').textContent=fmt(work);q('#materialCost').textContent=materials?fmt(materials):'—';q('#designCost').textContent=design?fmt(design):'—';
}
area.addEventListener('input',()=>{areaNumber.value=area.value;updateEstimate()});
areaNumber.addEventListener('input',()=>{let value=Number(areaNumber.value);if(areaNumber.value&&value>=20&&value<=200){area.value=String(Math.round(value));updateEstimate()}});
areaNumber.addEventListener('change',()=>{const value=Math.max(20,Math.min(200,Math.round(Number(areaNumber.value)||20)));areaNumber.value=value;area.value=value;updateEstimate()});
q('#calcForm').addEventListener('change',updateEstimate);
qa('[data-type]').forEach(b=>b.addEventListener('click',()=>{q('input[name="repairType"][value="'+b.dataset.type+'"]').checked=true;updateEstimate();calc.scrollIntoView({behavior:'smooth'})}));
const compareRange=q('#compareRange'),comparison=q('#comparison');
function setCompare(){comparison.style.setProperty('--pos',compareRange.value+'%')}
compareRange.addEventListener('input',setCompare);
qa('.project-tab').forEach(b=>b.addEventListener('click',()=>{
 const kitchen=b.dataset.project==='kitchen';
 qa('.project-tab').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});
 q('#before').className='compare-image tile project before '+(kitchen?'bl':'tl');q('#after').className='compare-image tile project '+(kitchen?'br':'tr');
 q('#before').setAttribute('aria-label',kitchen?'Кухня до ремонта':'Гостиная до ремонта');q('#after').setAttribute('aria-label',kitchen?'Кухня после ремонта':'Гостиная после ремонта');
 q('#projectTitle').textContent=kitchen?'Современная кухня':'Светлая гостиная';q('#projectDesc').textContent=kitchen?'Новая отделка, продуманное хранение, удобная рабочая зона.':'Чистовая отделка, естественное дерево, продуманное освещение.';compareRange.value=50;setCompare();
}));
const reviews=[{text:'«Главное для нас — понимать, за что платишь. Понравилось, что есть подробная смета, план работ и возможность согласовывать изменения.»',title:'Пример отзыва · капитальный ремонт',initial:'А'},{text:'«Хотели превратить старую квартиру в спокойное и светлое пространство. Особенно понравилась идея встроенного хранения и тёплого освещения.»',title:'Пример отзыва · дизайнерский ремонт',initial:'М'},{text:'«Нужно было быстро освежить квартиру. Важно, чтобы все работы были понятны заранее, а результат радовал каждый день.»',title:'Пример отзыва · косметический ремонт',initial:'Д'}];
let reviewIndex=0;function changeReview(step){reviewIndex=(reviewIndex+step+reviews.length)%reviews.length;const r=reviews[reviewIndex];q('#reviewText').textContent=r.text;q('#reviewName').textContent=r.title;q('#reviewInitial').textContent=r.initial;q('#reviewCount').textContent=String(reviewIndex+1).padStart(2,'0')+' / 03';}
q('#reviewPrev').addEventListener('click',()=>changeReview(-1));q('#reviewNext').addEventListener('click',()=>changeReview(1));
const menu=q('.menu-btn'),nav=q('#nav');function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')};menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('open')}});qa('#nav a').forEach(a=>a.addEventListener('click',closeMenu));window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const dialog=q('#leadDialog'),leadForm=q('#leadForm');q('#requestBtn').addEventListener('click',()=>{q('#leadFields').hidden=false;q('#leadSuccess').hidden=true;leadForm.reset();q('#leadEstimate').textContent=repairs[estimate.kind].label+' ремонт · '+estimate.size+' м² · '+fmt(estimate.total)+(pickedStyle?' · Стиль: '+pickedStyle:'');dialog.showModal();document.body.classList.add('dialog-open')});
function closeDialog(){dialog.close()};q('.dialog-close').addEventListener('click',closeDialog);q('#closeSuccess').addEventListener('click',closeDialog);dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
leadForm.addEventListener('submit',e=>{e.preventDefault();const name=q('#leadName').value.trim(),phone=q('#leadPhone').value.trim();if(!name||phone.replace(/\D/g,'').length<7){q('#leadPhone').setCustomValidity('Укажите корректный номер телефона');q('#leadPhone').reportValidity();return}try{const list=JSON.parse(localStorage.getItem('forma-demo-leads')||'[]');list.push({name,phone,estimate,created:new Date().toISOString()});localStorage.setItem('forma-demo-leads',JSON.stringify(list));}catch(err){q('#leadSuccess h2').textContent='Тестовая заявка';q('#leadSuccess p').textContent='Локальное сохранение в этом браузере недоступно. Данные не были отправлены.'}q('#leadFields').hidden=true;q('#leadSuccess').hidden=false});q('#leadPhone').addEventListener('input',()=>q('#leadPhone').setCustomValidity(''));
q('#downloadBtn').addEventListener('click',()=>{const text=['FORMA — предварительный расчёт ремонта','Учебный пример, не коммерческое предложение','Площадь: '+estimate.size+' м²','Тип: '+repairs[estimate.kind].label,'Стиль: '+(pickedStyle||'Не выбран'),'Состояние: '+(estimate.condition===1?'Новостройка':'Вторичное жильё'),'Работы: '+fmt(estimate.work),'Материалы: '+fmt(estimate.materials),'Дизайн-проект: '+fmt(estimate.design),'Итого: '+fmt(estimate.total),'Точный расчёт после осмотра.'].map(line=>window.formaText?.(line)||line).join('\n');const blob=new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='FORMA-расчёт.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const query=new URLSearchParams(location.search);
const selectedType=query.get('repair');
const styleNames={minimal:'Минимализм',classic:'Современная классика',loft:'Лофт',japandi:'Джапанди'};
const styleKey=query.get('style');
if(styleKey&&Object.hasOwn(styleNames,styleKey)){pickedStyle=styleNames[styleKey];q('#pickedStyle').hidden=false;q('#pickedStyle').textContent='Стиль интерьера: '+pickedStyle;}
if(selectedType&&Object.hasOwn(repairs, selectedType)) q('input[name="repairType"][value="'+selectedType+'"]').checked=true;
if(query.has('area')){let prefill=Number(query.get('area'));if(Number.isFinite(prefill)&&prefill>=20&&prefill<=200){area.value=Math.round(prefill);areaNumber.value=area.value}}
updateEstimate();setCompare();

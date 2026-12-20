'use strict';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const styles={
 minimal:{name:'Минимализм',cls:'tl',desc:'Свет, воздух и простота. Чистые линии, нейтральные оттенки и только самое необходимое.',type:'Капитальный ремонт',repair:'capital',rate:50000,palette:[['#e4ded2','Тёплый белый'],['#c7b99e','Светлый дуб'],['#aeaa9b','Серо-бежевый'],['#4a4841','Графит']]},
 classic:{name:'Современная классика',cls:'tr',desc:'Элегантность без излишеств: утончённые молдинги, благородный паркет, мягкое освещение и спокойные цвета.',type:'Дизайнерский ремонт',repair:'designer',rate:85000,palette:[['#eee5d7','Сливочный'],['#c9b9a5','Тауп'],['#a78354','Тёплая латунь'],['#5d5040','Орех']]},
 loft:{name:'Лофт',cls:'bl',desc:'Смелый характер пространства: выразительный бетон, кирпич, металл и тёплая древесина. Контраст фактур и света.',type:'Дизайнерский ремонт',repair:'designer',rate:85000,palette:[['#514e48','Бетон'],['#a36546','Кирпич'],['#302f2e','Чёрный металл'],['#9c5c39','Кожа коньяк']]},
 japandi:{name:'Джапанди',cls:'br',desc:'Японская лаконичность и скандинавский уют. Природные оттенки, бумажные светильники, светлое дерево и мягкие текстуры.',type:'Капитальный ремонт',repair:'capital',rate:50000,palette:[['#e9e2cf','Рисовая бумага'],['#bdab8d','Светлый ясень'],['#b3b3a1','Шалфей'],['#7b6d5a','Лён']]}
};
let selected='minimal',comparison='classic',comparing=false;
const studioArea=q('#studioArea'),studioRange=q('#studioRange'),compareSelect=q('#compareSelect');
const fmt=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₸';
function setRange(){q('#studioImage').style.setProperty('--pos',studioRange.value+'%')}
studioRange.addEventListener('input',setRange);
function render(){
 const item=styles[selected];if(comparison===selected)comparison=Object.keys(styles).find(k=>k!==selected);
 const second=styles[comparison],area=Number(studioArea.value);
 qa('.style-option').forEach(b=>{const active=b.dataset.style===selected;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 q('#sceneBase').className='studio-layer scene '+item.cls;q('#sceneBase').setAttribute('aria-label','Гостиная в стиле '+item.name);
 q('#sceneCompare').className='studio-layer scene '+second.cls;q('#sceneCompare').setAttribute('aria-label','Гостиная в стиле '+second.name);
 q('#sceneLabel').textContent=item.name;q('#compLabel').textContent=second.name;
 q('#studioImage').classList.toggle('is-comparing',comparing);
 for(const id of ['#sceneCompare','#compLabel','#studioDivider','#studioRange','#compareControls'])q(id).hidden=!comparing;
 q('#compareToggle').setAttribute('aria-pressed',String(comparing));q('#styleDescription').textContent=item.desc;
 compareSelect.replaceChildren(...Object.entries(styles).filter(([key])=>key!==selected).map(([key,value])=>{const option=document.createElement('option');option.value=key;option.textContent=value.name;option.selected=key===comparison;return option}));
 q('#palette').replaceChildren(...item.palette.map(([color,name])=>{const box=document.createElement('div');box.className='palette-item';const swatch=document.createElement('span');swatch.className='swatch';swatch.style.background=color;swatch.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=name;box.append(swatch,label);return box}));
 q('#areaValue').textContent=area+' м²';q('#recommendedType').textContent=item.type;q('#budgetPreview').textContent='от '+fmt(item.rate*area);q('#studioCalc').href='index.html?repair='+item.repair+'&area='+area+'&style='+selected+'#calculator';
}
qa('.style-option').forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.style;studioRange.value=50;setRange();render()}));
q('#compareToggle').addEventListener('click',()=>{comparing=!comparing;studioRange.value=50;setRange();render()});
compareSelect.addEventListener('change',()=>{comparison=compareSelect.value;studioRange.value=50;setRange();render()});
studioArea.addEventListener('input',render);
q('#saveIdea').addEventListener('click',()=>{const s=styles[selected],area=Number(studioArea.value),txt=['FORMA — моя идея интерьера','Стиль: '+s.name,s.desc,'Палитра: '+s.palette.map(x=>window.formaText?.(x[1])||x[1]).join(', '),'Условный формат: '+s.type,'Площадь всей квартиры: '+area+' м²','Ориентир за работы: от '+fmt(s.rate*area),'Учебный пример. Точная смета после замера.'].map(line=>window.formaText?.(line)||line).join('\n');const url=URL.createObjectURL(new Blob(['\ufeff',txt],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='FORMA-моя-идея.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
const menu=q('.menu-btn'),nav=q('#nav');function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')};menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('open')}});qa('#nav a').forEach(a=>a.addEventListener('click',closeMenu));window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});render();setRange();

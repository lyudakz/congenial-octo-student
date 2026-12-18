'use strict';
document.documentElement.classList.add('js');
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.10});reveals.forEach(el=>io.observe(el))}else{reveals.forEach(el=>el.classList.add('visible'))}
const menu=document.querySelector('.mobile-menu'), nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.querySelector('b').textContent='+';nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.querySelector('b').textContent='−';nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const dlg=document.querySelector('#booking'), form=document.querySelector('#booking-form'), formContent=document.querySelector('#form-content'), success=document.querySelector('#success');
let lastButton;
function openBooking(btn){lastButton=btn;form.reset();formContent.hidden=false;success.hidden=true;if(btn.dataset.language)form.elements.language.value=btn.dataset.language;if(btn.dataset.plan)form.elements.plan.value=btn.dataset.plan;dlg.showModal();document.body.classList.add('no-scroll');form.elements.name.focus()}
document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>openBooking(btn)));
document.querySelector('#close').addEventListener('click',()=>dlg.close());
document.querySelector('#done').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
dlg.addEventListener('close',()=>{document.body.classList.remove('no-scroll');form.reset();lastButton?.focus()});
form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity())return;const values=new FormData(form);document.querySelector('#summary').textContent=values.get('name').trim()+', выбранный язык — '+values.get('language')+'. Формат: '+values.get('plan')+'.';form.reset();formContent.hidden=true;success.hidden=false;success.focus()});

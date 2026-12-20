'use strict';
(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const telegram=document.createElement('div');telegram.innerHTML='<button type="button" class="telegram-launch" aria-expanded="false" aria-controls="telegramPanel"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 3.3 18.5 20c-.2 1.2-1 1.5-2 .9l-5.2-3.8-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.4 9.7-8.8c.4-.4-.1-.6-.6-.2L5.2 13.3 0 11.7c-1.1-.4-1.1-1.1.2-1.6L20.8 2.2c1-.4 1.8.2 1.1 1.1Z"/></svg><span>Telegram</span></button><aside class="telegram-panel" id="telegramPanel" hidden><button type="button" class="close-tg" aria-label="Закрыть">×</button><h3>Обсудим ваш ремонт?</h3><p>Напишите нам в Telegram. Оставьте сообщение напрямую, без ожидания звонка.</p><a class="button" href="https://t.me/Lysi_Yeremeyeva" target="_blank" rel="noopener">Открыть чат в Telegram</a><small>@Lysi_Yeremeyeva · сообщение отправляете вы сами.</small></aside>';document.body.append(telegram);
const launch=q('.telegram-launch'),panel=q('#telegramPanel');function close(){panel.hidden=true;launch.setAttribute('aria-expanded','false')}launch.addEventListener('click',()=>{panel.hidden=!panel.hidden;launch.setAttribute('aria-expanded',String(!panel.hidden))});q('.close-tg').addEventListener('click',close);document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08});qa('.heading-row,.service-card,.portfolio-card,.about-grid,.review-panel,.calc-grid,.process-layout,.palette-body').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+50){el.classList.add('reveal-ready');observer.observe(el)}})}
const stage=q('#processImage');
if(stage){
 const stages=[['Замер и консультация','Обсуждаем ваши пожелания, измеряем помещения и определяем объём работ.','assets/details.png','br'],['Проект и смета','Согласуем планировку, материалы и последовательность работ.','assets/details.png','br'],['Черновые работы','Готовим поверхности, обновляем инженерные сети и выполняем необходимые черновые работы.','assets/projects.png','tl'],['Чистовая отделка','Укладываем покрытия, оформляем стены, устанавливаем освещение и оборудование.','assets/projects.png','tr'],['Приёмка и сдача','Проверяем качество работ вместе с вами и сдаём готовый интерьер.','assets/renovation-1.webp','full']];
 let index=0,timer=null;
 function display(n){index=(n+stages.length)%stages.length;let [title,desc,src,pos]=stages[index];q('#stageTitle').textContent=title;q('#stageDesc').textContent=desc;q('#stageCounter').textContent=index+1+' / 5';q('#stageProgress').style.width=((index+1)*20)+'%';
 stage.src=src;stage.style.objectFit='cover';stage.style.width=pos==='full'?'100%':'200%';stage.style.height=pos==='full'?'100%':'200%';stage.style.left=pos==='br'||pos==='tr'?'-100%':'0';stage.style.top=pos==='br'?'-100%':'0';stage.classList.remove('photo-enter');void stage.offsetWidth;stage.classList.add('photo-enter');qa('.process-step').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index))})}
 function stop(){if(timer)clearInterval(timer);timer=null;q('#stagePlay').textContent='Показать этапы автоматически'}
 q('#stagePlay').addEventListener('click',()=>{if(timer)stop();else{q('#stagePlay').textContent='Пауза показа этапов';timer=setInterval(()=>display(index+1),4200);display(index+1)}});qa('.process-step').forEach(b=>b.addEventListener('click',()=>{stop();display(Number(b.dataset.step))}));display(0)
}
const si=q('#storyImage');
if(si){
 const titles=['Кухня с ярким акцентом','Уютная гостиная','Нежная спальня','Контрастный интерьер'];let index=0,timer=null,playing=!reduced;
 const play=q('#storyPlay');
 function show(n){index=(n+titles.length)%titles.length;si.src='assets/renovation-'+(index+1)+'.webp';si.alt=titles[index];q('#storyTitle').textContent=titles[index];q('#storyCount').textContent=(index+1)+' / 4';qa('.story-thumb').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',String(i===index))});si.classList.remove('photo-moving','photo-enter');void si.offsetWidth;si.classList.add(playing?'photo-moving':'photo-enter')}
 function update(){if(timer)clearInterval(timer);timer=null;if(playing)timer=setInterval(()=>show(index+1),4700);play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'Пауза':'Воспроизвести');}
 function manual(n){playing=false;update();show(n)}q('#storyPrev').addEventListener('click',()=>manual(index-1));q('#storyNext').addEventListener('click',()=>manual(index+1));qa('.story-thumb').forEach(b=>b.addEventListener('click',()=>manual(Number(b.dataset.story))));play.addEventListener('click',()=>{playing=!playing;update();show(index)});show(0);update()
}
})();

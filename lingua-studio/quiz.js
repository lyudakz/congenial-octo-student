'use strict';
(() => {
const bank={
en:{name:'Английский',lang:'en',questions:[
['Что означает это выражение?','Good morning!','Доброе утро!',['Добрый вечер!','Спасибо!','До встречи!'],'Good morning — обычное приветствие утром.'],
['Как по-английски сказать «Спасибо»?','Выбери правильную фразу.','Thank you',['Excuse me','Goodbye','Please'],'Thank you — благодарность; please — «пожалуйста» в просьбе.'],
['Как перевести эту фразу?','I am learning English.','Я учу английский.',['Я говорю по-немецки.','Я преподаю английский.','Я люблю читать.'],'I am learning описывает процесс обучения.'],
['Как вежливо попросить помощи?','Выбери фразу для разговора.','Could you help me?',['Where are you from?','I like it!','See you later!'],'Could you help me? — «Не могли бы вы мне помочь?»'],
['Что означает слово?','Travel','Путешествовать',['Работать','Обедать','Учиться'],'Travel — путешествовать или путешествие (в зависимости от контекста).'],
['Как спросить, сколько это стоит?','Выбери правильный вопрос.','How much is it?',['What time is it?','How are you?','Where is it?'],'How much is it? — вопрос о цене.'],
['Выбери перевод.','Nice to meet you.','Приятно познакомиться.',['Доброй ночи.','Извините.','Увидимся завтра.'],'Nice to meet you — фраза при знакомстве.'],
['Как сказать «Я не понимаю»?','Выбери фразу.','I don’t understand.',['I don’t know you.','I am hungry.','I am fine.'],'Understand — понимать. I don’t understand — я не понимаю.']
]},
de:{name:'Немецкий',lang:'de',questions:[
['Что означает немецкое приветствие?','Guten Morgen!','Доброе утро!',['Добрый вечер!','Спокойной ночи!','До свидания!'],'Morgen означает «утро» в этом приветствии.'],
['Как сказать «Спасибо»?','Выбери правильное слово.','Danke',['Hallo','Tschüss','Bitte'],'Danke — спасибо; bitte может означать «пожалуйста».'],
['Как перевести эту фразу?','Ich lerne Deutsch.','Я учу немецкий.',['Я люблю Германию.','Я говорю по-французски.','Я работаю дома.'],'Ich lerne — я учу, Deutsch — немецкий язык.'],
['Что означает выражение?','Wie geht es dir?','Как у тебя дела?',['Где ты живёшь?','Сколько это стоит?','Что ты читаешь?'],'Wie geht es dir? — неформальный вопрос о самочувствии.'],
['Как сказать «До свидания»?','Выбери фразу.','Auf Wiedersehen',['Guten Tag','Vielen Dank','Gute Nacht'],'Auf Wiedersehen — до свидания.'],
['Что означает слово?','Wasser','Вода',['Кофе','Хлеб','Молоко'],'Wasser — вода.'],
['Как спросить «Где вокзал?»?','Выбери правильный вопрос.','Wo ist der Bahnhof?',['Wie heißt du?','Was kostet das?','Wo wohnst du?'],'Bahnhof — железнодорожный вокзал.'],
['Выбери перевод.','Ich verstehe nicht.','Я не понимаю.',['Я не слышу.','Я не хочу.','Я не сплю.'],'Verstehen — понимать; nicht — отрицание.']
]},
fr:{name:'Французский',lang:'fr',questions:[
['Что означает это приветствие?','Bonjour!','Добрый день!',['До свидания!','Спокойной ночи!','Спасибо!'],'Bonjour — обычное французское приветствие днём.'],
['Как сказать «Большое спасибо»?','Выбери фразу.','Merci beaucoup',['Bonsoir','Au revoir','S’il vous plaît'],'Merci beaucoup — большое спасибо.'],
['Как перевести эту фразу?','J’apprends le français.','Я учу французский.',['Я живу во Франции.','Я говорю по-китайски.','Я покупаю книгу.'],'Apprendre означает «учить», «изучать».'],
['Что означает выражение?','Comment ça va?','Как дела?',['Куда идёшь?','Что случилось?','Сколько тебе лет?'],'Comment ça va? — повседневный вопрос «Как дела?».'],
['Как вежливо сказать «Пожалуйста» в просьбе?','Выбери фразу.','S’il vous plaît',['Je suis désolé','À bientôt','Bonne nuit'],'S’il vous plaît — вежливое «пожалуйста» при обращении на «вы».'],
['Что означает слово?','Eau','Вода',['Соль','Чай','Сахар'],'Eau — вода, произносится примерно как «о».'],
['Выбери перевод.','Combien ça coûte?','Сколько это стоит?',['Который час?','Где мы находимся?','Как тебя зовут?'],'Combien ça coûte? — вопрос о стоимости.'],
['Как сказать «Я не понимаю»?','Выбери фразу.','Je ne comprends pas.',['Je ne parle pas.','Je suis fatigué.','Je vais bien.'],'Comprendre — понимать; ne… pas — отрицание.']
]},
ko:{name:'Корейский',lang:'ko',questions:[
['Что означает это корейское приветствие?','안녕하세요','Здравствуйте',['Спокойной ночи','Спасибо','Простите'],'안녕하세요 (аннёнхасэё) — вежливое приветствие.'],
['Как вежливо сказать «Спасибо»?','Выбери корейскую фразу.','감사합니다',['안녕하세요','죄송합니다','괜찮아요'],'감사합니다 (камсамнида) — вежливая благодарность.'],
['Что означает слово?','물','Вода',['Хлеб','Книга','Чай'],'물 (муль) — вода.'],
['Как по-корейски сказать «Да» в вежливой речи?','Выбери слово.','네',['아니요','물','책'],'네 (не) — да; 아니요 — нет.'],
['Что означает выражение?','괜찮아요','Всё в порядке.',['Я опаздываю.','Я учусь.','Я дома.'],'괜찮아요 может означать «всё хорошо» или «ничего страшного».'],
['Выбери перевод.','사랑해요','Я люблю тебя.',['Я не понимаю.','Я устал.','Мне холодно.'],'사랑해요 (саранхэё) — вежливая форма выражения любви.'],
['Как вежливо извиниться?','Выбери фразу.','죄송합니다',['감사합니다','사랑해요','안녕하세요'],'죄송합니다 (чвесонхамнида) — формальное извинение.'],
['Что значит слово?','책','Книга',['Телефон','Поезд','Дождь'],'책 (чхэк) — книга.']
]},
zh:{name:'Китайский',lang:'zh-Hans',questions:[
['Что означает это приветствие?','你好','Привет / здравствуйте',['Спасибо','До встречи','Извините'],'你好 (nǐ hǎo) — распространённое приветствие.'],
['Как сказать «Спасибо»?','Выбери китайскую фразу.','谢谢',['再见','你好','对不起'],'谢谢 (xièxie) — спасибо.'],
['Что означает иероглиф?','水','Вода',['Огонь','Гора','Книга'],'水 (shuǐ) — вода.'],
['Как сказать «До свидания»?','Выбери фразу.','再见',['谢谢','早上好','没关系'],'再见 (zàijiàn) — до свидания.'],
['Что означает выражение?','早上好','Доброе утро!',['Добрый вечер!','Спасибо!','Я тебя люблю.'],'早上好 (zǎoshang hǎo) — доброе утро.'],
['Выбери перевод.','我爱你','Я люблю тебя.',['Я учусь.','Я хочу пить.','Я не знаю.'],'我爱你 (wǒ ài nǐ) — я люблю тебя.'],
['Как вежливо извиниться?','Выбери китайскую фразу.','对不起',['再见','你好','谢谢'],'对不起 (duìbuqǐ) — извините.'],
['Что означает слово?','书','Книга',['Автомобиль','Дом','Кошка'],'书 (shū) — книга.']
]}
};
const $=id=>document.getElementById(id), langs=[...document.querySelectorAll('.quiz-lang')], progress=document.querySelector('.quiz-progress');
const count=6;
function shuffled(input){const arr=input.slice();for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
let language='en',items=[],index=0,score=0,answered=false;
function updateMeta(finished){$('quiz-progress-text').textContent=finished?'Игра завершена':'Задание '+(index+1)+' из '+count;$('quiz-score').textContent='Баллы: '+score;const done=finished?count:index+(answered?1:0);progress.setAttribute('aria-valuenow',String(done));$('quiz-progress-fill').style.width=(done/count*100)+'%'}
function start(key,focus=false){language=key;items=shuffled(bank[key].questions).slice(0,count);index=0;score=0;answered=false;langs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.quizLang===key)));$('quiz-result').hidden=true;$('quiz-question-box').hidden=false;render(focus)}
function render(focus=false){answered=false;const [prompt,q,correct,wrong,tip]=items[index];const isChoicePrompt=q.startsWith('Выбери');$('quiz-prompt').textContent=isChoicePrompt?'Выбери правильный вариант.':prompt;$('quiz-question').textContent=isChoicePrompt?prompt:q;$('quiz-question').lang=isChoicePrompt?'ru':bank[language].lang;$('quiz-options').replaceChildren();$('quiz-feedback').textContent='Выбери один из четырёх вариантов.';$('quiz-feedback').className='quiz-feedback';$('quiz-next').disabled=true;$('quiz-next').textContent=index===count-1?'Посмотреть результат':'Следующее задание';
shuffled([correct,...wrong]).forEach((choice,i)=>{const b=document.createElement('button');b.type='button';b.className='quiz-option';b.dataset.answer=choice;const letter=document.createElement('span');letter.className='quiz-letter';letter.textContent=String.fromCharCode(65+i);letter.setAttribute('aria-hidden','true');const label=document.createElement('span');label.textContent=choice;b.append(letter,label);b.addEventListener('click',()=>answer(b,choice,correct,tip));$('quiz-options').append(b)});updateMeta(false);if(focus)$('quiz-question').focus({preventScroll:true})}
function answer(clicked,choice,correct,tip){if(answered)return;answered=true;const right=choice===correct;if(right)score++;const opts=[...$('quiz-options').children];opts.forEach(b=>{b.disabled=true;if(b.dataset.answer===correct){b.classList.add('correct');b.querySelector('.quiz-letter').textContent='✓'}});if(!right){clicked.classList.add('wrong');clicked.querySelector('.quiz-letter').textContent='×'}$('quiz-feedback').textContent=(right?'Верно! +1 балл. ':'Не совсем. Правильный ответ: «'+correct+'». ')+tip;$('quiz-feedback').className='quiz-feedback '+(right?'good':'bad');$('quiz-next').disabled=false;updateMeta(false)}
function finish(){updateMeta(true);$('quiz-question-box').hidden=true;$('quiz-result').hidden=false;$('quiz-final-score').replaceChildren(document.createTextNode(String(score)));const suffix=document.createElement('span');suffix.textContent='/ '+count;$('quiz-final-score').append(suffix);$('quiz-result-title').textContent=score===6?'Блестяще!':score>=4?'Отличная работа!':score>=2?'Хорошее начало!':'Первый шаг сделан!';$('quiz-result-text').textContent='Правильных ответов: '+score+' из '+count+'. '+(score>=4?'Продолжай практиковать — попробуй ещё один набор заданий или новый язык.':'Ошибки помогают учиться. Повтори игру и закрепи новые слова.');$('quiz-book').dataset.language=bank[language].name;$('quiz-result-title').focus({preventScroll:true})}
langs.forEach(btn=>btn.addEventListener('click',()=>start(btn.dataset.quizLang,true)));
$('quiz-next').addEventListener('click',()=>{if(!answered)return;if(index+1===count)finish();else{index++;render(true)}});
$('quiz-reset').addEventListener('click',()=>start(language,true));$('quiz-replay').addEventListener('click',()=>start(language,true));
start(language);
})();

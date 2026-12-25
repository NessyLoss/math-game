'use strict';

const characters = {
  aya: {name:'Ая', role:'Механик', portrait:'images/aya.svg', lines:['Разберёмся с уравнениями вместе.', 'Каждый слой приближает нас к поездке.']},
  ren: {name:'Рэн', role:'Капитан команды', portrait:'images/ren.svg', lines:['Посмотрим на задачу внимательно.', 'Отличная работа, команда!']},
  mika: {name:'Мика', role:'Кот-помощник', portrait:'images/mika.svg', lines:['Проценты? Это ко мне!','Мяу, верно!']},
  yuki: {name:'Юки', role:'Снежная волшебница', portrait:'images/yuki.svg', lines:['Я слежу за ледяными слоями.', 'Лёд почти растаял!']},
  spirit: {name:'Ледяной дух', role:'Хранитель зимней магии', portrait:'images/spirit.svg', lines:['Я заморозил ваши детали!', 'Вы растопили весь мой лёд. Счастливого пути!']}
};
const nodes = [
  {name:'Заднее колесо', layers:3, slot:[19,72]},
  {name:'Фара', layers:2, slot:[69,43]},
  {name:'Руль', layers:2, slot:[59,30]},
  {name:'Рама', layers:3, slot:[48,53]},
  {name:'Двигатель', layers:3, slot:[45,65]},
  {name:'Сиденье и выхлоп', layers:2, slot:[29,44]}
];
const tasks = [
  [0,1,'Реши x² − 5x + 6 = 0. Найди больший корень.',['2','3','6'],1,'Найди два числа, сумма которых 5, а произведение 6.','aya'],
  [0,2,'Реши 2x² = 18. Найди положительный корень.',['3','6','9'],0,'Сначала раздели на 2, потом извлеки корень.','aya'],
  [0,3,'Дана система x + y = 7, xy = 10. Найди большее из чисел x и y.',['2','5','7'],1,'Вырази y = 7 − x и подставь в xy = 10. Реши полученное квадратное уравнение.','aya'],
  [1,1,'Товар стоил 800 ₽, подешевел на 15%. Какая новая цена?',['680 ₽','700 ₽','720 ₽'],0,'15% от 800 — это сколько? Вычти из 800.','mika'],
  [1,2,'Куртка стоила 1200 ₽. Сначала её цену снизили на 20%, а затем повысили на 10%. Сколько она стоит теперь?',['1056 ₽','1080 ₽','1104 ₽'],0,'После скидки умножь цену на 0,8, затем новую цену умножь на 1,1.','mika'],
  [2,1,'В мешке 20 подарков: 8 с конфетами, 7 с игрушками, 5 с книгами. Какова вероятность вытащить подарок с игрушкой?',['0,35','0,4','7'],0,'Вероятность = подходящие / все.','mika'],
  [2,2,'В коробке 5 красных и 3 синих шара. Наугад достают два шара подряд без возвращения. Какова вероятность, что оба будут синими?',['3/28','3/8','9/64'],0,'Вероятность первого синего шара равна 3/8. После него останется 2 синих шара из 7. Перемножь вероятности.','mika'],
  [3,1,'Катеты прямоугольного треугольника равны 6 и 8. Найди гипотенузу.',['10','12','14'],0,'Теорема Пифагора: a² + b² = c².','ren'],
  [3,2,'Тень от ёлки 4 м, тень от Деда Мороза ростом 1,8 м — 1,2 м. Найди высоту ёлки.',['5 м','6 м','8 м'],1,'Треугольники подобны: 1,8 / 1,2 = h / 4.','ren'],
  [3,3,'Сторона ромба равна 13 см, а одна из диагоналей — 10 см. Найди площадь ромба.',['60 см²','120 см²','130 см²'],1,'Диагонали ромба перпендикулярны и делятся пополам. Найди половину второй диагонали по теореме Пифагора.','ren'],
  [4,1,'Арифметическая прогрессия: a₁ = 5, d = 3. Найди a₇.',['21','23','26'],1,'aₙ = a₁ + (n − 1)d.','ren'],
  [4,2,'Прогрессия: a₁ = 2, d = 2. Найди сумму первых 5 членов.',['25','30','40'],1,'Sₙ = (2a₁ + (n − 1)d) · n / 2.','ren'],
  [4,3,'Найди наименьшее значение функции y = x² − 6x + 7.',['−2','2','7'],0,'Выдели полный квадрат: y = (x − 3)² − 2. Какое наименьшее значение может принять квадрат?','ren'],
  [5,1,'Найди среднее арифметическое чисел 4, 6, 8, 10.',['6','7','8'],1,'Сложи числа и раздели на их количество.','yuki'],
  [5,2,'Гипотенуза прямоугольного треугольника равна 20, а синус одного из острых углов равен 0,6. Найди периметр треугольника.',['44','48','52'],1,'Сначала найди катет как 20 · 0,6. Затем найди второй катет по теореме Пифагора и сложи все стороны.','yuki']
].map(([node,layer,question,answers,correct,hint,character]) => ({node,layer,question,answers,correct,hint,character}));

const tuningTasks = [
  [0,'Периметр прямоугольника равен 34 см, а площадь — 60 см². Найди меньшую сторону.',['5 см','6 см','10 см'],0,'Сумма двух соседних сторон равна 17. Если одна сторона x, другая 17 − x. Составь уравнение x(17 − x) = 60.','aya'],
  [0,'Найди значение выражения (√75 − √12)².',['9','27','63'],1,'Представь √75 как 5√3, а √12 как 2√3. Затем возведи разность в квадрат.','aya'],
  [1,'На вклад 10 000 ₽ ежегодно начисляют 10% от текущей суммы. Сколько будет на вкладе через два года?',['12 000 ₽','12 100 ₽','12 200 ₽'],1,'После первого года умножь сумму на 1,1. Во втором году проценты начисляют на новую сумму.','mika'],
  [1,'Цену товара сначала снизили на 20%, затем ещё на 15%. После обеих скидок он стоит 1360 ₽. Сколько стоил товар изначально?',['1700 ₽','1900 ₽','2000 ₽'],2,'После двух скидок осталось 0,8 · 0,85 исходной цены. Раздели 1360 на это произведение.','mika'],
  [2,'Бросают два обычных игральных кубика. Какова вероятность, что сумма выпавших чисел равна 8?',['5/36','1/6','1/8'],0,'Всего 36 равновозможных пар. Подсчитай пары (2, 6), (3, 5) и остальные с суммой 8.','mika'],
  [2,'В коробке 4 белых и 6 чёрных шаров. Два шара достают без возвращения. Какова вероятность, что хотя бы один будет белым?',['2/5','2/3','3/5'],1,'Найди вероятность двух чёрных шаров: 6/10 · 5/9. Вычти её из 1.','mika'],
  [3,'Радиус окружности равен 5 см. Расстояние от центра до хорды равно 3 см. Найди длину хорды.',['4 см','8 см','10 см'],1,'Перпендикуляр из центра делит хорду пополам. Используй теорему Пифагора с гипотенузой 5 и катетом 3.','ren'],
  [3,'Основания равнобедренной трапеции равны 8 см и 18 см, боковая сторона — 13 см. Найди площадь трапеции.',['130 см²','156 см²','169 см²'],1,'Полуразность оснований равна 5. Найди высоту по теореме Пифагора, затем используй формулу площади трапеции.','ren'],
  [4,'В арифметической прогрессии a₃ = 11 и a₈ = 31. Найди сумму первых 10 членов.',['190','210','230'],1,'Найди разность d = (31 − 11) / 5, затем a₁ и a₁₀. Сумма равна 10(a₁ + a₁₀) / 2.','ren'],
  [4,'Графики y = x² − 3x + 2 и y = x + 2 пересекаются в двух точках. Найди сумму их абсцисс.',['2','4','6'],1,'Приравняй правые части. Получится x² − 4x = 0. Найди оба корня и сложи их.','ren'],
  [5,'Катеты прямоугольного треугольника равны 6 см и 8 см. Найди радиус вписанной окружности.',['2 см','3 см','4 см'],0,'Гипотенуза равна 10. Радиус вписанной окружности прямоугольного треугольника равен (a + b − c) / 2.','yuki'],
  [5,'Длина окружности равна 12π см. Найди длину меньшей дуги, соответствующей центральному углу 120°.',['2π см','4π см','6π см'],1,'Угол 120° составляет треть полного угла 360°. Возьми такую же долю длины окружности.','yuki']
].map(([node,question,answers,correct,hint,character])=>({node,question,answers,correct,hint,character}));

const app = document.getElementById('app');
const fresh = () => ({current:0, melted:[0,0,0,0,0,0], installed:[false,false,false,false,false,false], errors:0, collisions:0, attempts:0, lastRideCollisions:0, tuned:0});
let state = fresh(), screen = 'start', feedback = null, hintOpen = false, wrong = -1;
let ride = null, frame = 0, svgId = 0, motionOff = false;
try {
  const saved = JSON.parse(localStorage.getItem('snowGarageV1'));
  if (saved && Array.isArray(saved.melted) && saved.melted.length === 6 && Array.isArray(saved.installed) && saved.installed.length === 6 &&
      saved.melted.every((v,i)=>Number.isInteger(v)&&v>=0&&v<=nodes[i].layers) &&
      saved.installed.every((v,i)=>typeof v==='boolean'&&(!v||saved.melted[i]===nodes[i].layers)) &&
      Number.isInteger(saved.current) && saved.current>=0 && saved.current<6 &&
      Number.isInteger(saved.errors) && saved.errors>=0 && Number.isInteger(saved.collisions) && saved.collisions>=0) {
    state = saved;
    // Keep progress saved by earlier versions of the game.
    state.attempts = Number.isInteger(saved.attempts) && saved.attempts>=0 ? saved.attempts : (saved.collisions>0 ? 1 : 0);
    state.lastRideCollisions = Number.isInteger(saved.lastRideCollisions) && saved.lastRideCollisions>=0 ? saved.lastRideCollisions : saved.collisions;
    state.tuned = Number.isInteger(saved.tuned) && saved.tuned>=0 && saved.tuned<=tuningTasks.length ? saved.tuned : 0;
  }
} catch (_) {}
function save(){try{localStorage.setItem('snowGarageV1',JSON.stringify(state));}catch(_){}}
const totalMelted = () => state.melted.reduce((a,b)=>a+b,0);
const totalInstalled = () => state.installed.filter(Boolean).length;
const pad = n => String(n).padStart(2,'0');
const arrow = '<b aria-hidden="true">→</b>';
const art = [
  '<g transform="translate(80 48)"><circle r="33" fill="#26354e" stroke="#718aa8" stroke-width="9"/><circle r="24" fill="#283c59" stroke="#c1d9e8" stroke-width="3"/><g stroke="#9cbfd1" stroke-width="4"><path d="M0 0L0-22M0 0L21-7M0 0L13 18M0 0L-13 18M0 0L-21-7"/></g><circle r="8" fill="#a2c6db" stroke="#364d6c" stroke-width="3"/></g>',
  '<g transform="rotate(-12 80 48)"><path d="M36 34L75 24L111 29L125 43L118 65L74 72L37 60Z" fill="#4a7191" stroke="#182d48" stroke-width="3"/><path d="M75 26L110 31L121 43L114 61L77 67L68 49Z" fill="#a6eafa" stroke="#c8f7ff" stroke-width="3"/><path d="M81 33L109 36L116 45L108 54L81 59Z" fill="#e1fbff"/><path d="M40 38L65 32M39 45L65 39M38 52L63 47" stroke="#84a6bd" stroke-width="3"/></g>',
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M29 40L55 36L71 53L91 53L108 35L133 38" stroke="#172a45" stroke-width="12"/><path d="M29 40L55 36L71 53L91 53L108 35L133 38" stroke="#a3bfd1" stroke-width="6"/><path d="M27 40L45 37M116 36L134 39" stroke="#578ca7" stroke-width="10"/><path d="M57 35L49 22L37 19M106 34L113 20L124 18" stroke="#8ba9bf" stroke-width="3"/></g><g fill="#4f7194" stroke="#b1dce9" stroke-width="2"><ellipse cx="34" cy="18" rx="10" ry="5"/><ellipse cx="128" cy="17" rx="10" ry="5"/></g><path d="M76 53v25h13V53" fill="#607b99" stroke="#b1c8dc" stroke-width="2"/>',
  '<g fill="none" stroke-linejoin="round"><path d="M26 34L56 68L109 67L133 28L69 36L56 68M26 34L69 36L109 67" stroke="#17283e" stroke-width="12"/><path d="M26 34L56 68L109 67L133 28L69 36L56 68M26 34L69 36L109 67" stroke="#91b7ce" stroke-width="6"/><path d="M29 34L69 36L129 29" stroke="#72d8e6" stroke-width="2"/></g>',
  '<g stroke="#263b54" stroke-width="3"><path d="M42 35L67 22L104 29L116 52L104 75L55 75L35 56Z" fill="#718aa4"/><path d="M48 32L67 22L104 29L109 40L48 44Z" fill="#b0c9d8"/><circle cx="75" cy="56" r="20" fill="#9ab3c7"/><circle cx="75" cy="56" r="12" fill="#46617c"/><path d="M50 46L107 41M48 51L108 47" fill="none"/><path d="M67 56h16" stroke="#8ce5f4"/></g>',
  '<g stroke="#24364e" stroke-width="3"><path d="M25 29Q39 23 58 31L104 35L116 43L100 49L52 43L29 37Z" fill="#576582"/><path d="M27 28Q40 25 58 32L103 36" stroke="#a8bdd1" fill="none"/><path d="M40 59L108 63L128 72L114 79L40 72L29 65Z" fill="#92afc4"/><path d="M41 63L108 68L118 73L45 69Z" fill="#536e88"/><path d="M29 61l-3 7 11 4 5-11Z" fill="#c1d6e2"/></g>'
];
function nodeArt(i, icy=true){
  const id = 'ice'+(++svgId);
  return '<svg viewBox="0 0 160 96" aria-hidden="true"><defs><linearGradient id="'+id+'" x2=".8" y2="1"><stop stop-color="#bff6ff" stop-opacity=".48"/><stop offset=".5" stop-color="#60c5f0" stop-opacity=".13"/><stop offset="1" stop-color="#8ae5ff" stop-opacity=".38"/></linearGradient></defs>'+art[i]+
    (icy ? '<g stroke="#a8eaff" stroke-width="1.2" stroke-linejoin="round"><path d="M17 37L38 19L65 13L96 19L128 15L144 40L138 67L113 83L84 89L52 82L24 72Z" fill="url(#'+id+')"/><path d="M17 37L39 42L38 19M39 42L24 72L52 82M128 15L119 35L144 40M138 67L117 63L113 83M65 13L72 25L96 19M84 89L91 75L113 83" fill="none" opacity=".8"/><path d="M24 32L38 19L59 15L41 26Z M119 35L128 15L140 33Z" fill="#ccf6ff" opacity=".55" stroke="none"/><path d="M31 52L35 44L43 47M122 44L126 53L121 60" fill="none"/></g>' : '')+'</svg>';
}
function snow(){
  return '<div class="snowfall" aria-hidden="true">'+Array.from({length:28},(_,i)=>'<span style="left:'+((i*37+7)%100)+'%;font-size:'+(i%3+8)+'px;animation-duration:'+(5+i%6)+'s;animation-delay:-'+(i*1.7%9)+'s">'+(i%4===0?'❄':'•')+'</span>').join('')+'</div>';
}
function card(i, interactive=false){
  const n=nodes[i], done=state.installed[i], active=interactive&&state.current===i;
  const tag=interactive?'button':'div';
  return '<'+tag+' class="node-card '+(done?'done ':'')+(active?'active':'')+'" '+(interactive?'data-node="'+i+'" '+(done?'disabled':''):'')+'>'+
    '<div class="node-art">'+nodeArt(i,!done)+'</div><div class="node-meta"><span>Узел '+pad(i+1)+'</span><span>'+(done?'✓':'❄')+'</span></div>'+
    '<h3>'+n.name+'</h3><div class="count">'+(done?'Установлен':interactive?state.melted[i]+' / '+n.layers+' слоёв':n.layers+' слоя')+'</div></'+tag+'>';
}
function stat(label,value,max){
  return '<div class="stat"><strong>'+label+': '+value+' из '+max+'</strong><div class="meter"><i style="width:'+(value/max*100)+'%"></i></div></div>';
}
function speaker(id,line){
  const c=characters[id];
  return '<div class="speaker"><img class="portrait" src="'+c.portrait+'" alt="Портрет: '+c.name+'"><div><strong>'+c.name+'</strong><small>'+c.role+'</small><p class="speech">'+line+'</p></div></div>';
}
function startScreen(){
  const resume=totalMelted()>0;
  app.innerHTML='<section class="hero"><div class="hero-scene"></div><div class="hero-shade"></div><img class="hero-bike" src="images/bike.svg" alt="Неоновый мотоцикл в зимнем гараже">'+
    '<button class="hero-quick-start" data-action="start" aria-label="Начать или продолжить игру"></button>'+snow()+
    '<div class="holiday-garland" aria-hidden="true"></div><img class="hanging-ornaments" src="images/ornaments.svg" alt="" aria-hidden="true">'+
    '<img class="festive-tree" src="images/festive-tree.svg" alt="" aria-hidden="true">'+
    '<div class="hero-copy"><div class="eyebrow">Новогоднее приключение</div><h1>Мотогараж:<span>Снежный дрифт</span></h1>'+
    '<p>Ледяной дух заморозил детали мотоцикла. Решай задачи, растапливай лёд и собирай мотоцикл вместе с командой!</p>'+
    '<button class="primary" data-action="start">'+(totalInstalled()===6?(state.tuned<tuningTasks.length?'К настройке':'К поездке'):resume?'Продолжить сборку':'Начать сборку')+arrow+'</button></div><div class="scene-label">✦ &nbsp; ГАРАЖ «СНЕЖНЫЕ ЗВЁЗДЫ»</div></section>'+
    '<section><div class="section-head"><div><h2>Детали мотоцикла</h2><p>6 узлов · 15 ледяных слоёв · 12 задач настройки</p></div><span class="pill">'+(totalInstalled()===6?'✓ &nbsp; Мотоцикл собран':resume?'❄ &nbsp; Сборка продолжается':'❄ &nbsp; Все детали заморожены')+'</span></div>'+
    '<div class="node-grid">'+nodes.map((_,i)=>card(i)).join('')+'</div></section>'+
    '<div class="story-strip"><img src="images/spirit.svg" alt="Ледяной дух"><div><strong>Ледяной дух</strong><p>«Я заморозил ваши детали! Сумеете растопить весь лёд?»</p></div></div>';
}

const regions = [
  'circle(12% at 19% 72%)',
  'polygon(64% 38%,71% 38%,72% 48%,65% 48%)',
  'polygon(53% 24%,64% 24%,66% 40%,57% 43%)',
  'polygon(25% 44%,61% 40%,57% 68%,34% 72%)',
  'polygon(37% 50%,56% 49%,56% 75%,37% 76%)',
  'polygon(11% 37%,37% 40%,39% 53%,34% 83%,20% 82%,20% 69%,11% 58%)'
];
function stage(){
  const overlays=state.installed.map((yes,i)=>yes?'<img src="images/bike.svg" alt="" class="bike-overlay" style="clip-path:'+regions[i]+'">':'').join('');
  const markers=nodes.map((n,i)=>'<span class="slot-marker '+(state.installed[i]?'installed ':'')+(state.current===i?'selected':'')+'" style="left:'+n.slot[0]+'%;top:'+n.slot[1]+'%">'+(state.installed[i]?'✓':i+1)+'</span>').join('');
  return '<div class="workshop-stage"><span class="stage-tag">✧ &nbsp; СХЕМА МОТОЦИКЛА</span><div class="bike-wrap"><img class="bike frozen" src="images/bike.svg" alt="Схема мотоцикла с шестью узлами">'+overlays+markers+'</div><span class="stage-note">Вид сбоку</span></div>';
}
function assembly(){
  if(totalInstalled()===6){transition();return;}
  const i=state.current, n=nodes[i], melted=state.melted[i], ready=melted===n.layers;
  const task=tasks.find(t=>t.node===i&&t.layer===melted+1);
  const speakerId=ready?'yuki':task.character;
  const line=ready?'Весь лёд растаял. Можно устанавливать деталь!':
    ({aya:'Разберёмся с уравнениями вместе.',ren:'Посмотрим на задачу внимательно.',mika:'Считаем вместе!',yuki:'Я слежу за ледяными слоями.'})[speakerId];
  app.innerHTML='<div class="screen-top"><div><div class="eyebrow">Мастерская</div><h1 class="screen-title">Сборка мотоцикла</h1></div>'+
    '<div class="progress-pair">'+stat('Узлы',totalInstalled(),6)+stat('Слои льда',totalMelted(),15)+'</div></div>'+
    '<div class="assembly-layout"><section class="panel workshop">'+stage()+'<div class="slot-grid">'+nodes.map((_,j)=>card(j,true)).join('')+'</div></section>'+
    '<section class="panel task">'+speaker(speakerId,line)+
    (ready?'<div class="melt-box" id="melt"><div class="node-art">'+nodeArt(i,false)+'</div></div><div class="eyebrow">Деталь свободна</div><h2>'+n.name+'</h2><button class="primary" data-action="install">Установить '+arrow+'</button>':
      '<div class="eyebrow">Задание '+pad(tasks.indexOf(task)+1)+' · Слой '+(melted+1)+' из '+n.layers+(melted+1===n.layers?' · Уровень ОГЭ':'')+'</div><h2>'+task.question+'</h2>'+
      '<div class="answers">'+task.answers.map((a,j)=>'<button class="answer '+(wrong===j?'wrong':'')+'" data-answer="'+j+'"><span>'+['А','Б','В'][j]+'</span>'+a+'</button>').join('')+'</div>'+
      '<div class="task-actions"><button class="secondary" data-action="hint">✧ &nbsp; Подсказка</button></div>'+
      (hintOpen?'<div class="feedback" role="status">'+task.hint+'</div>':''))+
    '<div class="feedback '+(feedback&&feedback.bad?'bad':'')+'" role="status" aria-live="polite">'+(feedback?feedback.text:'')+'</div></section></div>';
}
function meltEffect(){
  const box=document.getElementById('melt')||app.querySelector('.workshop-stage');
  if(!box)return;
  box.insertAdjacentHTML('beforeend','<svg class="cracks" viewBox="0 0 300 150" preserveAspectRatio="none"><g fill="none" stroke="#dcfbff" stroke-width="2"><path d="M150 75l-24-20-4-22-23-20M126 55l-31 6-24-13M150 75l27-19 18-31 29-8M177 56l29 8 26-9M150 75l-12 30-28 25M150 75l23 25 37 15"/></g></svg><i class="steam" style="left:36%"></i><i class="steam" style="left:55%;animation-delay:.1s"></i><i class="steam" style="left:67%;animation-delay:.2s"></i>');
}
function clearTask(){feedback=null;hintOpen=false;wrong=-1;}
function selectNode(i){
  if(state.installed[i])return;
  state.current=i;clearTask();save();assembly();
}
function answer(j){
  const i=state.current, t=tasks.find(v=>v.node===i&&v.layer===state.melted[i]+1);
  if(!t||state.installed[i])return;
  if(j!==t.correct){
    state.errors++;wrong=j;hintOpen=true;
    feedback={bad:true,text:characters[t.character].name+': Попробуй ещё раз. '+t.hint};
    save();assembly();
    const b=app.querySelector('[data-answer="'+j+'"]');if(b)b.focus();
    return;
  }
  state.melted[i]++;wrong=-1;hintOpen=false;
  feedback={bad:false,text:characters[t.character].name+': '+(t.character==='mika'?'Мяу, верно!':'Верно!')+' Один слой льда растаял.'};
  save();assembly();
  if(state.melted[i]<nodes[i].layers){
    const taskPanel=app.querySelector('.task');
    const fx=document.createElement('div');fx.className='answer-flash';fx.textContent='❄  Слой растаял';
    taskPanel.prepend(fx);setTimeout(()=>fx.remove(),850);
  }
  meltEffect();
}
function install(){
  const i=state.current;
  if(state.melted[i]!==nodes[i].layers||state.installed[i])return;
  state.installed[i]=true;
  const next=state.installed.findIndex(v=>!v);
  if(next>=0)state.current=next;
  clearTask();feedback={text:'Узел «'+nodes[i].name+'» установлен!'};
  save();assembly();
  const stageEl=app.querySelector('.workshop-stage');
  if(stageEl)stageEl.classList.add('clicked-in');
}
function transition(celebrate=false){
  if(state.tuned<tuningTasks.length){
    screen='tuning-intro';
    app.innerHTML='<section class="celebration success-view">'+snow()+'<div class="eyebrow">Сборка завершена</div><h1 class="screen-title">Мотоцикл собран!</h1>'+
      '<img src="images/bike.svg" alt="Собранный мотоцикл"><p>Перед поездкой настрой шесть узлов. Впереди 12 задач повышенной сложности.</p>'+
      '<button class="primary" data-action="tune-start">'+(state.tuned?'Продолжить настройку':'Начать настройку')+' '+arrow+'</button></section>';
    return;
  }
  screen='transition';
  app.innerHTML='<section class="celebration success-view">'+snow()+'<div class="eyebrow">Настройка завершена</div><h1 class="screen-title">Мотоцикл собран!</h1>'+
    '<div class="tune-finale '+(celebrate?'celebrate-power':'')+'"><img src="images/bike.svg" alt="Собранный мотоцикл">'+powerSparks()+'</div><p>Все узлы настроены. Осталось доехать до дома с подарками.</p>'+
    '<button class="primary" data-action="ride">Поехали! '+arrow+'</button></section>';
}
function powerSparks(count=12){
  return '<div class="power-sparks" aria-hidden="true">'+Array.from({length:count},(_,i)=>
    '<i style="--angle:'+i*360/count+'deg;--delay:'+(i%3)*35+'ms"></i>').join('')+'</div>';
}
function nodeCharge(i){
  return tuningTasks.slice(0,state.tuned).filter(t=>t.node===i).length;
}
function tuningWorkshop(active){
  const charge=nodeCharge(active);
  return '<section class="panel workshop tuning-workshop">'+
    '<div class="tune-core" id="tune-core" style="--charge:'+(charge*50)+'%">'+
      '<div class="tune-orbit" aria-hidden="true"></div><div class="tune-core-art">'+nodeArt(active,false)+'</div>'+powerSparks()+
    '</div><div class="tune-caption"><div class="eyebrow">Узел '+pad(active+1)+'</div><h2>'+nodes[active].name+'</h2>'+
    '<p class="subtle">Каждый верный ответ добавляет 50% заряда.</p></div>'+
    '<div class="tune-grid">'+nodes.map((n,i)=>{
      const count=nodeCharge(i);
      return '<div class="tune-tile '+(i===active?'current ':'')+(count===2?'powered':'')+'" data-tune-node="'+i+'">'+
        '<div class="tune-tile-art">'+nodeArt(i,false)+'</div><strong>'+n.name+'</strong>'+
        '<div class="charge-bars" aria-label="Заряд '+count+' из 2"><i class="'+(count>0?'lit':'')+'"></i><i class="'+(count>1?'lit':'')+'"></i></div>'+
        '<small>'+(count===2?'Настроен':count*50+'%')+'</small>'+powerSparks(8)+'</div>';
    }).join('')+'</div></section>';
}
function tuningScreen(){
  if(state.tuned>=tuningTasks.length){clearTask();transition();return;}
  screen='tuning';
  const task=tuningTasks[state.tuned];
  app.innerHTML='<div class="screen-top"><div><div class="eyebrow">Перед поездкой</div><h1 class="screen-title">Настройка мотоцикла</h1></div>'+
    '<div class="progress-pair">'+stat('Настройка',state.tuned,tuningTasks.length)+'</div></div>'+
    '<div class="assembly-layout">'+tuningWorkshop(task.node)+
    '<section class="panel task">'+speaker(task.character,'Проверим расчёты перед выездом.')+
    '<div class="eyebrow">Уровень ОГЭ · '+pad(state.tuned+1)+' из '+tuningTasks.length+'</div><h2>'+task.question+'</h2>'+
    '<div class="answers">'+task.answers.map((a,j)=>'<button class="answer '+(wrong===j?'wrong':'')+'" data-tune-answer="'+j+'"><span>'+['А','Б','В'][j]+'</span>'+a+'</button>').join('')+'</div>'+
    '<div class="task-actions"><button class="secondary" data-action="tune-hint">✧ &nbsp; Подсказка</button></div>'+
    (hintOpen?'<div class="feedback" role="status">'+task.hint+'</div>':'')+
    '<div class="feedback '+(feedback&&feedback.bad?'bad':'')+'" role="status" aria-live="polite">'+(feedback?feedback.text:'')+'</div></section></div>';
}
function tuneAnswer(j){
  if(screen!=='tuning')return;
  const task=tuningTasks[state.tuned];if(!task)return;
  if(j!==task.correct){
    state.errors++;wrong=j;hintOpen=true;
    feedback={bad:true,text:characters[task.character].name+': Попробуй ещё раз.'};
    save();tuningScreen();return;
  }
  state.tuned++;save();clearTask();
  feedback={text:'Верно! Настройка продвигается.'};
  if(state.tuned===tuningTasks.length){clearTask();transition(true);return;}
  tuningScreen();
  const tile=app.querySelector('[data-tune-node="'+task.node+'"]');
  if(tile)tile.classList.add('tune-pulse');
  if(tuningTasks[state.tuned].node===task.node){
    const core=app.querySelector('#tune-core');
    if(core)core.classList.add('tune-pulse');
  }
}

const obstacleNames={drift:'сугроб',gift:'подарок',ice:'ледяная глыба',snowman:'снеговик',flake:'снежинка'};
function rideScreen(){
  screen='ride';cancelAnimationFrame(frame);
  state.attempts++;save();
  const types=['drift','gift','flake','ice','snowman','drift','flake','gift','ice'];
  const lanes=[0,-1,1,0,-1,1,0,1,-1];
  ride={distance:0,length:3100,speed:130,slow:0,lane:0,lanePosition:0,hit:0,message:0,last:0,
    obstacles:types.map((type,i)=>({type,lane:lanes[i],x:620+i*290,passed:false}))};
  app.innerHTML='<div class="screen-top"><div><div class="eyebrow">Ночная поездка</div><h2 class="screen-title">Дорога к подаркам</h2></div></div>'+
    '<div class="ride-frame runner-frame"><canvas id="runner-canvas" width="1000" height="500" aria-label="Заснеженная улица с тремя полосами"></canvas>'+
    '<div class="ride-hud"><span class="pill" id="ride-progress">До финиша · 100%</span><span class="pill" id="ride-hits">Столкновения: 0</span></div>'+
    '<div class="ride-message" hidden></div></div>'+
    '<div class="ride-controls"><button class="secondary" data-control="left">← Влево</button><button class="secondary" data-control="right">Вправо →</button></div>'+
    '<p class="ride-help" id="lane-status" aria-live="polite">Полоса 2 из 3</p>'+
    '<p class="ride-help">← / A — влево · → / D — вправо. На телефоне проведи пальцем по трассе или нажми кнопки.</p>';
  frame=requestAnimationFrame(tick);
}
function moveLane(direction){
  if(!ride||screen!=='ride')return;
  const lane=Math.max(-1,Math.min(1,ride.lane+direction));
  if(lane===ride.lane)return;
  ride.lane=lane;
  app.querySelector('#lane-status').textContent='Полоса '+(lane+2)+' из 3';
}
function tick(now){
  if(screen!=='ride'||!ride)return;
  const r=ride, dt=r.last?Math.max(0,Math.min((now-r.last)/1000,.05)):0;r.last=now;
  r.slow=Math.max(0,r.slow-dt);r.message=Math.max(0,r.message-dt);
  r.distance+=r.speed*(r.slow>0?.48:1)*dt;
  r.lanePosition+=(r.lane-r.lanePosition)*Math.min(1,dt*14);
  for(const o of r.obstacles){
    const distance=o.x-r.distance;
    if(!o.passed&&distance<=30&&distance>=-40){
      if(Math.abs(o.lane-r.lanePosition)<.48){
        o.passed=true;r.hit++;state.collisions++;r.slow=.9;r.message=1.4;r.lastType=o.type;save();
      }
    }
    if(distance< -40)o.passed=true;
  }
  RunnerScene.draw(app.querySelector('#runner-canvas'),r,now);
  app.querySelector('#ride-progress').textContent='До финиша · '+Math.max(0,Math.ceil((1-r.distance/r.length)*100))+'%';
  app.querySelector('#ride-hits').textContent='Столкновения: '+r.hit;
  const msg=app.querySelector('.ride-message');msg.hidden=r.message<=0;
  if(r.message>0)msg.textContent='Осторожно, '+obstacleNames[r.lastType]+'!';
  if(r.distance>=r.length||r.hit>=3){finish();return;}
  frame=requestAnimationFrame(tick);
}
function finish(){
  cancelAnimationFrame(frame);screen='finish';state.lastRideCollisions=ride ? ride.hit : 0;ride=null;save();
  app.innerHTML='<section class="celebration finish-view">'+snow()+'<div class="eyebrow">Поездка завершена</div>'+
    '<h1 class="screen-title">Подарки доставлены!</h1><p>С Новым годом!</p>'+
    '<img src="images/home.svg" alt="Заснеженный дом с праздничной ёлкой">'+
    '<div class="final-stats">'+stat('Узлы',6,6)+stat('Слои льда',15,15)+stat('Настройка',state.tuned,tuningTasks.length)+
    '<div class="stat"><strong>Ошибок: '+state.errors+'</strong></div><div class="stat"><strong>Поездок: '+state.attempts+'</strong></div>'+
    '<div class="stat"><strong>Столкновений всего: '+state.collisions+'</strong></div></div>'+
    '<p class="ride-summary">Столкновений в последней поездке: '+state.lastRideCollisions+'. Мотоцикл остаётся собранным.</p>'+
    '<button class="primary" data-action="ride">Повторить поездку '+arrow+'</button>'+
    '<div class="new-game"><button class="secondary" data-action="new-game">Новая сборка</button></div></section>'+
    '<div class="story-strip"><img src="images/spirit.svg" alt="Ледяной дух"><div><strong>Ледяной дух</strong><p>«Вы растопили весь мой лёд. Счастливого пути!»</p></div></div>'+
    '<div class="team-strip">'+['aya','ren','mika','yuki'].map(id=>'<div><img src="'+characters[id].portrait+'" alt=""><span>'+characters[id].name+' 👋</span></div>').join('')+'</div>';
}
app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.node!==undefined){selectNode(Number(b.dataset.node));return;}
  if(b.dataset.answer!==undefined){answer(Number(b.dataset.answer));return;}
  if(b.dataset.tuneAnswer!==undefined){tuneAnswer(Number(b.dataset.tuneAnswer));return;}
  switch(b.dataset.action){
    case 'start':screen='assembly';clearTask();assembly();break;
    case 'hint':hintOpen=!hintOpen;assembly();break;
    case 'install':install();break;
    case 'tune-start':clearTask();tuningScreen();break;
    case 'tune-hint':hintOpen=!hintOpen;tuningScreen();break;
    case 'ride':rideScreen();break;
    case 'new-game':
      if(window.confirm('Начать новую сборку? Узлы и вся статистика будут сброшены.')){
        state=fresh();save();screen='start';clearTask();startScreen();
      }
      break;
  }
  if(b.dataset.control==='left')moveLane(-1);
  if(b.dataset.control==='right')moveLane(1);
});
let swipeStart=null;
app.addEventListener('pointerdown',e=>{
  if(screen==='ride'&&e.target.id==='runner-canvas'){
    swipeStart={x:e.clientX,id:e.pointerId};
    e.target.setPointerCapture?.(e.pointerId);
  }
});
window.addEventListener('pointerup',e=>{
  if(swipeStart&&e.pointerId===swipeStart.id){
    const dx=e.clientX-swipeStart.x;
    if(Math.abs(dx)>25)moveLane(dx<0?-1:1);
    swipeStart=null;
  }
});
window.addEventListener('pointercancel',()=>{swipeStart=null;});
window.addEventListener('keydown',e=>{
  if(screen!=='ride')return;
  const k=e.key.toLowerCase();
  const left=k==='arrowleft'||k==='a'||e.code==='KeyA';
  const right=k==='arrowright'||k==='d'||e.code==='KeyD';
  if(left||right){
    e.preventDefault();if(!e.repeat)moveLane(left?-1:1);
  }
});
window.addEventListener('blur',()=>{swipeStart=null;});
document.getElementById('motion').addEventListener('click',()=>{
  motionOff=!motionOff;document.body.classList.toggle('motion-off',motionOff);
  document.getElementById('motion').setAttribute('aria-pressed',String(motionOff));
});
startScreen();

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
  [0,3,'Система: x + y = 10, x − y = 4. Найди x.',['3','6','7'],2,'Сложи оба уравнения.','aya'],
  [1,1,'Товар стоил 800 ₽, подешевел на 15%. Какая новая цена?',['680 ₽','700 ₽','720 ₽'],0,'15% от 800 — это сколько? Вычти из 800.','mika'],
  [1,2,'Число увеличили на 20%, получилось 96. Какое число было?',['76','80','86'],1,'96 — это 120% от исходного.','mika'],
  [2,1,'В мешке 20 подарков: 8 с конфетами, 7 с игрушками, 5 с книгами. Какова вероятность вытащить подарок с игрушкой?',['0,35','0,4','7'],0,'Вероятность = подходящие / все.','mika'],
  [2,2,'Бросают игральный кубик. Какова вероятность, что выпадет чётное число?',['0,3','0,5','0,6'],1,'Чётных чисел на кубике — три из шести.','mika'],
  [3,1,'Катеты прямоугольного треугольника равны 6 и 8. Найди гипотенузу.',['10','12','14'],0,'Теорема Пифагора: a² + b² = c².','ren'],
  [3,2,'Тень от ёлки 4 м, тень от Деда Мороза ростом 1,8 м — 1,2 м. Найди высоту ёлки.',['5 м','6 м','8 м'],1,'Треугольники подобны: 1,8 / 1,2 = h / 4.','ren'],
  [3,3,'Диагонали ромба 6 см и 8 см. Найди площадь.',['14 см²','24 см²','48 см²'],1,'Площадь ромба = половина произведения диагоналей.','ren'],
  [4,1,'Арифметическая прогрессия: a₁ = 5, d = 3. Найди a₇.',['21','23','26'],1,'aₙ = a₁ + (n − 1)d.','ren'],
  [4,2,'Прогрессия: a₁ = 2, d = 2. Найди сумму первых 5 членов.',['25','30','40'],1,'Sₙ = (2a₁ + (n − 1)d) · n / 2.','ren'],
  [4,3,'Функция y = x² − 4x + 5. Найди y при x = 2.',['1','3','5'],0,'Подставь 2 вместо x и посчитай.','ren'],
  [5,1,'Найди среднее арифметическое чисел 4, 6, 8, 10.',['6','7','8'],1,'Сложи числа и раздели на их количество.','yuki'],
  [5,2,'В прямоугольном треугольнике гипотенуза 10, один катет 6. Найди синус угла, противолежащего этому катету.',['0,6','0,75','0,8'],0,'Синус = противолежащий катет / гипотенуза.','yuki']
].map(([node,layer,question,answers,correct,hint,character]) => ({node,layer,question,answers,correct,hint,character}));

const app = document.getElementById('app');
const fresh = () => ({current:0, melted:[0,0,0,0,0,0], installed:[false,false,false,false,false,false], errors:0, collisions:0, attempts:0, lastRideCollisions:0});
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
  app.innerHTML='<section class="hero"><div class="hero-scene"></div><div class="hero-shade"></div><img class="hero-bike" src="images/bike.svg" alt="Неоновый мотоцикл в зимнем гараже">'+snow()+
    '<div class="holiday-garland" aria-hidden="true"></div><img class="hanging-ornaments" src="images/ornaments.svg" alt="" aria-hidden="true">'+
    '<img class="festive-tree" src="images/festive-tree.svg" alt="" aria-hidden="true">'+
    '<div class="hero-copy"><div class="eyebrow">Новогоднее приключение</div><h1>Мотогараж:<span>Снежный дрифт</span></h1>'+
    '<p>Ледяной дух заморозил детали мотоцикла. Решай задачи, растапливай лёд и собирай мотоцикл вместе с командой!</p>'+
    '<button class="primary" data-action="start">'+(totalInstalled()===6?'К поездке':resume?'Продолжить сборку':'Начать сборку')+arrow+'</button></div><div class="scene-label">✦ &nbsp; ГАРАЖ «СНЕЖНЫЕ ЗВЁЗДЫ»</div></section>'+
    '<section><div class="section-head"><div><h2>Детали мотоцикла</h2><p>6 узлов · 15 ледяных слоёв · математика за 9 класс</p></div><span class="pill">'+(totalInstalled()===6?'✓ &nbsp; Мотоцикл собран':resume?'❄ &nbsp; Сборка продолжается':'❄ &nbsp; Все детали заморожены')+'</span></div>'+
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
      '<div class="eyebrow">Задание '+pad(tasks.indexOf(task)+1)+' · Слой '+(melted+1)+' из '+n.layers+'</div><h2>'+task.question+'</h2>'+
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
function transition(){
  screen='transition';
  app.innerHTML='<section class="celebration success-view">'+snow()+'<div class="eyebrow">Сборка завершена</div><h1 class="screen-title">Мотоцикл собран!</h1>'+
    '<img src="images/bike.svg" alt="Собранный мотоцикл"><p>Осталось доехать до дома с подарками.</p>'+
    '<button class="primary" data-action="ride">Поехали! '+arrow+'</button></section>';
}

const obstaclesArt = {
  drift:'<path d="M3 52Q7 38 20 38Q25 23 41 31Q56 24 65 43Q74 45 77 54Z" fill="#c1d9ee" stroke="#799abb" stroke-width="2"/><path d="M14 44Q27 33 37 37" fill="none" stroke="#eef8ff" stroke-width="3"/>',
  gift:'<path d="M15 24h48v32H15z" fill="#c65b96" stroke="#673b71" stroke-width="2"/><path d="M11 19h56v11H11z" fill="#ee89ba"/><path d="M35 19h9v37h-9z" fill="#ffcc84"/><path d="M39 19Q16 17 23 8Q30 2 39 19Q53 2 58 10Q63 18 39 19" fill="none" stroke="#ffcc84" stroke-width="4"/>',
  ice:'<path d="M7 55L15 26L34 7L61 15L74 43L63 56Z" fill="#73b9de" stroke="#bceeff" stroke-width="2"/><path d="M15 26L36 33L34 7L52 29L61 15M36 33L30 55M52 29L63 56" fill="none" stroke="#c6f4ff" stroke-width="2"/>',
  snowman:'<g stroke="#86a4bd" stroke-width="2"><circle cx="40" cy="42" r="17" fill="#d2e7f5"/><circle cx="40" cy="17" r="11" fill="#e1eff8"/></g><path d="M28 11h24l-4-9H33Z" fill="#544977"/><path d="M29 27h22l-5 5-15-1Z" fill="#e783b4"/><g fill="#36465e"><circle cx="36" cy="15" r="1.7"/><circle cx="44" cy="15" r="1.7"/><circle cx="40" cy="38" r="2"/><circle cx="40" cy="46" r="2"/></g>',
  flake:'<g stroke="#abecff" stroke-width="3" stroke-linecap="round"><path d="M40 3v49M18 15l44 25M18 40l44-25M34 9l6 6 6-6M34 46l6-6 6 6M20 22l8-2-2-8M54 43l-2-8 8-2M20 33l8 2-2 8M54 12l-2 8 8 2"/></g>'
};
const obstacleNames={drift:'сугроб',gift:'подарок',ice:'ледяная глыба',snowman:'снеговик',flake:'снежинка'};
function obstacleSvg(type){return '<svg viewBox="0 0 80 58" aria-hidden="true">'+obstaclesArt[type]+'</svg>';}
function rideScreen(){
  screen='ride';cancelAnimationFrame(frame);
  state.attempts++;save();
  const types=['drift','gift','flake','ice','snowman','drift','flake','gift','ice'];
  ride={distance:0,length:3100,speed:130,slow:0,jump:0,duck:false,hit:0,message:0,last:0,
    obstacles:types.map((type,i)=>({type,x:620+i*290,passed:false,el:null}))};
  app.innerHTML='<div class="screen-top"><div><div class="eyebrow">Ночная поездка</div><h2 class="screen-title">Дорога к подаркам</h2></div></div>'+
    '<div class="ride-frame"><div class="city-track"></div>'+snow()+
    '<div class="ride-hud"><span class="pill" id="ride-progress">До финиша · 100%</span><span class="pill" id="ride-hits">Столкновения: 0</span></div>'+
    '<img class="road-bike" src="images/bike.svg" alt="Мотоцикл"><div class="ride-message" hidden></div></div>'+
    '<div class="ride-controls"><button class="secondary" data-control="jump">↑ Прыжок</button><button class="secondary" data-control="duck">↓ Пригнуться</button></div>'+
    '<p class="ride-help">↑ / W / пробел — прыжок · ↓ / S — пригнуться. Можно удерживать кнопку «Пригнуться».</p>';
  ride.obstacles.forEach(o=>{
    const el=document.createElement('div');el.className='obstacle '+(o.type==='flake'?'airborne':'');
    el.innerHTML=obstacleSvg(o.type);app.querySelector('.ride-frame').append(el);o.el=el;
  });
  frame=requestAnimationFrame(tick);
}
function jump(){if(ride&&screen==='ride'&&ride.jump<=0&&!ride.duck)ride.jump=.85;}
function tick(now){
  if(screen!=='ride'||!ride)return;
  const r=ride, dt=r.last?Math.min((now-r.last)/1000,.05):0;r.last=now;
  r.slow=Math.max(0,r.slow-dt);r.message=Math.max(0,r.message-dt);
  r.distance+=r.speed*(r.slow>0?.48:1)*dt;
  r.jump=Math.max(0,r.jump-dt);
  const height=r.jump>0?Math.sin(Math.PI*(1-r.jump/.85))*105:0;
  const bike=app.querySelector('.road-bike');
  bike.style.transform='translateY(-'+height+'px) scaleY('+(r.duck?.65:1)+')';
  bike.style.transformOrigin='bottom center';
  const track=app.querySelector('.city-track');
  track.style.backgroundPositionX=(-r.distance*1.1)+'px';
  for(const o of r.obstacles){
    const x=o.x-r.distance;
    o.el.style.left=(x/10)+'%';
    o.el.style.visibility=x< -100||x>1050?'hidden':'visible';
    if(!o.passed&&x<300&&x+45>185){
      const safe=o.type==='flake'?(r.duck&&height<12):height>38;
      if(!safe){
        o.passed=true;r.hit++;state.collisions++;r.slow=.9;r.message=1.4;r.lastType=o.type;save();
      }
    }
    if(x+45<185)o.passed=true;
  }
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
    '<div class="final-stats">'+stat('Узлы',6,6)+stat('Слои льда',15,15)+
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
  switch(b.dataset.action){
    case 'start':screen='assembly';clearTask();assembly();break;
    case 'hint':hintOpen=!hintOpen;assembly();break;
    case 'install':install();break;
    case 'ride':rideScreen();break;
    case 'new-game':
      if(window.confirm('Начать новую сборку? Узлы и вся статистика будут сброшены.')){
        state=fresh();save();screen='start';clearTask();startScreen();
      }
      break;
  }
  if(b.dataset.control==='jump')jump();
});
app.addEventListener('pointerdown',e=>{
  if(e.target.closest('[data-control="duck"]')&&ride){ride.duck=true;e.target.setPointerCapture?.(e.pointerId);}
});
window.addEventListener('pointerup',()=>{if(ride)ride.duck=false;});
window.addEventListener('pointercancel',()=>{if(ride)ride.duck=false;});
window.addEventListener('keydown',e=>{
  if(screen!=='ride')return;
  const k=e.key.toLowerCase();
  if(['arrowup','arrowdown','w','s',' '].includes(k)){
    e.preventDefault();if(!e.repeat&&['arrowup','w',' '].includes(k))jump();
    if(['arrowdown','s'].includes(k))ride.duck=true;
  }
});
window.addEventListener('keyup',e=>{if(ride&&['arrowdown','s'].includes(e.key.toLowerCase()))ride.duck=false;});
window.addEventListener('blur',()=>{if(ride)ride.duck=false;});
document.getElementById('motion').addEventListener('click',()=>{
  motionOff=!motionOff;document.body.classList.toggle('motion-off',motionOff);
  document.getElementById('motion').setAttribute('aria-pressed',String(motionOff));
});
startScreen();

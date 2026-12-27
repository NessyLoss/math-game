const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const elements=new Map(), listeners={};
const canvasContext=new Proxy({},{
  get(target,key){
    if(key==='createLinearGradient'||key==='createRadialGradient')return ()=>({addColorStop(){}});
    return target[key]||(()=>{});
  },
  set(target,key,value){target[key]=value;return true;}
});
function element(){
  return {innerHTML:'',style:{},classList:{add(){},toggle(){}},addEventListener(){},setAttribute(){},
    getContext(){return canvasContext;},querySelector(){return element();},append(){},prepend(){},insertAdjacentHTML(){},focus(){},remove(){}};
}
const document={body:element(),getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);},createElement:element};
const sandbox={document,window:{addEventListener(){}},localStorage:{getItem(){return null;},setItem(){}},
  requestAnimationFrame(){return 1;},cancelAnimationFrame(){},setTimeout(){},console};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('runner.js','utf8'),sandbox);
vm.runInContext(fs.readFileSync('script.js','utf8'),sandbox);
const run=s=>vm.runInContext(s,sandbox);
assert.match(elements.get('app').innerHTML,/Начать сборку/);
assert.match(elements.get('app').innerHTML,/<button class="hero-quick-start" data-action="start" aria-label="[^"]+"><\/button>/);
assert.equal(run('tasks.length'),15);
assert.equal(run('nodes.reduce((s,n)=>s+n.layers,0)'),15);
// Verify the answers to the six final-layer problems independently.
const finalAnswers=['5','1056 ₽','3/28','120 см²','−2','48'];
for(let i=0;i<6;i++){
  const task=run('tasks.find(t=>t.node==='+i+'&&t.layer===nodes['+i+'].layers)');
  assert.equal(task.answers.length,3);
  assert.equal(task.answers[task.correct],finalAnswers[i]);
}
assert.equal(Math.max(2,5),5); // roots of x² − 7x + 10
assert.equal(1200*.8*1.1,1056);
assert.equal(3/8*2/7,3/28);
assert.equal(10*(2*Math.sqrt(13**2-5**2))/2,120);
assert.equal(3**2-6*3+7,-2);
assert.equal(20+20*.6+Math.sqrt(20**2-(20*.6)**2),48);
run("screen='assembly';assembly();answer(0)");
assert.equal(run('state.errors'),1);
assert.equal(run('totalMelted()'),0);
assert.equal(run('hintOpen'),true);
for(let i=0;i<6;i++){
  while(run('state.melted[state.current]<nodes[state.current].layers')){
    run('answer(tasks.find(t=>t.node===state.current&&t.layer===state.melted[state.current]+1).correct)');
  }
  assert.equal(run('state.installed[state.current]'),false);
  assert.match(elements.get('app').innerHTML,/Установить/);
  run('install()');
}
assert.equal(run('totalMelted()'),15);
assert.equal(run('totalInstalled()'),6);
assert.equal(run('screen'),'ride');
assert.equal(run('state.attempts'),1);
run('moveLane(-1);moveLane(-1)');
assert.equal(run('ride.lane'),-1);
run('moveLane(1);ride.last=1000;ride.obstacles[0].x=20;tick(1050)');
assert.equal(run('state.collisions'),1);
run('ride.obstacles[1].x=ride.distance+20;ride.obstacles[1].lane=0;tick(1100);ride.obstacles[2].x=ride.distance+20;ride.obstacles[2].lane=0;tick(1150)');
assert.equal(run('screen'),'finish');
assert.equal(run('state.collisions'),3);
assert.match(elements.get('app').innerHTML,/Подарки доставлены/);
assert.match(elements.get('app').innerHTML,/Повторить поездку/);
assert.equal(run('state.attempts'),1);
run('rideScreen();ride.last=2000;ride.obstacles[0].x=20;tick(2050)');
assert.equal(run('state.attempts'),2);
assert.equal(run('state.collisions'),4);
assert.equal(run('ride.hit'),1);
run('ride.distance=ride.length;tick(2100)');
assert.equal(run('screen'),'finish');
assert.equal(run('state.lastRideCollisions'),1);
assert.equal(run('totalInstalled()'),6);
assert.equal(run('totalMelted()'),15);
assert.equal(run('state.errors'),1);
run('rideScreen();moveLane(1);ride.lanePosition=1;ride.last=3000;ride.obstacles[0].x=20;tick(3050)');
assert.equal(run('ride.hit'),0);
assert.equal(run('state.collisions'),4);
run('ride.distance=ride.length;tick(3100)');
run('state=fresh();screen="start";startScreen()');
assert.equal(run('totalInstalled()'),0);
console.log('OK: 15 ice tasks, immediate ride after installation and repeated rides');

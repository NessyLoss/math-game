// Perspective street renderer. The game state stays in script.js.
const RunnerScene = (() => {
  const W=1000,H=500, horizon=155;
  let background=null, rider=null;
  function polygon(c,points,fill,stroke){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.stroke();}
  }
  function circle(c,x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function gradient(c,y1,y2,stops){
    const g=c.createLinearGradient(0,y1,0,y2);
    stops.forEach(([p,color])=>g.addColorStop(p,color));return g;
  }
  function noise(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
  function tree(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='#755566';c.fillRect(-3,-14,6,14);
    polygon(c,[[0,-88],[-19,-54],[-11,-57],[-28,-30],[-18,-33],[-36,-9],[0,-3],[36,-9],[18,-33],[28,-30],[11,-57],[19,-54]],'#28655d','#204c52');
    polygon(c,[[0,-88],[-18,-55],[-6,-61],[0,-72],[10,-59],[18,-54]],'#c5dce3');
    polygon(c,[[-12,-53],[-27,-31],[-12,-36],[0,-45],[12,-36],[27,-31],[11,-54]],'#a8c9d6');
    polygon(c,[[-18,-32],[-35,-10],[-18,-15],[0,-24],[17,-16],[35,-10],[18,-32]],'#93b8c5');
    [[-7,-56],[8,-46],[-15,-31],[4,-27],[19,-20],[-21,-15]].forEach(([a,b],i)=>circle(c,a,b,2.4,i%2?'#ff8cb9':'#ffce83'));
    polygon(c,[[0,-98],[3,-91],[10,-90],[5,-85],[6,-78],[0,-82],[-6,-78],[-5,-85],[-10,-90],[-3,-91]],'#ffd895');
    c.restore();
  }
  function makeBackground(){
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
    const c=canvas.getContext?.('2d');if(!c)return null;
    c.fillStyle=gradient(c,0,210,[[0,'#1b2049'],[.56,'#5d477e'],[1,'#c282aa']]);c.fillRect(0,0,W,H);
    circle(c,735,64,28,'#dcd3fa');
    for(let i=0;i<70;i++)circle(c,noise(i+2)*W,noise(i+170)*150,.7+noise(i+35)*1.3,'#e5e3fb');
    for(let i=0;i<34;i++){
      const x=i*31,h=18+noise(i+8)*65;
      c.fillStyle=i%2?'#41406a':'#38395f';c.fillRect(x,horizon-h,29,h);
      for(let j=0;j<4;j++)if(noise(i*9+j)>.35){c.fillStyle=j%2?'#e4a5c9':'#87c9df';c.fillRect(x+5+j%2*12,horizon-h+8+Math.floor(j/2)*13,5,5);}
    }
    c.fillStyle=gradient(c,155,500,[[0,'#a4bdd4'],[1,'#60799b']]);c.fillRect(0,horizon,W,H-horizon);
    polygon(c,[[488,155],[512,155],[970,500],[30,500]],gradient(c,155,500,[[0,'#596184'],[.55,'#343c63'],[1,'#252c4c']]));
    polygon(c,[[487,155],[490,155],[34,500],[17,500]],'#d3e2ec');
    polygon(c,[[510,155],[513,155],[983,500],[966,500]],'#d3e2ec');
    // Buildings follow the street edges towards the vanishing point.
    for(const side of [-1,1]){
      for(const [j,t] of [.08,.17,.29,.45,.65,.89].entries()){
        const x=500+side*(20+465*t),base=155+345*t,w=15+92*t,h=34+155*t;
        const outer=x+side*w,edge=x-side*w*.12;
        polygon(c,[[edge,base],[edge,base-h],[outer,base-h-12*t],[outer,base+8*t]],j%2?'#39486c':'#474971','#242d50');
        polygon(c,[[edge,base-h],[outer,base-h-12*t],[outer+side*7*t,base-h-6*t],[edge+side*3*t,base-h+5*t]],'#bdd2e1');
        const rows=2+Math.floor(t*4);
        for(let row=0;row<rows;row++)for(let col=0;col<3;col++){
          if(noise(j*31+row*5+col+side*10)<.22)continue;
          const wx=edge+side*(w*.14+col*w*.26),wy=base-h+10*t+row*(h-17*t)/rows;
          c.fillStyle=(row+col)%3===0?'#84dce7':'#ffc493';
          c.fillRect(Math.min(wx,wx+side*w*.15),wy,w*.15,Math.max(3,8*t));
        }
        if(t>.4){
          const label=side<0?'ПОДАРКИ':'ЗИМА';
          c.fillStyle=side<0?'#773759':'#28556a';c.fillRect(Math.min(edge,outer),base-h*.29,w,13*t);
          c.fillStyle=side<0?'#ffc0df':'#a4f5ff';c.font='bold '+(7+7*t)+'px sans-serif';c.textAlign='center';
          c.fillText(label,(edge+outer)/2,base-h*.29+11*t,w*.94);
        }
      }
      for(const t of [.28,.5,.75,.98]){
        tree(c,500+side*(18+465*t),155+345*t,.16+.63*t);
      }
    }
    // Garland over the street.
    c.lineWidth=2;c.strokeStyle='#b59577';c.beginPath();c.moveTo(0,16);c.quadraticCurveTo(500,99,1000,16);c.stroke();
    for(let i=0;i<=30;i++){
      const t=i/30,x=t*W,y=16+166*t*(1-t);
      circle(c,x,y+4,3.5,['#ffd58a','#ff93c4','#9cebdd'][i%3]);
    }
    return canvas;
  }
  function half(t){return 12+448*t;}
  function point(lane,t){return [500+lane*half(t)*2/3,horizon+(H-horizon)*t];}
  function streetLights(c,distance){
    for(let d=0;d<900;d+=150){
      const away=d-(distance%150);if(away<0)continue;
      const t=Math.max(.02,(1/(1+away/190)-.16)/.84);
      const y=horizon+(H-horizon)*t;
      for(const side of [-1,1]){
        const x=500+side*half(t)*1.06, h=95*t;
        c.strokeStyle='#7289aa';c.lineWidth=3*t+1;
        c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.lineTo(x-side*18*t,y-h-5*t);c.stroke();
        circle(c,x-side*18*t,y-h-4*t,5*t+1,'#ffdb98');
        if(t>.3){
          const glow=c.createRadialGradient(x-side*18*t,y-h-4*t,0,x-side*18*t,y-h-4*t,15*t);
          glow.addColorStop(0,'#ffe5a877');glow.addColorStop(1,'#ffe5a800');
          circle(c,x-side*18*t,y-h-4*t,15*t,glow);
        }
      }
    }
  }
  function drawObstacle(c,type,x,y,s){
    c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='#171d3880';c.beginPath();c.ellipse(0,0,42,8,0,0,Math.PI*2);c.fill();
    if(type==='drift'){
      c.beginPath();c.moveTo(-44,-1);c.quadraticCurveTo(-40,-20,-22,-22);c.quadraticCurveTo(-8,-43,12,-30);c.quadraticCurveTo(37,-34,45,-1);c.closePath();c.fillStyle='#bfd6e8';c.fill();
      c.strokeStyle='#eef8ff';c.lineWidth=3;c.beginPath();c.moveTo(-27,-19);c.quadraticCurveTo(-10,-35,7,-27);c.stroke();
    }else if(type==='gift'){
      c.fillStyle='#b94785';c.fillRect(-27,-43,54,42);c.fillStyle='#eb80b0';c.fillRect(-31,-49,62,12);
      c.fillStyle='#ffd185';c.fillRect(-5,-49,10,48);
      c.strokeStyle='#ffd185';c.lineWidth=4;c.beginPath();c.ellipse(-10,-54,10,5,.3,0,Math.PI*2);c.ellipse(10,-54,10,5,-.3,0,Math.PI*2);c.stroke();
    }else if(type==='ice'){
      polygon(c,[[-39,0],[-31,-43],[-8,-67],[24,-58],[40,-18],[29,0]],'#68acd1','#c4efff');
      polygon(c,[[-31,-43],[-8,-67],[2,-32],[-15,-13]],'#9bdbef');
      c.strokeStyle='#c2efff';c.beginPath();c.moveTo(2,-32);c.lineTo(24,-58);c.moveTo(2,-32);c.lineTo(29,0);c.stroke();
    }else if(type==='snowman'){
      circle(c,0,-20,22,'#bed5e6');circle(c,0,-48,14,'#e1eff8');
      c.fillStyle='#5e4d82';c.fillRect(-16,-65,32,5);c.fillRect(-10,-77,20,14);
      c.fillStyle='#ed86b4';c.fillRect(-15,-39,30,7);
      [-5,5].forEach(a=>circle(c,a,-50,2,'#303a55'));[-24,-13].forEach(b=>circle(c,0,b,2.5,'#43506a'));
    }else{
      c.translate(0,-38);c.strokeStyle='#a1f2ff';c.lineWidth=4;
      for(let i=0;i<3;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(-24,0);c.lineTo(24,0);c.stroke();}
      circle(c,0,0,5,'#e7ffff');
    }
    c.restore();
  }
  function draw(canvas,r,now){
    if(!canvas?.getContext)return;
    const c=canvas.getContext('2d');if(!c)return;
    if(!background)background=makeBackground();
    if(!rider&&typeof Image!=='undefined'){rider=new Image();rider.src='images/rider.svg';}
    c.clearRect(0,0,W,H);if(background)c.drawImage(background,0,0);
    // Lane markings travel towards the rider.
    for(const edge of [-.5,.5]){
      for(let d=0;d<950;d+=85){
        const dist=d-(r.distance%85);if(dist<0)continue;
        const t=1/(1+dist/190),t2=1/(1+(dist+37)/190);
        const x=500+edge*half(t)*2/3,x2=500+edge*half(t2)*2/3;
        const y=horizon+(H-horizon)*t,y2=horizon+(H-horizon)*t2;
        polygon(c,[[x-3*t,y],[x+3*t,y],[x2+3*t2,y2],[x2-3*t2,y2]],'#c5d7e8');
      }
    }
    streetLights(c,r.distance);
    const visible=r.obstacles.filter(o=>!o.passed&&o.x-r.distance<950&&o.x-r.distance>=-40)
      .sort((a,b)=>b.x-a.x);
    for(const o of visible){
      const dist=Math.max(0,o.x-r.distance),raw=1/(1+dist/190);
      const t=Math.max(.03,(raw-.16)/.84),[x,y]=point(o.lane,t);
      drawObstacle(c,o.type,x,y,Math.max(.06,t*1.35));
    }
    const [bx]=point(r.lanePosition,1);
    c.save();c.translate(bx,490+Math.sin(now/115)*1.5);
    if(r.slow>0)c.rotate(Math.sin(now/60)*.035);
    if(rider?.complete&&rider.naturalWidth)c.drawImage(rider,-65,-151,130,151);
    else {circle(c,0,-75,29,'#57acc8');c.fillStyle='#344c82';c.fillRect(-20,-72,40,52);c.fillStyle='#fc87b0';c.fillRect(-15,-35,30,6);c.fillStyle='#222a44';c.fillRect(-9,-25,18,24);}
    c.restore();
    for(let i=0;i<55;i++){
      const x=(noise(i+800)*W+now*.014*(1+i%3))%W;
      const y=(noise(i+900)*H+now*.018*(1+i%3))%H;
      circle(c,x,y,1+i%3*.55,'#e0f3ffb0');
    }
  }
  return {draw};
})();

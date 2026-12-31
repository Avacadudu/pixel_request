const pitches=[
 'The ferry crew has six pastry boxes and the labels blew off. Can you find the matching pairs before they board?',
 'Our jazz trio needs two coffees before their set. Stop the pour in the green band to get that perfect layer of foam.',
 'A gull knocked my printing blocks over! Rotate the four pieces until the sunset over the lake lines up.'
]
const endings=['June waves from the pier. The last box made the ferry!','The trio kicks off their set. Theo saved you a front-row seat!','Mira stamps the finished print and slips a copy into your bag.']
function talk(i){
 let a=s.stats[i]
 if(a.code)return wallet(i)
 if(a.stage===2)return nextTask(i)
 pop(owners[i]+' at '+shops[i],'<p>'+pitches[i]+'</p><b>'+names[i]+'</b><p>'+ rewards[i]+'</p>'+btn(a.code?'Replay':a.stage?'Resume challenge':'Accept quest','start('+i+')','gold')+(a.code?btn('View reward','wallet('+i+')'):'')+orderButton(i)+btn('Later','closeUI()'),i?'Story quest · Fictional shop':'Story quest · Concept partnership (not affiliated)')
}
function start(i){if(!s.stats[i].stage)s.stats[i].stage=1;update();puzzle(i)}
function puzzle(i){[matchBoxes,pour,postcard,bouquet,flags][i]()}
function matchBoxes(){
 let deck=['🍓','🍯','🍫','🍓','🍯','🍫'],last=null,pairs=0,locked=false
 for(let i=5;i;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 pop(names[0],'<p>Flip two boxes to match their fillings.</p><div id="boxes">'+deck.map((_,i)=>'<button aria-label="Box '+(i+1)+'">?</button>').join('')+'</div><p id="score">0 / 3 pairs</p>','June  /  Pier 6')
 let cards=[...$('boxes').children]
 cards.forEach((card,i)=>card.onclick=()=>{
  if(locked||card.disabled)return
  card.disabled=true;card.textContent=deck[i]
  if(last===null){last=i;return}
  let j=last;last=null
  if(deck[i]===deck[j]){
   cards[j].className=card.className='matched'
   $('score').textContent=++pairs+' / 3 pairs'
   if(pairs===3){locked=true;setTimeout(()=>{if(cards[0].isConnected)secondAct(0)},800)}
  }else{
   locked=true
   setTimeout(()=>{for(let b of [cards[j],card]){b.textContent='?';b.disabled=false}locked=false},650)
  }
 })
}
function pour(){
 pop(names[1],'<p>Tap when the pointer enters the mint band.</p><div id="gauge"><div id="zone"></div><i id="needle"></i></div><p id="cups">Cup 1 of 2</p><button id="brew" class="gold">Stop pour</button>','Theo  /  North Pier')
 let count=0,x=0,start=performance.now(),goal=55
 function move(){x=50-50*Math.cos((performance.now()-start)/475);$('needle').style.left=x+'%';$('zone').style.left=goal+'%'}
 move();timer=setInterval(move,20)
 $('brew').onclick=()=>{
  if(x<goal||x>goal+26){$('cups').textContent='A splash too '+(x<goal?'early':'late')+'! Try again.';return}
  if(++count===2)return secondAct(1)
  goal=18;start=performance.now();move();$('cups').textContent='Perfect! One more cup.'
 }
}
function postcard(){
 pop(names[2],'<p>Tap each tile to turn it. Put the sun above the sail and the water along the bottom.</p><div id="print"></div><p id="aligned"></p>','Mira  /  Lakeside Studio')
 let turns=[1,3,2,1],art=document.createElement('canvas');art.width=art.height=64
 let c=art.getContext('2d')
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 rect(0,0,64,64,'#ff9a76');rect(0,0,64,12,'#b784aa');rect(0,12,64,7,'#e79390')
 for(let j=-8;j<=8;j++){let r=Math.round(Math.sqrt(64-j*j));rect(46-r,18+j,2*r+1,1,'#ffeb94')}
 for(let x=0;x<64;x+=5)rect(x,26+x%9,4,14,'#775677')
 rect(16,6,2,31,iron);rect(13,15,8,4,iron);rect(12,16,10,1,cream)
 rect(0,37,64,28,'#207c96')
 for(let j=0;j<45;j++)rect(j*37%64,38+j*13%25,5,1,j%3?'#55afbb':'#f6bd82')
 for(let j=0;j<17;j++)rect(42-Math.floor(j*.72),28+j,1+Math.floor(j*.72),1,cream)
 rect(43,26,1,21,iron);rect(29,46,26,3,iron);rect(32,49,20,2,wood)
 function status(){let n=turns.filter(v=>!v).length;$('aligned').textContent=n+' / 4 tiles upright';if(n===4)secondAct(2)}
 turns.forEach((_,i)=>{
  let b=document.createElement('button'),tile=document.createElement('canvas');tile.width=tile.height=32
  tile.getContext('2d').drawImage(art,i%2*32,Math.floor(i/2)*32,32,32,0,0,32,32)
  b.append(tile);$('print').append(b);b.setAttribute('aria-label','Rotate tile '+(i+1))
  function show(){tile.style.transform='rotate('+turns[i]*90+'deg)';b.classList.toggle('rightway',!turns[i])}
  b.onclick=()=>{turns[i]=(turns[i]+1)%4;show();status()};show()
 });status()
}

pitches.push('The flower ferry arrives in three minutes. Help me bundle two custom orders, then deliver them to the pier.','The regatta starts soon. Memorize two harbour flag sequences, then take the yacht out for a buoy run.')
endings.push('Asha tucks a daisy into your jacket. The bouquets are on board!','Finn rings the marina bell. Your first solo harbour run is complete.')
function bouquet(){
 let order=0,held=[],flowers=['Rose','Daisy','Tulip','Lavender'],recipes=[[2,1,2,0],[3,1,0,0,2]]
 function show(){
  let wanted=recipes[order]
  pop('Petal parade','<p>Order '+(order+1)+' of 2 · Match the ribbon tag in any order.</p><h3>'+wanted.map(n=>flowers[n]).join(' · ')+'</h3><div id="stems"></div><p id="held"></p><button id="undo">Undo last</button><button id="tie" class="gold">Tie bouquet</button><p id="note"></p>','Quay Flowers')
  function draw(){$('held').textContent='Basket · '+(held.map(n=>flowers[n]).join(', ')||'Empty')}
  flowers.forEach((name,n)=>{
   let b=document.createElement('button');b.textContent=name;b.style.borderBottom='5px solid '+['#b74343','#e2b14d','#dd8354','#8765b5'][n]
   b.onclick=()=>{if(held.length<wanted.length)held.push(n);draw()};$('stems').append(b)
  })
  $('undo').onclick=()=>{held.pop();draw()}
  $('tie').onclick=()=>{
   if([...held].sort().join()!==[...wanted].sort().join()){$('note').textContent='Check the stem counts. You can undo one at a time.';return}
   held=[];if(++order===2)return secondAct(3);show()
  };draw()
 }
 show()
}
function flags(){
 let round=0,pattern=[]
 function play(){
  let progress=0
  if(!pattern.length)pattern=Array.from({length:4+round},()=>Math.floor(Math.random()*4))
  pop('Signal school','<p>Round '+(round+1)+' of 2 · Repeat the pennants from left to right.</p><h3 id="flags"></h3><div id="signals"></div><button id="again">Show again</button>','West Dock Marine')
  const labels=['Red','Gold','Blue','Green']
  $('flags').textContent=pattern.map(n=>labels[n]).join(' → ')
  $('again').onclick=play
  let signalPanel=$('signals')
  setTimeout(()=>{
   if($('signals')!==signalPanel||!$('signals')||$('signals').children.length||!$('flags'))return
   $('flags').textContent='Your turn'
   labels.forEach((v,i)=>{
    let b=document.createElement('button');b.textContent=v;b.style.background=['#bb4639','#9c6c19','#36598c','#247662'][i];b.style.color='white'
    b.onclick=()=>{
     if(i!==pattern[progress]){progress=0;$('flags').textContent='Try that sequence again.';return}
     $('flags').textContent=pattern.slice(0,++progress).map(j=>labels[j]).join(' · ')
     if(progress===pattern.length){pattern=[];if(++round===2)secondAct(4);else play()}
    };$('signals').append(b)
   })
  },2400+round*400)
 }
 play()
}
const tasks=['Meet the deckhand at York Street Slip and load the pastry crates.','Bring the coffees to the park sign and help the trio with soundcheck.','Line up the sunset at the split sphere on the shoreline.','Find the two bouquet recipients at the west pier.','Board the yacht and pass the three gold buoys in order.']
const stops=[[-5.8,5,'Water taxi'],[35,6,'Park concert'],[5,21.5,'Sundial Folly'],[-27,23,'West pier'],[24,36,'Marina']]
function secondAct(i){
 if(s.fast)return finish(i)
 if(s.stats[i].code)return playHandoff(i)
 s.stats[i].stage=2;s.stats[i].buoys=0;update()
 nextTask(i)
}
function nextTask(i){
 pop('One last stop','<p>'+taskText(i)+'</p>'+btn(i===4&&needsChart()?'Plot course':i===4?'Board yacht':'Head outside',i===4?'boardYacht()':s.room<0?'closeUI()':'leave()','gold')+orderButton(i)+btn('View map','atlas()'),names[i]+'  /  2 of 2')
}

// Each delivery is a short, retryable scene. Stage 2 stays saved until the handoff succeeds.
function needsChart(){
 const run=s.stats[4]
 return run.stage===2&&!run.charted&&!run.buoys
}
function taskText(i){
 return i===4&&needsChart()?'Plot a safe course on the yacht chart, then sail past three gold buoys.':tasks[i]
}
function deliveryAction(){
 if(s.room>=0||driving||sailing||seat||onDeck())return
 const i=s.stats.findIndex((a,j)=>j<4&&a.stage===2&&distance(...stops[j])<2.15)
 if(i<0)return
 near=['Load the ferry','Help with soundcheck','Frame the sunset','Deliver the bouquets'][i]
 action=()=>playHandoff(i)
}
function playHandoff(i){
 return [loadFerry,soundcheck,frameSunset,deliverFlowers,plotCourse][i]()
}
function handoff(i,title,line,who){
 pop(title,'<p>'+line+'</p><div id="handoff"></div><p id="handoffNote" role="status"></p>',who+' · '+stops[i][2])
 return $('handoff')
}
function choice(row,label,click){
 const b=document.createElement('button')
 b.innerHTML=label;b.onclick=()=>click(b);row.append(b)
 return b
}
function loadFerry(){
 const row=handoff(0,'All aboard!','“Stack the pastry crates heaviest first. We don’t want to squash the little ones!”','Jo, deckhand')
 const crates=[[4,'Honey'],[2,'Berry'],[6,'Chocolate']]
 const offset=Math.floor(Math.random()*2)
 let next=6
 for(let j=0;j<3;j++){
  const [kg,flavour]=crates[(j+offset)%3]
  choice(row,'<b>'+kg+' kg</b>'+flavour,b=>{
   if(kg!==next){$('handoffNote').textContent='Try a heavier crate first.';return}
   b.disabled=true;b.innerHTML='<b>✓</b>Loaded';cue('door')
   next-=2
   if(!next)return finish(0)
   $('handoffNote').textContent=(3-next/2)+' of 3 loaded. Next heaviest?'
  })
 }
}
function soundcheck(){
 const row=handoff(1,'Soundcheck','“Coffees are here! Tap each instrument when its light comes on so we can check the mics.”','Nico, bandleader')
 const pads=['Piano','Bass','Drums'].map((label,i)=>choice(row,'<b>○</b>'+label,b=>{
  if(i!==lit){$('handoffNote').textContent='Wait for the green light.';return}
  b.disabled=true;cue('chat')
  if(++hits===3)return finish(1)
  $('handoffNote').textContent=hits+' of 3 mics checked.'
  light()
 }))
 let lit=Math.floor(Math.random()*3),hits=0
 function light(){
  do{lit=(lit+1)%3}while(pads[lit].disabled)
  pads.forEach((b,i)=>{
   b.classList.toggle('ready',i===lit)
   b.firstChild.textContent=b.disabled?'✓':i===lit?'●':'○'
  })
 }
 light();timer=setInterval(light,1250)
}
function frameSunset(){
 const target=50+Math.floor(Math.random()*57)
 pop('Through the gap','<p>“Slide the sun between the two halves of the sculpture, then take the shot.”</p><canvas id="sunView" width="160" height="76"></canvas><input type="range" id="sunDial" min="10" max="150" value="22" aria-label="Sun position"><button id="captureSun" class="gold">Take photo</button><p id="handoffNote" role="status"></p>','Mira · Sundial Folly')
 const art=$('sunView'),c=art.getContext('2d'),slider=$('sunDial')
 function paint(){
  const sun=Number(slider.value)
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  const sky=['#796ea1','#bb82a1','#fc9974','#ffbe79','#ffd18f']
  sky.forEach((color,i)=>rect(0,i*10,160,10,color))
  for(let y=-6;y<=6;y++){
   const r=Math.round(Math.sqrt(36-y*y))
   rect(sun-r,30+y,2*r+1,1,'#fff5a5')
  }
  for(let x=0;x<160;x+=5)rect(x,44-(x*3%7),5,22,'#755886')
  rect(17,13,2,31,'#493c64');rect(14,21,8,3,'#493c64');rect(18,7,1,7,'#493c64')
  rect(0,45,160,31,'#296387')
  for(let i=0;i<65;i++)rect(i*19%160,46+i*7%30,6,1,'#5297aa')
  for(let i=0;i<9;i++)rect(sun-4-i%3,46+i*3,8+i%5,1,'#ffb469')
  for(let y=-24;y<=24;y++){
   const r=Math.round(Math.sqrt(576-y*y))
   for(const x of [target-9-r,target+9]){
    rect(x,31+y,r,1,'#20394e');rect(x,31+y,1,1,'#ffca80')
   }
  }
  rect(target-35,55,70,4,'#132e42')
  $('handoffNote').textContent=Math.abs(sun-target)<=3?'In focus!':sun<target?'Move right →':'← Move left'
 }
 slider.oninput=paint;paint()
 $('captureSun').onclick=()=>{
  if(Math.abs(Number(slider.value)-target)>3){paint();return}
  if(!s.stats[2].code)saveMemory('Photo','Sunset at Sundial Folly',art.toDataURL(),'sundial-sunset')
  finish(2)
 }
}
function deliverFlowers(){
 const row=handoff(3,'Flowers on the pier','Two passengers, two orders. Read the tag and hand each bouquet to the right person.','Asha · Ferry pickup')
 const first=Math.random()<.5?0:1
 const tags=['Two tulips, one daisy and a rose','Lavender, a daisy, two roses and a tulip']
 let order=first
 const show=()=>$('handoffNote').textContent='Tag · '+tags[order]
 show()
 for(const [i,name,clue] of [[0,'Val','“Mine has two tulips.”'],[1,'Ren','“I smell lavender!”'],[2,'Kit','“Just waiting for the ferry.”']]){
  choice(row,'<b>'+name+'</b>'+clue,b=>{
   if(order!==i){$('handoffNote').textContent='Check the tag again · '+tags[order];return}
   if(order!==first)return finish(3)
   cue('chat');b.disabled=true;b.innerHTML='<b>✓</b>Thank you!';order=1-first;show()
  })
 }
}
function plotCourse(){
 const row=handoff(4,'Clear the shallows','“Tap neighbouring blue squares to reach the gold flag. Steer around the rocks. No diagonal moves!”','Finn')
 row.className='chart'
 const rocks=Math.random()<.5?[0,2,5,6]:[1,4,7,10]
 let boat=8
 for(let n=0;n<12;n++){
  const rock=rocks.includes(n)
  const b=choice(row,rock?'▲':n===3?'⚑':n===boat?'⛵':'·',cell=>{
   const d=Math.abs(n%4-boat%4)+Math.abs(Math.floor(n/4)-Math.floor(boat/4))
   if(d!==1){$('handoffNote').textContent='Move one square at a time.';return}
   if(n===3){
    if(s.stats[4].code)return finish(4)
    s.stats[4].charted=true;save();boardYacht();return
   }
   const prev=row.children[boat]
   prev.textContent='≈';prev.className='';prev.disabled=false
   prev.setAttribute('aria-label','Water '+(boat+1))
   boat=n;cell.textContent='⛵';cell.className='wake';cell.disabled=true
   cell.setAttribute('aria-label','Yacht');cue('water')
   $('handoffNote').textContent='Keep going to the gold flag.'
  })
  b.disabled=rock||n===boat
  b.className=rock?'reef':n===boat?'wake':n===3?'dock':''
  b.setAttribute('aria-label',rock?'Rocks':n===boat?'Yacht':n===3?'Gold flag':'Water '+(n+1))
 }
}

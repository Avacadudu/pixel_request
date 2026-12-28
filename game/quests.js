const pitches=[
 'The ferry crew has six pastry boxes and the labels blew off. Can you find the matching pairs before they board?',
 'Our jazz trio needs two coffees before their set. Stop the pour in the green band to get that perfect layer of foam.',
 'A gull knocked my printing blocks over! Rotate the four pieces until the sunset over the lake lines up.'
]
const endings=['June waves from the pier. The last box made the ferry!','Theo slides the cups across the bar. The band saves you a front-row seat.','Mira stamps the finished print and slips a copy into your bag.']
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
const tasks=['Bring the pastry order to the water taxi beside York Street Slip.','Bring the coffees to the musicians by the park sign.','Find the split sphere on the shoreline to finish the print.','Deliver both bouquets to the west pier.','Board the yacht and pass the three gold buoys in order.']
const stops=[[-5.8,5,'Water taxi'],[35,6,'Park concert'],[5,21.5,'Sundial Folly'],[-27,23,'West pier'],[24,36,'Marina']]
function secondAct(i){
 if(s.fast||s.stats[i].code)return finish(i)
 s.stats[i].stage=2;s.stats[i].buoys=0;update()
 nextTask(i)
}
function nextTask(i){
 pop('One last stop','<p>'+tasks[i]+'</p>'+btn(i===4?'Board yacht':'Head outside',i===4?'boardYacht()':s.room<0?'closeUI()':'leave()','gold')+orderButton(i)+btn('View map','atlas()'),names[i]+'  /  2 of 2')
}

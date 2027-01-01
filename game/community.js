// Player chat is separate from the game save. Only the sender schedules a reply.
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('pt-pier-six'):null
const member=crypto.getRandomValues(new Uint32Array(2)).join('-')
let lastSent=-Infinity,chatCursor=0
const sharedChat=location.pathname==='/play'&&location.protocol.startsWith('http')
function chatOpen(){return !$('chatbox').hidden}
function toggleChat(show=!chatOpen()){
 $('chatbox').hidden=!show
 $('chatToggle').hidden=show
 keys={};joy=[0,0]
 if(show){chatScope(together.connected()?friendScope:'');$('chatToggle').textContent='Chat  ·  T';$('chatText').focus();$('log').scrollTop=$('log').scrollHeight}
 else $('chatText').blur()
}
function addMessage(m){
 if(!m||typeof m.name!=='string'||typeof m.text!=='string')return
 let row=document.createElement('div'),label=document.createElement('b')
 label.textContent=m.name.slice(0,20)+'  '
 row.className=m.npc?'npc':'player'
 row.append(label,document.createTextNode(m.text.slice(0,160)))
 let log=$('log');log.append(row)
 while(log.children.length>45)log.firstChild.remove()
 log.scrollTop=log.scrollHeight
 if(!chatOpen())$('chatToggle').textContent='Chat  •  New'
}
if(channel&&!sharedChat)channel.onmessage=e=>addMessage(e.data)
async function pollRoom(){
 try{
  let r=await fetch('/room?after='+chatCursor,{cache:'no-store'})
  if(!r.ok)throw Error()
  for(let m of await r.json()){chatCursor=m.id;if(m.member!==member)addMessage(m)}
  $('connection').textContent='Shared room'
 }catch{$('connection').textContent='Reconnecting…'}
 setTimeout(pollRoom,1200)
}
if(sharedChat)pollRoom()
function publish(name,text,npc=false){
 let m={member,name,text,npc}
 addMessage(m)
 if(sharedChat)fetch('/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(m)}).then(r=>{if(!r.ok)throw Error()}).catch(()=>{$('connection').textContent='Local only'})
 else channel?.postMessage(m)
}
$('chatForm').onsubmit=e=>{
 e.preventDefault()
 const text=$('chatText').value.trim()
 if(!text)return
 if(chatPartner&&chatPartner!==friendScope){
  $('chatText').value=''
  return privateSend(text)
 }
 if(performance.now()-lastSent<400)return
 lastSent=performance.now();$('chatText').value=''
 if(chatPartner===friendScope)return together.send(text)
 publish(s.name,text)
 const speaker=s.room<0?'Sam':owners[s.room]
 conversations.respond(speaker,text,line=>{publish(speaker,line,true);cue('chat')},true)
}
$('chatbox').onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')toggleChat(false)}
$('chatText').onfocus=()=>{keys={};joy=[0,0]}
canvas.addEventListener('pointerdown',()=>$('chatText').blur())
function external(label,url){
 return '<a class="external" href="'+url+'" target="_blank" rel="noopener noreferrer" onclick="return onlineLink(this)">'+label+' ↗</a>'
}
function onlineLink(a){
 if(navigator.onLine)return true
 let note=a.nextElementSibling
 if(!note?.classList.contains('offline')){note=document.createElement('p');note.className='offline';a.after(note)}
 note.textContent='You’re offline — link: '+a.href
 return false
}
const order={online:'https://order.online/business/beavertails--queues-de-castors-252961/'}
const pierAddress='145 Queens Quay West, Toronto, ON M5J 2H4, Canada'
function pierLinks(){
 const maps='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(pierAddress)+'&travelmode='
 return '<h3>BeaverTails · Pier 6</h3><p class="pierAddress">'+pierAddress+'</p>'+
  '<p>Use this address as your Uber destination. Check your pickup point and fare in Uber.</p>'+
  btn('Copy address','copyPier(this)')+external('Open Uber','https://m.uber.com/')+
  external('Transit directions',maps+'transit')+external('Walking directions',maps+'walking')
}
async function copyPier(button){
 try{await navigator.clipboard.writeText(pierAddress);button.textContent='Copied!'}
 catch{
  const range=document.createRange();range.selectNodeContents($('panel').querySelector('.pierAddress'))
  const selection=getSelection();selection.removeAllRanges();selection.addRange(range)
  button.textContent='Address selected · Copy'
 }
}
function transportMenu(){
 pop('Getting around','<h3>In the game</h3>'+btn('Ride the 509','boardTram(2)','gold')+btn('Water taxi','taxiMenu(taxiDock)')+btn('Map','atlas()')+
  '<hr><small>Real travel · External services</small>'+pierLinks()+
  '<p class="fine">The game never books a ride or shares your location. Confirm any trip and payment in the external service.</p>','Harbourfront · Transport')
}
function pickup(){
 pop('Pickup & delivery','<p>Real orders and rides are separate from your demo wallet. Confirm the location, menu, availability and price on the service’s website.</p>'+
  external('Order from BeaverTails',order.online)+external('Search Uber Eats','https://www.ubereats.com/ca/search?q=BeaverTails%20Queens%20Quay')+
  external('Search DoorDash','https://www.doordash.com/search/store/beavertails%20toronto/')+
  external('Store details','https://beavertails.com/stores/toronto-waterfront')+'<hr>'+pierLinks()+
  '<p><a href="tel:+14163608245">416-360-8245</a></p><p class="fine">'+DISCLAIMER+' No orders or rides are placed by the game.</p>'+btn('Back to game menu','foodShops()'),'Real services · Opens external sites')
}
function finish(i){
 const a=s.stats[i]
 if(a.code)return wallet(i)
 saveMemory('Keepsake',names[i]+' · '+shops[i],null,'story'+i);a.stage=5;a.code='earned';a.paid=0;delete a.v;update();cue('win')
 pop('Quest complete!','<p>'+endings[i]+'</p>'+questVoucher(i)+'<p>'+btn('Meet '+owners[i]+' at the counter','meetServer('+i+')','gold')+btn('Make a symbolic pledge (no money)','donations()')+btn('Save for later','closeUI()')+'</p>','+100 XP  /  '+shops[i])
}
function meetServer(i){go(i);s.x=0;s.z=1.43;update();msg('Press E to speak with '+owners[i])}
function wallet(i){
 if(i==null)return pop('My rewards',shops.map((n,j)=>{
  let a=s.stats[j]
  return '<p><b>'+n+'</b> '+(a.code?btn(a.paid?'Redeemed':'Not redeemed','wallet('+j+')',a.paid?'':'gold'):btn('View quest','go('+j+')'))+'</p>'
 }).join('')+'<hr>'+btn('Wallet &amp; items','cadWallet()')+btn('Postcards','postcards()')+btn('Symbolic pledge','donations()')+btn('Real pickup','pickup()'))
 let a=s.stats[i]
 if(!a?.code)return journal()
 let atCounter=s.room===i&&s.z<3.6
 let options=a.paid?(a.choice==='card'?btn('View postcard','showCard('+i+')'):btn('My rewards','wallet()')):atCounter?
 btn('I’d like to redeem now','chooseReward('+i+')','gold'):btn('Visit '+owners[i],'meetServer('+i+')','gold')
 pop(owners[i]+' · '+shops[i],'<p>'+(a.paid?'Thanks for visiting!':atCounter?'“Your reward is ready. Would you like to use it today?”':'Your reward is waiting at the counter.')+'</p>'+questVoucher(i)+(a.choice==='card'?'<p class="fine">Exchanged for a digital postcard.</p>':'')+'<p>'+options+orderButton(i)+btn('Replay quest','puzzle('+i+')')+'</p>'+(i===0?btn('Real pickup','pickup()'):'')+btn('Symbolic pledge','donations()'),'In-game reward')
}
function chooseReward(i){
 let a=s.stats[i]
 if(!a.code||a.paid||s.room!==i||s.z>=3.6)return wallet(i)
 pop('Choose your reward','<p>'+owners[i]+' can offer you one of these.</p>'+btn(rewards[i],'claimAtCounter('+i+',false)','gold')+btn('Collect a digital postcard','claimAtCounter('+i+',true)')+'<p>These are in-game items. Your reward is used once.</p>'+btn('Keep it for later','closeUI()'),shops[i])
}
function claimAtCounter(i,card){
 let a=s.stats[i]
 if(!a.code||a.paid||s.room!==i||s.z>=3.6)return wallet(i)
 questVoucher(i);a.v.used=Date.now();a.paid=1;a.choice=card?'card':'item';save();cue('win')
 if(card)return showCard(i)
 pop('Redeemed','<p>“Here you go! Thanks for helping us out.”</p>'+questVoucher(i)+'<p>'+btn('Continue exploring','leave()','gold')+btn('My rewards','wallet()')+'</p>',owners[i]+' · In game')
}
function present(){
 pop('Demo','<p>Help June pack the ferry order, then redeem your reward with her at the counter.</p>'+btn('Start fresh demo','pitch()','gold')+(s.fast?btn('Return to regular game','resume()'):'')+btn('My rewards','wallet()'),'Pier 6')
}
const festivals=['Spring bloom','Regatta day','Harvest fair','Festival of lights']
function festival(){
 let season=s.season,theme=festivals[season]
 if(season!==1)return seasonalPuzzle(season)
 let tiles=[],round=0,score=0,streak=0,remaining=30,active=-1
 const icons=['🌷','⛵','🍁','⭐'],goal=icons[season]
 pop(theme,'<p>Catch the '+goal+' as it moves. Three in a row earns a bonus. Reach 12 points before the clock runs out.</p><div id="scoreboard"></div><div id="fair"></div><p id="fairStatus">Ready?</p><button id="beginFair" class="gold">Start round</button>', 'Waterfront events')
 let field=$('fair')
 for(let i=0;i<12;i++){
  let tile=document.createElement('button');field.append(tile);tiles.push(tile);tile.textContent='·';tile.disabled=true
  tile.onclick=()=>{
   if(active<0)return
   if(i===active){score+=++streak%3===0?2:1;cue('chat');$('fairStatus').textContent=streak%3?'Nice catch!':'Streak bonus!'}
   else{streak=0;score=Math.max(0,score-1);$('fairStatus').textContent='Watch for '+goal}
   if(score>=12)endRound(true);else advance()
  }
 }
 function endRound(won){
  clearInterval(timer);active=-1
  if(won){
   saveMemory('Keepsake',theme,null,'fest'+season);s.badges??={};s.badges[season]=true;cue('win')
   pop(theme,'<p>'+goal+' You earned the '+theme+' badge.</p>'+btn('View collection','awards()','gold')+btn('Play again','festival()'),score+' points')
  }else pop(theme,'<p>You scored '+score+' / 12. Try for a three-catch streak.</p>'+btn('Try again','festival()','gold'),'Time’s up')
 }
 function advance(){
  let previous=active
  active=(previous+1+Math.floor(Math.random()*11))%12
  tiles.forEach((tile,i)=>{
   tile.disabled=false;tile.textContent=i===active?goal:icons[(season+1+(i+round)%3)%4]
   tile.className=i===active?'catch':''
  })
  round++;remaining=Math.max(0,(deadline-performance.now())/1000)
  $('scoreboard').textContent=score+' / 12 points　·　'+Math.ceil(remaining)+'s　·　Streak '+streak
  moveAt=performance.now()+Math.max(750,1650-score*68)
 }
 let moveAt,deadline
 $('beginFair').onclick=()=>{
  $('beginFair').hidden=true;deadline=performance.now()+30000;advance()
  timer=setInterval(()=>{
   if(!field.isConnected)return clearInterval(timer)
   let now=performance.now()
   if(now>=deadline)return endRound(false)
   if(now>=moveAt){streak=0;advance()}
   $('scoreboard').textContent=score+' / 12 points　·　'+Math.ceil((deadline-now)/1000)+'s　·　Streak '+streak
  },100)
 }
}

// Spring is a sequence game, autumn a packing puzzle and winter a light grid.
function seasonalPuzzle(k){
 const theme=festivals[k]
 function finishFair(){
  s.badges??={};s.badges[k]=true;cue('win')
  saveMemory('Keepsake',theme,null,'fest'+k)
  pop(theme,'<p>★ You earned the '+theme+' badge.</p>'+btn('See journal','memories()','gold')+btn('Play again','festival()'),'Waterfront events')
 }
 function layout(hint,n,columns){
  pop(theme,'<p>'+hint+'</p><div id="fair"></div><p id="fairStatus"></p>'+btn('Restart','festival()'),'Waterfront events')
  let field=$('fair');field.style.gridTemplateColumns='repeat('+columns+',1fr)'
  for(let i=0;i<n;i++)field.append(document.createElement('button'))
  return [...field.children]
 }
 if(k===0){
  let cells=layout('Watch the flowers bloom. Repeat the order, then add the next flower. Grow a chain of five.',4,4)
  let sequence=[],pos=0,flowers=['🌷','🌼','🌺','🌻']
  function show(add){
   if(add)sequence.push(Math.floor(Math.random()*4))
   let step=0;pos=0
   cells.forEach(c=>c.disabled=true)
   $('fairStatus').textContent='Watch · '+sequence.length+' / 5'
   timer=setInterval(()=>{
    cells.forEach(c=>c.className='')
    if(step>=sequence.length*2){
     clearInterval(timer);cells.forEach(c=>c.disabled=false);$('fairStatus').textContent='Your turn';return
    }
    if(step%2===0){cells[sequence[step/2]].className='catch';cue('chat')}
    step++
   },410)
  }
  cells.forEach((c,i)=>{
   c.textContent=flowers[i]
   c.onclick=()=>{
    if(sequence[pos++]!==i){show(false);$('fairStatus').textContent='Try the same pattern again';return}
    cue('chat');$('fairStatus').textContent=pos+' / '+sequence.length
    if(pos===sequence.length)sequence.length===5?finishFair():show(true)
   }
  })
  show(true)
 }else if(k===2){
  let cells=layout('Pack exactly 12 kg into each of three harvest baskets. Tap a crate again to take it out.',9,3)
  let weights=[2,3,7,1,5,6,3,4,5],packed=0,used=new Set(),basket=new Set()
  for(let j=8;j>0;j--){let i=Math.floor(Math.random()*(j+1));[weights[i],weights[j]]=[weights[j],weights[i]]}
  function refresh(){
   let total=[...basket].reduce((n,i)=>n+weights[i],0)
   $('fairStatus').textContent='Basket '+(packed+1)+' · '+total+' / 12 kg'
   cells.forEach((c,i)=>{c.className=basket.has(i)?'catch':'';c.disabled=used.has(i)})
   $('packBasket').disabled=total!==12
  }
  $('fairStatus').insertAdjacentHTML('afterend','<button id="packBasket" class="gold">Pack basket</button>')
  $('packBasket').onclick=()=>{
   for(let i of basket)used.add(i)
   basket.clear();cue('door');packed++
   if(used.size===9)return finishFair()
   refresh()
  }
  cells.forEach((c,i)=>{c.textContent='🍎 '+weights[i];c.onclick=()=>{basket.has(i)?basket.delete(i):basket.add(i);refresh()}})
  refresh()
 }else{
  let cells=layout('Light all nine lanterns. Tapping a lantern flips it and its neighbours above, below and beside it.',9,3)
  let lights=Array(9).fill(true),moves=0
  function flip(i){
   for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1)lights[j]=!lights[j]
   cells.forEach((c,j)=>{c.textContent=lights[j]?'⭐':'○';c.className=lights[j]?'catch':''})
  }
  for(let i of [0,4,7,8])flip(i)
  cells.forEach((c,i)=>c.onclick=()=>{
   flip(i);cue('chat');$('fairStatus').textContent=++moves+' switches · '+lights.filter(Boolean).length+' / 9 lit'
   if(lights.every(Boolean))finishFair()
  })
 }
}

// One invited friend. Only a manual Host or Join contacts the signalling service.
const together=(()=>{
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 let peer,link,hosting,code='',status='',deadline,heartbeat,remote,avatar,lookKey,lastPacket=0
 let lastLook='',lastOutfit=-1000,lastGesture=-1,lastChat=0
 const tag=$('friendTag'),tab=$('friendTab'),log=$('friendLog')
 const connected=()=>!!link?.open
 const rnd=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>alphabet[n%32]).join('')
 function setStatus(value){
  status=value
  if($('partyStatus'))$('partyStatus').textContent=value
 }
 function dispose(){
  if(avatar){
   scene.remove(avatar)
   avatar.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  }
  avatar=remote=null;tag.hidden=true;lookKey=lastLook=''
 }
 function end(note=''){
  const old=peer
  peer=link=null;code='';lastGesture=-1
  clearInterval(heartbeat);clearTimeout(deadline)
  old?.destroy();dispose()
  tab.hidden=true;log.replaceChildren()
  if(chatPartner===friendScope){$('chatText').value='';chatScope();toggleChat(false)}
  $('chatToggle').textContent='Chat · T'
  setStatus(note)
  if($('partyStatus')&&openUI())menuRoom()
  else if(note)msg(note)
 }
 function menuRoom(){
  pop('Play together','<p id="partyStatus" role="status"></p><div id="partyControls"></div>'+
   '<p class="fine">Two players · Share the code only with a friend. PeerJS helps connect you. Your friend may see your network address. Only your avatar, game location, gestures and Friend messages are shared.</p>'+
   '<p class="fine">Quests and saves stay separate. Meet on foot or inside the same shop. Press T to chat.</p>','Multiplayer · Online')
  const area=$('partyControls')
  if(connected()){
   setStatus('Connected · '+(remote?.name||'Friend'))
   area.innerHTML='<p id="friendPlace"></p>'+btn('Meet at Pier 6','together.meet()','gold')+btn('Friend chat','closeUI();toggleChat(true)')+btn('Disconnect','together.end()')
   locationText()
  }else if(peer){
   if(hosting&&code){
    area.innerHTML='<input id="partyCode" readonly aria-label="Room code">'+btn('Copy code','together.copy()','gold')
    $('partyCode').value=code
   }
   area.insertAdjacentHTML('beforeend',btn('Cancel','together.end()'))
   setStatus(status)
  }else{
   setStatus(status||'Host a game or enter your friend’s code.')
   area.innerHTML=btn('Host game','together.connect()','gold')+'<hr><label for="partyCode">Friend’s code</label><br><input id="partyCode" maxlength="18" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter code">'+btn('Join game','together.connect(true)')
   $('partyCode').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();connect(true)}}
  }
 }
 async function copy(){
  const field=$('partyCode')
  field.focus();field.select()
  try{await navigator.clipboard.writeText(code);setStatus('Code copied. Waiting for your friend…')}
  catch{setStatus('Code selected. Use Copy to share it.')}
 }
 function connect(join=false){
  if(peer)return
  const key=join?$('partyCode').value.toUpperCase().replace(/[\s-]/g,''):rnd()
  if(key.length!==10||[...key].some(x=>!alphabet.includes(x)))return setStatus('Enter the 10 characters from your friend’s game.')
  if(!window.RTCPeerConnection||!window.Peer)return setStatus('This browser needs WebRTC. Try Chrome or Safari.')
  hosting=!join;status='Connecting…'
  const id='pt-harbour-1-'+key
  const owner=peer=new Peer(join?'pt-guest-'+rnd():id,{secure:true,debug:0})
  const fail=()=>{if(peer===owner)end('Couldn’t connect. Check the code and network, then try again.')}
  deadline=setTimeout(fail,25000)
  menuRoom()
  owner.on('error',e=>{if(!connected())fail()})
  owner.on('disconnected',()=>{if(!connected())fail()})
  owner.on('connection',c=>{
   if(!hosting||link||peer!==owner){c.close();return}
   deadline=setTimeout(fail,20000)
   bind(c)
  })
  owner.on('open',()=>{
   if(owner!==peer)return
   if(join)bind(owner.connect(id,{reliable:true,serialization:'json'}))
   else{
    clearTimeout(deadline);code=key;status='Share this code. Keep your game open while your friend joins.'
    if(openUI()&&$('partyStatus'))menuRoom()
   }
  })
  function bind(c){
   link=c
   const lost=()=>{if(link===c)end('Your friend disconnected. Host again to reconnect.')}
   c.on('close',lost);c.on('error',lost)
   c.on('data',packet=>{if(link===c)receive(packet)})
   c.on('open',()=>{
    if(link!==c)return
    clearTimeout(deadline)
    lastPacket=performance.now()
    tab.hidden=false;tab.textContent='Friend'
    if(chatOpen()&&!chatPartner&&!$('chatText').value)chatScope(friendScope)
    heartbeat=setInterval(()=>{
     if(performance.now()-lastPacket>45000)return lost()
     sendState()
    },100)
    sendState()
    if(openUI()&&$('partyStatus'))menuRoom()
    else msg('Friend connected! Press T to chat.')
   })
  }
 }
 function meet(){
  overlook(hosting?-1.2:1.2,5,0,.18)
  msg('Pier 6 · Have your friend choose Meet at Pier 6 too.')
 }
 function sendState(){
  if(!connected()||link.dataChannel?.bufferedAmount>32768)return
  const look=lookOf(s),key=JSON.stringify(look)
  const zone=$('homeScreen').open||s.fast?-3:driving||sailing||aboard||liftMode&&!onDeck()?-2:onDeck()?5:s.room
  const m=motionOf(player)
  const data={type:'move',zone,x:s.x,y:player.position.y,z:s.z,angle:player.rotation.y,sit:!!seat,air:!!height}
  if(!lastLook||key!==lastLook&&performance.now()-lastOutfit>550){data.look=look;lastLook=key;lastOutfit=performance.now()}
  if(m.start!==lastGesture&&elapsed-m.start<1.5){data.gesture=m.action;lastGesture=m.start}
  link.send(data)
 }
 function readLook(raw){
  const look=lookOf(fresh())
  for(const k of Object.keys(shades))if(typeof raw[k]==='string'&&/^#[0-9a-f]{6}$/i.test(raw[k]))look[k]=raw[k]
  for(const [k,list] of Object.entries({style:haircuts,clothes:clothesList,accessory:accessories})){
   if(Number.isInteger(raw[k])&&raw[k]>=0&&raw[k]<list.length)look[k]=raw[k]
  }
  look.bag=raw.bag===true;look.cap=raw.cap===true
  look.name=typeof raw.name==='string'?raw.name.trim().slice(0,13)||'Friend':'Friend'
  return look
 }
 function receive(m){
  if(!m||typeof m!=='object')return
  if(m.type==='say'&&typeof m.text==='string'){
   if(performance.now()-lastChat<200)return
   lastChat=performance.now();line(remote?.name||'Friend',m.text.slice(0,160))
   if(!chatOpen()||chatPartner!==friendScope){
    tab.textContent='Friend •';$('chatToggle').textContent='Friend • T';cue('chat')
   }
   return
  }
  if(m.type!=='move'||![m.x,m.y,m.z,m.angle].every(v=>Number.isFinite(v)&&Math.abs(v)<1000)||
    !Number.isInteger(m.zone)||m.zone< -3||m.zone>5)return
  const now=performance.now()
  if(m.look&&typeof m.look==='object'){
   const look=readLook(m.look),key=JSON.stringify(look)
   if(key!==lookKey&&(!avatar||now-remote.changed>400)){
    dispose();lookKey=key
    avatar=person(scene,look.shirt,look.hair,look.skin,look.style,look.cap,true,look)
    avatar.scale.setScalar(.81);avatar.visible=false;bake()
    remote={name:look.name,changed:now}
    tag.textContent=look.name+' · Friend'
    if(openUI()&&$('partyStatus'))setStatus('Connected · '+look.name)
   }
  }
  if(!avatar)return
  lastPacket=now
  Object.assign(remote,{zone:m.zone,x:m.x,y:m.y,z:m.z,angle:m.angle})
  avatar.sitting=m.sit===true;avatar.hop=m.air?.5:0
  if(m.gesture===1||m.gesture===2)Object.assign(motionOf(avatar),{action:m.gesture,start:elapsed})
  locationText()
 }
 function locationText(){
  const el=$('friendPlace')
  if(!el||!remote)return
  const zone=remote.zone
  const where=zone===-3?'Home or demo':zone===-2?'In transit':zone===5?'CN Tower':zone===-1?'Waterfront':shops[zone]
  const text='Friend’s location · '+where
  if(el.textContent!==text)el.textContent=text
 }
 const point=new T.Vector3()
 function render(t,dt){
  if(!avatar)return
  const show=!s.fast&&remote.zone===(onDeck()?5:s.room)&&performance.now()-lastPacket<12000
  if(!show){avatar.visible=false;tag.hidden=true;return}
  const p=avatar.position,{y,z,angle}=remote
  // Identical spawn points would otherwise put both players inside one another.
  const separation=distance(remote.x,z)
  const x=remote.x+(hosting?1:-1)*Math.max(0,1.05-separation)
  const dist=Math.hypot(x-p.x,z-p.z),snap=!avatar.visible||dist>5
  const a=snap?1:1-Math.exp(-dt*15)
  p.set(blend(p.x,x,a),blend(p.y,y,a),blend(p.z,z,a))
  avatar.rotation.y=snap?angle:turnToward(avatar.rotation.y,angle,dt,17)
  avatar.visible=true;pose(avatar,t,dt,snap?0:dist*a,false)
  point.copy(p);point.y+=2.1;point.project(cam)
  tag.hidden=point.z>1||point.z< -1||Math.abs(point.x)>1.15||Math.abs(point.y)>1||separation>28
  if(!tag.hidden){
   tag.style.left='clamp(75px, '+(point.x+1)*50+'%, calc(100% - 75px))'
   tag.style.top=Math.max(5,(1-point.y)*50)+'%'
  }
 }
 function line(name,text){
  const row=document.createElement('div'),label=document.createElement('b')
  label.textContent=name+'  ';row.append(label,document.createTextNode(text));log.append(row)
  while(log.children.length>45)log.firstChild.remove()
  log.scrollTop=log.scrollHeight
 }
 function send(text){
  if(!connected())return
  link.send({type:'say',text});line('You',text)
 }
 function mapFriend(dot,label){
  if(!remote||remote.zone< -1||performance.now()-lastPacket>12000)return
  const {zone,name}=remote
  const x=zone===5?-46:zone<0?remote.x:xs[zone],z=zone===5?-63:zone<0?remote.z:-3
  dot(x,z,'#49f8ec',10)
  label(x,z-5,name)
 }
 function read(){tab.textContent='Friend';log.scrollTop=log.scrollHeight}
 addEventListener('pagehide',()=>{if(peer)end()})
 return {menuRoom,connect,copy,connected,end,meet,render,send,read,mapFriend}
})()

const fresh=()=>({x:0,z:5,name:'Maya',iris:'#75462c',shirt:'#ce4050',hair:'#3c2524',skin:'#ffc092',style:1,cap:false,accent:'#ffc85a',pants:'#344565',shoes:'#ce4050',accessory:0,bag:true,room:-1,fast:false,weather:0,season:1,live:false,volume:.23,clothes:0,time:3,low:false,friend:false,balanceCents:0,payments:[],items:[],stats:xs.map(()=>({visits:0,stage:0,claim:0,refs:0,paid:0,paused:false}))})
let s=fresh();try{s={...s,...JSON.parse(localStorage.ptgame3)};if(s.name==="Alex"&&s.shirt==="#de472b"&&!s.style&&s.cap) Object.assign(s,{name:"Maya",style:1,cap:false,accent:'#ffc85a',pants:'#344565',shoes:'#ce4050',accessory:0,bag:true,shirt:"#ce4050"})}catch{}
if(s.fast){
 try{let stored=JSON.parse(localStorage.ptPrior);s={...fresh(),...stored}}catch{s=fresh()}
}
function extendSave(){
 // Retain progress and owned items without converting legacy rewards into dollars.
 delete s.coins;delete s.tx;delete s.questDay;delete s.lastVisit
 s.stats=fresh().stats.map((empty,i)=>({...empty,...s.stats[i],paused:false}))}
extendSave()
let player,buddy,keys={},zoom=1,yaw=0,joy=[0,0],timer,toast,focusId=0,period=7,active=-1,mode=false,elapsed=0,seat=false
const names=['The ferry order','Perfect pour','Postcard rescue','Petal parade','Signal school'],owners=['June','Theo','Mira','Asha','Finn'],rewards=['1 free Classic cinnamon sugar pastry (regular) with any drink','1 free size upgrade, 12 oz to 16 oz, on a latte or flat white','20% off 1 waterfront art print (8 × 10 in)','1 complimentary red rose stem (about 50 cm)','1 folded pocket harbour chart (A5)'],products=['Honey latte','Cappuccino','Waterfront print','Bouquet','Compass'],prices=[6,5,20,12,12]
function save(){try{localStorage.ptgame3=JSON.stringify(taxiTrip?{...s,x:taxiStops[taxiTrip.from][1],z:taxiStops[taxiTrip.from][2]}:aboard?{...s,x:stopsX[stopIndex],z:-12}:sailing?{...s,x:24,z:36}:liftMode?{...s,x:-46,z:-57}:driving?{...s,z:-12.2}:seat?{...s,z:s.z+.55}:s)}catch{}}
function msg(txt){$('notice').textContent=txt;$('notice').hidden=false;clearTimeout(toast);toast=setTimeout(()=>$('notice').hidden=true,2200)}
function btn(t,a,c=''){return '<button class="'+c+'" onclick="'+a+'">'+t+'</button>'}
function pop(t,h,k='PixelToronto',big=false){if(chatOpen())toggleChat(false);keys={};joy=[0,0];clearInterval(timer);$('notice').hidden=true;$('shade').hidden=false;$('panel').className=big?'big':'';$('panel').innerHTML=btn('×','closeUI()','close')+'<small>'+k+'</small><h1>'+t+'</h1>'+h;$('panel').scrollTop=0}
function openUI(){return !$('shade').hidden}
function closeUI(){$('shade').hidden=true;clearInterval(timer);update()}
function rebuild(){if(player){scene.remove(player);player.traverse(n=>{if(n.isInstancedMesh)n.dispose()})}player=person(scene,s.shirt,s.hair,s.skin,s.style,s.cap,true,s);player.scale.setScalar(.81);player.rotation.y=Math.PI;bake();makeViewHands()
drawPortrait()
}
function done(){return s.stats.filter(a=>a.code).length}
function target(){
 if(raceDeadline)return [-27,16,"West pier",0]
 let i=s.stats.findIndex(a=>a.stage&&!a.code)
 if(i<0)i=s.stats.findIndex(a=>!a.code&&!a.paused)
 if(i>=0&&s.stats[i].stage===2)return [...stops[i],i]
 return i<0?null:[xs[i],-2.7,shops[i],i]
}
function update(){town.visible=s.room<0;inside.visible=!town.visible;if(!seat&&!driving&&!sailing&&!liftMode&&!aboard)recover();save();rooms.forEach((g,i)=>g.visible=s.room==i);$('who').textContent=s.name;$('level').textContent='Lv '+(1+done())+'   '+done()*100+' XP';$('fill').style.width=10+done()*30+'%';$('demo').textContent=s.fast?'▷  Demo controls':'▷  Play demo'
$('exit').hidden=s.room<0;walletHud();let a=target();$('track').innerHTML='<small>'+(a?names[a[3]]:'District complete')+'</small>'+(a?a[2]:'View journal');resize()}
function go(i){cue("door");resetView();seat=false;s.room=i;s.x=-1.12;s.z=2.1;yaw=0;zoom=1;s.stats[i].visits++;closeUI();player.rotation.y=Math.PI}
function leave(){resetView();let i=s.room;if(i<0)return;s.room=-1;s.x=xs[i];s.z=-2;player.rotation.y=0;zoom=1;yaw=0;closeUI()}
function settings(){pop('Settings',btn('Lighting','lightingMenu()')+btn(s.muted?'Unmute sound':'Mute sound','s.muted=!s.muted;setVolume();save();settings()')+btn('Sound test','testSound()')+liveSetting()+seasonSettings()+'<p>Weather</p>'+weatherLabels.map((a,i)=>btn(a,'s.weather='+i+';closeUI()',s.weather===i?'gold':'')).join('')+'<p>Time of day</p>'+['Day','Sunset','Night','Cycle'].map((a,i)=>btn(a,'s.time='+i+';closeUI()',!s.live&&s.time==i?'gold':'')).join('')+'<hr>'+btn(s.low?'Enable shadows':'Performance mode','s.low=!s.low;closeUI()')+btn('Fullscreen','full()')+btn('Reset game','resetAsk()')+'<p class="fine">'+DISCLAIMER+'</p>')}
function full(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>msg('Use browser fullscreen'));else msg('Use browser fullscreen')}
function friends(){pop('Friends',btn('Play together','together.menuRoom()','gold')+'<p>Sam knows the best shortcuts along the lake. Invite Sam to walk with you or ask about your next stop.</p>'+btn(s.friend?'End walk':'Invite Sam','s.friend=!s.friend;closeUI()')+btn('Chat with Sam','localChat(localNames[0],0)')+btn('Wave','closeUI();gesture(1);msg(\'You wave to the neighbourhood\')')+btn('Cheer','closeUI();gesture(2)')+btn('Need a clue?','closeUI();msg(\'Sam: Check your map for the gold circle.\')'))}
function awards(){pop('Harbourfront '+done()+'/5',btn('My postcards','postcards()')+'<p>'+festivals.filter((n,i)=>s.badges?.[i]).map(n=>'★ '+n).join(' · ')+'</p>'+names.map((n,i)=>'<p>'+ (s.stats[i].code?'★ '+['Honey pin','Coffee bean pin','Art collector pin','Garden pin','Sailing pin'][i]:'◇ '+n)+'</p>').join('')+'<hr><p>Complete shop stories for vouchers and seasonal challenges for badges.</p>'+btn('Open journal','journal()'))}
function drawMap(el,large){
 const c=el.getContext('2d'),w=el.width,h=el.height,X=x=>(x+84)*w/182,Y=z=>(z+70)*h/132
 function rect(x,z,dx,dz,col){c.fillStyle=col;c.fillRect(X(x),Y(z),dx*w/182,dz*h/132)}
 function dot(x,z,col,r){c.beginPath();c.arc(X(x),Y(z),r,0,7);c.fillStyle=col;c.fill();c.lineWidth=2;c.strokeStyle=iron;c.stroke()}
 function label(x,z,txt,col=iron){if(!large)return;c.fillStyle=col;c.font='bold 13px Arial';c.textAlign='center';c.fillText(txt,X(x),Y(z))}
 rect(-84,-70,182,132,'#65adc0');rect(-84,-70,182,84,'#e7d2ae');rect(-84,-21,182,8,'#626f7a')
 rect(-84,-70,182,46,'#a6ada7');rect(-52,-64,13.5,41,cream);dot(-46,-63,iron,5)
 label(-46,-53,'CN Tower');label(76,-4,s.season===3?'Winter market':'East market');rect(62,14,36,13,'#95ba71')
 dot(yacht.position.x,yacht.position.z,cream,5)
 if(s.stats[4].stage===2)for(let g of buoyRun)dot(g.position.x,g.position.z,yellow,4)
 rect(-32,6.5,64,7.5,'#c7966a');rect(-13,.5,6,14,'#65adc0');dot(taxi.position.x,taxi.position.z,yellow,4)
 rect(-7,14,69,13,'#99bd77');rect(31.5,-10,30.5,25,'#99bd77')
 for(let [x,z,dx,dz] of [[-7,23,69,3],[32,5,30,3],[33,-10,3,16],[57,-10,3,33],[0,14,3,9],[18,14,3,9],[41,8,3,15]])rect(x,z,dx,dz,cream)
 rect(-27.7,13,1.4,15,wood);rect(23.3,26,1.4,13,wood)
 for(let x of crossings)rect(x-1.5,-21,3,8,'#dad9c6')
 for(let g of foliage)dot(g.position.x,g.position.z,'#64934d',large?5:2)
 xs.forEach((x,i)=>{rect(x-5,-11.5,10,7,tones[i]);c.textAlign='center';c.fillStyle=cream;c.font='bold '+(large?11:15)+'px Arial';c.fillText(i+1,X(x),Y(-7),w*.05)})
 label(21,-16,'QUEENS QUAY W',cream);label(46,1,'Harbour Square Park');label(5,21,'Sundial Folly');label(10,35,'LAKE ONTARIO');label(-10,12,'York St Slip')
 dot(5,24.75,'#866448',5);rect(auto.position.x-2,-18.6,4,2.3,'#df5036')
 let a=target();if(a)dot(a[0],a[1],yellow,8)
 together.mapFriend(dot,label)
 dot(s.room<0?s.x:xs[s.room],s.room<0?s.z:-3,cream,7)
}
function skylineView(){
 overlook(-27,26,-.05,-.39)
 first=true;$('pov').textContent='Third person'
}
function lake(){resetView();s.room=-1;s.x=0;s.z=11.35;seat=false;yaw=Math.PI;zoom=.8;closeUI()}
function overlook(x,z,angle,elevation){
 resetView();s.room=-1;s.x=x;s.z=z;yaw=angle;tilt=elevation;zoom=.64;closeUI()
}
function atlas(){pop('Harbourfront','<canvas id=map width=840 height=370></canvas><p>White = you　 Gold = objective　 '+(together.connected()?'Teal = friend':'North is up')+'</p>'+shops.map((a,i)=>btn((i+1)+' · '+a,'go('+i+')')).join('')+btn('York Street Slip','overlook(-5.74,5,1.95,.24)')+btn('Water taxi','taxiMenu(taxiDock)','gold')+btn('Queens Quay','overlook(-21,-10.8,0,-.19)')+btn('Yacht','boardYacht()','gold')+btn('CN Tower','visitTower()')+btn('Skyline view','skylineView()')+btn('Ride 509','boardTram(2)')+btn(festivals[s.season],'festival()','gold')+btn(s.season===3?'Winter market':'East market','overlook(70,6,-.29,.16)')+btn('Park','overlook(43,8,0,.15)')+btn('Sundial Folly','overlook(5,18,Math.PI,.14)')+btn(driving?'Park car':'Drive car','enterCar();closeUI()','gold')+btn('Lake view','lake()')+btn('City view','resetView();s.room=-1;s.x=0;s.z=5;yaw=0;zoom=1;closeUI()')+'<p>Choose a shop to enter directly.</p>','Queens Quay / Fast travel',true);drawMap($('map'),true)}
function journal(){pop('Quest journal',(s.geeseSeen?'<p>Field notes · Canada goose spotted</p>':'')+names.map((a,i)=>'<h3>'+a+'</h3>'+shops[i]+' · '+(s.stats[i].code?'Complete':s.stats[i].stage?'In progress':'Available')+' '+btn('Visit','go('+i+')')).join('')+'<hr>'+clue()+'<p>'+btn('Open map','atlas()')+btn('My journal','memories()')+btn('Badges','awards()')+'</p>')}
function clue(){let a=target();return a&&s.stats[a[3]].stage===2?taskText(a[3]):a?'Meet '+owners[a[3]]+' at '+a[2]+'.':'All souvenirs collected.'}
let prior
function pitch(){if(!s.fast){prior=structuredClone(s);try{localStorage.ptPrior=JSON.stringify(s)}catch{}}s={...fresh(),...lookOf(s),volume:s.volume,muted:s.muted,season:s.season,weather:s.weather,time:s.live?s.time:0,low:s.low,welcomed:s.welcomed,live:s.live,liveClock:s.liveClock};s.fast=true;restart();go(0)}
function resume(){try{prior=prior||JSON.parse(localStorage.ptPrior)}catch{}s={...fresh(),...prior};restart()}
function resetAsk(){pop('Reset this save?',btn('Clear progress','s=fresh();restart()')+btn('Cancel','closeUI()'))}
function restart(){extendSave();resetView();seat=false;zoom=1;yaw=0;rebuild();closeUI()}
let near='',action,goal
function distance(x,z){return Math.hypot(s.x-x,s.z-z)}
function proximity(){
let a=target();goal=a;near='Open map';action=atlas
if(s.room>=0){near=s.z>4.8?'Exit shop':s.stats[s.room].code&&!s.stats[s.room].paid?'Redeem with '+owners[s.room]:'Talk to '+owners[s.room];action=s.z>4.8?leave:()=>talk(s.room)}
else{
for(let [i,x] of xs.entries())if(distance(x,-3)<3.5){near='Enter '+shops[i];action=()=>go(i)}
for(let x of [-26,-17,-5,8.56,15,26]){
 if(distance(x,8)>1.86)continue
 if(x===8.56&&!seat&&distance(7.43,8.34)<1.16)continue
 near=seat?'Stand up':'Sit down'
 action=()=>{
  if(seat){stand();return}
  seat=true;s.x=x;s.z=8.54;player.rotation.y=0
 }
}

}
if(taxiTrip){near='Skip ride · '+taxiStops[taxiTrip.to][0];action=()=>endTaxi(true)}else if(aboard){[near,action]=tramAction()}else if(onDeck()){[near,action]=deckAction()}else if(sailing){near='Return to marina';action=returnYacht}else if(liftMode){near=liftDir<0?'Descending':liftDir>0?'Going up':'Ride down';action=()=>{if(!liftDir)descend()}}else if(driving){near='Park · '+Math.round(Math.abs(throttle)*3.6)+' km/h';action=parkCar}
else if(s.room<0&&distance(auto.position.x,auto.position.z)<5.53){near='Drive car';action=enterCar}
else if(!seat&&near!=='Sit down')nearbyLocal();if(!aboard&&!liftMode){extraInteractions();districtInteraction();stopAction();charityAction();deliveryAction()}$('act').textContent=actLabel(near)}
function interact(){if(!openUI()){proximity();action()}}
let uiIcons=['M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3z M8 2v17M16 5v17','M3 7h18v4a1 1 0 0 0 0 4v4H3v-4a1 1 0 0 0 0-4z M15 8v2m0 2v2m0 2v2','M12 21L3 12C-2 4 7 -1 12 6C17 -1 26 4 21 12Z']
$('tools').innerHTML=uiIcons.map((d,i)=>'<button title="'+['Map','Rewards','Pledges'][i]+'" onclick="'+['atlas()','wallet()','donations()'][i]+'"><svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><path d="'+d+'"/></svg></button>').join('')
window.onkeydown=e=>{if(e.key=='Escape'){openUI()?closeUI():menu();return}if(openUI())return;let k=e.key.toLowerCase();if(k==='t'||k==='enter'){e.preventDefault();toggleChat(true);return}keys[k]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(!e.repeat)({' ':jump,h:()=>gesture(1),b:()=>gesture(2),j:()=>memories(),g:dropFood,c:()=>snap(),v:toggleView,e:interact,m:atlas,q:journal,r:()=>wallet(),p:present,f:()=>s.room>=0&&leave()})[k]?.()}
window.onkeyup=e=>keys[e.key.toLowerCase()]=false;window.onblur=()=>{keys={};save()}
let drag=null, tilt=.18, first=false, height=0, speedY=0
function resetView(){if(aboard){aboard=false;first=false;requestedStop=false;$('pov').textContent='First person';}if(sailing)stopYacht();if(liftMode)stopLift();if(driving)parkCar();height=speedY=takeoff=landing=0;tilt=first?0:.18;seat=false}
function jump(){if(aboard||taxiTrip)return;if(sailing){sailSpeed=0;return}if(liftMode&&!onDeck())return;if(driving){throttle=0;return}if(!openUI()&&!height&&!speedY&&!takeoff){stand();takeoff=.09;landing=0}}
function toggleView(){if(taxiTrip)return taxiView();if(aboard){yaw=-tramDir*Math.PI/2;tilt=.05;return}if(sailing){yaw=boatAngle;return}if(liftMode&&!onDeck())return;if(driving){turnCar();return}
 first=!first;tilt=first?0:.18
 $('pov').textContent=first?'Third person':'First person'
}
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!drag)return
 yaw-=(e.clientX-drag[0])*.006
 tilt=T.MathUtils.clamp(tilt+(e.clientY-drag[1])*.005,-1.49,1.49)
 drag=[e.clientX,e.clientY]
}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null;canvas.onwheel=e=>zoom=T.MathUtils.clamp(zoom+e.deltaY*.001,.55,1.65)
let pad=$('pad');pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect(),x=e.clientX-r.left-50,y=e.clientY-r.top-50,f=Math.max(30,Math.hypot(x,y));joy=[x/f,y/f];pad.firstChild.style.transform='translate('+joy[0]*30+'px,'+joy[1]*30+'px)'}
pad.onpointerup=pad.onpointercancel=()=>{joy=[0,0];pad.firstChild.style.transform=''}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setPixelRatio(s.low?.8:Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=!s.low}
window.onresize=resize
function onDock(x,z){
 return (Math.abs(x+27)<.54&&z>=13&&z<27.48)||(Math.abs(x-24)<.54&&z>=26&&z<38.29)
}
function free(x,z,pedestrian=false){
 if(!pedestrian&&onDeck())return deckFree(x,z)
 if(!pedestrian&&(isBridge(x,z)||isBridge(s.x,s.z))){
  if(Math.abs(groundHeight(x,z)-groundHeight(s.x,s.z))>.31)return false
  if(isBridge(x,z))return true
 }
 if(inside.visible)return Math.abs(x)<4.04&&z>.65&&z<5.8
 if(onDock(x,z))return true
 if(!extraFree(x,z))return false
 if(x< -80||x>94||z< -23.85||z>26.48||(x< -6.56&&z>13.17)){
  if(!(x> -51.9&&x< -39.1&&z>= -59.35&&z< -23))return false
 }
 if(Math.abs(x-auto.position.x)<2.35&&Math.abs(z-auto.position.z)<1.23)return false
 if(z< -12.6&&z> -21.45&&movers.some((g,i)=>Math.abs(x-g.position.x)<(i?2.43:7.94)&&Math.abs(z-g.position.z)<(i?1.26:1.57)))return false
 return !blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
}
function stand(){if(seat){seat=false;s.z+=.55;recover()}}
function recover(){
 const validSpot=(x,z)=>free(x,z)&&(s.room<0?walkers:patrons[s.room]).every(g=>Math.hypot(x-g.position.x,z-g.position.z)>.82)
 if(validSpot(s.x,s.z))return
 for(let r=.2;r<8;r+=.2)for(let j=0;j<24;j++){
  let x=s.x+r*Math.sin(j*Math.PI/12),z=s.z+r*Math.cos(j*Math.PI/12)
  if(validSpot(x,z)){s.x=x;s.z=z;return}
 }
 s.x=0;s.z=inside.visible?2:5
}
function unstick(){resetView();yaw=0;zoom=1;s.x=0;s.z=s.room<0?5:2;closeUI()}
let last=performance.now(),prev=-1, tick=0
function frame(now){
requestAnimationFrame(frame)
let dt=Math.min(.08,(now-last)/1000);last=now
if((openUI()||$('homeScreen').open)&&tick>0)return
elapsed+=dt;let t=elapsed;tick++
let x=(+!!(keys.d||keys.arrowright))-(+!!(keys.a||keys.arrowleft))+joy[0],z=(+!!(keys.s||keys.arrowdown))-(+!!(keys.w||keys.arrowup))+joy[1],m=Math.max(1,Math.hypot(x,z)),v=dt*(keys.shift?11.6:5.35)/m,dx=(x*Math.cos(yaw)+z*Math.sin(yaw))*v,dz=(z*Math.cos(yaw)-x*Math.sin(yaw))*v
let beforeX=s.x,beforeZ=s.z
if(aboard){x=z=0}else if(sailing)pilot(dt,x,z);else if(liftMode&&!onDeck())rideLift(dt);else if(driving)motor(dt,x,incident?.age>4?0:z);else if(x||z){stand();let pieces=Math.ceil(v/.09)||1
 for(let j=0;j<pieces;j++){
  let ox=s.x,oz=s.z
  if(free(s.x+dx/pieces,s.z)&&clearOfPeople(s.x+dx/pieces,s.z))s.x+=dx/pieces
  if(free(s.x,s.z+dz/pieces)&&clearOfPeople(s.x,s.z+dz/pieces))s.z+=dz/pieces
  if(ox===s.x&&oz===s.z&&!clearOfPeople(ox+dx/pieces,oz+dz/pieces)){
   // Step around the shoulder of a stationary neighbour.
   for(let a of [.8,-.8,1.38,-1.38]){
    let u=ox+(dx*Math.cos(a)-dz*Math.sin(a))/pieces
    let v=oz+(dz*Math.cos(a)+dx*Math.sin(a))/pieces
    if(free(u,v)&&clearOfPeople(u,v)){s.x=u;s.z=v;break}
   }
  }
 }}
let floorY=onDeck()?deckY:inside.visible?0:groundHeight(s.x,s.z)
stepPlayer(t,dt,s.x-beforeX,s.z-beforeZ,floorY)
let room=inside.visible
let reach=onDeck()?3.2*zoom:liftMode?0:taxiTrip?10.2*zoom:sailing?16:(room?4.1:10.6)*zoom
const framing=blend(.97,room?1.57:2.14,soft(reach,3,room?5.9:10.6))
let aimY=aboard?1.98:liftMode&&!onDeck()?liftHeight+1:taxiTrip?1.33:sailing?2.7:floorY+(first?1.42+height:driving?2.14:framing+.34*height)-(seat?.12:0)
let ray=new T.Vector3(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt))
if(first||aboard||liftMode&&!onDeck())reach=0
else {
 // Keep the orbit inside the room and in front of shop walls.
 for(let d=.08;d<=reach;d+=.08){
  let cx=s.x+ray.x*d,cy=aimY+ray.y*d,cz=s.z+ray.z*d
  if(onDeck()){let r=Math.hypot(cx+46,cz+64);if(r<3.87||r>7.42||cy>deckY+3.38||cy<deckY+.13){reach=Math.max(0,d-.12);break}continue}
  // The tower base and the streetcar are solid to the camera too.
  if(!room&&!driving&&(cy<deckY-2&&Math.hypot(cx+46,cz+64)<4.3||!aboard&&cy<3.1&&Math.abs(cx-tram.position.x)<7.7&&Math.abs(cz-tram.position.z)<1.35)){reach=Math.max(0,d-.12);break}
  if(cy<.24||(!room&&!driving&&cy>1.87&&foliage.some(g=>Math.abs(cx-g.position.x)<1.56&&Math.abs(cz-g.position.z)<1.56&&cy<g.position.y+3.4))||(!room&&s.season===3&&Math.hypot(cx-75,cz-10)<3.2&&cy<8)||(!room&&!driving&&cy<1.78&&Math.abs(cz-8)<.73&&[-26,-17,-5,8,15,26].some(x=>Math.abs(x-cx)<1.61))||(!room&&cz< -24.1&&cz> -31.7&&(cx< -52.2||cx> -38.8))||(room?Math.abs(cx)>6.06||cz>6.22||cz< -3.1||cy>5.65||cz<.38&&cy<1.63:(cz< -3.85&&cz> -11.8&&xs.some(a=>Math.abs(cx-a)<5.22))||cx> -13&&cx< -7&&cz>1&&cy<1.15)){
   reach=Math.max(0,d-.1);break
  }
 }
}
if(onDeck()&&reach<2.15||!room&&!driving&&!sailing&&tilt<-.28&&reach<4.4)reach=0
if(!room&&!first&&!driving&&!aboard&&!sailing&&!liftMode&&reach<5.8){
 aimY=floorY+blend(1.39+height,.99+.34*height,soft(reach,1,3))+Math.max(0,framing-1)*soft(reach,3,5.8)
}
player.visible=!aboard&&!sailing&&(!liftMode||onDeck())&&!driving&&reach>1.05
cam.position.set(s.x,aimY,s.z).addScaledVector(ray,reach)

cam.rotation.set(-tilt,yaw-(room&&!first?.155:0),0,'YXZ')
if(taxiTrip)taxiCamera()
let fov=first||!reach?76:room?65:54
if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
atmosphere(t,room)
if(!room)wildlife(t)
proximity()
let a=goal
if(a&&!aboard&&!room&&!liftMode&&!sailing&&!driving&&!(a[3]>=0&&Math.abs(s.x-xs[a[3]])<5.2&&s.z< -4.2)){let [gx,gz]=a;let q=new T.Vector3(gx,3.15,gz);cam.updateMatrixWorld();q.project(cam);$('mark').hidden=q.z>1||Math.abs(q.x)>.98||Math.abs(q.y)>.94;$('mark').style.left=(q.x+1)*50+'%';$('mark').style.top=(1-q.y)*50+'%'}else $('mark').hidden=true
animateHarbour(t,room,dt)
exploreFrame(t,dt);detailsFrame(t,dt);lifeFrame(t,dt);reflectLake(t);together.render(t,dt);if(tick%6===1)drawMap($('mini'),false);R.render(scene,cam)
}
scene.background=new T.Color();rebuild();update();requestAnimationFrame(frame);setInterval(save,1500)

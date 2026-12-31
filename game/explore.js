// Queens Quay extensions and tower plaza
base=town
part(0,-.69,-74,324,1,106,'#a4a39a')
for(let [x,w,end] of [[-91,119,14],[106,88,27]]){
 part(x,-.57,(end-24)/2,w,1,end+24,'#c2af8f')
 part(x,-.054,(end-13)/2,w,.106,end+13,'#d4c4ad')
 part(x,-.055,-22.5,w,.11,3,pathStone)
}
for(let x of [-108.75,108.75])part(x,-.1,-17,82.5,.2,8,'#56616a')
for(let x=-144;x<147;x+=4)if(x< -32||x>63)part(x,.012,-16.8,2,.02,.11,cream)
for(let x=-143;x<142;x+=12)if(x< -28||x>62){
 part(x,3,-12,.1,6,.1,navy);part(x,6,-14,.09,.09,4,navy)
}
part(0,6,-15,300,.035,.035,navy)
for(let side of [-1,1]){
 for(let z of [-20,-18,-16,-14])part(side*108.8,.008,z,82.6,.016,.086,'#a4aaa6')
 for(let x=98;x<151;x+=9)building(side*x,-6,8.4,6+rand()*7,'#ae8974')
}
for(let x of [-78,-67,-49,-35,66,87,92]){
 // Narrow the two that stand beside building walls.
 tree(x===-35?-33.8:x===92?90.8:x,-6,.93,x===-35||x===92?.65:1,x,-6);tree(x,10,1.15)
}
for(let x of [-72,-65,-50,-38,70,82,90]){
 part(x,1.9,3,.13,3.8,.13,iron,cyl);part(x,3.96,3,.48,.68,.48,cream,cyl)
 part(x,4.33,3,.71,.12,.71,navy,cyl);block(x,3,.12,.12)
}
rail(-80,13.65,48,false);rail(62,27,32,false)
part(77,.013,15,30,.044,20,'#8ead69')
part(76,.049,15,3,.05,23,pathStone)
const towerBase=group(town)
towerBase.position.set(-30,0,-18);base=towerBase
part(-16,-.04,-35,16,.08,22,'#c5beb4')
for(let z=-25;z>=-42;z-=2)part(-16,.013,z,5,.024,1.96,pathStone)
for(let x of [-19,-13]){
 part(x,1.41,-38,.25,2.82,.25,iron)
 part(x,2.95,-38,.69,.69,.69,cream,ball)
}
sign(-16,2.3,-41.8,5.3,.83,'CN TOWER  •  OBSERVATION','#214568')
for(let x of [-18.4,-13.6])part(x,1,-41.93,.12,2,.12,navy)
const cab=model(towerBase,-16,1,-43.64)
cab.put(0,0,0,1.2,1.92,1.1,'#eeab42',forms.softEdge)
cab.put(0,.18,.53,1.05,1.08,.12,glass)
cab.put(0,.18,.62,.07,1.08,.06,cream)
let liftMode=false,liftHeight=1,liftDir=1
function visitTower(){
 overlook(-46,-29,0,-.88)
 pop('CN Tower','<p>Ride the glass elevator to the observation level overlooking the waterfront.</p>'+btn('Ride elevator ↑','takeLift()','gold')+btn('Explore the plaza','closeUI()'),'Bremner Boulevard')
}
function takeLift(){
 resetView();s.room=-1;s.x=-46;s.z=-60.81;liftMode=true;liftHeight=1;liftDir=1;yaw=Math.PI;tilt=.12
 closeUI();cue('lift');msg('Going up · Drag to look around')
}
function rideLift(dt){
 liftHeight=T.MathUtils.clamp(liftHeight+liftDir*dt*(deckY-1)/8,1,deckY)
 // The elevator follows the flared skirt out to the south side of the observation level.
 s.z=-60.81+5.32*T.MathUtils.smoothstep(liftHeight,deckY-10,deckY-3)
 if(liftHeight>=deckY&&liftDir>0){liftDir=0;s.z=-56.84;first=true;tilt=.61;zoom=1;$('pov').textContent="Third person" ;cue('lift');msg('Observation deck · Lake Ontario to the south')}
 if(liftDir<0&&liftHeight<=1){stopLift();update()}
}
function descend(){s.x=-46;s.z=-60.81;liftDir=-1;yaw=Math.PI;tilt=.2;cue('lift')}
function stopLift(){liftMode=false;first=false;$('pov').textContent='First person';s.x=-46;s.z=-54.5;tilt=.16;yaw=Math.PI;zoom=1;if(player)player.rotation.y=0}
base=town
// Winter village, open pine woodland and illuminated stalls
const winter=group(town),market=group(town),marketX=[68,75,82],festive=[]
const pineCone=new T.ConeGeometry(.5,1,14)
function bulbAt(parent,x,y,z,col,r=.1){
 let lamp=new T.Mesh(new T.IcosahedronGeometry(r,0),new T.MeshBasicMaterial({color:col}))
 lamp.position.set(x,y,z);parent.add(lamp);festive.push(lamp)
}
for(let [i,x] of marketX.entries()){
 let g=model(market,x,0,-1),b=g.put,c=['#90333c','#275d48','#985531'][i]
 b(0,.55,0,5,1.1,2.8,wood);b(0,1.14,0,5.3,.18,3,cream)
 for(let a of [-1,1])b(a*2.32,2,1.2,.18,2.2,.18,wood)
 for(let j=0;j<14;j++){
  b(-2.6+j*.4,3.1,0,.4,.25,3.5,j%2?cream:c)
  bulbAt(g,-2.6+j*.4,2.84,1.68,'#ffde77')
  b(-2.2+j*.33,1.38,1,.26,.36,.27,[c,cream,yellow][j%3],i===1?ball:cyl)
 }

 let vendor=person(g,c,wood,'#edb08b',i,true);vendor.position.set(0,.28,.64)
}
for(let j=0;j<4;j++)part(75,1.95+j*1.42,10,6-j*1.11,4.1,6-j*1.11,['#164735','#1f6348','#297052','#39805c'][j],pineCone,0,winter)
for(let j=0;j<90;j++){
 let y=.67+j*.073,a=j*.41,r=3.04-y*.34
 bulbAt(winter,75+Math.cos(a)*r,y,10+Math.sin(a)*r,['#ff7163','#ffd36e','#d0fdfc'][j%3],.115)
}
bulbAt(winter,75,8.4,10,'#ffd75f',.46)
for(let x of xs)for(let j=0;j<22;j++)bulbAt(winter,x-4.6+j*.433,3.18+.13*Math.cos(j*.85),-3,'#ffda76')
for(let [x,z,w,d] of [[47,16,30,14],[77,16,30,19],[47,-3,28,13],[-47,7,30,7]])part(x,.037,z,w,.024,d,'#e3edf2',cube,0,winter)
const flakes=new T.BufferGeometry(),snowData=new Float32Array(5400)
flakes.setAttribute('position',new T.BufferAttribute(snowData,3))
const flakeArt=document.createElement('canvas');flakeArt.width=flakeArt.height=32
{let c=flakeArt.getContext('2d'),g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,32,32)}
const flakeSkin=new T.PointsMaterial({color:'#fffdf8',size:.13,map:new T.CanvasTexture(flakeArt),transparent:true,depthWrite:false})
flakeSkin.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\n gl_PointSize=min(gl_PointSize,scale*.011);if(-mvPosition.z<2.2)gl_Position=vec4(2.,2.,2.,1.);')}
const snow=new T.Points(flakes,flakeSkin)
snow.frustumCulled=false;town.add(snow)
let activeSeason=-1
const canopies=[]
function seasonSettings(){
 return '<p>Season</p>'+['Spring','Summer','Autumn','Winter'].map((label,k)=>btn(label,'s.season='+k+';closeUI()',s.season===k?'gold':'')).join('')+
 '<p>Ambient sound　<input aria-label="Volume" type="range" min="0" max="0.8" step=".01" value="'+s.volume+'" oninput="s.volume=+this.value;setVolume();save()"></p>'
}
function seasons(t){
 if(activeSeason!==s.season){
  activeSeason=s.season;dressStands();winter.visible=s.season===3
  let colors=[['#71a650','#a1bd52','#60923f'],null,['#c96825','#e29636','#a6442d'],['#dce8e6','#b3cacf','#edf2ed']][activeSeason]
  for(let mesh of canopies){
   if(colors)mesh.tints.forEach((tint,j)=>mesh.setColorAt(j,new T.Color(colors[tint])))
   else mesh.instanceColor.array.set(mesh.summer)
   mesh.instanceColor.needsUpdate=true
  }
 }
 snow.visible=s.weather===4||winter.visible&&s.weather===3&&Math.floor(t/40)%4===2
 if(snow.visible){
  drizzle.visible=false
  for(let i=0;i<1800;i++)snowData.set([s.x+(i*13.9)%38-19+Math.sin(t+i),17-(i*4.778+t*2.25)%17,s.z+(i*7.112)%40-20],i*3)
  flakes.attributes.position.needsUpdate=true
  $('clock').textContent=$('clock').textContent.split('/')[0]+'/ Snow'
 }
 if(winter.visible)festive.forEach((b,i)=>b.scale.setScalar(.91+.21*Math.sin(t*2+i)))
}
function extraFree(x,z){
 if((s.season===3&&Math.hypot(x-75,z-10)<3.11||marketX.some(u=>Math.abs(x-u)<2.94&&Math.abs(z+1)<1.87)))return false
 return true
}
function stall(i){
 let list=stallMenus[s.season]
 foodMenu(list[i]+' stand',[list[i],list[(i+1)%3]])
}
// Cabin cruiser. Local +X faces the bow.
const yacht=model(town,18,0,33),yachtHome=new T.Vector3(18,0,33)
{
 const b=yacht.put
 b(0,-.06,0,9.2,1.87,3.38,cream,forms.hull)
 b(0,.14,0,9.24,.72,3.44,navy,forms.hull)
 b(-.44,.52,0,6.71,.32,2.91,'#c6935e',forms.tailored)
 b(-.23,.98,0,4.68,.91,2.36,cream,forms.cushion)
 b(.07,1.6,0,3.73,.78,2.29,'#244859',forms.cushion)
 b(.07,2,0,4.1,.2,2.59,cream,forms.tailored)
 b(-.48,2.39,0,.14,.81,.14,navy)
 b(-.48,2.8,0,.24,.14,1.11,cream)
 b(-3.54,.81,0,.55,.52,2.31,'#d0b186',forms.cushion)
 for(let side of [-1,1]){
  for(let j=0;j<5;j++)b(-2+j*.8,.89,side*1.17,.43,.19,.09,glass,forms.tailored)
  for(let j=0;j<4;j++)b(-1.48+j,1.57,side*1.12,.09,.71,.1,cream)
  for(let j=0;j<7;j++)b(-3.43+j, .88,side*1.39,.048,.65,.05,iron)
  b(-.43,1.21,side*1.39,6.1,.049,.05,cream)
  b(-2.49,.79,side*.91,1.31,.34,.66,'#dbac71',forms.cushion)
  b(.21,2.16,side*.96,.23,.23,.23,side<0?'#ee6543':'#6fd887',ball)
 }
}
let sailing=false,boatAngle=Math.PI,sailSpeed=0
const buoyRun=[[6,37],[-14,44],[-35,37]].map(([x,z],j)=>{
 let g=model(town,x,0,z);g.put(0,.08,0,1.1,1.38,1.1,yellow,cyl);g.put(0,1,0,.12,1.9,.12,iron)
 let label=group(g);sign(0,2,0,1.55,1.02,'0'+(j+1),navy,cream,label);g.label=label
 return g
})
function stopYacht(){
 if(taxiTrip)return endTaxi(false)
 sailing=false;sailSpeed=0;s.x=24;s.z=35;first=false
 yacht.position.copy(yachtHome);yacht.rotation.y=-Math.PI/2
 $('jump').textContent='Jump ↑';$('pov').textContent='First person'
}
function returnYacht(){stopYacht();overlook(24,35,1.57,.22)}
function boardYacht(){
 resetView();s.room=-1;first=false;sailing=true;boatAngle=yaw=Math.PI;tilt=.27;sailSpeed=0;s.x=18;s.z=33
 $('pov').textContent='Centre view';$('jump').textContent='Brake'
 closeUI();msg(hint('W / S throttle · A / D turn · Space brake · E return to dock','Joystick sails and steers · Brake stops · Tap the gold button to return'))
}
function pilot(dt,x,z){
 if(taxiTrip)return taxiTick(dt)
 let turn=-x*dt*1.39
 boatAngle+=turn;yaw+=turn
 sailSpeed=T.MathUtils.clamp(sailSpeed-z*dt*6,-5,13)
 if(!z)sailSpeed*=Math.exp(-dt*.82)
 if(keys[' '])sailSpeed=0
 let u=s.x-Math.sin(boatAngle)*sailSpeed*dt,v=s.z-Math.cos(boatAngle)*sailSpeed*dt
 if(u< -72||u>87||v<31.2||v>57||Math.abs(u-24)<3.4&&v<41.6||boats.some(g=>{let d=Math.hypot(g.position.x-u,g.position.z-v);return d<5.1&&d<Math.hypot(g.position.x-s.x,g.position.z-s.z)}))sailSpeed=0
 else{s.x=u;s.z=v}
 yacht.position.set(s.x,0,s.z);yacht.rotation.y=boatAngle+Math.PI/2
 let mission=s.stats[4]
 if(mission.stage===2){
  let next=buoyRun[mission.buoys||0]
  if(next&&distance(next.position.x,next.position.z)<4.9){
   mission.buoys=(mission.buoys||0)+1;save()
   if(mission.buoys===3){stopYacht();finish(4)}
   else msg('Buoy cleared! '+mission.buoys+' / 3')
  }
 }
}
const geese=[]
for(let i=0;i<8;i++){
 let g=model(town,0,0,0),b=g.put
 geese.push(g)
 b(0,.2,0,.48,.49,.87,'#796a52',forms.canopy);b(0,.31,-.06,.4,.27,.71,'#514841',ball)
 b(0,.52,.29,.15,.59,.16,'#20292b',cyl);b(0,.8,.34,.24,.22,.32,iron,forms.cushion)
 b(0,.767,.36,.254,.088,.134,cream,forms.tailored);b(0,.811,.55,.141,.07,.19,'#191e20')
 for(let a of [-1,1])b(a*.083,.84,.427,.036,.042,.026,'#f6c86b')
}
function animateLake(t){
 if(!sailing)yacht.rotation.y=-Math.PI/2
 yacht.position.y=.083*Math.sin(t*1.21);yacht.rotation.z=.023*Math.sin(t*1.7)
 for(let [i,g] of boats.entries())if(i===5||i===12||i===7){
  let a=t*(i===7?.083:.051)+i*2
  let rx=i===7?11:24,rz=i===7?3:2.4
  g.position.x=(i===7?-55:i===5?-7:55)+rx*Math.cos(a)
  g.position.z=(i===7?27:i===5?51:46)+rz*Math.sin(a)
  g.rotation.y=Math.atan2(-rz*Math.cos(a),-rx*Math.sin(a))
 }
 geese.forEach((g,i)=>{
  let a=t*.24+i*.23
  g.position.set((i<5?10:49)+5*Math.sin(a),-.51+.05*Math.sin(t*2+i),30+i%3*.73+Math.cos(a)*1.51)
  g.rotation.y=Math.atan2(5*Math.cos(a),-1.51*Math.sin(a))
 })
 buoyRun.forEach((g,j)=>{
  g.visible=s.stats[4].stage===2&&j>=(s.stats[4].buoys||0)
  g.position.y=Math.sin(t*2+j)*.09;g.label.quaternion.copy(cam.quaternion)
 })
 if(sailing&&!taxiTrip&&s.stats[4].stage===2){
  let n=s.stats[4].buoys||0,g=buoyRun[n]
  let dx=g.position.x-s.x,dz=g.position.z-s.z,angle=Math.atan2(-dx,-dz)-boatAngle
  $('track').innerHTML='<small>Buoy '+(n+1)+' / 3</small>'+ (Math.cos(angle)>.957?'Straight':Math.sin(angle)>0?'Turn left':'Turn right')+' · '+Math.round(Math.hypot(dx,dz))+' m'
 }
}
// People use the marked crossings. An officer approaches after a moving violation.
const crossingPeople=crossings.map((x,i)=>{
 let g=person(town,['#518594','#bf7139','#904374','#aa5260'][i],wood,'#edb98c',i+1,i===1,false,{accessory:i})
 g.position.set(x,-.01,-12);g.scale.setScalar(.84);g.localId=23+i%2;g.hop=0;return g
})
const officer=person(town,'#223b57',iron,'#bd8152',0,true,false,{accessory:1})
part(.2,1.15,.288,.11,.15,.025,yellow,cube,0,officer.body)
part(0,.87,.47,.21,.13,.06,yellow,cube,0,officer.head)
officer.position.set(-20,0,-12.42)
let incident=null,grace=0,overLimit=0
function report(reason){
 if(grace>0&&!incident)return
 if(!incident){
  incident={reasons:new Set(),age:0};officer.position.set(s.x-heading*7,0,-12.14);cue('siren')
  $('pursuit').hidden=false
 }
 incident.reasons.add(reason)
}
function checkTraffic(dt,dir,travel){
 if(!driving)return
 overLimit=Math.abs(throttle)>11.12?overLimit+dt:0
 if(overLimit>1.15)report('Speeding in a 40 km/h zone')
 for(let x of crossings){
  let delta=(x-s.x)*dir-3.68
  if(signal===0&&delta>=0&&delta<travel)report('Running a red light')
 }
 for(let p of crossingPeople){
  if(!p.hop&&Math.abs(p.position.x-s.x)<2.16&&Math.abs(p.position.z-s.z)<1.22&&Math.abs(throttle)>1){
   p.hop=1;report('Hitting a pedestrian at a crossing');throttle*=.38
  }
 }
}
function patrol(t,dt){
 let phase=t%17
 grace=Math.max(0,grace-dt)
 crossingPeople.forEach((p,i)=>{
  let a=T.MathUtils.clamp((phase-12.12)/4.68,0,1),south=(Math.floor(t/17)+i)%2
  let z=-12.1-9.88*(south?1-a:a)
  p.hop=Math.max(0,p.hop-dt)
  p.position.set(crossings[i]+Math.sin(Math.PI*p.hop)*1.75,Math.sin(Math.PI*p.hop)*.55,z)
  p.rotation.z=Math.sin(Math.PI*p.hop)*.98;p.rotation.y=south?0:Math.PI
 })
 if(!incident){
  let a=t*.16
  officer.position.set(-12+14*Math.sin(a),0,-12.33+.18*Math.cos(a))
  officer.rotation.y=Math.atan2(14*Math.cos(a),-.18*Math.sin(a))
  return
 }
 incident.age+=dt
 if(sailing||liftMode||Math.abs(s.z+17)>11){policeChat();return}
 let moving=driving&&Math.abs(throttle)>1
 if(moving&&incident.age>4.5){throttle*=Math.exp(-dt*3.5)}
 let destX=s.x+(moving?-heading*2.8:1.17),destZ=s.z+(moving?2.6:1.72)
 let dx=destX-officer.position.x,dz=destZ-officer.position.z,d=Math.hypot(dx,dz)
 let step=Math.min(1,dt*(moving?Math.max(6.5,Math.abs(throttle)+1):6)/Math.max(.01,d))
 officer.position.x+=dx*step;officer.position.z+=dz*step
 officer.rotation.y=Math.atan2(s.x-officer.position.x,s.z-officer.position.z)
 if(moving&&incident.age>5.5){parkCar();return}
 if(!moving&&d<.42){
  if(driving){parkCar();return}
  policeChat()
 }
}
function policeChat(){
 let reasons=incident?[...incident.reasons].join(' · '):''
 if(incident){s.warnings=(s.warnings||0)+1;grace=8;overLimit=0;incident=null}
 pop('Officer Patel','<p>'+(reasons||'Keep an eye on the crossings. The speed limit here is 40 km/h.')+'</p><p>'+(reasons?'I’ve logged a warning. Please slow down, stop for red lights and give people room to cross.':'Enjoy your time on the waterfront.')+'</p>'+btn('Understood','closeUI()','gold')+btn('Ask about crossings','crossingAdvice()'),'Queens Quay · '+(s.warnings||0)+(s.warnings===1?' warning':' warnings'))
 save()
}
function crossingAdvice(){pop('Crosswalks','People cross when the traffic light turns red. '+hint('Brake with Space. Press E to pull over on the sidewalk.','Tap Brake to stop. Tap Park to pull over on the sidewalk.')+'<p>'+btn('Got it','closeUI()')+'</p>','Officer Patel')}
gossip.push('I just tied the last bouquet.','Want to try a new colour scheme?','The marina radio is busy today.','We’re marking the course with gold buoys.','I’m headed across to the ferry.','Have you tried the little bakery yet?')
function socialOptions(id){
 let verb=['Walk together','Sketch together','Trade a tip','Take a picture','Ask for directions','Race to the pier','Check the ferry','Swap stories','Take a picture','Compare orders','Trade a tip','Coffee break','Swap stories','Sketch together','Trade a tip','Watch geese','Find a squirrel','Talk sculpture','Sketch together','Pick flowers','Compare colours','Ask about boats','Plan a sailing trip','Crossing advice','Ask for directions'][id]
 return btn(verb,'activity('+id+')','gold')+btn('Ask about today','localTip('+id+')')+btn('Wave','if(chatOpen())toggleChat(false);if(openUI())closeUI();gesture(1)')
}
function activity(id){
 if(chatOpen())toggleChat(false)
 let name=localNames[id]
 if(id===0){s.friend=!s.friend;closeUI();return msg(s.friend?'Sam joined your walk.':'Sam is taking a break.')}
 if([1,13,18,19,20,11,9].includes(id))return joinActivity(id)
 if(id===23)return crossingAdvice()
 if(id===3||id===8)return snap('With '+name)
 if(id===5){closeUI();raceDeadline=elapsed+24;return msg('Race west to the long wooden pier. Follow the gold marker!')}
 if(id===7||id===12)return pop('A local story','<p>'+['I once took the last ferry just to see the city lights turn on.','We watched a gull steal an entire bagel from the bench.','That print in the gallery shows the day my sister learned to sail.'][(s.visitsByLocal[id]||1)%3]+'</p>'+btn('Tell another','converse('+id+')'),name)
 let tours={2:1,4:0,6:3,10:0,14:2,15:4,16:5,17:6,21:7,22:7,24:0}
 let place=[['Bakery',0,2,0],['Jazz café',-14,2,0],['Studio',14,2,0],['Water taxi',-5,4,1.95],['Geese',10,25,Math.PI],['Squirrels',38,13,0],['Sundial',5,18,Math.PI],['Marina',24,34,1.57]][tours[id]||0]
 pop(name,'<p>Let me show you my favourite spot.</p>'+btn('Visit '+place[0],'overlook('+place.slice(1).join(',')+',.18)','gold')+btn('Stay here','closeUI()'),'Local guide')
}
let raceDeadline=0
function extraInteractions(){
 if(sailing||liftMode||driving||seat)return
 const offer=(text,fn)=>{near=text;action=fn}
 if(s.room>=0){
  if(near.startsWith('Chat with'))return
  if(Math.abs(s.x)>3.58&&s.z>1.8&&s.z<4.8){
   let j=Math.min(2,Math.round((s.z-.22)/2.24))+(s.x>0?3:0)
   offer('View '+printTitles[s.room][j],()=>inspectPrint(j))
  }
  return
 }
 if(distance(75,10)<4.6&&s.season===3)return offer('Christmas tree',()=>pop('Under the lights','<p>Winter keepsakes · '+Object.keys(s.souvenirs||{}).length+' / 3</p>'+btn('See the lights at night','s.time=2;closeUI()','gold')+btn('Visit the stalls','overlook(70,6,-.29,.16)')))
 if(distance(-46,-58)<3.2)return offer('Ride CN Tower elevator',takeLift)
 if(onDock(s.x,s.z)&&s.x>0)return s.z>36.25?offer('Board water taxi',()=>taxiMenu(2)):offer('Board yacht',boardYacht)
 if(distance(officer.position.x,officer.position.z)<1.65)return offer('Talk to Officer Patel',policeChat)
 let p=crossingPeople.find(g=>distance(g.position.x,g.position.z)<1.35)
 if(p)return offer('Chat with '+localNames[p.localId],()=>localChat(localNames[p.localId],p.localId))
 for(let [i,x] of marketX.entries())if(distance(x,1)<2.9)return offer('Browse stall',()=>stall(i))
 for(let j=0;j<4;j++)if(s.stats[j].stage===2&&distance(...stops[j])<2.15)return offer('Finish '+names[j],()=>finish(j))
 if(distance(5,22)<2.5)return offer('Read plaque',()=>pop('Sundial Folly','A split sphere frames the changing light beside the lake. Try a sunset view.<p>'+btn('Sunset','s.time=1;closeUI()')+'</p>','Harbour Square Park'))
 if(near==='Open map'){
  let furry=animals.find(a=>!a.duck&&distance(a.g.position.x,a.g.position.z)<1.86)
  if(furry)return offer('Watch squirrel',()=>{furry.g.rotation.y=Math.atan2(s.x-furry.g.position.x,s.z-furry.g.position.z);msg('A red squirrel pauses with a seed between its paws.')})
  if(geese.some(g=>distance(g.position.x,g.position.z)<6.8))return offer('Watch geese',()=>pop('Canada geese','<p>Look for their long black necks and the white patch under each cheek.</p>'+btn('Record sighting','s.geeseSeen=true;closeUI();msg("Canada goose added to your journal")','gold'),'Shoreline field notes'))
 }
 const stop=taxiStops.findIndex(([name,x,z])=>distance(x,z)<2.24)
 if(stop>=0&&(near==='Open map'||stop===0))return offer('Board water taxi',()=>taxiMenu(stop))

}
function inspectPrint(j){
 const g=group();hangPrint(g,0,s.room,j)
 const src=g.children[0].material.map.image.toDataURL()
 pop(printTitles[s.room][j],'<img style="display:block;width:75%;margin:auto;border-radius:12px" src="'+src+'">',shops[s.room])
 for(let m of g.children){m.material.map.dispose();m.material.dispose();m.geometry.dispose()}
 scene.remove(g)
}
const ambient=$('ambience')
let audioContext,engine,engineGain
function setVolume(){
 ambient.muted=!!s.muted;mixLife();ambient.volume=Math.min(1,s.volume*(s.room<0?1.65:.6))
 if(engineGain)engineGain.gain.setTargetAtTime((s.muted?0:s.volume)*(sailing?.074:driving?.055:0),audioContext.currentTime,.18)
}
function unlockSounds(){
 if($('homeScreen').open)return
 if(!audioContext&&window.AudioContext){
  audioContext=new AudioContext()
  engine=audioContext.createOscillator();engine.type='triangle'
  engineGain=audioContext.createGain();engineGain.gain.value=0
  engine.connect(engineGain).connect(audioContext.destination);engine.start()
 }
 if(audioContext?.state==='suspended')audioContext.resume()
 setVolume();if(ambient.paused)ambient.play().catch(()=>{})
}
addEventListener('keydown',unlockSounds);addEventListener('pointerdown',unlockSounds)
document.addEventListener('visibilitychange',()=>{if(document.hidden){ambient.pause();for(let a of soundscape)a.pause();audioContext?.suspend()}})
function exploreFrame(t,dt){
 seasons(t);setVolume()
 if(engine)engine.frequency.setTargetAtTime(50+Math.abs(sailing?sailSpeed:throttle)*5,audioContext.currentTime,.08)
 if(inside.visible)return
 animateLake(t);patrol(t,dt)
 cab.visible=!liftMode;cab.position.y=1+(deckY-2)*(.5+.5*Math.sin(t*.21))
 if(raceDeadline){
  if(distance(-27,16)<2.2){raceDeadline=0;update();msg('You beat Em to the dock!')}
  else if(t>raceDeadline){raceDeadline=0;update();msg('Em got there first. Ask for a rematch!')}
  else $('track').textContent='West dock · '+Math.ceil(raceDeadline-t)+'s'
 }
}
for(let [i,g] of movers.entries()){
 const b=g.put
 if(!i){
  for(let side of [-1,1]){
   for(let j=-6;j<=6;j+=2){
    b(j,1.81,side*1.21,.26,.29,.06,pick(['#b77543','#ebbf93','#935c43']),forms.tailored)
    b(j,1.99,side*1.21,.31,.12,.064,iron)
   }
   b(side*7.48,1.98,0,.15,1.13,2.18,navy)
   b(side*7.56,2,0,.1,1.04,.08,cream)
   for(let a of [-1,1])b(side*7.53,.92,a*.75,.12,.26,.32,cream)
  }
 }else{
  for(let side of [-1,1]){
   for(let x of [-.13,.94])b(x,.89,side*.916,.24,.043,.03,cream)
   b(.4,.58,side*.92,1.58,.057,.04,iron)
   b(side*2.062,.46,0,.13,.12,1.66,navy)
  }
 }
}
for(let i of [3,4]){
 let g=rooms[i]
 for(let j=0;j<6;j++){
  let x=1.25+j*.37
  if(i===3){
   part(x,1.61,-.4,.31,.42,.32,wood,cyl,0,g)
   for(let k=0;k<6;k++)part(x+rand()*.31-.15,1.91+rand()*.34,-.4+rand()*.3,.21,.26,.21,pick([cream,'#ed906f','#949340','#ae4771']),ball,0,g)
  }else{
   part(x,1.65,-.4,.26,.58,.27,j%2?navy:yellow,cyl,0,g)
   part(x,1.91,-.4,.28,.086,.28,cream,cyl,0,g)
  }
 }
 if(i===4)for(let side of [-1,1])part(side*4.66,3,-2.93,1,1,1,'#e3753f',new T.TorusGeometry(.82,.19,8,24),0,g)
}
bake()
function localTip(id){
 let tips=[
  ['The ferry crew just ordered six boxes. June could use a hand.','Try a latte before the afternoon set.','The shadows at the sundial are beautiful this morning.'],
  ['The marina lights are coming on. Look across from the west dock.','Mira likes painting this light. Have you seen her postcard?','This is the best time for the observation deck.'],
  ['At night I take the lit path along the water.','The last ferry went by a minute ago.','The CN Tower is still open for visitors.']
 ]
 const hr=parseInt($('clock').textContent),n=s.visitsByLocal[id]||0
 let context=s.season===3?' The winter market is east of the park.':s.weather===2?' I hope you brought a raincoat.':''
 pop(localNames[id],'<p>'+tips[hr>=20||hr<6?2:hr>=16?1:0][(id+n)%3]+context+'</p>'+btn('Back','converse('+id+')')+btn('See the map','atlas()'))
}

// Conversations remember topics and rotate through the local's interests.
const interests=[
 ['Have you noticed the rooftops from the tower?','I like starting our walks at the bakery.'],
 ['I keep running out of blue paint.','Drawing a moving sail is harder than it looks.'],
 ['The drummer drinks espresso before every show.','We play outside whenever the weather holds.'],
 ['A gull flew right through my shot. Best picture today.','I wake up early for that light on the glass.'],
 ['I take the long way home along the water.','I counted three geese tucked in behind one boat.'],
 ['The west pier is my finish line.','I usually warm up by the studio windows.'],
 ['See those black bumpers? They keep the hull off the dock.','I’d rather take the boat than sit in traffic.'],
 ['My bookmark fell through the boards yesterday.','I’m at the part where the captain finds a map.'],
 ['Try framing the tower between the streetlights.','I like taking portraits by the shop windows.']
]
function nextLine(id,n){
 let subject=interests[id]||[
  ['I’m choosing a present for a friend.','Have you seen the lettering above this door?'],
  ['The market vendors always know the best shortcuts.','I’m collecting a postcard from every stop.'],
  ['I come here when I need a quiet moment.','That view is worth the trip alone.']
 ][id%3]
 let topic=[gossip[id],subject[0],subject[1],...gossip.slice(0,9).filter((_,k)=>k!==id).map((v,k)=>['I overheard this on the boardwalk — “','Someone on the ferry told me, “','My neighbour said, “'][(id+k)%3]+v+'”')]
 let i=n%topic.length
 return i<3?topic[i]:topic[3+(i-3+id)%(topic.length-3)]
}
function joinActivity(id){
 let i=[1,13,18].includes(id)?2:[19,20].includes(id)?3:id===11?1:0
 go(i);talk(i)
}

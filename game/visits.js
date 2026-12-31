// The observation level is a walkable annulus around the elevator core.
const pod=model(town,-46,deckY,-64),levelPeople=[],cabPeople=[]
// Round concrete core, three buttresses, glass elevator channels and the two observation levels.
const spire=model(town,-46,0,-64),exteriorFins=group(spire)
function towerSection(bottom,top,r1,r2,color){
 const geo=new T.CylinderGeometry(r2,r1,1,64)
 spire.put(0,(top+bottom)/2,0,1,top-bottom,1,color,geo)
}
{
 const concrete='#d6cfc2',rim='#eee6d7'
 towerSection(0,deckY-1,2.45,1.39,concrete)
 for(let j=0;j<3;j++){
  let side=model(spire,0,0,0);side.rotation.y=j*2*Math.PI/3
  for(let a of [-1,1]){
   part(a*1.34,(deckY-2)/2,1.51,.51,deckY-2,1.43,rim,cube,0,side,a*.009)
   side.put(a*.59,(deckY-2)/2,2.47,.08,deckY-2,.095,iron)
  }
  side.put(0,(deckY-2)/2,2.36,1.3,deckY-2,.14,'#416070')
  for(let y=1;y<deckY-2;y+=1.64)side.put(0,y,2.455,1.22,.057,.04,'#a6bac1')
  const fin=new T.CylinderGeometry(.76,2.28,1,3)
  side.put(0,(deckY-3)/2,-1.77,1,deckY-3,1,concrete,fin)
 }
 towerSection(deckY-5,deckY-2.1,2.56,6.75,concrete)
 towerSection(deckY-2.1,deckY-1.8,6.8,6.93,'#b53d37')
 towerSection(deckY-1.8,deckY-.51,6.93,7.91,'#425869')
 towerSection(deckY+4.25,deckY+5.6,7.18,4.65,concrete)
 towerSection(deckY+5.6,deckY+6.12,4.69,4.15,iron)
 towerSection(deckY+6,upperY,1.84,1.16,rim)
 towerSection(upperY-1.35,upperY-.29,1.18,2.33,concrete)
 towerSection(upperY-.29,upperY+.66,2.33,2.29,iron)
 towerSection(upperY+.66,upperY+1.39,2.34,1.08,rim)
 towerSection(upperY+1.39,upperY+9,1.03,.7,rim)
 for(let j=0;j<14;j++){
  let dy=(towerHeight-upperY-9)/14,r=j<5?.53:j<10?.34:.19
  towerSection(upperY+9+j*dy,upperY+9+(j+1)*dy,r,r,j%2?'#bc302b':rim)
 }
 for(let j=0;j<48;j++){
  let ring=model(exteriorFins,0,0,0);ring.rotation.y=(j+.5)*Math.PI/24
  ring.put(0,deckY+1.74,7.82,.061,3.87,.097,'#8c9899')
  ring.put(0,deckY-1.19,7.39,.075,1.29,.12,'#a4a59a')
 }
 for(let y of [.04,3.28,3.6])spire.put(0,deckY+y,0,1,1,1,y===3.28?'#b72f25':rim,new T.TorusGeometry(7.88,.079,6,80).rotateX(Math.PI/2))
}
// Opaque outer faces seal sight lines through the pod. Inside, back-face culling
// leaves an uninterrupted panorama through the glass.
const outerGlass=new T.Mesh(new T.CylinderGeometry(7.775,7.775,3.77,96,1,true),new T.MeshStandardMaterial({color:'#315266',metalness:.18,roughness:.26}))
outerGlass.position.y=1.79;pod.add(outerGlass)
const skyMenu=['Latte','Croissant','Berry tart']
const onDeck=()=>liftMode&&liftDir===0
function guest(parent,name,x,z,angle,i){
 let g=person(parent,['#ab4947','#297066','#c18b43','#577395','#a9597a'][i%5],[iron,wood,'#e0b786'][i%3],['#d59464','#f6b986','#8c5037'][i%3],i%7,i%5===2,false,{accessory:i%6})
 g.scale.setScalar(.78+(i%3)*.035);g.position.set(x,0,z);g.rotation.y=angle;g.givenName=name
 return g
}
{
 let b=pod.put
 b(0,-.22,0,16,.42,16,'#e5c79e',cyl)
 b(0,-.53,0,15.7,.3,15.7,iron,cyl)
 b(0,3.84,0,16.4,.45,16.4,'#ddd6bf',cyl)
 b(0,4.15,0,15.3,.24,15.3,iron,cyl)
 b(0,4.36,0,12,.2,12,'#ccc9bd',cyl)
 b(0,1.88,0,7.23,3.75,7.23,'#35505a',cyl)
 b(0,1.26,3.66,2.05,2.56,.17,'#152e3a')
 for(let a of [-1,1])b(a*.47,1.24,3.77,.91,2.43,.07,'#bfbaa8')
 sign(0,2.92,3.83,2.82,.48,'↓  ELEVATORS',navy,cream,pod)
 for(let j=0;j<36;j++){
  let a=(j+.5)*Math.PI/18,cell=model(pod,0,0,0);cell.rotation.y=a
  let w=cell.put
  w(0,1.82,7.66,.057,3.65,.092,iron)
  w(0,.085,7.67,1.39,.17,.16,iron)
  w(0,3.39,7.67,1.39,.45,.16,navy)
  if(j!==0&&j!==35)w(0,.83,7.71,1.37,.054,.075,wood)
  w(0,3.55,5.61,.09,.14,3.91,'#ac855c')
  w(0,.006,5.68,.022,.014,3.86,'#b89772')
  if(j%2===0){
   let glow=new T.Mesh(new T.CylinderGeometry(.18,.2,.06,12),new T.MeshBasicMaterial({color:'#fff0bd'}))
   glow.position.set(.38,3.55,5.6);cell.add(glow)
  }
  if(j%6===0){
   let board=model(cell,0,0,7.38);board.rotation.y=Math.PI
   sign(0,3.09,0,1.85,.28,['LAKE ONTARIO','ISLAND AIRPORT','ROGERS CENTRE','DOWNTOWN','UNION STATION','TORONTO ISLANDS'][j/6],navy,cream,board)
  }
 }
 let bar=model(pod,0,0,-4.32);bar.rotation.y=Math.PI
 bar.put(0,.52,0,3.9,1,.83,wood);bar.put(0,1.07,0,4.08,.11,.94,cream)
 sign(0,2.48,.06,3.1,.42,'SKY CAFÉ',navy,cream,bar)
 sign(0,.57,.43,3,.53,'Coffee   •   Pastries',pineTone(),cream,bar)
 for(let j=0;j<3;j++){
  bar.put(.61+j*.34,1.29,.19,.24,.31,.24,j%2?cream:'#477268',cyl)
  bar.put(.61+j*.34,1.45,.19,.28,.04,.28,cream,cyl)
 }
 bar.put(1.3,1.45,-.13,.78,.68,.43,iron,forms.softEdge)
 bar.put(1.3,1.59,.11,.76,.22,.19,'#b7c7c6')
 for(let x of [1.13,1.48])bar.put(x,1.41,.17,.077,.18,.078,iron,cyl)
 bar.put(-1.41,1.16,.16,.85,.065,.46,cream,forms.cushion)
 for(let x of [-1.65,-1.4,-1.15])bar.put(x,1.26,.14,.23,.17,.33,'#d7954d',forms.cushion)
 sign(.99,2,-.49,1.56,.43,'LATTE  /  TEA','#305249',cream,bar)
 for(let a of [-1,1]){
  let x=5.46*a
  b(x,.52,0,.18,1,.18,iron,cyl);b(x,1,0,1.24,.12,1.24,wood,cyl)
  for(let v of [-1,1]){b(x,.36,v*.86,.13,.72,.13,iron,cyl);b(x,.72,v*.86,.66,.11,.61,'#b24c3b',forms.cushion)}
  b(x,1.2,0,.34,.3,.34,cream,cyl)
  for(let k=0;k<8;k++)b(x+rand()*.3-.15,1.43+rand()*.26,rand()*.26-.13,.27,.48,.22,'#53875e',ball)
 }
 for(let [i,[name,x,z,a]] of [['June',.27,-3.86,Math.PI],['Alex',-3.71,5.28,-.6],['Dani',4.75,4.28,.64],['Noah',-4.65,-4.25,1.42],['Rose',4.1,-4.62,2.43]].entries())levelPeople.push(guest(pod,name,x,z,a,i))
 levelPeople[0].position.y=.22
}
function pineTone(){return '#28574c'}
function deckFree(x,z){
 let u=x+46,v=z+64,r=Math.hypot(u,v)
 return r>4.04&&r<7.25&&!(Math.abs(u)<2.34&&v< -3.5&&v> -5.22)&&!(Math.abs(Math.abs(u)-5.46)<.89&&Math.abs(v)<1.48)
}
function deckAction(){
 let person=levelPeople.slice(1).find(g=>distance(-46+g.position.x,-64+g.position.z)<1.5)
 if(person)return ['Chat with '+person.givenName,()=>directChat(person.givenName)]
 if(distance(-46,-58.87)<2.16)return ['Ride down',descend]
 if(distance(-46,-69.63)<2.55)return ['Order at Sky Café',()=>foodMenu('Sky Café',skyMenu)]
 return ['Save skyline photo',()=>snap('CN Tower · 346 m')]
}
// Low-floor streetcar. Its open-sided glass cabin is also the ride interior.
const tram=movers[0],stopNames=['West Dock','Quay Flowers','Pier 6','Studio','Park','Market'],stopsX=[-60,-39,-7,21,51,80]
let aboard=false,stopIndex=2,nextIndex=3,tramDir=1,dwell=9,doorOpen=0,requestedStop=false
tram.clear();tram.position.set(stopsX[stopIndex],0,-14.54)
const panels=[],exchanging=[]
{
 let b=tram.put
 b(0,.34,0,15,.39,2.52,'#4b5357',forms.softEdge)
 b(0,.54,0,14.86,.06,2.46,'#82898a')
 b(0,2.94,0,15,.21,2.56,cream,forms.softEdge)
 for(let a of [-1,1]){
  b(a*7.37,1.74,0,.17,2.23,2.39,navy)
  b(a*7.52,1.05,0,.22,1.19,2.36,'#d84036',forms.tailored)
  b(a*7.64,1.23,0,.03,.12,2.03,cream)
  for(let k of [-1,1])b(a*7.68,.87,k*.73,.1,.22,.3,cream)
  b(0,2.72,1.23*a,14.97,.25,.12,'#d84036')
  b(0,2.67,.48*a,13,.047,.045,yellow)
  for(let x of [-6,-4,4,6])b(x,.34,a*1.1,.72,.72,.22,iron,wheel)
  for(let x of [-5.6,-2.38,2.4,5.6]){
   b(x,.83,a*.92,1.18,.23,.6,'#ac3437',forms.cushion)
   b(x,1.23,a*1.18,1.22,.8,.14,'#af3935',forms.cushion)
   b(x+.75,1.7,a*.71,.05,2.33,.05,yellow,cyl)
  }
 }
 for(let [x,w] of [[-4.18,6.59],[4.18,6.59]]){
  b(x,.85,1.22,w,.89,.11,'#db3d34')
  b(x,1.29,1.22,w,.18,.11,cream)
  b(x,3.13,0,4.64,.26,1.72,iron,forms.softEdge)
 }
 b(0,.85,-1.22,14.9,.96,.11,'#d33d35')
 for(let k=-7;k<=7;k++)for(let a of [-1,1])if(k||a<0)b(k,2.01,a*1.23,.083,1.43,.1,navy)
 for(let a of [-1,1]){
  let pane=model(tram,0,0,1.28);panels.push(pane)
  pane.put(0,1.56,0,.84,2.06,.074,navy)
  pane.put(0,1.77,.047,.67,1.4,.042,glass)
  pane.put(0,.66,.061,.76,.088,.04,yellow)
  part(a*.56,4.52,0,.07,3.16,.08,iron,cube,0,tram,a*.38)
 }
 b(0,5.98,0,2.58,.078,.1,iron)
 sign(-4.02,2.24,1.31,3.31,.54,'509  HARBOURFRONT',iron,yellow,tram)
 for(let a of [-1,1]){
  let board=model(tram,0,0,0);board.rotation.y=a*Math.PI/2
  sign(0,2.28,-5.98,1.84,.36,'509  •  QUEENS QUAY',iron,yellow,board)
 }
 for(let [i,x] of [-5.6,-2.39,2.4,5.6].entries()){
  let g=guest(tram,['Will','Casey','Jo','Ellis'][i],x,-.86,0,i)
  g.position.y=.416;g.sitting=true
  cabPeople.push(g)
 }
 for(let i=0;i<2;i++)exchanging.push(guest(tram,['Mai','Rory'][i],0,0,0,i+3))
}
for(let [i,x] of stopsX.entries()){
 part(x+2.8,1.65,-12.7,.083,3.35,.083,navy,cyl)
 sign(x+2.8,3,-12.58,3.05,.59,'509 · '+stopNames[i],'#ac3434')
 for(let j=-4;j<=4;j++)part(x+j*.45,.032,-12.79,.39,.028,.19,yellow)
}
function streetcarTick(dt,t){
 if(dwell>0){
  dwell=Math.max(0,dwell-dt)
  if(dwell===0&&aboard&&requestedStop){leaveTram();return}
 }else{
  let goal=stopsX[nextIndex],dx=goal-tram.position.x
  let gap=lightStop(tram.position.x,tramDir,7.55)
  let walking=!aboard&&!driving&&Math.abs(s.z+14.54)<1.65
  if(walking&&(s.x-tram.position.x)*tramDir>0)gap=Math.min(gap,Math.max(0,Math.abs(s.x-tram.position.x)-8.02))
  tram.position.x+=tramDir*Math.min(gap,Math.abs(dx),dt*Math.min(7.6,1.5+Math.abs(dx)*1.6))
  if(Math.abs(tram.position.x-goal)<.02){
   stopIndex=nextIndex;if(stopIndex===5||!stopIndex)tramDir*=-1
   nextIndex+=tramDir;dwell=6
   if(aboard){cue('lift');if(requestedStop){leaveTram();return}}
  }
 }
 doorOpen=T.MathUtils.lerp(doorOpen,dwell>.55?1:0,Math.min(1,dt*8))
 panels.forEach((g,i)=>g.position.x=(i?1:-1)*(.43+.82*doorOpen))
 exchanging.forEach((g,i)=>{
  let phase=T.MathUtils.clamp((6-dwell-i*1.95-.38)/1.84,0,1)
  g.visible=dwell>1&&dwell<5.82
  let u=i?1-phase:phase
  g.position.set((i?1:-1)*(.21+1.66*u),.56*(1-u),.11+u*2.85)
  g.rotation.y=i?Math.PI+.51:-.51
 })
 if(aboard){s.x=tram.position.x+.97;s.z=tram.position.z}
}
function boardTram(i){
 resetView();s.room=-1
 stopIndex=i;tramDir=i===5?-1:1;nextIndex=i+tramDir
 tram.position.x=stopsX[i];dwell=6;aboard=true;requestedStop=false
 $('pov').textContent='Face forward';s.x=tram.position.x+.97;s.z=-14.54;first=true;tilt=.055;yaw=-tramDir*Math.PI/2
 closeUI();cue('lift');msg(hint('509 · Drag to look around. Press E to request the next stop.','509 · Drag to look around. Tap the gold button to request the next stop.'))
}
function leaveTram(){
 aboard=false;requestedStop=false;s.x=tram.position.x;s.z=-12.5;first=false;tilt=.1;zoom=.55;yaw=-Math.PI/2;player.rotation.y=Math.PI/2
 $('pov').textContent='First person';recover();update();msg(stopNames[stopIndex])
}
function tramAction(){
 if(dwell>.55)return ['Get off · '+stopNames[stopIndex],leaveTram]
 return [requestedStop?'Stop requested':'Request stop · '+stopNames[nextIndex],()=>{requestedStop=true;cue('chat')}]
}
function stopAction(){
 if(aboard||liftMode||sailing||driving||s.room>=0)return
 let i=stopsX.findIndex(x=>distance(x,-12.46)<2.46)
 if(i>=0){near=(Math.abs(tram.position.x-stopsX[i])<.25&&dwell?'Board':'Wait & board')+' 509 · '+stopNames[i];action=()=>boardTram(i)}
}
bake()

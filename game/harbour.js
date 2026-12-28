// Movable models use local coordinates so their details follow the hull or chassis.
function model(parent,x,y,z){
 const g=group(parent);g.position.set(x,y,z)
 g.put=(x,y,z,w,h,d,c,shape=cube,angle=0)=>part(x,y,z,w,h,d,c,shape,angle,g)
 return g
}
const wheel=new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2)
function driver(g,i){
 let tone=['#bc7752','#f4b681','#955533'][i%3]
 for(let a of [-1,1]){
  g.put(-.45,1.23,a*.848,.34,.34,.073,tone,forms.tailored)
  g.put(-.41,1.38,a*.86,.38,.12,.09,iron,forms.tailored)
  g.put(-.54,1.25,a*.897,.046,.055,.025,iron)
  g.put(-.43,1.04,a*.85,.5,.14,.09,tones[i%3])
 }
}
const traffic=['#d83334','#ecac28','#36658a','#f6eee0','#527663','#b43942']
traffic.forEach((color,i)=>{
 let g=model(town,0,0,i?-19:-15),b=g.put
 movers.push(g)
 if(!i){
  for(let x of [-5,0,5]){
   b(x,1.52,0,4.86,2.54,2.32,cream)
   b(x,.75,0,4.92,.93,2.37,color)
   b(x,2,0,4.94,1.12,2.38,iron)
   for(let k=-2;k<=2;k++)b(x+k*.92,2,0,.82,.93,2.4,glass)
   b(x,2.79,0,4.96,.19,2.45,color)
   b(x,3,0,2.76,.28,1.5,'#727d83')
   for(let j of [-1,1])b(x+1+j*.39,1.4,1.22,.71,2.05,.09,iron)
  }
  for(let x of [-2.5,2.5])b(x,1.48,0,.27,2.45,2.3,iron)
  for(let a of [-1,1])part(a*.64,4.47,0,.09,3.41,.11,iron,cube,0,g,a*.4)
  b(0,5.94,0,2.7,.08,.12,iron)
  sign(-4.9,2.03,1.24,3.5,.63,'509  HARBOURFRONT',iron,'#ffcb56',g)
 }else{
  let suv=i%2===0,h=suv?1.54:1.35
  b(0,.68,0,4.15,.74,1.83,color,forms.cushion);b(.14,1.13,0,2.6,.62,1.7,glass,forms.cushion);driver(g,i)
  b(.2,h,0,2.48,.14,1.78,color,forms.tailored)
  for(let x of [-1.1,.18,1.39])b(x,1.19,0,.105,.59,1.78,color)
  for(let a of [-1,1]){
   b(-2.05,.78,a*.62,.14,.23,.45,cream);b(2.06,.8,a*.69,.15,.28,.39,'#ff493d')
   b(-.89,1.13,a*.98,.3,.18,.21,color)
  }
  b(-2.09,.54,0,.08,.21,.82,iron)
  if(i===1)b(0,1.68,0,.69,.29,.46,cream)
 }
 for(let x of i?[-1.34,1.34]:[-6,-4,4,6]){
  b(x,.4,0,.81,.81,i?1.92:2.4,iron,wheel)
  b(x,.4,0,.45,.45,i?1.95:2.44,'#a8bbc1',wheel)
 }
})
// The west slip opens onto Lake Ontario.
const taxi=model(town,-10,0,7),yellow='#ffb51f',navy='#183545'
{
 let b=taxi.put
 for(let i=0;i<16;i++){
  let w=2.52-Math.max(0,5-i)*.34,z=i*.38-2.85
  b(0,-.06,z,w,.9,.4,yellow);b(0,.28,z,w+.08,.16,.41,navy)
  b(0,.39,z,w,.07,.39,cream)
 }
 b(0,.46,.41,2.22,.13,4.14,'#956a4c')
 for(let j=-4;j<=4;j++)b(j*.235,.54,.41,.22,.04,4.05,'#c99564')
 for(let a of [-1,1]){
  b(a*1.105,.741,.41,.117,.55,4.14,yellow)
  b(a*1.105,1.01,.41,.143,.064,4.21,navy)
  b(a*.59,.785,.98,.79,.22,.71,navy,forms.cushion)
  b(a*.59,1.08,1.31,.77,.71,.155,navy,forms.cushion)
  b(a*.59,.644,.98,.12,.34,.13,iron)
 }
 b(0,.76,-1.62,2.23,.53,.132,yellow)
 b(0,.72,2.46,2.23,.38,.132,yellow)
 b(-.53,1.025,-1.37,.88,.24,.55,navy)
 b(-.53,1.17,-1.35,.49,.07,.22,glass)
 b(-.53,1.12,-1.041,.19,.19,.04,cream,cyl)
 b(-.53,.79,-.37,.76,.23,.69,navy,forms.cushion)
 b(-.53,1.067,-.07,.74,.63,.121,navy,forms.cushion)
 for(let a of [-1,1]){
  for(let j=0;j<5;j++)b(a*1.13,1.72,-1.64+j*1.02,.085,1.59,.105,yellow)
  for(let j=0;j<12;j++)b(a*1.115,.76,-1.51+j*.34,.07,.145,.17,navy)
  for(let z of [-1.55,.5,2.46])b(a*1.31,.23,z,.23,.73,.24,cream,cyl)
  b(a*.81,.84,-1.75,.31,.18,.12,cream)
  b(a*.92,2.81,0,.19,.17,.19,a<0?'#53ec99':'#f54132',cyl)
  b(a*.52,.22,3.1,.69,.98,.59,navy)
  b(a*.52,.46,3.13,.71,.17,.62,'#748693')
 }
 b(0,1.73,-1.66,.075,1.53,.08,yellow);b(0,2.625,.41,2.52,.21,4.59,yellow)
 for(let z of [-1.64,-.62,.4,1.42,2.44])b(0,2.508,z,2.24,.09,.092,navy)
 for(let x of [-.8,.8])b(x,2.45,.39,.037,.037,3.98,cream)
 b(0,2.505,-.09,.27,.061,.7,cream,forms.cushion)
 b(-.53,1.23,-1.066,1,1,1,iron,new T.TorusGeometry(.195,.018,6,24))
 b(-.53,1.23,-1.065,.395,.044,.048,iron)
 b(-.53,1.17,-1.068,.045,.225,.046,iron)
 sign(0,2.334,-1.568,1.36,.246,'YORK  •  06',navy,cream,taxi)
 for(let side of [-1,1]){
  let sidePanel=model(taxi,side*1.243,2.624,.48)
  sidePanel.rotation.y=side*Math.PI/2
  sign(0,0,.031,2.65,.252,'TORONTO  •  WATER TAXI',navy,cream,sidePanel)
 }
 b(.57,2.777,1.64,1,1,1,'#d5492b',new T.TorusGeometry(.37,.091,8,28).rotateX(Math.PI/2))
 for(let a of [-1,1]){
  b(.57+.37*a,2.78,1.64,.2,.19,.113,cream)
  b(.57,2.78,1.64+.37*a,.113,.19,.2,cream)
 }
 b(0,3.12,1,.056,.98,.06,navy);b(0,3.46,1,.72,.16,.19,cream)
 b(0,2.87,-.88,1.13,.34,.47,navy)
 for(let j=0;j<8;j++)b((j-3.5)*.132,2.88,-1.13,.12,.22,.03,j%2?cream:yellow)
 for(let a of [-1,1])for(let j=0;j<5;j++)b(a*(.36+j*.21),.68,-2.85+j*.31,.054,.51,.06,navy)
}
const sail=new T.BufferGeometry()
sail.setAttribute('position',new T.Float32BufferAttribute([-1.9,0,0,0,0,0,0,3.9,0,0,3.9,0,0,0,0,-1.9,0,0],3));sail.computeVertexNormals()
const berths=[
 [-31,20,.13],[-24,18.7,.22],[-23,23.4,.25],[-30,25,.13],[-38,24,.18],
 [-6,43,-.8],[9,30,-.43],[19,22,-.41],[31,28,-.3],[27,24,-.37],
 [31,18,.55],[37,20,.59],[48,40,-.84]
]
for(let i=0;i<berths.length;i++){
 let [x,z,heading]=berths[i];if(x> -10)z+=15;let g=model(town,x,0,z),b=g.put
 g.rotation.y=heading;g.scale.setScalar(.8+rand()*.39)
 boats.push(g)
 b(0,-.08,0,5.9,1.47,2.34,cream,forms.hull)
 b(0,.16,0,5.38,.38,2.05,i%2?navy:'#ad483b',forms.hull)
 b(0,.34,0,4.24,.14,1.65,cream)
 if(i%3){
  b(0,2.61,0,.066,4.61,.07,wood)
  b(-.08,.8,0,1,1,1,cream,sail)
  b(.08,.8,0,-.87,.83,1,['#fe934e','#e75a51','#37b4af'][i%3],sail)
  b(.38,4.85,0,.71,.33,.05,'#e54f43')
 }else{
  b(-.4,.83,0,2.66,.95,1.62,glass);b(-.4,1.39,0,2.89,.17,1.8,cream)
  for(let x of [-1.6,-.6,.6])b(x,.84,0,.08,.97,1.66,cream)
  b(0,1.69,0,.09,.53,.11,iron);b(0,1.96,0,.79,.14,.18,cream)
 }
 for(let n of [-1,0,1])b(n*.73,.29,0,.22,.22,2.01,navy,wheel)
}
for(let i=-31;i<=31;i++)for(let j=-13;j<=-5;j++)part(i,-.06,j,.986,.11,.984,'#d2bea4')
for(let x of xs){
 for(let a of [-1,1]){
  for(let z of [-10,-8,-6]){
   part(x+a*5.02,2,z,.1,2.8,1.65,cream)
   part(x+a*5.09,2,z,.08,2.52,1.46,glass)
   part(x+a*5.14,2,z,.06,2.52,.1,cream)
  }
 }
}

const plane=model(town,0,11,48)
{
 let b=plane.put
 b(0,0,0,8.6,1.28,1.22,cream,ball);b(0,-.06,0,6.1,.18,1.15,'#306999')
 b(0,.13,0,1.51,.17,9.1,cream);b(-3,.21,0,1,.14,3.15,cream);b(-3,.84,0,.99,1.48,.14,'#306999')
 for(let j=-4;j<=5;j++)b(j*.44,.17,0,.23,.19,1.21,navy)
 for(let a of [-1,1]){b(.27,-.21,a*2,.97,.68,.74,navy,ball);b(0,.22,a*4.43,1.49,.25,.31,'#d13c37')}
}
const gulls=Array.from({length:8},(_,i)=>{
 let g=model(town,0,0,0)
 g.put(0,0,0,.74,.25,.27,cream,ball);g.put(.32,.11,0,.27,.26,.26,cream,ball)
 g.put(.5,.1,0,.21,.071,.1,yellow);g.put(.38,.15,0,.04,.04,.24,iron)
 g.wings=[-1,1].map(a=>{let w=model(g,0,0,0);w.put(0,0,a*.36,.36,.074,.76,'#edf4ef');w.put(-.09,0,a*.84,.24,.065,.34,iron);return w})
 return g
})
// Distant island shoreline and airport.
for(let j=-32;j<=32;j++){
 let coast=68+2.5*Math.sin(j*.33)+1.3*Math.cos(j*.83)
 part(j*4,-.66,coast,6.5,2.1,10.7,'#738553',ball)
 for(let n=0;n<4;n++){
  let tip=2.4+rand()*4.5,px=j*4+rand()*4-2,pz=coast+rand()*3-2
  part(px,tip*.46,pz,.22,tip,.22,'#694b34',cyl)
  part(px,tip*.77,pz,2+rand()*2,tip*.8,3.6,pick(['#49715a','#628656','#385d49']),forms.canopy)
 }
 part(j*4,1.5,coast,5,2+rand()*4,4,pick(['#497564','#749454','#588277']),ball)
}
for(let x of [-39,-29,-19]){
 part(x,2,62,9,4,6,'#d8d1be')
 part(x,4,62,9.6,.43,6.4,navy)
 part(x,1.6,58.95,7.8,3,.18,glass)
 for(let j=-3;j<=3;j++)part(x+j,1.63,58.8,.12,3,.09,'#c7d2ca')
 for(let a of [-1,1])part(x+a*4.23,3.41,58.8,.26,.48,.22,yellow)
}
for(let j=0;j<14;j++)part(-43+j*2.3,.5,55,.26,.3,.3,j%2?cream:'#e96642')
for(let a of [-1,1]){
 for(let j=0;j<9;j++){
  let x=a*(2+j*.81)
  part(x,4.87+.08*j,-3.61,.1,.14,.11,navy)
  part(x,4.74+.08*j,-3.61,.17,.21,.17,'#ffe795',ball)
  part(x,4.98+.08*j,-3.61,.85,.036,.04,navy,cube,0,town,a*.1)
 }
}
for(let x of [-24,-15,-6,6,13,24]){
 for(let a of [-1,1]){
  part(x+a*.22,4,8,.045,.8,.055,navy)
  part(x,4,8+a*.22,.055,.8,.045,navy)
 }
 part(x,3.55,8,.63,.11,.63,navy,cyl)
 part(x,4.7,8,.17,.23,.17,'#c78b41',cyl)
}
for(let x of [-26,-17,-5,8,15,26]){
 for(let a of [-1,1]){
  part(x+a*1.17,.9,8,.075,.47,.09,navy)
  part(x+a*1.17,1.12,8,.13,.09,.85,navy)
  part(x+a*1.02,1.13,7.54,.08,.87,.07,navy)
 }
 part(x,1.18,7.73,.5,.12,.04,'#e8bc70')
}
part(-34,4,61,1.7,8,1.7,cream);part(-34,8,61,3.4,1.7,3.4,glass)
part(-34,9,61,3.7,.27,3.7,iron)
const localNames=['Sam','Nora','Kai','Liv','Omar','Em','Jo','Luca','Ivy','Noel','Ana','Bo','Rae','Lea','Ari','Jules','Kat','Ren','Milo','Lin','Robin','Tess','Gabe','Pat','Bea']
const gossip=[
 'June needs help matching pastry boxes. Look for the red gable.',
 'I’m sketching the sailboats. I’ll add the gulls last.',
 'My sister is playing at the café. Can you hear the sound check?',
 'The island flight just passed over the breakwater!',
 'The crew likes a window seat on the way home.',
 'I count red streetcars on my morning run.',
 'I’m waiting for the taxi. Those white fenders are hard to miss.',
 'One more chapter before the ferry comes.',
 'I’m after a photo of the tower at sunset.',
 'Two maple pastries for the crossing, please.',
 'You have to try the cinnamon one.',
 'Theo makes a leaf in every latte.',
 'I’m saving a seat for the drummer.',
 'The orange sky is my favourite part.',
 'I’m framing a print for my new apartment.',
 'The ducks always find the calm water behind the docks.',
 'I saw a squirrel stash three acorns under that maple.',
 'The sun shines right through the split in the sculpture.',
 'I’m trying to catch the ferry in my sketch before it leaves.'
]
function local(p,i,x,z,angle){
 let tint=['#f69547','#387d79','#83519a','#df5244','#3572a2','#db6884','#6b9653','#e8a133','#4d5c84','#258990','#bb4e39','#8b599b','#e99e56','#4978a5','#48814c','#926c89','#43899a','#b55c4e','#3c7465'][i%19]
 let g=person(p,tint,[iron,wood,'#ebbd72','#4d2b32','#adaeb6'][i%5],['#b46642','#f9b587','#784133','#ffd29f'][i%4],[0,3,5,8,0,1,6,7,4][i%9],i%5===0,false,{accessory:i===3?6:i%6,accent:i%2?yellow:'#91ddd5',pants:i%2?navy:'#614437'})
 g.scale.setScalar(.8+(i%4)*.04);g.position.set(x,0,z);g.rotation.y=angle;g.localId=i
 let prop=model(g.body,0,1,.415);g.prop=prop
 g.grip=[3,8].includes(i)?'camera':[1,7,13,14,18].includes(i)?'book':[2,6,9,10,11,12].includes(i)?'cup':'phone'
 if([1,7,13,14,18].includes(i)){
  for(let a of [-1,1])prop.put(.16*a,0,0,.32,.39,.07,a<0?cream:'#f3cf8a',cube,a*.34)
  prop.put(0,0,0,.047,.41,.09,wood)
 }else if([3,8].includes(i)){
  prop.put(0,0,0,.52,.29,.19,iron);prop.put(0,0,.146,.22,.22,.14,glass,new T.CylinderGeometry(.5,.5,1,16).rotateX(Math.PI/2))
  prop.put(.142,.163,0,.074,.047,.074,cream,cyl);prop.put(-.15,.061,.103,.117,.055,.02,cream)
 }else if([2,6,9,10,11,12].includes(i)){
  prop.put(.28,0,0,.24,.31,.24,tint,cyl);prop.put(.28,.17,0,.27,.055,.27,cream,cyl)
 }else prop.put(0,0,0,.19,.32,.045,navy)

 return g
}
const walkers=[
 local(town,0,0,-1,0),local(town,1,3,3,1.57),local(town,2,5,3,-1.57),
 local(town,3,5,12,0),local(town,4,-18,11,0),local(town,5,0,6,0),
 local(town,6,-5.8,4,-1.57),local(town,7,7.43,8.34,0),local(town,8,-3,1,Math.PI),
 local(town,15,40,6,0),local(town,16,50,6,0),local(town,17,9,23,0),local(town,18,32,25,0)
]
walkers[7].position.y=.2;walkers[7].sitting=true
const patrons=rooms.map((p,i)=>[local(p,i<3?9+i*2:19+(i-3)*2,-3.19,1.36,Math.PI),local(p,i<3?10+i*2:20+(i-3)*2,3.41,2.91,-1.4)])
const chatLines=['See the gull?','It stole my lunch!','Want half of mine?','You’re a lifesaver.','Is that our ferry?','It’s a water taxi.','Still time for tea?','I’ll get the cups.','Look at that sky!','I brought my paints.','Can I have a go?','Here’s a brush.']
// Low floating docks with cleats and timber piles.
for(let [x,z,length] of [[-27,21,14],[24,32.75,12]]){
 for(let j=0;j<length*3;j++)part(x,.05,z-length/2+j/3,1.52,.23,.32,j%2?'#c78d5c':'#daaa72')
 for(let j=0;j<=length;j+=3)for(let a of [-1,1]){
  part(x+a*.72,.16,z-length/2+j,.19,1.89,.19,wood,cyl)
  part(x+a*.72,1.1,z-length/2+j,.23,.15,.23,cream,cyl)
 }
}
const bubbles=chatLines.map((line,i)=>{
 let g=group(town);sign(0,0,0,2.65,.53,line,navy,cream,g);return g
})
function nearbyLocal(){
 let candidates=s.room<0?walkers:patrons[s.room]
 let who=candidates.find(g=>distance(g.position.x,g.position.z)<1.16)
 if(!who||near.startsWith('Enter')||near==='Exit shop')return
 let id=who.localId
 near='Chat with '+localNames[id]
 action=()=>localChat(localNames[id],id)
}
// Each route is a closed promenade walk with its own pace and rest stops.
function promenade(id,speed,points,offset){
 let g=walkers[id]
 g.path=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true)
 g.pace=speed/g.path.getLength();g.phase=offset;g.rest=0
 g.position.copy(g.path.getPointAt(offset))
}
promenade(0,1.48,[[-26,-1.2],[-15,-1.65],[-6,-.75],[3,-1.55],[9,-.8],[10,1],[4,1.16],[-4,.66],[-8,-.48],[-16,-.43],[-25,1]],.23)
promenade(4,1.18,[[-27,10],[-22,9.6],[-15,10],[-15.4,12],[-21,12.2],[-27,12]],.65)
promenade(5,2.12,[[-3,6.32],[8,6.3],[19,6.37],[23,7.9],[21,10.7],[13,11.7],[6,10.1],[-1,11.4],[-3,9]],.32)
promenade(9,1.34,[[34,7],[41,6.1],[54,6.7],[58,10],[57,22],[51,24.4],[42,23],[41,12]],.11)
promenade(10,1.18,[[34,-6],[40,-9],[52,-9],[58,-5],[57,4],[45,5.9],[35,4]],.51)
promenade(11,1.22,[[2,16],[9,14.3],[18,16],[19,23],[12,24],[9,21],[2,21]],.43)
const routePoint=new T.Vector3()
function canPass(g,x,z,people){
 return free(x,z,true)&&distance(x,z)>.91&&people.every(h=>h===g||Math.hypot(h.position.x-x,h.position.z-z)>1.02)
}
function stroll(g,dt,people){
 let i=g.localId,partner=i===0&&s.friend
 let pos=g.position,oldX=pos.x,oldZ=pos.z
 if(g.rest>0)g.rest-=dt
 let phase=(g.phase+dt*g.pace)%1
 g.path.getPointAt(phase,routePoint)
 if(partner){
  routePoint.set(s.x,0,s.z)
  if(distance(pos.x,pos.z)>8){
   for(let j=0;j<12;j++){
    let x=s.x+1.6*Math.sin(j*.524),z=s.z+1.6*Math.cos(j*.524)
    if(canPass(g,x,z,people)){pos.set(x,0,z);break}
   }
  }
 }
 let dx=routePoint.x-pos.x,dz=routePoint.z-pos.z,len=Math.hypot(dx,dz)
 if(!partner&&len<.52&&g.rest<=0){
  if(Math.floor(phase*4)!==Math.floor(g.phase*4))g.rest=i===5?.5:1.8
  g.phase=phase
 }
 if(g.rest<=0&&len>(partner?1.46:.001)){
  let angle=Math.atan2(dx,dz),step=Math.min(len,dt*(partner?4:i===5?2.3:1.65))
  for(let shift of [0,.58,-.58,1.14,-1.14,1.52,-1.52]){
   let x=pos.x+step*Math.sin(angle+shift),z=pos.z+step*Math.cos(angle+shift)
   if(!canPass(g,x,z,people))continue
   pos.set(x,0,z);break
  }
  // Advance to a clear waypoint when someone is lingering on the path.
  if(!partner&&len>.5)g.phase=(g.phase+dt*g.pace*.74)%1
 }
 let travel=Math.hypot(pos.x-oldX,pos.z-oldZ)
 if(travel>.001){
  let angle=Math.atan2(pos.x-oldX,pos.z-oldZ),diff=angle-g.rotation.y
  g.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*8)
 }
}
function clearOfPeople(x,z){
 if(onDeck())return levelPeople.every(g=>Math.hypot(x+46-g.position.x,z+64-g.position.z)>.67)
 let others=s.room<0?walkers:patrons[s.room]
 return others.every(g=>{
  let d=Math.hypot(x-g.position.x,z-g.position.z)
  return d>.79||d>=distance(g.position.x,g.position.z)
 })
}

function animateHarbour(t,room,dt){
 if(room){
  npcs[s.room].rotation.y=.29*Math.sin(t*1.6)
  patrons[s.room].forEach((g,i)=>{
   g.rotation.y=(i?-1.4:Math.PI)+.39*Math.sin(t+i)
  })
  return
 }
 let cycle=t%21,meeting=Math.min(1,cycle/5,(21-cycle)/6)
 for(let [i,g] of walkers.entries()){
  if(g.path){stroll(g,dt,walkers);continue}
  if(i===1||i===2){
   let side=i===1?-1:1,x=4+side*(1+(1-meeting)*3.5)
   let dz=.36*Math.sin(meeting*Math.PI)*side
   let delta=T.MathUtils.clamp(x-g.position.x,-dt*1.07,dt*1.07)
   if(canPass(g,g.position.x+delta,3+dz,walkers)){
    g.position.set(g.position.x+delta,0,3+dz)
   }
   let angle=side*(cycle>15?1.57:-1.57)
   g.rotation.y+=(angle-g.rotation.y)*Math.min(1,dt*5)
  }else if(i!==7)g.rotation.y=(i===8?Math.PI:i===6?-1.57:0)+.39*Math.sin(t*.76+i)
 }
 bubbles.forEach((g,i)=>{
  g.visible=Math.floor(t/21)%3===Math.floor(i/4)&&meeting===1&&Math.abs(walkers[1].position.x-walkers[2].position.x)<2.4&&Math.floor((cycle-5)/2.5)===i%4
  g.position.set(i%2?5:3,2.5,3);g.quaternion.copy(cam.quaternion)
 })
 foliage.forEach((g,i)=>g.rotation.z=Math.sin(t+i)*.035)
 driveTraffic(dt,t)
 boats.forEach((g,i)=>{g.rotation.z=Math.sin(t+i)*.047;g.position.y=Math.sin(t+i)*.11;g.position.x=berths[i][0]+Math.sin(t*.15+i)*.22;g.rotation.y=berths[i][2]+.05*Math.sin(t*.42+i)})
 if(!taxiTrip){taxi.position.y=.056*Math.sin(t*1.8);taxi.rotation.z=.026*Math.sin(t*1.2)}
 plane.position.x=t*5%140-70;plane.position.y=12+3*Math.sin(t*.23);plane.rotation.z=.06*Math.sin(t*.6)
 gulls.forEach((g,i)=>{
  g.position.set((t*3.4+i*1.8)%70-35,5+i*.52+Math.sin(t+i),32+5*Math.cos(t*.34+i))
  g.wings.forEach((w,k)=>w.rotation.x=(k?1:-1)*Math.sin(t*6+i)*.51)
 })
 lakeSurface(t)
}
bake()

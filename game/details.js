// Architectural detailing, streets and lighting
const lampGroups=[],streetInfo=[]
function fixture(x,y,z,type){
 let globe=new T.Mesh(new T.SphereGeometry(type==='Street'?.31:.136,10,8),new T.MeshBasicMaterial({color:'#ffd68b'}))
 globe.position.set(x,y,z);town.add(globe);lampGroups.push({globe,type})
}
const poolLights=Array.from({length:4},()=>{let l=new T.PointLight(0xffc474,0,7.5,2);town.add(l);return l})
for(let lamp of lanterns){lampGroups.push({globe:lamp,type:'Street'})}
for(let x of [-72,-65,-50,-38,70,82,90])fixture(x,3.95,3,'Street')
for(let [i,x] of xs.entries()){
 let h=[5,7.9,9.3,8.1,8.9][i],rear=model(town,x,0,-11.5),b=rear.put
 if(i){
  // Roof cap is centred on the building, not the back wall.
  b(0,h+.16,3.5,10.27,.21,7.26,iron)
  for(let a of [-1,1]){
   b(a*4.92,h+.42,3.5,.19,.52,7.13,tones[i])
   b(0,h+.42,3.5+a*3.48,10,.51,.16,tones[i])
   b(a*2.21,h+.58,3.5,1.81,.76,1.44,'#94a1a4',forms.softEdge)
   b(a*2.21,h+.99,3.5,.98,.11,.98,iron,cyl)
   for(let j=-2;j<=2;j++)b(a*2.21+j*.17,h+1.06,3.5,.046,.04,.87,cream)
  }
 }else{
  b(0,7.82,3.5,.26,.22,8.66,iron)
  b(0,5.93,-.14,1.69,1.2,.15,cream);b(0,5.93,-.25,1.5,1.02,.09,glass)
  for(let j=-2;j<=2;j++)b(j*.27,5.93,-.32,.064,1.02,.08,cream)
 }
 for(let a of [-1,1]){
  b(a*4.87,2.38,-.11,.19,4.76,.19,iron,cyl)
  b(a*4.87,4.68,-.12,.23,.24,.23,cream,cyl)
  for(let y of i?[2.15,6.1]:[2.15]){
   b(a*2.96,y,-.13,2.3,1.94,.13,cream)
   b(a*2.96,y,-.23,2.09,1.71,.12,glass)
   for(let n of [-.55,0,.55])b(a*2.96+n,y,-.32,.062,1.73,.08,cream)
   b(a*2.96,y,-.33,2.1,.072,.075,cream);b(a*2.96,y-1,-.29,2.43,.17,.36,wood)
  }
  fixture(x+a*3.8,3.89,-3.52,'Shop')
  b(a*1.43,3.43,-.39,.35,.54,.39,iron,cyl)
  fixture(x+a*1.43,3.31,-11.99,'Shop')
 }
 b(0,1.4,-.15,1.84,2.8,.26,cream);b(0,1.36,-.32,1.62,2.72,.16,tones[i])
 b(0,1.86,-.43,1.22,1.17,.09,glass);b(.57,1.04,-.51,.09,.52,.07,yellow)
 b(0,3.9,-.59,3.9,.15,1.33,tones[i])
 let logo=group(rear);logo.rotation.y=Math.PI
 sign(0,3.29,.37,2.41,.57,shops[i],tones[i],cream,logo)
}
for(let x of [-77,-62,-35,66,88,93]){
 let z=x>0?18:7
 for(let j=0;j<4;j++)part(x,.54,z+j*.16,2.5,.13,.144,wood)
 for(let a of [-1,1])part(x+a*.91,.27,z+.22,.11,.52,.58,iron)
 block(x,z+.22,2.5,.6)
 streetInfo.push([x,z+1.3,'Rest by the water',()=>{s.x=x;s.z=z+.91;player.rotation.y=0;seat=true;msg('Move to stand up') }])
}
for(let x of [-75,-63,-50,-36,68,84,91]){
 let z=x<0?-.1:13.91
 part(x,.24,z,3.61,.51,1.3,'#b89e7a',forms.softEdge)
 for(let j=0;j<38;j++){
  let u=x+rand()*3.3-1.65,v=z+rand()-.5
  part(u,.61,v,.39,.53,.44,pick(['#487345','#648647','#83a457']),ball)
  part(u,.86,v,.166,.15,.166,pick(['#f8d56b','#ba5a40','#fffae1']),ball)
 }
 block(x,z,3.61,1.3)
}
for(let side of [-1,1]){
 // Breakwaters, a quay and a city block close the long views at the boundaries.
 for(let j=0;j<26;j++){
  let x=side*(85+j*2),z=side<0?15:28
  part(x,-.18,z,2.2,1.34,2.1,pick(['#7e8584','#9f9783','#867262']),ball)
  if(j%3===1)tree(x,z-2,.86)
 }
 for(let j=0;j<12;j++){
  let u=side*(96+j*3.5)
  part(u,.32,-22,.53,.69,.55,iron,cyl)
  if(j%2===0)building(u,-35,6.78,8+rand()*16,'#88989c')
 }
 for(let j=0;j<8;j++)building(side*(125+j*8),-48,7.85,7+rand()*11,'#9f988c')
}
for(let x of [-80,94]){
 let z=x<0?12:26
 for(let j=-11;j<z;j+=3){part(x,.59,j,.2,1.17,.2,wood);part(x,1.2,j,.28,.13,.28,cream)}
 for(let y of [.55,1])part(x,y,(z-11)/2,.065,.065,z+11,iron)
}
// North-side entrances along the Queens Quay blocks
for(let n=-11;n<=13;n++){
 if(n===-7||n===-6)continue
 let x=n*7,name=['Harbour Books','Quay Cycle Co.','Island Provisions','Dockside Gallery','Lakeview Apartments'][Math.abs(n+1)%5]
 let accent=['#30565a','#8e493f','#685586','#2b5271','#876038'][Math.abs(n+1)%5]
 part(x,1.39,-24.38,1.87,2.78,.26,accent)
 part(x,1.67,-24.21,1.52,1.94,.075,glass)
 part(x,1.65,-24.12,.075,2.1,.067,cream)
 part(x,3.55,-24.03,5.73,.15,.95,accent)
 sign(x,3.03,-24.13,4.33,.64,name,accent)
 streetInfo.push([x,-23,name,()=>lobby(name,x)])
}
function lobby(name,x){
 const i=['Harbour Books','Quay Cycle Co.','Island Provisions','Dockside Gallery','Lakeview Apartments'].indexOf(name)
 let actions=[['Read a harbour story','converse(7)'],['Join the waterfront race','activity(5)'],['Browse the café','go(1)'],['View the studio','go(2)'],['Meet a neighbour','converse(3)']]
 pop(name,'<p>'+['The staff recommend a short read for the ferry.','The local running club is heading out.','Fresh coffee is just across the road.','Mira is showing her latest lake prints.','The concierge can introduce you to a local photographer.'][i]+'</p>'+btn(...actions[i],'gold')+btn('Leave','closeUI()'),'Queens Quay · Neighbourhood')
}
// Tower district. A treed approach opens onto the plaza under the tower.
part(-46,-.08,-33.5,13,.16,19,'#c0b09b')
for(let j=0;j<19;j++)part(-46,.019,-24-j,5,.035,.97,j%2?'#e2d4b7':'#eadcc1')
for(let a of [-1,1]){
 for(let z of [-34,-42,-50,-56]){
  tree(-46+a*5.5,z,.73,.8,-46+a*4.78,z)
 }
 // Lamps stand in the gaps between the crowns.
 for(let z of [-30,-38,-46]){
  part(-46+a*3.2,1.65,z,.088,3.28,.096,iron)
  fixture(-46+a*3.2,3.32,z,'Street')
 }
}
for(let j=0;j<15;j++)building(-98+j*8,-82,7.76,11+rand()*23,pick(['#a28c7d','#658391','#96a9ad']))
// Elevator window and handrails travel with the camera. The deck opens at the top.
const liftFrame=model(town,-46,1,-60.81)
for(let a of [-1,1]){
 liftFrame.put(a*1.33,1,1.72,.098,2.92,.13,iron)
 liftFrame.put(a*1.31,1.02,.24,.084,2.79,.086,iron)
 liftFrame.put(a*1.32,.28,1,.086,.096,1.54,cream)
}
liftFrame.put(0,.26,1.72,2.7,.087,.094,cream)
liftFrame.put(0,-.47,.87,2.76,.14,2,'#62767a')
liftFrame.put(0,2.39,.9,2.75,.14,1.95,iron)
// Skyline silhouettes around the rail corridor.
for(let i=0;i<16;i++){
 let x=-76+i*7
 if(x> -56&&x< -36)continue
 building(x,-70,6.85,12+rand()*17,pick(['#8f9fab','#7394a3','#a87d68']))
}
for(let a of [-1,1]){
 for(let z of [-34,-50]){
  let x=-46+a*3.78
  part(x,.41,z-2,.96,.76,2.49,wood,forms.softEdge)
  for(let n=0;n<12;n++)part(x+rand()*.65-.325,.94,z-3+rand()*2,.46,.48,.43,pick(['#608150','#e49846','#ffc568']),ball)
 }
}
bake()
function lightingMenu(){
 let options=['Street','Shop','Holiday']
 pop('Waterfront lights','<p>Choose how each group turns on.</p>'+options.map(type=>'<h3>'+type+'</h3>'+['Nearby','Always','Off'].map((label,j)=>btn(label,'changeLight(&quot;'+type+'&quot;,'+j+')',(s.lighting?.[type]??0)===j?'gold':'')).join('')).join('')+'<p>Holiday lights appear in winter.</p>'+btn('Done','closeUI()','gold'),'Evening walk')
}
function changeLight(type,index){s.lighting??={};s.lighting[type]=index;save();lightingMenu()}
function nearbyLights(){
 let on=[]
 for(let l of lampGroups){
  let mode=s.lighting?.[l.type]??0,d=distance(l.globe.position.x,l.globe.position.z)
  l.globe.visible=mode===1||mode===0&&d<8
  if(l.globe.visible&&d<11)on.push({d,l})
 }
 on.sort((a,b)=>a.d-b.d)
 poolLights.forEach((light,i)=>{
  let entry=on[i];light.visible=!!entry
  if(entry){light.position.copy(entry.l.globe.position);light.position.y-=.63;light.intensity=sun.intensity>1.5?3:9}
 })
 if(winter.visible){
  let mode=s.lighting?.Holiday??0
  for(let g of festive){
   let p=g.getWorldPosition(o.position)
   g.visible=mode===1||mode===0&&distance(p.x,p.z)<17
  }
 }
}
function districtInteraction(){
 if(driving||sailing||liftMode||s.room>=0)return
 if(seat){near='Stand up';action=stand}
 else if(Math.abs(s.z+12)<1.07&&xs.some(x=>Math.abs(s.x-x)<1.34)){
  let i=xs.findIndex(x=>Math.abs(s.x-x)<1.34);near='Enter '+shops[i];action=()=>go(i)
 }
 else if(near==='Open map'){
  for(let [x,z,label,fn] of streetInfo)if(distance(x,z)<2.57){near=label;action=fn;break}
  for(let [i,x] of xs.entries())if(distance(x,-12)<1.95){near='Enter '+shops[i];action=()=>go(i)}
  if(distance(-46,-57.4)<4.3){near='Ride elevator ↑';action=takeLift}
 }
 $('act').textContent=actLabel(near)
}
// Independent, volume-controlled one-shot effects run on the existing Web Audio context.
function cue(key){
 if(!audioContext||s.muted||!s.volume)return
 let fx={chat:[640,880,.095,.18],lift:[940,935,.62,.19],step:[142,46,.082,.12],jump:[220,455,.16,.11],door:[320,83,.19,.13],siren:[490,1040,.84,.21],win:[1280,1670,.33,.15],water:[208,86,.36,.05],ice:[1700,590,.13,.076]}[key]
 if(!fx)return
 let [start,end,duration,level]=fx,c=audioContext,now=c.currentTime
 let node=c.createOscillator(),gain=c.createGain()
 node.type=['step','water','door'].includes(key)?'triangle':'sine'
 node.frequency.setValueAtTime(start,now);node.frequency.exponentialRampToValueAtTime(end,now+duration)
 if(key==='siren'){node.frequency.linearRampToValueAtTime(510,now+1.48);duration=1.52}
 gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(level*s.volume,now+.012)
 gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
 node.connect(gain).connect(c.destination);node.start();node.stop(now+duration+.02)
}
function testSound(){unlockSounds();cue('lift');msg(!s.muted&&s.volume?'Elevator chime':'Volume is off')}
let lastWater=0,wetGain
function environmentAudio(t){
 if(!audioContext)return
 if(!wetGain){
  let c=audioContext,buf=c.createBuffer(1,c.sampleRate*3,c.sampleRate),data=buf.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  let src=c.createBufferSource(),filter=c.createBiquadFilter()
  wetGain=c.createGain();wetGain.gain.value=0;filter.type='lowpass';filter.frequency.value=3400
  src.buffer=buf;src.loop=true;src.connect(filter).connect(wetGain).connect(c.destination);src.start()
 }
 wetGain.gain.setTargetAtTime(!inside.visible&&drizzle.visible&&!s.muted?s.volume*.055:0,audioContext.currentTime,.32)
 if(sailing&&Math.abs(sailSpeed)>3&&t-lastWater>.47){cue('water');lastWater=t}
}
function detailsFrame(t,dt){
 nearbyLights();environmentAudio(t)
 liftFrame.visible=liftMode&&liftDir!==0
 liftFrame.position.set(-46,liftHeight,s.z)
 $('altimeter').hidden=!liftMode
 if(liftMode)$('altimeter').textContent=(liftDir===1?'↑  Ascent':liftDir===-1?'↓  Descent':'Observation deck')+'  ·  '+Math.round(346*(liftHeight-1)/(deckY-1))+' m'
 $('pursuit').hidden=!incident
 if(incident)$('pursuit').textContent='Officer Patel  ·  '+hint('Pull over with E','Tap Park to pull over')+'  ·  '+Math.ceil(distance(officer.position.x,officer.position.z))+' m'
}

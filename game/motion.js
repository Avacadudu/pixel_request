// All people share one pose solver. Travel is measured after collision resolution.
const tau=Math.PI*2,blend=T.MathUtils.lerp,soft=T.MathUtils.smoothstep
let takeoff=0,landing=0
function turnToward(angle,target,dt,rate){
 const d=target-angle
 return angle+Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-rate*dt))
}
function motionOf(g){
 return g.motion??={x:g.position.x,z:g.position.z,stride:0,amount:0,run:0,look:0,seed:g.id*2.399,action:0,start:-10}
}
function gesture(kind){
 if(driving||sailing||aboard||liftMode&&!onDeck())return
 const m=motionOf(player)
 m.action=kind;m.start=elapsed
 if(kind!==1)return
 const candidates=onDeck()?levelPeople:s.room>=0?[npcs[s.room],...patrons[s.room]]:[...walkers,...crossingPeople,officer,...volunteers.map(v=>v.person)]
 let nearest=null,radius=4.9
 for(const g of candidates){
  let x=g.position.x+(onDeck()?-46:0),z=g.position.z+(onDeck()?-64:0),d=distance(x,z)
  if(d<radius){nearest=g;radius=d}
 }
 if(nearest){
  let reply=motionOf(nearest)
  reply.action=1;reply.start=elapsed+.32+radius*.053
  let x=nearest.position.x+(onDeck()?-46:0),z=nearest.position.z+(onDeck()?-64:0)
  m.face=Math.atan2(x-s.x,z-s.z)
  if(nearest.path)nearest.rest=2.1
  reply.face=Math.atan2(s.x-x,s.z-z)
 }else m.face=null
}
function stepPlayer(t,dt,dx,dz,floor){
 let m=motionOf(player)
 const travelling=Math.hypot(dx,dz)>.0001&&!driving&&!sailing&&!aboard&&(!liftMode||onDeck())
 if(travelling)player.rotation.y=turnToward(player.rotation.y,Math.atan2(dx,dz),dt,18)
 else if(!seat&&m.action===1&&m.face!=null&&t-m.start<1.38)player.rotation.y=turnToward(player.rotation.y,m.face,dt,10)
 landing=Math.max(0,landing-dt)
 let flight=dt
 if(takeoff){
  flight=Math.max(0,dt-takeoff)
  takeoff=Math.max(0,takeoff-dt)
  if(!takeoff){speedY=6.4;cue('jump')}
 }
 if(speedY||height){
  height+=speedY*flight-8.5*flight*flight;speedY-=17*flight
  if(height<=0){height=speedY=0;landing=.23;cue('step')}
 }
 player.position.set(s.x,floor+height+(seat?.14:0),s.z)
 const travel=travelling?Math.hypot(dx,dz):0
 pose(player,t,dt,travel,true)
}
function animatePeople(t,dt){
 viewGesture(t)
 $('waveBtn').hidden=aboard||sailing||driving||liftMode&&!onDeck()
 for(let g of neighbours){
  if(!g.visible||(!onDeck()&&g.parent===pod))continue
  if(inside.visible?g.parent!==rooms[s.room]:g.parent.parent===inside)continue
  let m=motionOf(g),p=g.position
  let travel=Math.hypot(p.x-m.x,p.z-m.z)
  m.x=p.x;m.z=p.z
  if(!detailPerson(g))continue
  // Use local positions, so seated passengers do not walk with their vehicle.
  pose(g,t,dt,travel>Math.max(1.3,dt*22)?0:travel,false)
 }
}
function pose(g,t,dt,travel,hero){
 const m=motionOf(g),sitting=hero?seat||!!taxiTrip:g.sitting
 const velocity=dt>0?travel/dt:0,rate=1-Math.exp(-dt*14)
 const airborne=hero?height>0:g.hop>0
 const running=hero?!!keys.shift:velocity>2.02
 m.amount=blend(m.amount,sitting?0:soft(velocity,.025,1.07),rate)
 m.run=blend(m.run,running?1:0,rate)
 const move=m.amount,run=m.run,seed=m.seed
 const old=m.stride
 if(!sitting&&!airborne&&travel>.00001){
  // Pedestrians plant each step for close to half a cycle. Cap cadence at game sprint speed.
  const strideLength=(1.09+.76*run)*g.scale.y
  m.stride+=Math.min(travel/strideLength,dt*(1.72+run*.66))
 }
 const phase=m.stride%1,swing=Math.cos(phase*tau)*move
 const blink=(t+seed)%4.31
 g.eyes.scale.y=1-.918*Math.max(0,1-Math.abs(blink-.079)/.079)
 const breath=Math.sin(t*2.5+seed),age=t-m.start
 const gestureWeight=soft(age,0,.28)*(1-soft(age,1.06,1.48))
 const waving=m.action===1?gestureWeight:0,cheer=m.action===2?gestureWeight:0
 const landingBend=hero&&landing?Math.sin((1-landing/.23)*Math.PI)**2:0
 const prep=hero&&takeoff?Math.sin((1-takeoff/.09)*Math.PI*.65):0
 const air=hero?soft(height,0,.34):g.hop?Math.sin(Math.PI*g.hop):0
 const tuck=hero?air*(1-soft(-speedY,2,6)):air
 const crouch=.125*prep+.136*landingBend
 const doubleStep=Math.cos(phase*tau*2)
 const dip=move*((.044+.037*doubleStep)*(1-run)+run*(.047+.054*Math.cos(phase*tau*2-1.32)))
 const pelvisY=.698-dip-crouch-.035*cheer*(.5+.5*Math.sin(age*11))
 g.hips.position.set(.034*move*Math.sin(phase*tau)*(1-air),pelvisY,0)
 g.hips.rotation.y=-swing*.093
 g.spine.rotation.set(.04*move+.15*run*move+.31*crouch*5+.08*tuck-.06*cheer,
  swing*.225+.035*Math.sin(t*1.69+seed)*(1-move),-.046*move*Math.sin(phase*tau)+.042*waving)
 g.spine.scale.y=1+.009*breath*(1-move)
 let gaze=.15*Math.sin(t*.79+seed)*(1-move)
 if(!hero){
  const x=g.position.x+(g.parent===pod?-46:0),z=g.position.z+(g.parent===pod?-64:0)
  if(waving&&!sitting&&!g.hop&&m.face!=null&&move<.15){
   g.rotation.y=turnToward(g.rotation.y,m.face,dt,9)
  }
  let angle=Math.atan2(s.x-x,s.z-z)-g.rotation.y
  angle=Math.atan2(Math.sin(angle),Math.cos(angle))
  if(distance(x,z)<3.65&&Math.abs(angle)<1.9)gaze=T.MathUtils.clamp(angle,-.65,.65)
 }
 m.look=blend(m.look,gaze,1-Math.exp(-dt*6))
 const chatting=!hero&&((chatOpen()&&chatPartner&&chatPartner===(g.givenName||localNames[g.localId]))||((g===walkers[1]||g===walkers[2])&&t%21>5&&t%21<15))
 const nod=chatting?.084*Math.sin(t*6+seed):0
 g.head.rotation.set(nod-g.spine.rotation.x*.68+.026*breath+.088*waving*Math.sin(age*9),m.look-.112*swing,.03*Math.cos(t*1.23+seed)-.076*waving)
 const prop=!!g.prop&&waving<.04&&move<.25
 if(g.prop){
  g.prop.visible=move<.25&&waving<.04
  const raise=soft(Math.sin(t*1.28+seed),.06,.87)
  g.prop.position.y=1.056+raise*(g.grip==='camera'?.482:g.grip==='cup'?.32:.18)
  g.prop.position.z=g.grip==='camera'?.401: .384
  g.prop.position.x=g.grip==='phone'?.234:0
 }
 for(let i=0;i<2;i++){
  const side=i?1:-1,p=(phase+i*.5)%1,stance=.5-.164*run
  let u=Math.max(0,(p-stance)/(1-stance)),lift=Math.sin(Math.PI*u)**2
  let forward=p<stance?1-2*p/stance:2*soft(u,0,1)-1
  const z=move*forward*(.258+.08*run)
  const y=pelvisY-.11-lift*move*(.135+.12*run)
  // Two equal links solve the hip and knee from the desired ankle position.
  let knee=2*Math.acos(T.MathUtils.clamp(Math.hypot(z,y)/.59,0,1))
  let thigh=-Math.atan2(z,y)-knee*.5
  let toe=move*(.34*Math.sin(u*tau)*Math.sin(Math.PI*u)-.11*Math.max(0,forward))
  if(sitting){thigh=-1.5;knee=1.48;toe=.025}
  else{
   thigh=blend(thigh,(i?-1.19:-.26)*tuck-.13,air)
   knee=blend(knee,.26+tuck*(i?.89:1.31),air)
   toe=blend(toe,.43+tuck*.31,air)
  }
  g.legs[i].rotation.set(thigh,0,side*(sitting?.115:.026))
  g.knees[i].rotation.x=knee
  g.feet[i].rotation.x=toe-thigh-knee
  const carry=hero&&i&&s.snack!=null
  const arm=g.arms[i],elbow=g.elbows[i],hand=g.hands[i]
  let shoulder=forward*move*(.51+.26*run)+.065+.025*breath
  let bend=-.145-move*(.21+run*.84)
  let out=side*(.088+.056*move+.025*breath)
  if(sitting){shoulder=-.59;bend=-.72;out=side*.06}
  if(g.givenName==='Volunteer'){
   shoulder=-.32;bend=-1.08;out=side*.08
  }
  if(chatting&&i&&!move){
   const emphasis=soft(Math.sin(t*2.6+seed),-.25,.8)
   bend-=.39*emphasis;out+=.28*emphasis;shoulder-=.18*emphasis
  }
  shoulder=blend(shoulder,-.87+side*.45,air)+prep*.73
  bend=blend(bend,-.64,air)
  out+=side*(.76*air+.24*landingBend)
  const hello=i?0:waving
  const amount=Math.max(hello,cheer)
  arm.rotation.set(blend(shoulder,-.31,amount),0,blend(out,side*(hello?1.82:2.39+.16*Math.sin(age*12)),amount),'ZXY')
  elbow.rotation.set(blend(bend,-.23,amount),0,side*(hello*(1.18+.54*Math.sin(age*16))+cheer*.38),'ZXY')
  hand.rotation.set(0,0,side*hello*.28*Math.sin(age*16+.78))
  // Solve the existing two arms to the grips. Prop meshes contain no hand or sleeve geometry.
  if(prop&&(i||g.grip==='camera'||g.grip==='book')){
   const grip=g.grip==='camera'?.247:g.grip==='book'?.292:g.grip==='cup'?.324:.276
   const lateral=side*(grip-.417),depth=g.prop.position.z-.031
   const down=1.24-g.prop.position.y+.034
   const span=Math.min(.536,Math.hypot(lateral,depth,down))
   const upper=.29,lower=.247
   const alpha=Math.atan2(Math.hypot(lateral,depth),down)
   const offset=Math.acos((span*span+upper*upper-lower*lower)/(2*span*upper))
   arm.rotation.set(offset-alpha,Math.atan2(lateral,depth),0,'YXZ')
   elbow.rotation.set(-Math.acos((span*span-upper*upper-lower*lower)/(2*upper*lower)),0,0)
   hand.rotation.set(.4,0,0)
  }
  if(g===skipper){
   arm.rotation.set(-.85,side*.075,side*.073)
   elbow.rotation.set(-.94,0,0)
  }
  if(carry){
   arm.rotation.set(-.22+.035*breath,0,.115)
   elbow.rotation.set(-1.31,0,0)
   hand.rotation.set(-arm.rotation.x-elbow.rotation.x-g.spine.rotation.x,0,-.115)
  }
 }
}

// The world avatar is hidden in first person. Draw the same cuffs and palms in camera space.
let povHands=[]
function makeViewHands(){
 for(let g of povHands){
  g.removeFromParent()
  g.traverse(n=>{if(n.isInstancedMesh)n.dispose()})
 }
 povHands=[-1,1].map(side=>{
  const palm=model(cam,0,0,0),b=palm.put
  b(0,-.25,0,.143,.39,.147,s.shirt,forms.tailored)
  b(0,-.08,0,.151,.062,.16,cream,forms.tailored)
  b(0,-.038,0,.148,.026,.153,s.accent)
  b(0,.049,0,.149,.166,.085,s.skin,forms.tailored)
  b(-side*.082,.032,0,.055,.114,.075,s.skin,forms.tailored,side*.24)
  for(let j=0;j<4;j++)b(-.054+.036*j,.145,0,.034,.097-.011*Math.abs(j-1),.062,s.skin,forms.tailored)
  palm.visible=false;return palm
 })
 bake()
}
function viewGesture(t){
 let m=motionOf(player),age=t-m.start
 const weight=soft(age,0,.29)*(1-soft(age,1.06,1.48))
 povHands.forEach((palm,i)=>{
  palm.visible=first&&!aboard&&!driving&&!sailing&&(!liftMode||onDeck())&&weight>0&&(!i||m.action===2&&!held)
  if(!palm.visible)return
  const side=i?1:-1,shake=Math.sin(age*16)
  palm.position.set(side*(.295+.048*shake),-.66+.61*weight,-.61)
  palm.rotation.set(-.14,-side*.26,m.action===1?-.45*shake:-side*.36)
 })
}

// Far-off neighbours are a few pixels tall: skip them, and only let nearby ones cast shadows.
const personAt=new T.Vector3()
function detailPerson(g){
 const d=g.getWorldPosition(personAt).distanceTo(cam.position),near=d<62,shade=d<24
 g.hips.visible=near
 if(shade!==g.shaded){
  g.shaded=shade
  g.traverse(n=>{if(n.isMesh)n.castShadow=shade&&n.parent!==g.eyes})
 }
 return near
}
// The scenery never moves, so merge its many small instance batches into a few large ones.
function mergeStatic(meshes,parent,cell){
 parent.updateWorldMatrix(true,true)
 const inverse=parent.matrixWorld.clone().invert(),bins=new Map(),m=new T.Matrix4(),p=new T.Vector3()
 for(let mesh of meshes){
  const base=inverse.clone().multiply(mesh.matrixWorld)
  for(let j=0;j<mesh.count;j++){
   mesh.getMatrixAt(j,m);m.premultiply(base);p.setFromMatrixPosition(m)
   const key=mesh.geometry.id+'/'+(cell?Math.round(p.x/cell)+','+Math.round(p.z/cell):'')+'/'+mesh.castShadow+mesh.receiveShadow
   if(!bins.has(key))bins.set(key,{like:mesh,items:[]})
   const color=new T.Color(1,1,1);if(mesh.instanceColor)mesh.getColorAt(j,color)
   bins.get(key).items.push({matrix:m.clone(),color,mesh,j})
  }
  mesh.removeFromParent();mesh.dispose()
 }
 return [...bins.values()].map(({like,items})=>{
  const all=new T.InstancedMesh(like.geometry,like.material,items.length)
  items.forEach((item,i)=>{all.setMatrixAt(i,item.matrix);all.setColorAt(i,item.color)})
  all.castShadow=like.castShadow;all.receiveShadow=like.receiveShadow
  all.computeBoundingSphere();all.matrixAutoUpdate=false;parent.add(all)
  all.items=items;return all
 })
}
function optimiseScene(){
 // Trees: keep each leaf's tint index so the seasons can still recolour them.
 const leaves=[],timber=[]
 for(let g of foliage)g.traverse(mesh=>{
  if(!mesh.isInstancedMesh)return
  if(mesh.geometry===forms.canopy){mesh.species=g.species;leaves.push(mesh)}else timber.push(mesh)
 })
 mergeStatic(timber,town,40)
 for(let all of mergeStatic(leaves,town,40)){
  all.tints=all.items.map(({mesh,j})=>(j+mesh.species)%3)
  all.summer=all.instanceColor.array.slice();canopies.push(all);delete all.items
 }
 for(let all of mergeStatic(town.children.filter(n=>n.isInstancedMesh&&!n.items&&!canopies.includes(n)),town,48))delete all.items
 // Tower window mullions and the café level's window bays.
 const collect=(root,list=[])=>{for(let n of root.children){if(n.isInstancedMesh)list.push(n);else if(!n.hips)collect(n,list)}return list}
 mergeStatic(collect(exteriorFins),exteriorFins)
 mergeStatic(collect(pod),pod)
}
optimiseScene()

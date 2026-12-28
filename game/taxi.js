// Foot landing and boat mooring coordinates for the three stops.
const taxiStops=[['York Street Slip',-5.8,5,-10,7],['West pier',-27,26.8,-27,31.25],['Marina',24,37.4,21.3,37.5]]
let taxiDock=0,taxiTrip=null
const skipper=guest(taxi,'Captain Lou',-.532,-.35,Math.PI,3)
skipper.sitting=true;skipper.scale.setScalar(.73);skipper.position.y=.46
const ferryGuest=guest(taxi,'Penny',-.58,1,Math.PI,1)
ferryGuest.sitting=true;ferryGuest.scale.setScalar(.73);ferryGuest.position.y=.46
for(let [i,[name,x,z]] of taxiStops.entries()){
 let u=x+(i===0?-.86:i===1?-.71:.77)
 part(u,.76,z,.083,1.51,.083,navy,cyl,0,town)
 let board=model(town,u,1.49,z);board.rotation.y=i===0?.59:Math.PI
 sign(0,0,0,1.36,.41,'WATER TAXI',yellow,navy,board)
}
taxi.rotation.y=Math.PI
bake()
function taxiMenu(from){
 if(taxiTrip)return closeUI()
 pop('Water taxi','<p>Board at '+taxiStops[from][0]+' and choose a stop. Drag to look around, or press V for an outside view.</p>'+
 taxiStops.map(([name],i)=>i===from?'':btn('Ride to '+name,'boardTaxi('+from+','+i+')','gold')).join('')+btn('Stay ashore','closeUI()'),'Harbour service · Captain Lou')
}
function boardTaxi(from,to){
 resetView();s.room=-1
 const a=Math.min(from,to),b=Math.max(from,to)
 const leg=a===0?[[-10,7],[-10,15],[-10.9,23],[-13,30]]:[[-27,31.25],[-21,33],[-13,30]]
 if(b===1)leg.push([-21,33],[-27,31.25])
 else leg.push([-6,35],[3,37],[11,39.2],[17,39.5],[21.3,37.5])
 if(from>to)leg.reverse()
 const path=new T.CatmullRomCurve3(leg.map(([x,z])=>new T.Vector3(x,0,z)))
 taxiTrip={from,to,path,progress:0,duration:path.getLength()/5.2+2}
 sailing=true;first=true;sailSpeed=0;zoom=1;tilt=.04
 yaw=boatAngle=0;taxiTick(0)
 $('pov').textContent='Outside view';$('jump').hidden=true
 closeUI();cue('lift');msg('Next stop · '+taxiStops[to][0]+'   /   '+hint('V to switch views','Tap Outside view to switch'))
}
function taxiTick(dt){
 const ride=taxiTrip
 ride.progress=Math.min(1,ride.progress+dt/ride.duration)
 const u=ride.progress,progress=u*u*(3-2*u)
 const tangent=ride.path.getTangentAt(progress)
 const heading=Math.atan2(-tangent.x,-tangent.z)
 yaw+=Math.atan2(Math.sin(heading-boatAngle),Math.cos(heading-boatAngle))
 boatAngle=heading;sailSpeed=ride.path.getLength()*6*u*(1-u)/ride.duration
 taxi.position.copy(ride.path.getPointAt(progress))
 taxi.position.y=.054*Math.sin(elapsed*1.8)
 taxi.rotation.set(.017*Math.sin(elapsed*1.57),boatAngle,.025*Math.sin(elapsed*1.3),'YXZ')
 s.x=taxi.position.x;s.z=taxi.position.z
 $('track').innerHTML='<small>Water taxi · '+Math.ceil((1-u)*ride.duration)+' s</small>'+taxiStops[ride.to][0]
 if(u>=1)endTaxi(true)
}
function taxiView(){
 first=!first;yaw=boatAngle+(first?0:.75);tilt=first?.04:.21
 $('pov').textContent=first?'Outside view':'Cabin view'
}
function taxiCamera(){
 player.visible=!first
 if(first){
  cam.position.set(.54,1.655,.89).applyQuaternion(taxi.quaternion).add(taxi.position)
 }else{
  player.position.set(.57,.43,1).applyQuaternion(taxi.quaternion).add(taxi.position)
  player.rotation.y=boatAngle+Math.PI
 }
}
function endTaxi(arrive){
 taxiDock=arrive?taxiTrip.to:taxiTrip.from
 const [name,x,z,tx,tz]=taxiStops[taxiDock]
 taxi.position.set(tx,0,tz)
 taxiTrip=null;sailing=false;first=false;sailSpeed=0
 s.x=x;s.z=z;tilt=taxiDock===1?.25:.18;yaw=[1.95,-Math.PI/2,0][taxiDock];zoom=.75;player.rotation.y=yaw+Math.PI
 $('jump').hidden=false;$('pov').textContent='First person'
 if(arrive){cue('lift');update();msg('Arrived at '+name)}
}

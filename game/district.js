// Ground plan in game metres. The north and east sidewalks connect at Queens Quay.
base=town
const parkGreen='#8aac61',pathStone='#e8cfaa'
part(46.75,-.57,.5,30.5,1,27,'#96795b')
part(27.5,-.57,20.5,69,1,13,'#987656')
part(15,-.57,-22.75,94,1,3.5,'#c2b6a6')
part(46.75,-.038,.5,30.5,.12,27,parkGreen)
part(27.5,-.038,20.5,69,.12,13,parkGreen)
part(15,-.06,-22.72,94,.11,3.32,'#d9c9ae')
part(46.75,.026,-11.5,30.5,.03,3,pathStone)
for(let [x,z,w,d] of [[27.5,24.9,69,3.6],[46.75,6.5,30.5,3],[34,-2,3,16],[58,7,3,32],[1,18.5,3,9],[19,18.5,3,9],[42,15.5,3,15]]){
 part(x,.036,z,w,.025,d,pathStone)
}
for(let x=-5;x<=60;x+=2)part(x,.052,25,1.97,.025,3.38,pick(['#d9c4a0','#e6cfa8','#e1c8a2']))
function rail(x,z,len,alongZ){
 for(let j=0;j<=len;j+=2)part(x+(alongZ?0:j),.5,z+(alongZ?j:0),.13,1,.13,iron)
 for(let y of [.43,.98])part(x+(alongZ?0:len/2),y,z+(alongZ?len/2:0),alongZ?.08:len,.07,alongZ?len:.08,iron)
}
rail(-7,14,13,true);rail(-7,27,30,false);rail(25,27,37,false);rail(61.9,-12,39,true)
for(let [x,z,ox=x,oz=z] of [[-4,17],[7,16],[12,20],[24,16],[29,20],[38,-7],[46,-6],[53,-7],[39,1],[49,2],[55,3],[36,13],[40.6,18.4,39,20],[49,14],[54.5,18.4,54,19],[60,12],[60,-5]])tree(x,z,1.06+rand()*.36,1,ox,oz)
for(let [x,z] of [[35,18],[48,-4],[51,19],[27,17],[9,18],[44,2]]){
 for(let j=0;j<68;j++){
  let a=rand()*6.28,r=rand()*2.4,u=x+Math.cos(a)*r,v=z+Math.sin(a)*r*.52
  part(u,.21,v,.25,.36,.23,pick(['#577b3d','#638e46','#729554']),ball)
  part(u,.39,v,.14,.15,.14,pick(['#ffe897','#ff9584','#faf1cf','#a779cc']),ball)
 }
}
for(let x of [35,53]){
 part(x,.93,5,.12,1.8,.12,wood)
 sign(x,1.6,5.1,3.7,.73,'Harbour Square Park','#215647')
 block(x,5,.15,.15)
}
for(let x of [12,25,37,51,59]){
 part(x,1.92,22,.11,3.84,.11,iron,cyl);part(x,3.93,22,.5,.69,.5,cream,cyl)
 part(x,4.34,22,.71,.16,.71,iron,cyl);block(x,22,.16,.16)
}
// Open concrete shell with a dark steel interior, narrow copper belt and a walk-up deck.
const folly=model(town,5,2.66,24.75)
folly.rotation.y=.27
for(let side of [-1,1]){
 let shell=new T.SphereGeometry(2.54,32,22,side===1?Math.PI/2:-Math.PI/2,Math.PI)
 let lining=new T.SphereGeometry(2.38,32,22,side===1?Math.PI/2:-Math.PI/2,Math.PI)
 let skin=new T.Mesh(shell,new T.MeshStandardMaterial({color:'#b3a28a',roughness:1,flatShading:true,side:T.DoubleSide}))
 let steel=new T.Mesh(lining,new T.MeshStandardMaterial({color:'#50382d',side:T.BackSide}))
 skin.position.x=steel.position.x=side*.365;skin.castShadow=skin.receiveShadow=true
 folly.add(skin,steel)
 let rim=new T.Mesh(new T.RingGeometry(2.38,2.54,40),new T.MeshStandardMaterial({color:'#70523c',side:T.DoubleSide}))
 rim.rotation.y=Math.PI/2;rim.position.x=side*.365;folly.add(rim)
 for(let k=0;k<32;k++){
  let a=(k+.5)*Math.PI/32
  folly.put(side*(.365+2.55*Math.sin(a)),0,2.55*Math.cos(a),.265,.105,.058,'#695449',cube,side*a)
 }
}
part(5,.15,24.75,6.2,.34,4.3,'#9c8d78',cyl);block(5,24.75,5.95,4.29)
for(let x of [2.35,2.86])part(x,2,25.2,.31,3.96,2.1,'#814932')
part(-.15,1.44,25.1,5.18,.25,1.97,'#724738')
for(let z of [24.23,25.98]){
 for(let j=0;j<7;j++)part(-2.6+j*.81,2.04,z,.064,1.11,.07,iron)
 for(let y of [1.84,2.16,2.54])part(-.23,y,z,5.12,.047,.057,iron)
}
block(-.15,25.1,5.2,1.99)
for(let j=0;j<6;j++)part(-4.98+j*.41,.12+j*.119,25.1,.41,.24+j*.237,2.06,'#aa9e8b')
sign(5,.73,22.45,2.64,.51,'SUNDIAL FOLLY',iron).rotation.y=Math.PI
// The displacement and light response share world coordinates. No separate foam geometry.
// A small planar reflection map captures the actual shoreline, sails and moving boats.
// Reuse it between updates. The projected coordinates stay stable while looking around.
const mirrorTarget=new T.WebGLRenderTarget(512,288),mirrorEye=new T.PerspectiveCamera()
const reflectionPlane=[new T.Plane(new T.Vector3(0,1,0),.64)]
const lakeUniforms={reflection:{value:mirrorTarget.texture},mirrorVP:{value:new T.Matrix4()},mirrorMix:{value:0},boatWake:{value:new T.Vector4()},seconds:{value:0},sky:{value:new T.Color()},rough:{value:0},brightness:{value:1}}
water.material=new T.ShaderMaterial({
 uniforms:lakeUniforms,
 vertexShader:`
 uniform float seconds;
 varying vec3 surface;
 void main(){
  vec3 p=(modelMatrix*vec4(position,1.)).xyz;
  p.y+=.073*sin(dot(p.xz,vec2(.54,.83))+seconds*1.15)
      +.041*cos(dot(p.xz,vec2(-.33,1.43))+seconds*1.52);
  surface=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`
 varying vec3 surface;
 uniform float seconds,rough,brightness,mirrorMix;
 uniform sampler2D reflection;
 uniform mat4 mirrorVP;
 uniform vec4 boatWake;
 uniform vec3 sky;
 float ripple(vec2 p){
  float t=seconds;
  return .48*sin(dot(p,vec2(1.1,2.7))+t*1.44+.68*sin(p.x*2.3+t))
    +.24*sin(dot(p,vec2(-2.24,4.14))+t*1.72)
    +.18*sin(dot(p,vec2(4.8,6.2))-t*2.34+1.2*cos(p.y*2.1))
    +(.08+rough*.045)*sin(dot(p,vec2(5.3,-10.4))+t*3.1);
 }
 void main(){
  vec2 p=surface.xz;
  float h=ripple(p);
  vec2 slope=vec2(ripple(p+vec2(.065,0.))-h,ripple(p+vec2(0.,.065))-h);
  vec2 chop=vec2(cos(dot(p,vec2(3.7,8.4))+seconds*2.3),sin(dot(p,vec2(-8.2,2.9))-seconds*1.78));
  float swell=cos(dot(p,vec2(.54,.83))+seconds*1.15);
  slope+=.042*swell*vec2(.54,.83)+chop*(.018+.036*rough);
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 V=normalize(cameraPosition-surface);
  float fresnel=pow(1.-max(0.,dot(V,N)),3.);
  float glint=pow(max(dot(reflect(-V,N),normalize(vec3(-.45,.56,.8))),0.),64.);
  vec3 deep=mix(vec3(.014,.195,.23),vec3(.038,.33,.32),.5+.45*h)*brightness;
  float dist=length(cameraPosition-surface);
  vec3 reflected=sky;
  if(mirrorMix>.5){
   vec4 coord=mirrorVP*vec4(surface.x,-.64,surface.z,1.);
   vec2 uv=coord.xy/coord.w*.5+.5;
   uv+=slope*vec2(.065,.13)*clamp(15./dist,.3,1.);
   vec2 mask=smoothstep(vec2(0.),vec2(.045),min(uv,1.-uv));
   reflected=mix(sky,texture2D(reflection,uv).rgb,mask.x*mask.y*step(.001,coord.w));
  }
  float shore=1.-smoothstep(.0,6.,abs(p.y-(p.x< -7.?14.:27.)));
  deep=mix(deep,vec3(.035,.29,.257)*brightness,shore*.48);
  vec3 color=mix(deep,reflected,.19+.57*fresnel);
  vec2 delta=p-boatWake.xy;
  vec2 axis=vec2(sin(boatWake.z),cos(boatWake.z));
  float back=dot(delta,axis),side=abs(dot(delta,vec2(axis.y,-axis.x)));
  float streak=abs(side-.83-back*.29+.15*h);
  float wake=(1.-smoothstep(.04,.72,streak))*smoothstep(1.,3.5,back)*(1.-smoothstep(4.,19.,back));
  color=mix(color,sky*.87,wake*boatWake.w*clamp(.47+.62*h+.16*chop.y,0.,1.));
  color+=glint*vec3(.66,.53,.29)*brightness;
  color=mix(color,sky,smoothstep(52.,205.,dist));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`
})
let lastReflection=-1
const mirrorSpot=new T.Vector3()
function reflectLake(t){
 let enabled=!inside.visible&&!s.low&&!liftMode&&s.z>1&&cam.position.y>-.3
 lakeUniforms.mirrorMix.value=enabled?1:0
 const vessel=taxiTrip?taxi:yacht
 lakeUniforms.boatWake.value.set(vessel.position.x,vessel.position.z,boatAngle,sailing?Math.max(0,sailSpeed/13):0)
 if(!enabled||t-lastReflection<.09)return
 lastReflection=t
 mirrorEye.copy(cam,false)
 mirrorEye.position.y=-1.28-cam.position.y
 mirrorEye.rotation.set(-cam.rotation.x,cam.rotation.y,0,'YXZ')
 mirrorEye.updateMatrixWorld()
 lakeUniforms.mirrorVP.value.multiplyMatrices(mirrorEye.projectionMatrix,mirrorEye.matrixWorldInverse)
 const oldPlanes=R.clippingPlanes,auto=R.shadowMap.autoUpdate
 water.visible=false;R.shadowMap.autoUpdate=false;R.clippingPlanes=reflectionPlane
 // Distant people are indistinguishable in the rippled reflection.
 const skipped=[...neighbours].filter(g=>g.hips.visible&&g.getWorldPosition(mirrorSpot).distanceTo(cam.position)>18)
 for(let g of skipped)g.hips.visible=false
 R.setRenderTarget(mirrorTarget)
 try{R.render(scene,mirrorEye)}
 finally{for(let g of skipped)g.hips.visible=true;R.setRenderTarget(null);R.clippingPlanes=oldPlanes;R.shadowMap.autoUpdate=auto;water.visible=true}
}
function lakeSurface(t){
 lakeUniforms.seconds.value=t
 lakeUniforms.sky.value.copy(scene.background)
 lakeUniforms.rough.value=drizzle.visible?1:0
 lakeUniforms.brightness.value=hemi.intensity*.56
}
const animals=[]
for(let [i,[x,z]] of [[38,10],[48,17],[14,17],[55,-4],[28,20],[-3,20],[32,30],[34,31],[36,30],[-16,16]].entries()){
 let duck=i>=6,g=model(town,x,0,z),b=g.put
 animals.push({g,x,z,duck})
 if(duck){
  b(0,0,0,.46,.36,.68,'#9c754f',ball);b(0,.23,.25,.29,.29,.29,'#275145',ball)
  b(0,.2,.44,.19,.06,.19,'#f9b342');b(0,.28,.32,.25,.045,.04,iron)
  b(0,.14,.2,.23,.07,.21,cream,cyl)
 }else{
  let fur=i%2?'#95502e':'#635851'
  b(0,.19,0,.22,.32,.31,fur,ball);b(0,.34,.13,.238,.22,.21,fur,ball)
  b(0,.34,.217,.171,.039,.04,iron);b(0,.28,.22,.081,.05,.07,cream)
  for(let a of [-1,1]){b(a*.072,.45,.12,.052,.098,.063,fur);b(a*.071,.09,.09,.08,.09,.18,fur)}
  b(0,.25,-.18,.16,.34,.15,fur,ball);b(0,.4,-.24,.235,.28,.23,fur,ball)
 }
}
function wildlife(t){
 animals.forEach(({g,x,z,duck},i)=>{
  let a=t*(duck?.3:.66)+i*1.9,r=duck?1.02:1.69
  if(!duck)a-=.97*Math.sin(a)
  g.position.set(x+r*Math.cos(a),duck?-.49+.034*Math.sin(t*2+i):.043+.046*Math.abs(Math.sin(12*a)),z+r*.55*Math.sin(a))
  g.rotation.y=Math.atan2(-Math.sin(a),.55*Math.cos(a))
 })
}

// Separate art, coffee and pastry rooms, each furnished around all four walls.
rooms.forEach((g,i)=>{
 const b=(x,y,z,w,h,d,c,geo=forms.softEdge)=>part(x,y,z,w,h,d,c,geo,0,g)
 const ink=tones[i],wall=['#ffe7bf','#b5cdbb','#ced7e0','#f3c1b2','#b6ced6'][i]
 for(let a of [-1,1]){
  let panel=group(g);panel.rotation.y=-a*Math.PI/2
  let wallBox=(u,y,z,w,h,d,c,shape=cube)=>part(u,y,z,w,h,d,c,shape,0,panel)
  wallBox(1.27*a,3.47,-6.31,10.36,3.93,.06,wall)
  wallBox(1.27*a,.72,-6.18,10.35,1.45,.09,ink)
  for(let k=0;k<3;k++){
   let u=a*(.22+k*2.24)
   wallBox(u,3.43,-6.23,1.92,2.41,.14,wood)
   wallBox(u,3.43,-6.14,1.74,2.22,.05,cream)
   hangPrint(panel,u,i,k+(a>0?3:0))
   wallBox(u,4.78,-5.98,1.23,.095,.48,'#cb914c')
  }
  if(i){
   let menu=i===3?(a<0?['FRESH CUTS','Rose  🪙40','Tulip  🪙30','Daisy  🪙20']:['BOUQUETS','Meadow  🪙120','Sunrise  🪙160','Custom  🪙200']):i===4?(a<0?['MARINA','Charts  🪙80','Rope  🪙90','Compass  🪙120']:['CHARTERS','Island run','Sunset sail','Harbour tour']):i===1?(a<0?['COFFEE','Espresso  🪙30','Flat white  🪙50','Mocha  🪙60']:['FRESH BAKES','Scone  🪙40','Canelé  🪙50','Croissant  🪙50']):(a<0?['PRINTS','Postcards  🪙40','Small print  🪙90','Poster  🪙200']:['WORKSHOPS','Ink & paper','Life drawing','Bookbinding'])
   b(a*1.79,2.55,-3.71,2.39,2.05,.13,wood)
   menu.forEach((text,k)=>sign(a*1.79,3.23-.46*k,-3.61,2.23,.44,text,i===1?navy:ink,k?cream:yellow,g))
   for(let z of [1.29,4.43]){
    let u=a*5.16
    b(u,1.04,z,1.58,.13,1.43,i===1?wood:cream,i===1?cyl:forms.softEdge)
    for(let dir of [-1,1]){
     b(u+dir*.52,.51,z,.11,1,.78,iron)
     b(u,.71,z+dir*.99,.68,.11,.61,ink,forms.cushion)
     b(u,.38,z+dir*.99,.14,.71,.14,wood,cyl)
     b(u,1,z+dir*1.25,.66,.57,.095,wood)
    }
    if(i===2){
     b(u,1.13,z,.92,.03,.69,'#fff3cc')
     for(let n=0;n<4;n++)b(u-.35+n*.21,1.16,z,.14,.02,.15,['#ce4536',yellow,glass,ink][n],cyl)
     b(u+.54,1.27,z,.25,.31,.25,ink,cyl)
     for(let n=0;n<4;n++)b(u+.47+n*.045,1.55+rand()*.08,z,.032,.47,.032,wood)
    }else{
     b(u,1.15,z,.76,.051,.76,cream,cyl);b(u,1.23,z,.49,.19,.36,'#bf712f',forms.cushion)
     b(u+.47,1.27,z-.27,.31,.32,.31,cream,cyl);b(u+.47,1.44,z-.27,.25,.012,.25,wood,cyl)
    }
   }
  }
  for(let z of [1.3,4.34]){
   let u=a*5.19
   if(!i){
    b(u-.44,1.19,z+.21,.48,.055,.48,cream,cyl)
    b(u-.44,1.27,z+.21,.38,.12,.23,'#cc722b',forms.cushion)
    b(u+.41,1.29,z,.26,.28,.26,ink,cyl)
   }
   b(u,4.79,z,.04,1.75,.04,iron)
   b(u,3.96,z,.82,.47,.82,ink,new T.CylinderGeometry(.25,.48,1,12))
   b(u,3.7,z,.39,.32,.39,'#ffe9a4',ball)
  }
  // Window sill, café curtains and planted pots facing the street.
  b(a*3.62,1,6.12,4.42,.13,.52,wood)
  for(let j=0;j<8;j++)b(a*(1.6+j*.55),4.45,6.15,.56,.52,.25,j%2?ink:cream)
  for(let x of [2,4.8]){
   b(a*x,1.25,6.07,.46,.41,.46,'#b55d3e',cyl)
   for(let j=0;j<6;j++)b(a*x+rand()*.32-.16,1.62+rand()*.26,6.04,.24,.57,.23,'#4d8453',ball)
  }
 }
 if(i===1){
  b(2.24,1.79,-.55,1.84,.84,.74,iron)
  b(2.24,2.12,-.31,1.88,.22,.47,'#cd8f54')
  for(let x of [1.74,2.34,2.86]){
   b(x,1.84,-.04,.14,.34,.17,iron)
   b(x,1.51,0,.24,.25,.24,cream,cyl)
   b(x,2.31,-.46,.33,.24,.33,cream,cyl)
  }
 }else if(i===2){
  for(let x of [1.5,2.35,3.2]){
   b(x,1.92,-.33,.74,1.05,.12,wood);b(x,1.92,-.24,.6,.89,.08,cream)
   b(x,1.91,-.17,.51,.58,.07,glass);b(x,2,-.116,.24,.24,.04,yellow,wheel)
  }
 }
})
for(let [x,z] of [[-27,14],[24,27]]){
 part(x,.032,z,1.48,.1,1.72,wood)
 for(let a of [-1,1])part(x+a*.85,.51,z,.14,1.04,.16,iron)
}
const crossings=[-49,7,40,74],lights=[]
for(let x of crossings)for(let a of [-1,1]){
 let u=x+a*2.16,z=a===1?-12.61:-21.55
 block(u,z,.2,.2)
 part(u,2.32,z,.16,4.64,.16,iron,cyl)
 part(u,4.55,z-a*2.06,.13,.13,4.23,iron)
 part(u,3.95,z-a*4, .48,1.49,.56,iron)
 for(let k=0;k<3;k++){
  let bulb=new T.Mesh(new T.SphereGeometry(.177,10,8),new T.MeshBasicMaterial())
  bulb.position.set(u,4.4-k*.45,z-a*4);bulb.scale.x=2
  town.add(bulb);lights.push({bulb,k})
 }
}
const auto=model(town,-21,0,-17.45)
let driving=false,throttle=0,heading=1,signal=2,steer=0
{
 let b=auto.put
 b(0,.69,0,4.13,.81,1.81,'#cf4934',forms.cushion)
 b(-1.86,.39,0,.28,.2,1.78,iron,forms.cushion)
 b(-1.66,1.06,0,.59,.094,1.76,'#9d3a2d',forms.tailored)
 for(let a of [-1,1])b(a*.73,1.67,0,.074,.12,1.69,iron,forms.tailored)
 b(.11,1.18,0,2.61,.76,1.68,navy,forms.cushion)
 b(.14,1.57,0,2.32,.16,1.73,'#e8d4b0',forms.tailored)
 for(let a of [-1,1]){
  b(a*1.23,1.2,0,.12,.57,1.65,'#cf4934')
  b(a*1.32,.41,0,.81,.81,1.93,iron,wheel)
  b(a*1.32,.41,0,.42,.42,1.96,'#cfb991',wheel)
  b(2.03,.79,a*.56,.12,.24,.36,'#fff0a9');b(-2.02,.76,a*.56,.12,.22,.37,'#f66340')
  b(.9,1.08,a*.98,.32,.16,.22,'#cb4937',forms.tailored)
 }
 b(-2.05,.67,0,.06,.24,.71,cream);b(0,1.29,0,.12,.52,1.71,'#cf4934')
}
const chauffeur=model(auto,0,0,0)
driver(chauffeur,1);chauffeur.visible=false;chauffeur.rotation.y=Math.PI
movers.forEach((g,i)=>{g.position.x=i?74-i*19:-31;g.position.z=i?-19.92:-14.54})
function lightStop(x,dir,half){
 if(signal===2)return Infinity
 let gap=Infinity
 for(let line of crossings){
  let d=(line-x)*dir-half-1.86
  if(d>=-.01)gap=Math.min(gap,Math.max(0,d))
 }
 return gap
}
function driveTraffic(dt,t){
 signal=t%17<10?2:t%17<12?1:0
 for(let {bulb,k} of lights)bulb.material.color.set(signal===k?['#ff3728','#ffd24b','#42ff8b'][k]:'#342f28')
 streetcarTick(dt,t)
 movers.forEach((g,i)=>{
  if(!i)return
  let dir=i?-1:1,x=g.position.x,half=i?2.16:7.58
  let gap=lightStop(x,dir,half)
  if(i)for(let other of movers.slice(1)){
   let ahead=x-other.position.x
   if(ahead>0)gap=Math.min(gap,Math.max(0,ahead-5.7))
  }
  let ped=(s.x-x)*dir
  if(!driving&&Math.abs(s.z-g.position.z)<1.81&&ped>0)gap=Math.min(gap,Math.max(0,ped-half-.91))
  g.position.x+=dir*Math.min(dt*(i?7:4.9),gap)
  if(g.position.x< -109&&movers.slice(1).every(h=>h===g||h.position.x<112))g.position.x=120
  if(g.position.x>120)g.position.x=-108
 })
}
function enterCar(){
 if(sailing||liftMode||aboard)resetView()
 if(driving){parkCar();return}
 s.room=-1;resetView();driving=true;chauffeur.visible=true;first=false
 s.x=auto.position.x;s.z=auto.position.z;yaw=-heading*Math.PI/2;tilt=.22;zoom=.88
 $('pov').textContent='Turn around';$('jump').textContent='Brake'
 closeUI();msg(hint('W / S accelerate and reverse · A / D steer · Space brake · V turn around · E park','Joystick drives and steers · Tap Brake to stop · Tap Park to get out'))
}
function parkCar(){
 driving=false;throttle=0;steer=0;s.z=-12.18;chauffeur.visible=false
 $('pov').textContent='First person';$('jump').textContent='Jump ↑'
 yaw=Math.PI;tilt=.18;zoom=1;keys={};recover();save()
}
function turnCar(){
 heading*=-1;throttle=0;steer=0;auto.rotation.y=heading===1?0:Math.PI;yaw=-heading*Math.PI/2
}
function motor(dt,x,z){
 throttle=T.MathUtils.clamp(throttle-z*dt*9,-8,19)
 if(!z)throttle*=Math.exp(-dt*1.9)
 if(keys[' '])throttle=0
 steer=T.MathUtils.lerp(steer,x,dt*5)
 let dir=heading*Math.sign(throttle),distance=Math.abs(throttle*dt)
 let travel=distance;checkTraffic(dt,dir,travel)
 s.x=T.MathUtils.clamp(s.x+dir*travel,-78,92)
 s.z=T.MathUtils.clamp(s.z+steer*travel*dir*.46,-17.76,-17.06)
 auto.position.set(s.x,0,s.z);auto.rotation.y=(heading===1?0:Math.PI)-steer*.1
 if(s.x<=-78||s.x>=92){throttle=0;if(dir===heading)turnCar()}
}
const weatherLabels=['Sunny','Cloudy','Rain','Changing','Snow']
const rainCount=1850,rainPositions=new Float32Array(rainCount*6)
const rainGeometry=new T.BufferGeometry()
rainGeometry.setAttribute('position',new T.BufferAttribute(rainPositions,3))
const drizzle=new T.LineSegments(rainGeometry,new T.LineBasicMaterial({color:'#d9ecff',opacity:.64,transparent:true,depthWrite:false}))
drizzle.frustumCulled=false;town.add(drizzle)
const stars=new T.BufferGeometry()
stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:650},()=>[rand()*230-115,25+rand()*85,rand()*225-115]).flat(),3))
const starfield=new T.Points(stars,new T.PointsMaterial({color:'#fff5db',size:.29,fog:false}));town.add(starfield)
const lanterns=[]
for(let x of [-24,-15,-6,6,13,24,35,53]){
 let lamp=new T.Mesh(new T.SphereGeometry(.38,10,8),new T.MeshBasicMaterial({color:'#ffe195'}))
 lamp.position.set(x,4,8);lamp.scale.y=1.27
 if(x>30)lamp.position.set(x===35?37:51,3.93,22)
 town.add(lamp);lanterns.push(lamp)
}
const sunSky=['#98d7ef','#ffb78d','#1d3053','#ffb78d'],overcast=['#b3c4c9','#be9a91','#273044','#be9a91']
function atmosphere(t,room){
 if(!room){
  let anchor=Math.round(s.x/12)*12
  if(sun.target.position.x!==anchor){sun.target.position.x=anchor;sun.position.x=anchor-25;sun.target.updateMatrixWorld()}
 }else{sun.target.position.x=0;sun.position.x=-25;sun.target.updateMatrixWorld()}
 const w=s.weather===4?1:s.weather===3?[0,1,2,1][Math.floor(t/40)%4]:s.weather
 let day=s.time===3?(t/47)%4:s.time,k=Math.floor(day),q=(k+1)%4,f=T.MathUtils.smoothstep(day-k,.54,1)
 let sky=w?overcast:sunSky
 let mix=a=>T.MathUtils.lerp(a[k],a[q],f)
 scene.background.set(sky[k]).lerp(new T.Color(sky[q]),f)
 if(w===2)scene.background.multiplyScalar(.67)
 scene.fog.color.copy(scene.background);scene.fog.density=[.0046,.0068,.012][w]
 sun.intensity=room?1.8:mix([2.34,1.87,.29,1.87])*[1,.39,.19][w]
 sun.color.set('#fff1ce').lerp(new T.Color('#ff9e68'),mix([0,1,0,1]))
 hemi.intensity=room?1.75:mix([1.61,1.29,.67,1.29])

 starfield.visible=!w&&mix([0,0,1,0])>.54
 for(let lamp of lanterns)lamp.visible=sun.intensity<1.94
 drizzle.visible=w===2&&!room
 if(drizzle.visible){
  for(let i=0;i<rainCount;i++){
   let y=19-(i*13.7+t*13)%19,x=s.x+(i*19.13)%38-19+y*.091,z=s.z+(i*7.732)%37-18
   rainPositions.set([x,y,z,x-.032,y-.36,z],i*6)
  }
  rainGeometry.attributes.position.needsUpdate=true
 }
 let hour=s.time===3?Math.floor((12+day*6)%24):[12,18,22][s.time]
 $('clock').textContent=String(hour).padStart(2,'0')+':00  /  '+(s.weather===3&&w===0?'Partly cloudy':w===0&&(hour<6||hour>=20)?'Clear':weatherLabels[w])
}
function converse(id){
 s.visitsByLocal??={}
 let n=s.visitsByLocal[id]||0;s.visitsByLocal[id]=n+1
 pop(localNames[id],'<p>'+nextLine(id,n)+'</p>'+socialOptions(id)+btn('More news','converse('+id+')')+btn('Wave goodbye','closeUI();gesture(1)'),'Harbourfront neighbours')
 save()
}
bake()

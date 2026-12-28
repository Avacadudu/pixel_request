// The stair mesh, timber walkway and collision surface share the same tread spacing.
function isBridge(x,z){return Math.abs(z-25.1)<.97&&x>=-5.185&&x<1.87}
function groundHeight(x,z){
 if(isBridge(x,z))return x>=-2.725?1.565:.24+.2375*Math.floor((x+5.185)/.41)
 return onDock(x,z)?.15:0
}
const soundscape=['geese','aircraft','crowd','shower'].map(k=>$(k+'Sound'))
let gooseTime=5,planeTime=0
function mixLife(){
 let v=s.muted?0:s.volume,out=s.room<0&&!liftMode&&!aboard
 soundscape.forEach((a,i)=>{
  a.volume=Math.min(1,v*[.64,.35,.43,.65][i])
  if(i<2){if(!out||!v)a.pause();return}
  let play=v&&audioContext&&!document.hidden&&(i===3?out&&drizzle.visible&&!snow.visible:!out||walkers.some(g=>distance(g.position.x,g.position.z)<3))
  if(play&&a.paused){a.loop=true;a.play().catch(()=>{})}
  if(!play&&!a.paused)a.pause()
 })
}
const seasonalDecor=stallMenus.map((items,k)=>{
 let layer=group(market)
 for(let [i,x] of marketX.entries()){
  let g=model(layer,x,0,-1),b=g.put,c=['#547347','#207589','#a14721','#88313d'][k]
  sign(0,3.24,1.78,4.1,.64,items[i],c,cream,g)
  for(let j=-6;j<=6;j++){
   let u=j*.36,y=2.61+.17*Math.cos(j*.95)
   b(u,y,1.63,.45,.13,.19,k===3?'#1f563d':c,ball)
   b(u,y-.13,1.66,.16,k===1?.36:.2,.16,[['#ffe0ae','#fff3da'],['#e05945','#ffe193'],['#ee952b','#bb4633'],['#cc2830','#ffe082']][k][Math.abs(j)%2],k===1?pineCone:ball)
   for(let r=0;r<3;r++)b(u,1.35+r*.097,1.45-r*.18,.27,.21,.24,['#e34343','#ffe6a9','#e78025','#ad612e'][k],ball)
  }
  for(let side of [-1,1]){
   b(side*2.31,1.97,1.3,.25,1.7,.25,c,cyl)
   for(let j=0;j<6;j++)b(side*2.31,1.37+j*.24,1.33,.28,.09,.28,cream,cyl)
   if(k===3)for(let j=0;j<18;j++){
    let a=j*Math.PI/9;b(side*2.27+.34*Math.sin(a),2+.34*Math.cos(a),1.64,.21,.21,.17,j%4?'#27623e':'#ae212a',ball)
   }
  }
 }
 return layer
})
function dressStands(){seasonalDecor.forEach((g,i)=>g.visible=i===s.season)}
// Speckled paving and turf use tileable pigment maps below raised paths and rail markings.
function surface(road,rects){
 let tile=document.createElement('canvas');tile.width=tile.height=256
 let c=tile.getContext('2d')
 c.fillStyle=road?'#59626a':'#90b467';c.fillRect(0,0,256,256)
 for(let i=0;i<8400;i++){
  c.fillStyle=pick(road?['#c3bfb733','#292f3833']:['#48704262','#658c4766','#d9e69473'])
  c.fillRect(rand()*256,rand()*256,1+rand()*2,road?1:rand()*5)
 }
 for(let [x,z,w,d] of rects){
  let tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(w/5,d/5)
  let slab=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:tex}))
  slab.rotation.x=-Math.PI/2;slab.position.set(x,road?.002:.023,z);slab.receiveShadow=true;town.add(slab)
 }
}
surface(true,[[0,-17,298,7.93]])
surface(false,[[46.75,.5,30.49,27],[27.5,20.5,69,13]])
base=town
for(let g of foliage){
 let {x,z}=g.position
 if(z< -12.8&&z> -21.2)continue
 let r=z< -11?.91:1.32
 part(x,.057,z,r*1.95,.15,r*1.95,'#b5aa94',cyl)
 part(x,.132,z,r*1.77,.066,r*1.77,'#739953',cyl)
 for(let j=0;j<26;j++){
  let a=j*2.4,u=x+r*(.32+rand()*.46)*Math.sin(a),v=z+r*(.32+rand()*.46)*Math.cos(a)
  part(u,.21,v,.076,.11+rand()*.28,.095,pick(['#486845','#79a04c','#a0b950']),pineCone,a,town,rand()-.5)
  if(j%7===0)part(u,.34,v,.119,.089,.102,pick(['#ffe39c','#fff6df','#db8252']),ball)
 }
}
for(let {globe,type} of lampGroups)if(type==='Street'){
 let {x,y,z}=globe.position
 part(x,y/2-.2,z,.127,y-.4,.127,iron,cyl)
 for(let [h,r,d] of [[.16,.48,.32],[.43,.32,.23],[y-.46,.45,.2],[y+.48,1.02,.1],[y+.59,.86,.16],[y+.76,.16,.2]])part(x,h,z,r,d,r,iron,cyl)
 for(let a=0;a<4;a++)part(x+Math.cos(a*1.57)*.39,y,z+Math.sin(a*1.57)*.39,.044,.93,.044,iron)
}
// Masonry railway viaducts frame the road at either end of the playable quay.
for(let x of [-86,101]){
 for(let j of [-1,1]){
  let z=-17+j*6.04
  part(x,3.39,z,7,6.8,3.15,'#967b64')
  for(let i=0;i<15;i++)part(x,.2+i*.44,z,7.12,.41,3.22,i%3?'#b69c81':'#a89079')
 }
 part(x,7,-17,7.6,1.25,16,'#324754')
 for(let i=0;i<=26;i++){
  let z=-24.8+i*.6
  part(x,7,z,7.72,1.31,.075,'#809298')
  part(x,8.12,z,7.34,.92,.051,iron)
 }
 part(x,8.61,-17,7.5,.1,16,iron)
 let wall=model(town,x+(x<0?3.92:-3.92),7,-17);wall.rotation.y=x<0?Math.PI/2:-Math.PI/2
 sign(0,0,0,5.3,.96,x<0?'EXHIBITION  ←':'→  EAST BAYFRONT','#205b54',cream,wall)
 for(let j=0;j<3;j++)part(x-2+j*2,6.33,-17,.4,.08,2,'#ffdda1')
}
// Beyond the rail bridge the boulevard continues into a covered underpass.
for(let side of [-1,1]){
 let x=side*134
 for(let z of [-22,-12]){
  part(x,3.9,z,31,8,1.7,'#897e71')
  for(let j=0;j<15;j++)part(x-14+j*2,3.5,z+(z===-22?.9:-.9),.34,7,.28,'#b6a999')
 }
 part(x,7.16,-17,32,1.25,11,iron)
 part(side*149,.14,-17,.28,13.1,8.6,'#16212d')
 for(let i=0;i<10;i++)part(side*(120+i*3),6.42,-17,.51,.14,3.5,'#f1d9a3')
 for(let j=0;j<5;j++)building(side*(112+j*9),-27.6,8.8,12+rand()*15,pick(['#7e9296','#bf9776','#677f8e']))
 for(let j=0;j<4;j++)tree(side*(106.5+j*3.6),-22.2,.78,.48,side*(102+j*4),-22.74)
}
bake()
// A seamless, seeded cloud field. The two layers move in the same wind at different speeds.
const vapourMap=(()=>{
 const n=512,data=new Uint8Array(n*n*4)
 let state=27
 for(let octave=0;octave<7;octave++){
  let size=8<<octave,grid=new Float32Array(size*size)
  for(let i=0;i<grid.length;i++)grid[i]=(state=state*16807%2147483647)/2147483647
  let sample=(x,y)=>grid[(x%size)+(y%size)*size],smooth=t=>t*t*(3-2*t)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   let u=x*size/n,v=y*size/n,i=u|0,j=v|0,f=smooth(u-i),g=smooth(v-j)
   let value=(1-g)*((1-f)*sample(i,j)+f*sample(i+1,j))+g*((1-f)*sample(i,j+1)+f*sample(i+1,j+1))
   let k=(x+y*n)*4
   data[k]+=Math.round(115*value*.54**octave)
   data[k+1]=Math.round(value*255);data[k+3]=255
  }
 }
 let tex=new T.DataTexture(data,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
})()
const dome=new T.Mesh(new T.SphereGeometry(239,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{vapour:{value:vapourMap},skyTint:{value:new T.Color()},cover:{value:0},drift:{value:0}},
 vertexShader:'varying vec3 v; void main(){v=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}',
 // Sample a distant sky by direction. No cloud geometry, shadows or parallax in town.
 fragmentShader:`varying vec3 v;
 uniform vec3 skyTint;
 uniform float cover,drift;
 uniform sampler2D vapour;
 float density(vec2 p){
  return .72*texture2D(vapour,p).r+.21*texture2D(vapour,p*2.71+vec2(.3,.41)).r+.07*texture2D(vapour,p*6.3).r;
 }
 void main(){
  vec3 ray=normalize(v);
  float a=smoothstep(-.045,.68,ray.y);
  vec3 colour=mix(skyTint,skyTint*vec3(.35,.63,.95),a);
  if(cover>0. && ray.y>0.){
   vec2 p=ray.xz*.117/(ray.y+.095)+vec2(drift,.29*drift);
   float n=density(p);
   float edge=.591-.243*cover;
   float body=smoothstep(edge,edge+.115,n);
   float haze=texture2D(vapour,p*.72+vec2(.34+drift*.48,.14)).r;
   float light=density(p+vec2(-.012,.006))-n;
   float rim=(1.-smoothstep(edge+.02,edge+.115,n))*.23;
   vec3 vapourTint=mix(skyTint*.56,min(vec3(1.),skyTint*1.49+.025),clamp(.72+light*3.6+rim-(n-.46)*1.4,0.,1.));
   float horizon=smoothstep(.005,.135,ray.y);
   colour=mix(colour,skyTint*1.19,horizon*.31*smoothstep(.39,.66,haze));
   colour=mix(colour,vapourTint,horizon*body);
  }
  gl_FragColor=vec4(colour,1.);
  #include <colorspace_fragment>
 }`
}))
dome.renderOrder=1000;town.add(dome)
function lifeFrame(t,dt){
 let uniforms=dome.material.uniforms
 uniforms.drift.value=t*.0031
 uniforms.cover.value=[0,.65,.99,.49+.32*Math.sin(t*.041),.82][s.weather]??0
 dome.position.copy(cam.position);dome.material.uniforms.skyTint.value.copy(scene.background)
 exteriorFins.visible=!onDeck()
 if(liftMode)scene.fog.density*=1-.57*(liftHeight/deckY)
 syncFood()
 animatePeople(t,dt)
 for(let {person} of volunteers)if(distance(person.position.x,person.position.z)<4)person.rotation.y=Math.atan2(s.x-person.position.x,s.z-person.position.z)
 $('rideChat').hidden=!aboard
 $('deckExit').hidden=!onDeck()
 if(!audioContext||s.muted||!s.volume||inside.visible||liftMode||aboard||document.hidden)return
 if(t>gooseTime&&s.z>8){gooseTime=t+23+rand()*19;soundscape[0].play().catch(()=>{})}
 if(t>planeTime&&Math.abs(t*5%140-70-s.x)<10){planeTime=t+45;soundscape[1].play().catch(()=>{})}
}

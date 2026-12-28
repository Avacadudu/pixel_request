const $=id=>document.getElementById(id),T=THREE,canvas=$('view'),R=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(46,1,.1,260),sun=new T.DirectionalLight(0xffe5bf,2.5),hemi=new T.HemisphereLight(0xfff8e4,0xb5c4db,1.62)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-36,right:36,top:28,bottom:-28,far:105});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.position.set(-25,37,18);scene.add(sun,hemi)
scene.fog=new T.FogExp2(0xabcfdc,.008)
let seed=846;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const pick=a=>a[Math.floor(rand()*a.length)],cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5,0),cyl=new T.CylinderGeometry(.5,.5,1,16),mat=new T.MeshStandardMaterial({roughness:.87}),batches=new Map(),o=new T.Object3D()
const forms={}
for(let [name,vertices] of Object.entries(meshData)){
 let geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.computeVertexNormals();forms[name]=geometry
}
function group(parent=scene){let g=new T.Group;parent.add(g);return g}
let town=group(),inside=group(),base=town
function part(x,y,z,w,h,d,c,geo=cube,rot=0,p=base,roll=0){
 if(!batches.has(p))batches.set(p,new Map)
 let m=batches.get(p);if(!m.has(geo))m.set(geo,[])
 o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,rot,roll);o.updateMatrix();m.get(geo).push([o.matrix.clone(),new T.Color(c)])
}
function bake(){for(let [p,m] of batches)for(let [geo,arr] of m){let a=new T.InstancedMesh(geo,mat,arr.length);arr.forEach(([v,c],i)=>{a.setMatrixAt(i,v);a.setColorAt(i,c)});a.castShadow=a.receiveShadow=true;p.add(a)}batches.clear()}
function sign(x,y,z,w,h,name,bg,fg='#fff4d6',p=base){
let a=document.createElement('canvas');a.width=1024;a.height=Math.round(1024*h/w);let c=a.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,a.width,a.height);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(10,10,1004,a.height-20);c.fillStyle=fg;c.font='bold '+Math.min(a.height*.63,1450/name.length)+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(name,512,a.height*.49,965);let tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;let a1=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));a1.position.set(x,y,z);p.add(a1);return a1}
const shops=['BeaverTails','North Pier Coffee','Lakeside Studio','Quay Flowers','West Dock Marine'],xs=[0,-14,14,-42,-57],tones=['#ad202f','#156458','#304989','#934763','#255678'],cream='#fff1c7',iron='#233948',wood='#995435',glass='#3c6779'
let blocks=[],movers=[],boats=[],foliage=[]
function block(x,z,w,d){blocks.push([x,z,w/2+.32,d/2+.32])}
for(let [x,z,w,d] of [[0,-10.75,63,22.5],[-22.25,7.25,18.5,13.5],[12.25,7.25,38.5,13.5]])part(x,-.57,z,w,1,d,'#d2bda0')
block(-10,7.25,6,13.5)
for(let i=-31;i<=31;i++)for(let j=0;j<11;j++)if(j<5||i< -13||i>= -7)part(i,-.06,j-4,.985,.11,.985,pick(['#dfcaae','#e6d4ba','#d9c5aa']))
for(let i=0;i<32;i++){for(let j=-3;j<3;j++)if(j!==-1&&j!==-2)part(j*10.5+5.25,-.065,6.65+i*.23,10.48,.12,.219,pick(['#c58b59','#d19a6a','#b88059','#dfaa77']))}
for(let i=0;i<32;i++)for(let [x,w] of [[-17,8],[-3.5,7]])part(x,-.065,6.65+i*.23,w,.12,.219,wood)
for(let x of [-13.5,-7.5])part(x,-.06,3.5,1,.11,6,'#ded0b2')
for(let j=-31;j<=31;j+=3){if(j> -13||j===-28)continue;part(j,.4,13.65,.21,.95,.21,wood);part(j,.93,13.65,.26,.11,.26,iron)}
for(let y of [.35,.8])for(let [x,w] of [[-29.5,3],[-19.5,13]])part(x,y,13.65,w,.055,.055,iron)
part(0,-.1,-17,135,.2,8,'#56616a')
for(let i of [-19,-17.6,-16,-14.6])part(0,-.025,i,129,.06,.09,'#cdd3ca')
for(let j=-32;j<62;j+=4)part(j,.01,-16.8,2,.02,.11,cream)
for(let x of [7,40])for(let i=0;i<10;i++)part(x,.019,-20.45+i*.74,3,.02,.36,cream)
for(let i=-27;i<62;i+=9){part(i,3.2,-12,.1,6.5,.1,iron);part(i,6.3,-15,.09,.09,6,iron)}
part(0,6,-15,140,.04,.04,iron)
function building(x,z,w,h,b){
// Deep window reveals and horizontal slab ends keep the facades legible at street scale.
part(x,h/2,z,w,h,7,b);
for(let edge of [-1,1])part(x+edge*(w*.5-.17),h/2,z+3.5,.26,h,.15,'#bdbbb0')
for(let y=2.51;y<h-.38;y+=2.12){
 part(x,y,z+3.59,w,.1,.23,'#b4b5ac')
 if(h>11&&Math.round(x)%3===0){
  part(x,y,z+3.91,w*.7,.16,.81,'#cdc6b7')
  part(x,y+.37,z+4.26,w*.7,.58,.04,'#527383')
  part(x,y+.7,z+4.26,w*.7,.048,.065,iron)
  for(let j=-2;j<=2;j++)part(x+j*w*.17,y+.36,z+4.29,.044,.7,.04,iron)
 }
}
part(x,h,z,w+.3,.36,7.2,cream)
part(x-w*.19,h+.61,z,1.95,.86,2.04,iron)
part(x-w*.19,h+1.09,z,2.15,.15,2.23,'#a1a9a5')
for(let y=1.55;y<h-.78;y+=2.12){
 for(let j=-1;j<=1;j++)part(x+j*w*.279,y,z-3.54,w*.206,1.4,.12,j===0?glass:'#7093a1')
 for(let side of [-1,1]){
  part(x+side*(w*.5+.015),y,z,.067,1.43,5.98,'#507486')
  for(let k of [-1.5,0,1.5])part(x+side*(w*.5+.065),y,z+k,.088,1.46,.084,'#bcc6bc')
 }
}
for(let i=-w/2+.7;i<w/2-.55;i+=1.5)for(let y=1.5;y<h-.7;y+=2.1)part(x+i,y,z+3.55,1.12,1.48,.12,pick([glass,'#638a99','#81a2ad','#294357','#f8ce8c']))
}
for(let i=-14;i<=14;i++)if((i< -7||i> -4)&&i!==3)building(i*9,-41-rand()*15,8+rand(),(i===-3||i===-2?5:10)+rand()*8,pick(['#7798ac','#86adbd','#bcc7cf','#a49896']))
for(let i=-15;i<=16;i++)if(i!==-7&&i!==-6)building(i*7,-28,6.9,5+rand()*(i===-2||i===-1?3:9),pick(['#b3795f','#8ba1ad','#aba6a0']))
// Skyline compression is shared by the landmark, deck, upper pod and reference high-rise.
const skylineScale=.225,towerHeight=553.33*skylineScale,deckY=346*skylineScale,upperY=447*skylineScale
base=town;for(let [i,x] of xs.entries()){
let c=tones[i],b=['#c86c48','#688b82','#dbaf83','#d6a67b','#7897a8'][i],h=[8.6,7.9,9.3,8.1,8.9][i]
block(x,-8,10,7);if(!i)continue
if(i===2){
 // Masonry is part of the UV-mapped building surface, including sides and rear.
 let canvas=document.createElement('canvas');canvas.width=1024;canvas.height=960
 let ctx=canvas.getContext('2d');ctx.fillStyle='#cfa58a';ctx.fillRect(0,0,1024,960)
 for(let row=0;row<48;row++)for(let col=-1;col<16;col++){
  let u=64*col+32*(row%2),v=row*20
  ctx.fillStyle=pick(['#b57856','#bf815e','#c18763','#bd805c']);ctx.fillRect(u,v,62,18)
  ctx.fillStyle='#e8ae8266';ctx.fillRect(u,v,62,1)
  for(let n=0;n<6;n++)ctx.fillRect(u+rand()*57,v+rand()*16,3,1)
 }
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let studioWall=new T.Mesh(new T.BoxGeometry(10,h,7),new T.MeshStandardMaterial({map:tex,roughness:1}))
 studioWall.position.set(x,h/2,-8);studioWall.castShadow=studioWall.receiveShadow=true;town.add(studioWall)
}else{
 part(x,h/2,-8,10,h,7,b)
 for(let j=0;j<31;j++)part(x+(j-15)*.32,6.23,-4.487,.305,2.81,.046,i===3?pick(['#dcad85','#e6b987']):i===4?pick(['#69899a','#7394a6']):pick(['#446f63','#426958','#577769']))
}
for(let y of [.25,4.65,h-.26,h])part(x,y,-8,10.4,.22,7.4,cream)
for(let a of [-3.6,-1.2,1.2,3.6]){
part(x+a,6.35,-4.43,1.64,2.28,.19,cream);part(x+a,6.35,-4.29,1.39,2,.12,glass)
part(x+a,6.35,-4.19,.08,2,.1,cream);part(x+a,6.55,-4.18,1.42,.08,.1,cream)
part(x+a,5.24,-4.15,1.92,.18,.59,cream)
for(let j=0;j<9;j++)part(x+a-.8+j*.2,5.45+rand()*.18,-4,.25,.24,.28,pick(['#538246','#7a9e41','#f85357']),ball)
}
for(let a of [-3,0,3]){
let w=a?3.3:1.96
part(x+a,1.78,-4.44,w,3.45,.31,c);part(x+a,1.87,-4.25,w-.29,2.78,.1,a?'#ffcf7a':glass)
for(let k of [-.23,0,.23])part(x+a+w*k,1.9,-4.13,.07,2.83,.1,c)
for(let y of [1,2.64])part(x+a,y,-4.11,w,.1,.11,c)
if(a)for(let k=0;k<9;k++)part(x+a-1.28+k*.31,1.2,-4.15,.29,.2+rand()*.41,.14,pick([wood,'#dc904b',cream]),i?cyl:ball)
}
if(i===2){part(x,3.52,-3.82,9.85,.16,1.59,iron);for(let a of [-4.6,-1.18,1.18,4.6])part(x+a,1.72,-3.16,.12,3.45,.12,iron)}else for(let j=0;j<24;j++){let a=x-4.6+j*.4,k=j%2?cream:c;part(a,3.57,-3.87,.402,.14,1.5,k);part(a,3.35,-3.15,.402,.4,.13,k)}
sign(x,4.19,-4.08,8.5,.96,shops[i],c)
for(let a of [-4.7,4.7]){part(x+a,.54,-3.45,.9,1,.9,wood,cyl);part(x+a,1.45,-3.45,1.35,1.55,1.35,'#5e913f',ball)}
}
// spread narrows the crown; ox/oz keep a moved tree's original shape (and the random sequence).
function tree(x,z,s=1,spread=1,ox=x,oz=z){
block(x,z,.69,.69)
let kind=Math.abs(Math.round(ox*3+oz*2))%5
let colors=pick([['#31624c','#4b8351','#649644','#89b947'],['#38684f','#588040','#89a946','#b5c95b'],['#245c52','#367658','#50935c','#77b16a']])
let size=Math.min(1.41,s*(.86+rand()*.29))
part(x,1.61*size,z,1,3.3*size,1,'#734832',new T.CylinderGeometry(.13,.28,1,8))
let g=group(town);g.position.set(x,2.32*size,z);g.scale.set(size*spread*[1,.61,1.22,.87,1][kind],size*[1,1.23,.84,1.12,1][kind],size*spread);foliage.push(g);g.species=kind
if(kind===4){
 for(let n=0;n<4;n++)part(0,.36+n*.98,0,4.3-n*.77,2.97,4.3-n*.77,['#214c43','#256456','#317351','#428962'][n],new T.ConeGeometry(.5,1,11),0,g)
 return
}
for(let k=0;k<6;k++){
 let a=k*2.4,r=k===5?0:1.1+rand()*.48,u=Math.cos(a)*r,v=Math.sin(a)*r,y=1.46+rand()*.76+(k===5?1.25:0)
 let limb=group(g);limb.rotation.y=-a
 part(r*.5,y*.42,0,.17,Math.hypot(r,y),.17,'#805236',cyl,0,limb,-Math.atan2(r,y))
 for(let n=0;n<8;n++){
  let h=rand()
  part(u+rand()*1.34-.67,y+h*.97,v+rand()*1.34-.67,1.63,1.65,1.69,colors[Math.floor(h*4)],forms.canopy,rand(),g)
 }
}
}
// Trees between the shopfronts stand clear of walls, awnings and light strings.
for(let [x,z,w,ox] of [[-27,-3,1,-27],[-21.5,-3,.8,-21],[-6.6,-.5,.58,-7],[6.8,-.5,.58,7],[22.8,-1.2,.68,21],[27,-3,1,27]])tree(x,z,1,w,ox,-3)
for(let x of [-27,-19,10,19,27]){
part(x,.1,4,4,.38,2.5,cream);part(x,.31,4,3.82,.12,2.32,'#709448');block(x,4,4,2.5);tree(x,4,1,x===27?.65:1)
for(let j=0;j<48;j++)part(x-1.8+rand()*3.6,.52,3+rand()*2,.33,.42,.33,pick(['#497642','#8da338','#ff765c','#ffbb32','#fff6af']),ball)
}
for(let x of [-24,-15,-6,6,13,24]){
block(x,8,.35,.35);part(x,1.96,8,.13,4,.13,iron,cyl);part(x,.46,8,.34,.92,.34,iron,cyl);part(x,4,8,.56,.84,.56,cream,cyl);part(x,4.48,8,1,.27,1,iron,cyl)
let a=(x===-6?-5:x+Math.sign(x)*2);block(a,8,2.7,.8)
for(let dx of [-1,1])part(a+dx,.36,8,.13,.71,.8,iron)
for(let j=0;j<4;j++)part(a,.76,7.7+j*.2,2.6,.13,.18,wood)
for(let j=0;j<3;j++)part(a,.95+j*.19,7.65,2.6,.17,.1,wood)
}
sign(-6,3.26,8.23,2.4,.55,'HARBOURFRONT','#175675')
for(let x of [-29,29])for(let z of [1,8]){part(x,1.5,z,.1,3,.1,iron);part(x,3,z,4,.6,4,'#d85038',new T.ConeGeometry(.5,1,10));part(x,1,z,2,.16,2,cream,cyl);block(x,z,2,2)}
let water=new T.Mesh(new T.PlaneGeometry(620,380,440,290),new T.MeshStandardMaterial({color:0x188caf,roughness:.44,metalness:.08,flatShading:true}));water.rotation.x=-Math.PI/2;water.position.set(0,-.64,31);town.add(water)
base=inside
for(let j=0;j<32;j++)part(0,-.1,j*.41-4,13,.2,.405,pick(['#bb8257','#d19363','#cc8e55']))
part(0,3,-4,13,6,.3,'#ffe1af')

for(let x of [-4.7,4.7]){
part(x,2,-3.7,3.5,4,.4,wood)
for(let y of [.6,1.6,2.6,3.6]){part(x,y,-3.38,3.3,.1,.53,cream);}
}
part(0,.61,-.45,7,1.22,1.1,wood);part(0,1.29,-.45,7.4,.16,1.34,cream)
let rooms=xs.map((x,i)=>{let g=group(inside);sign(0,4.25,-3.76,5.8,1.1,shops[i],tones[i],cream,g);part(0,.65,.11,6.8,1,.06,tones[i],cube,0,g)
if(i===1||i===2)for(let k=0;k<5;k++){
 let u=-3+k*.5
 if(i===2){
  part(u,1.57,-.34,.39,.4,.4,pick([wood,iron,cream]),cyl,0,g)
  for(let j=0;j<4;j++)part(u-.12+j*.075,1.97+rand()*.12,-.34,.047,.64,.05,pick([wood,tones[0],tones[1],tones[2]]),cube,0,g)
 }else part(u,1.55,-.32,.4,i?.39:.35,.42,i?cream:'#ed9823',i?cyl:ball,0,g)
}
part(0,.01,3,5,.02,2.8,tones[i],cube,0,g);return g})
for(let x of [-4,4]){part(x,5,-1,.04,2,.04,iron);part(x,4,-1,1.1,.45,1.1,wood,cyl);part(x,3.7,-1,.52,.48,.52,cream,ball)}
base=town
const neighbours=new Set()
function person(p,shirt,hair,skin,style=0,cap=false,hero=false,look={}){
let g=group(p),hips=group(g),spine=group(hips),body=group(spine),head=group(body)
let arms=[group(body),group(body)],elbows=arms.map(group),hands=elbows.map(group)
let legs=[group(hips),group(hips)],knees=legs.map(group),feet=knees.map(group)
hips.position.y=.7;body.position.y=-.7
for(let i=0;i<2;i++){
 legs[i].position.x=i?.157:-.157
 knees[i].position.y=feet[i].position.y=-.295
 elbows[i].position.y=-.29;hands[i].position.y=-.247
}
Object.assign(g,{hips,spine,body,head,arms,elbows,hands,legs,knees,feet})
if(!hero)neighbours.add(g)
head.position.y=1.33;head.scale.set(.78,.91,.79)
for(let [i,arm] of arms.entries())arm.position.set(i?.417:-.417,1.24,0)
function box(x,y,z,w,h,d,c,k=g){
 const face=k===g&&y>=1.37
 const sleeve=k===g&&Math.abs(x)===.43&&y<=1
 const jacket=k===g&&w>.65&&y>.88&&y<1.05&&h>.47&&d>.4
 if(face){k=head;y-=1.33}
 if(sleeve){k=elbows[+(x>0)];y-=.95;x=0;w*=.9;d*=.88}
 if(k===g)k=body
 let shape=face&&h>.7&&c===skin?forms.portrait:jacket?forms.jacket:Math.min(w,h,d)>.105?forms.tailored:cube
 part(x,y,z,w,h,d,c,shape,0,k)
}
box(0,1.32,0,.31,.22,.31,skin)
box(0,1.565,.37,.059,.056,.041,skin)
const eyes=group(head);g.eyes=eyes;eyes.position.set(0,.307,.371)
const iris=look.iris||'#543729'
for(let a of [-1,1]){
 const x=a*.173
 part(x,.004,0,.111,.134,.054,'#34292b',forms.cushion,0,eyes)
 part(x,-.018,.021,.089,.084,.027,iris,forms.cushion,0,eyes)
 part(x,.006,.034,.067,.083,.016,'#281f22',forms.cushion,0,eyes)
 part(x-.018,.033,.045,.033,.033,.012,'#fff4da',forms.cushion,0,eyes)
 part(a*.267,.217,.345,.105,.039,.025,'#df9279',forms.cushion,0,head)
 part(x,.422,.366,.105,.024,.025,hair,forms.cushion,0,head,-a*.098)
 part(a*.062,.157,.372,.047,.022,.017,'#974b45',forms.cushion,0,head,a*.48)
}
part(0,.145,.372,.097,.022,.02,'#96453d',forms.cushion,0,head)
for(let a of [-1,1]){
 box(a*.394,1.595,0,.094,.18,.124,skin)
 box(a*.15,1.17,.255,.145,.063,.035,look.accent||cream)
 box(a*.23,.86,.236,.107,.076,.032,look.pants||iron)
 box(a*.43,.89,.001,.208,.029,.324,look.accent||cream)
}
for(let y of [.91,1.03,1.15])box(0,y,.277,.042,.045,.028,look.accent||cream)
for(let i=0;i<2;i++){
 const cloth=look.pants||iron
 box(0,-.142,0,.266,.346,.321,cloth,legs[i])
 box(0,-.13,0,.239,.315,.285,cloth,knees[i])
 box(0,0,.055,.28,.18,.45,cream,feet[i])
 box(0,-.142,0,.198,.34,.296,shirt,arms[i])
 box(0,-.094,0,.18,.229,.264,shirt,elbows[i])
 box(0,0,.012,.17,.184,.207,skin,hands[i])
 box(i?-.069:.069,.013,.088,.075,.093,.074,skin,hands[i])
}
box(0,.99,0,.675,.72,.46,shirt);box(0,1.26,0,.73,.12,.5,cream);box(0,1.68,0,.79,.75,.72,skin);box(0,2,0,.9,.31,.81,hair);box(-.17,1.89,.363,.34,.105,.091,hair);box(.29,1.85,.348,.2,.196,.091,hair);box(-.32,1.85,.34,.24,.2,.11,hair);box(0,1.74,-.29,.89,style?.84:.47,.32,hair)
for(let a of [-1,1]){box(a*.42,1.82,0,.11,.29,.72,hair)}
if(cap){box(0,2.19,0,.97,.23,.92,shirt);box(0,2.12,.41,.9,.09,.4,shirt)}
outfit(box,feet,hero,style,shirt,hair,p===town,look)
// Every strand and accessory follows the same head transform, even below the shoulders.
addStyle((x,y,z,w,h,d,color)=>box(x,y-1.33,z,w,h,d,color,head),style,hair,look)
return g}
pierDetails();base=town
let npcs=xs.map((x,i)=>{let g=person(rooms[i],tones[i],[wood,iron,'#843950','#5e3436','#cda170'][i],['#e8a570','#955436','#ffd2a8','#b87548','#ffd3ac'][i],[1,0,4,6,5][i],i===0,false,{accessory:[0,1,2,4,1][i]});g.position.set(0,.39,-1.66);return g})
bake()

function outfit(box,feet,hero,style,shirt,hair,walker,look){
 const gold=look.accent||'#ffc85a',denim=look.pants||'#344565',apron=hero?denim:cream
 for(let a of [-1,1]){
  let leg=feet[a>0?1:0]
  box(0,.14,0,.28,.13,.35,cream,leg)
  box(0,.02,.05,.292,.13,.48,look.shoes||shirt,leg)
  box(0,-.08,.05,.3,.06,.49,iron,leg)
  box(0,.03,.25,.28,.09,.13,cream,leg)
  box(a*.43,.82,0,.225,.09,.35,cream)
  if(!hero||!look.clothes)box(a*.21,1.14,.246,.075,.35,.045,apron)
  if(style){
   box(a*.4,1.49,-.15,.145,.55,.54,hair)
   box(a*.38,1.47,.23,.11,.39,.18,hair)
   box(a*.4,1.45,.34,.06,.09,.04,gold)
  }
 }
 if(walker){
  box(0,.95,.24,.04,.58,.03,cream)
  box(.18,1.08,.26,.17,.12,.04,gold)
  if(style%3===1)for(let j=0;j<3;j++)box(0,.84+j*.12,.249,.59,.04,.023,cream)
  if(style%3===2)for(let a of [-1,1])box(a*.2,1.06,.254,.047,.41,.036,iron)
  if(style%3===0)box(-.19,1.08,.275,.19,.15,.047,'#426073')
  return
 }
 if(hero&&look.clothes){
  let kind=look.clothes
  box(0,.96,0,.701,.58,.49,shirt)
  if(kind>=5){
   extraClothes(box,kind,shirt,denim,gold)
  }else if(kind===1){
   for(let y of [.76,.91,1.06])box(0,y,0,.72,.063,.51,cream)
   box(0,.68,0,.72,.1,.51,denim)
  }else if(kind===2){
   box(0,1.18,-.26,.77,.27,.32,shirt)
   box(0,.83,.27,.47,.18,.06,denim)
   for(let a of [-1,1])box(a*.12,1.12,.27,.028,.26,.045,cream)
  }else if(kind===3){
   for(let n=0;n<4;n++)box(0,.81-n*.1,0,.72+n*.073,.11,.56+n*.034,n===3?gold:shirt)
   box(0,.91,0,.73,.1,.53,denim)
  }else{
   box(0,.89,0,.75,.54,.54,shirt)
   for(let y of [.72,.89,1.06])for(let a of [-1,1])box(a*.134,y,.29,.056,.056,.04,gold)
   box(0,.63,0,.79,.11,.55,denim)
  }
 }else{
 box(0,.96,.264,.52,.34,.055,apron)
 box(0,.77,0,.71,.19,.54,apron)
 box(0,.64,0,.79,.15,.59,apron)
 box(0,.91,.3,.25,.13,.024,hero?'#587092':shirt)
 for(let a of [-1,1])box(a*.2,1.075,.3,.052,.05,.02,gold)
 }
 if(!hero)return
 box(0,1.28,0,.75,.1,.57,gold)
 box(.2,1.14,-.31,.15,.31,.07,gold)
 box(.31,1.85,.405,.21,.07,.06,gold)
 box(.31,1.85,.41,.07,.19,.065,cream)
 // Ponytail, ribbon and leather daypack
 if(style===1){
  box(0,2.02,-.48,.3,.24,.34,shirt);box(0,1.86,-.46,.35,.36,.35,hair)
  box(0,1.78,-.65,.42,.55,.39,hair);box(0,2.03,-.93,.12,.13,.09,gold)
  box(0,1.49,-.72,.32,.2,.3,hair)
  for(let a of [-1,1])box(a*.18,2.04,-.84,.24,.18,.12,shirt)
 }
 if(look.bag===false)return
 box(0,.97,-.38,.56,.52,.33,'#9c4929')
 box(0,1.1,-.56,.58,.19,.075,'#da8142')
 box(0,.85,-.56,.41,.15,.08,'#c76630')
 box(0,1,-.61,.105,.13,.05,gold)
}
function pierDetails(){
 const red='#b32331',dark='#263d44',brass='#e7a943',pine='#286357',roof='#395961'

 part(0,2.5,-8,10,5,7,red)
 for(let i=-24;i<=24;i++){
  let x=i*.2,h=7.56-Math.abs(x)*.53
  part(x,h/2,-4.47,.2,h,.13,pick([red,'#c32e37','#aa2330']));part(x,h/2,-11.5,.202,h,.16,red)
 }
 for(let a of [-1,1]){
  let roll=-a*.49
  part(a*2.69,6.34,-8,6.2,.22,8.4,roof,cube,0,town,roll)
  part(a*2.69,6.3,-12.22,6.24,.26,.23,cream,cube,0,town,roll)
  part(a*2.69,6.3,-3.76,6.24,.26,.23,cream,cube,0,town,roll)
  for(let j=0;j<15;j++)part(a*2.69,6.48,-4-j*.55,6.18,.09,.06,dark,cube,0,town,roll)
  part(a*4.91,2.52,-4.32,.23,5.04,.26,cream)
  part(a*3,2,-4.31,3,2.7,.15,cream)
  part(a*3,2,-4.21,2.79,2.49,.12,'#f5b258')
  for(let k=-1;k<=1;k++)part(a*3+k*.7,2,-4.12,.07,2.5,.09,dark)
  for(let y of [1.18,2.59])part(a*3,y,-4.11,2.83,.09,.1,dark)
  part(a*3,1,-3.95,3.16,.14,.75,wood)
  for(let j=-4;j<=4;j++)part(a*3+j*.31,1.19,-3.83,.31,.21,.44,brass,ball,.4)
  for(let j=0;j<10;j++){
   let x=a*3-1.44+j*.32,c=j%2?red:cream
   part(x,3.38,-3.8,.321,.12,1.25,c)
   part(x,3.21,-3.21,.321,.28,.1,c)
  }
  part(a*.57,1.58,-4.29,1.13,3.16,.19,dark)
  part(a*.57,1.88,-4.17,.93,2.24,.08,glass)
  part(a*.18,1.38,-4.08,.06,.5,.07,brass)
  part(a*1.23,1.66,-4.27,.15,3.32,.26,cream)
  part(a*3.88,4.21,-4,.52,.36,.52,dark,cyl)
  part(a*3.88,3.98,-4,.33,.27,.33,cream,ball)
 }
 sign(0,4.19,-4.09,6.75,1.23,'BeaverTails',red)
 sign(0,3.28,-4,2.5,.35,'PIER 6  •  145 QUEENS QUAY W',dark)
 sign(.57,1.97,-4.09,.76,.36,'OPEN',pine)
 for(let x of [-.86,0,.86]){
  part(x,5.91,-4.31,.87,1.51,.15,cream)
  part(x,5.91,-4.2,.73,1.35,.1,glass)
  part(x,5.91,-4.11,.74,.07,.08,cream)
  part(x,5.91,-4.11,.05,1.36,.08,cream)
 }
 // York Street Slip, mooring posts and taxi
 for(let x of [-13,-7]){
  for(let z=1;z<14;z+=2){part(x,.43,z,.17,1,.17,iron);part(x,.95,z,.21,.09,.21,brass)}
  for(let y of [.45,.89])part(x,y,7.13,.06,.06,12.6,iron)
 }
 for(let y of [.45,.89])part(-10,y,.73,6,.06,.06,iron)
 part(-10,.44,.73,.14,1,.14,iron)
 const cone=new T.ConeGeometry(.5,1,9)
 for(let x of [-4.8,4.8,-2.25,2.25]){
  block(x,-2.72,1,1)
  part(x,.38,-2.72,1,.76,1,'#ac5536',cyl)
  part(x,.73,-2.72,1.12,.16,1.12,'#d37d52',cyl)
  for(let j=0;j<33;j++){
   let u=x+rand()*.92-.46,v=-3.18+rand()*.92,h=.3+rand()*.71
   part(u,.8+h*.45,v,.08,h,.07,pine)
   part(u,.8+h,v,.19,.27,.19,pick(['#ff8a81','#ffbf33','#ad81dd',cream]),ball)
  }
 }
 // Wraparound café interior
 base=inside
 part(0,6,1,13,.2,11,'#efd9b7')
 part(0,3,6.64,13,6,.2,'#eed4a3')
 for(let a of [-1,1]){
  part(a*6.45,3,1.35,.2,6,10.7,'#ffe0b5')
  part(a*6.29,.72,1.35,.14,1.44,10.7,pine)
  part(a*6.19,1.45,1.35,.19,.1,10.7,wood)
  part(a*3.5,2.78,6.45,4.42,3.7,.12,glass)
  for(let i=-2;i<=2;i++)part(a*3.5+i,2.78,6.32,.11,3.75,.15,cream)
  part(a*3.5,3.51,6.31,4.5,.1,.16,cream)
 }
 part(0,1.94,6.42,2.31,3.88,.18,pine)
 part(0,2.35,6.29,1.98,2.62,.1,glass)
 let back=group(inside);back.rotation.y=Math.PI
 sign(0,4.25,-6.26,2,.49,'EXIT  •  PIER 6',pine,cream,back)
 for(let z=-3;z<7;z+=1.5)part(0,5.78,z,13,.24,.23,wood)
 base=rooms[0]
 for(let x=-3.28;x<=3.3;x+=.19)part(x,.63,.16,.15,1.11,.08,'#a62c2a')
 for(let y of [.14,1.13])part(0,y,.22,7,.07,.07,brass)
 sign(0,.63,.23,2.58,.72,'PIER SIX  •  TORONTO',red)
 for(let a of [-1,1]){
  let x=a*1.73
  part(x,2.52,-3.67,2.27,1.9,.12,dark)
  let menu=a<0?['PASTRIES','Classic  🪙60','Maple  🪙70','Maple cookie  🪙40']:['PIER SHOP','Cocoa  🪙40','Postcard  🪙90','Beaver plush  🪙220']
  menu.forEach((t,i)=>sign(x,3.19-i*.44,-3.57,2.14,.41,t,dark,i?cream:'#ffd673'))
  for(let j=0;j<4;j++){
   let u=a*(1.38+j*.5)
   part(u,1.42,-.41,.48,.07,1,iron)
   for(let z of [-.68,-.16]){
    part(u,1.54,z,.45,.18,.54,'#d58432',ball)
    for(let k=-1;k<=1;k++)part(u+k*.093,1.62,z,.04,.035,.36,j%2?cream:'#6e3623',cube,.38)
   }
  }
  for(let u of [1.04,3.25])part(a*u,1.71,.04,.05,.69,.05,brass)
  part(a*2.14,2.04,-.4,2.29,.06,1.08,wood)
  sign(a*2.14,1.86,.09,1.52,.28,a<0?'CINNAMON':'CHOCOLATE',pine)
  for(let z of [1.3,4.34]){
   let u=a*5.19
   part(u,.55,z,.17,1.1,.17,iron,cyl)
   part(u,1.09,z,1.57,.12,1.57,wood,cyl)
   part(u,1.25,z,.27,.29,.27,cream,cyl)
   for(let j=0;j<8;j++)part(u+rand()*.36-.18,1.46+rand()*.14,z+rand()*.36-.18,.17,.34,.17,pine,ball)
   for(let v of [-1,1]){
    part(u,.36,z+v,.19,.72,.19,iron,cyl)
    part(u,.74,z+v,.71,.13,.71,red,cyl)
   }
  }
 }
 for(let x of [-3.25,3.25]){
  part(x,4.69,1.1,.04,2.12,.04,iron)
  part(x,3.61,1.1,.93,.56,.93,brass,cone)
  part(x,3.32,1.1,.46,.42,.46,cream,ball)
 }
 let glow=new T.PointLight(0xffdb9e,14,10)
 glow.position.set(0,3,1);inside.add(glow)
}

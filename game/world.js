const $=id=>document.getElementById(id),T=THREE,canvas=$('view'),R=new T.WebGLRenderer({canvas,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(46,1,.1,260),sun=new T.DirectionalLight(0xffe5bf,2.5),hemi=new T.HemisphereLight(0xfff8e4,0xb5c4db,1.62)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-36,right:36,top:28,bottom:-28,far:105});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.position.set(-25,37,18);scene.add(sun,hemi)
scene.fog=new T.FogExp2(0xabcfdc,.008)
let seed=846;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const pick=a=>a[Math.floor(rand()*a.length)],cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5,0),cyl=new T.CylinderGeometry(.5,.5,1,16),mat=new T.MeshStandardMaterial({roughness:.87}),batches=new Map(),o=new T.Object3D()
function group(parent=scene){let g=new T.Group;parent.add(g);return g}
let town=group(),inside=group(),base=town
function part(x,y,z,w,h,d,c,geo=cube,rot=0,p=base){
 if(!batches.has(p))batches.set(p,new Map)
 let m=batches.get(p);if(!m.has(geo))m.set(geo,[])
 o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,rot,0);o.updateMatrix();m.get(geo).push([o.matrix.clone(),new T.Color(c)])
}
function bake(){for(let [p,m] of batches)for(let [geo,arr] of m){let a=new T.InstancedMesh(geo,mat,arr.length);arr.forEach(([v,c],i)=>{a.setMatrixAt(i,v);a.setColorAt(i,c)});a.castShadow=a.receiveShadow=true;p.add(a)}batches.clear()}
function sign(x,y,z,w,h,name,bg,fg='#fff4d6',p=base){
let a=document.createElement('canvas');a.width=1024;a.height=Math.round(1024*h/w);let c=a.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,a.width,a.height);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(10,10,1004,a.height-20);c.fillStyle=fg;c.font='bold '+Math.min(a.height*.63,1450/name.length)+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(name,512,a.height*.49,965);let tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;let a1=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));a1.position.set(x,y,z);p.add(a1)}
const shops=['Harbour & Honey','North Pier Coffee','Lakeside Studio'],xs=[0,-14,14],tones=['#9a3529','#156458','#304989'],cream='#fff1c7',iron='#233948',wood='#995435',glass='#3c6779'
let blocks=[],movers=[],boats=[],foliage=[]
function block(x,z,w,d){blocks.push([x,z,w/2+.32,d/2+.32])}
part(0,-.57,-4,63,1,36,'#d2bda0')
for(let i=-31;i<=31;i++)for(let j=0;j<11;j++)part(i,-.06,j-4,.985,.11,.985,pick(['#dfcaae','#e6d4ba','#d9c5aa']))
for(let i=0;i<32;i++){for(let j=-3;j<3;j++)part(j*10.5+5.25,-.065,6.65+i*.23,10.48,.12,.219,pick(['#c58b59','#d19a6a','#b88059','#dfaa77']))}
for(let j=-31;j<=31;j+=3){part(j,.4,13.65,.21,.95,.21,wood);part(j,.93,13.65,.26,.11,.26,iron)}
for(let y of [.35,.8])part(0,y,13.65,62,.055,.055,iron)
part(0,-.15,-17,135,.2,8,'#56616a')
for(let i of [-19,-17.6,-16,-14.6])part(0,-.025,i,129,.06,.09,'#cdd3ca')
for(let j=-32;j<34;j+=4)part(j,.01,-16.8,2,.02,.11,cream)
for(let i=0;i<10;i++)part(7,.01,-20+i*.68,3,.02,.36,cream)
for(let i=-27;i<28;i+=9){part(i,3.2,-12,.1,6.5,.1,iron);part(i,6.3,-15,.09,.09,6,iron)}
part(0,6,-15,140,.04,.04,iron)
function building(x,z,w,h,b){
part(x,h/2,z,w,h,7,b);part(x,h,z,w+.3,.36,7.2,cream)
for(let i=-w/2+.7;i<w/2;i+=1.5)for(let y=1.5;y<h-.7;y+=2.1)part(x+i,y,z+3.55,1.12,1.48,.12,pick([glass,'#638a99','#81a2ad','#294357','#f8ce8c']))
}
for(let i=-10;i<=10;i++)building(i*9,-41-rand()*15,8+rand(),(i===-3||i===-2?5:10)+rand()*8,pick(['#7798ac','#86adbd','#bcc7cf','#a49896']))
for(let i=-9;i<=9;i++)building(i*7,-28,6.9,5+rand()*(i===-2||i===-1?3:9),pick(['#b3795f','#8ba1ad','#aba6a0']))
// tower shaft, observation decks, antenna
let tower=-16;let mast=group(town);base=mast;mast.scale.set(1,.43,1);
part(tower,19,-46,1,38,1,'#eee3d2',new T.CylinderGeometry(.51,1.85,1,12))
for(let [y,w,h,c] of [[32,3,2,cream],[33,5.3,1,iron],[33.8,5.7,.68,cream],[34.4,4.9,.6,'#ac4734'],[38,1,7,cream],[41,1.8,1,iron],[45,.42,8,cream],[49,.22,3,'#ce3024']])part(tower,y,-46,w,h,w,c,cyl)
base=town;for(let [i,x] of xs.entries()){
let c=tones[i],b=['#c86c48','#688b82','#dbaf83'][i],h=[8.6,7.9,9.3][i]
block(x,-8,10,7);part(x,h/2,-8,10,h,7,b)
for(let j=0;j<250;j++)part(x+rand()*9.8,4.8+rand()*(h-5),-4.49,.25+rand()*.35,.12,.04,pick(['#efa87a',b,'#a3614c']))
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
for(let j=0;j<24;j++){let a=x-4.6+j*.4,k=j%2?cream:c;part(a,3.57,-3.87,.402,.14,1.5,k);part(a,3.35,-3.15,.402,.4,.13,k)}
sign(x,4.19,-4.08,8.5,.96,shops[i],c)
for(let a of [-4.7,4.7]){part(x+a,.54,-3.45,.9,1,.9,wood,cyl);part(x+a,1.45,-3.45,1.35,1.55,1.35,'#5e913f',ball)}
}
function tree(x,z,s=1){
block(x,z,1,1);part(x,1.7,z,.45,3.4,.45,wood,cyl);let g=group(town);g.position.set(x,2.6,z);foliage.push(g)
for(let j=0;j<33;j++){let a=rand()*6.28,r=rand()*1.92;part(Math.cos(a)*r,rand()*2.5+1.7-r*.61,Math.sin(a)*r,2*s,2*s,2*s,pick(['#779532','#99b634','#427b46','#659638','#b7be41']),ball,rand(),g)}
}
for(let x of [-27,-21,-7,7,21,27])tree(x,-3)
for(let x of [-27,-19,-10,10,19,27]){
part(x,.1,4,4,.38,2.5,cream);part(x,.31,4,3.82,.12,2.32,'#709448');block(x,4,4,2.5);tree(x,4)
for(let j=0;j<48;j++)part(x-1.8+rand()*3.6,.52,3+rand()*2,.33,.42,.33,pick(['#497642','#8da338','#ff765c','#ffbb32','#fff6af']),ball)
}
for(let x of [-24,-13,-6,6,13,24]){
block(x,8,.35,.35);part(x,1.96,8,.13,4,.13,iron,cyl);part(x,.46,8,.34,.92,.34,iron,cyl);part(x,4,8,.56,.84,.56,cream,cyl);part(x,4.48,8,1,.27,1,iron,cyl)
let a=x+Math.sign(x)*2;block(a,8,2.7,.8)
for(let dx of [-1,1])part(a+dx,.36,8,.13,.71,.8,iron)
for(let j=0;j<4;j++)part(a,.76,7.7+j*.2,2.6,.13,.18,wood)
for(let j=0;j<3;j++)part(a,.95+j*.19,7.65,2.6,.17,.1,wood)
}
sign(-6,3.26,8.23,2.4,.55,'HARBOURFRONT','#175675')
for(let x of [-29,29])for(let z of [1,8]){part(x,1.5,z,.1,3,.1,iron);part(x,3,z,4,.6,4,'#d85038',new T.ConeGeometry(.5,1,10));part(x,1,z,2,.16,2,cream,cyl);block(x,z,2,2)}
for(let j=0;j<6;j++){
let g=group(town),w=j?3.6:15;part(0,.92,0,w,1.45,2.2,j?pick([cream,iron,'#d66538']):'#d63633',cube,0,g)
part(0,1.86,0,w*.88,1,2,glass,cube,0,g);part(0,2.46,0,w*.93,.19,2.1,cream,cube,0,g)
for(let a=-w*.43;a<w*.46;a+=1.45)part(a,1.9,1,.12,1,.1,iron,cube,0,g)
for(let a of [-1,1])part(a*w*.32,.39,0,.7,.76,2.3,iron,cube,0,g)
g.position.z=j?-19:-15;movers.push(g)}
let water=new T.Mesh(new T.PlaneGeometry(195,170,95,95),new T.MeshStandardMaterial({color:0x188caf,roughness:.26,metalness:.22,flatShading:true}));water.rotation.x=-Math.PI/2;water.position.set(0,-.64,31);town.add(water)
for(let j=0;j<14;j++){let g=group(town);g.position.set(j*9-58,0,19+rand()*13);boats.push(g)
part(0,0,0,5,.95,2,cream,ball,0,g);part(0,.6,0,2,.9,1.45,glass,cube,0,g);part(0,1.1,0,2.4,.14,1.7,cream,cube,0,g);part(0,2.9,0,.07,5,.07,iron,cube,0,g)}
for(let j=0;j<450;j++)part(rand()*110-55,-.5,14+rand()*30,.35+rand()*1.2,.025,.09,'#b6ece2')
base=inside
for(let j=0;j<32;j++)part(0,-.1,j*.41-4,13,.2,.405,pick(['#bb8257','#d19363','#cc8e55']))
part(0,3,-4,13,6,.3,'#ffe1af')
for(let x of [-6.45,6.45])part(x,2,1,.2,4,10,'#e4a870')
for(let x of [-4.7,4.7]){
part(x,2,-3.7,3.5,4,.4,wood)
for(let y of [.6,1.6,2.6,3.6]){part(x,y,-3.38,3.3,.1,.53,cream);for(let j=0;j<7;j++)part(x-1.35+j*.45,y+.33,-3.34,.4,.56,.39,pick([iron,cream,'#b94f44','#799e78']),cyl)}
}
part(0,.61,-.45,7,1.22,1.1,wood);part(0,1.29,-.45,7.4,.16,1.34,cream)
let rooms=xs.map((x,i)=>{let g=group(inside);sign(0,4.25,-3.76,5.8,1.1,shops[i],tones[i],cream,g);part(0,.65,.11,6.8,1,.06,tones[i],cube,0,g)
for(let k=0;k<5;k++)part(-3+k*.5,1.55,-.32,.46,i?.6:.35,.5,i?tones[i]:'#ed9823',[ball,cyl,cube][i],0,g)
part(0,.01,3,5,.02,2.8,tones[i],cube,0,g);return g})
for(let x of [-4,4]){part(x,5,-1,.04,2,.04,iron);part(x,4,-1,1.1,.45,1.1,wood,cyl);part(x,3.7,-1,.52,.48,.52,cream,ball)}
base=town
function person(p,shirt,hair,skin,style=0,cap=false){
let g=group(p);function box(x,y,z,w,h,d,c,k=g){part(x,y,z,w,h,d,c,cube,0,k)}
let legs=[-1,1].map(a=>{let l=group(g);l.position.set(a*.157,.7,0);box(0,-.29,0,.267,.58,.33,iron,l);box(0,-.59,.055,.28,.18,.45,cream,l);box(a*.43,.98,0,.21,.53,.33,shirt);box(a*.43,.72,0,.19,.22,.26,skin);return l})
box(0,.99,0,.68,.72,.46,shirt);box(0,1.26,0,.73,.12,.5,cream);box(0,1.68,0,.79,.75,.72,skin);box(0,2,0,.9,.29,.79,hair);box(-.32,1.85,.34,.24,.2,.11,hair);box(0,1.74,-.29,.89,style?.96:.47,.32,hair)
for(let a of [-1,1]){box(a*.19,1.65,.37,.085,.126,.05,iron);box(a*.3,1.53,.37,.12,.05,.04,'#df896c');box(a*.42,1.82,0,.11,.29,.72,hair)}
if(cap){box(0,2.19,0,.97,.23,.92,shirt);box(0,2.12,.41,.9,.09,.4,shirt)}
g.legs=legs;return g}
let npcs=xs.map((x,i)=>{let g=person(rooms[i],tones[i],wood,'#e8a570',1,true);g.position.set(0,0,-1.66);return g})
let walkers=Array.from({length:9},(_,i)=>{let g=person(town,pick([...tones,'#ffb837','#466b9b']),pick([iron,wood]),pick(['#ffc38e','#965633']),i%2,i%3==0);g.scale.setScalar(.87);return g})
let gem=group(town);part(0,0,0,.76,.94,.12,cream,cube,0,gem);for(let j=0;j<3;j++)part(0,j*.15-.1,.08,.54,.04,.02,wood,cube,0,gem)
bake()

let clouds=group(town)
for(let j=0;j<18;j++){let x=rand()*220-110,y=17+rand()*18;for(let k=0;k<6;k++)part(x+rand()*11,y+rand()*2,-70,9,2+rand()*3,6,'#fffaf2',ball,0,clouds)}
let birds=group(town)
for(let i=0;i<9;i++)for(let w of [-1,1])part(i*2+w*.31,Math.sin(i)*1.5,0,.77,.095,.25,'#354456',ball,w*.65,birds)
bake()

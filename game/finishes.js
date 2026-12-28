// The Harbour Square towers, with continuous balcony strips and recessed glazing.
for(let [x,z,h,w] of [[27,-43,118*skylineScale,10.4],[14,-63,23.5,9.2],[48,-66,21.7,10.8]]){
 let g=model(town,x,0,z),b=g.put
 b(0,h*.5,0,w,h,8.3,'#6d7b80',forms.softEdge)
 let floors=Math.round(h/1.85)
 for(let k=0;k<floors;k++){
  let y=h*(k+.5)/floors
  for(let side of [-1,1]){
   b(0,y-.83,side*4.39,w+.36,.14,1.24,'#e5dbca')
   b(0,y-.45,side*4.9,w+.25,.62,.052,'#61818a')
   b(0,y-.12,side*4.9,w+.25,.06,.078,iron)
   b(side*w*.5,y-.83,0,.61,.14,9.8,'#e4dbcb')
   for(let n=-4;n<=4;n++){
    b(n*w*.109,y,side*4.17,w*.099,1.6,.06,pick(['#365564','#597c8b','#426578','#afaaa0']))
    b(n*w*.109,y-.43,side*4.95,.046,.71,.048,iron)
   }
   for(let n=-2;n<=2;n++)b(side*(w*.5+.02),y,n*1.59,.09,1.47,1.39,glass)
  }
 }
 b(0,h,0,w+.57,.22,9.96,cream);b(0,h+.57,0,w*.48,1.03,4.72,'#a6a294')
 for(let j=-1;j<=1;j++)b(j*1.22,h+1.16,0,.89,.22,.89,iron,cyl)
}
// Aggregate, rain streaks, recessed equator and reed beds at the park sculpture.
{
 const tile=document.createElement('canvas');tile.width=tile.height=512
 const c=tile.getContext('2d')
 c.fillStyle='#beb8a9';c.fillRect(0,0,512,512)
 for(let k=0;k<1200;k++){
  c.fillStyle=pick(['#6d66530c','#fffce80c','#7c796d0c'])
  c.fillRect(rand()*512,rand()*512,rand()*5,rand()*180)
 }
 for(let k=0;k<50000;k++){
  c.fillStyle=pick(['#5b514657','#fffbed72','#8d847943'])
  c.fillRect(rand()*512,rand()*512,rand()*2.7,rand()*2.2)
 }
 let grain=new T.CanvasTexture(tile);grain.colorSpace=T.SRGBColorSpace
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(2,2)
 for(let m of folly.children)if(m.geometry?.type==='SphereGeometry'&&m.material.side===T.DoubleSide){
  m.material.color.set('#ffffff');m.material.map=grain;m.material.bumpMap=grain;m.material.bumpScale=.058;m.material.flatShading=false
 }
 folly.scale.setScalar(1.12);folly.position.y=2.96
 const basin=model(town,5,0,24.75)
 basin.put(0,.13,0,7.66,.22,4.44,'#827967',cyl)
 basin.put(0,.25,0,7.33,.043,4.12,'#466e6b',cyl)
 for(let j=0;j<200;j++){
  let a=rand()*Math.PI+.03,r=.85+rand()*.23
  let x=3.89*r*Math.cos(a),z=-2.14*r*Math.sin(a)
  if(Math.abs(x)<2.08)continue
  let h=.34+rand()*.61
  part(x,.19+h*.5,z,.026,h,.04,pick(['#999344','#9b854b','#6d7d41','#d3b472']),cube,a,basin,rand()*.5-.25)
  if(j%6===1)basin.put(x,.18+h,z,.06,.18,.06,'#94643e',cyl)
 }
 for(let j=0;j<28;j++)part(-2.65+.174*j,1.562,25.1,.163,.024,1.96,j%3?'#93603c':'#ac7549')
 for(let z of [24.23,25.98])for(let y of [1.7,1.99,2.35])part(-.23,y,z,5.12,.027,.027,'#534138')
}

// Each shop stocks its own goods, from pastry boxes to marine charts.
rooms.forEach((room,i)=>{
 const b=(x,y,z,w,h,d,color,geo=cube,rot=0)=>part(x,y,z,w,h,d,color,geo,rot,room)
 const accent=tones[i],trim=['#bd894d','#b67b42','#a26c3b','#b8816c','#927052'][i]
 const palette=[['#e6ba78','#973c2a','#bc7134'],['#5d3928','#965a30','#427a6b'],['#ab4340','#e1ac38','#305674'],['#d36584','#ffb546','#e8e1d8'],['#cb6136','#658a98','#cfb67e']][i]
 for(let side of [-1,1]){
  const x=side*4.7
  for(let dx of [-1.58,1.58])b(x+dx,2.01,-3.17,.081,3.99,.24,trim)
  for(let row=0;row<4;row++){
   let y=.66+row
   b(x,y-.04,-3.095,3.28,.071,.058,trim)
   if(row===3&&i!==2){
    sign(x,y+.33,-3.03,2.85,.51,[['FRESH BAKES','TO GO'],['SINGLE ORIGIN','HOUSE BLEND'],[],['FRESH CUT','IN SEASON'],['SAILING','LAKE CHARTS']][i][+(side>0)],accent,cream,room)
    continue
   }
   for(let j=0;j<5;j++){
    let u=x-1.24+j*.615,col=palette[(j+row)%3],h=.41+rand()*.19
    if(i===0){
     if(side<0){
      for(let k=0;k<(j+row)%3+1;k++){
       b(u,y+.098+k*.2,-3.3,.55,.184,.44,col,forms.softEdge)
       b(u,y+.16+k*.2,-3.3,.574,.055,.47,cream)
       b(u,y+.106+k*.2,-3.05,.07,.18,.018,accent)
      }
     }else{
      b(u,y+h/2,-3.28,.41,h,.4,col,cyl);b(u,y+h,-3.28,.437,.074,.437,iron,cyl)
      b(u,y+.24,-3.07,.25,.154,.016,cream)
      b(u,y+.24,-3.055,.084,.087,.022,accent,ball)
     }
    }else if(i===1){
     b(u,y+h/2,-3.33,.464,h,.34,col,forms.tailored)
     b(u,y+h,-3.33,.456,.114,.14,trim)
     b(u,y+h*.54,-3.15,.267,.25,.026,cream)
     b(u,y+h*.54,-3.126,.107,.13,.019,col,ball)
    }else if(i===2){
     for(let k=-1;k<=1;k++){
      let d=u+k*.168,ink=palette[(j+k+row+3)%3]
      b(d,y+h*.5,-3.34,.14,h,.41,k?ink:cream,forms.softEdge)
      b(d,y+.12,-3.126,.13,.038,.021,trim)
      b(d,y+h-.09,-3.126,.092,.024,.021,trim)
     }
    }else if(i===3){
     b(u,y+.14,-3.32,.38,.27,.38,trim,cyl)
     for(let k=-1;k<=1;k++){
      b(u+.115*k,y+.39,-3.32,.027,.37,.029,'#3e6746')
      b(u+.115*k,y+.58-.09*Math.abs(k),-3.31,.24,.23,.22,col,ball)
      b(u+.115*k,y+.58-.09*Math.abs(k),-3.21,.081,.08,.07,yellow,ball)
     }
    }else if(side<0){
     for(let k=0;k<5;k++)b(u,y+.07+k*.099,-3.32,.49,.088,.48,col,cyl)
     b(u,y+.26,-3.061,.126,.48,.035,cream)
    }else{
     for(let k=-1;k<=1;k++){
      b(u+k*.144,y+h*.53,-3.33,.137,h*1.05,.136,cream,cyl)
      b(u+k*.144,y+.32,-3.33,.142,.073,.142,col,cyl)
     }
    }
   }
  }
  for(let j=0;j<6;j++)b(side*6.06,1.4,j*1.5-2.51,.09,2.7,.053,trim)
 }
 // Rounded point-of-sale terminal, printed receipts and countertop service bell.
 b(.84,1.396,-.15,.41,.055,.35,iron,forms.softEdge)
 b(.84,1.51,-.16,.085,.24,.083,iron,cyl)
 b(.84,1.68,-.13,.52,.37,.08,iron,forms.tailored)
 b(.84,1.68,-.078,.447,.293,.022,'#9dd3c3')
 for(let j=0;j<3;j++)b(.81,1.74-.065*j,-.061,.29-.048*j,.021,.012,accent)
 b(-.66,1.408,-.094,.29,.05,.29,iron,cyl)
 b(-.66,1.45,-.094,.24,.153,.24,'#d5a553',ball)
 b(-.66,1.545,-.094,.055,.067,.055,iron,cyl)
 if(i){
  for(let j=-16;j<=16;j++)b(j*.2,.608,.152,.18,1.06,.043,j%4?accent:trim)
  for(let y of [.12,1.16])b(0,y,.199,6.98,.051,.088,trim)
  sign(0,.65,.185,3.15,.62,['','PIER ROASTERS','LOCAL EDITIONS','FRESH DAILY','SAIL & SUPPLY'][i],accent,cream,room)
 }
 if(i===3||i===4)for(let j=0;j<3;j++){
  let u=1.56+j*.7
  if(i===3){
   b(u,1.595,-.39,.45,.47,.45,'#4b807c',cyl)
   for(let k=0;k<8;k++){
    let x=u+Math.sin(k*2.4)*.213,z=-.39+Math.cos(k*2.4)*.19,h=2+rand()*.23
    b(x,(h+1.77)*.5,z,.028,h-1.77,.028,'#345f41',cyl)
    b(x,h,z,.293,.31,.26,palette[j],ball)
   }
  }else{
   b(u,1.52,-.4,.64,.22,.39,trim,forms.hull)
   b(u,1.88,-.4,.031,.76,.028,iron,cyl)
   b(u,1.65,-.4,.155,.156,.16,j===1?accent:cream,sail)
  }
 }
 // Herringbone edging on the entry rug and matching timber ceiling battens.
 for(let x of [-2.43,2.43])b(x,.023,3,.04,.005,2.74,cream)
 for(let j=0;j<26;j++)for(let z of [1.7,4.3])b(-2.31+j*.185,.024,z,.112,.005,.095,cream,cube,.785)
 for(let z=-3;z<7;z+=1.5)b(0,5.64,z,12.58,.06,.156,trim)
 for(let x of [-2.8,2.8])for(let y of [1.53,4.13])b(x,y,-3.74,.06,.68,.055,trim)
})
bake()
// The boardwalk strips beside the water-taxi slip were laid in a darker stain, which read as a hard seam
// in the middle of the opening view. Give each strip the colour of the plank run in the same row.
{
 const planks=town.children.filter(n=>n.isInstancedMesh&&n.geometry===cube),dark=new T.Color(wood),c=new T.Color(),m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),k=new T.Vector3()
 const rows=new Map(),strips=[]
 for(let mesh of planks)for(let j=0;j<mesh.count;j++){
  mesh.getMatrixAt(j,m);m.decompose(p,q,k)
  if(Math.abs(p.y+.065)>.001||Math.abs(k.z-.219)>.001)continue
  mesh.getColorAt(j,c)
  if(Math.abs(k.x-10.48)<.01&&p.x>0&&p.x<10)rows.set(p.z.toFixed(2),c.clone())
  else if((Math.abs(k.x-8)<.01||Math.abs(k.x-7)<.01)&&Math.abs(c.r-dark.r)+Math.abs(c.g-dark.g)<.01)strips.push([mesh,j,p.z.toFixed(2)])
 }
 for(let [mesh,j,row] of strips)if(rows.has(row)){mesh.setColorAt(j,rows.get(row));mesh.instanceColor.needsUpdate=true
  // Close the hairline gap to the neighbouring run.
  mesh.getMatrixAt(j,m);m.decompose(p,q,k);k.x+=.03;mesh.setMatrixAt(j,m.compose(p,q,k));mesh.instanceMatrix.needsUpdate=true}
}

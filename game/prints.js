// Original illustrations for the framed prints. Labels and subjects share the same key.
const printTitles=[
 ['Maple','Honey','Cinnamon','Croissant','Blueberries','Strawberry'],
 ['Espresso','Oat latte','Mocha','Coffee beans','Iced coffee','Cappuccino'],
 ['The Islands','York Slip','Lake Ontario','Sunset','CN Tower','Sailboat'],
 ['Tulips','Daisies','Sunflowers','Poppies','Lavender','Wild roses'],
 ['Sailboat','Compass','Lighthouse','Anchor','Waves','Life ring']
]
function hangPrint(panel,u,i,j){
 const name=printTitles[i][j],a=document.createElement('canvas');a.width=a.height=192
 const c=a.getContext('2d'),paper='#fff0cf',ink='#223c41',red='#bf493a',gold='#f4b43e',brown='#793d28',green='#387464'
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function oval(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,r,0,Math.PI*2);c.fill()}
 function line(color,w,...pts){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let p of pts)c.lineTo(...p);c.stroke()}
 function poly(color,...pts){c.fillStyle=color;c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.fill()}
 rect(0,0,192,192,['#e4bb85','#85afa3','#e39b79','#ebd698','#77a8b9'][i])
 oval(96,96,81,81,['#fee2ac','#b4cdb1','#ffce8d','#fff1cb','#add5cf'][i])
 if(i===0){
  if(j===0){
   poly(red,[95,21],[112,63],[132,49],[125,89],[160,72],[153,95],[172,102],[127,136],[130,145],[60,145],[64,134],[21,103],[38,93],[33,69],[68,87],[61,48],[81,63])
   line(brown,5,[96,67],[96,166])
  }else if(j===1){
   rect(46,71,98,81,brown);rect(51,76,88,70,gold);rect(57,54,77,19,ink);rect(52,52,88,10,brown)
   rect(54,94,82,38,paper);oval(95,113,16,10,gold);for(let x of [86,97])rect(x,104,5,18,ink)
   oval(90,100,8,5,'white',-.5);oval(102,100,8,5,'white',.5);rect(58,79,6,10,paper)
   line(brown,6,[119,35],[166,88]);for(let k=0;k<4;k++)oval(116+k*5,31+k*5,12,4,'#d28633',-.72)
  }else if(j===2){
   for(let k=0;k<3;k++){let x=34+k*21;line('#9e4829',20,[x,133],[x+60,54]);oval(x,133,10,9,brown);oval(x,133,5,4,gold)}
   line(red,9,[57,77],[118,120])
  }else if(j===3){
   for(let k=-3;k<=3;k++)oval(96+k*18,86+k*k*4,18,31-Math.abs(k)*5,k%2?'#ce7228':gold,k*.29)
  }else for(let k=0;k<5;k++){
   let x=55+k%3*40,y=k<3?77:118
   if(j===4){oval(x,y,22,22,'#374e85');oval(x-5,y-6,7,5,'#8e9bce')}
   else{oval(x,y,18,21,red);oval(x,y-18,14,5,green);for(let n=-1;n<=1;n++)oval(x+n*8,y,2,3,paper)}
  }
 }else if(i===1){
  if(j===3){for(let k=0;k<5;k++){let x=54+k%3*41,y=k<3?67:124;oval(x,y,19,27,brown,.5);line('#e3ae78',3,[x+9,y-20],[x-4,y],[x-9,y+20])}}
  else{
   let h=[39,81,73,0,97,53][j],r=j?40:30
   oval(96,145,69,10,green);oval(136,124-h*.33,22,20,paper);oval(136,124-h*.33,14,13,green)
   rect(96-r,143-h,r*2,h,paper);oval(96,143-h,r,12,paper);oval(96,143-h,r-5,8,j===0?brown:'#ba793c')
   if(j===4){rect(62,55,68,81,brown);line(red,6,[112,69],[132,18]);for(let n=0;n<3;n++)rect(65+20*n,62+n%2*14,16,17,'#f1cca0')}
   else{for(let n=0;n<3;n++)line(paper,3,[78+n*17,118-h],[74+n*17,108-h],[80+n*17,97-h])}
   if(j===2||j===5)for(let n=-2;n<3;n++)oval(96+n*12,138-h,11,10,paper)
   if(j===1)for(let k=0;k<5;k++)oval(37,90+k*10,5,11,gold,k%2?.6:-.6)
  }
 }else if(i===3){
  for(let k=-1;k<=1;k++){
   let x=96+40*k,y=57+Math.abs(k)*28
   line(green,5,[96,166],[x,y]);oval(x+8,121,8,22,green,.69)
   if(j===4){
    for(let n=0;n<8;n++)oval(x+(n%2?4:-4),y+14-n*5,5,7,n%2?'#8561b9':'#664497',n%2?.5:-.5)
    continue
   }
   if(j===0){
    oval(x,y+6,16,17,red)
    for(let n=-1;n<2;n++)poly(n?'#db5140':'#f17a58',[x+15*n,y-21],[x+12*n-7,y+5],[x+12*n+7,y+5])
    continue
   }
   for(let n=0;n<9;n++){let t=n*6.28/9;oval(x+13*Math.cos(t),y+13*Math.sin(t),8,14,[red,'white',gold,'#da5841','#8962ba','#d07986'][j],t+1.57)}
   oval(x,y,10,10,j===2?brown:gold)
  }
 }else if(i===4&&[1,3,5].includes(j)){
  if(j===1){oval(96,96,61,61,ink);oval(96,96,54,54,paper);poly(red,[126,49],[105,104],[85,88]);poly(ink,[66,143],[105,104],[85,88])}
  if(j===3){oval(96,51,18,18,ink);oval(96,51,10,10,paper);line(ink,10,[96,69],[96,148]);line(ink,9,[60,83],[132,83]);line(ink,12,[40,113],[57,137],[96,151],[135,137],[152,113])}
  if(j===5){oval(96,96,64,64,red);rect(80,33,32,126,paper);rect(33,80,126,32,paper);oval(96,96,35,35,'#add5cf')}
 }else{
  oval(139,j===3?102:48,26,26,'#fff4ae');rect(0,110,192,82,'#387e8b')
  if(j===0&&i===2)for(let k=0;k<15;k++)oval(10+k*13,106,21,10+k%4*4,green)
  if(i===2&&j===1){rect(51,113,76,22,gold);rect(63,89,53,24,ink);rect(57,83,66,7,paper);for(let x of [22,160])rect(x,78,8,76,brown)}
  if(i===2&&j===4){rect(81,20,4,90,ink);rect(77,54,12,56,ink);oval(83,54,25,7,ink)}
  if(i===4&&j===2){poly(paper,[64,112],[74,45],[97,45],[106,112]);rect(66,65,36,18,red);rect(63,38,44,12,ink);rect(74,24,22,14,red)}
  if((i===2&&j===5)||(i===4&&j===0)){poly(paper,[90,28],[90,115],[33,115]);poly(red,[98,52],[132,115],[98,115]);poly(ink,[30,120],[150,120],[134,138],[49,138])}
  for(let k=0;k<22;k++)rect(k*37%190,143+k*13%46,20,3,'#8fcec8')
 }
 let tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace
 let mesh=new T.Mesh(new T.PlaneGeometry(1.53,1.61),new T.MeshBasicMaterial({map:tex}))
 mesh.position.set(u,3.65,-6.08);panel.add(mesh)
 sign(u,2.61,-6.07,1.56,.32,name.toUpperCase(),tones[i],cream,panel)
}

const clothesList=['Overalls','Sailor knit','Hoodie','Pleated dress','Peacoat','Varsity jacket','Quilted puffer','Market apron','Rain slicker','Argyle vest','Denim jacket','Harbour scarf']
const shades={skin:'Skin',hair:'Hair',iris:'Eyes',shirt:'Jacket',pants:'Bottoms',accent:'Trim',shoes:'Shoes'}
const haircuts=['Pixie','Ponytail','Long waves','Pigtails','Space buns','Curly crop','Braids','Bob','High bun','Side braid','Curtain bangs']
const accessories=['None','Round glasses','Headphones','Sunglasses','Flower clips','Star earrings','Pearl studs','Bow headband','Knit beanie']
function addStyle(b,style,hair,look){
 const trim=look.accent||'#ffbb52'
 if(style===8&&look.accessory!==8&&!look.cap){b(0,2.17,-.16,.42,.14,.34,trim);b(0,2.31,-.16,.52,.34,.49,hair)}
 if(style===9){
  for(let i=0;i<6;i++)b(.397+.045*(i%2),1.78-i*.132,.274+i*.028,.19,.18,.186,hair)
  b(.436,1.054,.432,.171,.086,.169,trim)
 }
 if(style===10)for(let a of [-1,1])for(let j=0;j<4;j++)b(a*(.108+j*.077),1.96-j*.049,.403,.139,.184,.106,hair)
 if(look.accessory===7){
  b(0,2.13,0,.94,.077,.81,trim)
  for(let side of [-1,1])b(.25+side*.118,2.145,.37,.207,.164,.106,trim)
  b(.25,2.148,.415,.086,.098,.097,cream)
 }
 if(look.accessory===8&&!look.cap){
  b(0,2.14,0,1.01,.175,.914,trim);b(0,2.259,0,.91,.218,.825,look.shirt)
  b(0,2.43,0,.21,.21,.205,cream)
  for(let j=-5;j<=5;j++)b(j*.08,2.141,.458,.018,.139,.014,look.shirt)
 }
 if(style===2)b(0,1.32,-.36,.88,1.06,.24,hair)
 for(let a of [-1,1]){
  const x=a*.52
  if(style===2||style===7){
   b(a*.42,1.46,.04,.15,style===2?.96:.49,.71,hair)
   if(style===2)b(a*.44,1.12,.34,.19,.43,.16,hair)
  }
  if(style===3||style===6){
   b(x,1.83,-.22,.22,.17,.26,trim)
   for(let j=0;j<4;j++)b(x+a*(style===3?.125:.06*(j%2)),1.66-j*.164,-.23-j*.056,.29-.026*j,.19,.3,hair)
   b(x+a*.09,1.13,-.401,.18,.07,.32,trim)
  }
  if(style===4&&look.accessory!==8&&!look.cap){b(x,2.08,0,.31,.2,.36,trim);b(x,2.26,0,.4,.35,.44,hair)}
  if(style===5)for(let j=0;j<4;j++)b(a*(.08+j*.13),2.06-j%2*.07,.04,.28,.37,.87,hair)
  let k=look.accessory
  if(k===6)b(a*.392,1.49,.334,.097,.097,.093,cream)
  if(k===1||k===3){
   for(let y of [1.55,1.76])b(a*.2,y,.436,.316,.037,.045,iron)
   for(let u of [.057,.34])b(a*u,1.655,.436,.038,.21,.04,iron)
   if(k===3)b(a*.2,1.66,.439,.276,.19,.04,'#244962')
   b(0,1.68,.43,.12,.04,.04,iron)
  }
  if(k===2){b(x,1.75,0,.19,.39,.43,trim);b(x,2,0,.095,.4,.12,iron);b(0,2.19,0,1.07,.08,.12,iron)}
  if(k===4||k===5){
   let y=k===4?1.88:1.38,u=a*(k===4?.37:.44)
   b(u,y,.452,.18,.068,.06,trim);b(u,y,.453,.065,.19,.06,trim);b(u,y,.49,.055,.055,.03,cream)
  }
 }
}
function lookOf(source){
 return Object.fromEntries([...Object.keys(shades),'style','clothes','accessory','cap','bag','name'].map(k=>[k,source[k]]))
}
let fitting,turn=0
function profile(){
 turn=.28
 let choices=(id,list)=>'<select id="'+id+'">'+list.map(t=>'<option>'+t+'</option>').join('')+'</select>'
 pop('Dressing room','<div id="closet"><div><div id="model"></div>'+btn('↻ Turn','turn+=Math.PI/2;previewLook()')+'</div><div id="options"><input id="nm" maxlength="13" aria-label="Name"><label>Clothing '+choices('clothes',clothesList)+'</label><label>Haircut '+choices('style',haircuts)+'</label><label>Accessories '+choices('accessory',accessories)+'</label><div class="swatches">'+Object.entries(shades).map(([k,t])=>'<label><input type=color id="'+k+'">'+t+'</label>').join('')+'</div><label><input type=checkbox id=hat> Cap</label> <label><input type=checkbox id=bag> Backpack</label></div></div><p>'+btn('Save look','dress()','gold')+btn('Shuffle outfit','shuffleLook()')+btn('Cancel','closeUI()')+'</p>','Personal style',true)
 for(let k in shades)$(k).value=s[k]
 $('nm').value=s.name;$('hat').checked=s.cap;$('bag').checked=s.bag
 for(let k of ['style','clothes','accessory'])$(k).selectedIndex=s[k]
 $('options').oninput=previewLook
 previewLook()
}
function selectedLook(){
 let a={name:$('nm').value.trim()||'Maya',clothes:$('clothes').selectedIndex,style:$('style').selectedIndex,accessory:$('accessory').selectedIndex,cap:$('hat').checked,bag:$('bag').checked}
 for(let k in shades)a[k]=$(k).value
 return a
}
// Use the same hair, outfit and accessories for the portrait and fitting room.
function drawPortrait(){
 let tile=$('avatar')
 tile.width=120;tile.height=132;tile.style.width='40px';tile.style.height='44px'
 renderOutfit(s,.27,true)
 tile.getContext('2d').drawImage(fitting.domElement,0,18,340,374,0,0,120,132)
}
function previewLook(){
 renderOutfit(selectedLook(),turn,false)
 $('model').append(fitting.domElement)
}
function renderOutfit(a,angle,portrait){
 if(!fitting){
  fitting=new T.WebGLRenderer({antialias:true});fitting.setSize(340,410,false)
 }
 let space=new T.Scene(),eye=portrait?new T.OrthographicCamera(-.76,.76,2.55,.72,.1,20):new T.OrthographicCamera(-1.23,1.23,2.7,-.26,.1,20)
 space.background=new T.Color('#b8dcd6');eye.position.set(0,0,6)
 let light=new T.DirectionalLight(0xfff1dc,2.2);light.position.set(4,6,5)
 space.add(new T.HemisphereLight(0xffffff,0xe4cfbc,1.85),light)
 let doll=person(space,a.shirt,a.hair,a.skin,a.style,a.cap,true,a);bake()
 doll.rotation.y=angle;fitting.render(space,eye)
 doll.traverse(n=>{if(n.isInstancedMesh)n.dispose()})
}
function shuffleLook(){
 for(let k of ['shirt','pants','accent','shoes'])$(k).value=pick(['#356971','#bf445e','#454777','#ea9536','#297f61','#f2d6a0','#925e96'])
 $('clothes').selectedIndex=Math.floor(rand()*clothesList.length);$('style').selectedIndex=Math.floor(rand()*haircuts.length)
 $('accessory').selectedIndex=Math.floor(rand()*accessories.length);previewLook()
}
function dress(){Object.assign(s,selectedLook());rebuild();closeUI()}

function extraClothes(b,k,shirt,denim,trim){
 const seam='#fff1cc'
 if(k===5){
  b(0,.97,.255,.048,.55,.04,seam)
  for(let j=0;j<4;j++)b(.021,.78+.114*j,.287,.036,.034,.018,trim)
  b(0,.71,0,.73,.094,.53,denim);b(0,.714,0,.74,.029,.54,seam)
  b(-.19,1.084,.269,.136,.145,.031,trim);b(-.19,1.084,.289,.068,.077,.02,seam)
 }else if(k===6){
  for(let j=0;j<4;j++)b(0,.694+j*.158,0,.784,.168,.597,shirt)
  b(0,.938,.31,.032,.65,.027,denim)
  b(0,1.19,.333,.05,.07,.034,trim)
  b(0,1.235,-.274,.72,.26,.32,shirt)
 }else if(k===7){
  b(0,.841,.287,.604,.626,.067,denim)
  b(0,.774,.329,.412,.19,.039,shirt)
  for(let a of [-1,1]){
   b(a*.204,1.19,.261,.067,.237,.065,trim)
   b(a*.204,1.109,.327,.049,.05,.026,seam)
  }
 }else if(k===8){
  b(0,.862,0,.764,.728,.561,shirt)
  b(0,1.22,-.24,.74,.34,.39,trim)
  b(0,.848,.292,.03,.692,.03,trim)
  for(let a of [-1,1]){
   b(a*.21,.771,.295,.2,.153,.041,denim)
   b(a*.21,.832,.327,.219,.045,.036,trim)
  }
 }else if(k===9){
  for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){
   let w=.155-Math.abs(j)*.052
   b(i*.175,1+j*.041,.269,w,.044,.024,i?trim:denim)
  }
  b(0,.69,0,.721,.108,.515,denim)
 }else if(k===10){
  b(0,.942,.252,.044,.606,.036,trim)
  for(let a of [-1,1]){
   b(a*.181,1.053,.268,.201,.165,.03,denim)
   b(a*.181,1.119,.295,.212,.057,.029,trim)
   b(a*.181,1.091,.318,.037,.035,.02,seam)
   b(a*.28,.803,.265,.019,.245,.019,trim)
  }
 }else{
  b(0,1.243,0,.801,.144,.613,trim)
  b(.167,1.016,.302,.196,.53,.103,trim)
  for(let j=0;j<3;j++)b(.167,.8+j*.065,.36,.202,.022,.016,denim)
  for(let j=0;j<5;j++)b(.093+j*.038,.723,.32,.026,.097,.076,trim)
 }
}

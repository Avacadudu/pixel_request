// In-game scrapbook. Media stays in IndexedDB, separately from resettable quest saves.
const albumReady=new Promise((resolve,reject)=>{
 let req=indexedDB.open('harbour-album',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('entries',{keyPath:'id'})
 req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result)
})
async function album(op,item){
 let db=await albumReady
 return new Promise((resolve,reject)=>{
  let tx=db.transaction('entries',op==='getAll'?'readonly':'readwrite'),store=tx.objectStore('entries')
  let req=op==='put'?store.put(item):store.getAll()
  tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error)
 })
}
function saveMemory(kind,title,image,id=crypto.randomUUID?.()||String(Date.now())){
 return album('put',{id,kind,title,image,when:Date.now()}).catch(()=>msg('Browser storage is full or unavailable. This memory could not be saved.'))
}
function snap(title){
 if(openUI())closeUI()
 let photo=document.createElement('canvas')
 photo.width=960;photo.height=Math.round(960*canvas.height/canvas.width)
 R.render(scene,cam);photo.getContext('2d').drawImage(canvas,0,0,photo.width,photo.height)
 saveMemory('Photo',title||placeName(),photo.toDataURL('image/jpeg',.84)).then(key=>{if(key)msg('Photo saved to your journal')});cue('door')
}
function placeName(){
 return onDeck()?'CN Tower':aboard?'Streetcar 509':taxiTrip?'Water taxi':sailing?'Lake Ontario':s.room>=0?shops[s.room]:s.x>62?'East market':s.x>32?'Harbour Square Park':'Toronto Harbourfront'
}
function cardArt(i){
 const card=document.createElement('canvas'),c=card.getContext('2d')
 card.width=940;card.height=555
 c.fillStyle='#fff6df';c.fillRect(0,0,940,555)
 c.strokeStyle=tones[i];c.lineWidth=3;c.strokeRect(15,15,910,525)
 let holder=group(),index=[1,1,4,3,2][i];hangPrint(holder,0,i,index)
 c.drawImage(holder.children[0].material.map.image,38,38,478,478)
 for(let child of holder.children){child.material.map.dispose();child.material.dispose();child.geometry.dispose()}
 scene.remove(holder)
 c.fillStyle=tones[i];c.font='italic 39px Georgia';c.fillText('Greetings from',554,142)
 c.font='bold 76px Georgia';c.fillText('Toronto',550,220)
 c.fillRect(555,250,315,3);c.font='bold 31px Georgia';c.fillText(shops[i],554,309,342)
 c.font='25px Georgia';c.fillText(names[i],554,353)
 c.font='bold 18px Arial';c.fillText('HARBOURFRONT    /    0'+(i+1),554,491)
 c.translate(849,83);c.rotate(.15);c.setLineDash([4,4]);c.strokeRect(-39,-40,78,80);c.font='bold 29px Georgia';c.fillText('CA',-23,9)
 return card.toDataURL('image/png')
}
function showCard(i){
 if(s.stats[i].choice!=='card')return
 let image=cardArt(i)
 saveMemory('Postcard',shops[i],image,'card'+i)
 revealCard(image,shops[i])
}
function revealCard(image,title){
 pop(title,'<div class="mail"><div class="letter"><img src="'+image+'" alt="Toronto postcard"></div><div class="fold"></div></div><p>'+btn('Open journal','memories()','gold')+btn(s.room>=0?'Back to town':'Close',s.room>=0?'leave()':'closeUI()')+'</p>','Postcard · Harbourfront')
}
function postcards(){memories('Postcard')}
async function memories(tab='All'){
 pop('My journal','<div class="albumTabs">'+['All','Photo','Postcard','Keepsake'].map((k,i)=>btn(['All','Photos','Postcards','Keepsakes'][i],'memories(&quot;'+k+'&quot;)',k===tab?'gold':'')).join('')+'</div><div id="albumGrid"></div><p>'+btn('Take photo','snap()')+btn('Quest log','journal()')+'</p>','Saved on this browser',true)
 const grid=$('albumGrid')
 try{
  let entries=await album('getAll')
  for(let [i,a] of s.stats.entries())if(a.choice==='card'&&!entries.some(e=>e.id==='card'+i))entries.push({id:'card'+i,title:shops[i],image:cardArt(i),kind:'Postcard',when:0})
  for(let e of entries.sort((a,b)=>b.when-a.when)){
   if(tab!=='All'&&e.kind!==tab)continue
   let tile=document.createElement('button')
   if(e.image){let image=document.createElement('img');image.src=e.image;tile.append(image)}
   let title=document.createElement('strong');title.textContent=e.title;tile.append(title)
   let date=document.createElement('small');date.textContent=e.kind+(e.when?' · '+new Date(e.when).toLocaleDateString():'');tile.append(date)
   tile.onclick=()=>{
    if(e.kind==='Postcard')return revealCard(e.image,e.title)
    pop('Memory','<h3 id="memoryName"></h3>'+(e.image?'<img id="memoryPhoto" style="width:100%;border-radius:12px">':'')+'<p>'+btn('Back to journal','memories()')+'</p>',e.kind,true)
    $('memoryName').textContent=e.title;if(e.image)$('memoryPhoto').src=e.image
   };grid.append(tile)
  }
  if(!grid.children.length)grid.textContent='Use the camera to save a view, or collect a postcard at a shop.'
 }catch{grid.textContent='Allow site storage to save your memories.'}
}
// The world room uses the shared transport. Conversations with neighbours never leave this device.
let chatPartner='',lastContact='',directClock
const threads=new Map()
function chatScope(name=''){
 chatPartner=name
 $('chatActivity').hidden=!name
 $('chatActivity').innerHTML=name&&localNames.includes(name)?socialOptions(localNames.indexOf(name)):''
 $('log').hidden=!!name;$('privateLog').hidden=!name
 $('worldTab').classList.toggle('active',!name);$('localTab').classList.toggle('active',!!name)
 $('localTab').hidden=!lastContact;$('localTab').textContent=lastContact
 $('chatText').placeholder=name?'Message '+name+'…':'Message the harbour…'
 if(name){
  let log=$('privateLog');log.replaceChildren()
  for(let entry of threads.get(name)||[]){
   let row=document.createElement('p'),label=document.createElement('b');label.textContent=entry[0]+'  '
   row.append(label,document.createTextNode(entry[1]));log.append(row)
  }
  log.scrollTop=log.scrollHeight
 }
 $('chatText').focus()
}
function directChat(name){
 if(openUI())closeUI()
 const localId=localNames.indexOf(name)
 if(localId>=0){
  s.visitsByLocal??={}
  s.visitsByLocal[localId]=(s.visitsByLocal[localId]||0)+1
 }
 lastContact=name
 if(!threads.has(name)){
  threads.set(name,[[name,localId<0?'Hey! How’s your day on the waterfront?':gossip[localId]]])
 }
 toggleChat(true);chatScope(name)
}
function privateSend(text){
 let person=chatPartner,thread=threads.get(person),id=localNames.indexOf(person)
 thread.push([s.name,text]);chatScope(person)
 clearTimeout(directClock)
 directClock=setTimeout(()=>{
  let n=thread.length/2|0
  let answer=/\b(hi|hello|hey)\b/i.test(text)?'Hey '+s.name+'! Good to see you.':/food|eat|order|hungry/i.test(text)?'Try the stalls in the east market. You can take lunch to the park.':/photo|camera|picture/i.test(text)?'Press C to save this view in your journal.':/tower|elevator/i.test(text)?'Choose CN Tower on the map. Follow the windows around to the café.':id>=0?nextLine(id,n):['The lake looks beautiful from up here.','I’m thinking about stopping at the market later.','Which part of the waterfront do you like best?'][n%3]
  thread.push([person,answer]);if(thread.length>36)thread.splice(0,2)
  if(chatPartner===person&&chatOpen()){chatScope(person);cue('chat')}
 },860)
}
function localChat(name,id){
 directChat(name)
 $('chatActivity').innerHTML=Number.isInteger(id)?socialOptions(id):''
}
const causes=[['Daily Bread Food Bank','https://www.dailybread.ca/?form=donate'],['Second Harvest','https://www.secondharvest.ca/get-involved/donate-funds']]
function availablePoints(){return Math.max(0,done()*100-(s.pledged||0))}
function donations(i=0){
 let [name,url]=causes[i],amount=availablePoints()
 pop('Make a symbolic pledge (no money)','<p>'+causes.map(([t],n)=>btn(t,'donations('+n+')',i===n?'gold':'')).join('')+'</p><h3>'+name+'</h3><p>'+amount+' points available · '+(s.pledged||0)+' pledged</p><p>Quest points make a symbolic pledge in your journal. They have no cash value. For a real donation, complete a gift on the charity’s site.</p>'+(amount>=25?btn('Pledge 25 points (no money)','pledge('+i+',25)')+btn('Pledge all points (no money)','pledge('+i+','+amount+')'):'<p>Earn 100 points per quest.</p>')+'<hr>'+external('Charity’s official donation page',url)+btn('No thanks','closeUI()')+'<p class="fine">Links go to the charities’ official sites. Not affiliated.</p><p class="fine">'+DISCLAIMER+'</p>','Harbourfront volunteers')
}
function pledge(i,n){
 if(n>availablePoints()||n<=0)return donations(i)
 s.pledged=(s.pledged||0)+n;save()
 saveMemory('Keepsake',n+' point pledge · '+causes[i][0])
 pop('Pledge saved','<p>'+n+' game points for '+causes[i][0]+'. No money has been sent.</p>'+external('Charity’s official donation page',causes[i][1])+btn('Done','closeUI()'),'Community giving')
}
const volunteers=[]
for(let [i,x,z,message] of [
 [0,-3,5,'Donate?'],
 [1,36,8.8,'Share a meal?'],
 [0,65,4,'Give today?']
]){
 let person=guest(town,'Volunteer',x,z,0,i+2);block(x,z,.6,.65)
 part(0,1.05,.41,1.61,.74,.075,wood,cube,0,person)
 sign(0,1.06,.46,1.57,.71,message,i?navy:'#35654a',cream,person)
 volunteers.push({person,i})
}
function charityAction(){
 if(s.room>=0||driving||sailing||seat)return
 for(let {person,i} of volunteers)if(distance(person.position.x,person.position.z)<1.76){
  near='Talk to volunteer';action=()=>donations(i)
 }
}
const foodItems=['Latte','Croissant','Berry tart','Hot cider','Gingerbread','Lemonade','Maple cookie','Strawberries','Apple pie','Roasted corn','Ice cream','Pumpkin soup','Cinnamon pastry','Maple pastry','Cocoa','Flat white','Mocha','Canelé']
const stallMenus=[['Strawberries','Lemonade','Berry tart'],['Ice cream','Lemonade','Roasted corn'],['Apple pie','Pumpkin soup','Hot cider'],['Hot cider','Maple cookie','Gingerbread']]
function orderButton(i){return s.room===i?btn('🛍 Shop','storefront('+i+')'):''}
function foodMenu(title,items=foodItems.slice(0,3)){
 pop(title,'<p>Choose something to carry around the waterfront.</p>'+items.map(f=>btn(f,'carry('+foodItems.indexOf(f)+')')).join('')+'<p>'+btn('Cancel','closeUI()')+'</p>','In-game order · On the house')
}
function carry(i){
 if(!foodItems[i])return
 if(s.season===3&&s.x>62&&stallMenus[3].includes(foodItems[i])){s.souvenirs??={};s.souvenirs[i]=true}
 s.snack=i;save();closeUI();cue('door');msg(foodItems[i]+' · G to put down')
 saveMemory('Keepsake',foodItems[i]+' · '+placeName(),null,'food'+i)
}
function dropFood(){delete s.snack;save();syncFood()}
let held=null,holding=-1
function syncFood(){
 let k=s.snack??-1
 $('putDown').hidden=k<0
 if(held&&held.parent!==player.hands[1]&&held.parent!==cam)holding=-1
 if(k!==holding){
  if(held){held.removeFromParent();held.traverse(g=>{if(g.isInstancedMesh)g.dispose()});held=null}
  holding=k;if(k<0)return
  held=model(player.hands[1],0,0,0);let b=held.put
  if(k===12||k===13){
   b(0,.09,.04,.4,.045,.54,cream,cyl);b(0,.15,.04,.3,.08,.48,k===13?'#b96a24':'#d79142',forms.cushion)
   for(let j=-1;j<=1;j++)b(0,.196,.04+j*.11,.24,.018,.03,k===13?yellow:'#6e3623')
  }else if([0,3,5,11,14,15,16].includes(k)){
   b(0,.2,.05,.25,.34,.25,k===5?yellow:'#407d72',cyl);b(0,.38,.05,.28,.044,.28,cream,cyl)
   b(0,.24,.18,.18,.16,.025,wood,forms.softEdge)
  }else if(k===10){
   b(0,.15,.04,.19,.31,.19,wood,cyl);b(0,.39,.04,.32,.35,.32,'#ffb2ac',ball)
  }else{
   b(0,.09,.04,.48,.045,.48,cream,cyl)
   for(let j=-1;j<=1;j++)b(j*.1,.18,.04,.19,.17,.28,[2,7].includes(k)?'#d84244':k===9?yellow:'#d79142',forms.cushion,j*.24)
  }
  bake()
 }
 if(!held)return
 let pov=!player.visible&&!driving&&!sailing
 let root=pov?cam:player.hands[1]
 if(held.parent!==root)root.add(held)
 held.visible=!driving&&!sailing
 if(pov){held.position.set(.35,-.37,-.71);held.scale.setScalar(.66)}
 else{held.position.set(.045,-.04,.035);held.scale.setScalar(1)}
}
scene.add(cam);bake()

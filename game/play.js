const fresh=()=>({x:0,z:5,name:'Alex',shirt:'#de472b',hair:'#3c2524',skin:'#ffc092',style:0,cap:true,room:-1,fast:false,time:0,low:false,friend:false,stats:xs.map(()=>({visits:0,stage:0,claim:0,refs:0,paid:0,paused:false}))})
let s=fresh();try{s=JSON.parse(localStorage.ptgame3)||s}catch{}
let player,buddy,keys={},zoom=1,yaw=0,joy=[0,0],timer,toast,focusId=0,period=7,active=-1,mode=false,elapsed=0,walk=0,seat=false
const names=['The missing recipe','Morning rush','Harbourfront treasure trail'],owners=['June','Theo','Mira'],rewards=['Free pastry with a drink','Free size upgrade','20% off a print'],products=['Honey latte','Cappuccino','Waterfront print'],prices=[6,5,20],places=[[-6,6,'Harbourfront sign'],[15,9,'east bench'],[-18,5.8,'west flower bed']],route=[[0,2,1],[],[1,0,2]]
function save(){try{localStorage.ptgame3=JSON.stringify(s)}catch{}}
function msg(txt){$('notice').textContent=txt;$('notice').hidden=false;clearTimeout(toast);toast=setTimeout(()=>$('notice').hidden=true,2200)}
function btn(t,a,c=''){return '<button class="'+c+'" onclick="'+a+'">'+t+'</button>'}
function pop(t,h,k='PixelToronto',big=false){keys={};joy=[0,0];clearInterval(timer);$('notice').hidden=true;$('shade').hidden=false;$('panel').className=big?'big':'';$('panel').innerHTML=btn('×','closeUI()','close')+'<small>'+k+'</small><h1>'+t+'</h1>'+h;$('panel').scrollTop=0}
function openUI(){return !$('shade').hidden}
function closeUI(){$('shade').hidden=true;clearInterval(timer);update()}
function rebuild(){if(player){scene.remove(player);player.traverse(n=>{if(n.isInstancedMesh)n.dispose()})}player=person(scene,s.shirt,s.hair,s.skin,s.style,s.cap);bake()
let c=$('avatar').getContext('2d');for(let [x,y,w,h,col] of [[0,0,40,44,'#f4c265'],[9,7,22,26,s.skin],[6,6,28,9,s.hair],[6,14,5,8,s.hair],[13,20,3,4,iron],[25,20,3,4,iron],[6,33,28,11,s.shirt]]){c.fillStyle=col;c.fillRect(x,y,w,h)}if(s.cap){c.fillStyle=s.shirt;c.fillRect(4,4,32,6)}}
function done(){return s.stats.filter(a=>a.code).length}
function target(){let i=s.stats.findIndex((a,j)=>a.stage&&!a.code&&j!=1&&a.stage<=3&&!s.fast);if(i>=0)return [...places[route[i][s.stats[i].stage-1]],i];i=s.stats.findIndex(a=>a.stage&&!a.code);if(i<0)i=s.stats.findIndex(a=>!a.code&&!a.paused);if(i<0)return null;return [xs[i],-2.7,shops[i],i]}
function update(){save();town.visible=s.room<0;inside.visible=!town.visible;rooms.forEach((g,i)=>g.visible=s.room==i);$('who').textContent=s.name;$('level').textContent='Lv '+(1+done())+'   '+done()*100+' XP';$('fill').style.width=10+done()*30+'%';$('demo').textContent=s.fast?'▷  Pitch controls':'▷  Pitch mode'
$('exit').hidden=s.room<0;let a=target();$('track').innerHTML='<small>'+(a?names[a[3]]:'District complete')+'</small>'+(a?'◇  '+a[2]:'View journal');resize()}
function go(i){seat=false;s.room=i;s.x=0;s.z=3.6;yaw=0;zoom=1;s.stats[i].visits++;closeUI();msg('Meet '+owners[i]+' • E to interact')}
function leave(){let i=s.room;if(i<0)return;s.room=-1;s.x=xs[i];s.z=-2;zoom=1;yaw=0;closeUI()}
function menu(){pop('PixelToronto','<div class=grid>'+['Explore','Map','Quests','Rewards','Achievements','Character','Friends','Settings','Merchant portal','Pitch mode'].map((t,i)=>btn(t,['closeUI()','atlas()','journal()','wallet()','awards()','profile()','friends()','settings()','merchant()','present()'][i])).join('')+'</div><p>Move with WASD or arrows. Hold Shift to run. Drag the scene to look around, scroll to zoom. E interacts. Esc pauses or resumes.</p>','Harbourfront / Paused')}
function profile(){pop('Your character','<label>Display name <input id=nm maxlength=13></label><p>Hair <input id=hair type=color value="'+s.hair+'"> Skin <input id=skin type=color value="'+s.skin+'"> Jacket <input id=shirt type=color value="'+s.shirt+'"></p><select id=style><option>Short cut</option><option>Long bob</option></select> <label><input id=hat type=checkbox> Cap</label><p>'+btn('Save look','dress()','gold')+(done()?btn('Wear gold jacket','$(\'shirt\').value=\'#f7b125\''):'Finish a quest to unlock gold.')+'</p>');$('nm').value=s.name;$('style').selectedIndex=s.style;$('hat').checked=s.cap}
function dress(){s.name=$('nm').value.trim()||'Alex';for(let k of ['skin','hair','shirt'])s[k]=$(k).value;s.style=$('style').selectedIndex;s.cap=$('hat').checked;rebuild();closeUI()}
function settings(){pop('Settings','<p>Waterfront lighting</p>'+['Day','Sunset','Night','Cycle'].map((a,i)=>btn(a,'s.time='+i+';closeUI()',s.time==i?'gold':'')).join('')+'<hr>'+btn(s.low?'Enable shadows':'Performance mode','s.low=!s.low;closeUI()')+btn('Fullscreen','full()')+btn('Reset game','resetAsk()'))}
function full(){if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>msg('Use browser fullscreen'));else msg('Use browser fullscreen')}
function friends(){pop('Meet Sam','<p>Sam is a simulated companion. Invite Sam to walk with you and share quest hints.</p>'+btn(s.friend?'End walk':'Invite Sam','s.friend=!s.friend;closeUI()')+btn('Wave','wave=1;closeUI();msg(\'You wave to the neighbourhood\')')+btn('Need a clue?','closeUI();msg(\'Sam: Check your map for the gold circle.\')'))}
function awards(){let day=Math.floor(Date.now()/86400000);pop('Harbourfront '+done()+'/3',names.map((n,i)=>'<p>'+ (s.stats[i].code?'★ '+['Honey pin','Coffee bean pin','Art collector pin'][i]:'◇ '+n)+'</p>').join('')+'<hr>Daily spotlight — '+shops[day%3]+'<p>Weekly featured quest — '+names[Math.floor(day/7)%3]+'</p>'+btn('Open journal','journal()'))}
function drawMap(el,large){let c=el.getContext('2d'),w=el.width,h=el.height,X=x=>(x+32)*w/64,Y=z=>(z+11)*h/31
c.fillStyle='#dbd1b6';c.fillRect(0,0,w,h);c.fillStyle='#55a6be';c.fillRect(0,Y(14),w,h);c.fillStyle='#ba8c66';c.fillRect(0,Y(7),w,Y(14)-Y(7));c.fillStyle='#fff2d6';for(let x of [-21,-7,7,21])c.fillRect(X(x)-6,0,12,Y(7));c.fillRect(0,Y(0),w,10)
xs.forEach((x,i)=>{c.fillStyle=tones[i];c.fillRect(X(x-5),Y(-10),w*.16,h*.22);c.fillStyle='white';c.textAlign='center';c.font='bold '+(large?17:20)+'px Arial';c.fillText(large?shops[i]:i+1,X(x),Y(-5.4))})
function dot(x,z,col,r){c.beginPath();c.arc(X(x),Y(z),r,0,7);c.fillStyle=col;c.fill();c.lineWidth=3;c.strokeStyle=iron;c.stroke()}
for(let x of [-27,-19,-10,10,19,27])dot(x,4,'#78a764',7)
let a=target();if(a)dot(a[0],a[1],'#ffd234',11);dot(s.room<0?s.x:xs[s.room],s.room<0?s.z:-3,'#fff',7)}
function lake(){s.room=-1;s.x=0;s.z=11.35;seat=false;yaw=Math.PI;zoom=.8;closeUI()}
function atlas(){pop('Harbourfront','<canvas id=map width=840 height=370></canvas><p>White = you　 Gold = objective　 North is up</p>'+shops.map((a,i)=>btn((i+1)+' · '+a,'go('+i+')')).join('')+btn('Lake view','lake()')+btn('City view','s.room=-1;s.x=0;s.z=5;yaw=0;zoom=1;closeUI()')+'<p>Choose a shop to enter directly.</p>','Queens Quay / Fast travel',true);drawMap($('map'),true)}
function journal(){pop('Quest journal',names.map((a,i)=>'<h3>'+a+'</h3>'+shops[i]+' · '+(s.stats[i].code?'Complete':s.stats[i].stage?'In progress':'Available')+' '+btn('Visit','go('+i+')')).join('')+'<hr>'+clue()+'<p>'+btn('Open map','atlas()')+btn('Collection','awards()')+'</p>')}
function clue(){let a=target();if(!a)return 'All souvenirs collected.';let i=a[3],j=s.stats[i].stage-1;return j>=0&&j<3&&!s.fast&&i!==1?(i?'Objects':'Recipe pages')+' '+j+'/3. '+(['Look for the blue sign beside a lamp.','Where can you sit east of the bakery?','Find flowers on the west side.'][route[i][j]]):'Meet '+owners[i]+' at '+shops[i]+'.'}
function talk(i){let a=s.stats[i];if(a.code)return wallet(i)
if(!a.stage)return pop(owners[i]+' at '+shops[i],'<p>'+['“The wind scattered my recipe! Will you help recover the pages and put my honey buns back on the menu?”','“Morning rush! Can you make the drinks in order before the clock runs out?”','“I hid pieces of my new Toronto print along the shore. Follow the clues and open my chest.”'][i]+'</p><b>'+names[i]+'</b><p>Earn '+rewards[i].toLowerCase()+'.</p>'+(a.paused?'Campaign paused':btn('Accept quest','start('+i+')','gold'))+btn('Maybe later','closeUI()'),'Sponsored quest / Fictional partner')
if(i!=1&&a.stage<4&&!s.fast){pop('Follow the clues',clue()+'<p>'+btn('Go outside','leave()','gold')+'</p>');return}
puzzle(i)}
function start(i){s.stats[i].stage=1;update();if(s.fast||i===1)puzzle(i);else{leave();msg(clue())}}
let seq,progress,round
function puzzle(i){progress=0;round=0;order(i);if(i===1){let sec=s.fast?25:45;$('secs').textContent=sec;timer=setInterval(()=>{if(--sec<1)pop('Time’s up',btn('Try again','puzzle(1)','gold'));else $('secs').textContent=sec},1000)}}
function order(i){seq=i===1?[['Espresso','Milk','Foam'],['Ice','Milk','Espresso'],['Espresso','Foam','Cocoa']][round]:i?['Bench','Sign','Flowers']:['Flour','Butter','Honey'];let prompt=i===0?'Start with the dry base. Rub in the fat. Finish with the sweet drizzle.':i===1?'Order '+(round+1)+' / '+(s.fast?1:3)+' · '+seq.join(' → '):'Unlock the chest in route order. First a place to rest, then directions, finally a bloom.'
let h='<p>'+prompt+'</p><h3 id=slots>_　 _　 _</h3>'+[1,2,0].map(n=>btn(seq[n],'choose('+i+','+n+',this)')).join('')+'<p id=hint>Choose in order.</p>'
if(!round)pop(names[i],(i===1?'<b id=secs></b> seconds':'')+'<div id=order>'+h+'</div>',owners[i]+' / '+shops[i]);else $('order').innerHTML=h}
function choose(i,n,b){if(n!==progress){$('hint').textContent='Try another choice. Your progress is safe.';return}b.disabled=true;b.style.opacity=.35;$('slots').textContent=seq.slice(0,++progress).join(' → ');$('hint').textContent='Correct!'
if(progress<3)return;if(i===1&&!s.fast&&++round<3){progress=0;order(i);return}
let a=s.stats[i];if(a.code)return;a.stage=5;a.code='PT-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();a.exp=Date.now()+7*86400000;update();pop('Quest complete!','<p>'+rewards[i]+'</p>'+btn('Claim reward','wallet('+i+')','gold')+btn('Continue exploring','leave()'),' +100 XP / Souvenir unlocked');$('panel').animate([{transform:'scale(.82)'},{transform:'scale(1)'}],300)}
function valid(a){return a.code&&!a.paid&&Date.now()<a.exp}
function wallet(i){if(i==null)return pop('Reward wallet',shops.map((n,j)=>'<p>'+n+' '+(s.stats[j].code?btn(s.stats[j].paid?'Used':valid(s.stats[j])?'View reward':'Expired','wallet('+j+')'):' · Locked')+'</p>').join('')+btn('View quests','journal()'))
let a=s.stats[i],qr=qrcode(0,'M');qr.addData(a.code);qr.make();a.claim=1;save();pop(shops[i],'<div class=ticket><b>'+rewards[i]+'</b>'+qr.createImgTag(4,12)+'<code>'+a.code+'</code><p>One use · Expires '+new Date(a.exp).toLocaleDateString()+'</p></div><p>Simulation only. No cash value.</p>'+(valid(a)?btn('In-store checkout','checkout('+i+',0)','gold')+btn('Online shop','checkout('+i+',1)'):a.paid?'Redeemed':'Expired')+btn('Merchant portal','merchant('+i+')'),'Demo coupon')}
function checkout(i,web){let a=s.stats[i];if(!valid(a))return wallet(i);if(web)a.refs++;save();pop(web?'Online shop':'Merchant confirmation','<b>'+products[i]+' · CAD $'+(i===2?25:prices[i])+'</b><p>'+rewards[i]+'</p>Demo total $'+prices[i]+'<p><input id=code value="'+a.code+'"></p>'+btn('Confirm demo purchase','redeem('+i+')','gold'),shops[i])}
function redeem(i){let a=s.stats[i];if(!valid(a)||$('code').value.trim()!==a.code)return msg('Code invalid, expired or already used.');a.paid=prices[i];save();pop('Coupon redeemed','<p>1 demo purchase · CAD $'+a.paid+'</p><p>Redemptions 0 → 1. The code is now closed.</p>'+btn('See live analytics','merchant('+i+')','gold')+btn('Wallet','wallet()'),'Merchant confirmed / Simulation')}
function merchant(i=0){let a=s.stats[i],v=+!!a.visits,b=+!!a.stage,f=+!!a.code,r=+!!a.paid
let info={'Visits':a.visits,'Unique players':v,'Starts':b,'Completions':f,'Finish rate':b?f*100+'%':'—','Claims':a.claim,'Redemptions':r,'Use rate':a.claim?r*100+'%':'—','Site referrals':a.refs,'Purchases':r,'Sales CAD':'$'+a.paid,'ROAS':(a.paid/150).toFixed(2)+'×'}
pop('Merchant portal',shops.map((t,j)=>btn(t,'merchant('+j+')',i==j?'gold':'')).join('')+'<p>Local playthrough · Fictional $150 spend · Sales ÷ spend = ROAS</p><div class=grid>'+Object.entries(info).map(([k,v])=>'<div class=stat><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div><p>Reward stock '+(1-f)+'/1 · '+btn(a.paused?'Resume starts':'Pause new starts','s.stats['+i+'].paused=!s.stats['+i+'].paused;save();merchant('+i+')')+'</p><input placeholder="Enter demo code" id=code>'+btn('Validate & redeem $'+prices[i],'redeem('+i+')','ink')+'<hr><b>Sample history · Redemptions</b> '+[7,30].map(n=>btn(n+' days','period='+n+';merchant('+i+')',n==period?'gold':'')).join('')+shops.map((t,j)=>{let count=(period==7?[12,16,9]:[58,61,47])[j];return '<div>'+t+' — '+count+'</div><button aria-label="View '+t+'" style="display:block;padding:5px;width:'+count/(period==7?18:65)*100+'%;background:'+tones[j]+'" onclick="merchant('+j+')"></button>'}).join('')+'<p>Illustrative figures only. Live totals above start at zero per save.</p>','PixelToronto / Campaigns',true)}
function present(){pop('Pitch mode',s.fast?btn('Enter bakery','go(0)','gold')+btn('Live report','merchant()')+btn('Reset pitch','pitch()')+btn('Resume regular game','resume()'):'<p>Try a one-minute walkthrough with short puzzles and a separate save. Enter the bakery, press E, solve the recipe, then test checkout.</p>'+btn('Start pitch','pitch()','gold'),'Presentation controls')}
let prior
function pitch(){if(!s.fast){prior=structuredClone(s);try{localStorage.ptPrior=JSON.stringify(s)}catch{}}s=fresh();s.fast=true;restart();go(0)}
function resume(){try{prior=prior||JSON.parse(localStorage.ptPrior)}catch{}s=prior||fresh();restart()}
function resetAsk(){pop('Reset this save?',btn('Clear progress','s=fresh();restart()')+btn('Cancel','closeUI()'))}
function restart(){seat=false;zoom=1;yaw=0;rebuild();closeUI()}
let near='',action,goal, wave=0
function distance(x,z){return Math.hypot(s.x-x,s.z-z)}
function proximity(){
let a=target();goal=a;near='Open map';action=atlas
if(s.room>=0){near=s.z>4.8?'Exit shop':'Talk to '+owners[s.room];action=s.z>4.8?leave:()=>talk(s.room)}
else{
for(let [i,x] of xs.entries())if(distance(x,-3)<3.5){near='Enter '+shops[i];action=()=>go(i)}
for(let x of [-24,-13,-6,6,13,24])if(distance(x+Math.sign(x)*2,8)<1.96){near=seat?'Stand up':'Sit down';action=()=>{seat=!seat;if(seat){s.x=x+Math.sign(x)*2;s.z=8.54}}}
if(a&&distance(a[0],a[1])<2.35&&a[2]!=shops[a[3]]){near='Collect clue';action=()=>{s.stats[a[3]].stage++;update();msg(clue());proximity()}}
}
$('act').textContent='E  ·  '+near}
function interact(){if(!openUI()){proximity();action()}}
let uiIcons=['M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3z M8 2v17M16 5v17','M3 7h18v4a1 1 0 0 0 0 4v4H3v-4a1 1 0 0 0 0-4z M15 8v2m0 2v2m0 2v2','M4 20V9m8 11V3m8 17v-7']
$('tools').innerHTML=uiIcons.map((d,i)=>'<button title="'+['Map','Rewards','Merchant portal'][i]+'" onclick="'+['atlas()','wallet()','merchant()'][i]+'"><svg width=22 height=22 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2><path d="'+d+'"/></svg></button>').join('')
window.onkeydown=e=>{if(e.key=='Escape'){openUI()?closeUI():menu();return}if(openUI())return;let k=e.key.toLowerCase();keys[k]=true;if(!e.repeat)({e:interact,m:atlas,q:journal,r:()=>wallet(),p:present,f:()=>s.room>=0&&leave()})[k]?.()}
window.onkeyup=e=>keys[e.key.toLowerCase()]=false;window.onblur=()=>{keys={};save()}
let drag=null;canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag!=null&&!inside.visible){yaw-=(e.clientX-drag)*.006;drag=e.clientX}}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null;canvas.onwheel=e=>zoom=T.MathUtils.clamp(zoom+e.deltaY*.001,.55,1.65)
let pad=$('pad');pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect(),x=e.clientX-r.left-50,y=e.clientY-r.top-50,f=Math.max(30,Math.hypot(x,y));joy=[x/f,y/f];pad.firstChild.style.transform='translate('+joy[0]*30+'px,'+joy[1]*30+'px)'}
pad.onpointerup=pad.onpointercancel=()=>{joy=[0,0];pad.firstChild.style.transform=''}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setPixelRatio(s.low?.8:Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=!s.low}
window.onresize=resize
function free(x,z){return inside.visible?Math.abs(x)<5.8&&z>.65&&z<5.8:Math.abs(x)<30.5&&z<13.2&&z>-3.55&&!blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)}
let last=performance.now(),prev=-1, tick=0
function frame(now){
requestAnimationFrame(frame)
let dt=Math.min(.08,(now-last)/1000);last=now
if(openUI()&&tick>0)return
elapsed+=dt;let t=elapsed;tick++
let x=(+!!(keys.d||keys.arrowright))-(+!!(keys.a||keys.arrowleft))+joy[0],z=(+!!(keys.s||keys.arrowdown))-(+!!(keys.w||keys.arrowup))+joy[1],m=Math.max(1,Math.hypot(x,z)),v=dt*(keys.shift?8:5)/m,dx=(x*Math.cos(yaw)+z*Math.sin(yaw))*v,dz=(z*Math.cos(yaw)-x*Math.sin(yaw))*v
if(x||z){seat=false;walk+=dt*11;player.rotation.y=Math.atan2(dx,dz);if(free(s.x+dx,s.z))s.x+=dx;if(free(s.x,s.z+dz))s.z+=dz}
let step=x||z?Math.sin(walk)*.7:0
wave=Math.max(0,wave-dt);player.position.set(s.x,seat?.14:Math.abs(step)*.12+Math.sin(t*3)*.015,s.z);player.rotation.z=Math.sin(t*17)*wave*.19
player.legs.forEach((l,j)=>l.rotation.x=seat?-1.3:step*(j?1:-1))
let room=inside.visible
let dist=(room?8.7:16)*zoom
if(!room&&Math.cos(yaw)<0)dist=Math.min(dist,(s.z+3.8)/-Math.cos(yaw))
cam.position.set(s.x+Math.sin(yaw)*dist,(room?5.2:6.4)*zoom,s.z+Math.cos(yaw)*dist)
cam.lookAt(s.x,room?1.45:Math.min(3.95,1+dist*.19),s.z)
let phase=s.time==3?Math.floor(t/24)%3:s.time
if(prev!=phase){prev=phase;scene.background=new T.Color(['#91d4f3','#ffbc91','#1c3157'][phase]);scene.fog.color.copy(scene.background);sun.intensity=[2.25,2.1,.42][phase];sun.color.set(['#fff0cf','#ff9756','#b6cfff'][phase]);hemi.intensity=[1.6,1.28,.85][phase];$('clock').textContent=['12:30  /  Sunny','18:40  /  Sunset','21:15  /  Clear'][phase]}
proximity()
let a=goal;gem.visible=!!a&&a[2]!=shops[a[3]]
if(a&&!room){let [gx,gz]=a;gem.position.set(gx,1.4+Math.sin(t*3)*.14,gz);gem.rotation.y=t;let q=new T.Vector3(gx,gem.visible?2.6:3.15,gz);cam.updateMatrixWorld();q.project(cam);$('mark').hidden=q.z>1||Math.abs(q.x)>.98||Math.abs(q.y)>.94;$('mark').style.left=(q.x+1)*50+'%';$('mark').style.top=(1-q.y)*50+'%'}else $('mark').hidden=true
birds.position.set((t*2)%85-50,14,-25);clouds.position.x=8*Math.sin(t*.05);
if(!room){
walkers.forEach((g,i)=>{let u=t*.094+i*8;g.position.set(26*Math.sin(u),0,[-1,1.6,11][i%3]);g.rotation.y=Math.cos(u)>0?1.57:-1.57;g.legs.forEach((l,j)=>l.rotation.x=Math.sin(t*7+i)*.52*(j?1:-1));if(!i&&s.friend){g.position.set(s.x+1.45,0,s.z+.6);g.rotation.y=player.rotation.y}})
foliage.forEach((g,i)=>g.rotation.z=Math.sin(t+i)*.035)
movers.forEach((g,i)=>g.position.x=((t*(i?6:4)+i*21)%110-55)*(i?-1:1))
boats.forEach((g,i)=>{g.rotation.z=Math.sin(t+i)*.05;g.position.y=Math.sin(t+i)*.11})
let w=water.geometry.attributes.position;for(let j=0;j<w.count;j++)w.setZ(j,Math.sin(t+j*.65)*.13);w.needsUpdate=true
}
drawMap($('mini'),false);R.render(scene,cam)
}
rebuild();update();requestAnimationFrame(frame);setInterval(save,1500)

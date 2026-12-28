// A tiny skyline postcard, drawn on a pixel grid for the pause screen.
function postcardHeader(){
 const c=$('skyline').getContext('2d')
 function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
 for(let [i,col] of ['#81bacc','#a6d0d0','#ffd598','#ffb683','#f69c71'].entries())r(0,i*10,340,10,col)
 for(let j=-15;j<=15;j++){
  let w=Math.round(Math.sqrt(225-j*j))
  r(247-w,26+j,2*w+1,1,'#fff0ab')
 }
 for(let [x,y] of [[36,12],[184,9],[281,17],[136,22]]){
  r(x,y,37,3,'#fff2cf');r(x+8,y-3,18,4,'#fff2cf');r(x+14,y-5,8,3,'#fff2cf')
 }
 for(let j=0;j<39;j++){
  let x=j*9,h=7+Math.round((Math.sin(j*.87)+1)*6)+j%4*2
  if(x>204&&x<275)h=5
  r(x,50-h,9,h,'#708c98');r(x,50-h,3,h,'#8aa3aa')
  for(let y=52-h;y<49;y+=4)r(x+5,y,2,1,'#ffde9c')
 }
 for(let j=0;j<36;j++){
  let w=1+Math.floor(j*j/450)
  r(105-w,13+j,w*2+1,1,'#365466')
 }
 r(105,1,1,18,'#345264');r(104,7,3,3,'#345264');r(99,14,13,5,'#355565');r(97,15,17,2,'#f8bd7c')
 r(0,48,340,25,'#407e88')
 for(let i=0;i<125;i++)r(i*43%340,49+i*13%20,2+i%8,1,i%4?'#659da0':'#a4c2af')
 for(let i=0;i<8;i++)r(232+i*11%17,49+i*2,12,1,'#ffce87')
 for(let [x,y] of [[47,60],[282,56],[304,63]]){
  r(x,y-16,1,17,'#233f4b');for(let j=1;j<14;j++)r(x+2,y-15+j,Math.ceil(j*.67),1,'#fff4d7')
  r(x-5,y,20,2,'#203e4c');r(x-3,y+2,16,1,'#203e4c')
 }
 for(let a of [-1,1])for(let j=0;j<15;j++){
  let x=a<0?j*3:340-j*3
  r(x,54+j%5,4,19,'#275653');r(x,57+j%5,5,16,'#183e42')
 }
}
const symbols=[
 'M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zM8 2v17M16 5v17',
 'M6 3h14v18H6q-3 0-3-3V6q0-3 3-3M7 3v18M11 8h5M11 12h4',
 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM15 7v10',
 'M8 3h8l-1 5 5 3-2 10H6L4 11l5-3zM8 13h8M12 13v7',
 'M3 5h18v15H3zM7 5V3h10v2M3 16l6-6 4 4 3-3 5 5',
 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 'M3 21v-2a6 6 0 0 1 12 0v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M16 4a4 4 0 0 1 0 8M17 14q5 1 5 7',
 'M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4',
 'M12 21L3 12C-2 4 7 -1 12 6C17 -1 26 4 21 12Z',
 'M5 3l15 9-15 9z'
]
function icon(d){return '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'}
function menu(){
 let links=['Map','Quests','Rewards','Wardrobe','Journal','Badges','Friends','Settings','Pledges','Demo']
 let actions=['atlas','journal','wallet','profile','memories','awards','friends','settings','donations','present']
 let tiles=links.map((label,i)=>btn(icon(symbols[i])+label,actions[i]+'()')).join('')
 pop('Harbourfront','<canvas width="340" height="70" id="skyline"></canvas><div class="ribbon"><span>PIER 6　/　TORONTO</span><span>'+done()+' of 5 stories</span></div><div id="destinations">'+tiles+'</div><div class="resumeRow">'+btn('▶　Resume','closeUI()','gold')+btn(driving?'Park car':'Drive car','enterCar();closeUI()')+btn('Unstick','unstick()')+'</div><div class="keys">WASD move　 Shift run　 Space jump　 V camera　 E interact　 T chat　 H wave　 B cheer　 C photo　 J journal</div>','PixelToronto　 •　 Paused')
 $('panel').classList.add('pause');postcardHeader()
}

// Touch wording follows whatever the player last used.
let touchUI=matchMedia('(pointer:coarse)').matches
function hint(keys,touch){return touchUI?touch:keys}
function actLabel(text){return touchUI?text:'E  ·  '+text}
function touchLabels(){$('chatToggle').textContent=hint('Chat · T','Chat');document.body.classList.toggle('touch',touchUI)}
addEventListener('pointerdown',e=>{let t=e.pointerType==='touch';if(t!==touchUI){touchUI=t;touchLabels()}},true)
touchLabels()
// A clicked button must not stay focused, or Space (jump) presses it again. Keyboard activation keeps focus.
document.addEventListener('click',e=>{if(e.detail)e.target.closest?.('button')?.blur()})
function welcome(){
 s.welcomed=true;save()
 pop('PixelToronto — Harbourfront','<p>Explore a pixel Toronto waterfront where helping a local shop earns a reward you redeem at the shop counter in the game (demo item, no cash value).</p><div class="welcome">'+btn('▶　Play demo','closeUI();present()','gold')+btn('Explore','closeUI()')+'</div><p class="controls">'+hint('WASD move · Shift run · Drag to look · E interact · M map · Esc menu','Joystick to move · Drag to look · Tap the gold button to interact · Menu for the map')+'</p>','Welcome to Pier 6')
}

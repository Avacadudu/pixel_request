// The home screen and downloaded slides share the same artwork and typography.
const showHome=(()=>{
 const dialog=$('homeScreen'), scene=$('homeScene'), download=$('saveCover')
 const images={}, face=new FontFace('HarbourTitle','url('+homeArt.font+')')
 let night=false, selected=false, ready=false
 function paint(canvas,cover=false){
  if(!ready)return
  const scale=cover?1:Math.min(devicePixelRatio,2)
  const w=canvas.width=cover?1920:Math.round(canvas.clientWidth*scale)
  const h=canvas.height=cover?1080:Math.round(canvas.clientHeight*scale)
  if(!w||!h)return
  const c=canvas.getContext('2d'), art=night?images.dusk:images.day
  const narrow=w/h<1.12
  const height=narrow?Math.min(h-.31*w,w*.85):h
  const width=narrow?height*16/9:w
  const left=(w-width)*.74
  c.imageSmoothingEnabled=false
  c.drawImage(art,0,0,1,1,0,0,w,h)
  c.drawImage(art,left,h-height,width,height+1)
  const unit=Math.min(w/1920,h/980)*(narrow?1.65:1)
  c.translate(w*.056,narrow?(h-height)*.53+height*.045:h*.072)
  c.scale(unit,unit)
  c.fillStyle=night?'#fff':'#061f53'
  c.drawImage(images.pin,0,0,34,44)
  c.font='bold 31px Arial';c.letterSpacing='3px'
  c.fillText('HARBOURFRONT  /  TORONTO',55,34)
  c.font='150px HarbourTitle';c.letterSpacing='-6px'
  c.fillText('PixelToronto',-7,200)
  c.font='46px Arial';c.letterSpacing='0px'
  c.fillText('Explore virtually. Experience locally.',0,277)
 }
 function choose(value){
  night=value
  $('homeDay').setAttribute('aria-pressed',String(!night))
  $('homeNight').setAttribute('aria-pressed',String(night))
  paint(scene)
 }
 function launch(demo){
  dialog.close()
  if(selected&&!demo){
   if(s.live)setLive(false)
   s.time=night?2:0
  }
  s.welcomed=true;save();unlockSounds()
  if(demo)present()
 }
 $('homeDay').onclick=()=>{selected=true;choose(false)}
 $('homeNight').onclick=()=>{selected=true;choose(true)}
 $('exploreCity').onclick=()=>launch(false)
 $('playPitch').onclick=()=>launch(true)
 dialog.oncancel=e=>e.preventDefault()
 window.addEventListener('keydown',e=>{
  if(!dialog.open)return
  e.stopImmediatePropagation()
  if(!e.repeat&&e.key.toLowerCase()==='p'&&!e.metaKey&&!e.ctrlKey)launch(true)
 },true)
 download.onclick=()=>{
  const out=document.createElement('canvas'),name=night?'Night':'Day'
  paint(out,true)
  out.toBlob(blob=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download='PixelToronto-'+name+'.png';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  })
 }
 new ResizeObserver(()=>{if(dialog.open)paint(scene)}).observe(scene)
 Promise.all([face.load(),...['day','dusk','pin'].map(k=>{
  const img=images[k]=new Image();img.src=homeArt[k];return img.decode()
 })]).then(()=>{
  document.fonts.add(face);ready=true;download.disabled=false;paint(scene)
 })
 return ()=>{
  selected=false
  dialog.showModal()
  choose(s.time===2)
 }
})()
showHome()

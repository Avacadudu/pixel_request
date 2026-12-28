// Live Harbourfront: optionally follow Toronto's clock, season and weather.
// Loaded before play.js, so anything from play.js is only touched after DOMContentLoaded.
const liveURL='https://api.open-meteo.com/v1/forecast?latitude=43.6389&longitude=-79.3817&current=temperature_2m,weather_code,is_day,cloud_cover&timezone=America%2FToronto'
const liveEvery=15*60*1000
const liveZone=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto',month:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'})
// Approximate mid-month Toronto sunrise and sunset, in local clock hours.
const liveSun=[[7.8,17.1],[7.25,17.75],[7.5,19.3],[6.5,20],[5.8,20.6],[5.6,21.05],[5.85,20.95],[6.35,20.3],[6.95,19.4],[7.5,18.5],[7.15,16.9],[7.75,16.75]]
let liveReading=null,liveFailed=false,liveTried=0,liveRequest=0

function liveNow(){
 const p={};for(const {type,value} of liveZone.formatToParts(new Date()))p[type]=+value
 return {month:p.month-1,hour:p.hour%24,minute:p.minute}
}
// s.time runs 0 day, 1 sunset, 2 night, 2.x to 3 dawn. district.js blends between
// neighbours, so fractions are smooth. Exactly 3 means "Cycle" and is never used.
function liveDaylight({month,hour,minute}){
 const h=hour+minute/60,[rise,set]=liveSun[month]
 const blend=(k,from,length)=>{const p=(h-from)/length;return p<=0?k:p>=1?(k+1)%4:k+.54+.46*p}
 const day=h<rise-1?2:h<rise?blend(2,rise-1,1):h<set-1.5?blend(3,rise,1.25):h<set-.25?blend(0,set-1.5,1.25):blend(1,set-.25,1.25)
 return day===3?3.0001:day
}
const liveSeason=month=>month<2||month===11?3:month<5?0:month<8?1:2
// WMO weather code to the game's weather: 0 Sunny, 1 Cloudy, 2 Rain, 4 Snow.
// The game has no fog, so fog shows as Cloudy. 3 (Changing) is never chosen.
function liveWeather(code){
 if(code===0||code===1)return 0
 if(code===2||code===3||code===45||code===48)return 1
 if(code>=51&&code<=67||code>=80&&code<=82||code>=95&&code<=99)return 2
 if(code>=71&&code<=77||code===85||code===86)return 4
 return null
}
function liveWords(code){
 return ({0:'clear',1:'mostly clear',2:'partly cloudy',3:'overcast',45:'fog',48:'freezing fog',51:'light drizzle',53:'drizzle',55:'heavy drizzle',56:'freezing drizzle',57:'freezing drizzle',61:'light rain',63:'rain',65:'heavy rain',66:'freezing rain',67:'freezing rain',71:'light snow',73:'snow',75:'heavy snow',77:'snow grains',80:'light showers',81:'showers',82:'heavy showers',85:'snow showers',86:'heavy snow showers',95:'thunderstorm',96:'thunderstorm',99:'thunderstorm'})[code]||''
}
const liveClockText=n=>String(n.hour).padStart(2,'0')+':'+String(n.minute).padStart(2,'0')
const liveTimeText=n=>(n.hour%12||12)+':'+String(n.minute).padStart(2,'0')+(n.hour<12?'\u00a0am':'\u00a0pm')

async function liveFetch(){
 const id=++liveRequest,stop=new AbortController(),limit=setTimeout(()=>stop.abort(),5000)
 liveTried=Date.now()
 try{
  const reply=await fetch(liveURL,{signal:stop.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
  if(!reply.ok)throw Error(reply.status)
  const now=(await reply.json()).current,weather=liveWeather(now.weather_code)
  if(weather===null||!Number.isFinite(now.temperature_2m))throw Error('Unexpected weather reply')
  if(id!==liveRequest)return
  liveReading={weather,code:now.weather_code,temperature:Math.round(now.temperature_2m)||0};liveFailed=false
 }catch{
  if(id!==liveRequest)return
  liveReading=null;liveFailed=true // keep whatever weather is showing
 }finally{clearTimeout(limit)}
 liveTick()
}
function liveTick(){
 const badge=$('liveBadge')
 badge.hidden=!s.live
 if(!s.live)return
 if(Date.now()-liveTried>=liveEvery)liveFetch()
 const now=liveNow(),season=liveSeason(now.month),changed=season!==s.season
 s.time=liveDaylight(now);s.liveClock=liveClockText(now);s.season=season
 if(liveReading)s.weather=liveReading.weather
 if(changed&&!openUI())update()
 const text=liveFailed?'● Live · time & season only (weather offline)':'● Live · Harbourfront · '+(liveReading?liveReading.temperature+'\u00a0°C '+liveWords(liveReading.code):'checking weather')+' · '+liveTimeText(now)
 if(badge.textContent!==text)badge.textContent=text
}
function liveSetting(){
 return '<p>'+btn('Live Harbourfront: '+(s.live?'On':'Off'),'toggleLive()',s.live?'gold':'')+'<small>Follow Toronto’s time, season and weather</small></p>'
}
function setLive(on){
 s.live=on;liveRequest++;liveReading=null;liveFailed=false;liveTried=0
 liveTick();save()
}
function toggleLive(){setLive(!s.live);settings()}
function liveInfo(){
 const state=liveFailed?'Weather is offline right now, so the last weather stays on screen.':liveReading?'Now at Harbourfront: '+liveReading.temperature+' °C, '+liveWords(liveReading.code)+'.':'Checking the weather.'
 pop('Live Harbourfront','<p>'+state+'</p><p>Time and season follow the clock in Toronto. Weather: Open-Meteo, updated every 15 min.</p><p>Choosing a time, weather or season yourself turns Live off.</p>'+btn('Open Settings','settings()','gold')+btn('Turn Live off','setLive(false);closeUI()'),'Data source  /  open-meteo.com')
}
addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend','<style>#hud #liveBadge{top:0;left:0;right:0;margin:auto;width:max-content;max-width:calc(100% - 440px);padding:6px 13px;font-size:12px}@media(max-width:800px){#hud #liveBadge{top:164px;margin:0;max-width:calc(100% - 128px);text-align:left;padding:5px 9px;font-size:11px}}</style>')
 $('hud').insertAdjacentHTML('beforeend','<button id="liveBadge" hidden onclick="liveInfo()" title="About Live Harbourfront"></button>')
 // Any hand-picked time, weather or season (Settings or an in-world shortcut) ends Live.
 $('panel').addEventListener('click',e=>{
  if(s.live&&/^s\.(time|weather|season)=/.test(e.target.closest('button')?.getAttribute('onclick')||'')){setLive(false);msg('Live Harbourfront off · using your choice')}
 },true)
 // The corner clock shows the real time while live, and stays readable if Live is
 // switched off partway through a blend.
 const presetAtmosphere=atmosphere
 atmosphere=(t,room)=>{
  presetAtmosphere(t,room)
  if(!s.live&&Number.isInteger(s.time))return
  let label=$('clock').textContent.split('/')[1].trim()
  if(label==='Sunny'&&s.time>1.7&&s.time<2.8)label='Clear'
  $('clock').textContent=s.liveClock+'  /  '+label
 }
 addEventListener('online',()=>{if(liveFailed){liveTried=0;liveTick()}})
 liveTick();setInterval(liveTick,1000)
})

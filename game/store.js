// Harbour Coins, sandbox recharge, virtual storefronts and voucher cards. No real payment happens here.
const DISCLAIMER='Student concept. Not affiliated with or endorsed by BeaverTails, CN Tower, Daily Bread Food Bank or Second Harvest.'
const PACKS=[[500,199],[1300,499,'+8%'],[2800,999],[6000,1999]]
// [name, coins, category, detail, carried food]
const STOCK=[
 [['Classic cinnamon sugar pastry',60,'Food','1 regular pastry · cinnamon sugar','Cinnamon pastry'],['Maple pastry',70,'Food','1 regular pastry · maple glaze','Maple pastry'],['Maple cookie',40,'Food','1 maple leaf cookie · 60 g','Maple cookie'],['Hot cocoa',40,'Food','1 cup · 12 oz','Cocoa'],['Mini beaver plush',220,'Souvenirs','1 plush beaver · 15 cm'],['Pier 6 postcard',90,'Postcards','1 digital postcard for your journal']],
 [['Flat white',50,'Food','1 cup · 8 oz','Flat white'],['Mocha',60,'Food','1 cup · 12 oz','Mocha'],['Canelé',50,'Food','1 vanilla canelé','Canelé'],['Croissant',50,'Food','1 butter croissant','Croissant'],['North Pier mug',180,'Souvenirs','1 ceramic mug · 12 oz, green'],['Coffee counter postcard',40,'Postcards','1 digital postcard for your journal']],
 [['Waterfront postcard',40,'Postcards','1 digital postcard for your journal'],['Small art print',90,'Souvenirs','1 waterfront print · 8 × 10 in'],['Harbour poster',200,'Souvenirs','1 poster · 18 × 24 in'],['Sketchbook',140,'Souvenirs','1 A5 sketchbook · 80 pages'],['Studio tea',30,'Food','1 cup of spiced cider · 8 oz','Hot cider']],
 [['Single rose',40,'Souvenirs','1 red rose stem · about 50 cm'],['Daisy stem',20,'Souvenirs','1 white daisy stem'],['Meadow bouquet',120,'Souvenirs','1 bouquet · 8 seasonal stems'],['Sunrise bouquet',160,'Souvenirs','1 bouquet · 12 warm-colour stems'],['Pressed-flower postcard',60,'Postcards','1 digital postcard for your journal']],
 [['Model boat',240,'Souvenirs','1 wooden sailboat · 20 cm'],['Harbour map',80,'Souvenirs','1 folded harbour chart · A3'],['Brass compass keychain',120,'Souvenirs','1 keychain compass · 4 cm'],['Marina postcard',40,'Postcards','1 digital postcard for your journal'],['Dockside lemonade',40,'Food','1 cup · 16 oz','Lemonade']]
]
const coinStyle=document.createElement('style')
coinStyle.textContent=`.coin{display:inline-block;width:.95em;height:.95em;margin:0 .3em -.12em 0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0 0 18%,#ffd23f 40%,#d99a0b 78%,#a86d00);box-shadow:inset 0 0 0 .09em #b97c00;font-style:normal}#hud #coinChip{display:flex;justify-content:flex-end;gap:4px}#hud #corner #coinChip button{display:block;margin:0;padding:7px 10px;white-space:nowrap;border-radius:14px}#hud #corner #coinChip button:first-child{background:#fff5daed;border:2px solid #795a39;color:var(--forest)}#hud #corner #coinChip button:last-child{background:var(--amber);color:#49321e;border:2px solid #674728}
.voucher{text-align:left;margin:10px 0}.voucher>b{display:block;font:700 17px/1.3 Georgia}.voucher dl{display:grid;grid-template-columns:62px 1fr;gap:3px 10px;margin:9px 0 0;font-size:13px}.voucher dt{font-weight:750;color:#996238}.voucher dd{margin:0;overflow-wrap:anywhere}.voucher code{font:700 18px monospace;letter-spacing:2px}.voucher .used{margin:9px 0 0;font-weight:750;color:#247662}
.sandbox{position:sticky;top:-18px;background:#853331;color:#fff;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:700;z-index:1}
.line{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:6px 0;border-bottom:1px solid #e4d5b0}.line small{letter-spacing:0!important;text-transform:none}.line button{white-space:nowrap}.total{font-weight:800;font-size:18px}
.cardFields{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}.cardFields label{font-size:12px}.cardFields label:first-child{grid-column:1/-1}.cardFields input{display:block;width:100%}.fine{font-size:12px;color:#735f41}
@media(min-width:801px) and (max-width:1300px){#views{bottom:125px}}
@media(max-width:800px),(pointer:coarse){#hud #corner #coinChip button{padding:6px 7px;font-size:11px}}`
document.head.append(coinStyle)
$('corner').insertAdjacentHTML('beforeend','<div id="coinChip"><button onclick="coinWallet()" title="Coin wallet"></button><button onclick="rechargeMenu()">Recharge</button></div>')
$('views').insertAdjacentHTML('afterbegin','<button id="shopBtn" class="gold" hidden onclick="storefront(s.room)">🛍 Shop</button>')

function today(){return new Date().toLocaleDateString('en-CA')}
function coins(n){return '<i class="coin" aria-hidden="true"></i>'+n.toLocaleString('en-CA')}
function money(c){return '$'+(c/100).toFixed(2)}
function stamp(t){return new Date(t).toLocaleString('en-CA',{dateStyle:'medium',timeStyle:'short'})}
function earn(n,label){
 s.coins+=n;s.tx=[{n,label,at:Date.now()},...s.tx].slice(0,30);save();coinHud()
}
function coinHud(){
 if(s.lastVisit!==today()){s.lastVisit=today();earn(25,'Daily visit bonus');msg('+25 Harbour Coins · daily visit')}
 $("coinChip").firstChild.innerHTML=coins(s.coins)
 $('shopBtn').hidden=s.room<0
}
// One story payout per quest per day, so replays cannot be farmed.
function questCoins(i){
 if(s.questDay[i]===today())return 0
 s.questDay={...s.questDay,[i]:today()};earn(150,'Story quest · '+names[i]);return 150
}

function voucherCode(seed){
 let h=2166136261
 for(let c of seed)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0
 return 'HB-'+[0,5,10,15].map(k=>'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[h>>>k&31]).join('')
}
function voucher(i,item,v,how,limit){
 let where=i?shops[i]+' · shop counter in the game (fictional shop)':'BeaverTails · Pier 6 kiosk, 145 Queens Quay W'
 let terms='In-game demo item, no cash value. '+(i?'Fictional shop.':'Student concept — not affiliated with or endorsed by BeaverTails.')
 let rows=[['Where',where],['How',how],['Code','<code>'+v.code+'</code>'],['Valid','Until '+new Date(v.at+30*864e5).toLocaleDateString('en-CA',{dateStyle:'long'})+' (30 days)'],['Limit',limit],['Terms',terms]]
 return '<div class="ticket voucher"><b>'+item+'</b><dl>'+rows.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl><p class="used">'+(v.used?'Redeemed '+stamp(v.used):v.done?'Redeemed':'Not redeemed')+'</p></div>'
}
function questVoucher(i){
 let a=s.stats[i]
 if(!a.v){let at=Date.now();a.v={at,code:voucherCode('quest'+i+':'+at)};save()}
 return voucher(i,rewards[i],{...a.v,done:a.paid},'Show this code at the counter to '+owners[i]+'.','One per visit')
}
function purchaseVoucher(p){
 let item=STOCK[p.shop][p.k]
 return voucher(p.shop,item[0]+'<br><small>'+item[3]+'</small>',{code:p.code,at:p.at,used:p.at},'Handed over at the counter. Show this code if asked.','One item per voucher')
}

function coinWallet(){
 pop(coins(s.coins),'<p>'+btn('Recharge','rechargeMenu()','gold')+btn('My items ('+s.items.length+')','myItems()')+btn('My rewards','wallet()')+'</p><h3>Recent transactions</h3>'+(s.tx.slice(0,10).map(t=>'<div class="line"><span>'+t.label+'<small>'+stamp(t.at)+'</small></span><b>'+(t.n>0?'+':'−')+Math.abs(t.n).toLocaleString('en-CA')+'</b></div>').join('')||'<p>Nothing yet.</p>')+'<p class="fine">Harbour Coins are a demo game currency with no cash value.<br>Earn: +150 per story quest (once a day each), +75 per seasonal win, +25 first visit of the day.</p>','Harbour Coins · Wallet')
}
function myItems(){
 pop('My items',(s.items.map((p,n)=>{let item=STOCK[p.shop][p.k];return '<div class="line"><span>'+item[0]+'<small>'+item[2]+' · '+shops[p.shop]+' · '+p.code+'</small></span>'+btn('Voucher','showItem('+n+')')+'</div>'}).join('')||'<p>No purchases yet. Step into any shop and choose Shop.</p>')+'<p>'+btn('Back to wallet','coinWallet()')+btn('My journal','memories()')+'</p>','Inventory')
}
function showItem(n){pop('Your voucher',purchaseVoucher(s.items[n])+btn('Back to my items','myItems()'),'Harbour Coins purchase')}

let rechargeBack='coinWallet()'
function rechargeMenu(back='coinWallet()'){
 rechargeBack=back
 pop('Recharge coins',sandboxBanner()+'<p>Balance '+coins(s.coins)+'</p>'+PACKS.map(([n,c,tag],k)=>'<div class="line"><span><b>'+coins(n)+'</b> '+(tag?'<small>'+tag+' bonus value</small>':'')+'</span>'+btn(money(c)+' CAD','sbxCheckout('+k+')','gold')+'</div>').join('')+'<p class="fine">Prices in CAD, before 13% HST.</p>'+btn('Back',rechargeBack),'Harbour Coins')
}
function sandboxBanner(){return '<div class="sandbox">SANDBOX CHECKOUT — demo only. No real charge. No card details are collected, stored or sent.</div>'}
function packTotal(k){let c=PACKS[k][1],tax=Math.round(c*.13);return [c,tax,c+tax]}
function sbxCheckout(k){
 let [sub,tax,total]=packTotal(k)
 let field=(label,value)=>'<label>'+label+'<input readonly tabindex="-1" value="'+value+'"></label>'
 pop('Checkout',sandboxBanner()+'<h3>Order summary</h3><div class="line"><span>'+coins(PACKS[k][0])+' pack</span><span>'+money(sub)+'</span></div><div class="line"><span>Subtotal</span><span>'+money(sub)+'</span></div><div class="line"><span>HST (13%)</span><span>'+money(tax)+'</span></div><div class="line total"><span>Total (CAD)</span><span>'+money(total)+'</span></div><div class="cardFields">'+field('Test card number','4242 4242 4242 4242')+field('Expiry','12/30')+field('CVC','123')+'</div><p><button id="sbxPay" class="gold" onclick="sbxPay('+k+')">Pay '+money(total)+' (sandbox)</button>'+btn('Cancel','rechargeMenu(rechargeBack)')+'</p>','Harbour Coins · Sandbox')
}
function sbxPay(k){
 let button=$('sbxPay')
 button.disabled=true;button.textContent='Processing…'
 setTimeout(()=>{
  // Closing or leaving the checkout cancels the sandbox payment.
  if(!openUI()||$('sbxPay')!==button)return
  let n=PACKS[k][0],id='SBX-'+Math.random().toString(36).slice(2,8).toUpperCase().padEnd(6,'0')
  earn(n,'Recharge (sandbox) · '+id);cue('win')
  pop('Receipt',sandboxBanner()+'<div class="line"><span>Transaction</span><b>'+id+'</b></div><div class="line"><span>Pack</span><span>'+coins(n)+'</span></div><div class="line"><span>Total (CAD, incl. HST)</span><span>'+money(packTotal(k)[2])+'</span></div><div class="line total"><span>New balance</span><span>'+coins(s.coins)+'</span></div><p class="fine">In a live version, payments would be processed by a licensed provider such as Stripe; purchases by minors would require a guardian.</p>'+btn('Done',rechargeBack,'gold'),'Sandbox payment complete')
 },1000)
}

function storefront(i,tab=0){
 if(i<0)return
 let tabs='<p>'+['In-game shop','Real store'].map((t,n)=>btn(t,'storefront('+i+','+n+')',tab===n?'gold':'')).join('')+'</p>'
 let body
 if(!tab){
  body='<p>Balance <b>'+coins(s.coins)+'</b> '+btn('Recharge','rechargeMenu(&quot;storefront('+i+')&quot;)')+'</p>'+['Food','Souvenirs','Postcards'].map(cat=>{
   let list=STOCK[i].map((item,k)=>[item,k]).filter(([item])=>item[2]===cat)
   return list.length?'<h3>'+cat+'</h3>'+list.map(([item,k])=>'<div class="line"><span>'+item[0]+'<small>'+item[3]+'</small></span>'+btn(coins(item[1]),'buy('+i+','+k+')')+'</div>').join(''):''
  }).join('')+'<p class="fine">In-game demo items paid with Harbour Coins. No cash value.</p>'
 }else{
  body=i?'<p>Concept storefront — a partner store would connect its online ordering and delivery here.</p><p>'+['Order online','Get it delivered'].map(t=>'<button disabled>'+t+' (sample)</button>').join('')+'</p>':'<h3>BeaverTails · Pier 6</h3><p>145 Queens Quay West</p>'+external('Order on the official site',order.online)+'<p><b>Get it delivered</b></p>'+external('Uber Eats','https://www.ubereats.com/ca/search?q=BeaverTails%20Queens%20Quay')+external('DoorDash','https://www.doordash.com/search/store/beavertails%20toronto/')
  body+='<p><b>Real purchases happen on the store\'s or delivery service\'s own website. No payment happens in this game.</b></p>'
 }
 pop(shops[i],tabs+body+'<p class="fine">'+DISCLAIMER+'</p>',i?'Storefront · Fictional shop':'Storefront · Concept partnership (not affiliated)')
}
function buy(i,k){
 let [name,price,cat,,food]=STOCK[i][k]
 if(s.room!==i)return msg('Step into '+shops[i]+' to buy')
 if(s.coins<price)return pop('Not enough coins','<p>'+name+' costs '+coins(price)+'. You have '+coins(s.coins)+'.</p>'+btn('Recharge','rechargeMenu(&quot;storefront('+i+')&quot;)','gold')+btn('Back to shop','storefront('+i+')'),'Not enough coins · Recharge')
 let at=Date.now(),p={shop:i,k,at,code:voucherCode('buy'+i+'.'+k+':'+at+':'+s.items.length)}
 s.items=[p,...s.items];earn(-price,name+' · '+shops[i]);cue('win')
 let got
 if(cat==='Food'){
  s.snack=foodItems.indexOf(food);save()
  saveMemory('Keepsake',name+' · '+shops[i],null,p.code+at);got='It is in your hand. Press G or Put down when done.'
 }else if(cat==='Postcards'){
  saveMemory('Postcard',name+' · '+shops[i],cardArt(i),p.code+at);got='Saved to your journal under Postcards.'
 }else{
  saveMemory('Keepsake',name+' · '+shops[i],null,p.code+at);got='Added to My items and your journal.'
 }
 pop('Receipt',purchaseVoucher(p)+'<p>'+got+'</p><p>Paid '+coins(price)+' · Balance '+coins(s.coins)+'</p>'+btn('Keep shopping','storefront('+i+')','gold')+btn(cat==='Postcards'?'View postcards':'My items',cat==='Postcards'?'postcards()':'myItems()')+btn('Close','closeUI()'),shops[i]+' · Harbour Coins')
}

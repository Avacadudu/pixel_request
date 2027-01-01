// Demo CAD wallet. All prices and balances are integer cents. No payment credentials are used.
const DISCLAIMER='Student concept. Not affiliated with or endorsed by BeaverTails, CN Tower, Daily Bread Food Bank or Second Harvest.'
// [name, CAD cents, category, detail, carried food]
const STOCK=[
 [['Classic cinnamon sugar pastry',600,'Food','1 regular pastry · cinnamon sugar','Cinnamon pastry'],['Maple pastry',700,'Food','1 regular pastry · maple glaze','Maple pastry'],['Maple cookie',400,'Food','1 maple leaf cookie · 60 g','Maple cookie'],['Hot cocoa',400,'Food','1 cup · 12 oz','Cocoa'],['Mini beaver plush',2200,'Souvenirs','1 plush beaver · 15 cm'],['Pier 6 postcard',900,'Postcards','1 digital postcard for your journal']],
 [['Flat white',500,'Food','1 cup · 8 oz','Flat white'],['Mocha',600,'Food','1 cup · 12 oz','Mocha'],['Canelé',500,'Food','1 vanilla canelé','Canelé'],['Croissant',500,'Food','1 butter croissant','Croissant'],['North Pier mug',1800,'Souvenirs','1 ceramic mug · 12 oz, green'],['Coffee counter postcard',400,'Postcards','1 digital postcard for your journal']],
 [['Waterfront postcard',400,'Postcards','1 digital postcard for your journal'],['Small art print',900,'Souvenirs','1 waterfront print · 8 × 10 in'],['Harbour poster',2000,'Souvenirs','1 poster · 18 × 24 in'],['Sketchbook',1400,'Souvenirs','1 A5 sketchbook · 80 pages'],['Studio tea',300,'Food','1 cup of spiced cider · 8 oz','Hot cider']],
 [['Single rose',400,'Souvenirs','1 red rose stem · about 50 cm'],['Daisy stem',200,'Souvenirs','1 white daisy stem'],['Meadow bouquet',1200,'Souvenirs','1 bouquet · 8 seasonal stems'],['Sunrise bouquet',1600,'Souvenirs','1 bouquet · 12 warm-colour stems'],['Pressed-flower postcard',600,'Postcards','1 digital postcard for your journal']],
 [['Model boat',2400,'Souvenirs','1 wooden sailboat · 20 cm'],['Harbour map',800,'Souvenirs','1 folded harbour chart · A3'],['Brass compass keychain',1200,'Souvenirs','1 keychain compass · 4 cm'],['Marina postcard',400,'Postcards','1 digital postcard for your journal'],['Dockside lemonade',400,'Food','1 cup · 16 oz','Lemonade']]
]
const walletStyle=document.createElement('style')
walletStyle.textContent=`#hud #walletChip{display:flex;justify-content:flex-end;gap:4px}#hud #corner #walletChip button{display:block;margin:0;padding:7px 10px;white-space:nowrap;border-radius:14px}#hud #corner #walletChip button:first-child{background:#fff5daed;border:2px solid #795a39;color:var(--forest)}#hud #corner #walletChip button:last-child{background:var(--amber);color:#49321e;border:2px solid #674728}
.voucher{text-align:left;margin:10px 0}.voucher>b{display:block;font:700 17px/1.3 Georgia}.voucher dl{display:grid;grid-template-columns:62px 1fr;gap:3px 10px;margin:9px 0 0;font-size:13px}.voucher dt{font-weight:750;color:#996238}.voucher dd{margin:0;overflow-wrap:anywhere}.voucher code{font:700 18px monospace;letter-spacing:2px}.voucher .used{margin:9px 0 0;font-weight:750;color:#247662}
.sandbox{position:sticky;top:-18px;background:#853331;color:#fff;padding:9px 12px;border-radius:9px;font-size:12px;font-weight:700;z-index:1}
.line{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:6px 0;border-bottom:1px solid #e4d5b0}.line small{letter-spacing:0!important;text-transform:none}.line button{white-space:nowrap}.total{font-weight:800;font-size:18px}
#depositAmounts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
#depositAmounts button{padding:10px 2px;margin:0}
#depositMethod{width:100%;padding:12px;margin:6px 0 16px}
#depositValue{width:100%;font-size:22px;margin:6px 0}
#depositError{color:#932a22}
.depositActions{display:grid;grid-template-columns:1fr 1fr;gap:4px}.depositActions #confirmDeposit{grid-column:1/-1}
.payPreview{margin:14px 0;border-radius:15px;padding:16px;background:#114a47;color:#fff9e9}
.payPreview header,.payPreview footer{display:flex;justify-content:space-between;align-items:center;gap:8px}
.payPreview header{font-weight:bold;font-size:18px}
.payPreview header span{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#ffe099}
.payPreview footer{margin-top:20px;font-size:14px}
.payPreview .chip{display:block;width:32px;height:23px;border-radius:5px;background:#f8cf79;border:2px solid #dab064;margin-top:14px}
.payPreview.walletSheet{background:#fff;color:#15252b;border:1px solid #cbb996}
.walletSheet header span{color:#47635d}
.walletSheet footer{border-top:1px solid #d7dedd;padding-top:12px;margin-top:12px}
.walletSheet .sampleCard{display:inline-block;width:36px;height:23px;margin-right:8px;background:#114a47;border-radius:4px;vertical-align:middle;box-shadow:inset 0 -5px #f8cf79}
.pierAddress{user-select:text;font-weight:bold}
.orderTabs{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0}
.orderTabs button{flex:1;white-space:nowrap;padding:8px}
.mealRow{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #dbc9a7}
.mealRow>span{flex:1;min-width:0}
.mealRow em{display:block;font-size:13px;font-style:normal;color:#735f41}
.mealRow button{white-space:nowrap}
#panel .orderShop{margin:18px 0 2px;font:700 19px Georgia;color:var(--forest)}
#panel .orderShop button{float:right;font:600 12px Arial;padding:4px 8px;margin:0}
#panel .orderMethods{display:flex;flex-wrap:wrap;gap:4px}
#panel .orderMethods button{flex:auto;padding:10px 6px;font-size:14px}
.fine{font-size:12px;color:#735f41}
@media(min-width:801px) and (max-width:1300px){#views{bottom:125px}}
@media(max-width:800px),(pointer:coarse){#hud #corner #walletChip button{padding:6px 7px;font-size:11px}}`
document.head.append(walletStyle)
$('corner').insertAdjacentHTML('beforeend','<div id="walletChip"><button onclick="cadWallet()" title="Demo CAD wallet"></button><button onclick="depositMenu()">Deposit</button></div>')
$('views').insertAdjacentHTML('afterbegin','<button id="shopBtn" class="gold" onclick="s.room<0?foodShops():storefront(s.room)">🛍 Shop</button>')

function money(c){return '$'+(c/100).toFixed(2)}
function stamp(t){return new Date(t).toLocaleString('en-CA',{dateStyle:'medium',timeStyle:'short'})}
function recordPayment(cents,label){
 s.balanceCents+=cents
 s.payments=[{cents,label,at:Date.now()},...s.payments].slice(0,30)
 save();walletHud()
}
function walletHud(){
 $('walletChip').firstChild.textContent=money(s.balanceCents)+' CAD'
 $('shopBtn').textContent=s.room<0?'Food & drinks':'🛍 Shop'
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
 return voucher(p.shop,item[0]+'<br><small>'+item[3]+'</small>',{code:p.code,at:p.at,used:p.at},p.remote?'Delivered to My items in the game.':'Handed over at the counter. Show this code if asked.','One item per voucher')
}

function cadWallet(){
 pop(money(s.balanceCents)+' CAD',demoNotice()+'<p>'+btn('Deposit','depositMenu()','gold')+btn('My items ('+s.items.length+')','myItems()')+btn('My rewards','wallet()')+'</p><h3>Recent activity</h3><div id="ledger"></div>','My wallet')
 const ledger=$('ledger')
 if(!s.payments.length)ledger.textContent='No deposits or purchases yet.'
 for(const t of s.payments.slice(0,10)){
  const row=document.createElement('div')
  row.className='line'
  const label=document.createElement('span'),date=document.createElement('small'),amount=document.createElement('b')
  date.textContent=stamp(t.at);label.append(t.label,date)
  amount.textContent=(t.cents>0?'+':'−')+money(Math.abs(t.cents))
  row.append(label,amount);ledger.append(row)
 }
}
function myItems(){
 pop('My items',(s.items.map((p,n)=>{let item=STOCK[p.shop][p.k];return '<div class="line"><span>'+item[0]+'<small>'+item[2]+' · '+shops[p.shop]+' · '+p.code+'</small></span>'+btn('Voucher','showItem('+n+')')+'</div>'}).join('')||'<p>No purchases yet. Choose Food &amp; drinks or visit a shop.</p>')+'<p>'+btn('Back to wallet','cadWallet()')+btn('My journal','memories()')+'</p>','Inventory')
}
function showItem(n){
 const p=s.items[n],food=STOCK[p.shop][p.k][4]
 pop('Your voucher',purchaseVoucher(p)+(p.method?'<p>'+money(p.price)+' CAD · '+p.method+' (demo)</p>':'')+(food?btn('Carry again','s.snack='+foodItems.indexOf(food)+';save();closeUI()','gold'):'')+btn('Back to my items','myItems()'),'In-game purchase')
}

function demoNotice(){
 return '<div class="sandbox">Demo wallet · No real money moves. No payment details are collected.</div>'
}
function paymentPreview(method,payee=''){
 if(method==='Credit or debit card'){
  return '<div class="payPreview"><header>PixelToronto<span>Demo card</span></header><i class="chip" aria-hidden="true"></i><footer>Credit or debit card<b>•••• 4242</b></footer></div>'
 }
 return '<div class="payPreview walletSheet"><header>'+method+'<span>Demo preview</span></header><footer><span><i class="sampleCard" aria-hidden="true"></i>Sample card</span><b>•••• 4242</b></footer><footer>'+(payee?'Order from':'Deposit to')+'<b>'+(payee||'PixelToronto')+'</b></footer></div>'
}
const methods=['Credit or debit card','Apple Pay','Google Pay']
function depositMenu(shop=-1,shortfall=0,filter=-1){
 const back=filter>=0?'foodShops('+filter+')':shop<0?'cadWallet()':'storefront('+shop+')'
 const presets=[500,1000,2000,5000]
 pop('Deposit funds',demoNotice()+'<p>Current balance <b>'+money(s.balanceCents)+' CAD</b></p>'+
  '<label for="depositValue">Amount in Canadian dollars</label><input id="depositValue" inputmode="decimal" autocomplete="off" maxlength="7">'+
  '<div id="depositAmounts">'+presets.map(n=>'<button>$'+n/100+'</button>').join('')+'</div>'+
  '<label for="depositMethod">Payment method (simulation)</label><select id="depositMethod">'+methods.map(m=>'<option>'+m+'</option>').join('')+'</select>'+
  '<div id="depositError" role="alert"></div><button id="reviewDeposit" class="gold">Review deposit</button>'+btn('Cancel',back),'Wallet · CAD')
 const input=$('depositValue'),method=$('depositMethod')
 input.value=((shortfall||1000)/100).toFixed(2)
 ;[...$('depositAmounts').children].forEach((b,i)=>b.onclick=()=>{input.value=(presets[i]/100).toFixed(2);$('depositError').textContent=''})
 $('reviewDeposit').onclick=()=>{
  const raw=input.value.trim().replace(',','.')
  const cents=Math.round(Number(raw)*100)
  if(!/^\d{1,4}(?:\.\d{1,2})?$/.test(raw)||cents<1||cents>100000){
   $('depositError').textContent='Enter $0.01 to $1,000.00, with up to two decimal places.'
   return
  }
  const selected=method.selectedIndex
  const row=(title,detail)=>'<div class="line"><span>'+title+'</span><b>'+detail+'</b></div>'
  pop('Review deposit',demoNotice()+paymentPreview(methods[selected])+row('Deposit',money(cents)+' CAD')+row('Balance after deposit',money(s.balanceCents+cents))+
   '<p class="depositActions"><button id="confirmDeposit" class="gold">Simulate deposit of '+money(cents)+'</button><button id="editDeposit">Edit</button>'+btn('Cancel',back)+'</p>','Demo checkout')
  $('editDeposit').onclick=()=>{depositMenu(shop,cents,filter);$('depositMethod').selectedIndex=selected}
  $('confirmDeposit').onclick=function(){
   if(!this.isConnected||this.disabled||!openUI())return
   this.disabled=true
   recordPayment(cents,'Deposit · '+methods[selected]);cue('win')
   pop('Deposit complete',demoNotice()+row('Method',methods[selected])+row('Added',money(cents)+' CAD')+row('Available balance',money(s.balanceCents)+' CAD')+
    '<p>'+btn(filter>=0?'Back to menu':shop<0?'View wallet':'Back to shop',back,'gold')+btn('Close','closeUI()')+'</p>','Demo receipt')
  }
 }
}

const drinkNames=new Set(['Cocoa','Flat white','Mocha','Hot cider','Lemonade'])
function menuType(item){
 return item[2]==='Food'&&drinkNames.has(item[4])?'Drinks':item[2]
}
function foodShops(filter=0){
 const categories=['All','Food','Drinks']
 const tabs=categories.map((t,n)=>btn(t,'foodShops('+n+')',filter===n?'gold':'')).join('')
 const menu=STOCK.map((list,i)=>{
  const rows=list.map((item,k)=>{
   if(item[2]!=='Food'||filter&&menuType(item)!==categories[filter])return ''
   return '<div class="mealRow"><span><b>'+item[0]+'</b><em>'+item[3]+'</em></span>'+btn(money(item[1]),'buy('+i+','+k+','+filter+')','gold')+'</div>'
  }).join('')
  return rows?'<h3 class="orderShop">'+btn('Visit','go('+i+')')+shops[i]+'</h3>'+rows:''
 }).join('')
 pop('Food & drinks','<p>Order anywhere in the game. Tap a price to review. Your item arrives in your hand.</p>'+
  btn('Real pickup & delivery','pickup()')+btn('Transport','transportMenu()')+
  '<div class="orderTabs">'+tabs+'</div>'+menu+'<p class="fine">Demo prices in CAD. No actual orders or charges.</p>','Game menu · '+money(s.balanceCents)+' CAD')
}
function storefront(i,tab=0){
 if(i<0)return
 if(tab)return pickup()
 const tabs=btn('Food & drinks','foodShops()','gold')+(i===0?btn('Real pickup & delivery','pickup()'):'')
 const body=demoNotice()+'<p>Balance in CAD <b>'+money(s.balanceCents)+'</b> '+btn('Deposit','depositMenu('+i+')')+'</p>'+
 ['Food','Drinks','Souvenirs','Postcards'].map(cat=>{
  const list=STOCK[i].map((item,k)=>[item,k]).filter(([item])=>menuType(item)===cat)
  return list.length?'<h3>'+cat+'</h3>'+list.map(([item,k])=>'<div class="mealRow"><span>'+item[0]+'<em>'+item[3]+'</em></span>'+btn(money(item[1]),'buy('+i+','+k+')')+'</div>').join(''):''
 }).join('')
 pop(shops[i],tabs+body+'<p class="fine">'+DISCLAIMER+'</p>',i?'Storefront · Fictional shop':'Storefront · Concept partnership (not affiliated)')
}
function buy(i,k,filter=-1,method=-1){
 const [name,price,cat]=STOCK[i][k]
 if(cat!=='Food'&&s.room!==i)return msg('Step into '+shops[i]+' to buy')
 const back=filter>=0?'foodShops('+filter+')':'storefront('+i+')'
 const due=price-s.balanceCents
 const direct=method>=0
 let body=demoNotice()+'<h3>'+name+' · '+money(price)+' CAD</h3>'
 if(cat==='Food'){
  body+='<p>Choose a demo payment method. Your order goes straight to My items.</p><div class="orderMethods">'+
   ['Wallet',...methods].map((label,n)=>btn(label,'buy('+i+','+k+','+filter+','+(n-1)+')',method===n-1?'gold':'')).join('')+'</div>'
 }
 if(direct)body+=paymentPreview(methods[method],shops[i])+'<p>Your wallet balance stays at '+money(s.balanceCents)+'.</p>'
 else if(due>0)body+='<p>Your wallet has '+money(s.balanceCents)+'.</p>'+btn('Deposit '+money(due),'depositMenu('+i+','+due+','+filter+')','gold')
 else body+='<p>Remaining wallet balance '+money(-due)+'</p>'
 if(direct||due<=0)body+=btn((direct?'Simulate payment of ':'Buy for ')+money(price),'completePurchase('+i+','+k+','+filter+','+method+')','gold')
 pop('Review order',body+btn('Cancel',back),shops[i]+' · Demo CAD')
}
function completePurchase(i,k,filter=-1,method=-1){
 const [name,price,cat,,food]=STOCK[i][k]
 const direct=method>=0
 if(cat!=='Food'&&(s.room!==i||direct))return
 if(direct?!methods[method]:s.balanceCents<price)return
 let at=Date.now(),p={shop:i,k,at,remote:s.room!==i,method:direct?methods[method]:'Wallet',price,code:voucherCode('buy'+i+'.'+k+':'+at+':'+s.items.length)}
 s.items=[p,...s.items]
 if(direct)save()
 else recordPayment(-price,name+' · '+shops[i])
 cue('win')
 let got
 if(cat==='Food'){
  s.snack=foodItems.indexOf(food);save()
  saveMemory('Keepsake',name+' · '+shops[i],null,p.code+at);got='It is in your hand. Press G or Put down when done.'
 }else if(cat==='Postcards'){
  saveMemory('Postcard',name+' · '+shops[i],cardArt(i),p.code+at);got='Saved to your journal under Postcards.'
 }else{
  saveMemory('Keepsake',name+' · '+shops[i],null,p.code+at);got='Added to My items and your journal.'
 }
 pop('Receipt',purchaseVoucher(p)+'<p>'+got+'</p><p>Paid '+money(price)+' CAD via '+p.method+' · Wallet '+money(s.balanceCents)+'</p>'+btn('Keep shopping',filter>=0?'foodShops('+filter+')':'storefront('+i+')','gold')+btn(cat==='Postcards'?'View postcards':'My items',cat==='Postcards'?'postcards()':'myItems()')+btn('Close','closeUI()'),shops[i]+' · Demo CAD')
}

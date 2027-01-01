// NPC conversation stays in this tab. Only the World chat transport publishes World messages.
const conversations=(()=>{
 const sessions=new Map()
 const compact=text=>text.trim().replace(/\s+/g,' ').replace(/[’]/g,"'")
 const pickLine=lines=>lines[Math.floor(Math.random()*lines.length)]
 const trait=name=>{
  const i=localNames.indexOf(name)
  return i>=0&&gossip[i]?gossip[i]:owners.includes(name)?'I work at '+shops[owners.indexOf(name)]+'.':'I spend a lot of time down by the lake.'
 }
 // The first reply, reason and favourite belong to the same character and topic.
 const tastes={
  fish:[
   ['Yeah! I always stop to watch the fish under the pier.','I like how a whole school turns at once. Who gives the signal?','Yellow perch. Those little stripes make them easy to spot.','I once missed a ferry watching a perch chase its own shadow.'],
   ['I love fish. Half my sketchbook is fins and tails.','They never hold still. By the time I finish the tail, the face is somewhere else.','Koi. I like painting the orange patches first.','I tried drawing a school of fish once. It turned into a page of commas.'],
   ['I like watching fish. Eating them? I’ll pass.','It’s the tiny bones. I’d rather have the chips and watch the fish swim by.','Rainbow trout. That flash of pink is pretty hard to beat.','I’m the one who orders fish and chips and trades away the fish.']
  ],
  seafood:[['Yeah, especially fish tacos with lime.','The crispy edges and the cold slaw are the best part.','Cod, with extra lime.','I’d take fish tacos over a fancy dinner any day.']],
  fishing:[['I like fishing, but I’m terrible at it.','Sitting by the lake with a snack is half the fun.','Perch, if I’m lucky.','My record is one wet sock and a very convincing stick.']],
  cats:[['Yeah. A cat on my street walks me halfway to the ferry.','I like that you have to earn their trust.','Orange tabbies. Mine would have to be called Marmalade.','My neighbour’s cat knows the sound of my bike better than my own family does.']],
  dogs:[['Absolutely. I know more dogs on this pier than people.','They get so excited about the exact same walk every morning.','A scruffy little terrier.','There’s a dog here that brings a tennis ball to anyone sitting alone.']],
  pizza:[['Definitely. I fold my slice in half so the cheese stays put.','It’s the little burnt bubbles on the crust. I save those for last.','Mushrooms and extra cheese. You?','Cold pizza for breakfast is a hill I’ll defend.']],
  coffee:[['Yep, but only before lunch.','One late espresso and I’m awake till the first ferry.','An iced latte with a little maple syrup.','Theo knows my order just from the way I walk in.']],
  music:[['Yeah, especially when the band plays outside.','I love when people start tapping their feet without noticing.','Jazz. Give me a good bass solo and I’m happy.','I’ll take a live trio over headphones any day.']],
  games:[['Oh yeah. I’m the one who checks every door for a secret room.','I like finding things the game never tells you about.','Co-op puzzles. I do the exploring and my friend reads the clues.','I always say one more round and suddenly it’s midnight.']],
  hockey:[['I love hockey. I’m much better at watching than skating.','Overtime gets me every time. One shot can change the whole night.','The Leafs, even when it hurts.','I get nervous just watching a shootout.']],
  school:[['Some days. I’d happily skip the early mornings.','I like working on projects with friends. The alarm clock is another story.','Art class, especially when we get to go outside.','A field trip here would be a pretty good school day.']],
  toronto:[['Yeah, Toronto feels like home.','I can go from a crowded street to a quiet stretch of lake in five minutes.','The west pier just before sunset.','My favourite part is riding the streetcar home when the lights come on.']],
  geese:[['From a distance, yes. Up close they’re in charge.','One chased me halfway across the park for a bagel.','The tiny fuzzy goslings.','I give the geese the whole path now.']],
  me:[['Yeah, I like talking to you.','You ask me things most people just walk past without thinking about.','Your curiosity.','I’m glad you stopped to chat.']]
 }
 const aliases=new Map(Object.entries({
  'fishes':'fish','a fish':'fish','eating fish':'seafood','fish and chips':'seafood','cat':'cats','kittens':'cats','dog':'dogs','puppies':'dogs',
  'video games':'games','videogames':'games','gaming':'games','goose':'geese','the city':'toronto','the leafs':'hockey',
  'fsh':'fish','fisj':'fish','fishh':'fish','piza':'pizza','cofee':'coffee'
 }))
 // Correct adjacent letter swaps only in familiar topics. Leave names and unfamiliar words intact.
 for(const word of Object.keys(tastes)){
  if(word.length<4)continue
  for(let i=0;i<word.length-1;i++){
   const typo=word.slice(0,i)+word[i+1]+word[i]+word.slice(i+2)
   if(!Object.hasOwn(tastes,typo))aliases.set(typo,word)
  }
 }
 function normalQuestion(text){
  return compact(text).toLowerCase().replace(/[?!.]+$/,'').trim()
   .replace(/^(?:hey|yo|hi|ok|okay|so|wait|but)[, ]+(?=do|what|why|how|are|can|would|you|u\b)/,'')
   .replace(/\b(?:u|yu|youu|yuo)\b/g,'you').replace(/\bur\b/g,'your').replace(/\b(?:lik|liek|lkie|liike)\b/g,'like')
   .replace(/^d(?:o|ya)?\s*you\b/,'do you').replace(/^r you /,'are you ').replace(/^whats /,"what's ")
   .replace(/\bfav\b/g,'favourite').replace(/\s+(?:tho|lol|lmao|btw|fr)$/,'')
 }
 function nextReply(m,key,options){
  const n=m.turns.get(key)||0
  m.turns.set(key,n+1)
  const recent=m.history.filter(([role])=>role!=='Player').slice(-3).map(([,line])=>line)
  for(let j=0;j<options.length;j++){
   const line=options[(n+j)%options.length]
   if(!recent.includes(line))return line
  }
  return options[n%options.length]
 }
 // Short exchanges about things that aren't quests. Keep the same point of view on follow-ups.
 function categoryLines(key){
  if(/^(?:a |an )?(?:sushi|salmon|tacos?|burgers?|fries|pasta|noodles|ramen|dumplings|chicken|eggs|steak|rice|hot dogs?|sandwiches|seaweed|soup|broccoli|carrots|cheese|bacon|spaghetti|poutine)$/.test(key))
   return ['Yeah, I’d happily have '+key+' for lunch.','It’s comfort food for me. Reminds me of the kitchen after school.','I like the homemade kind best.','Now you’ve got me thinking about lunch.']
  if(/^(?:chocolate|cookies?|cake|ice cream|donuts?|doughnuts?|candy|pancakes|brownies|waffles|pastries|beavertails|strawberries|fruit|mangoes|apples|bananas|pineapple|grapes|watermelon|peaches|oranges)$/.test(key))
   return ['Oh, I love '+key+'. I’d save some for you, too.','My favourite part of a long walk is stopping for something sweet.','I’d pick '+key+' with a little dark chocolate on the side.','I’d bring some down to the lake and sit by the boats.']
  if(/^(?:birds?|turtles?|rabbits?|bunnies|frogs?|snakes?|sharks?|whales?|dinosaurs?|penguins?|pandas?|horses?|dolphins?|ducks?|monkeys?|wolves|foxes|bears?|otters?|raccoons?|dragons?|butterflies|lizards?|hamsters?|spiders?|capybaras?)$/.test(key))
   return ['Yeah, I could watch '+key+' for hours.','I like figuring out how animals move. It’s harder to draw than it looks.','I like the little ones best.','I’d love a good picture of one for my wall.']
  if(/^(?:soccer|football|baseball|basketball|tennis|badminton|golf|volleyball|skating|swimming|running|skiing|sports|cycling|skateboarding)$/.test(key))
   return ['Yeah, I’m into '+key+'. Better at watching than playing, though.','It’s more fun with friends. Somebody always gets way too competitive.','I’d pick a casual game over a tournament.','I once spent longer picking a team name than practising.']
  if(/^(?:minecraft|roblox|fortnite|valorant|chess|mario kart|gaming|pixeltoronto|video games?|board games?)$/.test(key))
   return ['Yeah, I’m into '+key+'. I’d play a round with you if I could.','It’s fun seeing how two people can play the same game completely differently.','I like playing with friends best.','I’d rather lose a close game than win an easy one.']
  if(/^(?:red|orange|yellow|green|blue|purple|pink|black|white|grey|gray|teal|turquoise|brown|navy|gold)$/.test(key))
   return ['Yeah, I like '+key+'. I’d wear it.','It goes well with '+(key==='blue'?'gold':'navy')+'.','I prefer a slightly softer shade.','I’d use it for the lettering on a boat.']
  if(/^(?:summer|autumn|spring|winter|fall|rain|snow|sunshine|sunsets?|sunrises?|thunderstorms?|the rain)$/.test(key))
   return ['I like '+key+', especially by the lake.','The water looks different every few minutes. I always end up taking too many pictures.','Early morning, before the crowds arrive.','I’d watch from the end of the pier with a warm drink.']
  if(/^(?:drawing|reading|dancing|painting|singing|cooking|writing|photography|art|anime|movies|films|books|jazz|rap|pop|rock|kpop|k-pop)$/.test(key))
   return ['I love '+key+'. That’s my idea of a good evening.','I can lose track of time completely. It’s a nice break from the noise here.','I like anything that surprises me.','I’d love to know what got you into it.']
  return null
 }
 function favouriteReply(m,key,kind){
  const detail=kind.split(/[.?!]/)[0]
  return nextReply(m,'kind:'+key,[kind,'Still '+detail.charAt(0).toLowerCase()+detail.slice(1)+' for me.',detail+', hands down.'])
 }
 function opinion(text,m){
  const q=normalQuestion(text)
  const old=m.topic
  if(/^(?:what do you (?:like|love|enjoy)|what are you into|what do you do for fun|what are your hobbies)$/.test(q)){
   const hobbies=['Exploring the waterfront. I know a good spot to watch the ferries.','Sketching! Mostly boats and fish. I’m still working on drawing people.','Live music. My sister plays at the café.','Taking photos of planes as they come in over the lake.']
   return hobbies[m.voice%hobbies.length]
  }
  if(old){
   const [first,reason,kind,story]=old.lines
   if(/^(?:why(?: not| is that| do you (?:like|love) (?:it|them|that))?|how come|what makes you say that|why tho)$/.test(q))
    return nextReply(m,'why:'+old.key,[reason,story,kind])
   if(/^(?:what|which)(?:'s| is)? (?:kind|type|one|your favou?rite|flavou?r|breed|toppings?|kind of (?:fish|music|pizza|dog|cat|games?))(?: of (?:it|them)| do you (?:like|prefer))?$/.test(q))
    return favouriteReply(m,old.key,kind)
   if(/^(?:really|fr|for real|tell me more|what else|go on|and then)$/.test(q))
    return nextReply(m,'more:'+old.key,[story,reason,kind])
   if(/^(?:same|same here|me too|i do too|i like (?:them|it) too|yeah|yes|yep)$/.test(q)){
    if(/^same|^me too|^i /.test(q))m.liked=old.key
    return nextReply(m,'agree:'+old.key,[kind,story,reason])
   }
   if(/^(?:nah|no|nope|i don'?t|i hate (?:it|them)|not me)$/.test(q))return 'Fair enough. What would you pick instead?'
  }
  const swap=q.match(/^(?:what|how) about (.+)$/)
  const fav=q.match(/^(?:what|which)(?:'s| is| are)? your favou?rite (.+)$/)
  const ask=q.match(/^(?:why )?(?:(?:do |would )?you (?:actually |really )?(?:like|love|enjoy|prefer|care for)|are you (?:into|a fan of)|what do you think (?:of|about)|how do you feel about|thoughts on|do you eat) (.+)$/)
  const back=/^(?:what about you|how about you|and you|wbu|hbu)$/.test(q)
  let subject=back?m.liked:(ask||fav||swap)?.[1]
  if(!subject&&old&&/^[a-z]+$/.test(q)&&Object.hasOwn(tastes,aliases.get(q)||q))subject=q
  if(!subject||back&&!m.liked)return ''
  subject=subject.toLowerCase().replace(/^(?:the |some )/,'').replace(/^(?:it|them|that)$/,old?.key||'')
  if(!subject)return ''
  if(q.startsWith('do you eat ')&&subject==='fish')subject='eating fish'
  if(subject.includes(' or ')&&!fav){
   const options=subject.split(' or ')
   const pick=options[m.voice%options.length]
   return nextReply(m,'either:'+subject,['I’d go with '+pick+'.','Still '+pick+' for me. What’s your pick?'])
  }
  const key=aliases.get(subject)||subject
  const rows=Object.hasOwn(tastes,key)?tastes[key]:null
  const lines=rows?rows[m.voice%rows.length]:categoryLines(key)
  if(!lines){
   if(!fav)m.unfamiliar=subject
   return ''
  }
  m.topic={key,lines}
  const [first,reason,kind,story]=lines
  const why=q.startsWith('why ')
  if(fav)return favouriteReply(m,key,kind)
  if(why)return nextReply(m,'why:'+key,[reason,story])
  return nextReply(m,'opinion:'+key,[first,story,kind,reason])
 }
 // Use the current shop inventory and seasonal stalls, including their actual prices.
 function nearbyGoods(){
  const x=s.room<0?s.x:xs[s.room],z=s.room<0?s.z:-3
  const entries=[]
  function add(shop,place,item,price,dist,food=true){
   const label=item==='Classic cinnamon sugar pastry'?'cinnamon pastry':item.toLowerCase()
   const drink=/latte|lemonade|cider|tea$|mocha|flat white|cocoa/.test(label)
   entries.push({shop,place,label,price,dist,type:!food?'gift':drink?'drink':'food'})
  }
  STOCK.forEach((list,i)=>{
   const dist=s.room===i?-1:Math.hypot(xs[i]-x,z+3)
   for(const [item,price,category] of list)add(i,shops[i],item,price,dist,category==='Food')
  })
  for(const item of stallMenus[s.season])add('market',s.season===3?'the winter market':'the east market',item,0,Math.hypot(x-marketX[0],z-1))
  for(const item of skyMenu)add('tower','Sky Café',item,0,onDeck()?-1:Math.hypot(x+46,z+58)+25)
  return entries.sort((a,b)=>a.dist-b.dist)
 }
 function directions(g){
  if(g.shop==='tower')return onDeck()?'Sky Café is right here on the observation deck. Look for the counter.':'Pick CN Tower on the map and take the elevator up. Sky Café is on the observation deck.'
  if(g.shop==='market')return 'Head east past the park or pick '+g.place+' on the map. Walk up to the stalls.'
  if(g.shop===s.room)return 'We’re already inside '+g.place+'! Tap Shop to see what’s on the counter.'
  return [ 'BeaverTails is the red building at Pier 6. Look for the big white sign over the door.',
   'North Pier Coffee is just west of BeaverTails. Look for the blue storefront.',
   'Lakeside Studio is just east of the bakery. You can pick it on the map.',
   'Quay Flowers is west of the coffee shop. Look for the pink storefront.',
   'West Dock Marine is the last shop on the west end. You can go straight there from the map.'][g.shop]
 }
 function priceOf(g){
  if(!g.price)return 'It’s free! '+(g.shop==='tower'?'Just ask at the Sky Café counter.':'Walk up to the stand and pick what you want.')
  return 'The '+g.label+' costs '+money(g.price)+' CAD.'+(s.balanceCents<g.price?' You’re '+money(g.price-s.balanceCents)+' short. Want a free option?':' You’ve got enough.')
 }
 function errands(text,name,m){
  const q=normalQuestion(text).replace(/\b(?:hungr+y+|hungy|hungery|hunrgy|hungr)\b/g,'hungry')
   .replace(/\b(?:fihs|fsih|fsh)\b/g,'fish').replace(/\b(?:pls|plz|please)\b/g,'').replace(/[,!?.]+$/,'').trim()
  const old=m.offer
  const askFor=/\b(?:i(?:'d| would) like|i(?:'m| am|m)? (?:want|need|crave|craving|looking for|in the mood for)|can i (?:have|get|buy|order)|(?:can|could|will|would) you (?:get|grab|give|bring|buy|make|find|sell|hand|fetch)|get me|give me|gimme|bring me|do (?:you|they) (?:have|sell|serve)|where (?:can i|do i|to) (?:get|buy|find|order))\b/.test(q)
  if(/^(?:i(?:'m| am|m)? )?(?:not hungry|full|no longer hungry|just ate)\b/.test(q)){
   m.offer=null
   return old?'No worries. We can skip the food and just walk along the lake.':'Nice. I usually take a walk along the water after I eat.'
  }
  if(old){
   const g=old.item
   if(/^(?:where|where at|where exactly|whereabouts|where (?:is|are|can i find|do i find)|where's|wheres|how (?:do i|can i|to) get (?:there|to it)|how far|directions|show me)(?: (?:that|it|this|there|they|the place|the shop|the store|again|from here|can i get (?:it|one)|is that exactly))?$/.test(q))return directions(g)
   if(/^(?:how much|what does it cost|what's the price|is it free|can i afford|how many dollars|price)\b/.test(q)){
    old.free=g.price>s.balanceCents
    return priceOf(g)
   }
   if(/^(?:what (?:do they|do you|else do they) (?:have|sell|serve)|what's on (?:the|their) menu|what can i get there|menu)$/.test(q)){
    const items=nearbyGoods().filter(a=>a.shop===g.shop&&a.type!=='gift').map(a=>a.label)
    if(!items.length)return 'They’ve got roses, bouquets and postcards.'
    const last=items.pop()
    return 'They’ve got '+(items.length?items.join(', ')+' and ':'')+last+'.'
   }
   if(/^(?:why|why not|how come|why can'?t you)$/.test(q))return old.missing?'I checked the menus around here. Nobody sells '+old.missing+'.':'That’s where I’d go for '+g.label+'. '+directions(g)
   if(/^(?:(?:can|could|would|will) you )?(?:buy|bring|give|get|grab|order|make|deliver|hand|fetch)(?: me)? (?:one|some|that|it|one of those)(?: for me)?$/.test(q))
    return 'I can’t pick it up for you, but '+(g.price?'you can order it at '+g.place+' with the Shop button.':'it’s free at '+g.place+'.')
   if(/^(?:thank you|thanks|ty|thx|tysm)\b/.test(q))return 'Anytime! Hope you find something good.'
   if(/^(?:yes|yeah|sure|ok|okay|yep|sounds good|lets go|let\x27s go|i\x27ll take it)$/.test(q)&&!old.free&&!old.suggestOther)return directions(g)
  }
  const cheaper=/\b(?:something free|anything free|free food|cheaper|too expensive|no money|i(?:'m| am|m) broke|can'?t afford)\b/.test(q)||old?.free&&/^(?:yes|yeah|sure|ok|okay|yep)$/.test(q)
  const other=old&&((old.suggestOther&&/^(yes|yeah|sure|ok|okay|yep)$/.test(q))||/^(?:nah|nope|no|what else|anything else|somewhere else|something else|any other options|i don'?t (?:like|want) (?:it|that|those)|not that)$/.test(q))
  const hungry=/\b(?:hungry|starving|peckish|starvin|hangry|hunger|need food|grab a bite|something to eat|place to eat|where (?:can i|should i|to) eat|haven'?t eaten|want food|wanna eat|snack|breakfast|lunch|dinner)\b/.test(q)
  const thirsty=/\b(?:thirsty|something to drink|want a drink|need a drink|need caffeine)\b/.test(q)
  const change=old&&/^(?:what about|how about|actually|instead|maybe|no |nah |and )/.test(q)
  const request=askFor||change||hungry||thirsty||cheaper||other
  if(!request&&!old)return ''
  if(/^(?:do you (?:like|love|enjoy|eat)|i (?:like|love|hate)|what if|imagine|my fav|are you|would you rather|why do you)\b/.test(q))return ''
  const goods=nearbyGoods()
  const missing=q.match(/\b(raw fish|fish and chips|fish|salmon|sashimi|sushi|pizza|tacos?|fries|burgers?|sandwich(?:es)?|ramen|steak|noodles|dumplings|pasta|chicken|water|soda|bubble tea|boba|juice|hot dogs?|milk|eggs|bread|apples?|bananas?|chocolate|cheese|candy|donuts?|doughnuts?)\b/)
  const lookup=q.replace(/\bhot chocolate\b/g,'hot cocoa').replace(/\bicecream\b/g,'ice cream').replace(/\bcookies\b/g,'cookie').replace(/\bcroissants\b/g,'croissant')
  const words=' '+lookup+' '
  let item=goods.find(g=>words.includes(' '+g.label+' ')||words.includes(' '+g.label+'s '))
  const types=[[/\b(?:coffee|caffeine)\b/,'flat white'],[/\b(?:cocoa|hot chocolate)\b/,'hot cocoa'],[/\b(?:pastry|pastries|cinnamon|something sweet|dessert)\b/,'cinnamon pastry'],[/\b(?:maple|maple pastry)\b/,'maple pastry'],[/\bcookie\b/,'maple cookie'],[/\btea\b/,'studio tea'],[/\brose\b/,'single rose'],[/\b(?:flowers|bouquet)\b/,'meadow bouquet'],[/\b(?:ice cream|soup|pie|corn|cider|lemonade|gingerbread|strawberries|latte|croissant|mocha|tart)\b/,null]]
  let unavailable=''
  for(const [pattern,label] of types){
   if(item)break
   const match=lookup.match(pattern)
   if(!match)continue
   item=goods.find(g=>label?g.label===label:g.label.split(' ').includes(match[0]))
   if(!item)unavailable=match[0]
  }
  if(!request&&!(old&&(item||missing||unavailable)&&q.split(' ').length<=3))return ''
  if(!item&&missing)unavailable=missing[0]
  if(!item&&!unavailable&&askFor){
   const specific=q.match(/(?:get me|bring me|give me|grab me|buy me|i want|i need|i'd like|can i have|can i get) (?:a |an |some )?(.{1,42})$/)
   if(specific&&!hungry&&!thirsty&&!/^(?:to |you |help|a ride|directions|money|friends?|advice|something|one|it|that|a clue|a hint|clue|hint|quest|reward|boat|taxi|yacht|photo|camera|map|a break|break|rest|sleep)\b/.test(specific[1])){
    if(old||/\b(?:taste|flavou?r|cake|chips|sandwich|rolls?|salad|curry|pancakes|smoothie|burrito|snacks?|fruit|pear|avocado|meat|rice|cake|sauce|tofu)\b/.test(specific[1]))unavailable=specific[1]
   }
  }
  const type=thirsty||/\b(?:water|juice|soda|milk|boba|bubble tea)\b/.test(q)?'drink':(other||cheaper)&&old?old.item.type:'food'
  if(!item&&!unavailable&&!other&&!cheaper&&!hungry&&!thirsty)return ''
  if(!item||cheaper||other){
   item=goods.find(g=>g.type===type&&(!cheaper||!g.price)&&(!other||g.shop!==old.item.shop))
   if(!item)return 'I don’t know anywhere else that has that right now.'
  }
  if(/^(burger|sandwich|taco|hot dog|donut|doughnut|soda|banana|burrito)$/.test(unavailable))unavailable='a '+unavailable
  m.offer={item,missing:unavailable}
  const {label,place,shop}=item
  const here=shop===s.room||shop==='tower'&&onDeck()
  const article=/^[aeiou]/.test(label)?'an ':'a '
  const order=/^(ice cream|roasted corn|strawberries|lemonade|hot cider|gingerbread|pumpkin soup|apple pie|hot cocoa)$/.test(label)?'some '+label:article+label
  if(unavailable){
   m.offer.suggestOther=old?.item.label===label
   if(m.offer.suggestOther)return nextReply(m,'samePlace',[
    'Hmm, I can’t get you '+unavailable+'. '+place+' doesn’t sell it either. Want to try somewhere else?',
    'Sorry, I haven’t seen '+unavailable+' on any of the menus here. Would you be up for something else?'])
   const alt='How about '+order+' from '+place+'?'
   return nextReply(m,'unavailable',['Hmm, I can’t get you '+unavailable+'. '+alt,'I haven’t seen '+unavailable+' on any menu here. '+alt,'No luck with '+unavailable+', sorry. '+alt])
  }
  if(cheaper)return 'Try '+place+'! You can get '+order+' there for free.'
  if(other)return 'How about '+place+' instead? They’ve got '+order+'.'
  if(here)return 'Oh, you’re in the right place! '+(name===owners[shop]?'I’ve':'They’ve')+' got '+order+' right here.'+(item.price?' Tap Shop to order.':'')
  if(/\b(?:you (?:get|grab|give|bring|buy|make|find|hand|fetch)|get me|give me|gimme|bring me)\b/.test(q))
   return 'I can’t grab it for you, but you can get '+order+' at '+place+'.'
  const close=item.dist<20
  return nextReply(m,'recommend:'+shop,[
   'Oh, '+place+' is '+(close?'right nearby':'worth a visit')+'! I’d go for '+order+'.',
   'I’d try '+place+'. You can get '+order+' there.',
   'How does '+order+' sound? '+(shop==='market'?'Try '+place+'.':place+' has it.')])
 }
 function local(text,name,m){
  m.unfamiliar=''
  const need=normalQuestion(text).replace(/^(?:hey |yo |bro )/,'')
  if(/^(?:i'm|im|i am|i feel|i'm feeling) (?:so |really |kinda |super )?(?:tired|sleepy|exhausted|worn out|beat)\b|^i need (?:a break|to sit|some rest)/.test(need)){
   m.topic=m.offer=null
   return nextReply(m,'rest',['Long day? There are benches by the water. Let’s sit for a bit.','Take a breather on the boardwalk. You can sit on a bench and watch the boats.'])
  }
  if(/^(?:i'm|im|i am|i feel) (?:so |really |kinda )?(?:cold|freezing|chilly)\b/.test(need)){
   m.topic=null
   const item=nearbyGoods().find(g=>g.label==='hot cocoa')
   m.offer={item}
   return s.room===0?'You’re in luck. They’ve got hot cocoa right here.':'Oof, that wind off the lake! I’d duck into BeaverTails for a hot cocoa.'
  }
  if(/^(?:i'm|im|i am) (?:so |really )?(?:lost|confused about where to go)$/.test(need)){
   m.topic=m.offer=null
   return 'Let’s get you oriented. You’re the white dot on the map. '+clue()
  }
  if(/\b(?:uber eats|doordash|real delivery|real pickup)\b/.test(need))return 'Open Food & drinks and pick Real pickup & delivery. Check the restaurant and address before ordering.'
  if(/\b(?:uber|bus|transit|directions to pier 6)\b/.test(need))return 'Try Menu → Transport. You can copy the Pier 6 address for Uber or open transit directions.'
  if(/\bhow (?:do|can) i (?:order|buy) (?:food|drinks?|something to eat)\b/.test(need))return 'Open Food & drinks and tap a price. You can use your wallet or try a simulated card or mobile payment.'
  const suggestion=errands(text,name,m)
  if(suggestion){m.topic=null;return suggestion}
  m.offer=null
  const reply=opinion(text,m)
  if(reply)return reply
  m.topic=null
  const q=compact(text).replace(/[.!?]+$/,'').replace(/^whats ur /i,"what's your ").replace(/^what is ur /i,'what is your ').replace(/\bfav\b/i,'favourite')
  const low=q.toLowerCase()
  const who=m.nickname||s.name
  let match
  if(/\b(what('s| is) my name|remember my name|who am i|what did i (say|tell you) my name)/i.test(q))return 'You’re '+who+'!'+(m.pet?' And how’s '+m.pet+'?':'')
  if((match=q.match(/\b(?:my name(?:'s| is)|call me) ([\p{L}'-]{1,20})/iu))){
   m.nickname=match[1];return 'Nice to meet you, '+m.nickname+'! I’m '+name+'.'
  }
  if((match=q.match(/\bmy (cat|dog|puppy|kitten|pet|rabbit|bird|hamster)(?:'s name is| is (?:called|named)|'s called) ([\p{L}'-]{1,22})/iu))){
   m.pet=match[2];m.animal=match[1];return m.pet+' is a great name for a '+m.animal+'. What’s '+m.pet+' like?'
  }
  if(/\b(my (?:pet|cat|dog|puppy|kitten|rabbit|bird|hamster)|their name)\b/i.test(q)&&/name|called|remember/i.test(q)&&m.pet)return 'Your '+m.animal+' is called '+m.pet+'.'
  if((match=q.match(/\bmy favou?rite ([a-z ]{1,24}?) is (.{1,60})/i))){
   m.favs.set(match[1].toLowerCase(),match[2]);m.liked=match[2]
   return 'What makes '+match[2]+' your favourite '+match[1]+'?'
  }
  if((match=q.match(/\bmy favou?rite (.+?)(?: is)?$/i))&&m.favs.has(match[1].toLowerCase()))return 'You said '+m.favs.get(match[1].toLowerCase())+' was your favourite '+match[1]+'.'
  if(m.liked&&/what (?:did i say i|do i) (?:like|love)|remember what i like/i.test(q))return 'You told me you like '+m.liked+'.'
  if(m.unfamiliar)return ''
  const casual=normalQuestion(text)
  if(/^(?:have you ever|have you) (?:eaten|tried) (?:a )?fish$/.test(casual))return 'I’ve had fish and chips. I always get extra lemon.'
  if(/^(?:are you (?:real|a bot|an npc|human)|is this ai)$/.test(casual))return 'I’m a character in PixelToronto. The person in your Friend tab is the real player.'
  if(/^(?:what are you doing|what do you do|wyd|what are you up to)$/.test(casual))return trait(name)
  if(/^(?:do you have (?:a |any )?pets?|do you have a (?:cat|dog))$/.test(casual))return 'No pets at home. There is a gull who thinks I’m responsible for lunch.'
  if(/^(?:can you swim|do you swim)$/.test(casual))return 'I can swim, but I stick to the beach. Way too many boats around these docks.'
  if(/^(?:do you know me|do you remember me)$/.test(casual))return m.liked?'Yeah, '+who+'! You told me you like '+m.liked+'.':'You’re '+who+'. We’re getting to know each other.'
  if(/^(?:where are you from|where do you live)$/.test(casual))return 'Toronto! I spend most of my time down by the water.'
  if(/^(?:can you|do you|would you) (?:be my friend|want to be friends|wanna be friends)$/.test(casual))return 'Of course, '+who+'! Come say hi whenever you’re on the pier.'
  if(/^(?:what if|imagine|would you rather) /.test(casual)&&!/goose|geese|gull/.test(casual)&&!casual.includes(' or '))return ''
  if(/\b(?:where|how|which|take|find|visit|ride|buy|get|want|need|go|show|see|use|earn|help|can i|how much)\b/i.test(q)||q.split(' ').length<4&&!/^(?:i |my |do |you |are |is |why )/.test(low)){
   if(/\b(quest|mission|objective|clue|next stop|what now|help|lost)\b/i.test(q))return clue()
   if(/\b(tower|elevator|sky deck)\b/i.test(q))return 'Open the map with M and pick CN Tower. Take the glass elevator up. I’d grab a window seat at Sky Café.'
   if(/\b(coffee|latte|espresso|cappuccino|cafe|café)\b/i.test(q))return 'Theo’s at North Pier Coffee, west of the bakery. Pick it on the map to go straight in.'
   if(/\b(hungry|eat|pastry|pastries|food|bakery|beavertails|june)\b/i.test(q))return 'Look for the red roof at Pier 6. June’s inside the bakery. The east market has snacks too.'
   if(/\b(flowers?|bouquets?|asha)\b/i.test(q))return 'Asha’s at Quay Flowers. Pick the shop on your map. Her ferry orders go to the west pier.'
   if(/\b(mira|art studio|postcard|print)\b/i.test(q))return 'Try Lakeside Studio on the map. Mira’s working on a sunset print there.'
   if(/\b(streetcar|tram|509)\b/i.test(q))return 'Choose Ride 509 on your map. Press E on board to request a stop.'
   if(/\b(yacht|boat|sail|taxi|finn)\b/i.test(q))return 'Pick Yacht on the map to steer yourself, or Water taxi if you’d rather enjoy the view. Finn’s at West Dock Marine.'
   if(/\b(rewards?|coupons?|redeem)\b/i.test(q))return 'Press R to check your rewards. You can redeem them at the shop counter.'
   if(/\b(wallet|money|balance|deposit|apple pay|google pay)\b/i.test(q))return 'Your demo wallet has '+money(s.balanceCents)+' CAD. Tap Deposit to try a card, Apple Pay or Google Pay. No real charges.'
   if(/\b(photo|picture|camera|selfie)\b/i.test(q))return 'Press C for a photo and J to see it later. I’d frame the tower between the streetlights.'
   if(/\b(multiplayer|join my friend|play together)\b/i.test(q))return 'Open Menu → Play together. One of you hosts, and the other enters the code.'
   if(/\b(where am i|where are we)\b/i.test(q))return 'We’re at '+placeName()+' in Toronto. The white dot on your map is you.'
  }
  if((match=q.match(/^(?:what(?:'s| is) |calculate )?(-?\d{1,6})\s*([+*/×-])\s*(-?\d{1,6})$/i))){
   const a=Number(match[1]),b=Number(match[3]),op=match[2]
   if(op==='/'&&!b)return 'You can’t divide by zero. Try another one!'
   return 'I get '+(op==='+'?a+b:op==='-'?a-b:op==='/'?a/b:a*b)+'.'
  }
  if((match=q.match(/^i (?:just )?(built|made|invented|designed|drew|painted|wrote) (.+)/i))){
   m.creation=match[2]
   if(/boat|submarine|ship|raft|yacht/i.test(m.creation))return 'You '+match[1]+' '+m.creation+'? Could it make the trip to the islands?'
   if(/game|app|website/i.test(m.creation))return 'You '+match[1]+' '+m.creation+'? What’s the first thing I should try in it?'
   return 'You '+match[1]+' '+m.creation+'! What was the trickiest part to get right?'
  }
  if(m.creation&&/what did i (?:build|make|invent|design|draw|paint|write)/i.test(q))return 'You told me about '+m.creation+'.'
  if((match=q.match(/^my (dog|cat|bird|hamster|pet|rabbit) (.+)/i))){
   const pet=m.pet||'your '+match[1]
   return 'Wait, '+pet+' '+match[2]+'? What did you do next?'
  }
  if((match=q.match(/^i (?:really )?(?:want to|wanna|wish i could) (.+)/i)))return 'If you could '+match[1]+' tomorrow, what would you do first?'
  if(/^(hi|hey|hiya|yo|hello|sup|heyy+|good (morning|evening))( there| [a-z]+)?$/i.test(q))return nextReply(m,'hello',['Hey '+who+'! What are you up to?','Hi '+who+'! '+trait(name),'Hey again! How’s your day going?'])
  if(/what('s| is) your name|who are (you|u)|tell me about yourself/i.test(q))return 'I’m '+name+'. '+trait(name)
  if(/how (are|r) (you|u)|how('s| is) (it going|your day)|what('s| is) up|wyd/i.test(q))return 'Pretty good! '+trait(name)+' How about you?'
  if(/^(thanks|thank you|ty|tysm)\b/i.test(q))return 'Anytime, '+who+'!'
  if(/^(bye|goodbye|see ya|gtg)\b/i.test(q))return 'See you around, '+who+'!'
  if(/\b(sad|lonely|upset|terrible day|bad day|stressed|anxious|nervous|scared|depressed|awful)\b/i.test(q))return 'I’m sorry, '+who+'. Want to tell me what happened, or should we talk about something else?'
  if(/\b(bored|boring)\b/i.test(q))return 'How about a photo hunt? Try to catch the 509 and the CN Tower in the same shot.'
  if(/\b(joke|make me laugh)\b/i.test(q))return nextReply(m,'joke',['Why did the streetcar get an A? It stayed on track.','What do you call a seagull over the bay? A bagel.','Why did the ferry blush? It saw the lake’s bottom.'])
  if(/\b(i won|i passed|i scored|i got an? (?:a|100)|i just finished)\b/i.test(q))return 'Nice work, '+who+'! What was the hardest part?'
  if((match=q.match(/^i (?:really )?(?:love|like|enjoy|am into|can't stop thinking about) (.+)/i))){
   m.liked=match[1]
   if(/pizza/i.test(m.liked))return 'I’d eat '+m.liked+' on the pier. What toppings are we getting?'
   if(/cats?|dogs?/i.test(m.liked))return 'Do you have any '+m.liked+' at home?'
   return pickLine(['What got you into '+m.liked+'?','What’s your favourite thing about '+m.liked+'?'])
  }
  if((match=q.match(/^i (?:hate|dislike|don't like|can't stand) (.+)/i)))return 'What puts you off '+match[1]+'?'
  if(/^(what about you|how about you|and you|wbu|hbu)$/i.test(q))return trait(name)
  if((match=q.match(/^(?:would you rather|pick|choose|which is better) (.+?) or (.+)/i)))return 'I’d pick '+pickLine([match[1],match[2]])+'. Which one would you go for?'
  if((match=q.match(/^(?:what if|imagine(?: if)?) (.+)/i))){
   if(/goose|geese|gull/i.test(q))return 'If '+match[1]+', I’d hide the pastries first. The ferry crew can fend for themselves.'
   return 'If '+match[1]+', I’d want a front-row seat. What do you think would happen next?'
  }
  if((match=q.match(/^what(?:'s| is) your favou?rite (.+)/i))){
   const fav={food:'a hot cinnamon pastry',color:'lake blue',colour:'lake blue',animal:'the raccoon',place:'the west pier at sunset',drink:'a honey latte',sport:'hockey',game:'the ferry box puzzle',season:'autumn',movie:'a good mystery',music:'live jazz'}
   return Object.hasOwn(fav,match[1].toLowerCase())?'I’d pick '+fav[match[1].toLowerCase()]+'. What’s yours?':'I haven’t picked a favourite '+match[1]+' yet. What would you recommend?'
  }
  if(m.last&&/^(yes|yep|yeah|no|nah|nope|why|really|maybe|sure|ok|okay)$/i.test(q)){
   if(/^(no|nah|nope)$/i.test(low))return 'Fair enough. Want to change the subject?'
   if(/^(why|really)$/i.test(low))return 'You said “'+m.last+'”. I was wondering how that came up.'
   return 'You mentioned “'+m.last+'”. What happened after that?'
  }
  if(/^because /i.test(q)&&m.liked)return 'That explains why you like '+m.liked+'. How long have you been into it?'
  return ''
 }
 async function generate(name,history){
  if(!window.LanguageModel)return ''
  let model
  try{
   if(await LanguageModel.availability()!=='available')return ''
   const abort=AbortSignal.timeout(7000)
   model=await LanguageModel.create({signal:abort,initialPrompts:[{role:'system',content:
    'You are '+name+', a neighbour in the PixelToronto waterfront game. '+trait(name)+' Talk casually to a player standing beside you. Answer what they mean in one or two short sentences. Use the previous turn to understand follow-ups. Do not repeat their words back or turn every reply into a question. You cannot fetch, sell or give them things. Never invent places, prices or actions. Keep it suitable for kids. No personal questions or speaker labels. Nearby menus: '+nearbyGoods().map(g=>g.place+' sells '+g.label).join('; ')+'.'}]})
   const answer=await model.prompt(history.map(([role,line])=>role+': '+line).join('\n')+'\n'+name+':',{signal:abort})
   return compact(answer).slice(0,160)
  }catch{return ''}finally{model?.destroy()}
 }
 function respond(name,text,deliver,world=false){
  const key=(world?'world:':'local:')+name
  if(!sessions.has(key))sessions.set(key,{history:[],favs:new Map(),turns:new Map(),voice:localNames.includes(name)?localNames.indexOf(name):name.charCodeAt(0)})
  const m=sessions.get(key)
  m.history.push(['Player',text]);m.history=m.history.slice(-8)
  const answer=local(text,name,m)
  const phrase=compact(text).replace(/[?!.]+$/,'').slice(0,65)
  const subject=m.unfamiliar
  const history=m.history.slice()
  // Preserve the order of quick follow-ups instead of cancelling a pending reply.
  const pending=answer||generate(name,history)
  const delay=new Promise(resolve=>setTimeout(resolve,430))
  m.queue=(m.queue||Promise.resolve()).then(async()=>{
   await delay
   let line=await pending
   if(!line){
    if(subject){
     const options=['I haven’t made up my mind about '+subject+' yet.','I don’t know much about '+subject+'. What’s your take?','I’m on the fence about '+subject+'.']
     line=nextReply(m,'unknown',options)
    }
    else if(/^(?:i (?:want|need|would like)|i'd like|gimme|(?:could|can|would) (?:u|you) (?:get|bring|give|buy|make|find|grab)|can i (?:get|have))\b/i.test(phrase))
     line=nextReply(m,'request',['Sorry, I can’t get that for you. I can help you find a shop, though.','I don’t have that on me. Were you hoping to buy it around here?'])
    else if(/^i (?:am |was |have |got |went |saw |made |found |just )/i.test(phrase))line='You '+phrase.slice(2).replace(/^am /i,'are ').replace(/^was /i,'were ')+'? What happened next?'
    else if(text.includes('?')||/^(who|what|why|where|when|can|how|is|are|do|did|would|could) /i.test(phrase))
     line=nextReply(m,'unsure',['I’m not sure. I’d be guessing.','That’s a good question. I don’t know the answer to that one.','You’ve got me there. What do you think?'])
    else line=nextReply(m,'listen',['Wait, how did that happen?','Go on, I’m listening.','I’m not sure I follow. What do you mean?'])
   }
   if(phrase&&!/^(yes|no|why|maybe|sure|ok)$/i.test(phrase))m.last=phrase
   m.history.push([name,line]);m.history=m.history.slice(-10);deliver(line.slice(0,160))
  })
 }
 return {respond}
})()

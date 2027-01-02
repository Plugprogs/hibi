window.Reader=(()=>{
 const texts=`Café menu|昼ご飯|ランチは[十一時/じゅういちじ]から[二時/にじ]までです。カレーは[八百円/はっぴゃくえん]です。[水/みず]は[無料/むりょう]です。|Lunch runs from eleven to two. Curry is 800 yen. Water is free.|What costs nothing?|Water|Curry|Lunch
Text message|駅で|[今/いま]、[駅/えき]にいます。[東口/ひがしぐち]の[前/まえ]で[待/ま]っています。[赤/あか]いかばんが[目印/めじるし]です。|I’m at the station, waiting outside the east exit. Look for the red bag.|Where should you meet?|East exit|West exit|On the train
Diary|日曜日|[朝/あさ]は[雨/あめ]でした。[昼/ひる]から[晴/は]れたので、[川/かわ]まで[歩/ある]きました。|It was rainy in the morning. It cleared up at noon, so I walked to the river.|When did the weather improve?|At noon|At dawn|At night
Train announcement|電車|この[電車/でんしゃ]は[京都/きょうと]まで[行/い]きます。[次/つぎ]は[大阪/おおさか]です。[出口/でぐち]は[右側/みぎがわ]です。|This train goes to Kyoto. The next stop is Osaka. The doors open on the right.|Which station is next?|Osaka|Kyoto|Tokyo
Shop sign|お店|[本日/ほんじつ]は[午後/ごご][五時/ごじ]までです。[明日/あした]はお[休/やす]みです。|We close at five this afternoon. We’re closed tomorrow.|Can you shop tomorrow?|No|Until 5 pm|Only in the morning
Receipt|買い物|パン　[二百円/にひゃくえん]。[牛乳/ぎゅうにゅう]　[百円/ひゃくえん]。[合計/ごうけい]　[三百円/さんびゃくえん]。|Bread 200 yen. Milk 100 yen. Total 300 yen.|How much was the milk?|100 yen|200 yen|300 yen
Conversation|昼休み|「[何/なに]を[食/た]べる？」「[魚/さかな]がいいな。」「じゃあ、[駅/えき]の[近/ちか]くの[店/みせ]にしよう。」|“What shall we eat?” “I’d like fish.” “Let’s go to the place near the station.”|What does the second speaker want?|Fish|Meat|Bread
Family note|夕飯|[今日/きょう]は[帰/かえ]りが[遅/おそ]くなります。[先/さき]に[夕飯/ゆうはん]を[食/た]べてください。|I’ll be home late today. Please go ahead and eat dinner.|What should you do?|Eat first|Wait for dinner|Buy food
Directions|道案内|[信号/しんごう]を[左/ひだり]に[曲/ま]がってください。[橋/はし]を[渡/わた]ると、[右/みぎ]に[銀行/ぎんこう]があります。|Turn left at the light. After you cross the bridge the bank is on your right.|What comes before the bank?|A bridge|A park|A school
Diary|新しい家|[新/あたら]しい[家/いえ]は[小/ちい]さいですが、[庭/にわ]があります。[春/はる]に[花/はな]を[植/う]えたいです。|The new house is small but has a garden. I want to plant flowers in spring.|What is planned for spring?|Planting flowers|Moving house|Buying a car
Appointment|病院|[予約/よやく]は[木曜日/もくようび]の[午前/ごぜん][九時/くじ]です。[十分前/じゅっぷんまえ]に[来/き]てください。|Your appointment is Thursday at nine in the morning. Come ten minutes early.|When should you arrive?|8:50 am|9:10 am|8:30 am
Library notice|図書館|[本/ほん]は[一人/ひとり][五冊/ごさつ]まで[借/か]りられます。[二週間/にしゅうかん]で[返/かえ]してください。|Each person can borrow up to five books. Return them in two weeks.|How long can you keep the books?|Two weeks|Five days|One month
Conversation|週末|「[土曜日/どようび]は[空/あ]いてる？」「[仕事/しごと]があるけど、[夜/よる]なら[大丈夫/だいじょうぶ]だよ。」|“Are you free on Saturday?” “I have work, but the evening is fine.”|When can they meet?|Saturday evening|Saturday morning|Friday evening
Text message|変更|ごめん、[電車/でんしゃ]が[遅/おく]れてる。[映画館/えいがかん]で[直接/ちょくせつ][会/あ]おう。チケットはもう[買/か]ったよ。|Sorry, the train is late. Let’s meet directly at the cinema. I already bought the tickets.|What is already sorted?|The tickets|The train delay|Dinner
Hotel notice|朝食|[朝食/ちょうしょく]は[一階/いっかい]のレストランで[朝/あさ][七時/しちじ]からです。[部屋/へや]のカードをお[持/も]ちください。|Breakfast starts at seven in the ground-floor restaurant. Bring your room card.|What do you need to bring?|Room card|Passport|Train pass
Weather forecast|明日の天気|[明日/あした]の[朝/あさ]は[冷/ひ]えますが、[昼間/ひるま]は[暖/あたた]かくなるでしょう。[夜/よる]は[風/かぜ]が[強/つよ]まりそうです。|It will be chilly tomorrow morning but probably warm up in the daytime. Wind is likely to pick up at night.|What is expected at night?|Stronger wind|Heavy snow|Hot sunshine
Work chat|会議|[会議/かいぎ]が[三時/さんじ]に[変更/へんこう]になりました。[資料/しりょう]は[印刷/いんさつ]せずに、メールで[送/おく]ってください。|The meeting has moved to three. Please email the materials without printing them.|How should you share the documents?|By email|Print copies|By post
Delivery slip|荷物|ご[不在/ふざい]のため、[荷物/にもつ]を[持/も]ち[帰/かえ]りました。[再配達/さいはいたつ]は[電話/でんわ]でお[申/もう]し[込/こ]みください。|We took your parcel back because nobody was home. Call to arrange redelivery.|Why was the parcel taken back?|Nobody was home|Wrong address|Payment was due
Recipe|卵料理|[卵/たまご]を[二個/にこ][割/わ]り、[塩/しお]を[少/すこ]し[加/くわ]えます。よく[混/ま]ぜてから、[弱火/よわび]で[焼/や]きます。|Crack two eggs and add a little salt. Mix well, then cook over low heat.|How should you cook the eggs?|Low heat|High heat|Boil them
Train notice|運休|[大雪/おおゆき]のため、[午前中/ごぜんちゅう]の[列車/れっしゃ]はすべて[運休/うんきゅう]です。[運転再開/うんてんさいかい]は[正午/しょうご]の[予定/よてい]です。|All morning trains are cancelled due to heavy snow. Service is expected to resume at noon.|When might service resume?|Noon|Midnight|Tomorrow morning
Diary|初めての出張|[出張/しゅっちょう]で[初/はじ]めて[福岡/ふくおか]に[行/い]った。[忙/いそが]しかったが、[同僚/どうりょう]に[誘/さそ]われて[屋台/やたい]でラーメンを[食/た]べた。|I went to Fukuoka for the first time on business. I was busy, but a colleague invited me out and we had ramen at a street stall.|Who made the invitation?|A colleague|A neighbour|A customer
Pharmacy label|飲み方|[毎食後/まいしょくご]に[一錠/いちじょう]ずつ[服用/ふくよう]してください。[眠気/ねむけ]が[出/で]ることがあるので、[運転/うんてん]はお[控/ひか]えください。|The label says to take one tablet after each meal and avoid driving because it can cause drowsiness.|Which activity does the label warn about?|Driving|Reading|Walking
Community notice|分別|[資源/しげん]ごみの[収集日/しゅうしゅうび]は[金曜日/きんようび]です。[空/あ]き[缶/かん]は[軽/かる]く[洗/あら]い、[指定/してい]の[袋/ふくろ]に[入/い]れてください。|Recycling is collected on Friday. Rinse empty cans and put them in the designated bag.|What should happen before bagging cans?|Rinse them|Crush them|Remove labels
Service notice|設備点検|[設備/せつび]の[点検/てんけん]に[伴/ともな]い、[午後/ごご]はエレベーターをご[利用/りよう]いただけません。[階段/かいだん]をご[利用/りよう]ください。|The lift will be out of service this afternoon for an equipment inspection. Please use the stairs.|Why is the lift closed?|An inspection|A power cut|An event`.split('\n').map(line=>{
  const [genre,title,ja,en,q,...answers]=line.split('|')
  const runs=ja.split(/(\[[^\]]+\])/).filter(Boolean).map(t=>t.startsWith('[')?t.slice(1,-1).split('/'):[t])
  const chars=[...new Set(runs.flatMap(([text])=>[...text].filter(c=>window.kanjiData.cards[c])))]
  return {genre,title,ja,en,q,answers,runs,chars}
 })
 let current,mode='auto',marked=false
 const known=c=>[1,2].every(k=>window.Mastery.row(c,k)?.[9]>0&&window.Mastery.recall(c,k)>=80)
 const done=i=>s.passages?.[i]?.[1]===1
 function ranking(){
  const mastery=new Map()
  for(const t of texts)for(const c of t.chars)if(!mastery.has(c))mastery.set(c,known(c)?2:s.kanji?.[c]?1:0)
  return texts.map((t,i)=>{
   const familiar=t.chars.filter(c=>mastery.get(c)>0).length
   const ready=t.chars.filter(c=>mastery.get(c)===2).length
   return {i,familiar,score:(done(i)?100:0)+t.chars.length-familiar-.3*ready+i*.1}
  }).sort((a,b)=>a.score-b.score)
 }
 function entry(){
  const {i,familiar}=ranking()[0]
  return '<section class="row"><div><em>Reading practice · '+texts.filter((_,n)=>done(n)).length+'/'+texts.length+'</em><h3>'+texts[i].genre+' · '+familiar+'/'+texts[i].chars.length+' seen</h3></div>'+btn('Read now','Reader.open('+i+')','go')+btn('All passages','Reader.library()')+'</section>'
 }
 function library(){
  $('app').innerHTML='<section id="kStudy">'+btn('← Kanji','show(7)')+'<h2>Everyday reading</h2><p>Ordered by the characters you’ve studied. Open a passage to check your understanding.</p>'+ranking().map(({i,familiar})=>btn((done(i)?'✓ ':'')+texts[i].genre+' · '+texts[i].title+' · '+familiar+'/'+texts[i].chars.length+' seen','Reader.open('+i+')','task')).join('')+'</section>'
  window.scrollTo(0,0)
 }
 function render(m){
  mode=m
  const t=texts[current]
  $('kText').innerHTML=t.runs.map(([w,r],i)=>{
   if(!r)return esc(w)
   const hide=m==='off'||(m==='auto'&&[...w].every(known))
   return '<button onclick="Reader.lookup('+i+')"><ruby>'+esc(w)+'<rt>'+(hide?'':esc(r))+'</rt></ruby></button>'
  }).join('')
  $('kRuby').innerHTML=['auto','on','off'].map((v,i)=>btn(['Adaptive','All readings','No readings'][i],"Reader.render('"+v+"')",m===v?'on':'kChip')).join('')
 }
 function open(i){
  current=i
  marked=false
  const t=texts[i],ids=[0,1,2]
  for(let n=2;n>0;n--){const j=Math.floor(Math.random()*(n+1));[ids[n],ids[j]]=[ids[j],ids[n]]}
  $('app').innerHTML='<section id="kStudy"><div class="drillTop">'+btn('← Passages','Reader.library()')+btn('Kanji','show(7)')+'</div><em>'+t.genre+'</em><div id="kRuby" class="row"></div><p class="kText" id="kText" lang="ja"></p><div id="kLookup"><small>Tap a word for its reading and character meanings.</small></div><h3>'+t.q+'</h3><div id="kAnswers" class="row" role="status">'+ids.map(n=>btn(esc(t.answers[n]),'Reader.answer('+n+')')).join('')+'</div><details><summary>Translation</summary>'+esc(t.en)+'</details></section>'
  render(mode)
  window.scrollTo(0,0)
 }
 function lookup(i){
  const [w,r]=texts[current].runs[i]
  $('kLookup').innerHTML='<p>'+esc(w)+' · '+r+'</p><div class="row">'+[...w].filter(c=>window.kanjiData.cards[c]).map(c=>btn(c+' · '+esc(window.kanjiData.cards[c].meaning),'K.open('+[...window.kanjiData.order].indexOf(c)+')','kChip')).join('')+'</div>'
 }
 function answer(n){
  if(marked)return
  marked=true
  const log=s.passages??={}
  log[current]=[Date.now(),n===0?1:0]
  activity()
  save()
  const next=ranking().find(v=>v.i!==current)
  $('kAnswers').innerHTML='<p>'+(n===0?'Correct. ':'Read it again. ')+esc(texts[current].answers[0])+'</p>'+btn('Next passage →','Reader.open('+next.i+')','go')
 }
 return {texts,entry,library,open,render,lookup,answer,known}
})()

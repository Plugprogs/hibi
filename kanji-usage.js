// Original supplementary examples alongside the recorded conversation vocabulary.
window.kanjiUsage=(()=>{
 const entries=new Map()
 function include(word,kana,meaning,line,lookup){
  for(const c of new Set(word)){
   if(!window.kanjiData.cards[c])continue
   if(!entries.has(c))entries.set(c,[])
   const group=entries.get(c)
   if(!group.some(v=>v.word===word&&v.kana===kana))group.push({word,kana,meaning,line,lookup})
  }
 }
 function add(text,line){
  const [word,kana,...meaning]=text.split(' ')
  include(word,kana,meaning.join(' '),line)
 }
 const examples=`一つください。|One, please.|一つ ひとつ one thing
一人で行きます。|I’m going by myself.|一人 ひとり one person
二人で行きましょう。|Let’s go together, just the two of us.|二人 ふたり two people
十時に会いましょう。|Let’s meet at ten.|十時 じゅうじ ten o’clock
朝は何を食べる？|What do you eat in the morning?|食べる たべる eat
一緒に食事をしませんか。|Shall we have a meal together?|食事 しょくじ meal
この食品は冷蔵庫に入れてください。|Please put this food in the fridge.|食品 しょくひん food product|冷蔵庫 れいぞうこ refrigerator
学校の食堂は安いです。|The school cafeteria is cheap.|食堂 しょくどう cafeteria|学校 がっこう school
この箱は重いから、力を貸してください。|This box is heavy. Please give me a hand.|重い おもい heavy|力 ちから strength
この刀は本物ですか。|Is this sword real?|刀 かたな sword|本物 ほんもの the real thing
川の向こうに村があります。|There’s a village across the river.|川 かわ river|村 むら village
女の子と男の子が公園で遊んでいます。|A girl and a boy are playing in the park.|女の子 おんなのこ girl|男の子 おとこのこ boy|公園 こうえん park
林の先に広い森があります。|There’s a large forest beyond the grove.|林 はやし grove|広い ひろい spacious|森 もり forest
一丁目の郵便局で待っています。|I’ll wait at the post office in the first district.|一丁目 いっちょうめ first district|郵便局 ゆうびんきょく post office
学校で防災頭巾を使います。|We use protective hoods at school.|防災頭巾 ぼうさいずきん protective hood
机の寸法を教えてください。|Please tell me the dimensions of the desk.|寸法 すんぽう dimensions|机 つくえ desk
弓と矢を見たことがありますか。|Have you ever seen a bow and arrow?|弓 ゆみ bow|矢 や arrow
武士の映画が好きです。|I like samurai films.|武士 ぶし samurai
姉は絵の才能があります。|My older sister has a talent for art.|姉 あね older sister|絵 え picture|才能 さいのう talent
丸い石を拾いました。|I picked up a round stone.|丸い まるい round|石 いし stone
食パンを一斤ください。|One loaf of sandwich bread, please.|食パン しょくぱん sandwich bread|一斤 いっきん one loaf
王様の名前を知っていますか。|Do you know the king’s name?|王様 おうさま king|名前 なまえ name
この皿は少し欠けています。|This plate is chipped.|皿 さら plate|欠けています かけています is chipped
牛と羊が草を食べています。|Cows and sheep are eating grass.|牛 うし cow|羊 ひつじ sheep|草 くさ grass
明日の天気は晴れです。|It’ll be sunny tomorrow.|天気 てんき weather|晴れ はれ clear weather
日本の文化に興味があります。|I’m interested in Japanese culture.|文化 ぶんか culture|興味 きょうみ interest
反対の方向に歩いていました。|I was walking in the opposite direction.|反対 はんたい opposite|方向 ほうこう direction
氏名と住所を書いてください。|Please write your full name and address.|氏名 しめい full name|住所 じゅうしょ address
試験の前は少し不安です。|I feel a little anxious before tests.|不安 ふあん anxiety|試験 しけん test
犬の毛が服についています。|There’s dog hair on your clothes.|犬 いぬ dog|毛 け hair or fur|服 ふく clothes
戸を閉めてください。|Please close the sliding door.|戸 と sliding door
短い文を三つ書きましょう。|Let’s write three short sentences.|短い みじかい short|文 ぶん sentence|三つ みっつ three things
父と母は元気です。|My parents are well.|父 ちち father|母 はは mother|元気 げんき well
太い糸が必要です。|I need thick thread.|太い ふとい thick|糸 いと thread|必要 ひつよう necessary
家族を支えるために働いています。|I work to support my family.|支える ささえる support|家族 かぞく family
新宿区に住んでいます。|I live in Shinjuku Ward.|新宿区 しんじゅくく Shinjuku Ward
遅れた理由を教えてください。|Please tell me why you were late.|理由 りゆう reason
これは命令ですか。|Is that an order?|命令 めいれい order
予約の変更は可能ですか。|Is it possible to change the reservation?|可能 かのう possible|予約 よやく reservation|変更 へんこう change
主な理由は何ですか。|What’s the main reason?|主な おもな main
兄と弟がいます。|I have an older brother and a younger brother.|兄 あに older brother|弟 おとうと younger brother
毎朝、星占いを見ます。|I check my horoscope every morning.|星占い ほしうらない horoscope|毎朝 まいあさ every morning
今日は用事があります。|I have something to do today.|用事 ようじ errand
地図で場所を示してください。|Please show me the location on the map.|地図 ちず map|場所 ばしょ location|示してください しめしてください please indicate
正しい答えはどれですか。|Which answer is right?|正しい ただしい correct|答え こたえ answer
台所にお米があります。|There’s rice in the kitchen.|台所 だいどころ kitchen|お米 おこめ rice
この市はお茶で有名です。|This city is famous for tea.|市 し city|有名 ゆうめい famous|お茶 おちゃ tea
玉ねぎを細く切ってください。|Please slice the onion thinly.|玉ねぎ たまねぎ onion|細く ほそく thinly
世界を旅行したいです。|I want to travel the world.|世界 せかい world|旅行 りょこう travel
りんごの皮をむきます。|I’ll peel the apple.|皮 かわ peel
他の色もありますか。|Do you have other colours?|他 ほか other|色 いろ colour
去年、京都の寺に行きました。|Last year I visited a temple in Kyoto.|去年 きょねん last year|寺 てら temple
プレゼントを包む紙を買いました。|I bought paper to wrap a present.|包む つつむ wrap|紙 かみ paper
各駅に止まります。|It stops at every station.|各駅 かくえき each station
竹の箸を使います。|I use bamboo chopsticks.|竹 たけ bamboo|箸 はし chopsticks
鳥の羽が落ちています。|There’s a bird feather on the ground.|鳥 とり bird|羽 はね feather
舌が痛いです。|My tongue hurts.|舌 した tongue
耳の近くに虫がいます。|There’s a bug near my ear.|耳 みみ ear|虫 むし insect
衣類は別の袋に入れてください。|Please put the clothes in a separate bag.|衣類 いるい clothing|別 べつ separate|袋 ふくろ bag
次の交差点で右に曲がります。|Turn right at the next intersection.|交差点 こうさてん intersection|右 みぎ right
窓から光が入ります。|Light comes through the window.|光 ひかり light|窓 まど window
成績が良くなりました。|My grades improved.|成績 せいせき grades|良く よく better
こちらを向いてください。|Please face this way.|向いてください むいてください please turn toward
池のそばに大きな岩があります。|There’s a big rock next to the pond.|池 いけ pond|岩 いわ rock
魚が死んでしまいました。|The fish died.|死んでしまいました しんでしまいました died
海で貝を拾いました。|I picked up shells by the sea.|貝 かい shellfish or shell|海 うみ sea
春に里帰りします。|I’m going back to my hometown in spring.|春 はる spring|里帰り さとがえり visiting home
谷に低い雲が出ています。|There are low clouds in the valley.|谷 たに valley|低い ひくい low|雲 くも cloud
体の調子はどうですか。|How are you feeling?|体 からだ body|調子 ちょうし condition
医者に薬をもらいました。|I got medicine from the doctor.|医者 いしゃ doctor|薬 くすり medicine
この店は同じ系列ですか。|Is this shop part of the same chain?|系列 けいれつ chain or group
花の形がきれいです。|The flower has a beautiful shape.|花 はな flower|形 かたち shape
冷たい麦茶をください。|Cold barley tea, please.|麦茶 むぎちゃ barley tea
門の前で会いましょう。|Let’s meet in front of the gate.|門 もん gate
空が青いですね。|The sky is blue today.|空 そら sky|青い あおい blue
家族といると幸せです。|I’m happy when I’m with my family.|幸せ しあわせ happiness
どんな味ですか。|What does it taste like?|味 あじ taste
平和な世界を願っています。|I hope for a peaceful world.|平和 へいわ peace|願っています ねがっています hope for
どの国から来ましたか。|Which country are you from?|国 くに country
旅行の目的は何ですか。|What’s the purpose of your trip?|目的 もくてき purpose
英語で話してもいいですか。|May I speak in English?|英語 えいご English
長い間、お世話になりました。|Thank you for looking after me for so long.|長い ながい long|お世話 おせわ care
首と頭が痛いです。|My neck and head hurt.|首 くび neck|頭 あたま head
自分を信じることが大切です。|Believing in yourself is important.|信じる しんじる believe|自分 じぶん oneself|大切 たいせつ important
今夜は星がよく見えます。|The stars are easy to see tonight.|星 ほし star|今夜 こんや tonight
新しい洋服を買いました。|I bought some new clothes.|洋服 ようふく Western-style clothing
神社の近くに美しい庭があります。|There’s a beautiful garden near the shrine.|神社 じんじゃ shrine|美しい うつくしい beautiful|庭 にわ garden
お客様は何名ですか。|How many are in your party?|お客様 おきゃくさま customer|何名 なんめい how many people
何時に出発しますか。|What time will we leave?|出発 しゅっぱつ departure
秋は風が涼しいです。|The breeze is cool in autumn.|秋 あき autumn|風 かぜ wind
試合に負けたくないです。|I don’t want to lose the match.|負けたくない まけたくない do not want to lose|試合 しあい match
科学の本を借りるつもりです。|I plan to borrow a science book.|科学 かがく science|借りる かりる borrow
草原に馬がいます。|There’s a horse in the meadow.|草原 そうげん meadow|馬 うま horse
今日は特別な日です。|Today is a special day.|特別 とくべつ special|今日 きょう today
お酒に弱いです。|I can’t handle much alcohol.|弱い よわい weak|お酒 おさけ alcohol
毎日、日記を書きます。|I write in my diary every day.|日記 にっき diary|毎日 まいにち every day
高い山が見えます。|I can see a tall mountain.|高い たかい tall or expensive|山 やま mountain
黄色い線の内側でお待ちください。|Please wait behind the yellow line.|黄色い きいろい yellow|線 せん line|内側 うちがわ inside
細い道を通ります。|We’ll take the narrow road.|細い ほそい narrow|道 みち road
港から船に乗ります。|We’ll board a boat at the port.|港 みなと port|船 ふね boat
何組ですか。|Which class are you in?|何組 なんくみ which class
今度は勝つと思います。|I think we’ll win this time.|勝つ かつ win|今度 こんど this time
友達に本を貸すことがあります。|Sometimes I lend books to friends.|貸す かす lend|友達 ともだち friend
この歌を知っていますか。|Do you know this song?|歌 うた song
親に電話します。|I’ll call my parents.|親 おや parent|電話 でんわ phone
朝、顔を洗います。|I wash my face in the morning.|顔 かお face`
 for(const row of examples.split('\n')){
  const [ja,en,...words]=row.split('|')
  for(const text of words)add(text,{ja,en})
 }
 scenes.forEach(({turns},i)=>turns.forEach(([ja,kana,en,,map],n)=>{
  for(const id of new Set(Object.values(map))){
   const [word,reading,,meaning]=dialogueWords[id]
   include(word,reading,meaning,{ja,en,i,n},id)
  }
 }))
 for(const text of `八月 はちがつ August|体力 たいりょく stamina|日本刀 にほんとう Japanese sword|小川 おがわ stream|登山 とざん mountain climbing|土 つち soil|女性 じょせい woman|火事 かじ fire|田んぼ たんぼ rice field|好物 こうぶつ favourite food|森林 しんりん forest|丁寧 ていねい polite|七月 しちがつ July|頭巾 ずきん hood|干す ほす hang to dry|寸前 すんぜん just before|弓道 きゅうどう Japanese archery|弁護士 べんごし lawyer|工事 こうじ construction|天才 てんさい genius|丸 まる circle|一万 いちまん ten thousand|丈夫 じょうぶ sturdy|地下 ちか underground|安心 あんしん relief|斤 きん loaf counter|王 おう king|欠席 けっせき absence|牛乳 ぎゅうにゅう milk|変化 へんか change|夫 おっと husband|反応 はんのう reaction|彼氏 かれし boyfriend|不便 ふべん inconvenient|子犬 こいぬ puppy|友人 ゆうじん friend|戸口 とぐち doorway|父親 ちちおや father|公平 こうへい fair|六月 ろくがつ June|太陽 たいよう sun|支店 してん branch office|区役所 くやくしょ ward office|比べる くらべる compare|毛布 もうふ blanket|片手 かたて one hand|白い しろい white|立つ たつ stand|自由 じゆう freedom|矢印 やじるし arrow|令和 れいわ Reiwa era|許可 きょか permission|主人公 しゅじんこう main character|兄弟 きょうだい siblings|占い うらない fortune telling|石けん せっけん soap|用意 ようい preparation|表示 ひょうじ display|正月 しょうがつ New Year|台風 たいふう typhoon|市場 いちば market|目玉焼き めだまやき fried egg|申込書 もうしこみしょ application form|冬休み ふゆやすみ winter break|皮肉 ひにく sarcasm|古い ふるい old|信号 しんごう traffic light|他人 たにん stranger|写真 しゃしん photograph|過去 かこ past|右手 みぎて right hand|外国 がいこく foreign country|左手 ひだりて left hand|改札口 かいさつぐち ticket gate|小包 こづつみ parcel|北口 きたぐち north exit|四月 しがつ April|広場 ひろば plaza|母親 ははおや mother|小皿 こざら small plate|毛糸 けいと yarn|子羊 こひつじ lamb|お寺 おてら temple|米 こめ rice|各地 かくち various places|竹林 ちくりん bamboo grove|羽根 はね feather|舌 した tongue|虫歯 むしば cavity|耳鼻科 じびか ear nose and throat clinic|衣服 いふく clothing|百円 ひゃくえん one hundred yen|交通 こうつう transport|観光 かんこう sightseeing|次回 じかい next time|成功 せいこう success|全部 ぜんぶ all|同時 どうじ at the same time|伝言 でんごん message|多分 たぶん probably|忙しい いそがしい busy|有料 ゆうりょう paid|電池 でんち battery|死亡 しぼう death|考え かんがえ idea|肉 にく meat|西口 にしぐち west exit|貝殻 かいがら seashell|里山 さとやま wooded countryside|豆腐 とうふ tofu|走る はしる run|売店 ばいてん kiosk|渋谷 しぶや Shibuya|最低 さいてい lowest|広告 こうこく advertisement|大切 たいせつ important|対話 たいわ dialogue|村人 むらびと villager|花束 はなたば bouquet|男性 だんせい man|町 まち town|作る つくる make|利用 りよう use|助ける たすける help|医院 いいん clinic|声 こえ voice|薬局 やっきょく pharmacy|関係 かんけい relationship|太陽系 たいようけい solar system|赤い あかい red|足 あし foot|卵焼き たまごやき rolled omelette|図書館 としょかん library|人形 にんぎょう doll|私たち わたしたち we|良い いい good|角 かど corner|小麦 こむぎ wheat|専門 せんもん speciality|読者 どくしゃ reader|大雨 おおあめ heavy rain|青空 あおぞら blue sky|周り まわり surroundings|幸運 こううん good luck|取る とる take|昔 むかし long ago|免許証 めんきょしょう licence|京都 きょうと Kyoto|姉妹 しまい sisters|岩場 いわば rocky place|乾杯 かんぱい cheers|果物 くだもの fruit|一泊 いっぱく one night stay|計画 けいかく plan|例えば たとえば for example|子供 こども child|和食 わしょく Japanese food|届ける とどける deliver|一枚 いちまい one sheet|水泳 すいえい swimming|具体的 ぐたいてき specific|予定 よてい plans|英会話 えいかいわ English conversation|身長 しんちょう height|体重 たいじゅう body weight|手首 てくび wrist|建物 たてもの building|春休み はるやすみ spring break|南口 みなみぐち south exit|洋食 ようしょく Western food|生活 せいかつ daily life|畑 はたけ field|相談 そうだん consultation|神様 かみさま deity|美術館 びじゅつかん art museum|商品 しょうひん merchandise|客 きゃく guest|映像 えいぞう video|昨日 きのう yesterday|発音 はつおん pronunciation|紅葉 こうよう autumn leaves|秋風 あきかぜ autumn breeze|要る いる need|勝負 しょうぶ contest|教科書 きょうかしょ textbook|乗馬 じょうば horse riding|原因 げんいん cause|借金 しゃっきん debt|勉強 べんきょう study|夏休み なつやすみ summer break|旅 たび trip|高校 こうこう high school|特急 とっきゅう express train|財布 さいふ wallet|内容 ないよう contents|座席 ざせき seat|弱点 じゃくてん weak point|残業 ざんぎょう overtime|疲れ つかれ fatigue|眠い ねむい sleepy|手荷物 てにもつ baggage|記念 きねん commemoration|連絡先 れんらくさき contact details|病気 びょうき illness|途中 とちゅう on the way|配達 はいたつ delivery|降りる おりる get off|除く のぞく exclude|運動 うんどう exercise|黄色 きいろ yellow|最悪 さいあく worst|脱ぐ ぬぐ take off|寂しい さびしい lonely|強い つよい strong|大掃除 おおそうじ deep cleaning|授業料 じゅぎょうりょう tuition|練習 れんしゅう practice|船長 せんちょう captain|野球 やきゅう baseball|黒い くろい black|番組 ばんぐみ programme|白菜 はくさい Chinese cabbage|通訳 つうやく interpreter|大雪 おおゆき heavy snow|焼き鳥 やきとり grilled chicken|寄り道 よりみち detour|自然 しぜん nature|日傘 ひがさ parasol|準備 じゅんび preparation|交換 こうかん exchange|晴れる はれる clear up|渡す わたす hand over|無料 むりょう free of charge|短時間 たんじかん short time|回答 かいとう response|絵本 えほん picture book|貯金箱 ちょきんばこ piggy bank|貸し出し かしだし lending|情報 じょうほう information|車椅子 くるまいす wheelchair|空港 くうこう airport|畳 たたみ tatami mat|結果 けっか result|超える こえる exceed|雨雲 あまぐも rain cloud|順番 じゅんばん turn|営業中 えいぎょうちゅう open for business|大勢 おおぜい many people|札幌駅 さっぽろえき Sapporo Station|漢字 かんじ kanji|労働 ろうどう labour|動物園 どうぶつえん zoo|暖房 だんぼう heating|裏口 うらぐち back entrance|詳細 しょうさい details|資料 しりょう materials|遠足 えんそく excursion|鈴 すず bell|運賃 うんちん fare|靴下 くつした socks|説明 せつめい explanation|習慣 しゅうかん habit|歌手 かしゅ singer|計算 けいさん calculation|一緒 いっしょ together|確認 かくにん confirmation|銀色 ぎんいろ silver colour|静か しずか quiet|国際 こくさい international|指輪 ゆびわ ring|横断歩道 おうだんほどう pedestrian crossing|質問 しつもん question|駐車場 ちゅうしゃじょう car park|嬉しい うれしい happy|新幹線 しんかんせん bullet train|歩道橋 ほどうきょう footbridge|飛行機 ひこうき airplane|記録 きろく record|薬屋 くすりや pharmacy|洗濯機 せんたくき washing machine|鍋料理 なべりょうり hot pot|合鍵 あいかぎ spare key|困難 こんなん difficulty|笑顔 えがお smile|問題 もんだい problem|距離 きょり distance|大工 だいく carpenter|中古 ちゅうこ secondhand|写す うつす copy|猫舌 ねこじた sensitivity to hot food|安全 あんぜん safety|関西 かんさい Kansai|町長 ちょうちょう town mayor|大声 おおごえ loud voice|赤ちゃん あかちゃん baby|三角 さんかく triangle|一周 いっしゅう one lap|昔話 むかしばなし folktale|例 れい example|子供服 こどもふく children’s clothing|二枚 にまい two sheets|決定 けってい decision|建てる たてる build|南 みなみ south|活動 かつどう activity|花畑 はなばたけ flower field|相手 あいて partner|昨夜 さくや last night|真ん中 まんなか middle|勉強会 べんきょうかい study group|財産 ざいさん assets|美容院 びよういん hair salon|片道切符 かたみちきっぷ one-way ticket|帰り道 かえりみち way home|用途 ようと use|寂しさ さびしさ loneliness|黒板 こくばん blackboard|当然 とうぜん natural consequence|予備 よび spare|六畳 ろくじょう six tatami mats|結婚 けっこん marriage|順調 じゅんちょう going well|姿勢 しせい posture|漢方 かんぽう traditional herbal medicine|基準 きじゅん standard|資源 しげん resource|小説 しょうせつ novel|緒 お cord|練習する れんしゅうする practise|認める みとめる acknowledge|静かに しずかに quietly|品質 ひんしつ quality|嬉しそう うれしそう looking happy|冗談 じょうだん joke|話題 わだい topic`.split('|'))add(text)
 for(const [c,card] of Object.entries(window.kanjiData.cards))include(...card.example)
 return entries
})()

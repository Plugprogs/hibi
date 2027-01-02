window.K=(()=>{
 const {order,cards,labels,variants,strokes}=window.kanjiData
 const list=[...order],colors=['#166657','#b64728','#415fba','#89417b','#886011']
 const record=c=>s.kanji?.[c], dueNow=c=>record(c)?.next<=Date.now()
 const name=k=>cards[k]?.meaning||labels[k],base=k=>variants[k]||k
 const related=(c,k)=>c!==k&&cards[c].parts.some(([p])=>base(p)===k)
 const cues={
 一:'Draw a horizontal stroke from left to right.',
 二:'Leave a gap between the two bars. The lower one is longer.',
 三:'The short middle stroke sits between two longer ones.',
 十:'Cross the horizontal stroke with a vertical line.',
 人:'Picture a person standing with legs apart. The second stroke starts on the first.',
 八:'Leave space between the strokes. Compare the joined strokes in 人.',
 入:'Follow the long right sweep from the top. Compare its starting point with 人.',
 力:'Picture a strong arm. The sloping stroke reaches above the hook.',
 刀:'Compare 力. Here the sweeping stroke begins below the top edge.',
 口:'Make a box in three strokes. Turn the top right corner without lifting your pen.',
 日:'Add a bar inside a tall 口. Picture the sun through a window.',
 目:'Two inner lines instead of one distinguish the eye 目 from the sun 日.',
 田:'Imagine four plots in a rice field.',
 木:'Look for a trunk with two branches spreading out below the crossbar.',
 本:'A short mark near the roots of 木 points to the origin.',
 休:'Picture a person 亻 resting beside a tree 木.',
 林:'Two trees stand side by side in a grove.',
 森:'Put another tree above the grove 林 to grow a forest.',
 明:'Put the sun and moon together and imagine the sky getting brighter.',
 好:'Imagine a woman and a child sharing something they both like.',
 語:'言 suggests speech. The 五 above 口 also gives you a sound clue. 五 and 語 can both be read ゴ.',
 聞:'Imagine an ear listening at a gate.',
 間:'See sunlight shining through the gap in a gate.',
 時:'Picture the sun above a temple as its bell marks the time.',
 海:'Look for the three water drops on the left. You can also find them in 池 and 泳.',
 花:'Spot the grass crown above 化. Compare the tops of 草 and 茶.',
 国:'Start the enclosure, put 玉 inside and close the bottom last.'
 }
 let index,card,character,reviewing=false,step=0,trail=[]
 function tiles(chars){
  return '<div class="kTiles">'+chars.map(c=>{
   const state=dueNow(c)?'Due':record(c)?'Learned':''
   return `<button class="k${state}" lang="ja" aria-label="${c} ${esc(name(c))} ${state}" onclick="K.open(${order.indexOf(c)})">${c}</button>`
  }).join('')+'</div>'
 }
 let selectedStage=null
 function currentStage(){
  const next=list.findIndex(c=>!record(c))
  return next<0?49:Math.floor(next/10)
 }
 function browse(query=''){
  const q=query.trim().toLowerCase()
  if(q){
   const matches=list.filter(c=>{
    const a=cards[c]
    return [c,a.meaning,a.reading.replace('.',''),...a.example,a.rad[0],...a.parts.flatMap(([p])=>[p,base(p),name(p)])]
     .some(v=>v?.toLowerCase().includes(q))
   })
   return matches.length?matches.length+' matches'+tiles(matches):'No matches. Try 木 or water.'
  }
  const current=currentStage(),stage=selectedStage??current
  const options=Array.from({length:50},(_,j)=>{
   const group=list.slice(j*10,j*10+10)
   return `<option value="${j}" ${stage===j?'selected':''}>Stage ${j+1} · ${group[0]}–${group[9]} · ${group.filter(record).length}/10</option>`
  }).join('')
  return `<div class="kStage">
   <button id="kPrev" aria-label="Previous stage" onclick="K.stage(${stage-1},this.id)" ${stage===0?'disabled':''}>←</button>
   <select id="kJump" aria-label="Choose a kanji stage" onchange="K.stage(Number(this.value),this.id)">${options}</select>
   <button id="kNext" aria-label="Next stage" onclick="K.stage(${stage+1},this.id)" ${stage===49?'disabled':''}>→</button>
   </div>${tiles(list.slice(stage*10,stage*10+10))}
   <div class="row"><small>Green · studied　Peach · due</small>${stage!==current?btn('Current stage','K.stage('+current+')','kChip'):''}</div>`
 }
 function stage(j,focus){
  if(!Number.isInteger(j)||j<0||j>=50)return
  selectedStage=j===currentStage()?null:j
  $('kGroups').innerHTML=browse()
  $(focus&&!$(focus).disabled?focus:'kJump').focus({preventScroll:true})
 }
 function accuracy(c){
  const recent=record(c)?.writing
  return recent?.length?Math.round(recent.reduce((sum,n)=>sum+n,0)/recent.length):100
 }
 function home(){
  if(full)toggleFull()
  const n=list.filter(record).length,d=list.filter(dueNow).length,i=list.findIndex(c=>!record(c))
  const solid=list.filter(c=>record(c)?.level>=3).length
  const weak=list.filter(c=>accuracy(c)<100).sort((a,b)=>accuracy(a)-accuracy(b)).slice(0,6)
  return `<section class="kHero"><em>Kanji · 50 stages</em><h1>Build kanji from parts</h1>
   <p>${n} of 500 studied · ${solid} at level 3 or higher</p>
   <progress value="${n}" max="500" aria-label="Kanji studied"></progress>
   <div class="row">${d?btn('Review due · '+d,'K.review()','go'):''}
   ${i<0?'All 500 studied':btn((n?'Continue':'Start')+' · '+list[i]+' →','K.open('+i+')',d?'':'go')}</div></section>
   <section class="kList">
   <input type="search" aria-label="Search all 500 by kanji, meaning, kana or component" placeholder="Search all 500 kanji" oninput="K.search(this.value)">
   <div id="kGroups">${browse()}</div></section>
   ${weak.length?`<section><h2>Writing to revisit</h2><p>Lowest average scores from up to five recent attempts. Tap a kanji to practise.</p>
    <div class="row">${weak.map(c=>btn(c+' · '+accuracy(c)+'%'+(dueNow(c)?' · Due':''),'K.open('+order.indexOf(c)+')')).join('')}</div></section>`:''}
   <section><details><summary>How to study and review kanji</summary>
   <p>Start with strokes, then learn shapes you’ll meet again. A tree 木 becomes a grove 林 and then a forest 森. A part can also change shape. Look for the person 人 on the left of 休 as 亻.</p>
   <p>Tap a part to see its strokes. The dictionary radical is the part used to look up a kanji. Other parts can suggest a sound or a meaning. Memory cues are visual reminders.</p>
   <p>Say the meaning and a reading. Trace the shape and try writing it from memory. A dot marks where the kana ending starts. Words may use another reading.</p>
   <p>The pad checks shape, direction and order after each stroke. Green strokes match the model. Red strokes need another look. The blue dot marks where to start the dashed guide. Use Undo to retry.</p>
   <p>Tap “Check my work” to save a writing grade. Each stroke must match in shape, position, direction and order. Missing and extra strokes reduce your score. Undo lets you correct a stroke before submitting.</p>
   <p>Below 80% brings the kanji back in 10 minutes. At 80–99%, review within an hour. A perfect score on a due card increases the interval, up to 60 days. Early practice never postpones an upcoming review. Tracing is ungraded. Leave the pad blank to grade paper practice yourself.</p></details></section>
   <small>Stroke paths and component groups adapted from <a href="https://kanjivg.tagaini.net/">KanjiVG</a> © Ulrich Apel. Adapted data licensed under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</small>`
 }
 function graphic(){
  return `<svg aria-label="${character}" lang="ja" viewBox="0 0 109 109" fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${card.paths.map((path,i)=>{
   const group=card.parts.findIndex(([,ids])=>ids.includes(i))
   return `<path d="${path}" stroke="${colors[group%colors.length]}"/>`
  }).join('')}</svg>`
 }
 function partName([k,ids]){
  return k?k+' · '+name(k)+(variants[k]?' ('+variants[k]+')':''):strokes[card.types[ids[0]]]
 }
 function parts(){
  return card.parts.map((p,j)=>`<button aria-pressed="false" class="kChip" onclick="K.select(${j})"><b style="--tone:${colors[j%colors.length]}">${j+1}</b>${esc(partName(p))}</button>`).join('')
 }
 function paint(ids,caption){
  $('kModel').querySelectorAll('path').forEach((p,i)=>p.style.opacity=!ids||ids.includes(i)?1:.09)
  $('kCaption').textContent=caption
 }
 function select(j){
  const buttons=$('kParts').querySelectorAll('button')
  const active=buttons[j].getAttribute('aria-pressed')!=='true'
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(active&&i===j)))
  step=0
  const part=card.parts[j]||card.rad
  paint(active?part[1]:null,active?partName(part)+' · '+part[1].map(i=>strokes[card.types[i]]).join(' → '):'All strokes')
 }
 function move(delta){
  $('kParts').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
  step=(step+delta+card.paths.length+1)%(card.paths.length+1)
  paint(step?card.paths.map((_,i)=>i).slice(0,step):null,step?step+' / '+card.paths.length+' · '+strokes[card.types[step-1]]:'All strokes')
 }
 function challenge(){
  const choices=[...new Map(card.parts.map(p=>[partName(p),p])).values()]
  if(choices.length<2)return
  const answer=choices[Math.floor(Math.random()*choices.length)]
  display(`<div class="kCenter"><em>Spot the part</em><h2>Which part is in color?</h2>
   <div class="kBoard" id="kModel">${graphic()}</div><p id="kCaption" role="status"></p>
   <div id="kOptions" class="row">${choices.map((p,i)=>btn(esc(partName(p)),'K.pick('+i+')','kChip')).join('')}</div>
   <p>${btn('Back to study','K.open('+index+',true)')}</p></div>`)
  paint(answer[1],'')
  function pick(i){
   if(choices[i]!==answer){
    $('kCaption').textContent='Try again. Look at the direction and position of the colored strokes.'
    $('kOptions').querySelectorAll('button')[i].disabled=true
    return
   }
   $('kCaption').textContent='Correct · '+partName(answer)
   $('kOptions').innerHTML=btn('Write from memory','K.write(false)','go')
  }
  window.K.pick=pick
 }
 function display(html){
  $('app').innerHTML=`<section id="kStudy"><div class="drillTop">${btn('← Kanji','show(7)')}<em>Stage ${Math.floor(index/10)+1} · ${index+1} / 500</em></div>${html}</section>`
  window.scrollTo(0,0)
 }
 function open(i,linked=false){
  if(full)toggleFull()
  if(!linked)trail=[]
  reviewing=false
  index=i
  character=list[i]
  card=cards[character]
  step=0
  const [word,kana,en]=card.example
  const prior=[...new Set(card.parts.map(([p])=>base(p)).filter(k=>cards[k]))]
  const family=list.filter(c=>related(c,character)).slice(0,6)
  const links=chars=>chars.map(c=>btn(c+' · '+esc(name(c)),'K.link('+order.indexOf(c)+')','kChip')).join('')
  display(`<div class="kPair"><div class="kCenter">
   <div id="kModel" class="kBoard">${graphic()}</div>
   <div class="row">${btn('← Back','K.move(-1)','kChip')}${btn('Next stroke →','K.move(1)','kChip')}</div>
   <small id="kCaption" aria-live="polite">${card.paths.length} stroke${card.paths.length===1?'':'s'}</small></div>
   <div><h2>${character} · ${esc(card.meaning)}</h2>
   ${record(character)?.writing?.length?`<p><b>Writing average · ${accuracy(character)}%</b><br><small>Recent grades · ${record(character).writing.join('% → ')}%<br>${dueNow(character)?'Due now':'Next review '+new Date(record(character).next).toLocaleString()}</small></p>`:''}
   <p>One reading　<b lang="ja">${card.reading}</b><br>
   <span class="jp" lang="ja">${esc(word)}</span>　${esc(kana)} · ${esc(en)}</p>
   <em>Tap to isolate a part</em>
   <div id="kParts" class="row">${parts()}<button class="kChip" aria-pressed="false" onclick="K.select(${card.parts.length})">Dictionary radical · ${esc(partName(card.rad))}</button></div>
   ${cues[character]?'<p class="box">'+cues[character]+'</p>':''}
   <div class="row controls">${new Set(card.parts.map(partName)).size>1?btn('Spot the part','K.challenge()'):''}${btn('Trace','K.write(true)')}${btn('Write from memory','K.write(false)','go')}</div>
   </div></div>
   ${trail.length?btn('↩ Return to '+list[trail.at(-1)],'K.back()'):''}
   ${prior.length?'<h3>Earlier building blocks</h3><div class="row">'+links(prior)+'</div>':''}
   ${family.length?'<h3>Find '+character+' in</h3><div class="row">'+links(family)+'</div>':''}
   <div class="drillTop">${i?btn('← Previous','K.open('+(i-1)+')'):''}${i<499?btn('Next kanji →','K.open('+(i+1)+')'):''}</div>`)
 }
 let finishWriting,submitted,previous,autoAt,full=false
 function nativeScreen(){
  return document.fullscreenElement||document.webkitFullscreenElement
 }
 function setFull(on){
  full=on
  document.documentElement.classList.toggle('kImmersive',on)
  $('app').classList.toggle('kFull',on)
  $('kExpand')?.focus({preventScroll:true})
 }
 function toggleFull(){
  const app=$('app')
  setFull(!full)
  // Keep the viewport layout even where the browser declines native fullscreen.
  try{
   const enter=app.requestFullscreen||app.webkitRequestFullscreen
   const leave=document.exitFullscreen||document.webkitExitFullscreen
   if(full)enter?.call(app)?.catch(()=>{})
   else if(nativeScreen()===app)leave?.call(document)?.catch(()=>{})
  }catch{}
 }
 function syncFull(){
  if(full&&!nativeScreen())setFull(false)
 }
 for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener?.(event,syncFull)
 window.addEventListener('keydown',e=>{if(full&&e.key==='Escape')toggleFull()})
 function advance(i){
  if(!full)return open(i)
  reviewing=false
  trail=[]
  index=i
  character=list[i]
  card=cards[character]
  write(true)
 }
 function write(trace){
  submitted=false
  previous=autoAt=null
  display(`<div class="kCenter kWriting"><div class="kWriteHead">
   <div><em>${trace?'Trace the strokes':reviewing?'Review from memory':'Write from memory'}</em>
   <h2>${esc(card.meaning)}</h2>
   ${list.some(c=>c!==character&&name(c)===card.meaning)?'<small>In '+esc(card.example[1])+' · '+esc(card.example[2])+'</small>':''}</div>
   <button id="kExpand" onclick="K.toggleFull()"><span>⛶ Full screen</span><span>Exit full screen</span></button></div>
   <p class="kInstructions">${trace?'Trace from the blue dot. Practice is ungraded.':'Write the kanji. “Check my work” saves your grade and schedules your review.'}</p>
   <div class="kWorkspace">
   <div class="kSurface"><div id="kPaper" class="kBoard kPad ${trace?'':'kBlank'}">${graphic()}<canvas width="1090" height="1090" aria-label="Practice writing" aria-describedby="kFeedback"></canvas></div></div>
   <div class="kTools">
   <div id="kFeedback" role="status" aria-live="polite"></div>
   <div id="kGrade" class="row"><button id="kUndo">Undo</button>${btn('Clear','K.write('+trace+')')}${trace?btn('Try from memory','K.write(false)','go'):btn('Check my work','K.reveal()','go')}</div>
   <div class="kExtras"><label class="kPen"><input type="checkbox" id="kPenOnly">Pencil only</label>
   ${btn('Study parts','K.open('+index+',true)','kChip')}</div></div></div></div>`)
  finishWriting=window.Handwriting?.attach($('kPaper'),card.types.map(t=>strokes[t]),trace)
  if(!finishWriting){
   const canvas=$('kPaper').querySelector('canvas')
   canvas.onpointerdown=canvas.onpointermove=ink
   $('kUndo').hidden=true
   $('kFeedback').textContent='Automatic checking unavailable. Reload online to update the app.'
  }
 }
 function reveal(){
  if(submitted)return
  submitted=true
  const result=finishWriting?.()
  $('kPaper').closest?.('.kWriting').classList.add('kFinished')
  $('kPaper').classList.remove('kBlank')
  if(result){
   const {matched,total,score}=result
   previous={level:0,next:0,...record(character)}
   const v={...previous,writing:[...(previous.writing||[]),score].slice(-5)}
   const now=Date.now()
   if(score<80)schedule(v,false,now)
   else if(score<100){
    v.level=Math.max(0,v.level-1)
    v.next=Math.min(now+3600000,v.next>now?v.next:Infinity)
   }else if(v.next<=now){
    schedule(v,true,now)
    const average=v.writing.reduce((a,b)=>a+b,0)/v.writing.length
    v.next=now+Math.round((v.next-now)*(.5+average/200))
   }
   if(previous.next>now)v.next=Math.min(v.next,previous.next)
   storeResult(v,now)
   autoAt=v.at
   $('kGrade').innerHTML=`<div><h2>${character} · ${card.reading}</h2>
    <strong>${score}% · ${score===100?'All matched':score>=80?'Nearly there':'Needs practice'}</strong>
    <p>${matched} of ${total} matched · Grade saved<br>${previous.next===v.next?'Earlier review kept':score<80?'Review in 10 minutes':score<100?'Review in an hour':'Level '+v.level} · ${new Date(v.next).toLocaleString()}</p>
    <div class="row">${btn('Try again','K.write(false)')}${nextAction()}</div>
    <details><summary>Correct this result</summary><p class="kInstructions">Replace this grade with a manual review if the checker misread your writing or you forgot the reading.</p>
    <div class="row">${btn('Again · 10 min','K.grade(false)')}${btn('Got it','K.grade(true)')}</div></details></div>`
   return
  }
  $('kGrade').innerHTML=`<div><h2>${character} · ${card.reading}</h2><p class="kInstructions">${card.parts.map(p=>esc(partName(p))).join(' + ')}</p>
   <p>No automatic grade. Did you recall the shape and reading?</p>
   <p>${btn('Try again','K.write(false)')}${btn('Trace','K.write(true)')}</p>
   <div class="row">${btn('Again · 10 min','K.grade(false)')}${btn('Got it','K.grade(true)','go')}</div></div>`
 }
 function review(){
  // Lower scores can move a card ahead by at most one day.
  const priority=c=>record(c).next+accuracy(c)*DAY/100
  const c=list.filter(dueNow).sort((a,b)=>priority(a)-priority(b))[0]
  if(!c)return show(7)
  trail=[]
  reviewing=true
  character=c
  index=order.indexOf(c)
  card=cards[c]
  write(false)
 }
 function storeResult(v,now){
  v.at=Math.max(now,(record(character)?.at||0)+1)
  ;(s.kanji??={})[character]=v
  activity()
  save()
 }
 function nextAction(){
  const more=list.some(dueNow),next=list.findIndex(c=>!record(c))
  return reviewing&&more?btn('Next review →','K.review()','go'):next>=0?btn('Continue · '+list[next]+' →','K.advance('+next+')','go'):btn('See progress','show(7)','go')
 }
 function grade(ok){
  if(autoAt&&record(character)?.at!==autoAt)return show(7)
  const now=Date.now()
  const v={level:0,next:0,...(previous||record(character))}
  schedule(v,ok,now)
  storeResult(v,now)
  const action=nextAction()
  if(full){
   $('kGrade').innerHTML=`<div><h2>${character} · ${esc(card.meaning)}</h2><p>Next review ${new Date(v.next).toLocaleString()}</p><div class="row">${btn('Try again','K.write(false)')}${action}</div></div>`
   return
  }
  display(`<div class="kCenter"><h2>${character} · ${esc(card.meaning)}</h2><p>Level ${v.level} · Next review ${ok?new Date(v.next).toLocaleString():'in 10 minutes'}</p>
   <div class="row">${btn('Study again','K.open('+index+')')}${action}</div></div>`)
 }
 return {home,stage,open,move,select,challenge,write,reveal,grade,review,toggleFull,advance,
  link(i){trail.push(index);open(i,true)},back(){open(trail.pop(),true)},
  search(q){$('kGroups').innerHTML=browse(q)}}
})()


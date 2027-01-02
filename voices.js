// Comparison preferences are local and never change lesson playback.
window.Voices=(()=>{
 const samples=[
  ['二つ','ふたつ','futatsu','two things','hibiAudio','二つ'],
  ['一つ','ひとつ','hitotsu','one thing','hibiAudio','一つ'],
  ['三つ','みっつ','mittsu','three things','wordAudio','三つ/みっつ'],
  ['靴','くつ','kutsu','shoes','hibiAudio','靴'],
  ['一つください。','ひとつください。','hitotsu kudasai','One, please.','kanjiAudio','一つください。']
 ]
 const studio=[
  ['jf_alpha','Alpha','Kokoro · Recording'],
  ['jf_gongitsune','Gongitsune','Kokoro'],
  ['jf_tebukuro','Tebukuro','Kokoro'],
  ['jm_kumo','Kumo','Kokoro'],
  ['mei','Mei','Open JTalk']
 ]
 const key='hibi.voiceComparison'
 let index=0,rate=1,devices=[],favorite='',saved=true
 try{favorite=localStorage.getItem(key)||''}catch{}
 function row([id,name,label],i){
  const chosen=id===favorite
  return `<div class="voiceRow"><button onclick="Voices.listen(${i},this)" aria-label="Listen to ${esc(name)}">🔊 ${esc(name)} <span>${esc(label)}</span></button>
   <button aria-label="Favourite ${esc(name)}" aria-pressed="${chosen}" class="${chosen?'on':''}" onclick="Voices.pick(${i})">${chosen?'★ Saved':'☆ Save'}</button></div>`
 }
 function choices(){
  const list=studio.concat(devices)
  const choice=list.find(v=>v[0]===favorite)
  return `<small>Study audio · ${navigator.onLine!==false&&nanamiVoice()?'Microsoft Nanami Online, with recordings as backup':'Recordings (Nanami Online unavailable here)'}</small>
    <small role="status">${choice?'Favourite · <b>'+esc(choice[1])+'</b> · '+(saved?'Saved on this device':'This session only'):'Save a favourite to remember your choice.'} Favourites are for comparison only.</small>
    ${studio.map(row).join('')}
    <h3>Japanese voices on this device</h3>
    ${devices.length?'<small>Volume may vary. Some voices need an internet connection.</small>': '<small>No Japanese voices detected. You can still compare the five recordings above.</small>'}
    ${devices.map((v,i)=>row(v,i+studio.length)).join('')}`
 }
 function refresh(){
  devices=japaneseVoices().map(v=>['device/'+v.voiceURI+'/'+v.name,v.name,v.lang,v])
  if($('voiceChoices'))$('voiceChoices').innerHTML=choices()
 }
 function home(){
  refresh()
  const [word,kana,romaji,meaning]=samples[index]
  return `<section id="voiceLab"><div class="row"><b>Compare Japanese voices</b>${btn('Done','show(5)')}</div>
   <h1 lang="ja">${word}</h1><p><b lang="ja">${kana}</b> · ${romaji} · ${meaning}</p>
   <div class="row">${samples.map(([w],i)=>btn(w,'Voices.select('+i+')',i===index?'on':'')).join('')}</div>
   <div class="row">${btn('Normal','Voices.speed(1)',rate===1?'on':'')}${btn('Slow','Voices.speed(0.76)',rate<1?'on':'')}${btn('Stop','stopTrack()')}</div>
   <small>Tap a name to listen. Compare the つ (tsu) sound at the same speed.</small>
   <div id="voiceChoices">${choices()}</div>
   <small>Mei · MMDAgent Project Team, © 2009–2013 Nagoya Institute of Technology, Department of Computer Science · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Speech resampled and levelled.</small></section>`
 }
 function listen(i,button){
  const [id,,,device]=studio[i]||devices[i-studio.length]
  const [word,kana,,,source,key]=samples[index]
  const clip=i===0?window[source]?.[key]:window.voiceSamples?.[id]?.[kana]
  playJapanese(word,kana,rate,button,clip,null,{device})
 }
 function pick(i){
  const id=(studio[i]||devices[i-studio.length])[0]
  favorite=favorite===id?'':id
  try{localStorage.setItem(key,favorite);saved=true}catch{saved=false}
  $('voiceChoices').innerHTML=choices()
 }
 const update=()=>{if(page===8)refresh()}
 window.speechSynthesis?.addEventListener?.('voiceschanged',update)
 window.addEventListener('online',update)
 window.addEventListener('offline',update)
 japaneseVoices()
 return {home,listen,pick,select(i){index=i;show(8)},speed(r){rate=r;show(8)}}
})()
if(location.hash==='#voices'||page===8)show(8)
window.addEventListener('hashchange',()=>{if(location.hash==='#voices')show(8)})

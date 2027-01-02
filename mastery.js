// One FSRS-6 memory per skill and character. Compact numeric rows fit the private progress file.
window.Mastery=(()=>{
 const names=['Writing','Recognition','Reading','Vocabulary']
 const row=(c,k)=>s.memory?.[k+c]
 const retention=()=>s.studyPrefs?.retention??90
 const limit=()=>s.studyPrefs?.limit??20
 let engine,setting
 function model(){
  if(setting!==retention()){
   setting=retention()
   engine=HibiFSRS.fsrs({request_retention:setting/100,enable_fuzz:false,learning_steps:['10m'],relearning_steps:['10m'],maximum_interval:365})
  }
  return engine
 }
 function options(key,value){
  const prefs={retention:retention(),limit:limit(),[key]:Number(value),at:Date.now()}
  if(![85,90,95].includes(prefs.retention)||![10,20,30,50].includes(prefs.limit))return
  s.studyPrefs=prefs
  save()
  show(7)
 }
 function settings(){
  const select=(key,values,current,suffix)=>'<select onchange="Mastery.options(\''+key+'\',this.value)">'+values.map(n=>'<option value="'+n+'" '+(n===current?'selected':'')+'>'+n+suffix+'</option>').join('')+'</select>'
  return '<details><summary>Review settings · FSRS</summary><p>Each skill has its own memory estimate. Higher retention schedules more frequent reviews. Changes apply as you study.</p><div class="row"><label>Target recall '+select('retention',[85,90,95],retention(),'%')+'</label><label>Daily reviews '+select('limit',[10,20,30,50],limit(),'')+'</label></div><p>Review slots go to overdue skills first. A heavy backlog reduces new kanji. A session already in progress keeps its plan.</p></details>'
 }
 function card(r){
  return {last_review:new Date(r[0]),due:new Date(r[1]*1000),stability:r[2]/10000,difficulty:r[3]/1000,state:r[4],reps:r[5],lapses:r[6],learning_steps:r[7],scheduled_days:r[8]}
 }
 function recall(c,k,now=Date.now()){
  const r=row(c,k)
  return r?Math.round(model().retrievability(card(r),new Date(Math.max(now,r[0])),false)*100):null
 }
 function rate(c,k,rating,now=Date.now(),prior=row(c,k),legacy=!k?s.kanji?.[c]:null){
  const old=prior?card(prior):HibiFSRS.createEmptyCard(new Date(now))
  if(!prior&&legacy?.level&&legacy.at<now){
   Object.assign(old,{last_review:new Date(legacy.at),due:new Date(legacy.next),state:2,reps:legacy.level,
    stability:Math.max(.1,(legacy.next-legacy.at)/DAY),difficulty:5,lapses:legacy.lapses||0,scheduled_days:Math.max(1,Math.round((legacy.next-legacy.at)/DAY))})
  }
  const at=Math.max(now,(row(c,k)?.[0]||0)+1)
  const next=model().next(old,new Date(at),rating).card
  // Extra practice must never postpone a pending review.
  const pending=legacy?.next??(prior?prior[1]*1000:0)
  const due=pending>now?Math.min(pending,+next.due):+next.due
  const data=[at,Math.ceil(due/1000),Math.round(next.stability*10000),Math.round(next.difficulty*1000),next.state,next.reps,next.lapses,next.learning_steps,next.scheduled_days,(prior?.[9]||0)+(rating>=3?1:0)]
  ;(s.memory??={})[k+c]=data
  return due
 }
 const due=(c,k)=>k?(row(c,k)?.[1]??Infinity)*1000:s.kanji?.[c]?.next??Infinity
 function pending(chars){
  const now=Date.now(),tasks=[]
  for(const c of chars)for(let k=0;k<4;k++){
   const time=due(c,k)
   if(time<=now)tasks.push({c,k,time,confidence:recall(c,k,now)??0})
  }
  return tasks.sort((a,b)=>(a.time-b.time)/DAY+(a.confidence-b.confidence)/100)
 }
 function panel(c){
  return '<div class="kMaster"><h3>Skill practice</h3><div class="kLevels">'+names.map((name,k)=>{
   const r=row(c,k),when=due(c,k)
   const status=when<=Date.now()?'Due now':Number.isFinite(when)?'Due '+new Date(when).toLocaleDateString():'Start'
   const stats=r?Math.round(100*r[9]/r[5])+'% correct · '+recall(c,k)+'% recall estimate':''
   const more=r?'Stability '+(r[2]/10000).toFixed(1)+' d · Difficulty '+(r[3]/1000).toFixed(1)+'/10':''
   return btn('<b>'+name+'</b><br>'+status+'<br><small>'+stats+(more?'<br>'+more:'')+'</small>','K.practice('+k+')')
  }).join('')+'</div></div>'
 }
 return {row,rate,recall,options,settings,limit,due,pending,panel,names}
})()

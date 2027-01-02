// Compare pen paths in KanjiVG's 109-unit square. Arc-length samples ignore pen speed.
window.Handwriting=(()=>{
 const count=24
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
 function sample(length,point){
  const points=Array.from({length:count+1},(_,i)=>point(length*i/count))
  return {points,length}
 }
 function measured(raw){
  const points=[raw[0]],offsets=[0]
  for(let i=1;i<raw.length;i++){
   const gap=distance(points.at(-1),raw[i])
   if(gap<1.1&&i<raw.length-1||!gap)continue
   points.push(raw[i])
   offsets.push(offsets.at(-1)+gap)
  }
  let j=1
  return sample(offsets.at(-1),d=>{
   if(!d)return points[0]
   while(j<points.length-1&&offsets[j]<d)j++
   const a=points[j-1],b=points[j],t=(d-offsets[j-1])/(offsets[j]-offsets[j-1])
   return {x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)}
  })
 }
 function compare(ink,model,reverse=false){
  const deltas=ink.points.map((p,i)=>{
   const q=model.points[reverse?count-i:i]
   return {x:q.x-p.x,y:q.y-p.y}
  })
  const mean=f=>deltas.reduce((n,p)=>n+f(p),0)/deltas.length
  const center={x:mean(p=>p.x),y:mean(p=>p.y)}
  const shape=mean(p=>distance(p,center))
  const shift=Math.hypot(center.x,center.y)
  const end=Math.max(distance(deltas[0],center),distance(deltas[count],center))
  return {shape,shift,center,end,cost:shape+shift*.65+end*.24+Math.abs(ink.length-model.length)*.08}
 }
 function check(raw,models,i){
  if(i>=models.length)return 'Extra stroke. Undo it or try the character again.'
  const ink=measured(raw),model=models[i],fit=compare(ink,model)
  const tolerance=Math.min(6,1.8+model.length*.066)
  const reverse=compare(ink,model,true)
  let nearest=i,best=Math.min(fit.cost,reverse.cost)
  for(const [j,other] of models.entries()){
   if(j===i)continue
   const cost=Math.min(compare(ink,other).cost,compare(ink,other,true).cost)
   if(cost<best){nearest=j;best=cost}
  }
  if(nearest!==i&&best<10&&best+2.2<Math.min(fit.cost,reverse.cost)&&ink.length>models[nearest].length*.45)
   return 'Out of order. This looks like stroke '+(nearest+1)+'.'
  if(reverse.cost+1<fit.cost&&reverse.shape<tolerance*1.4)
   return 'Direction reversed. Start at the other end.'
  if(ink.length<model.length*.62)return 'Too short. Continue farther before lifting your pen.'
  if(ink.length>model.length*1.55)return 'Too long. Check where to lift your pen.'
  if(fit.shape>tolerance||fit.end>tolerance*2.3)return 'Shape differs. Follow the guide from the dot through each turn.'
  if(fit.shift>Math.min(12,6+model.length*.09)){
   const {x,y}=fit.center
   return 'Move this stroke '+(Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up')+'.'
  }
  return ''
 }
 // Each bit represents a separate skill. Keep five attempts without retaining pen coordinates.
 const skills=['stroke count','stroke order','direction','stroke shape','placement','proportions','spacing','component position']
 function assess(history,models,parts=[]){
  const matched=history.filter(h=>!h.issue).length
  const total=Math.max(models.length,history.length)
  let errors=history.length===models.length?0:1,tip=''
  for(const {issue} of history){
   if(issue)errors|=issue.startsWith('Extra')?1:issue.startsWith('Out of')?2:issue.startsWith('Direction')?4:issue.startsWith('Move')?16:8
  }
  // Relative geometry is meaningful only when the corresponding strokes are present.
  if(!(errors&3)&&models.length>1){
   const actual=history.map(h=>measured(h.points))
   function bounds(paths,ids){
    const points=ids.flatMap(i=>paths[i].points)
    const span=axis=>{
     const a=points.map(p=>p[axis]),lo=Math.min(...a),hi=Math.max(...a)
     return {size:hi-lo,mid:(lo+hi)/2}
    }
    return [span('x'),span('y')]
   }
   const ids=models.map((_,i)=>i)
   const original=bounds(models,ids),drawn=bounds(actual,ids)
   const scale=original.map(({size},i)=>drawn[i].size/Math.max(1,size))
   if(original.every(p=>p.size>20)&&Math.abs(scale[0]-scale[1])>.24){
    errors|=32
    tip=scale[0]>scale[1]?'Make the character narrower or taller.':'Make the character wider or shorter.'
   }
   const groups=parts.map(([key,ids])=>({key,ids,model:bounds(models,ids),ink:bounds(actual,ids)}))
   for(const [i,a] of groups.entries())for(const b of groups.slice(i+1)){
    for(const axis of [0,1]){
     const expected=b.model[axis].mid-a.model[axis].mid
     const pair=a.key&&b.key&&a.ids.length>1&&b.ids.length>1
     if(Math.abs(expected)<14){
      const offset=b.ink[axis].mid-a.ink[axis].mid-expected
      if(pair&&Math.abs(offset)>10){
       errors|=128
       tip='Move the '+b.key+' part starting at stroke '+(b.ids[0]+1)+' '+(axis?offset>0?'up':'down':offset>0?'left':'right')+'.'
      }
      continue
     }
     const change=(b.ink[axis].mid-a.ink[axis].mid-expected)*Math.sign(expected)
     if(Math.abs(change)<Math.max(8,Math.abs(expected)*.24))continue
     errors|=pair?128:64
     const what=pair?a.key+' and '+b.key:'strokes '+(a.ids[0]+1)+' and '+(b.ids[0]+1)
     const hint='Move '+what+(change>0?' closer together':' farther apart')+(axis?' vertically.':' horizontally.')
     if(!tip||pair)tip=hint
    }
   }
  }
  // Do not penalize the same displaced strokes twice.
  const score=Math.min(Math.round(100*matched/total),tip?90:100)
  return {matched,total,score,errors,tip}
 }
 function attach(board,names,trace,parts,blind=false){
  const assisted=trace==='fade'
  const guide=assisted?board.querySelector('svg'):null
  if(guide){
   guide.style.opacity='.21'
   guide.animate?.([{opacity:.21},{opacity:.21,offset:.16},{opacity:0}],{duration:11000,fill:'forwards'})
  }
  const canvas=board.querySelector('canvas'),ctx=canvas.getContext('2d')
  const models=Array.from(board.querySelectorAll('path'),p=>sample(p.getTotalLength(),d=>p.getPointAtLength(d)))
  const feedback=$('kFeedback'),history=[]
  const penOnly=$('kPenOnly')
  if(penOnly){
   try{penOnly.checked=localStorage.hibiPenOnly==='1'}catch{}
   penOnly.onchange=()=>{
    try{localStorage.hibiPenOnly=penOnly.checked?'1':'0'}catch{}
   }
  }
  let active=null,hint=null,finished=false
  ctx.scale(canvas.width/109,canvas.height/109)
  ctx.lineCap=ctx.lineJoin='round'
  function line(points,color,width){
   ctx.beginPath()
   ctx.moveTo(points[0].x,points[0].y)
   for(const p of points)ctx.lineTo(p.x,p.y)
   ctx.strokeStyle=color
   ctx.lineWidth=width
   ctx.stroke()
  }
  function paint(){
   ctx.clearRect(0,0,109,109)
   for(const entry of history)line(entry.points,entry.issue&&(!blind||finished)?'#ba4329':'#106252',2.4)
   if(active)line(active.points,'#173f38',2.4)
   if(models[hint]){
    const {points}=models[hint]
    ctx.setLineDash([2,2])
    line(points,'#354fc4',1.6)
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.arc(points[0].x,points[0].y,2.2,0,Math.PI*2)
    ctx.fillStyle='#354fc4'
    ctx.fill()
    if(trace===true){
     const p=points[14],q=points[10],a=Math.atan2(p.y-q.y,p.x-q.x)
     const wing=side=>({x:p.x-3*Math.cos(a+side),y:p.y-3*Math.sin(a+side)})
     line([wing(.65),p,wing(-.65)],'#354fc4',1.25)
    }
   }
  }
  function update(){
   const n=history.length,total=models.length,missing=total-n
   if(blind&&!finished){
    feedback.textContent=n+' strokes drawn · Feedback after checking'
    $('kUndo').disabled=!n
    paint()
    return
   }
   const good=history.filter(h=>!h.issue).length
   const issues=history.map((h,i)=>h.issue?i:-1).filter(i=>i>=0)
   const first=issues[0]??n
   hint=first<total&&(trace===true||issues.length||finished)?first:null
   const msg=issues.map(i=>'<div>Stroke '+(i+1)+' · '+history[i].issue+(names[i]?' Expected '+names[i]+'.':'')+'</div>').join('')
   feedback.innerHTML='<b>'+good+' / '+total+' strokes matched</b> · '+
    (missing<0?-missing+' extra':missing===0?issues.length?'Check the highlighted strokes.':'Shape and order match!':
     finished?missing+' missing':n&&!history.at(-1).issue?'Stroke '+n+' looks good.':'Lift your pen after each stroke.')+
    msg+(hint!==null?'<div>Start stroke '+(hint+1)+' at the blue dot · '+names[hint]+'</div>':'')
   $('kUndo').disabled=!n
   paint()
  }
  function add(e){
   const box=canvas.getBoundingClientRect()
   const p={x:(e.clientX-box.left)*109/box.width,y:(e.clientY-box.top)*109/box.height}
   if(!active.points.length||distance(p,active.points.at(-1))>.25)active.points.push(p)
  }
  canvas.onpointerdown=e=>{
   if(penOnly?.checked&&e.pointerType==='touch')return
   if(active||finished||e.button!==0)return
   canvas.setPointerCapture(e.pointerId)
   active={id:e.pointerId,points:[]}
   add(e)
   paint()
  }
  canvas.onpointermove=e=>{
   if(active?.id!==e.pointerId)return
   for(const p of e.getCoalescedEvents?.()||[])add(p)
   add(e)
   paint()
  }
  canvas.onpointerup=e=>{
   if(active?.id!==e.pointerId)return
   add(e)
   const points=active.points
   active=null
   if(measured(points).length>=1.5)history.push({points,issue:check(points,models,history.length)})
   update()
  }
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{
   if(active?.id===e.pointerId){active=null;paint()}
  }
  $('kUndo').onclick=()=>{if(!active){history.pop();update()}}
  update()
  return ()=>{
   finished=true
   if(penOnly)penOnly.disabled=true
   active=null
   if(!history.length){feedback.textContent='Paper practice · compare your work with the guide.';return}
   update()
   if(trace)return
   const result=assess(history,models,parts)
   if(result.tip)feedback.innerHTML='<b>'+result.tip+'</b> '+feedback.innerHTML.replace('Shape and order match!','Check the balance.')
   return result
  }
 }
 return {attach,check,measured,assess,skills}
})()


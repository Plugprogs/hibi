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
 function attach(board,names,trace){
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
   for(const entry of history)line(entry.points,entry.issue?'#ba4329':'#106252',2.4)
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
   }
  }
  function update(){
   const n=history.length,total=models.length,missing=total-n
   const good=history.filter(h=>!h.issue).length
   const issues=history.map((h,i)=>h.issue?i:-1).filter(i=>i>=0)
   const first=issues[0]??n
   hint=first<total&&(trace||issues.length||finished)?first:null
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
   const matched=history.filter(h=>!h.issue).length
   const total=Math.max(models.length,history.length)
   return {matched,total,score:Math.round(100*matched/total)}
  }
 }
 return {attach,check,measured}
})()


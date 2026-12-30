const trainingKey='fieldbook-training-v1'
let planData=null,historyLog=[],run=null,ticking,tabDay=0
const tracks=['Mixed practice','Saved topics',...new Set(topics.map(t=>t.group))]
const profiles={
 'Backend systems':i=>i>=48||[25,26,27,40,41,42].includes(i),
 'Coding interview mix':i=>i<23,
 'Object-oriented design':i=>i>=28&&i<=36||i>=43&&i<=51
}
tracks.push(...Object.keys(profiles))
const dates=(time,offset)=>{const day=new Date(time);day.setDate(day.getDate()+offset);return day}
function dateText(day){return day.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}
function initTraining(){
 try{
 const data=JSON.parse(localStorage.getItem(trainingKey)||'{}')
 const p=data.plan
 if(p&&Number.isInteger(p.created)&&tracks[p.track]&&[10,20,30].includes(p.minutes)&&Array.isArray(p.days)&&[3,7,14].includes(p.days.length)&&p.days.every(day=>Array.isArray(day)&&day.every(t=>ids.includes(t.id)&&typeof t.done==='boolean')))planData=p
 if(Array.isArray(data.log))historyLog=data.log.filter(h=>Number.isInteger(h.when)&&Number.isInteger(h.good)&&Number.isInteger(h.total)&&tracks[h.track]).slice(0,8)
 }catch{}
}
function saveTraining(){
 try{localStorage.setItem(trainingKey,JSON.stringify({plan:planData,log:historyLog}))}
 catch{temporary=true;statusBar()}
}
function priority(i){
 const r=item(i)
 if(r.grade>=0&&r.due<=Date.now())return 0
 if(r.grade===0||r.grade===1)return 1
 if(r.saved)return 2
 return r.grade<0?3:4
}
function pool(track){
 if(profiles[tracks[track]])return ids.filter(profiles[tracks[track]])
 return ids.filter(i=>track===0||(track===1?item(i).saved:topics[i].group===tracks[track]))
}
function order(track){
 const tie=new Map(ids.map(id=>[id,Math.random()]))
 return pool(track).sort((a,b)=>priority(a)-priority(b)||(priority(a)===0?item(a).due-item(b).due:0)||tie.get(a)-tie.get(b))
}
function pickTrack(){
 return '<label>Focus<select id="track">'+tracks.map((g,i)=>'<option value="'+i+'">'+esc(g)+'</option>').join('')+'</select></label>'
}
function trainPanel(title,html){
 stopReading()
 present(title,'<div class="training">'+html+'</div>')
}
function mockSetup(){
 trainPanel('Mock interview',pickTrack()+
 '<label>Questions<select id="countQ"><option>3</option><option selected>5</option><option>8</option></select></label><label>Time per question<select id="limitQ"><option value="60">1 minute</option><option value="120" selected>2 minutes</option><option value="300">5 minutes</option><option value="0">Untimed</option></select></label>'+
 '<p>Answer aloud or jot down points. Each round includes a follow-up. Compare your answer with the model, then rate yourself to update Review.</p><small>Due topics come first, then weaker and saved topics. Ties are shuffled. Notes stay in this tab until you finish or end the mock.</small><p role="status" id="sizeQ"></p><button class="primary" id="startQ">Start interview →</button>'+
 (historyLog.length?'<h3>Recent interviews</h3>'+historyLog.map(h=>'<p>'+dateText(new Date(h.when))+' · '+esc(tracks[h.track])+'<br>'+h.good+' of '+h.total+' rated Good or Easy</p>').join(''):''))
 function size(){
 const n=Math.min(pool(+$('#track').value).length,+$('#countQ').value)
 $('#sizeQ').textContent=n?n+' distinct questions in this round.':'Save a topic first or choose another focus.'
 $('#startQ').disabled=!n
 }
 $('#track').onchange=$('#countQ').onchange=size;size()
 $('#startQ').onclick=()=>{
 const track=+$('#track').value,seconds=+$('#limitQ').value
 run={track,seconds,queue:order(track).slice(0,+$('#countQ').value),results:[],note:'',stage:0,remaining:seconds}
 round()
 }
}
function stopClock(){
 clearInterval(ticking)
 if(run&&run.end){run.remaining=Math.max(0,Math.ceil((run.end-Date.now())/1000));run.end=0}
}
panel.addEventListener('close',()=>{if(!panel.open){stopClock();if($('#readQ'))stopReading()}})
function clockText(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function round(){
 stopClock()
 const r=run,n=r.results.length,id=r.queue[n],t=topics[id]
 const prompt='<b>Question '+(n+1)+' of '+r.queue.length+'</b><h2>'+esc(t.prompt)+'</h2>'
 const follow='<b>Follow-up</b><p>'+esc(t.q)+'</p>'
 const answer=r.stage===2
 trainPanel('Mock interview','<div class="flex"><small>'+esc(t.group)+'</small><output id="timerQ"></output></div>'+prompt+(r.stage?follow:'')+
 (answer?'<details><summary>Your notes</summary><p class="notes">'+esc(r.note||'No notes recorded.')+'</p></details><section class="rule"><b>'+esc(t.title)+'</b><p>'+esc(t.solution)+'</p><b>Follow-up answer</b><p>'+esc(t.answer)+'</p></section><p>'+esc(t.trap)+'</p><small>Again if you missed the approach, Hard if you needed a hint, Good for a correct explanation, Easy if you also defended the trade-off.</small><div class="grades">'+levels.map((g,i)=>'<button data-score="'+i+'">'+g+'</button>').join('')+'</div>':
 '<label>Optional notes<textarea id="notesQ" rows="4" placeholder="Assumptions, approach, trade-offs…"></textarea></label><button class="primary" id="stageQ">'+(r.stage?'Compare answers':'Ask follow-up →')+'</button>')+
 '<details><summary>End this mock</summary><p>Completed ratings stay in Review. Unfinished notes will be discarded.</p><button id="endQ">End and discard notes</button></details>')
 if(ready){
 const voice=document.createElement('button')
 voice.id='readQ'
 voice.textContent=answer?'▶ Read feedback':'▶ Read prompt'
 $('#studyBody h2').after(voice)
 voice.onclick=()=>{
 if(speaking){stopReading();return}
 stopReading()
 lines=[t.prompt,...(r.stage?[t.q]:[]),...(answer?[t.solution,t.answer]:[])].flatMap(p=>p.match(/.{1,150}(?:\s|$)/g)||[p])
 speakLine()
 }
 }
 $('#endQ').onclick=()=>{stopClock();run=null;mockSetup()}
 if(answer){
 $('#timerQ').textContent=r.seconds?clockText(r.seconds-r.remaining)+' used':'Self-check'
 list('[data-score]').forEach(b=>b.onclick=()=>{
 const grade=+b.dataset.score
 applyGrade(id,grade);r.results.push({id,grade})
 r.note='';r.stage=0;r.remaining=r.seconds
 if(r.results.length===r.queue.length)finishMock(r)
 else round()
 })
 }else{
 const notes=$('#notesQ')
 notes.value=r.note;notes.oninput=()=>{r.note=notes.value}
 $('#stageQ').onclick=()=>{r.stage++;round()}
 if(r.seconds){
 r.end=Date.now()+r.remaining*1000
 const tick=()=>{
 const left=Math.ceil((r.end-Date.now())/1000)
 $('#timerQ').textContent=left>0?clockText(left)+' left':'Time up · finish your answer'
 if(left<=0)stopClock()
 }
 ticking=setInterval(tick,500);tick()
 }else $('#timerQ').textContent='Untimed'
 }
}
function finishMock(r){
 run=null
 const good=r.results.filter(x=>x.grade>=2).length
 historyLog.unshift({when:Date.now(),good,total:r.results.length,track:r.track})
 historyLog=historyLog.slice(0,8);saveTraining()
 trainPanel('Interview recap','<h2>'+good+' of '+r.results.length+' rated Good or Easy</h2><p>Self-assessment · ratings saved to Review. Open a topic to revisit your reasoning.</p>'+
 r.results.sort((a,b)=>a.grade-b.grade).map(x=>'<button class="route" data-recap="'+x.id+'">'+esc(topics[x.id].title)+' <span>'+levels[x.grade]+'</span></button>').join('')+
 '<div class="actions"><button id="newMock">New mock</button><button id="makePlan">Plan revision</button></div>')
 list('[data-recap]').forEach(b=>b.onclick=()=>jumpTopic(+b.dataset.recap,1))
 $('#newMock').onclick=mockSetup
 $('#makePlan').onclick=()=>planSetup(0)
}
$('#mock').onclick=()=>run?round():mockSetup()
function makePlan(track,days,minutes){
 const ranked=order(track)
 if(!ranked.length)return null
 const daysList=[],last=new Map(),reason=['Due','Needs practice','Saved','New','Refresh']
 for(let d=0;d<days;d++){
 const tasks=[],available=ranked.filter(i=>!last.has(i)||last.get(i)<d)
 const revisit=available.filter(i=>last.has(i)&&d-last.get(i)>=(item(i).grade<2&&item(i).grade>=0?1:3))
 revisit.sort((a,b)=>last.get(a)-last.get(b))
 const fresh=available.filter(i=>!last.has(i))
 const choices=[...revisit.slice(0,Math.floor(minutes/10)),...fresh,...revisit,...available.slice().sort((a,b)=>last.get(a)-last.get(b))]
 for(const id of new Set(choices)){
 if(tasks.length>=minutes/5)break
 tasks.push({id,done:false,reason:last.has(id)?'Recall':reason[priority(id)]})
 last.set(id,d)
 }
 daysList.push(tasks)
 }
 return {track,days:daysList,minutes,created:Date.now()}
}
function planSetup(track=0){
 trainPanel('Build revision plan',pickTrack()+'<label>Duration<select id="daysP"><option>3 days</option><option selected>7 days</option><option>14 days</option></select></label><label>Daily time budget<select id="minutesP"><option>10 minutes</option><option selected>20 minutes</option><option>30 minutes</option></select></label><p>Allow five minutes per topic. Due and low-confidence items lead the queue. Later days mix spaced recall with new material. Small sections may take less time.</p><small>Plans and mock summaries stay on this browser. Only ratings and bookmarks transfer with Review exports.</small><p id="planHint" role="status"></p><button id="buildP" class="primary">'+(planData?'Replace current plan':'Create plan')+'</button>'+(planData?'<button id="cancelP">Keep current plan</button>':''))
 $('#track').value=track
 $('#track').onchange=()=>{
 const n=pool(+$('#track').value).length
 $('#planHint').textContent=n?n+' topics available'+(planData?' · replacing clears plan checkmarks only.':'.'):'Save topics first or choose another focus.'
 $('#buildP').disabled=!n
 }
 $('#track').onchange()
 if(planData)$('#cancelP').onclick=()=>showPlan(tabDay)
 $('#buildP').onclick=()=>{
 planData=makePlan(+$('#track').value,parseInt($('#daysP').value),parseInt($('#minutesP').value))
 saveTraining();showPlan(0)
 }
}
function showPlan(chosen){
 const p=planData
 if(!p)return planSetup()
 const today=new Date().toDateString()
 const current=p.days.findIndex((_,i)=>dates(p.created,i).toDateString()===today)
 tabDay=chosen??(current<0?p.days.length-1:current)
 const all=p.days.flat(),tasks=p.days[tabDay],complete=all.filter(v=>v.done).length
 trainPanel('Revision plan','<b>'+esc(tracks[p.track])+'</b><p>'+complete+' / '+all.length+' tasks complete</p><progress max="'+all.length+'" value="'+complete+'"></progress><label>Study day<select id="dayP">'+p.days.map((day,i)=>'<option value="'+i+'">Day '+(i+1)+' · '+dateText(dates(p.created,i))+(current===i?' · Today':'')+' · '+day.filter(t=>t.done).length+'/'+day.length+'</option>').join('')+'</select></label><p>'+tasks.filter(t=>!t.done).length*5+' minutes left · check off each task after practice.</p>'+
 tasks.map((task,i)=>'<div class="task"><input type="checkbox" aria-label="Complete '+esc(topics[task.id].title)+'" '+(task.done?'checked':'')+'><button data-task="'+i+'">'+esc(topics[task.id].title)+'<small>'+esc(String(task.reason||'Study'))+' · '+(task.reason==='New'?'Deep Dive':'Interview')+'</small></button></div>').join('')+
 '<div class="actions"><button id="editP">Change plan</button><button id="nextP" '+(tabDay===p.days.length-1?'disabled':'')+'>Next day →</button></div>')
 $('#dayP').value=tabDay
 $('#dayP').onchange=e=>showPlan(+e.target.value)
 list('.task input').forEach((el,i)=>el.onchange=()=>{tasks[i].done=el.checked;saveTraining();showPlan(tabDay)})
 list('[data-task]').forEach((el,i)=>el.onclick=()=>{const task=tasks[i];pinnedDay=true;jumpTopic(task.id,task.reason==='New'?1:2)})
 $('#editP').onclick=()=>planSetup(p.track)
 $('#nextP').onclick=()=>showPlan(tabDay+1)
}
let pinnedDay=false
$('#plan').onclick=()=>showPlan(pinnedDay?tabDay:undefined)
initTraining()

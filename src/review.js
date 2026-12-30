const storeKey='interview-fieldbook-v1', levels=['Again','Hard','Good','Easy']
let records={},temporary=false,undo=null
const ids=topics.map((_,i)=>i)
function valid(raw){
 const parsed=JSON.parse(raw)
 if(parsed?.version!==1||!Array.isArray(parsed.items)||parsed.items.length>topics.length)throw Error()
 const out={}
 for(const item of parsed.items){
 const {id,saved,grade,due,updated}=item
 if(!ids.includes(id)||out[id]||typeof saved!=='boolean'||!Number.isInteger(grade)||grade< -1||grade>3||![due,updated].every(v=>Number.isSafeInteger(v)&&v>=0&&v<1e14))throw Error()
 out[id]={id,saved,grade,due,updated}
 }
 return out
}
function pack(){return JSON.stringify({version:1,items:Object.values(records)})}
try{const raw=localStorage.getItem(storeKey);if(raw)records=valid(raw)}catch{temporary=true}
function item(id){return records[id]||{id,saved:false,due:0,grade:-1,updated:0}}
function dueNow(){return ids.filter(i=>item(i).grade>=0&&item(i).due<=Date.now()).sort((a,b)=>item(a).due-item(b).due)}
function dueLabel(r){
 if(r.grade<0)return 'Unrated'
 return levels[r.grade]+' · '+(r.due<=Date.now()?'Due now':new Date(r.due).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))
}
function persist(){
 try{if(!temporary)localStorage.setItem(storeKey,pack())}catch{temporary=true}
 statusBar()
}
function statusBar(){
 const saved=item(index).saved
 $('#save').textContent=saved?'★ Saved':'☆ Save'
 $('#save').setAttribute('aria-pressed',saved)
 $('#reviews').textContent='Review '+dueNow().length
 $('#warning').textContent=temporary?'Storage unavailable. Export before leaving this page.':''
}
$('#save').onclick=()=>{
 const r=item(index)
 records[index]={...r,saved:!r.saved,updated:Date.now()}
 persist()
}
function applyGrade(id,g){
 const when=new Date()
 if(g===0)when.setTime(when.getTime()+600000)
 else when.setDate(when.getDate()+[0,1,3,7][g])
 undo={...item(id)}
 records[id]={...undo,grade:g,due:when.getTime(),updated:Date.now()}
 persist();rating()
}
function rating(){
 const r=item(index)
 const up=dueNow().find(i=>i!==index)
 $('#rating').innerHTML='<b>How well did you recall it?</b><div class="grades">'+levels.map((name,i)=>'<button data-grade="'+i+'" aria-pressed="'+(i===r.grade)+'">'+name+'<small>'+['10 min','1 day','3 days','7 days'][i]+'</small></button>').join('')+'</div><div role="status">'+dueLabel(r)+'</div>'+(undo?.id===index?'<button id="undo">Undo rating</button>':'')+(up!==undefined?'<button id="nextDue">Next due →</button>':'')
 list('[data-grade]').forEach((b,g)=>b.onclick=()=>{
 applyGrade(index,g)
 })
 if($('#undo'))$('#undo').onclick=()=>{
 records[index]={...undo,saved:item(index).saved,updated:Date.now()}
 undo=null;persist();rating()
 }
 if($('#nextDue'))$('#nextDue').onclick=()=>{mode=2;go(up)}
}
function dashboard(view='due'){
 const due=dueNow(),saved=ids.filter(i=>item(i).saved),rated=ids.filter(i=>item(i).grade>=0)
 const sets={due,saved,weak:rated.filter(i=>item(i).grade<2),upcoming:rated.filter(i=>!due.includes(i)).sort((a,b)=>item(a).due-item(b).due)}
 const names={due:'Due now',saved:'Saved',weak:'Again / Hard',upcoming:'Scheduled'}
 const empty={due:'Nothing due right now. Rate a topic after practicing to schedule a review.',saved:'Tap ☆ Save on a topic to bookmark it.',weak:'Topics rated Again or Hard appear here.',upcoming:'No future reviews scheduled yet.'}
 const groups=[...new Set(topics.map(t=>t.group))]
 present('Your review','<p>'+rated.length+' of '+topics.length+' topics rated</p><progress max="'+topics.length+'" value="'+rated.length+'"></progress><div class="reviewTabs">'+Object.keys(sets).map(k=>'<button data-view="'+k+'" aria-pressed="'+(view===k)+'">'+names[k]+' · '+sets[k].length+'</button>').join('')+'</div><h3>'+names[view]+'</h3>'+
 (sets[view].map(i=>'<button class="route" data-review="'+i+'"><span>'+esc(topics[i].title)+'<small>'+dueLabel(item(i))+'</small></span> →</button>').join('')||'<p>'+empty[view]+'</p>')+
 '<details><summary>Confidence by section</summary>'+groups.map(g=>{
 const group=ids.filter(i=>topics[i].group===g)
 return '<p>'+esc(g)+'</p><small>'+group.filter(i=>item(i).grade>=2).length+' of '+group.length+' rated Good or Easy</small>'
 }).join('')+'</details><details><summary>Schedule & data transfer</summary><p>Again schedules 10 minutes. Hard, Good and Easy schedule 1, 3 and 7 days. Each rating replaces the previous deadline. Open Review to see what is due.</p><p>'+(temporary?'Session only. Export before closing.':'Progress stays in this browser. To move devices, export here and import the file there. The latest edit for each topic wins.')+'</p><div class="actions"><button id="export">Export JSON</button><button id="import">Import JSON</button></div><input id="file" type="file" accept=".json,application/json" hidden><p id="result" role="status"></p></details>')
 list('[data-view]').forEach(b=>b.onclick=()=>dashboard(b.dataset.view))
 list('[data-review]').forEach(b=>b.onclick=()=>jumpTopic(+b.dataset.review,view==='saved'?0:2))
 $('#export').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([pack()],{type:'application/json'}))
 a.download='interview-fieldbook-progress.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 $('#import').onclick=()=>$('#file').click()
 $('#file').onchange=async e=>{
 const f=e.target.files[0]
 if(!f)return
 try{
 if(f.size>100000)throw Error()
 const incoming=valid(await f.text())
 const changes=Object.values(incoming).filter(x=>!records[x.id]||x.updated>records[x.id].updated)
 $('#result').textContent=changes.length+' newer topic records. '
 if(changes.length){
 const apply=document.createElement('button');apply.textContent='Merge changes'
 $('#result').append(apply)
 apply.onclick=()=>{
 changes.forEach(x=>records[x.id]=x);undo=null;persist();rating();dashboard(view)
 }
 }
 }catch{$('#result').textContent='Invalid progress file. Your data is unchanged.'}
 }
}
$('#reviews').onclick=()=>dashboard()
window.addEventListener('storage',e=>{
 if(e.key!==storeKey||!e.newValue)return
 try{records=valid(e.newValue);undo=null;statusBar();rating()}catch{}
})
setInterval(()=>{statusBar()
 const selected=$('[data-view][aria-pressed="true"]')
 if(panel.open&&selected&&selected.dataset.view==='due'&&list('[data-review]').length!==dueNow().length&&!$('#studyBody details[open]'))dashboard()
},30000)

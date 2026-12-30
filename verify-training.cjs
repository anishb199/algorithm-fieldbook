const assert=require('node:assert/strict'),{JSDOM}=require('jsdom')
const html=require('fs').readFileSync('index.html','utf8')
for(const mobile of [true,false]){
 const spoken=[]
 const dom=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',beforeParse(w){
 w.scrollTo=()=>{}
 w.matchMedia=()=>({matches:mobile,addEventListener(){}})
 w.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
 w.speechSynthesis={getVoices:()=>[],speak(x){spoken.push(x.text)},cancel(){spoken.length=0}}
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))}
 w.localStorage.setItem('interview-fieldbook-v1',JSON.stringify({version:1,items:[{id:12,saved:true,grade:1,due:10,updated:10}]}))
 }})
 const w=dom.window,d=w.document,$=s=>d.querySelector(s),all=s=>Array.from(d.querySelectorAll(s)),click=s=>$(s).click()
 try{
 assert.equal(w.order(0)[0],12)
 const p=w.makePlan(0,7,20)
 assert.equal(p.days[0][0].id,12)
 for(const day of p.days)assert.equal(new Set(day.map(x=>x.id)).size,4)
 click('#mock');$('#countQ').value='3';click('#startQ')
 assert.equal($('#studyBody h2').textContent,w.eval('topics[12].prompt'))
 click('#readQ');assert.equal(spoken.length,1)
 $('#notesQ').value='Test answer';$('#notesQ').oninput()
 click('#done');assert.equal(spoken.length,0)
 click('#mock');assert.equal($('#notesQ').value,'Test answer')
 for(let i=0;i<3;i++){
 assert.equal(all('[data-score]').length,0)
 click('#stageQ');click('#stageQ')
 assert.equal(all('[data-score]').length,4)
 click('[data-score="2"]')
 }
 assert.equal(all('[data-recap]').length,3)
 assert.equal(w.item(12).saved,true)
 assert.equal(w.item(12).grade,2)
 click('#makePlan')
 const select=$('#track')
 select.value=all('#track option').find(x=>x.textContent==='Networking').value
 select.onchange()
 click('#buildP')
 assert.equal(all('.task').length,4)
 click('.task input')
 click('#done');w.initTraining();click('#plan')
 assert($('.task input').checked)
 assert.equal($('#dayP').options.length,7)
 click('#nextP');assert.equal($('#dayP').value,'1')
 for(const day of JSON.parse(w.localStorage.getItem('fieldbook-training-v1')).plan.days)
 assert(day.every(t=>t.id>=60&&t.id<=63))
 console.log('Mock, legacy bookmarks, speech, ratings and plan reload passed',mobile?'mobile':'desktop')
 }finally{w.close()}
}

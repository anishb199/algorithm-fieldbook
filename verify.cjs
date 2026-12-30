const {JSDOM}=require('jsdom'),assert=require('node:assert/strict')
const html=require('fs').readFileSync('index.html','utf8')
for(const mobile of [false,true]){
const dom=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',beforeParse(w){
w.scrollTo=()=>{}
w.matchMedia=()=>({matches:mobile,addEventListener(){}})
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.HTMLDialogElement.prototype.close=function(){this.open=false}
}})
const w=dom.window,d=w.document,$=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)],click=s=>$(s).click()
assert.equal(all('nav a').length,68)
assert.equal(all('#filter option').length,14)
let frames=0
for(let i=0;i<68;i++){
 w.history.replaceState(null,'','#topic'+i)
 w.dispatchEvent(new w.HashChangeEvent('hashchange'))
 const mode=n=>all('.modes button')[n].click()
 mode(0)
 assert.equal($('nav [aria-current]').hash,'#topic'+i)
 assert.ok($('article .rule').textContent.length>25)
 assert.ok($('article .trap').textContent.length>25)
 mode(1)
 const sel=$('article select')
 sel.selectedIndex=2;sel.onchange()
 assert.equal(all('#code pre').length,2)
 const buttons=all('footer button')
 for(let j=0;j<25;j++){
 frames++
 assert.ok($('.stage').textContent.length)
 if(buttons[3].disabled)break
 buttons[3].click()
 }
 assert.equal(buttons[2].textContent,'Replay')
 buttons[2].click()
 assert.equal(buttons[2].textContent,'Pause')
 mode(2)
 assert.equal(buttons[2].textContent,'Play')
 assert.equal($('#answer').textContent,'')
 click('#clock');click('#reveal')
 assert.ok($('#answer').textContent.length>40)
 click('#again');click('#reveal')
 assert.ok($('#answer').textContent.length>40)
 click('#again');click('#clock');mode(0)
}
assert.equal(frames,251)
$('#search').value='sliding window';$('#search').oninput()
assert.ok($('nav a[href="#topic12"]'))
console.log(mobile?'mobile':'desktop',frames,'frames, 204 views passed')

const key='interview-fieldbook-v1'
const record=()=>JSON.parse(w.localStorage.getItem(key)).items[0]
click('#save');assert(record().saved)
const now=w.Date.now()
click('[data-grade="0"]')
assert(Math.abs(record().due-now-600000)<2000)
w.Date.now=()=>now+601000
click('#reviews');assert.equal(all('[data-review]').length,1)
click('[data-view="saved"]');assert.equal(all('[data-review]').length,1)
click('#done');click('#undo');assert.equal(record().grade,-1)
for(const g of [1,2,3]){
 click('[data-grade="'+g+'"]')
 const expected=new Date()
 expected.setDate(expected.getDate()+[0,1,3,7][g])
 assert(Math.abs(record().due-expected)<3000)
}
assert.throws(()=>w.valid('{"version":1,"items":[{"id":70}]}'))
assert.equal(w.valid(w.pack())[67].grade,3)
assert.equal(w.valid(w.pack())[67].saved,true)
const routes=new Set()
click('#finder')
for(let i=0;i<15;i++){
 click('[data-route="'+i+'"]')
 const count=all('[data-route]').length
 for(let j=0;j<count;j++){
 click('[data-route="'+j+'"]')
 routes.add($('#studyBody h2').textContent)
 click('#up')
 }
 click('#up')
}
assert.equal(routes.size,68)
click('#done')
click('#templates')
assert.equal(all('#snippet option').length,74)
for(let i=0;i<74;i++){
 $('#snippet').value=i;$('#snippet').dispatchEvent(new w.Event('change'))
 for(const id of ['#java','#cs']){
 click(id)
 assert($('#source').textContent.length>25)
 assert(!$('#source').textContent.includes('~'))
 }
}
click('#done')
console.log('Review, storage, decision tree and templates passed')
w.close()
}



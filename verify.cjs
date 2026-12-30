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
assert.equal(all('nav a').length,37)
assert.equal(all('#filter option').length,8)
let frames=0
for(let i=0;i<37;i++){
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
assert.equal(frames,155)
$('#search').value='sliding window';$('#search').oninput()
assert.ok($('nav a[href="#topic12"]'))
console.log(mobile?'mobile':'desktop',frames,'frames, 111 views passed')
w.close()
}

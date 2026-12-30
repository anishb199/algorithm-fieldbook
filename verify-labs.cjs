const {JSDOM}=require('jsdom'),assert=require('node:assert/strict')
const html=require('fs').readFileSync('index.html','utf8')
const speech=[]
const dom=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',beforeParse(w){
 w.scrollTo=()=>{}
 w.matchMedia=()=>({matches:true,addEventListener(){}})
 w.SpeechSynthesisUtterance=class {constructor(text){this.text=text}}
 w.speechSynthesis={getVoices:()=>[],speak(u){speech.push(u)},cancel(){speech.length=0}}
}})
const w=dom.window,d=w.document,$=s=>d.querySelector(s),all=s=>[...d.querySelectorAll(s)]
function topic(i){w.history.replaceState(null,'','#topic'+i);w.dispatchEvent(new w.HashChangeEvent('hashchange'))}
function click(s,n=0){all(s)[n].click()}
try{
for(let i=28;i<33;i++){
 topic(i);click('#lab button',[0,1,1,0,1][i-28])
 assert.match($('#lab [role=status]').textContent,/Good choice/)
}
for(let i=48;i<52;i++){
 topic(i)
 assert.equal(all('.entity').length,3)
 click('.entity',2)
 assert.equal(all('.entity')[2].getAttribute('aria-pressed'),'true')
 click('.views button',1)
 for(let j=0;j<3;j++)click('#later')
 assert($('#later').disabled)
 click('.views button',2)
 for(const event of [[0,1,0,2],[0,2,2,1],[0,0,1,2,1,3],[0,0,0,1,0]][i-48])click('.events button',event)
 assert.match($('#diagram [aria-live]').textContent,[/Rejected/,/Busy/,/Delivery confirmed/,/Allowed/][i-48])
 click('.events button',all('.events button').length-1)
}
click('#listen')
assert.equal(speech.length,1)
click('#listen');assert.equal(speech.length,0)
click('#listen');assert.equal(speech.length,1)
topic(0);assert.equal(speech.length,0)
click('.modes button',2)
assert.equal(w.spokenText().join(' ').trim(),'Growth rates You scan n items, then half as many, until one remains. What is the tight bound?')
click('#reveal');assert(w.spokenText().join(' ').includes('geometric'))
click('#listen');click('#silence');assert.equal(speech.length,0)
console.log('SOLID, UML, simulations and speech control logic passed')
}finally{w.close()}

const {JSDOM}=require('jsdom'),assert=require('node:assert/strict')
const html=require('fs').readFileSync('index.html','utf8')
function session(){
 return new JSDOM(html,{url:'https://example.org',runScripts:'dangerously',beforeParse(w){
 w.scrollTo=()=>{}
 w.matchMedia=()=>({matches:true,addEventListener(){}})
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
 w.HTMLDialogElement.prototype.close=function(){this.open=false}
 }}).window
}
async function run(){
 const a=session(),b=session()
 try{
 a.document.querySelector('#save').click()
 a.document.querySelector('[data-grade="2"]').click()
 const backup=a.pack()
 b.document.querySelector('#reviews').click()
 const load=async text=>b.document.querySelector('#file').onchange({target:{files:[{size:text.length,text:async()=>text}]}})
 await load('bad data')
 assert.equal(b.valid(b.pack())[0],undefined)
 await load(backup)
 assert.equal(b.valid(b.pack())[0],undefined)
 b.document.querySelector('#result button').click()
 assert.deepEqual(JSON.parse(b.pack()),JSON.parse(backup))
 b.document.querySelector('#save').click()
 await load(backup)
 assert.equal(b.document.querySelector('#result button'),null)
 assert.equal(b.valid(b.pack())[0].saved,false)
 console.log('Transfer round trip, invalid input and stale record checks passed')
 }finally{a.close();b.close()}
}
run()


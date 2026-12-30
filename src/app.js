const $=s=>document.querySelector(s), list=s=>[...document.querySelectorAll(s)]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const num=n=>String(n+1).padStart(2,'0')
const mobile=matchMedia('(max-width: 850px)'), drawer=$('#drawer'),rail=$('aside')
let index=0,mode=0,lang=0,cleanup=()=>{}
function layout(){
 if(drawer.open)drawer.close()
 if(mobile.matches)drawer.append(rail)
 else $('main').before(rail)
}
layout()
mobile.addEventListener('change',layout)
const query=$('#search')
const filter=$('#filter')
for(const group of new Set(topics.map(t=>t.group)))filter.add(new Option(group,group))
filter.onchange=()=>{library();rail.scrollTop=0}
function library(){
 const q=query.value.toLowerCase().trim()
 let last='',html='',total=0
 topics.forEach((t,i)=>{
 if(filter.value&&t.group!==filter.value)return
 if(q&&!([t.group,t.title,t.alias,t.cue,t.rule,t.trap,t.desc,t.prompt,...t.code].join(' ').toLowerCase().includes(q)))return
 if(t.group!==last){html+='<h3>'+esc(t.group)+'</h3>';last=t.group}
 html+='<a href="#topic'+i+'" '+(index===i?'aria-current="page"':'')+'><span>'+num(i)+'</span>'+esc(t.title)+'</a>'
 total++
 })
 $('nav').innerHTML=html
 $('#matches').textContent=total?total+(total===1?' topic':' topics'):'No matches. Try a shorter term.'
}
query.oninput=library
$('#open').onclick=()=>{
 drawer.showModal()
 $('#close').focus({preventScroll:true})
 rail.scrollTop=0
}
$('#close').onclick=()=>drawer.close()
drawer.onclick=e=>{if(e.target===drawer)drawer.close()}
$('nav').onclick=e=>{
 const link=e.target.closest('a')
 if(!link)return
 e.preventDefault()
 if(drawer.open){drawer.close();query.value='';filter.value=''}
 go(+link.hash.slice(6))
}
function go(n){
 if(n<0||n>=topics.length)return
 if(location.hash==='#topic'+n)page()
 else location.hash='topic'+n
}
$('#prev').onclick=()=>go(index-1)
$('#next').onclick=()=>go(index+1)
function page(){
 const n=Number(location.hash.match(/^#topic(\d+)$/)?.[1]||0)
 index=topics[n]?n:0
 const t=topics[index]
 document.title=t.title+' · Interview Fieldbook'
 $('#domain').textContent=t.group
 $('#number').textContent='TOPIC '+num(index)
 $('#position').textContent=num(index)+' / '+topics.length
 $('h1').textContent=t.title
 $('#prev').disabled=!index
 $('#next').disabled=index===topics.length-1
 $('#checklist').open=false
 $('#references').innerHTML='Further reading · '+t.refs.map(([label,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join(' · ')
 library()
 const active=$('nav [aria-current]')
 if(!mobile.matches&&active){
 const y=active.getBoundingClientRect().top
 if(y<220||y>innerHeight-60)rail.scrollTop+=y-innerHeight/2
 }
 display()
 $('h1').focus({preventScroll:true})
}
window.addEventListener('hashchange',page)
list('.modes button').forEach((b,i)=>b.onclick=()=>{mode=i;display()})
function display(){
 stopReading();cleanup();cleanup=()=>{}
 window.scrollTo(0,0)
 statusBar();practice();rating()
 const t=topics[index],a=$('article')
 list('.modes button').forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
 if(mode===0){
 a.innerHTML='<section class="lead"><b>When to use it</b><p>'+esc(t.cue)+'</p><div class="cost">'+esc(t.cost)+'</div></section>'+
 '<section class="rule"><b>Decision rule</b><p>'+esc(t.rule)+'</p></section>'+
 '<section class="trap"><b>Watch for</b><p>'+esc(t.trap)+'</p></section>'+
 '<details><summary>Try a follow-up</summary><p>'+esc(t.q)+'</p><details><summary>Show answer</summary><p>'+esc(t.answer)+'</p></details></details>'
 }else if(mode===1){
 a.innerHTML='<p>'+esc(t.desc)+'</p><div class="cost">'+esc(t.cost)+'</div><div id="trace"></div><section><div class="flex"><b>Implementation</b><select aria-label="Code language"><option>C#</option><option>Java</option><option>Compare</option></select></div><div id="code"></div><b>Check your result</b><p>Each expression should return true.</p><pre>'+esc([t.test,t.edge].filter(Boolean).join('\n\n'))+'</pre><small>Tested with .NET 10 and JDK 21. Methods belong inside Guide. Use System and System.Collections.Generic in C# or java.util.* in Java.</small></section>'
 if(t.sql)$('#trace').insertAdjacentHTML('beforebegin','<section><b>PostgreSQL example</b><pre>'+esc(t.sql)+'</pre><small>Illustrative schema. The code below models the core rule in memory.</small></section>')
 cleanup=mountTrace($('#trace'),t.lesson)
 const select=document.querySelector('article select')
 select.selectedIndex=lang
 select.onchange=()=>{
 lang=select.selectedIndex
 $('#code').innerHTML=t.code.map((code,i)=>lang===i||lang===2?'<h4>'+(i?'Java':'C#')+'</h4><pre>'+esc(code)+'</pre>':'').join('')
 }
 select.onchange()
 }else interview(t,a)
 mountLab()
}
function interview(t,a){
 let round=0,timer,started
 function ask(){
 stopReading()
 clearInterval(timer)
 a.innerHTML='<section class="lead"><div class="flex"><b>'+(round?'Follow-up · 2 / 2':'Scenario · 1 / 2')+'</b><output id="time">00:00</output></div><h2>'+esc(round?t.q:t.prompt)+'</h2><p>Answer aloud. Explain your choice and test one assumption.</p><div class="actions"><button id="clock">Start timer</button><button class="primary" id="reveal">Reveal answer</button></div></section><div id="answer" aria-live="polite"></div>'
 $('#clock').onclick=()=>{
 clearInterval(timer);started=Date.now();$('#time').textContent='00:00';$('#clock').textContent='Restart timer'
 timer=setInterval(()=>{const s=Math.floor((Date.now()-started)/1000);$('#time').textContent=[Math.floor(s/60),s%60].map(v=>String(v).padStart(2,'0')).join(':')},500)
 }
 $('#reveal').onclick=()=>{
 stopReading()
 clearInterval(timer);$('#clock').disabled=true;$('#reveal').disabled=true
 $('#answer').innerHTML='<section class="rule"><b>Model answer</b><p>'+esc(round?t.answer:t.solution)+'</p></section><section class="trap"><b>Check your reasoning</b><p>'+esc(t.trap)+'</p><button id="again">'+(round?'Retry scenario':'Try follow-up →')+'</button></section>'
 $('#answer').insertAdjacentHTML('beforeend','<button id="rateNow">Rate recall ↓</button>')
 $('#rateNow').onclick=()=>$('#rating').scrollIntoView({block:'center'})
 $('#again').onclick=()=>{round=1-round;ask();window.scrollTo(0,0)}
 }
 }
 ask();cleanup=()=>clearInterval(timer)
}

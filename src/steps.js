function mountTrace(el,lesson){
function draw([kind,active,...values]){
let nodes=kind==='choice'?[3,3,-2,3,5,-2,0]:kind==='tree'?[8,4,12,2,6]:kind==='graph'?[0,1,2,3]:values
let graph=kind==='graph',xy=graph?[[160,26],[75,88],[245,88],[160,150]]:[[160,26],[86,88],[234,88],[49,150],[123,150],[197,150],[271,150]]
let edges=graph?[[0,1],[0,2],[1,3],[2,3]]:nodes.slice(1).map((_,i)=>[i>>1,i+1])
return '<svg viewBox="0 0 320 '+(nodes.length>3?178:116)+'" aria-label="'+kind+' diagram" role="img">'+edges.map(([i,j])=>'<line stroke="#678097" stroke-width="2" x1="'+xy[i][0]+'" y1="'+xy[i][1]+'" x2="'+xy[j][0]+'" y2="'+xy[j][1]+'"/>').join('')+nodes.map((v,i)=>{
let on=kind==='choice'?active===i:kind==='heap'?i===0:active===v
return '<g transform="translate('+xy[i].join(' ')+')"><circle r="20" stroke="#75dace" fill="'+(on?'#75dace':'#162536')+'"/><text text-anchor="middle" y="5" fill="'+(on?'#081320':'white')+'">'+v+'</text></g>'}).join('')+'</svg>'
}
function render(f){
return (f.graph?draw(f.graph):'')+Object.entries(f.rows).map(([key,row])=>'<div class="row"><span>'+key+'</span><div>'+(row.length?row:['∅']).map(x=>'<i class="'+(String(x).startsWith('!')?'hot':'')+'">'+String(x).replace(/^!/,'')+'</i>').join('')+'</div></div>').join('')
}
let stop=()=>{}

const {title,frames}=lesson,last=frames.length-1
let i=0,timer
let box=document.createElement('section')
box.className='lab'
box.innerHTML='<small>Walkthrough</small><h4>'+title+'</h4><div class="stage"></div><p aria-live="polite"></p><div class="scrub"><output></output><input aria-label="Walkthrough step" type="range" min="0" max="'+last+'"></div><footer><button>Reset</button><button>Back</button><button>Play</button><button>Next →</button></footer>'
el.append(box)
let [reset,back,play,next]=box.querySelectorAll('button'),slider=box.querySelector('input')
function pause(){clearInterval(timer);play.textContent=i===last?'Replay':'Play'}
function show(n){
i=n
box.querySelector('.stage').innerHTML=render(frames[i])
box.querySelector('p').textContent=frames[i].note
box.querySelector('output').textContent=(i+1)+' / '+frames.length
slider.value=i;back.disabled=i===0;next.disabled=i===last
if(i===last)pause()
}
function jump(n){stop();show(n);pause()}
reset.onclick=()=>jump(0)
back.onclick=()=>jump(i-1)
next.onclick=()=>jump(i+1)
slider.oninput=()=>jump(+slider.value)
play.onclick=()=>{
if(play.textContent==='Pause')return pause()
stop();stop=pause
if(i===last)show(0)
play.textContent='Pause'
timer=setInterval(()=>show(i+1),3000)
}
show(0)

return pause
}

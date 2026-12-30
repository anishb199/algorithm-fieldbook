const lessons=[]
let frames
function lesson(title){frames=[];lessons.push({title,frames})}
function step(note,rows,graph){frames.push({note,rows:structuredClone(rows),graph})}
const mark=(a,...idx)=>a.map((x,i)=>idx.includes(i)?'!'+x:x)
lesson('Count the bits in 13')
for(let n=13,i=0;;i++){
step(i?'Divide '+(13>>(i-1))+' by two and discard the remainder. '+(n?'One more digit is gone.':'Stop at zero. Four divisions mean four bits.'):'Read the binary digits from the right. Each division removes the highlighted digit.',{Binary:n?mark(n.toString(2).split(''),n.toString(2).length-1):[0],Decimal:[n],Count:[i]})
if(!n)break;n>>=1}
lesson('Unwind Sum([3, 4], 2)')
step('The last term is 4. Pause this call until the first entry is summed.',{Stack:['!Sum(2)'],Waiting:['+4']})
step('The smaller call sets aside 3 and asks for the sum of zero entries.',{Stack:['Sum(2)','!Sum(1)'],Waiting:['+4','+3']})
step('The empty prefix returns zero. No more calls are needed.',{Stack:['Sum(2)','Sum(1)','!Sum(0)'],Return:[0]})
step('Resume the inner addition. Zero plus three gives three.',{Stack:['Sum(2)','!Sum(1)'],Return:[3]})
step('Resume the outer addition. Three plus four gives seven.',{Stack:['!Sum(2)'],Return:[7]})
lesson('List pairs for five indices')
let pairs=[]
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
pairs.push(i+','+j)
step('Fix i = '+i+' and visit j = '+j+'. '+(j===4?'This row is complete. ':'Advance j. ')+(pairs.length===10?'All ten pairs are counted.':''),{Indices:mark([0,1,2,3,4],i,j),Pairs:mark(pairs,pairs.length-1),Count:[pairs.length]})}
lesson('Count occurrences of 2')
let map={}
;[2,2,3].forEach((x,i)=>{map[x]=(map[x]||0)+1;step((i===1?'Update the existing key ':'Create a counter for ')+x+'.',{Input:mark([2,2,3],i),Map:Object.keys(map).map(k=>(k==x?'!':'')+k+' → '+map[k])})})
step('Look up 2 directly. Its final count is two.',{Map:['!2 → 2','3 → 1'],Result:[2]})
lesson('Find 6 in a search tree')
;[8,4,6].forEach((v,i)=>step(['Six is smaller than eight. Descend left.','Six exceeds four. Take the right branch.','The key matches. Return true.'][i],{Target:[6],Path:mark([8,4,6].slice(0,i+1),i)},['tree',v]))
lesson('Merge three ropes')
step('Place each length in a min-heap. The smallest sits at the root.',{Total:[0]},['heap',2,2,3,4])
step('Remove 2 and 3. Pay 5 and insert the joined rope.',{Merged:['2 + 3','!5'],Total:[5]},['heap',4,4,5])
step('Combine 4 and 5 for another 9. Only one rope remains.',{Merged:['4 + 5','!9'],Total:[14]},['heap',9,9])
lesson('Fewest hops from 0 to 3')
;[[0,[0],[0,'–','–','–'],'Start at vertex 0 with distance zero.'],[0,[1,2],[0,1,1,'–'],'Visit 0. Mark both neighbors before adding them to the queue.'],[1,[2,3],[0,1,1,2],'Visit 1. Its neighbor 3 is two hops from the start.'],[2,[3],[0,1,1,2],'Visit 2. Vertex 3 already has a distance, so skip it.'],[3,[],[0,1,1,2],'Dequeue the target. The shortest distance is two.']].forEach(([v,q,d,s])=>step(s,{Queue:q,Distance:mark(d,v)},['graph',v]))
lesson('Build a directed adjacency matrix')
let mat=[[0,0,0],[0,0,0],[0,0,0]]
step('Rows are sources and columns are destinations, numbered 0 to 2. Start with no edges.',{'From 0':mat[0],'From 1':mat[1],'From 2':mat[2]})
for(let [i,j] of [[0,1],[0,2],[2,1]]){
mat[i][j]=1;step('Add '+i+' → '+j+'. Set only row '+i+', column '+j+' to one. The reverse edge stays absent.',Object.fromEntries(mat.map((r,k)=>['From '+k,mark(r,i===k?j:-1)])))}
lesson('Schedule printer jobs')
let jobs=[]
;[7,7,3].forEach((x,i)=>{if(!jobs.includes(x))jobs.push(x);step(i===1?'Job 7 is pending. Ignore the duplicate.':'Admit job '+x+' at the back of the queue.',{Input:mark([7,7,3],i),Seen:jobs,Queue:jobs})})
step('Take the oldest job from the front. Job 3 is still waiting.',{Printing:[7],Queue:[3]})
lesson('Insertion sort in place')
let a=[3,1,2]
step('The first item is already a sorted prefix.',{Array:mark(a,0)})
for(let i=1;i<3;i++){
let x=a[i],j=i
while(j>0&&a[j-1]>x){a[j]=a[j-1];j--;step('Hold '+x+' aside. Shift '+a[j]+' right to make a gap.',{Array:a.map((v,k)=>k===j?'!_':v),Held:[x]})}
a[j]=x;step('Insert '+x+' in the gap. The first '+(i+1)+' values are sorted.',{Array:mark(a,j),Prefix:a.slice(0,i+1)})}
for(let lower of [false,true]){
let b=lower?[1,3,3,5]:[1,4,6],x=lower?3:6,l=0,h=b.length
lesson(lower?'Find the first 3':'Search for 6')
while(l<h){
let m=(l+h)>>1,v=b[m]
step('Inspect index '+m+' in ['+l+', '+h+'). '+(v<x?v+' is too small. Move lo to '+(m+1)+'.':lower?'Keep this match as a candidate and search earlier indices.':'Found '+x+'. Return index '+m+'.'),{Index:b.map((_,k)=>k),Values:b.map((v,k)=>k===m?'!'+v:k<l||k>=h?'·':v),Target:[x]})
if(v<x)l=m+1;else if(lower)h=m;else break}
if(lower)step('The boundaries meet at index 1. This is the earliest match.',{Values:mark(b,l),Result:[l]})}
lesson('Keep the sum at most 6')
a=[2,1,4,1,1]
let left=0,sum=0,best=0
a.forEach((v,r)=>{
sum+=v
function windowStep(note){step(note,{Window:a.map((x,i)=>i>=left&&i<=r?'!'+x:x),Sum:[sum],Best:[best]})}
if(sum>6)windowStep('Adding '+v+' exceeds the budget. Remove the leftmost value.')
while(sum>6)sum-=a[left++]
best=Math.max(best,r-left+1)
windowStep('Indices '+left+' through '+r+' fit. Compare length '+(r-left+1)+' with the best so far.'+(r===4?' The longest length is three.':''))})
lesson('Wait for a strictly larger value')
a=[4,4,6]
let stack=[],ans=[0,0,0]
a.forEach((v,i)=>{
while(stack.length&&a[stack.at(-1)]<v){
let j=stack.pop();ans[j]=i-j;step('Pop index '+j+'. The next larger value is '+(i-j)+' positions away.',{Values:mark(a,i),Stack:stack,Waits:mark(ans,j)})}
stack.push(i);step(['Push index 0. The stack top is on the right.','Equal values do not resolve each other. Push index 1.','Push index 2. No entries follow it, so its wait stays zero.'][i],{Values:mark(a,i),Stack:stack,Waits:ans})})
lesson('Second largest with duplicates')
;[[9],[9,9],[2,9,9],[9,9]].forEach((q,i)=>step(['Insert the first 9. Capacity is two.','Keep the second 9 as a separate entry.','Insert 2. It rises to the root and the heap exceeds capacity.','Evict 2. The remaining root, 9, is the second largest.'][i],{Input:mark([9,9,2],Math.min(i,2)),Size:[q.length]},['heap',q[0],...q]))
lesson('Make 3 from [5, −2]')
;[[3,0,'Start with target 3. Try skipping 5.'],[3,1,'Skip 5. Try skipping −2 as well.'],[3,3,'No values remain. Target 3 is unmet. Back up.'],[5,4,'Take −2 instead. This leaves 5 unmet. Both branches failed.'],[-2,2,'Return to the root and take 5. We now need −2.'],[-2,5,'Skipping −2 fails. Return to the previous choice.'],[0,6,'Take −2. The remaining target reaches zero, so return true.']].forEach(([v,i,s])=>step(s,{Need:[v],Branches:['Left skip','Right take']},['choice',i]))
lesson('Find two values totaling 10')
a=[1,3,7,11]
;[[0,3,'The sum is too large. Even 1 cannot pair with 11. Move right inward.'],[0,2,'The sum is too small. Drop 1 and move left inward.'],[1,2,'Three plus seven reaches ten. Return true.']].forEach(([l,r,s])=>step(s,{Sorted:mark(a,l,r),Sum:[a[l]+a[r]],Target:[10]}))
lesson('Answer a range sum in constant time')
a=[4,-1,7]
let prefix=[0]
step('Start with zero for the empty prefix.',{Values:a,Prefix:prefix})
a.forEach((x,i)=>{prefix.push(prefix[i]+x);step('Add '+x+' to '+prefix[i]+' to obtain the next prefix total.',{Values:mark(a,i),Prefix:mark(prefix,i+1)})})
step('For [1, 3), subtract the first entry’s contribution. 10 − 4 = 6.',{Values:mark(a,1,2),Prefix:mark(prefix,1,3),Result:[6]})
lesson('Move zeros while preserving order')
a=[0,4,0,2]
let w=0
a.forEach((x,i)=>{if(x)a[w++]=x;step(x?'Copy '+x+' to index '+(w-1)+'. Advance write.':'Skip zero. Keep write at '+w+'.',{Array:mark(a,i),Written:a.slice(0,w),Write:[w]})})
while(w<a.length){a[w++]=0;step('Fill index '+(w-1)+' with zero.'+(w===4?' The order of 4 and 2 is preserved.':''),{Array:mark(a,w-1),Write:[w]})}
lesson('Reverse 1 → 2 → 3')
for(let k=0;k<=3;k++){
 const list=[1,2,3]
 step(k===0?'Start with an empty reversed list. The original head is 1.':'Save '+(list[k]??'null')+', then point '+k+' to '+(k-1||'null')+'. '+(k===3?'Return 3 as the new head.':'Advance to the saved node.'),{Reversed:[...list.slice(0,k).reverse(),'null'].map((v,j)=>j===0?'!'+v:v),Remaining:[...list.slice(k),'null']})
}
lesson('Count merged blocks')
;[[1,4],[2,3],[4,6],[8,9]].forEach(([x,y],i)=>{
 const blocks=[['1–4'],['1–4'],['1–6'],['1–6','8–9']][i]
 step(['Begin a block ending at 4.','This interval is nested. Keep the farther end, 4.','Closed intervals share point 4. Extend the end to 6.','The gap before 8 starts a second block.'][i],{Input:mark(['1–4','2–3','4–6','8–9'],i),Blocks:mark(blocks,blocks.length-1),Count:[blocks.length]})
})
lesson('Choose nonadjacent values')
let dp=[0],nums=[2,7,9,3,1]
nums.forEach((x,i)=>{
 const take=(dp[i-1]||0)+x,skip=dp[i]
 dp.push(Math.max(skip,take))
 step('Take '+x+' for '+take+' or skip it for '+skip+'. '+(take>skip?'Take':'Skip')+' wins.'+(i===4?' Pick 2, 9 and 1 for a total of 12.':''),{Values:mark(nums,i),Options:mark([take,skip],take>skip?0:1),Best:mark(dp,i+1)})
})
lesson('Check the nesting of ([])')
;[[')'],[')',']'],[')'],[]].forEach((s,i)=>step(['An opening parenthesis needs a closing parenthesis.','The bracket must close first. Push ] on the right.','The bracket matches the top. Pop it.','The final parenthesis matches. The empty stack confirms valid nesting.'][i],{Input:mark(['(','[',']',')'],i),Expected:mark(s,s.length-1)}))

/* EXTRA */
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
all('article').forEach((el,index)=>{
const {title,frames}=lessons[index],last=frames.length-1
let i=0,timer
let box=document.createElement('section')
box.className='lab'
box.innerHTML='<small>Walkthrough</small><h4>'+title+'</h4><div class="stage"></div><p aria-live="polite"></p><div class="scrub"><output></output><input aria-label="Walkthrough step" type="range" min="0" max="'+last+'"></div><footer><button>Reset</button><button>Back</button><button>Play</button><button>Next →</button></footer>'
el.querySelector('strong').after(box)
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
})
pick('#query').addEventListener('input',()=>stop())
window.addEventListener('hashchange',()=>stop())


const menu=pick('#menu'),nav=pick('nav'),mobileLayout=matchMedia('(max-width:900px)')
function moveMenu(){
 if(menu.open)menu.close()
 if(mobileLayout.matches)menu.append(nav)
 else pick('main').before(nav)
}
moveMenu()
mobileLayout.addEventListener('change',()=>{moveMenu();pick('#query').dispatchEvent(new Event('input'))})
pick('#browse').onclick=()=>{
 stop()
 menu.showModal()
 pick('#closeMenu').focus({preventScroll:true})
 menu.scrollTop=0
}
pick('#closeMenu').onclick=()=>menu.close()
menu.onclick=e=>{if(e.target===menu)menu.close()}
const topics=all('article'),topicAnchors=all('nav a')
function neighbors(){
 const visible=topics.filter(t=>!t.hidden)
 visible.forEach((t,i)=>{
 const bar=t.querySelector('.topicLinks')
 bar.replaceChildren()
 for(const [item,label] of [[visible[i-1],'← Previous topic'],[visible[i+1],'Next topic →']]){
 if(!item)continue
 const link=document.createElement('a')
 link.href='#'+item.id
 link.textContent=label
 bar.append(link)
 }
 })
 all('nav h3').forEach(h=>{
 let a=h.nextElementSibling
 while(a && a.matches('a') && a.hidden)a=a.nextElementSibling
 h.hidden=!a || !a.matches('a')
 })
}
topics.forEach(t=>{
 const bar=document.createElement('div')
 bar.className='topicLinks'
 t.append(bar)
})
neighbors()
pick('#query').addEventListener('input',neighbors)
nav.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 if(menu.open)menu.close()
 stop()
})
function highlight(){
 topicAnchors.forEach(a=>{
 if(a.hash===location.hash)a.setAttribute('aria-current','location')
 else a.removeAttribute('aria-current')
 })
}
window.addEventListener('hashchange',highlight)
highlight()


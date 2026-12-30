const problems=["number-of-1-bits","fibonacci-number","number-of-good-pairs","two-sum","search-in-a-binary-search-tree","last-stone-weight","shortest-path-in-binary-matrix","find-if-path-exists-in-graph","implement-queue-using-stacks","sort-an-array","binary-search","find-first-and-last-position-of-element-in-sorted-array","minimum-size-subarray-sum","daily-temperatures","kth-largest-element-in-an-array","subsets","two-sum-ii-input-array-is-sorted","range-sum-query-immutable","move-zeroes","reverse-linked-list","merge-intervals","house-robber","valid-parentheses","contains-duplicate","longest-substring-without-repeating-characters","search-insert-position","climbing-stairs","min-stack"]
const extensions=[
'Compare the bit length with the number of set bits for 8 and 15.',
'Draw the repeated calls for n = 5. Replace them with two running values.',
'First enumerate pairs, then count earlier occurrences in one scan.',
'Return indices and ensure you never reuse an index.',
'Trace the search path and explain the cost on a skewed tree.',
'Switch to a max-heap. Compare the two largest stones each round.',
'Treat each open cell as a vertex. Count cells, including the start.',
'Build both directions of each edge. Include isolated vertices.',
'Track when to move items between stacks. Explain the amortized cost.',
'Use merge sort and compare its buffer with insertion sort on sorted input.',
'Write the loop using a half-open interval and test a missing value.',
'Find the first and last position without scanning the matching run.',
'Switch from longest valid to shortest valid. Record lengths before shrinking.',
'Store indices so you can compute the waiting time.',
'Handle equal values as separate entries. Try k = 1 and k = n.',
'Collect a copy of each path instead of stopping at the first match.',
'Explain why each endpoint can be retired safely.',
'Translate an inclusive right endpoint into a prefix index.',
'Preserve the original order and avoid allocating an extra array.',
'Draw the three references before modifying each link.',
'Return the merged intervals. Include a nested interval and two touching ones.',
'Write the recurrence and reduce the prefix table to two variables.',
'Reject a closing symbol at the start, a crossing pair and an unclosed pair.',
'Write a helper that mutates a shared array. Repeat with a clone and assert the caller sees no change.',
'Return distinct IDs in first-seen order. Compare the set and list roles.',
'Run two workers that reserve one remaining seat. Assert exactly one succeeds across repeated trials.',
'Compose two independent calls. Demonstrate one failed future and explain how the caller observes it.',
'Use a test resource that counts closes. Throw inside its scope and verify cleanup happens once.',
'Separate tax calculation from receipt layout. Change the currency label without changing a pricing test.',
'Add a capped promotion by implementing a new rule. Test a zero price and an odd price.',
'Write one contract test for every size provider. Make it fail on a negative sentinel.',
'Add a scan-only device without implementing Print. Prove the print client cannot accept it.',
'Inject a fake clock and test the reminder one minute before and exactly at the deadline.',
'Add a tab encoder. Assert the new workflow produces a tab while the original still emits a comma.',
'Add a toll-based strategy. Test a tie and define how the planner resolves it.',
'Return an unsubscribe handle. Remove one subscriber during delivery and define the outcome for the next event.',
'Build two plans from one builder. Verify later edits cannot mutate the first plan and reject zero attempts.'
]
const practiceIds=[[0],[1,26],[2],[3,23],[4],[5],[6],[7],[8],[9],[10,25],[25,11],[12,24],[13],[14],[15],[16,3],[17],[18],[19],[20],[21,26],[22,27],[],[23],[],[],[],[],[],[],[],[],[],[],[],[]]
const tree=[
['Input size & complexity','What are you counting?',[
['Repeated halving',0],['Calls on smaller inputs',1],['Pairs or dependent loops',2],['In-place writes and correctness',18]]],
['Arrays & strings','What does the result describe?',[
['Contiguous range with a monotone constraint',12],['Repeated range sums on fixed data',17],['Any pair in sorted order',16],['Unsorted complements or key counts',3],['Nearest greater or smaller neighbor',13],['Overlapping ranges',20],['Nested opening and closing symbols',22],['Need to reorder records',9]]],
['Sorted data & selection','Which operation repeats?',[
['Locate any exact match',10],['Find first feasible value or duplicate boundary',11],['Retain the best k from a stream',14],['Repeatedly extract the smallest',5]]],
['Nodes, graphs & queues','Which guarantee matters?',[
['Fewest hops with equal costs',6],['Efficient edge storage or traversal',7],['Ordered left and right subtrees',4],['Reverse a chain of links',19],['First-in, first-out with duplicate suppression',8]]],
['Choices & optimization','What can you reuse?',[
['Enumerate paths or undo a choice',15],['Reuse equivalent subproblems',21]]],
['C# & Java','Where does the bug appear?',[
['Aliasing after assignment',23],['Membership, order or generics',24],['Concurrent updates',25],['Waiting for I/O',26],['Closing resources reliably',27]]],
['SOLID principles','What makes the design hard to change?',[
['Unrelated changes affect one class',28],['New variants require repeated edits',29],['A subtype breaks client expectations',30],['Clients implement unused methods',31],['Policy depends on concrete infrastructure',32]]],
['Design patterns','What should vary?',[
['The object a subclass creates',33],['An algorithm at runtime',34],['Who reacts to an event',35],['How a complex object is assembled',36]]]
]
for(const [label,start,clues] of [
 ['Language trade-offs',37,['Lazy queries','Record keys','Producer and consumer types','Representing absence','Atomic reservations','Parsing and recovery']],
 ['Object collaboration',43,['Incompatible API','Optional behavior layers','Undoable action','Lifecycle-dependent actions','Recursive part and whole']],
 ['Low-level design',48,['Allocate an exclusive resource','Schedule movement','Handle a failed dispense','Limit bursts per client']]
]) tree.push([label,'Which problem are you solving?',clues.map((x,i)=>[x,start+i])])
for(const [n,clues] of [
 [52,['Survive a worker failure','Cold cache or stale reads','One overloaded tenant','Duplicate jobs after a crash']],
 [56,['Preserve unmatched rows','Index filtered and ordered data','Concurrent balance changes','Stable scrolling through a feed']],
 [60,['Address changed but old endpoint persists','A write times out','Partial messages or merged reads','Avoid downloading an unchanged response']],
 [64,['Share memory or isolate failures','Share one CPU fairly','Pages compete for frames','Workers wait for one another']]
])tree.push([topics[n].group,'What symptom or requirement stands out?',clues.map((x,i)=>[x,n+i])])
const more={
 3:[16,'If already sorted, two pointers avoid the map.'],
 6:[7,'Unequal costs require a weighted algorithm. For nonnegative weights consider Dijkstra.'],
 10:[11,'Duplicates with a required first position need boundary search.'],
 11:[10,'For any match, stop immediately on equality.'],
 12:[17,'Negative values can invalidate shrinking by sum. For exact sums use prefix totals with a frequency map.'],
 14:[5,'A min-heap of k retains the largest k. Reverse the comparison for the smallest k.'],
 15:[21,'When different paths reach the same state, cache that state.'],
 16:[3,'If original positions matter and input is unsorted, use a map.'],
 17:[12,'If a changing range can shrink safely, consider a window.'],
 21:[15,'If every solution must be output, enumerate paths.'],
 33:[34,'If the product stays fixed but the behavior changes, inject a strategy.'],
 34:[33,'If the variation is object creation, consider Factory Method.']
}
const panel=$('#study'),content=$('#studyBody')
function present(title,html){
 $('#studyTitle').textContent=title
 content.innerHTML=html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
$('#done').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel)panel.close()}
function jumpTopic(n,m){
 panel.close();mode=m
 query.value='';filter.value=''
 go(n)
}
function finder(branch=-1,choice=-1){
 const root=branch<0
 const rows=root?tree:tree[branch][2]
 const back='<button id="up">← Back</button>'
 if(choice<0){
 present('Pattern finder',(root?'':back)+'<h2>'+(root?'What is the main clue?':tree[branch][1])+'</h2>'+rows.map(([label],i)=>'<button class="route" data-route="'+i+'">'+esc(label)+' <span>→</span></button>').join(''))
 list('[data-route]').forEach((b,i)=>b.onclick=()=>root?finder(i):finder(branch,rows[i][1]))
 }else{
 const t=topics[choice],alt=more[choice]
 present('Suggested approach',back+'<h2>'+esc(t.title)+'</h2><p>'+esc(t.rule)+'</p><section class="trap"><b>Check first</b><p>'+esc(t.trap)+'</p></section><button id="learn" class="primary">Open topic →</button>'+(alt?'<p>'+esc(alt[1])+'</p><button id="alt">Compare '+esc(topics[alt[0]].title)+'</button>':''))
 $('#learn').onclick=()=>jumpTopic(choice,0)
 if(alt)$('#alt').onclick=()=>jumpTopic(alt[0],0)
 }
 if(!root)$('#up').onclick=()=>choice<0?finder():finder(branch)
}
$('#finder').onclick=()=>finder()
function practice(){
 const t=topics[index]
 $('#practice').innerHTML='<details><summary>Practice & code templates</summary><p>'+esc(t.drill||extensions[index])+'</p>'+(practiceIds[index]||[]).map(n=>'<a class="problem" href="https://leetcode.com/problems/'+problems[n]+'/" target="_blank" rel="noopener noreferrer">LeetCode · '+problems[n].replaceAll('-',' ')+' ↗</a>').join('')+'<p><button id="templates">Browse templates →</button></p></details>'
 const related={3:2,6:3,9:4,10:0,11:0,12:1,15:5,17:2,18:4,21:5}
 $('#templates').onclick=()=>template(index in related?topics.length+related[index]:index,lang===1?1:0)
}
function template(n,l){
 const catalog=[...topics,...variants]
 const t=catalog[n]
 present('Code templates','<label>Starting point<select id="snippet">'+catalog.map((x,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+esc((i>=topics.length?'Extra · ':'')+x.title)+'</option>').join('')+'</select></label><div class="actions"><button id="cs">C#</button><button id="java">Java</button><button id="copy">Copy</button></div><p>'+esc(t.rule)+'</p><pre id="source">'+esc(t.code[l])+'</pre><b>Adapt it</b><p>'+esc(t.adapt||t.drill||extensions[n])+'</p><small>Place inside a class. '+(l?'Import java.util.*.':'Use System and System.Collections.Generic.')+'</small>')
 $('#snippet').onchange=e=>template(+e.target.value,l)
 $(l?'#java':'#cs').className='primary'
 $('#cs').onclick=()=>template(n,0)
 $('#java').onclick=()=>template(n,1)
 $('#copy').onclick=async e=>{
 const b=e.currentTarget
 try{await navigator.clipboard.writeText(t.code[l]);b.textContent='Copied'}
 catch{window.getSelection().selectAllChildren($('#source'));b.textContent='Selected'}
 }
}

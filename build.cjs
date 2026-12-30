const fs=require('fs'),cards=[]
function add(title,desc,cost,code,test,q,answer){cards.push({title,desc,cost,code,test,q,answer})}
add('Big O notation','Count how often the expensive step runs as input grows. A lookup by index takes constant time, a scan takes linear time and halving the remaining range gives logarithmic time. Here each division discards one binary digit of a positive integer.','O(log(n + 2)) time · O(1) space',`int Bits(int n) {
    int count = 0;
    while (n > 0) {
        n /= 2;
        count++;
    }
    return count;
}`,'Bits(13)==4 && Bits(0)==0','How many divisions does 16 need?','Five. The values before division are 16, 8, 4, 2 and 1. For positive n the exact count is floor(log₂ n) + 1.')
add('Recursion guide','Define the result for a smaller input and a base case that stops the calls. To sum the first n entries, remove the last entry and add it back as calls return. Require 0 ≤ n ≤ array length.','O(n) time · O(n) call stack',`long Sum(int[] a, int n) {
    if (n == 0) return 0;
    return Sum(a, n - 1) + a[n - 1];
}`,'Sum(new int[]{3,4},2)==7','Why can this fail on a million entries?','Each pending addition holds a stack frame. Accumulate in a loop to use constant extra space.')
add('Nested loop complexity','Sum the inner trip counts. To count unordered pairs of indices, start j just after i. This skips self-pairs and visits each pair once, even when the values match.','Θ(n²) time · O(1) space',`long Pairs(int n) {
    long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            count++;
    return count;
}`,'Pairs(5)==10','Can you count pairs in constant time?','Yes. The row lengths sum to n(n − 1)/2. Cast n to long before multiplying. If you must output every pair, the output itself takes quadratic time.')
add('HashMap crash course','Use a frequency map when you need counts by key. Each update extends the count for the processed prefix. Keeping every key lets you answer later queries without rescanning.','Expected O(n) time · O(u) space for u unique keys',`int Frequency(int[] a, int key) {
    var counts = new [Dictionary<int,int>|HashMap<Integer,Integer>]();
    for@ (int x @ a)
        [counts~x~ = counts.GetValueOrDefault(x) + 1;|counts.merge(x, 1, Integer::sum);]
    return counts.[GetValueOrDefault(key)|getOrDefault(key, 0)];
}`,'Frequency(new int[]{2,2,3},2)==2','What if you only need one known key?','Use one counter and compare each value to the key. A map pays off for many keys. For repeated queries, build it once outside the query method.')
add('Tree crash course','A binary search tree keeps smaller keys on the left and larger keys on the right. Each comparison rules out one subtree. An ordinary binary tree lacks this ordering and may require a complete traversal.','O(h) time · O(1) extra space · height h can reach n',`[public class|static class] Node {
    public int key;
    public Node left, right;
    public Node(int k) { key = k; }
}
static bool Find(Node root, int x) {
    while (root != null) {
        if (root.key == x) return true;
        root = x < root.key ? root.left : root.right;
    }
    return false;
}`,'Find(new Node(4),4) && !Find(null,1)','Which insertion order can make search linear?','Ascending distinct keys in a plain BST form a chain of right children. A balanced tree keeps height logarithmic.')
add('Heap crash course','Use a min-heap to repeatedly take the cheapest item. To minimize total cost when joining nonnegative rope lengths, merge the two shortest and reinsert their sum. Shorter ropes can safely participate in more merges because each merge charges their length again.','O(n log n) time · O(n) space',`long Join(int[] a) {
    var q = new [PriorityQueue<long,long>|PriorityQueue<Long>]();
    for@ (int x @ a) q.[Enqueue(x, x)|add((long)x)];
    long total = 0;
    while (q.[Count|size()] > 1) {
        long s = q.[Dequeue()|remove()] + q.[Dequeue()|remove()];
        total += s;
        q.[Enqueue(s, s)|add(s)];
    }
    return total;
}`,'Join(new int[]{2,3,4})==14','Trace lengths 2, 3 and 4.','Merge 2 and 3 for 5, then 4 and 5 for 9. Total cost is 14. Starting with 3 and 4 costs 16.')
add('Graph crash course','Breadth-first search visits vertices in distance order on an unweighted graph. Mark each vertex when queued so two parents cannot enqueue it twice. Here g[v] lists the outgoing neighbors of vertex v.','O(V + E) time · O(V) extra space',`int Distance(int[][] g, int s, int t) {
    int[] d = new int[g.#];
    [Array.Fill|Arrays.fill](d, -1);
    var q = new [Queue<int>|ArrayDeque<Integer>]();
    d[s] = 0;
    q.[Enqueue|add](s);
    while (q.[Count|size()] > 0) {
        int v = q.[Dequeue|remove]();
        if (v == t) return d[v];
        for@ (int w @ g[v]) {
            if (d[w] != -1) continue;
            d[w] = d[v] + 1;
            q.[Enqueue|add](w);
        }
    }
    return -1;
}`,'Distance(new int[][]{new int[]{1},new int[]{}},0,1)==1','What changes with nonnegative, unequal edge costs?','Use Dijkstra’s algorithm with a min-heap. A later route can improve a tentative distance, so first discovery does not finalize it.')
add('Graph input types','An edge list is convenient for scanning all links. An adjacency list makes neighbor traversal efficient. A matrix gives constant-time edge tests at a cost of V² cells. This converter uses an edge list of zero-based pairs and collapses duplicate directed edges.','O(V² + E) time · O(V²) output',`bool[][] Matrix(int n, int[][] edges) {
    bool[][] g = new bool[n][];
    for (int i = 0; i < n; i++)
        g[i] = new bool[n];
    for@ (int[] e @ edges)
        g[e[0]][e[1]] = true;
    return g;
}`,'Matrix(2,new int[][]{new int[]{0,1}})[0][1]','How do you represent undirected edges and isolated vertices?','Set both symmetric cells for each pair. Keep n explicit so vertices with no incident edges still receive a row.')
add('Data structures in the real world','A printer queue processes jobs in arrival order. A set tracks pending IDs so duplicate submissions are ignored. Queue order answers who goes next, while membership answers whether to admit a job. This example receives a batch before printing.','Expected O(n) time · O(u) space',`int FirstJob(int[] ids) {
    var seen = new [HashSet<int>|HashSet<Integer>]();
    var jobs = new [Queue<int>|ArrayDeque<Integer>]();
    for@ (int id @ ids)
        if (seen.[Add|add](id)) jobs.[Enqueue|add](id);
    return jobs.[Count|size()] == 0 ? -1 : jobs.[Dequeue|remove]();
}`,'FirstJob(new int[]{7,7,3})==7','How would you allow resubmission after printing?','Keep both structures alive between calls. Remove an ID from the set when the job finishes. Reserve −1 for an empty queue or use an optional result.')
add('Sorting algorithms','Insertion sort grows a sorted prefix by shifting larger values right. It works well on nearly sorted data. For large inputs, merge sort guarantees O(n log n) time with a buffer, heapsort uses constant auxiliary space, and randomized quicksort averages O(n log n) with a quadratic worst case.','O(n) best · O(n²) worst · O(1) space',`int[] Sort(int[] a) {
    for (int i = 1; i < a.#; i++) {
        int x = a[i], j = i;
        while (j > 0 && a[j - 1] > x) {
            a[j] = a[j - 1];
            j--;
        }
        a[j] = x;
    }
    return a;
}`,'Sort(new int[]{3,1,2})[1]==2','What makes this in-place sort stable?','It shifts only strictly larger keys. Equal keys retain their input order. Changing > to ≥ would move later ties ahead of earlier ones.')
add('Binary search','Search an ascending array within a half-open interval [lo, hi). Every possible match stays in that range. Discard the midpoint after a failed comparison so even a one-element interval shrinks.','O(log n) time · O(1) space',`int Search(int[] a, int x) {
    int lo = 0, hi = a.#;
    while (lo < hi) {
        int m = lo + (hi - lo) / 2;
        if (a[m] == x) return m;
        if (a[m] < x) lo = m + 1;
        else hi = m;
    }
    return -1;
}`,'Search(new int[]{1,4,6},6)==2 && Search(new int[]{},1)==-1','Why subtract before adding?','For nonnegative indices, hi − lo fits in an int. Adding lo and hi directly can overflow before division.')
add('Binary search variations','Lower bound finds the first value ≥ x in ascending order. Everything before lo is too small and everything at or beyond hi qualifies. This same boundary search works for any predicate that changes from false to true once.','O(log n) time · O(1) space',`int Lower(int[] a, int x) {
    int lo = 0, hi = a.#;
    while (lo < hi) {
        int m = lo + (hi - lo) / 2;
        if (a[m] < x) lo = m + 1;
        else hi = m;
    }
    return lo;
}`,'Lower(new int[]{1,3,3,5},3)==1','How many 3s are in [1, 3, 3, 5]?','Lower bound is 1. Change the comparison to ≤ to get upper bound 3. Subtract the indices to get 2. Either bound can equal the array length.')
add('Sliding window','Find the longest contiguous stretch of nonnegative values whose sum fits a nonnegative budget. Expand right, then drop leftmost entries until valid. Nonnegativity guarantees that a discarded start will never become useful later.','O(n) time · O(1) space',`int Longest(int[] a, long budget) {
    long sum = 0;
    int left = 0, best = 0;
    for (int r = 0; r < a.#; r++) {
        sum += a[r];
        while (sum > budget) sum -= a[left++];
        best = Math.[Max|max](best, r - left + 1);
    }
    return best;
}`,'Longest(new int[]{2,1,4,1,1},6)==3','Why does [5, −3] break the rule for budget 2?','The loop discards 5 immediately. Adding −3 later would have made the full length of two valid. For a fixed width, remove exactly one outgoing value per step instead.')
add('Monotonic stack','Find the distance to the next strictly larger value. Keep unresolved indices in nonincreasing value order. A new larger value resolves every smaller entry on top. Unresolved positions retain zero.','O(n) time · O(n) space',`int[] Waits(int[] a) {
    int[] ans = new int[a.#];
    var s = new [Stack<int>|ArrayDeque<Integer>]();
    for (int i = 0; i < a.#; i++) {
        while (s.[Count|size()] > 0 && a[s.[Peek|peek]()] < a[i]) {
            int j = s.[Pop|pop]();
            ans[j] = i - j;
        }
        s.[Push|push](i);
    }
    return ans;
}`,'Waits(new int[]{4,4,6})[0]==2','Why is the inner loop linear across the scan?','Each index enters once and leaves at most once. Equal values stay pending, so [4, 4, 6] gives [2, 1, 0].')
add('Top K pattern','For the kth largest value, retain the largest k entries seen so far in a min-heap. The root is the smallest retained entry. Evicting it after overflow restores the invariant. Require 1 ≤ k ≤ n and count duplicates separately.','O(n log(k + 1)) time · O(k) space',`int Kth(int[] a, int k) {
    var q = new [PriorityQueue<int,int>|PriorityQueue<Integer>]();
    for@ (int x @ a) {
        q.[Enqueue(x, x)|add(x)];
        if (q.[Count|size()] > k) q.[Dequeue|remove]();
    }
    return q.[Peek|element]();
}`,'Kth(new int[]{9,9,2},2)==9','When k is 1, what can replace the heap?','Keep a running maximum. For the kth smallest, reverse the heap ordering and retain the smallest k.')
add('Backtracking patterns','Decide whether a subset sums to a target. At index i try skipping or taking the value. Both branches advance i so no index is reused. Passing the remaining target by value restores state automatically. Start with i = 0.','O(2ⁿ) worst time · O(n) stack',`bool Subset(int[] a, int i, long need) {
    if (need == 0) return true;
    if (i == a.#) return false;
    return Subset(a, i + 1, need)
        || Subset(a, i + 1, need - a[i]);
}`,'Subset(new int[]{5,-2},0,3)','Can a negative remaining target be pruned?','Only when all remaining entries are nonnegative. Taking 5 for target 3 leaves −2, which a later −2 can satisfy. Memoize (i, need) if states repeat.')
add('Patterns explained','Two pointers exploit sorted order. To find a pair with a target sum, compare the two endpoints. If the sum is too small, even the largest partner fails for the left value. If too large, even the smallest partner fails for the right value.','O(n) time · O(1) space on sorted input',`bool PairSum(int[] a, long target) {
    int l = 0, r = a.# - 1;
    while (l < r) {
        long s = (long)a[l] + a[r];
        if (s == target) return true;
        if (s < target) l++;
        else r--;
    }
    return false;
}`,'PairSum(new int[]{1,3,7,9},10) && !PairSum(new int[]{5},10)','What if the input is unsorted and indices matter?','Scan with a map from value to earlier index. Look for the complement before inserting the current value to prevent using one position twice.')
add('Coding patterns list','Match the clue to a technique. Sorted pair → two pointers. Contiguous range → window or prefix sums. Next greater → monotonic stack. Repeated best item → heap. Fewest hops → BFS. Enumerate choices → backtracking. Overlapping states → dynamic programming. Here prefix sums answer repeated range queries.','O(n) build time and space · O(1) per query',`long[] Prefix(int[] a) {
    long[] p = new long[a.# + 1];
    for (int i = 0; i < a.#; i++)
        p[i + 1] = p[i] + a[i];
    return p;
}`,'Prefix(new int[]{4,-1,7})[3]==10','How do you sum indices [1, 3) of [4, −1, 7]?','The prefix table is [0, 4, 3, 10]. Subtract p[1] from p[3] to get 6. The initial zero also handles ranges starting at index 0.')
add('Interview terms','An invariant stays true after each step. A postcondition describes the finished result. In-place means the input holds the result. Auxiliary space measures extra storage. Amortized cost averages across a sequence of operations. Here write counts the nonzero values processed so far.','O(n) time · O(1) auxiliary space',`int[] MoveZeros(int[] a) {
    int write = 0;
    for@ (int x @ a)
        if (x != 0) a[write++] = x;
    while (write < a.#) a[write++] = 0;
    return a;
}`,'MoveZeros(new int[]{0,4,0,2})[1]==2','How would you explain correctness aloud?','The written prefix contains all nonzero values encountered in their original order. Writes never pass the read position. Filling the remaining suffix with zeros preserves the length and every value.')
const langs=['C#','Java']
for(let i=0;i<2;i++){
const convert=s=>s.replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g,(_,a,b)=>i?b:a).replaceAll('for@',i?'for':'foreach').replaceAll('@',i?':':'in').replaceAll('#',i?'length':'Length').replaceAll('bool',i?'boolean':'bool')
for(const c of cards)c[i]=(c.code.includes('class]')?'':'static ')+convert(c.code).replace('~x~','[x]')
let src=(i?'import java.util.*;':'using System;\nusing System.Collections.Generic;')+'\npublic class Guide {\n'+cards.map(c=>'    // '+c.title+'\n    '+c[i].replaceAll('\n','\n    ')).join('\n\n')+'\n    public static void '+(i?'main(String[] args)':'Main()')+' {\n'+cards.map(c=>'        if (!('+c.test+')) throw new '+(i?'RuntimeException':'Exception')+'("'+c.title+'");').join('\n')+'\n        '+(i?'System.out.println':'Console.WriteLine')+'("19 checks passed");\n    }\n}\n'
fs.writeFileSync('outputs/Guide.'+(i?'java':'cs'),src)
}

const group=n=>n<3?'Fundamentals':n<9?'Data structures':n<18?'Patterns':'Interview prep',num=n=>String(n+1).padStart(2,'0'),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
fs.writeFileSync('outputs/Fieldbook.html',`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Algorithm Fieldbook • C# and Java</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1500px;background:#f4f5f0;color:#142f35;font:16px/1.55 system-ui}nav{position:fixed;width:278px;top:0;height:100vh;overflow:auto;padding:24px;background:#102e35;color:white}main{margin-left:278px;padding:4vw}a{display:block;color:#deebe9;text-decoration:none;font-size:14px;padding:5px}a:hover,a:focus{background:#28505a}b,small,h3{font:bold 12px monospace;text-transform:uppercase;letter-spacing:1px;color:#007563}nav b,nav h3{color:#91e3bc}h3{margin:24px 0 5px}input,select{font:inherit;padding:9px;border:1px solid #b2c8c5;border-radius:6px;background:white;color:inherit}input{width:100%;margin:18px 0 5px;color:#123}h1{font:normal clamp(38px,5vw,76px)/1 Georgia;margin:16px 0}h2{font:normal 34px Georgia;margin:8px 0}p{max-width:78ch}header{position:sticky;top:0;background:#f4f5f0;padding:12px 0;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #bfd0c9}article{scroll-margin-top:86px;background:white;padding:clamp(16px,3vw,40px);margin:24px 0;border-radius:14px;border:1px solid #d7dfdb}strong{background:#dff4e9;padding:6px 10px;display:inline-block;font-size:14px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:12px;margin:20px 0}pre{margin:0;background:#102932;color:#ecf4f3;padding:16px;overflow:auto;border-radius:9px;font:14px/1.6 Consolas,monospace}pre b{color:#96efc0}summary{cursor:pointer;font-weight:600}details{border-top:1px solid #dde5df;padding-top:14px}body.cs .java,body.java .cs,[hidden]{display:none}
@media(max-width:800px){nav{position:static;width:auto;height:210px}main{margin:0}}
@media print{nav,header{display:none}main{margin:0;padding:0}article{break-before:page;margin:0;padding:0;border:none}pre{white-space:pre-wrap;color:black;background:white;font-size:10pt}details p{display:block}}
</style><dialog id="menu" aria-label="Browse topics"></dialog><nav><div class="navtop"><b id=count>19 topics</b><button id="closeMenu" aria-label="Close topics">Close ×</button></div><input type=search id=query placeholder="Search topics or code" aria-label="Search topics or code">
${cards.map((c,n)=>(group(n)!=group(n-1)||!n?'<h3>'+group(n)+'</h3>':'')+'<a href="#topic'+n+'">'+num(n)+' &nbsp; '+c.title+'</a>').join('')}</nav>
<main><header><button id="browse" aria-haspopup="dialog">☰ Topics</button><select aria-label="Example language" id=lang><option value="">Both languages</option><option value=cs>C#</option><option value=java>Java</option></select><a class="solutions" href="https://neetcode.io/solutions/" target="_blank" rel="noopener noreferrer">NeetCode Solutions ↗</a></header><small>Interview practice &nbsp; / &nbsp; C# + Java</small><h1>Algorithm Fieldbook</h1><p>Choose a topic, trace the example, then try the question before revealing the answer. Each check should evaluate to true. Place methods inside a class with System and System.Collections.Generic in C#, or java.util.* in Java.</p>

${cards.map((c,n)=>`<article id=topic${n}><small>${num(n)} / ${group(n)}</small><h2>${c.title}</h2><p>${c.desc}</p><strong>${c.cost}</strong><div class=grid>${langs.map((l,i)=>`<pre class="${i?'java':'cs'}"><b>${l}</b>\n\n${esc(c[i])}</pre>`).join('')}</div><small>Check</small><p style="overflow-wrap:anywhere"><code>${esc(c.test)}</code></p><details><summary>${c.q}</summary><p>${c.answer}</p></details></article>`).join('')}
</main><script>
const pick=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
pick('#lang').onchange=e=>document.body.className=e.target.value
pick('#query').oninput=e=>{
let total=0
const links=all('nav a')
all('article').forEach((el,i)=>{
links[i].hidden=!el.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase())
el.hidden=!mobileLayout.matches && links[i].hidden; if(!links[i].hidden)total++
})
pick('#count').textContent=total?total+' topic'+(total===1?'':'s'):'No matches'
if(!pick('#menu').open)window.scrollTo(0,0)
}
</script></html>`)

let html=fs.readFileSync('outputs/Fieldbook.html','utf8').replace('</style>',fs.readFileSync('src/dark.css','utf8')+'</style>').replace('</script>',fs.readFileSync('src/steps.js','utf8')+'</script>').replace('Choose a topic, trace the example, then try the question before revealing the answer.', 'Choose a topic and press Play or Next to trace each change. Mint highlights the active values. Try the question before revealing the answer.')
fs.writeFileSync('index.html',html)
fs.writeFileSync('outputs/Fieldbook.html',html)


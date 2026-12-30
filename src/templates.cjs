const variants=[
['First true in a range','Use when a predicate changes from false to true at most once. Require 0 ≤ lo ≤ hi.','Search [lo, hi). Return the original hi if nothing qualifies. Replace the predicate with a capacity or deadline check.',`static int FirstTrue(int lo, int hi, ~Func<int,bool>|java.util.function.IntPredicate~ ok) {
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (ok~(mid)|.test(mid)~) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,'FirstTrue(0,10,x ~=>|->~ x>=6)==6 && FirstTrue(0,5,x ~=>|->~ false)==5'],
['Fixed window maximum sum','For exactly k consecutive items, add the incoming value and subtract the outgoing one.','Use a long sum and initialize the maximum from a real window. This handles negative values.',`static long MaxWindow(int[] a, int k) {
    if (k < 1 || k > a.~Length|length~)
        throw new ~ArgumentException|IllegalArgumentException~();
    long sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    long best = sum;
    for (int r = k; r < a.~Length|length~; r++) {
        sum += (long)a[r] - a[r-k];
        best = Math.~Max|max~(best, sum);
    }
    return best;
}`,'MaxWindow(new int[]{-5,-2,-1},2)==-3'],
['Exact sum with negative values','Look up earlier prefixes equal to the running total minus the target.','Seed zero once for subarrays starting at index zero. Update the table only after counting matches.',`static long CountRanges(int[] a, int target) {
    var seen = new ~Dictionary<long,long>|HashMap<Long,Long>~();
    ~seen[0] = 1;|seen.put(0L, 1L);~
    long sum = 0, count = 0;
    ~foreach|for~ (int x ~in|:~ a) {
        sum += x;
        count += seen.~GetValueOrDefault(sum-target)|getOrDefault(sum-target, 0L)~;
        ~seen[sum] = seen.GetValueOrDefault(sum) + 1;|seen.merge(sum, 1L, Long::sum);~
    }
    return count;
}`,'CountRanges(new int[]{1,-1,0},0)==3'],
['Multi-source BFS','Initialize every source at distance zero. Compute one distance per vertex.','Supply zero-based outgoing adjacency lists and valid source IDs. Unreachable vertices stay at −1.',`static int[] Nearest(int[][] g, int[] starts) {
    int[] d = new int[g.~Length|length~];
    ~Array.Fill|Arrays.fill~(d, -1);
    var q = new ~Queue<int>|ArrayDeque<Integer>~();
    ~foreach|for~ (int s ~in|:~ starts) {
        if (d[s] == 0) continue;
        d[s] = 0;
        q.~Enqueue|add~(s);
    }
    while (q.~Count|size()~ > 0) {
        int u = q.~Dequeue|remove~();
        ~foreach|for~ (int v ~in|:~ g[u]) {
            if (d[v] >= 0) continue;
            d[v] = d[u] + 1;
            q.~Enqueue|add~(v);
        }
    }
    return d;
}`,'Nearest(new int[][]{new int[]{1},new int[]{},new int[]{1}},new int[]{0,2})[1]==1'],
['Partition around a pivot','Group all values below a threshold in one pass.','The returned boundary separates values below the pivot from the rest. The array is mutated and the right partition can change order.',`static int Partition(int[] a, int pivot) {
    int w = 0;
    for (int r = 0; r < a.~Length|length~; r++) {
        if (a[r] >= pivot) continue;
        int temp = a[w];
        a[w++] = a[r];
        a[r] = temp;
    }
    return w;
}`,'Partition(new int[]{4,1,3,2},3)==2'],
['Memoized subset search','Cache a result by both position and remaining target.','Create a fresh cache for each input. Reusing the same cache across arrays produces invalid answers.',`static ~bool|boolean~ Reach(int[] a, int i, long need,
    ~Dictionary<string,bool>|Map<String,Boolean>~ memo) {
    if (need == 0) return true;
    if (i == a.~Length|length~) return false;
    var key = i + "/" + need;
    if (memo.~ContainsKey|containsKey~(key))
        return ~memo[key]|memo.get(key)~;
    var found = Reach(a, i+1, need, memo)
        || Reach(a, i+1, need-a[i], memo);
    ~memo[key] = found;|memo.put(key, found);~
    return found;
}`,'Reach(new int[]{2,-3},0,-1,new ~Dictionary<string,bool>|HashMap<String,Boolean>~())']
]
module.exports=variants.map(([title,rule,adapt,body,check])=>{
 const expand=s=>[0,1].map(i=>s.replace(/~([^~|]*)\|([^~]*)~/g,(_,a,b)=>i?b:a))
 return {title,rule,adapt,code:expand(body),check:expand(check)}
})


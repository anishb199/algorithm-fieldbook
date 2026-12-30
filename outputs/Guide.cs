using System;
using System.Collections.Generic;
public class Guide {
    // Big O notation
    static int Bits(int n) {
        int count = 0;
        while (n > 0) {
            n /= 2;
            count++;
        }
        return count;
    }

    // Recursion guide
    static long Sum(int[] a, int n) {
        if (n == 0) return 0;
        return Sum(a, n - 1) + a[n - 1];
    }

    // Nested loop complexity
    static long Pairs(int n) {
        long count = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                count++;
        return count;
    }

    // HashMap crash course
    static int Frequency(int[] a, int key) {
        var counts = new Dictionary<int,int>();
        foreach (int x in a)
            counts[x] = counts.GetValueOrDefault(x) + 1;
        return counts.GetValueOrDefault(key);
    }

    // Tree crash course
    public class Node {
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
    }

    // Heap crash course
    static long Join(int[] a) {
        var q = new PriorityQueue<long,long>();
        foreach (int x in a) q.Enqueue(x, x);
        long total = 0;
        while (q.Count > 1) {
            long s = q.Dequeue() + q.Dequeue();
            total += s;
            q.Enqueue(s, s);
        }
        return total;
    }

    // Graph crash course
    static int Distance(int[][] g, int s, int t) {
        int[] d = new int[g.Length];
        Array.Fill(d, -1);
        var q = new Queue<int>();
        d[s] = 0;
        q.Enqueue(s);
        while (q.Count > 0) {
            int v = q.Dequeue();
            if (v == t) return d[v];
            foreach (int w in g[v]) {
                if (d[w] != -1) continue;
                d[w] = d[v] + 1;
                q.Enqueue(w);
            }
        }
        return -1;
    }

    // Graph input types
    static bool[][] Matrix(int n, int[][] edges) {
        bool[][] g = new bool[n][];
        for (int i = 0; i < n; i++)
            g[i] = new bool[n];
        foreach (int[] e in edges)
            g[e[0]][e[1]] = true;
        return g;
    }

    // Data structures in the real world
    static int FirstJob(int[] ids) {
        var seen = new HashSet<int>();
        var jobs = new Queue<int>();
        foreach (int id in ids)
            if (seen.Add(id)) jobs.Enqueue(id);
        return jobs.Count == 0 ? -1 : jobs.Dequeue();
    }

    // Sorting algorithms
    static int[] Sort(int[] a) {
        for (int i = 1; i < a.Length; i++) {
            int x = a[i], j = i;
            while (j > 0 && a[j - 1] > x) {
                a[j] = a[j - 1];
                j--;
            }
            a[j] = x;
        }
        return a;
    }

    // Binary search
    static int Search(int[] a, int x) {
        int lo = 0, hi = a.Length;
        while (lo < hi) {
            int m = lo + (hi - lo) / 2;
            if (a[m] == x) return m;
            if (a[m] < x) lo = m + 1;
            else hi = m;
        }
        return -1;
    }

    // Binary search variations
    static int Lower(int[] a, int x) {
        int lo = 0, hi = a.Length;
        while (lo < hi) {
            int m = lo + (hi - lo) / 2;
            if (a[m] < x) lo = m + 1;
            else hi = m;
        }
        return lo;
    }

    // Sliding window
    static int Longest(int[] a, long budget) {
        long sum = 0;
        int left = 0, best = 0;
        for (int r = 0; r < a.Length; r++) {
            sum += a[r];
            while (sum > budget) sum -= a[left++];
            best = Math.Max(best, r - left + 1);
        }
        return best;
    }

    // Monotonic stack
    static int[] Waits(int[] a) {
        int[] ans = new int[a.Length];
        var s = new Stack<int>();
        for (int i = 0; i < a.Length; i++) {
            while (s.Count > 0 && a[s.Peek()] < a[i]) {
                int j = s.Pop();
                ans[j] = i - j;
            }
            s.Push(i);
        }
        return ans;
    }

    // Top K pattern
    static int Kth(int[] a, int k) {
        var q = new PriorityQueue<int,int>();
        foreach (int x in a) {
            q.Enqueue(x, x);
            if (q.Count > k) q.Dequeue();
        }
        return q.Peek();
    }

    // Backtracking patterns
    static bool Subset(int[] a, int i, long need) {
        if (need == 0) return true;
        if (i == a.Length) return false;
        return Subset(a, i + 1, need)
            || Subset(a, i + 1, need - a[i]);
    }

    // Patterns explained
    static bool PairSum(int[] a, long target) {
        int l = 0, r = a.Length - 1;
        while (l < r) {
            long s = (long)a[l] + a[r];
            if (s == target) return true;
            if (s < target) l++;
            else r--;
        }
        return false;
    }

    // Coding patterns list
    static long[] Prefix(int[] a) {
        long[] p = new long[a.Length + 1];
        for (int i = 0; i < a.Length; i++)
            p[i + 1] = p[i] + a[i];
        return p;
    }

    // Interview terms
    static int[] MoveZeros(int[] a) {
        int write = 0;
        foreach (int x in a)
            if (x != 0) a[write++] = x;
        while (write < a.Length) a[write++] = 0;
        return a;
    }

    // Reverse a linked list
    public class Link {
        public int value;
        public Link next;
        public Link(int v, Link n) {
            value = v;
            next = n;
        }
    }
    static Link Reverse(Link head) {
        Link prev = null;
        while (head != null) {
            Link after = head.next;
            head.next = prev;
            prev = head;
            head = after;
        }
        return prev;
    }

    // Merge intervals
    static int Blocks(int[][] ranges) {
        if (ranges.Length == 0) return 0;
        int count = 1, end = ranges[0][1];
        for (int i = 1; i < ranges.Length; i++) {
            if (ranges[i][0] > end) count++;
            end = Math.Max(end, ranges[i][1]);
        }
        return count;
    }

    // Dynamic programming
    static long Best(int[] a) {
        long older = 0, last = 0;
        foreach (int x in a) {
            long take = older + x;
            long current = Math.Max(last, take);
            older = last;
            last = current;
        }
        return last;
    }

    // Balanced brackets
    static bool Balanced(string text) {
        var s = new Stack<char>();
        foreach (char c in text.ToCharArray()) {
            if (c == '(') s.Push(')');
            else if (c == '[') s.Push(']');
            else if (c == '{') s.Push('}');
            else if (s.Count == 0 || s.Pop() != c)
                return false;
        }
        return s.Count == 0;
    }

    // Values, references and memory
    static int Share(int[] a) {
        int[] b = a;
        b[0] = 7;
        b = new int[]{9};
        return a[0];
    }

    // Collections and generics
    static int Unique(int[] ids) {
        var seen = new HashSet<int>();
        int count = 0;
        foreach (int id in ids)
            if (seen.Add(id)) count++;
        return count;
    }

    // Concurrency and atomic updates
    static int RaceSafe() {
        int count = 0;
        System.Threading.Tasks.Parallel.Invoke(
            () => System.Threading.Interlocked.Increment(ref count),
            () => System.Threading.Interlocked.Increment(ref count));
        return count;
    }

    // Async tasks and futures
    static async System.Threading.Tasks.Task<int> Twice(
        System.Threading.Tasks.Task<int> input) {
        int value = await input;
        return value * 2;
    }
    static int DemoAsync() {
        return Twice(System.Threading.Tasks.Task.FromResult(4))
            .GetAwaiter().GetResult();
    }

    // Resource lifetime and cleanup
    static int ReadOne() {
        using (var reader = new System.IO.StringReader("A")) {
            return reader.Read();
        }
    }

    // S · Single responsibility
    class Billing {
        public int Total(int units) { return units * 3; }
    }
    class Receipt {
        public string Format(int total) {
            return "USD " + total;
        }
    }
    static bool Bill() {
        int total = new Billing().Total(4);
        return new Receipt().Format(total).Equals("USD 12");
    }

    // O · Open–closed
    interface Discount { public int Apply(int price); }
    class Half : Discount {
        public int Apply(int price) { return price / 2; }
    }
    class Regular : Discount {
        public int Apply(int price) { return price; }
    }
    static int Checkout(int price, Discount rule) {
        return rule.Apply(price);
    }

    // L · Liskov substitution
    interface Sized { public int Size(); }
    class Empty : Sized {
        public int Size() { return 0; }
    }
    class Pair : Sized {
        public int Size() { return 2; }
    }
    static int Slots(Sized source) {
        return source.Size() + 1;
    }

    // I · Interface segregation
    interface Printer { public int Print(); }
    interface ScannerPort { public int Scan(); }
    class Basic : Printer {
        public int Print() { return 1; }
    }
    class Combo : Printer, ScannerPort {
        public int Print() { return 1; }
        public int Scan() { return 2; }
    }
    static int Job(Printer p) { return p.Print(); }

    // D · Dependency inversion
    interface ClockPort { public int Hour(); }
    class Fixed : ClockPort {
        public int Hour() { return 9; }
    }
    static bool Due(ClockPort clock) {
        return clock.Hour() >= 9;
    }

    // Factory method
    interface Encoder { public char Separator(); }
    abstract class Exporter {
        protected abstract Encoder Create();
        public char Export() { return Create().Separator(); }
    }
    class Csv : Encoder {
        public char Separator() { return ','; }
    }
    class CsvExport : Exporter {
        protected override Encoder Create() { return new Csv(); }
    }

    // Strategy
    interface Score { public int Cost(int km, int min); }
    class Fast : Score {
        public int Cost(int km, int min) { return min; }
    }
    class ShortRoute : Score {
        public int Cost(int km, int min) { return km; }
    }
    static int Choose(Score s) {
        return s.Cost(5, 20) <= s.Cost(9, 12) ? 1 : 2;
    }

    // Observer
    class Feed {
        List<Action<int>> listeners =
            new List<Action<int>>();
        public void On(Action<int> f) {
            listeners.Add(f);
        }
        public void Emit(int n) {
            foreach (var f in listeners) f(n);
        }
    }
    static int NotifyBoth() {
        var feed = new Feed();
        int[] values = new int[2];
        feed.On(x => values[0] = x);
        feed.On(x => values[1] = x);
        feed.Emit(3);
        return values[0] + values[1];
    }

    // Builder
    class Plan {
        public readonly int attempts;
        public Plan(int n) {
            if (n < 1) throw new ArgumentException();
            attempts = n;
        }
    }
    class PlanBuilder {
        int n = 1;
        public PlanBuilder Attempts(int value) {
            n = value;
            return this;
        }
        public Plan Build() { return new Plan(n); }
    }

    // LINQ and Java Streams
    static int Squares(int[] values) {
        var evens = System.Linq.Enumerable.Where(
            values, x => x % 2 == 0);
        return System.Linq.Enumerable.Sum(evens, x => x*x);
    }

    // Records and equality
    record KeyPair(int Zone, int Id);
    static int KeyCount() {
        var set = new HashSet<KeyPair>();
        set.Add(new KeyPair(2,7));
        set.Add(new KeyPair(2,7));
        return set.Count;
    }

    // Generic variance
    static int ReadCount(IEnumerable<object> source) {
        int n = 0;
        foreach (object x in source) n++;
        return n;
    }
    static int ReadDemo() {
        var names = new List<string>();
        names.Add("Ada");
        return ReadCount(names);
    }

    // Missing values and defaults
    static int FirstValid(int[] a) {
        int? result = null;
        foreach (int x in a) {
            if (x >= 0) { result = x; break; }
        }
        return result ?? -1;
    }

    // Locking compound actions
    class Seat {
        private readonly object gate = new object();
        private int left = 1;
        public bool Take() {
            lock (gate) {
                if (left == 0) return false;
                left--;
                return true;
            }
        }
    }
    static bool SeatTest() {
        var s = new Seat();
        return s.Take() && !s.Take();
    }

    // Exceptions and recovery
    static int Attempts(string text) {
        return int.TryParse(text, out int n) && n > 0 ? n : 1;
    }

    // Adapter
    interface Millis { public long Read(); }
    class LegacyTimer {
        public int Seconds() { return 3; }
    }
    class TimerAdapter : Millis {
        private LegacyTimer source;
        public TimerAdapter(LegacyTimer src) { source = src; }
        public long Read() { return 1000L * source.Seconds(); }
    }

    // Decorator
    interface Quote { public int Price(); }
    class BaseQuote : Quote {
        public int Price() { return 10; }
    }
    class Fee : Quote {
        private Quote inner;
        public Fee(Quote q) { inner = q; }
        public int Price() { return inner.Price() + 2; }
    }

    // Command
    interface Edit { public void Run(); public void Undo(); }
    class AddEdit : Edit {
        private int[] cell;
        private int delta;
        private bool applied;
        public AddEdit(int[] c, int d) { cell=c; delta=d; }
        public void Run() {
            if (!applied) cell[0] += delta;
            applied = true;
        }
        public void Undo() {
            if (applied) cell[0] -= delta;
            applied = false;
        }
    }
    static int EditDemo() {
        int[] a = {5};
        var edit = new AddEdit(a, 2);
        edit.Run(); edit.Undo(); edit.Undo();
        return a[0];
    }

    // State
    interface GateState {
        public GateState Coin();
        public GateState Push();
    }
    class Locked : GateState {
        public GateState Coin() { return new Unlocked(); }
        public GateState Push() { return this; }
    }
    class Unlocked : GateState {
        public GateState Coin() { return this; }
        public GateState Push() { return new Locked(); }
    }
    static bool GateDemo() {
        GateState s = new Locked();
        s = s.Push().Coin().Push();
        return s is Locked;
    }

    // Composite
    interface Entry { public long Size(); }
    class FileItem : Entry {
        private long bytes;
        public FileItem(long b) { bytes=b; }
        public long Size() { return bytes; }
    }
    class Folder : Entry {
        private Entry[] children;
        public Folder(Entry[] c) { children=c; }
        public long Size() {
            long total = 0;
            foreach (Entry e in children) total += e.Size();
            return total;
        }
    }

    // Parking lot
    class Bay {
        private long active, serial;
        public long Park() {
            if (active != 0) return 0;
            active = ++serial;
            return active;
        }
        public bool Exit(long id) {
            if (id == 0 || id != active) return false;
            active = 0;
            return true;
        }
    }
    static bool ParkingDemo() {
        var b = new Bay();
        long id = b.Park();
        if (b.Park()!=0 || !b.Exit(id)) return false;
        long next = b.Park();
        return next!=id && !b.Exit(id) && b.Exit(next);
    }

    // Elevator controller
    class Lift {
        private int floor, target;
        private bool open;
        public bool IsOpen() { return open; }
        public bool Request(int f) {
            if (open || floor!=target || f<0 || f>9) return false;
            target=f;
            open = floor==target;
            return true;
        }
        public void Tick() {
            if (open || floor==target) return;
            floor += target>floor ? 1 : -1;
            open = floor==target;
        }
        public void Close() { open=false; }
    }
    static bool LiftDemo() {
        var car = new Lift();
        car.Request(2); car.Tick();
        if (car.IsOpen() || car.Request(3)) return false;
        car.Tick();
        return car.IsOpen() && !car.Request(1);
    }

    // Vending machine
    class Vend {
        private int stock=1, credit;
        private bool pending;
        public void Coin() {
            if (!pending && credit<2) credit++;
        }
        public bool Reserve() {
            if (pending || stock==0 || credit!=2) return false;
            stock--; pending=true; return true;
        }
        public void Finish(bool ok) {
            if (!pending) return;
            if (ok) credit=0; else stock++;
            pending=false;
        }
    }
    static bool VendDemo() {
        var v=new Vend();
        v.Coin(); if (v.Reserve()) return false;
        v.Coin(); if (!v.Reserve()) return false;
        v.Finish(false); if (!v.Reserve()) return false;
        v.Finish(true);
        return !v.Reserve();
    }

    // Token bucket rate limiter
    class Bucket {
        private int tokens=2, last=0;
        public bool Allow(int tick) {
            if (tick<last) return false;
            tokens=Math.Min(2, tokens + Math.Min(2, tick-last));
            last=tick;
            if (tokens==0) return false;
            tokens--; return true;
        }
    }
    static bool BucketDemo() {
        var b=new Bucket();
        return b.Allow(0) && b.Allow(0) && !b.Allow(0)
            && b.Allow(1) && !b.Allow(1);
    }

    // Capacity and load balancing
    static long Workers(int peak, int safe, int spare) {
        if (peak < 0 || safe <= 0 || spare < 0)
            throw new ArgumentException();
        return (peak + (long)safe - 1) / safe + spare;
    }

    // Cache-aside and stale reads
    static long Misses(int reads, int hitPercent) {
        return ((long)reads * (100-hitPercent) + 99) / 100;
    }

    // Sharding and hot keys
    static int Route(int id, int[] hosts) {
        return hosts[id % hosts.Length];
    }

    // Queues and idempotency
    static int Applied(int[] events) {
        var ids = new HashSet<int>();
        foreach (int id in events) ids.Add(id);
        return ids.Count;
    }

    // SQL joins and cardinality
    static int LeftRows(int[] matches) {
        int rows = 0;
        foreach (int n in matches)
            rows += Math.Max(1,n);
        return rows;
    }

    // Composite indexes
    static int Since(int[] times, int start) {
        int lo=0, hi=times.Length;
        while (lo<hi) {
            int m=lo+(hi-lo)/2;
            if (times[m]<start) lo=m+1;
            else hi=m;
        }
        return lo;
    }

    // Transactions and isolation
    static int Debit(int balance, int amount) {
        if (amount<=0 || balance<amount) return balance;
        return balance-amount;
    }

    // Keyset pagination
    static bool After(int time, int id, int t, int last) {
        return time<t || (time==t && id<last);
    }

    // DNS resolution and TTL
    static long DnsLeft(long age, long ttl) {
        return Math.Max(0L,ttl-age);
    }

    // HTTP methods and retries
    static bool Replay(string method, bool dedup) {
        return "GET".Equals(method)
            || "PUT".Equals(method)
            || "DELETE".Equals(method)
            || ("POST".Equals(method) && dedup);
    }

    // TCP streams and framing
    static int Frames(int[] bytes) {
        int pos=0, count=0;
        while (pos<bytes.Length) {
            int size=bytes[pos++];
            if (size<0 || size>255 ||
                size>bytes.Length-pos) break;
            pos+=size;
            count++;
        }
        return count;
    }

    // HTTP caching and validators
    static int CacheStep(int age, int lifetime, bool same) {
        if (age<lifetime) return 0; // no request
        return same ? 304 : 200;
    }

    // Processes and threads
    static long MemoryMiB(int p, int t, int buf, int stack) {
        return p*(buf+(long)t*stack);
    }

    // Round-robin scheduling
    static long Slices(int burst, int quantum) {
        return (burst+(long)quantum-1)/quantum;
    }

    // Virtual memory and LRU
    static int PageMisses(int[] pages) {
        int recent=-1, other=-1, misses=0;
        foreach (int p in pages) {
            if (p==recent) continue;
            if (p!=other) misses++;
            other=recent;
            recent=p;
        }
        return misses;
    }

    // Deadlocks and lock ordering
    static bool Ordered(int[] ranks) {
        for (int i=1;i<ranks.Length;i++)
            if (ranks[i]<=ranks[i-1]) return false;
        return true;
    }
    // First true in a range
    static int FirstTrue(int lo, int hi, Func<int,bool> ok) {
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ok(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    // Fixed window maximum sum
    static long MaxWindow(int[] a, int k) {
        if (k < 1 || k > a.Length)
            throw new ArgumentException();
        long sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        long best = sum;
        for (int r = k; r < a.Length; r++) {
            sum += (long)a[r] - a[r-k];
            best = Math.Max(best, sum);
        }
        return best;
    }
    // Exact sum with negative values
    static long CountRanges(int[] a, int target) {
        var seen = new Dictionary<long,long>();
        seen[0] = 1;
        long sum = 0, count = 0;
        foreach (int x in a) {
            sum += x;
            count += seen.GetValueOrDefault(sum-target);
            seen[sum] = seen.GetValueOrDefault(sum) + 1;
        }
        return count;
    }
    // Multi-source BFS
    static int[] Nearest(int[][] g, int[] starts) {
        int[] d = new int[g.Length];
        Array.Fill(d, -1);
        var q = new Queue<int>();
        foreach (int s in starts) {
            if (d[s] == 0) continue;
            d[s] = 0;
            q.Enqueue(s);
        }
        while (q.Count > 0) {
            int u = q.Dequeue();
            foreach (int v in g[u]) {
                if (d[v] >= 0) continue;
                d[v] = d[u] + 1;
                q.Enqueue(v);
            }
        }
        return d;
    }
    // Partition around a pivot
    static int Partition(int[] a, int pivot) {
        int w = 0;
        for (int r = 0; r < a.Length; r++) {
            if (a[r] >= pivot) continue;
            int temp = a[w];
            a[w++] = a[r];
            a[r] = temp;
        }
        return w;
    }
    // Memoized subset search
    static bool Reach(int[] a, int i, long need,
        Dictionary<string,bool> memo) {
        if (need == 0) return true;
        if (i == a.Length) return false;
        var key = i + "/" + need;
        if (memo.ContainsKey(key))
            return memo[key];
        var found = Reach(a, i+1, need, memo)
            || Reach(a, i+1, need-a[i], memo);
        memo[key] = found;
        return found;
    }
    public static void Main() {
        if (!(Bits(13)==4 && Bits(0)==0)) throw new Exception("Big O notation");
        if (!(Sum(new int[]{3,4},2)==7)) throw new Exception("Recursion guide");
        if (!(Pairs(5)==10)) throw new Exception("Nested loop complexity");
        if (!(Frequency(new int[]{2,2,3},2)==2)) throw new Exception("HashMap crash course");
        if (!(Find(new Node(4),4) && !Find(null,1))) throw new Exception("Tree crash course");
        if (!(Join(new int[]{2,3,4})==14)) throw new Exception("Heap crash course");
        if (!(Distance(new int[][]{new int[]{1},new int[]{}},0,1)==1)) throw new Exception("Graph crash course");
        if (!(Matrix(2,new int[][]{new int[]{0,1}})[0][1])) throw new Exception("Graph input types");
        if (!(FirstJob(new int[]{7,7,3})==7)) throw new Exception("Data structures in the real world");
        if (!(Sort(new int[]{3,1,2})[1]==2)) throw new Exception("Sorting algorithms");
        if (!(Search(new int[]{1,4,6},6)==2 && Search(new int[]{},1)==-1)) throw new Exception("Binary search");
        if (!(Lower(new int[]{1,3,3,5},3)==1)) throw new Exception("Binary search variations");
        if (!(Longest(new int[]{2,1,4,1,1},6)==3)) throw new Exception("Sliding window");
        if (!(Waits(new int[]{4,4,6})[0]==2)) throw new Exception("Monotonic stack");
        if (!(Kth(new int[]{9,9,2},2)==9)) throw new Exception("Top K pattern");
        if (!(Subset(new int[]{5,-2},0,3))) throw new Exception("Backtracking patterns");
        if (!(PairSum(new int[]{1,3,7,9},10) && !PairSum(new int[]{5},10))) throw new Exception("Patterns explained");
        if (!(Prefix(new int[]{4,-1,7})[3]==10)) throw new Exception("Coding patterns list");
        if (!(MoveZeros(new int[]{0,4,0,2})[1]==2)) throw new Exception("Interview terms");
        if (!(Reverse(new Link(1,new Link(2,null))).value==2 && Reverse(null)==null)) throw new Exception("Reverse a linked list");
        if (!(Blocks(new int[][]{new int[]{1,4},new int[]{2,3},new int[]{4,6},new int[]{8,9}})==2)) throw new Exception("Merge intervals");
        if (!(Best(new int[]{2,7,9,3,1})==12 && Best(new int[]{-4})==0)) throw new Exception("Dynamic programming");
        if (!(Balanced("([])") && !Balanced("([)]") && !Balanced("("))) throw new Exception("Balanced brackets");
        if (!(Share(new int[]{3})==7)) throw new Exception("Values, references and memory");
        if (!(Unique(new int[]{5,5,2})==2)) throw new Exception("Collections and generics");
        if (!(RaceSafe()==2)) throw new Exception("Concurrency and atomic updates");
        if (!(DemoAsync()==8)) throw new Exception("Async tasks and futures");
        if (!(ReadOne()==65)) throw new Exception("Resource lifetime and cleanup");
        if (!(Bill())) throw new Exception("S · Single responsibility");
        if (!(Checkout(20,new Half())==10 && Checkout(20,new Regular())==20)) throw new Exception("O · Open–closed");
        if (!(Slots(new Empty())==1 && Slots(new Pair())==3)) throw new Exception("L · Liskov substitution");
        if (!(Job(new Basic())==1 && Job(new Combo())==1 && new Combo().Scan()==2)) throw new Exception("I · Interface segregation");
        if (!(Due(new Fixed()))) throw new Exception("D · Dependency inversion");
        if (!(new CsvExport().Export()==',')) throw new Exception("Factory method");
        if (!(Choose(new Fast())==2 && Choose(new ShortRoute())==1)) throw new Exception("Strategy");
        if (!(NotifyBoth()==6)) throw new Exception("Observer");
        if (!(new PlanBuilder().Attempts(3).Build().attempts==3 && new PlanBuilder().Build().attempts==1)) throw new Exception("Builder");
        if (!(Squares(new int[]{1,2,3,4})==20 && Squares(new int[]{})==0)) throw new Exception("LINQ and Java Streams");
        if (!(KeyCount()==1)) throw new Exception("Records and equality");
        if (!(ReadDemo()==1)) throw new Exception("Generic variance");
        if (!(FirstValid(new int[]{-2,0,4})==0 && FirstValid(new int[]{})==-1)) throw new Exception("Missing values and defaults");
        if (!(SeatTest())) throw new Exception("Locking compound actions");
        if (!(Attempts("4")==4 && Attempts("bad")==1 && Attempts("-1")==1)) throw new Exception("Exceptions and recovery");
        if (!(new TimerAdapter(new LegacyTimer()).Read()==3000)) throw new Exception("Adapter");
        if (!(new Fee(new Fee(new BaseQuote())).Price()==14)) throw new Exception("Decorator");
        if (!(EditDemo()==5)) throw new Exception("Command");
        if (!(GateDemo())) throw new Exception("State");
        if (!(new Folder(new Entry[]{new FileItem(3),new FileItem(4)}).Size()==7)) throw new Exception("Composite");
        if (!(ParkingDemo())) throw new Exception("Parking lot");
        if (!(LiftDemo())) throw new Exception("Elevator controller");
        if (!(VendDemo())) throw new Exception("Vending machine");
        if (!(BucketDemo())) throw new Exception("Token bucket rate limiter");
        if (!(Workers(1201,300,1)==6 && Workers(1200,300,1)==5)) throw new Exception("Capacity and load balancing");
        if (!(Misses(10000,95)==500 && Misses(100,0)==100)) throw new Exception("Cache-aside and stale reads");
        if (!(Route(9,new int[]{0,1,0,1})==1 && Route(9,new int[]{0,2,0,1})==2)) throw new Exception("Sharding and hot keys");
        if (!(Applied(new int[]{8,8,9})==2)) throw new Exception("Queues and idempotency");
        if (!(LeftRows(new int[]{2,0})==3)) throw new Exception("SQL joins and cardinality");
        if (!(Since(new int[]{1,4,4,7},4)==1)) throw new Exception("Composite indexes");
        if (!(Debit(Debit(10,7),7)==3 && Debit(10,-1)==10)) throw new Exception("Transactions and isolation");
        if (!(After(7,4,7,5) && !After(7,5,7,5) && !After(8,1,7,5))) throw new Exception("Keyset pagination");
        if (!(DnsLeft(40,60)==20 && DnsLeft(60,60)==0)) throw new Exception("DNS resolution and TTL");
        if (!(Replay("DELETE",false) && !Replay("POST",false) && Replay("POST",true))) throw new Exception("HTTP methods and retries");
        if (!(Frames(new int[]{2,65})==0 && Frames(new int[]{2,65,66,1,67})==2)) throw new Exception("TCP streams and framing");
        if (!(CacheStep(2,5,false)==0 && CacheStep(5,5,true)==304 && CacheStep(6,5,false)==200)) throw new Exception("HTTP caching and validators");
        if (!(MemoryMiB(1,4,100,2)==108 && MemoryMiB(4,1,100,2)==408)) throw new Exception("Processes and threads");
        if (!(Slices(5,2)==3 && Slices(2,2)==1)) throw new Exception("Round-robin scheduling");
        if (!(PageMisses(new int[]{1,2,1,3})==3 && PageMisses(new int[]{1,1})==1)) throw new Exception("Virtual memory and LRU");
        if (!(Ordered(new int[]{2,5}) && !Ordered(new int[]{5,2}) && !Ordered(new int[]{2,2}))) throw new Exception("Deadlocks and lock ordering");
        if (!(Bits(1)==1)) throw new Exception("Edge 0");
        if (!(Sum(new int[]{},0)==0)) throw new Exception("Edge 1");
        if (!(Pairs(1)==0)) throw new Exception("Edge 2");
        if (!(Frequency(new int[]{},8)==0)) throw new Exception("Edge 3");
        if (!(!Find(new Node(1),2))) throw new Exception("Edge 4");
        if (!(Join(new int[]{2})==0)) throw new Exception("Edge 5");
        if (!(Distance(new int[][]{new int[]{},new int[]{}},0,1)==-1)) throw new Exception("Edge 6");
        if (!(!Matrix(2,new int[][]{new int[]{0,1}})[1][0])) throw new Exception("Edge 7");
        if (!(FirstJob(new int[]{})==-1)) throw new Exception("Edge 8");
        if (!(Sort(new int[]{2,2,1})[0]==1)) throw new Exception("Edge 9");
        if (!(Search(new int[]{4},5)==-1)) throw new Exception("Edge 10");
        if (!(Lower(new int[]{1,2},3)==2)) throw new Exception("Edge 11");
        if (!(Longest(new int[]{0,0,1},0)==2)) throw new Exception("Edge 12");
        if (!(Waits(new int[]{2,2})[0]==0)) throw new Exception("Edge 13");
        if (!(Kth(new int[]{-2,-5},1)==-2)) throw new Exception("Edge 14");
        if (!(!Subset(new int[]{1,2},0,4))) throw new Exception("Edge 15");
        if (!(!PairSum(new int[]{1,2},4))) throw new Exception("Edge 16");
        if (!(Prefix(new int[]{})[0]==0)) throw new Exception("Edge 17");
        if (!(MoveZeros(new int[]{0,0})[1]==0)) throw new Exception("Edge 18");
        if (!(Reverse(new Link(7,null)).value==7)) throw new Exception("Edge 19");
        if (!(Blocks(new int[][]{})==0)) throw new Exception("Edge 20");
        if (!(Best(new int[]{})==0)) throw new Exception("Edge 21");
        if (!(!Balanced("]") && Balanced(""))) throw new Exception("Edge 22");
        if (!(Share(new int[]{0,1})==7)) throw new Exception("Edge 23");
        if (!(Unique(new int[]{})==0)) throw new Exception("Edge 24");
        if (!(FirstTrue(0,10,x => x>=6)==6 && FirstTrue(0,5,x => false)==5)) throw new Exception("Edge 25");
        if (!(MaxWindow(new int[]{-5,-2,-1},2)==-3)) throw new Exception("Edge 26");
        if (!(CountRanges(new int[]{1,-1,0},0)==3)) throw new Exception("Edge 27");
        if (!(Nearest(new int[][]{new int[]{1},new int[]{},new int[]{1}},new int[]{0,2})[1]==1)) throw new Exception("Edge 28");
        if (!(Partition(new int[]{4,1,3,2},3)==2)) throw new Exception("Edge 29");
        if (!(Reach(new int[]{2,-3},0,-1,new Dictionary<string,bool>()))) throw new Exception("Edge 30");
        Console.WriteLine("99 checks passed");
    }
}

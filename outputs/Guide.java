import java.util.*;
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
        var counts = new HashMap<Integer,Integer>();
        for (int x : a)
            counts.merge(x, 1, Integer::sum);
        return counts.getOrDefault(key, 0);
    }

    // Tree crash course
    static class Node {
        public int key;
        public Node left, right;
        public Node(int k) { key = k; }
    }
    static boolean Find(Node root, int x) {
        while (root != null) {
            if (root.key == x) return true;
            root = x < root.key ? root.left : root.right;
        }
        return false;
    }

    // Heap crash course
    static long Join(int[] a) {
        var q = new PriorityQueue<Long>();
        for (int x : a) q.add((long)x);
        long total = 0;
        while (q.size() > 1) {
            long s = q.remove() + q.remove();
            total += s;
            q.add(s);
        }
        return total;
    }

    // Graph crash course
    static int Distance(int[][] g, int s, int t) {
        int[] d = new int[g.length];
        Arrays.fill(d, -1);
        var q = new ArrayDeque<Integer>();
        d[s] = 0;
        q.add(s);
        while (q.size() > 0) {
            int v = q.remove();
            if (v == t) return d[v];
            for (int w : g[v]) {
                if (d[w] != -1) continue;
                d[w] = d[v] + 1;
                q.add(w);
            }
        }
        return -1;
    }

    // Graph input types
    static boolean[][] Matrix(int n, int[][] edges) {
        boolean[][] g = new boolean[n][];
        for (int i = 0; i < n; i++)
            g[i] = new boolean[n];
        for (int[] e : edges)
            g[e[0]][e[1]] = true;
        return g;
    }

    // Data structures in the real world
    static int FirstJob(int[] ids) {
        var seen = new HashSet<Integer>();
        var jobs = new ArrayDeque<Integer>();
        for (int id : ids)
            if (seen.add(id)) jobs.add(id);
        return jobs.size() == 0 ? -1 : jobs.remove();
    }

    // Sorting algorithms
    static int[] Sort(int[] a) {
        for (int i = 1; i < a.length; i++) {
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
        int lo = 0, hi = a.length;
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
        int lo = 0, hi = a.length;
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
        for (int r = 0; r < a.length; r++) {
            sum += a[r];
            while (sum > budget) sum -= a[left++];
            best = Math.max(best, r - left + 1);
        }
        return best;
    }

    // Monotonic stack
    static int[] Waits(int[] a) {
        int[] ans = new int[a.length];
        var s = new ArrayDeque<Integer>();
        for (int i = 0; i < a.length; i++) {
            while (s.size() > 0 && a[s.peek()] < a[i]) {
                int j = s.pop();
                ans[j] = i - j;
            }
            s.push(i);
        }
        return ans;
    }

    // Top K pattern
    static int Kth(int[] a, int k) {
        var q = new PriorityQueue<Integer>();
        for (int x : a) {
            q.add(x);
            if (q.size() > k) q.remove();
        }
        return q.element();
    }

    // Backtracking patterns
    static boolean Subset(int[] a, int i, long need) {
        if (need == 0) return true;
        if (i == a.length) return false;
        return Subset(a, i + 1, need)
            || Subset(a, i + 1, need - a[i]);
    }

    // Patterns explained
    static boolean PairSum(int[] a, long target) {
        int l = 0, r = a.length - 1;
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
        long[] p = new long[a.length + 1];
        for (int i = 0; i < a.length; i++)
            p[i + 1] = p[i] + a[i];
        return p;
    }

    // Interview terms
    static int[] MoveZeros(int[] a) {
        int write = 0;
        for (int x : a)
            if (x != 0) a[write++] = x;
        while (write < a.length) a[write++] = 0;
        return a;
    }

    // Reverse a linked list
    static class Link {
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
        if (ranges.length == 0) return 0;
        int count = 1, end = ranges[0][1];
        for (int i = 1; i < ranges.length; i++) {
            if (ranges[i][0] > end) count++;
            end = Math.max(end, ranges[i][1]);
        }
        return count;
    }

    // Dynamic programming
    static long Best(int[] a) {
        long older = 0, last = 0;
        for (int x : a) {
            long take = older + x;
            long current = Math.max(last, take);
            older = last;
            last = current;
        }
        return last;
    }

    // Balanced brackets
    static boolean Balanced(String text) {
        var s = new ArrayDeque<Character>();
        for (char c : text.toCharArray()) {
            if (c == '(') s.push(')');
            else if (c == '[') s.push(']');
            else if (c == '{') s.push('}');
            else if (s.size() == 0 || s.pop() != c)
                return false;
        }
        return s.size() == 0;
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
        var seen = new HashSet<Integer>();
        int count = 0;
        for (int id : ids)
            if (seen.add(id)) count++;
        return count;
    }

    // Concurrency and atomic updates
    static int RaceSafe() {
        var count = new java.util.concurrent.atomic.AtomicInteger();
        var a = new Thread(count::incrementAndGet);
        var b = new Thread(count::incrementAndGet);
        a.start();
        b.start();
        try {
            a.join();
            b.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException(e);
        }
        return count.get();
    }

    // Async tasks and futures
    static java.util.concurrent.CompletableFuture<Integer> Twice(
        java.util.concurrent.CompletableFuture<Integer> input) {
        return input.thenApply(x -> x * 2);
    }
    static int DemoAsync() {
        return Twice(java.util.concurrent.CompletableFuture
            .completedFuture(4)).join();
    }

    // Resource lifetime and cleanup
    static int ReadOne() {
        try (var reader = new java.io.StringReader("A")) {
            return reader.read();
        } catch (java.io.IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    // S · Single responsibility
    static class Billing {
        public int Total(int units) { return units * 3; }
    }
    static class Receipt {
        public String Format(int total) {
            return "USD " + total;
        }
    }
    static boolean Bill() {
        int total = new Billing().Total(4);
        return new Receipt().Format(total).equals("USD 12");
    }

    // O · Open–closed
    interface Discount { int Apply(int price); }
    static class Half implements Discount {
        public int Apply(int price) { return price / 2; }
    }
    static class Regular implements Discount {
        public int Apply(int price) { return price; }
    }
    static int Checkout(int price, Discount rule) {
        return rule.Apply(price);
    }

    // L · Liskov substitution
    interface Sized { int Size(); }
    static class Empty implements Sized {
        public int Size() { return 0; }
    }
    static class Pair implements Sized {
        public int Size() { return 2; }
    }
    static int Slots(Sized source) {
        return source.Size() + 1;
    }

    // I · Interface segregation
    interface Printer { int Print(); }
    interface ScannerPort { int Scan(); }
    static class Basic implements Printer {
        public int Print() { return 1; }
    }
    static class Combo implements Printer, ScannerPort {
        public int Print() { return 1; }
        public int Scan() { return 2; }
    }
    static int Job(Printer p) { return p.Print(); }

    // D · Dependency inversion
    interface ClockPort { int Hour(); }
    static class Fixed implements ClockPort {
        public int Hour() { return 9; }
    }
    static boolean Due(ClockPort clock) {
        return clock.Hour() >= 9;
    }

    // Factory method
    interface Encoder { char Separator(); }
    static abstract class Exporter {
        protected abstract Encoder Create();
        public char Export() { return Create().Separator(); }
    }
    static class Csv implements Encoder {
        public char Separator() { return ','; }
    }
    static class CsvExport extends Exporter {
        protected Encoder Create() { return new Csv(); }
    }

    // Strategy
    interface Score { int Cost(int km, int min); }
    static class Fast implements Score {
        public int Cost(int km, int min) { return min; }
    }
    static class ShortRoute implements Score {
        public int Cost(int km, int min) { return km; }
    }
    static int Choose(Score s) {
        return s.Cost(5, 20) <= s.Cost(9, 12) ? 1 : 2;
    }

    // Observer
    static class Feed {
        List<java.util.function.IntConsumer> listeners =
            new ArrayList<>();
        public void On(java.util.function.IntConsumer f) {
            listeners.add(f);
        }
        public void Emit(int n) {
            for (var f : listeners) f.accept(n);
        }
    }
    static int NotifyBoth() {
        var feed = new Feed();
        int[] values = new int[2];
        feed.On(x -> values[0] = x);
        feed.On(x -> values[1] = x);
        feed.Emit(3);
        return values[0] + values[1];
    }

    // Builder
    static class Plan {
        public final int attempts;
        public Plan(int n) {
            if (n < 1) throw new IllegalArgumentException();
            attempts = n;
        }
    }
    static class PlanBuilder {
        int n = 1;
        public PlanBuilder Attempts(int value) {
            n = value;
            return this;
        }
        public Plan Build() { return new Plan(n); }
    }

    // LINQ and Java Streams
    static int Squares(int[] values) {
        return Arrays.stream(values)
            .filter(x -> x % 2 == 0)
            .map(x -> x*x)
            .sum();
    }

    // Records and equality
    record KeyPair(int zone, int id) {}
    static int KeyCount() {
        var set = new HashSet<KeyPair>();
        set.add(new KeyPair(2,7));
        set.add(new KeyPair(2,7));
        return set.size();
    }

    // Generic variance
    static int ReadCount(List<?> source) {
        int n = 0;
        for (Object x : source) n++;
        return n;
    }
    static int ReadDemo() {
        var names = new ArrayList<String>();
        names.add("Ada");
        return ReadCount(names);
    }

    // Missing values and defaults
    static int FirstValid(int[] a) {
        return Arrays.stream(a)
            .filter(x -> x >= 0)
            .findFirst().orElse(-1);
    }

    // Locking compound actions
    static class Seat {
        private final Object gate = new Object();
        private int left = 1;
        public boolean Take() {
            synchronized (gate) {
                if (left == 0) return false;
                left--;
                return true;
            }
        }
    }
    static boolean SeatTest() {
        var s = new Seat();
        return s.Take() && !s.Take();
    }

    // Exceptions and recovery
    static int Attempts(String text) {
        try {
            int n = Integer.parseInt(text);
            return n > 0 ? n : 1;
        } catch (NumberFormatException invalid) {
            return 1;
        }
    }

    // Adapter
    interface Millis { long Read(); }
    static class LegacyTimer {
        public int Seconds() { return 3; }
    }
    static class TimerAdapter implements Millis {
        private LegacyTimer source;
        public TimerAdapter(LegacyTimer src) { source = src; }
        public long Read() { return 1000L * source.Seconds(); }
    }

    // Decorator
    interface Quote { int Price(); }
    static class BaseQuote implements Quote {
        public int Price() { return 10; }
    }
    static class Fee implements Quote {
        private Quote inner;
        public Fee(Quote q) { inner = q; }
        public int Price() { return inner.Price() + 2; }
    }

    // Command
    interface Edit { void Run(); void Undo(); }
    static class AddEdit implements Edit {
        private int[] cell;
        private int delta;
        private boolean applied;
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
        GateState Coin();
        GateState Push();
    }
    static class Locked implements GateState {
        public GateState Coin() { return new Unlocked(); }
        public GateState Push() { return this; }
    }
    static class Unlocked implements GateState {
        public GateState Coin() { return this; }
        public GateState Push() { return new Locked(); }
    }
    static boolean GateDemo() {
        GateState s = new Locked();
        s = s.Push().Coin().Push();
        return s instanceof Locked;
    }

    // Composite
    interface Entry { long Size(); }
    static class FileItem implements Entry {
        private long bytes;
        public FileItem(long b) { bytes=b; }
        public long Size() { return bytes; }
    }
    static class Folder implements Entry {
        private Entry[] children;
        public Folder(Entry[] c) { children=c; }
        public long Size() {
            long total = 0;
            for (Entry e : children) total += e.Size();
            return total;
        }
    }

    // Parking lot
    static class Bay {
        private long active, serial;
        public long Park() {
            if (active != 0) return 0;
            active = ++serial;
            return active;
        }
        public boolean Exit(long id) {
            if (id == 0 || id != active) return false;
            active = 0;
            return true;
        }
    }
    static boolean ParkingDemo() {
        var b = new Bay();
        long id = b.Park();
        if (b.Park()!=0 || !b.Exit(id)) return false;
        long next = b.Park();
        return next!=id && !b.Exit(id) && b.Exit(next);
    }

    // Elevator controller
    static class Lift {
        private int floor, target;
        private boolean open;
        public boolean IsOpen() { return open; }
        public boolean Request(int f) {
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
    static boolean LiftDemo() {
        var car = new Lift();
        car.Request(2); car.Tick();
        if (car.IsOpen() || car.Request(3)) return false;
        car.Tick();
        return car.IsOpen() && !car.Request(1);
    }

    // Vending machine
    static class Vend {
        private int stock=1, credit;
        private boolean pending;
        public void Coin() {
            if (!pending && credit<2) credit++;
        }
        public boolean Reserve() {
            if (pending || stock==0 || credit!=2) return false;
            stock--; pending=true; return true;
        }
        public void Finish(boolean ok) {
            if (!pending) return;
            if (ok) credit=0; else stock++;
            pending=false;
        }
    }
    static boolean VendDemo() {
        var v=new Vend();
        v.Coin(); if (v.Reserve()) return false;
        v.Coin(); if (!v.Reserve()) return false;
        v.Finish(false); if (!v.Reserve()) return false;
        v.Finish(true);
        return !v.Reserve();
    }

    // Token bucket rate limiter
    static class Bucket {
        private int tokens=2, last=0;
        public boolean Allow(int tick) {
            if (tick<last) return false;
            tokens=Math.min(2, tokens + Math.min(2, tick-last));
            last=tick;
            if (tokens==0) return false;
            tokens--; return true;
        }
    }
    static boolean BucketDemo() {
        var b=new Bucket();
        return b.Allow(0) && b.Allow(0) && !b.Allow(0)
            && b.Allow(1) && !b.Allow(1);
    }

    // Capacity and load balancing
    static long Workers(int peak, int safe, int spare) {
        if (peak < 0 || safe <= 0 || spare < 0)
            throw new IllegalArgumentException();
        return (peak + (long)safe - 1) / safe + spare;
    }

    // Cache-aside and stale reads
    static long Misses(int reads, int hitPercent) {
        return ((long)reads * (100-hitPercent) + 99) / 100;
    }

    // Sharding and hot keys
    static int Route(int id, int[] hosts) {
        return hosts[id % hosts.length];
    }

    // Queues and idempotency
    static int Applied(int[] events) {
        var ids = new HashSet<Integer>();
        for (int id : events) ids.add(id);
        return ids.size();
    }

    // SQL joins and cardinality
    static int LeftRows(int[] matches) {
        int rows = 0;
        for (int n : matches)
            rows += Math.max(1,n);
        return rows;
    }

    // Composite indexes
    static int Since(int[] times, int start) {
        int lo=0, hi=times.length;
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
    static boolean After(int time, int id, int t, int last) {
        return time<t || (time==t && id<last);
    }

    // DNS resolution and TTL
    static long DnsLeft(long age, long ttl) {
        return Math.max(0L,ttl-age);
    }

    // HTTP methods and retries
    static boolean Replay(String method, boolean dedup) {
        return "GET".equals(method)
            || "PUT".equals(method)
            || "DELETE".equals(method)
            || ("POST".equals(method) && dedup);
    }

    // TCP streams and framing
    static int Frames(int[] bytes) {
        int pos=0, count=0;
        while (pos<bytes.length) {
            int size=bytes[pos++];
            if (size<0 || size>255 ||
                size>bytes.length-pos) break;
            pos+=size;
            count++;
        }
        return count;
    }

    // HTTP caching and validators
    static int CacheStep(int age, int lifetime, boolean same) {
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
        for (int p : pages) {
            if (p==recent) continue;
            if (p!=other) misses++;
            other=recent;
            recent=p;
        }
        return misses;
    }

    // Deadlocks and lock ordering
    static boolean Ordered(int[] ranks) {
        for (int i=1;i<ranks.length;i++)
            if (ranks[i]<=ranks[i-1]) return false;
        return true;
    }
    // First true in a range
    static int FirstTrue(int lo, int hi, java.util.function.IntPredicate ok) {
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ok.test(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
    // Fixed window maximum sum
    static long MaxWindow(int[] a, int k) {
        if (k < 1 || k > a.length)
            throw new IllegalArgumentException();
        long sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        long best = sum;
        for (int r = k; r < a.length; r++) {
            sum += (long)a[r] - a[r-k];
            best = Math.max(best, sum);
        }
        return best;
    }
    // Exact sum with negative values
    static long CountRanges(int[] a, int target) {
        var seen = new HashMap<Long,Long>();
        seen.put(0L, 1L);
        long sum = 0, count = 0;
        for (int x : a) {
            sum += x;
            count += seen.getOrDefault(sum-target, 0L);
            seen.merge(sum, 1L, Long::sum);
        }
        return count;
    }
    // Multi-source BFS
    static int[] Nearest(int[][] g, int[] starts) {
        int[] d = new int[g.length];
        Arrays.fill(d, -1);
        var q = new ArrayDeque<Integer>();
        for (int s : starts) {
            if (d[s] == 0) continue;
            d[s] = 0;
            q.add(s);
        }
        while (q.size() > 0) {
            int u = q.remove();
            for (int v : g[u]) {
                if (d[v] >= 0) continue;
                d[v] = d[u] + 1;
                q.add(v);
            }
        }
        return d;
    }
    // Partition around a pivot
    static int Partition(int[] a, int pivot) {
        int w = 0;
        for (int r = 0; r < a.length; r++) {
            if (a[r] >= pivot) continue;
            int temp = a[w];
            a[w++] = a[r];
            a[r] = temp;
        }
        return w;
    }
    // Memoized subset search
    static boolean Reach(int[] a, int i, long need,
        Map<String,Boolean> memo) {
        if (need == 0) return true;
        if (i == a.length) return false;
        var key = i + "/" + need;
        if (memo.containsKey(key))
            return memo.get(key);
        var found = Reach(a, i+1, need, memo)
            || Reach(a, i+1, need-a[i], memo);
        memo.put(key, found);
        return found;
    }
    public static void main(String[] args) {
        if (!(Bits(13)==4 && Bits(0)==0)) throw new RuntimeException("Big O notation");
        if (!(Sum(new int[]{3,4},2)==7)) throw new RuntimeException("Recursion guide");
        if (!(Pairs(5)==10)) throw new RuntimeException("Nested loop complexity");
        if (!(Frequency(new int[]{2,2,3},2)==2)) throw new RuntimeException("HashMap crash course");
        if (!(Find(new Node(4),4) && !Find(null,1))) throw new RuntimeException("Tree crash course");
        if (!(Join(new int[]{2,3,4})==14)) throw new RuntimeException("Heap crash course");
        if (!(Distance(new int[][]{new int[]{1},new int[]{}},0,1)==1)) throw new RuntimeException("Graph crash course");
        if (!(Matrix(2,new int[][]{new int[]{0,1}})[0][1])) throw new RuntimeException("Graph input types");
        if (!(FirstJob(new int[]{7,7,3})==7)) throw new RuntimeException("Data structures in the real world");
        if (!(Sort(new int[]{3,1,2})[1]==2)) throw new RuntimeException("Sorting algorithms");
        if (!(Search(new int[]{1,4,6},6)==2 && Search(new int[]{},1)==-1)) throw new RuntimeException("Binary search");
        if (!(Lower(new int[]{1,3,3,5},3)==1)) throw new RuntimeException("Binary search variations");
        if (!(Longest(new int[]{2,1,4,1,1},6)==3)) throw new RuntimeException("Sliding window");
        if (!(Waits(new int[]{4,4,6})[0]==2)) throw new RuntimeException("Monotonic stack");
        if (!(Kth(new int[]{9,9,2},2)==9)) throw new RuntimeException("Top K pattern");
        if (!(Subset(new int[]{5,-2},0,3))) throw new RuntimeException("Backtracking patterns");
        if (!(PairSum(new int[]{1,3,7,9},10) && !PairSum(new int[]{5},10))) throw new RuntimeException("Patterns explained");
        if (!(Prefix(new int[]{4,-1,7})[3]==10)) throw new RuntimeException("Coding patterns list");
        if (!(MoveZeros(new int[]{0,4,0,2})[1]==2)) throw new RuntimeException("Interview terms");
        if (!(Reverse(new Link(1,new Link(2,null))).value==2 && Reverse(null)==null)) throw new RuntimeException("Reverse a linked list");
        if (!(Blocks(new int[][]{new int[]{1,4},new int[]{2,3},new int[]{4,6},new int[]{8,9}})==2)) throw new RuntimeException("Merge intervals");
        if (!(Best(new int[]{2,7,9,3,1})==12 && Best(new int[]{-4})==0)) throw new RuntimeException("Dynamic programming");
        if (!(Balanced("([])") && !Balanced("([)]") && !Balanced("("))) throw new RuntimeException("Balanced brackets");
        if (!(Share(new int[]{3})==7)) throw new RuntimeException("Values, references and memory");
        if (!(Unique(new int[]{5,5,2})==2)) throw new RuntimeException("Collections and generics");
        if (!(RaceSafe()==2)) throw new RuntimeException("Concurrency and atomic updates");
        if (!(DemoAsync()==8)) throw new RuntimeException("Async tasks and futures");
        if (!(ReadOne()==65)) throw new RuntimeException("Resource lifetime and cleanup");
        if (!(Bill())) throw new RuntimeException("S · Single responsibility");
        if (!(Checkout(20,new Half())==10 && Checkout(20,new Regular())==20)) throw new RuntimeException("O · Open–closed");
        if (!(Slots(new Empty())==1 && Slots(new Pair())==3)) throw new RuntimeException("L · Liskov substitution");
        if (!(Job(new Basic())==1 && Job(new Combo())==1 && new Combo().Scan()==2)) throw new RuntimeException("I · Interface segregation");
        if (!(Due(new Fixed()))) throw new RuntimeException("D · Dependency inversion");
        if (!(new CsvExport().Export()==',')) throw new RuntimeException("Factory method");
        if (!(Choose(new Fast())==2 && Choose(new ShortRoute())==1)) throw new RuntimeException("Strategy");
        if (!(NotifyBoth()==6)) throw new RuntimeException("Observer");
        if (!(new PlanBuilder().Attempts(3).Build().attempts==3 && new PlanBuilder().Build().attempts==1)) throw new RuntimeException("Builder");
        if (!(Squares(new int[]{1,2,3,4})==20 && Squares(new int[]{})==0)) throw new RuntimeException("LINQ and Java Streams");
        if (!(KeyCount()==1)) throw new RuntimeException("Records and equality");
        if (!(ReadDemo()==1)) throw new RuntimeException("Generic variance");
        if (!(FirstValid(new int[]{-2,0,4})==0 && FirstValid(new int[]{})==-1)) throw new RuntimeException("Missing values and defaults");
        if (!(SeatTest())) throw new RuntimeException("Locking compound actions");
        if (!(Attempts("4")==4 && Attempts("bad")==1 && Attempts("-1")==1)) throw new RuntimeException("Exceptions and recovery");
        if (!(new TimerAdapter(new LegacyTimer()).Read()==3000)) throw new RuntimeException("Adapter");
        if (!(new Fee(new Fee(new BaseQuote())).Price()==14)) throw new RuntimeException("Decorator");
        if (!(EditDemo()==5)) throw new RuntimeException("Command");
        if (!(GateDemo())) throw new RuntimeException("State");
        if (!(new Folder(new Entry[]{new FileItem(3),new FileItem(4)}).Size()==7)) throw new RuntimeException("Composite");
        if (!(ParkingDemo())) throw new RuntimeException("Parking lot");
        if (!(LiftDemo())) throw new RuntimeException("Elevator controller");
        if (!(VendDemo())) throw new RuntimeException("Vending machine");
        if (!(BucketDemo())) throw new RuntimeException("Token bucket rate limiter");
        if (!(Workers(1201,300,1)==6 && Workers(1200,300,1)==5)) throw new RuntimeException("Capacity and load balancing");
        if (!(Misses(10000,95)==500 && Misses(100,0)==100)) throw new RuntimeException("Cache-aside and stale reads");
        if (!(Route(9,new int[]{0,1,0,1})==1 && Route(9,new int[]{0,2,0,1})==2)) throw new RuntimeException("Sharding and hot keys");
        if (!(Applied(new int[]{8,8,9})==2)) throw new RuntimeException("Queues and idempotency");
        if (!(LeftRows(new int[]{2,0})==3)) throw new RuntimeException("SQL joins and cardinality");
        if (!(Since(new int[]{1,4,4,7},4)==1)) throw new RuntimeException("Composite indexes");
        if (!(Debit(Debit(10,7),7)==3 && Debit(10,-1)==10)) throw new RuntimeException("Transactions and isolation");
        if (!(After(7,4,7,5) && !After(7,5,7,5) && !After(8,1,7,5))) throw new RuntimeException("Keyset pagination");
        if (!(DnsLeft(40,60)==20 && DnsLeft(60,60)==0)) throw new RuntimeException("DNS resolution and TTL");
        if (!(Replay("DELETE",false) && !Replay("POST",false) && Replay("POST",true))) throw new RuntimeException("HTTP methods and retries");
        if (!(Frames(new int[]{2,65})==0 && Frames(new int[]{2,65,66,1,67})==2)) throw new RuntimeException("TCP streams and framing");
        if (!(CacheStep(2,5,false)==0 && CacheStep(5,5,true)==304 && CacheStep(6,5,false)==200)) throw new RuntimeException("HTTP caching and validators");
        if (!(MemoryMiB(1,4,100,2)==108 && MemoryMiB(4,1,100,2)==408)) throw new RuntimeException("Processes and threads");
        if (!(Slices(5,2)==3 && Slices(2,2)==1)) throw new RuntimeException("Round-robin scheduling");
        if (!(PageMisses(new int[]{1,2,1,3})==3 && PageMisses(new int[]{1,1})==1)) throw new RuntimeException("Virtual memory and LRU");
        if (!(Ordered(new int[]{2,5}) && !Ordered(new int[]{5,2}) && !Ordered(new int[]{2,2}))) throw new RuntimeException("Deadlocks and lock ordering");
        if (!(Bits(1)==1)) throw new RuntimeException("Edge 0");
        if (!(Sum(new int[]{},0)==0)) throw new RuntimeException("Edge 1");
        if (!(Pairs(1)==0)) throw new RuntimeException("Edge 2");
        if (!(Frequency(new int[]{},8)==0)) throw new RuntimeException("Edge 3");
        if (!(!Find(new Node(1),2))) throw new RuntimeException("Edge 4");
        if (!(Join(new int[]{2})==0)) throw new RuntimeException("Edge 5");
        if (!(Distance(new int[][]{new int[]{},new int[]{}},0,1)==-1)) throw new RuntimeException("Edge 6");
        if (!(!Matrix(2,new int[][]{new int[]{0,1}})[1][0])) throw new RuntimeException("Edge 7");
        if (!(FirstJob(new int[]{})==-1)) throw new RuntimeException("Edge 8");
        if (!(Sort(new int[]{2,2,1})[0]==1)) throw new RuntimeException("Edge 9");
        if (!(Search(new int[]{4},5)==-1)) throw new RuntimeException("Edge 10");
        if (!(Lower(new int[]{1,2},3)==2)) throw new RuntimeException("Edge 11");
        if (!(Longest(new int[]{0,0,1},0)==2)) throw new RuntimeException("Edge 12");
        if (!(Waits(new int[]{2,2})[0]==0)) throw new RuntimeException("Edge 13");
        if (!(Kth(new int[]{-2,-5},1)==-2)) throw new RuntimeException("Edge 14");
        if (!(!Subset(new int[]{1,2},0,4))) throw new RuntimeException("Edge 15");
        if (!(!PairSum(new int[]{1,2},4))) throw new RuntimeException("Edge 16");
        if (!(Prefix(new int[]{})[0]==0)) throw new RuntimeException("Edge 17");
        if (!(MoveZeros(new int[]{0,0})[1]==0)) throw new RuntimeException("Edge 18");
        if (!(Reverse(new Link(7,null)).value==7)) throw new RuntimeException("Edge 19");
        if (!(Blocks(new int[][]{})==0)) throw new RuntimeException("Edge 20");
        if (!(Best(new int[]{})==0)) throw new RuntimeException("Edge 21");
        if (!(!Balanced("]") && Balanced(""))) throw new RuntimeException("Edge 22");
        if (!(Share(new int[]{0,1})==7)) throw new RuntimeException("Edge 23");
        if (!(Unique(new int[]{})==0)) throw new RuntimeException("Edge 24");
        if (!(FirstTrue(0,10,x -> x>=6)==6 && FirstTrue(0,5,x -> false)==5)) throw new RuntimeException("Edge 25");
        if (!(MaxWindow(new int[]{-5,-2,-1},2)==-3)) throw new RuntimeException("Edge 26");
        if (!(CountRanges(new int[]{1,-1,0},0)==3)) throw new RuntimeException("Edge 27");
        if (!(Nearest(new int[][]{new int[]{1},new int[]{},new int[]{1}},new int[]{0,2})[1]==1)) throw new RuntimeException("Edge 28");
        if (!(Partition(new int[]{4,1,3,2},3)==2)) throw new RuntimeException("Edge 29");
        if (!(Reach(new int[]{2,-3},0,-1,new HashMap<String,Boolean>()))) throw new RuntimeException("Edge 30");
        System.out.println("99 checks passed");
    }
}

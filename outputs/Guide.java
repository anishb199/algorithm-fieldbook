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
        System.out.println("23 checks passed");
    }
}

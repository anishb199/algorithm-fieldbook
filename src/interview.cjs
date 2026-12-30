const units=[]
let group='C# & Java fundamentals'
function topic(title,desc,cost,code,test,q,answer,trace,...steps){
 const lang=i=>code.replace(/~([^~|]*)\|([^~]*)~/g,(_,cs,java)=>i?java:cs)
 const frames=steps.map(([note,...rows])=>({note,rows:Object.fromEntries(rows.map(r=>{
 const [name,...values]=r.split('/')
 return [name,values]
 }))}))
 units.push({title,desc,cost,0:lang(0),1:lang(1),test,q,answer,group,lesson:{title:trace,frames}})
}
topic('Values, references and memory','Java passes every argument by value. C# does the same by default, with explicit options such as ref for sharing a variable. Copying an array reference gives two names for one object. Both runtimes reclaim unreachable objects through garbage collection.','Aliasing costs O(1) · copying n elements costs O(n)',`static int Share(int[] a) {
    int[] b = a;
    b[0] = 7;
    b = new int[]{9};
    return a[0];
}`,'Share(new int[]{3})==7','When can the second array be collected?','Once no live reference reaches it, possibly before the method returns. Collection timing is unspecified. For independent storage, clone the array. A shallow clone still shares referenced elements.','Follow two references',
['Start with a one-element array named A.','Caller/a → A','Heap/!A [3]'],
['Copy the reference into b. Both variables point to A.','Names/a → A/!b → A','Heap/A [3]'],
['Write through b. Reading through a now gives 7.','Names/a → A/b → A','Heap/!A [7]'],
['Reassign b to B. The caller still sees the changed A.','Names/a → A/!b → B','Heap/A [7]/B [9]','Return/!7'])
topic('Collections and generics','Choose a list for indexed order, a set for membership and a dictionary or map for key lookups. C# accepts int as a generic argument. Java collections use Integer with boxing. Count unique IDs by observing whether insertion succeeds.','Expected O(n) time · O(u) space for u distinct IDs',`static int Unique(int[] ids) {
    var seen = new HashSet<~int|Integer~>();
    int count = 0;
    ~foreach|for~ (int id ~in|:~ ids)
        if (seen.~Add|add~(id)) count++;
    return count;
}`,'Unique(new int[]{5,5,2})==2','What can go wrong with a mutable key?','If a field used for equality or hashing changes, the collection may search a different bucket. Keep those fields stable while the key is stored.','Track successful insertions',
['The first 5 is new. Increment the count.','Input/!5/5/2','Set/!5','Count/1'],
['The second 5 is already present. Insertion returns false.','Input/5/!5/2','Set/5','Count/!1'],
['Insert 2. The set has two members. Its iteration order is irrelevant.','Input/5/5/!2','Set/5/!2','Count/2'])
topic('Concurrency and atomic updates','An increment reads, adds and writes. Two threads can both read zero before either writes. Use Interlocked in C# or AtomicInteger in Java to make one increment indivisible. The example runs two workers and waits for both.','One atomic operation per update · ordering varies',`static int RaceSafe() {
    ~int count = 0;
    System.Threading.Tasks.Parallel.Invoke(
        () => System.Threading.Interlocked.Increment(ref count),
        () => System.Threading.Interlocked.Increment(ref count));
    return count;|var count = new java.util.concurrent.atomic.AtomicInteger();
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
    return count.get();~
}`,'RaceSafe()==2','Does an atomic counter protect a check followed by an update?','Separate atomic actions can interleave. Use a lock around the whole invariant or a conditional atomic operation such as compare-and-set.','Compare two possible schedules',
['Without protection both workers read 0.','A/!read 0','B/!read 0','Shared/0'],
['Both write 1. One increment disappears.','A/write 1','B/write 1','Shared/!1'],
['Restart at 0 with atomic increments. A finishes first in this schedule.','A/!0 → 1','B/pending','Shared/1'],
['B increments the updated value. Waiting for both workers makes the final read safe.','A/done','B/!1 → 2','Shared/2'])
topic('Async tasks and futures','A Task or CompletableFuture represents a result that may arrive later. Compose a transformation without blocking the caller. The example supplies a completed input for a deterministic test. With a pending input, the transformation waits for completion.','One dependency · no dedicated waiting thread required',`~static async System.Threading.Tasks.Task<int> Twice(
    System.Threading.Tasks.Task<int> input) {
    int value = await input;
    return value * 2;
}
static int DemoAsync() {
    return Twice(System.Threading.Tasks.Task.FromResult(4))
        .GetAwaiter().GetResult();
}|static java.util.concurrent.CompletableFuture<Integer> Twice(
    java.util.concurrent.CompletableFuture<Integer> input) {
    return input.thenApply(x -> x * 2);
}
static int DemoAsync() {
    return Twice(java.util.concurrent.CompletableFuture
        .completedFuture(4)).join();
}~`,'DemoAsync()==8','Does async guarantee a new thread?','No. A ready input can run the continuation inline. Keep the asynchronous chain intact in application code. The synchronous read here is only for the completed test.','Follow a pending input',
['Imagine the input is still loading. Register the continuation.','Input/!pending','Action/× 2','Output/pending'],
['The producer completes with 4. The transformation can run.','Input/!4','Action/!× 2','Output/pending'],
['The derived result completes with 8. The test begins with the input already ready.','Input/4','Action/done','Output/!8'])
topic('Resource lifetime and cleanup','Garbage collection manages memory. Files, sockets and other owned resources often need prompt release. Use using for IDisposable in C# and try-with-resources for AutoCloseable in Java.','Cleanup also runs on early return or an exception',`static int ReadOne() {
    ~using (var reader = new System.IO.StringReader("A"))|try (var reader = new java.io.StringReader("A"))~ {
        return reader.~Read|read~();
    }~| catch (java.io.IOException e) {
        throw new java.io.UncheckedIOException(e);
    }~
}`,'ReadOne()==65','Who should close a borrowed stream?','Follow the ownership contract. Normally its creator closes it unless responsibility is explicitly transferred.','Trace an early return',
['Create a reader owned by this scope.','Reader/!open','Data/A'],
['Read A as character code 65. The return value is ready.','Reader/open','Result/!65'],
['Leave the scope. Dispose or close the reader before control returns.','Reader/!closed','Caller/65'])
group='SOLID principles'
topic('S · Single responsibility','Group code that changes for the same reason. A billing rule and a receipt layout can change independently. Keep arithmetic separate from presentation so changing currency labels cannot change the total.','Ask who requests each change',`~class|static class~ Billing {
    public int Total(int units) { return units * 3; }
}
~class|static class~ Receipt {
    public ~string|String~ Format(int total) {
        return "USD " + total;
    }
}
static ~bool|boolean~ Bill() {\n    int total = new Billing().Total(4);\n    return new Receipt().Format(total).~Equals|equals~("USD 12");\n}`,'Bill()','Would you create a class for every method?','No. Keep related pricing rules together when they share a reason to change. Split responsibilities where requirements vary independently.','Change a receipt label',
['Billing owns the price per unit.','Input/4 units','Owner/!Billing','Output/12'],
['The renderer adds the currency label.','Input/12','Owner/!Receipt','Output/USD 12'],
['A request for a different label affects only the renderer. The total test stays unchanged.','Billing/12','Receipt/!12 USD'])
topic('O · Open–closed','Allow new behavior through a stable extension point. A checkout delegates the discount calculation to a supplied rule. A new promotion requires another rule without editing checkout.','Extend the part that actually varies',`interface Discount { ~public |~int Apply(int price); }
~class|static class~ Half ~:|implements~ Discount {
    public int Apply(int price) { return price / 2; }
}
~class|static class~ Regular ~:|implements~ Discount {
    public int Apply(int price) { return price; }
}
static int Checkout(int price, Discount rule) {
    return rule.Apply(price);
}`,'Checkout(20,new Half())==10 && Checkout(20,new Regular())==20','When is a simple conditional enough?','For a small closed set of rules that rarely change, a conditional can be clearer. Add a seam when repeated edits are costly.','Swap a promotion',
['Start with a regular purchase.','Caller/!Checkout','Rule/Regular','Price/20'],
['Inject the half-price promotion. The call to Apply stays the same.','Caller/Checkout','Rule/!Half','Price/20'],
['Only the selected rule changes the result.','Caller/Checkout','Rule/Half','Price/!10'])
topic('L · Liskov substitution','A replacement must preserve the promises a caller relies on. Our size contract promises a nonnegative count for every valid instance. An empty source must return zero instead of throwing or returning a sentinel.','Do not strengthen preconditions or weaken guarantees',`interface Sized { ~public |~int Size(); }
~class|static class~ Empty ~:|implements~ Sized {
    public int Size() { return 0; }
}
~class|static class~ Pair ~:|implements~ Sized {
    public int Size() { return 2; }
}
static int Slots(Sized source) {
    return source.Size() + 1;
}`,'Slots(new Empty())==1 && Slots(new Pair())==3','Why would returning −1 for unknown size break the contract?','The caller reserves one extra slot. A sentinel of −1 eliminates that slot. Use a separate abstraction for unknown size.','Test a shared guarantee',
['The caller needs room for each item plus one extra.','Contract/!size ≥ 0','Formula/size + 1'],
['A pair satisfies the contract.','Source/Pair','Size/2','Slots/!3'],
['An empty source also leaves the promised extra slot.','Source/Empty','Size/0','Slots/!1'],
['A hypothetical sentinel breaks substitution despite the matching method signature.','Source/Bad size','Size/−1','Slots/!0'])
topic('I · Interface segregation','Give clients only the capabilities they need. A print-only device should never have to fake a scanner. A combined device can implement both small contracts.','Split by caller needs',`interface Printer { ~public |~int Print(); }
interface ScannerPort { ~public |~int Scan(); }
~class|static class~ Basic ~:|implements~ Printer {
    public int Print() { return 1; }
}
~class|static class~ Combo ~:|implements~ Printer, ScannerPort {
    public int Print() { return 1; }
    public int Scan() { return 2; }
}
static int Job(Printer p) { return p.Print(); }`,'Job(new Basic())==1 && Job(new Combo())==1 && new Combo().Scan()==2','What if a workflow genuinely needs both operations?','Accept both capabilities as dependencies or define a combined interface for that workflow. Keep the print-only caller independent.','Route device capabilities',
['The job requests printing only.','Job/!Printer','Device/Basic','Result/1'],
['A combined device also satisfies the print contract.','Job/!Printer','Device/Combo','Result/1'],
['Scanning is exposed through a separate interface. Basic stays unchanged.','Scan/!ScannerPort','Device/Combo','Result/2'])
topic('D · Dependency inversion','The high-level policy defines the data it needs. Infrastructure supplies an implementation of that abstraction. Here a reminder reads a clock through a small interface so the test can fix the hour.','Dependencies point toward the policy contract',`interface ClockPort { ~public |~int Hour(); }
~class|static class~ Fixed ~:|implements~ ClockPort {
    public int Hour() { return 9; }
}
static ~bool|boolean~ Due(ClockPort clock) {
    return clock.Hour() >= 9;
}`,'Due(new Fixed())','Is dependency injection alone sufficient?','Passing a concrete database client into a constructor is injection. Inversion also requires the policy to depend on an abstraction independent of that client.','Replace the system clock',
['The reminder requests an hour through its port.','Policy/!Due → ClockPort'],
['The test provides a fixed clock through the same contract.','Policy/Due → ClockPort','Adapter/!Fixed → ClockPort'],
['The policy receives nine and evaluates its own threshold.','Hour/9','Policy/9 ≥ 9','Due/!true'])
group='Design patterns'
topic('Factory method','A base workflow calls a creation method. A subclass chooses the product. Here the export workflow stays fixed while a concrete exporter selects a comma or tab encoder.','Creational · vary the object created',`interface Encoder { ~public |~char Separator(); }
~abstract class|static abstract class~ Exporter {
    ~protected abstract Encoder Create();|protected abstract Encoder Create();~
    public char Export() { return Create().Separator(); }
}
~class|static class~ Csv ~:|implements~ Encoder {
    public char Separator() { return ','; }
}
~class|static class~ CsvExport ~:|extends~ Exporter {
    protected ~override |~Encoder Create() { return new Csv(); }
}`,"new CsvExport().Export()==','",'How does a simple factory differ?','A simple factory often selects a product with a conditional. Factory Method delegates that decision to an overridable method. If inheritance adds little value, inject a creator instead.','Trace creation through an override',
['Call the inherited export workflow.','Caller/!CsvExport','Method/Export'],
['Dynamic dispatch selects the concrete creation method.','Workflow/Exporter','Call/!Create','Product/Csv'],
['The workflow uses the product through Encoder.','Product/Csv','Method/Separator','Output/!comma'])
topic('Strategy','Select a replaceable algorithm at runtime. A route planner scores the same journey by distance or time. The client chooses one objective and compares routes using that objective consistently.','Behavioral · vary how a task runs',`interface Score { ~public |~int Cost(int km, int min); }
~class|static class~ Fast ~:|implements~ Score {
    public int Cost(int km, int min) { return min; }
}
~class|static class~ ShortRoute ~:|implements~ Score {
    public int Cost(int km, int min) { return km; }
}
static int Choose(Score s) {
    return s.Cost(5, 20) <= s.Cost(9, 12) ? 1 : 2;
}`,'Choose(new Fast())==2 && Choose(new ShortRoute())==1','How does Strategy differ from Factory Method?','Strategy supplies behavior to an existing object or function. Factory Method chooses the product to create. A factory can itself produce a strategy.','Compare two routes',
['Route 1 is shorter. Route 2 is faster.','Route 1/5 km/20 min','Route 2/9 km/12 min'],
['Use travel time as the score. The smaller time wins.','Fast/20/!12','Winner/Route 2'],
['Switch to distance. The same comparison now selects route 1.','Short/!5/9','Winner/Route 1'])
topic('Observer','Publish one event to multiple subscribers. The publisher depends only on a listener contract. This small synchronous version assumes subscriptions stay fixed during delivery and callbacks succeed.','Behavioral · O(s) calls for s subscribers',`~class|static class~ Feed {
    ~List<Action<int>>|List<java.util.function.IntConsumer>~ listeners =
        new ~List<Action<int>>()|ArrayList<>()~;
    public void On(~Action<int>|java.util.function.IntConsumer~ f) {
        listeners.~Add|add~(f);
    }
    public void Emit(int n) {
        ~foreach (var f in listeners) f(n);|for (var f : listeners) f.accept(n);~
    }
}
static int NotifyBoth() {
    var feed = new Feed();
    int[] values = new int[2];
    feed.On(x ~=>|->~ values[0] = x);
    feed.On(x ~=>|->~ values[1] = x);
    feed.Emit(3);
    return values[0] + values[1];
}`,'NotifyBoth()==6','What risks come with a long-lived publisher?','It can retain obsolete listeners. Provide unsubscription, define error handling and consider a snapshot when listeners can change during notification.','Broadcast one value',
['Register two callbacks. Each owns one output slot.','Feed/A/B','Slots/0/0'],
['Publish 3. The first callback updates slot zero.','Feed/!A/B','Slots/!3/0'],
['The second callback receives the same value.','Feed/A/!B','Slots/3/!3'],
['Delivery completes. The demo sums the two slots.','Slots/3/3','Total/!6'])
topic('Builder','Collect optional settings in stages, then validate and create a product. A retry plan has a default of one attempt. Build copies the count so later builder edits cannot affect an existing plan.','Creational · separate configuration from construction',`~class|static class~ Plan {
    public ~readonly|final~ int attempts;
    public Plan(int n) {
        if (n < 1) throw new ~ArgumentException|IllegalArgumentException~();
        attempts = n;
    }
}
~class|static class~ PlanBuilder {
    int n = 1;
    public PlanBuilder Attempts(int value) {
        n = value;
        return this;
    }
    public Plan Build() { return new Plan(n); }
}`,'new PlanBuilder().Attempts(3).Build().attempts==3 && new PlanBuilder().Build().attempts==1','When is a builder unnecessary?','For one simple setting a constructor is usually enough. A builder earns its cost as optional values, defaults and cross-field checks accumulate.','Build an independent retry plan',
['Create the builder with its default.','Builder/!1','Product/none'],
['Set the attempt count. No product exists yet.','Builder/!3','Product/none'],
['Build validates the count and copies it into a read-only field.','Builder/3','Plan A/!3'],
['Reconfigure the builder for a later plan. The earlier value stays fixed.','Builder/!5','Plan A/3'])
module.exports=units


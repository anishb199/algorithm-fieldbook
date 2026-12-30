const lessons=[]
let group='C# & Java in depth'
function add(title,cue,rule,trap,desc,cost,code,test,prompt,solution,q,answer,drill,trace,refs=[]){
 const frames=trace.map(([note,...rows])=>({note,rows:Object.fromEntries(rows.map(r=>{const [k,...v]=r.split('|');return [k,v]}))}))
 const syntax=i=>code.replace(/~([^~|]*)\|([^~]*)~/g,(_,a,b)=>i?b:a)
 lessons.push({title,cue,rule,trap,desc,cost,0:syntax(0),1:syntax(1),test,prompt,solution,q,answer,drill,group,refs,lesson:{title,frames}})
}
add('LINQ and Java Streams','A pipeline filters and transforms a sequence before producing an answer.','Distinguish building a pipeline from consuming it. Materialize a snapshot when every consumer needs the same values.','A Java stream is single-use. A repeatable LINQ query may run its source again and observe changes.','For [1,2,3,4], filter to even numbers and sum their squares. LINQ Where and Java filter are deferred here. The terminal operation triggers traversal. This example uses in-memory data. A database query provider can translate a different subset of operations.','O(n) time · O(1) extra space for this sequential reduction',`static int Squares(int[] values) {
    ~var evens = System.Linq.Enumerable.Where(
        values, x => x % 2 == 0);
    return System.Linq.Enumerable.Sum(evens, x => x*x);|return Arrays.stream(values)
        .filter(x -> x % 2 == 0)
        .map(x -> x*x)
        .sum();~
}`,'Squares(new int[]{1,2,3,4})==20 && Squares(new int[]{})==0','You need both a count and the matching rows. How many traversals are necessary?','If the rows fit memory, materialize once and use the collection count. If you need only aggregates, compute them together in one pass.','Why keep predicates free of side effects?','Repeated evaluation or a short-circuit operation can change how often a predicate runs.','Change the terminal operation to an existence test. Trace where evaluation stops.',[
['Assemble a filter without enumerating.','Source|1|2|3|4','Sum|0'],['Skip 1 and square 2.','Value|!2','Sum|4'],['Skip 3 and add sixteen.','Value|!4','Sum|!20']],[0,1])
add('Records and equality','A key or message should compare by its data.','Use immutable scalar components for a stable hash key. Supply explicit structural comparison for array contents.','Record equality does not recursively compare two distinct arrays by their elements. Read-only references can still point to mutable objects.','C# record classes synthesize value equality and support with expressions. Java records supply a canonical constructor and component accessors. Both examples deduplicate two separately allocated keys using their component values.','Two insertions · one unique key',`~record KeyPair(int Zone, int Id);|record KeyPair(int zone, int id) {}~
static int KeyCount() {
    var set = new HashSet<KeyPair>();
    set.~Add|add~(new KeyPair(2,7));
    set.~Add|add~(new KeyPair(2,7));
    return set.~Count|size()~;
}`,'KeyCount()==1','Would two records containing distinct byte arrays with identical bytes deduplicate?','Default array equality compares identity here. Implement compatible content equality and hashing, and copy the input to protect key stability.','What makes a field safe in a key?','Its equality and hash contribution must remain stable for the duration of membership.','Add a second zone and verify the count increases.',[
['Create a key for zone 2.','Key|!2|7'],['Insert a separately constructed key.','A|2|7','B|2|7'],['Equal components collapse the second insertion.','Set|!(2,7)']],[2,3])
add('Generic variance','A method reads derived values through a more general type.','Use a producer view for reading and a consumer view for writing. Keep mutable lists invariant.','A Java List<? extends Number> cannot safely accept an arbitrary Integer. C# generic interface variance conversions apply to reference types.','C# IEnumerable uses an out type parameter, so a sequence of strings can be consumed as objects. Java expresses this at the use site with a wildcard. To append a String in Java use a List<? super String> destination.','A typed view requires no element copies',`static int ReadCount(~IEnumerable<object>|List<?>~ source) {
    int n = 0;
    ~foreach (object x in source)|for (Object x : source)~ n++;
    return n;
}
static int ReadDemo() {
    var names = new ~List<string>()|ArrayList<String>()~;
    names.~Add|add~("Ada");
    return ReadCount(names);
}`,'ReadDemo()==1','Why is a mutable list of strings unsafe as a mutable list of objects?','An object-typed writer could insert an integer. A later string read would violate the original type guarantee.','When does copying make sense?','Create a new mutable container if the caller needs independent membership or a wider writable type.','Write a copy method and identify which side produces and which consumes.',[
['Create a string-only collection.','List|!Ada'],['Read through a general view.','View|Object','Value|!Ada'],['No wider write is exposed by the method.','Count|!1']],[4,5])
add('Missing values and defaults','Zero is a valid result, but the lookup may fail.','Represent absence explicitly. Use int? with ?? in C# and OptionalInt with orElse in Java.','A fallback of zero erases the distinction unless the caller explicitly wants both cases to coincide.','Return the first nonnegative value or −1. In Java orElse evaluates its argument eagerly. Use orElseGet for costly fallback work. C# evaluates the right side of ?? only when the left side is null.','O(n) worst case · stop at the first match',`static int FirstValid(int[] a) {
    ~int? result = null;
    foreach (int x in a) {
        if (x >= 0) { result = x; break; }
    }
    return result ?? -1;|return Arrays.stream(a)
        .filter(x -> x >= 0)
        .findFirst().orElse(-1);~
}`,'FirstValid(new int[]{-2,0,4})==0 && FirstValid(new int[]{})==-1','What if every integer is a valid output?','Return the optional result itself or a success flag plus the value. No integer sentinel is unambiguous.','Why avoid exceptions for routine absence?','An expected miss is a normal branch and benefits from an explicit return contract.','Instrument the fallback to prove when it runs.',[
['Reject a negative input.','Read|!−2','Result|empty'],['Accept zero as a real value.','Read|!0','Result|0'],['Skip 4 and the fallback.','Return|!0']],[7])
add('Locking compound actions','A shared check and update must succeed together.','All writers must use the same private lock. Check availability and reserve within one critical section.','An instance lock coordinates only participants using that instance. It cannot arbitrate separate application servers.','An atomic decrement alone can oversell. A single monitor protects both the check and the write. C# lock releases on scope exit and Java synchronized on leaving the block. Keep remote calls outside this section.','O(1) protected work · waiting depends on contention',`~class|static class~ Seat {
    private ~readonly object gate = new object();|final Object gate = new Object();~
    private int left = 1;
    public ~bool|boolean~ Take() {
        ~lock|synchronized~ (gate) {
            if (left == 0) return false;
            left--;
            return true;
        }
    }
}
static ~bool|boolean~ SeatTest() {
    var s = new Seat();
    return s.Take() && !s.Take();
}`,'SeatTest()','Two servers reserve the same row. What protects it?','Use an atomic conditional update in the shared database. Verify the affected row count and give retries a stable request ID.','How do you avoid two-lock deadlocks?','Acquire locks in one global order on every path, or reduce the operation to a single owner.','Start two callers together and assert one success across repeated trials.',[
['A acquires the monitor.','A|!inside','B|waiting','Seats|1'],['A reserves the last seat and exits.','A|!true','Seats|0'],['B sees the updated count.','B|!false','Seats|0']],[6])
add('Exceptions and recovery','A parsing or I/O failure crosses a component boundary.','Catch only errors you can handle. For expected parse failures use TryParse in C# or a narrow NumberFormatException catch in Java.','Catching every exception and returning a default can disguise programming errors as ordinary invalid input.','This parser accepts a positive integer and otherwise returns 1. Java distinguishes checked from unchecked exceptions. C# has no checked exception declaration requirement. Define whitespace and culture rules before using either parser for an external protocol.','O(n) scan of an n-character input',`static int Attempts(~string|String~ text) {
    ~return int.TryParse(text, out int n) && n > 0 ? n : 1;|try {
        int n = Integer.parseInt(text);
        return n > 0 ? n : 1;
    } catch (NumberFormatException invalid) {
        return 1;
    }~
}`,'Attempts("4")==4 && Attempts("bad")==1 && Attempts("-1")==1','Should malformed configuration silently use defaults?','For noncritical preferences a documented default can work. For safety limits or required configuration, fail startup with the invalid field identified.','How should a wrapper preserve the cause?','Attach the original exception as the inner exception or cause. Add actionable context without sensitive input.','Compare whitespace, overflow and zero across the two versions.',[
['Parse a positive count.','Input|4','Return|!4'],['Recognize malformed text.','Input|bad','Return|!1'],['A parsed negative still fails validation.','Input|−1','Return|!1']])
group='Design patterns'
add('Adapter','A legacy API uses different units or method signatures.','Wrap the provider and translate at one boundary. Keep its vocabulary out of callers.','Unit conversion can overflow. Cast before multiplying, and document rounding when converting back.','The application expects milliseconds. An older source reports whole seconds. The adapter owns conversion and implements the interface the caller already understands.','Structural · one translation per call',`interface Millis { ~public |~long Read(); }
~class|static class~ LegacyTimer {
    public int Seconds() { return 3; }
}
~class|static class~ TimerAdapter ~:|implements~ Millis {
    private LegacyTimer source;
    public TimerAdapter(LegacyTimer src) { source = src; }
    public long Read() { return 1000L * source.Seconds(); }
}`,'new TimerAdapter(new LegacyTimer()).Read()==3000','How do you migrate to a native millisecond provider?','Implement Millis directly and swap the injected instance. Run the same contract tests against both implementations.','How is this different from Decorator?','An adapter translates a contract. A decorator preserves it while adding behavior.','Add a second provider reporting minutes.',[
['Client requests milliseconds.','Request|!Read'],['Legacy API supplies seconds.','Seconds|3'],['Translate at the boundary.','Millis|!3000']])
add('Decorator','Callers need optional layers such as compression or metrics.','Wrap a component in another implementation of the same interface. Delegate once and add behavior around the call.','Layer order matters. Adding a fee before applying a discount can change the final total.','Compose a fixed fee around a base quote. Each wrapper receives a Quote, so wrappers can be nested without a subclass for every combination.','Structural · O(d) calls for d layers',`interface Quote { ~public |~int Price(); }
~class|static class~ BaseQuote ~:|implements~ Quote {
    public int Price() { return 10; }
}
~class|static class~ Fee ~:|implements~ Quote {
    private Quote inner;
    public Fee(Quote q) { inner = q; }
    public int Price() { return inner.Price() + 2; }
}`,'new Fee(new Fee(new BaseQuote())).Price()==14','A half-price coupon and a fee of 2 apply to 10. Which order gives 7?','Apply the coupon first and put the fee outside. Charging the fee before the coupon instead gives 6.','Why avoid deep wrapper chains?','Debugging call order and attributing errors gets harder as layers accumulate.','Implement a half-price wrapper and test both orders.',[
['Resolve the base quote.','Base|10'],['The first fee adds two.','Inner|!12'],['The outer fee adds two again.','Outer|!14']])
add('Command','A request must be queued, retried or reversed later.','Capture receiver and arguments in an object. Execute it through a common operation.','A command object alone does not make retries safe. Persist an idempotency key for external effects.','A small editing command remembers its receiver and delta. Undo reverses a successful operation. Production undo stacks must track order and reject duplicate undos.','Behavioral · history uses O(n) command entries',`interface Edit { ~public |~void Run(); ~public |~void Undo(); }
~class|static class~ AddEdit ~:|implements~ Edit {
    private int[] cell;
    private int delta;
    private ~bool|boolean~ applied;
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
}`,'EditDemo()==5','How would you support redo?','Move each undone command to a redo stack. Reapply from that stack and clear redo after a fresh edit.','Can a sent email be undone this way?','No. Model irreversible effects explicitly and provide compensating actions where possible.','Implement a history for two independent edits.',[
['Queue a delta without applying it.','Cell|5','Pending|+2'],['Run once.','Cell|!7'],['Undo twice. Only the first undo changes the value.','Cell|!5']])
add('State','Allowed operations depend on a lifecycle stage.','Represent each stage with a handler. The context delegates events and adopts the next state.','Reject or explicitly ignore invalid transitions. A single enum and switch can be clearer for a small stable lifecycle.','A turnstile starts locked. A coin unlocks it. A push relocks it. Each state returns a successor and the caller stores it. Compare with Strategy, where the caller normally selects the algorithm.','Behavioral · one transition per event',`interface GateState {
    ~public |~GateState Coin();
    ~public |~GateState Push();
}
~class|static class~ Locked ~:|implements~ GateState {
    public GateState Coin() { return new Unlocked(); }
    public GateState Push() { return this; }
}
~class|static class~ Unlocked ~:|implements~ GateState {
    public GateState Coin() { return this; }
    public GateState Push() { return new Locked(); }
}
static ~bool|boolean~ GateDemo() {
    GateState s = new Locked();
    s = s.Push().Coin().Push();
    return s ~is|instanceof~ Locked;
}`,'GateDemo()','What if another coin arrives while unlocked?','Define the business rule. This model ignores it. A real device should reject or refund it and record the outcome.','Where should state be persisted?','Store the stable state identifier with a version. Reconstruct handlers when loading the aggregate.','Add a maintenance state that rejects both events.',[
['Pushing without paying leaves the gate locked.','State|Locked'],['A coin enables access.','State|!Unlocked'],['One push consumes the permission.','State|!Locked']])
add('Composite','A tree contains leaves and groups that support the same operation.','Define a component interface. Leaves return a base value and groups aggregate child results recursively.','Cycles break the tree assumption. Shared nodes may be counted twice when the same child is reachable through two paths.','A file reports its size. A folder sums its children. The client invokes Size without inspecting the concrete type. This example uses an acyclic input and nonnegative sizes.','Structural · O(n) traversal and O(h) stack',`interface Entry { ~public |~long Size(); }
~class|static class~ FileItem ~:|implements~ Entry {
    private long bytes;
    public FileItem(long b) { bytes=b; }
    public long Size() { return bytes; }
}
~class|static class~ Folder ~:|implements~ Entry {
    private Entry[] children;
    public Folder(Entry[] c) { children=c; }
    public long Size() {
        long total = 0;
        ~foreach|for~ (Entry e ~in|:~ children) total += e.Size();
        return total;
    }
}`,'new Folder(new Entry[]{new FileItem(3),new FileItem(4)}).Size()==7','How do you handle a directory with symbolic links?','Decide whether size means logical paths or unique objects. Track visited identities for unique size and active ancestors for cycle detection.','What if paths are extremely deep?','Replace recursion with an explicit stack to avoid exhausting call frames.','Add an empty folder and a nested folder.',[
['Enter the folder.','Total|0'],['First leaf contributes three.','Total|!3'],['Second contributes four.','Total|!7']])
group='Low-level design'
add('Parking lot','Allocate a compatible bay, issue a ticket and release the same bay exactly once.','A ticket identifies one occupancy. Reserve and issue atomically. Release only when the active ticket matches.','A stale exit request must never release a spot that a new driver has taken.','Scope one single-capacity bay first. A lot service chooses a bay using an allocation policy. The bay owns its active ticket ID. For multiple entrances, commit the ticket and occupancy change in a transaction with a uniqueness constraint on active bay assignments. Handle payment separately from allocation.','O(1) per bay · scanning b bays costs O(b)',`~class|static class~ Bay {
    private long active, serial;
    public long Park() {
        if (active != 0) return 0;
        active = ++serial;
        return active;
    }
    public ~bool|boolean~ Exit(long id) {
        if (id == 0 || id != active) return false;
        active = 0;
        return true;
    }
}
static ~bool|boolean~ ParkingDemo() {
    var b = new Bay();
    long id = b.Park();
    if (b.Park()!=0 || !b.Exit(id)) return false;
    long next = b.Park();
    return next!=id && !b.Exit(id) && b.Exit(next);
}`,'ParkingDemo()','A driver retries gate exit after a timeout. How do you avoid another charge?','Use the ticket ID as the payment idempotency key. Store the successful payment result and a closed-ticket record. A retry returns the recorded outcome without reopening or releasing the bay again.','Why separate vehicle matching from Bay?','Allocation policies change with vehicle class, price and accessibility. The bay should enforce exclusive occupancy regardless of the selection policy.','Add a second bay. Try two concurrent reservations and replay the first exit.',[
['Reserve the free bay and issue ticket 1.','Bay|!Occupied','Ticket|1'],['Reject a second driver while occupied.','Bay|Occupied','Return|!0'],['Validate ticket 1 and release.','Bay|!Free'],['Park another driver. Reject a stale exit for ticket 1.','Current|!2','Stale|1']])
add('Elevator controller','Model floor requests and door interlocks for a simplified single-car simulator.','Separate destination scheduling from car transitions. Move one floor per tick only with closed doors.','Do not silently overwrite a pending destination. Define request queuing, duplicate handling and starvation policy.','The controller accepts one destination from floors 0 through 9 when idle. A tick advances one floor. Arrival opens the doors. A close event is required before another trip. A multi-car dispatcher would assign requests by direction and estimated arrival. This teaching model omits physical safety systems.','O(1) work per tick · one pending destination',`~class|static class~ Lift {
    private int floor, target;
    private ~bool|boolean~ open;\n    public ~bool|boolean~ IsOpen() { return open; }
    public ~bool|boolean~ Request(int f) {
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
static ~bool|boolean~ LiftDemo() {
    var car = new Lift();
    car.Request(2); car.Tick();
    if (car.IsOpen() || car.Request(3)) return false;
    car.Tick();
    return car.IsOpen() && !car.Request(1);
}`,'LiftDemo()','How would you serve many pending floors without oscillating?','Keep ordered up and down stops. Serve compatible requests ahead, reverse when exhausted and add an aging rule to bound starvation.','How would you make the model easier to test?','Inject ticks as events and isolate a pure transition function. Check that no tick changes the floor while doors are open.','Add two queued destinations and explain the order of service.',[
['Accept a request for floor 2.','Floor|0','Target|!2'],['One tick advances to floor 1. Reject another request while busy.','Floor|!1','Doors|Closed'],['Arrive, open doors and block motion.','Floor|!2','Doors|Open']])
add('Vending machine','Exchange credit for a product without losing stock or charging for failed delivery.','Reserve inventory before dispensing. Commit the sale only after confirmation or restore the reservation on a confirmed failure.','An unknown motor outcome is not a confirmed failure. Reconcile the sensor result before retrying or refunding.','Model one item costing two credits with exact payment. The machine owns credit and a pending reservation. Reserve rejects insufficient funds and concurrent attempts. Confirmation consumes credit. Failure restores the unit and retains credit for retry. A deployed system would persist a transaction ID and journal each outcome.','O(1) per event · one item and one customer',`~class|static class~ Vend {
    private int stock=1, credit;
    private ~bool|boolean~ pending;
    public void Coin() {
        if (!pending && credit<2) credit++;
    }
    public ~bool|boolean~ Reserve() {
        if (pending || stock==0 || credit!=2) return false;
        stock--; pending=true; return true;
    }
    public void Finish(~bool|boolean~ ok) {
        if (!pending) return;
        if (ok) credit=0; else stock++;
        pending=false;
    }
}
static ~bool|boolean~ VendDemo() {
    var v=new Vend();
    v.Coin(); if (v.Reserve()) return false;
    v.Coin(); if (!v.Reserve()) return false;
    v.Finish(false); if (!v.Reserve()) return false;
    v.Finish(true);
    return !v.Reserve();
}`,'VendDemo()','The machine loses power after dispensing. How can it recover?','Persist the pending transaction before issuing the command. Read durable motor or sensor status on restart and reconcile by ID. Escalate uncertain outcomes instead of blindly dispensing again.','Should a user be able to cancel during dispensing?','Allow cancellation before reservation. Once delivery is pending, resolve the outcome first and refund only when appropriate.','Add cancellation with a refund and reject duplicate confirmations.',[
['One credit is insufficient.','Credit|1','Stock|1'],['After a second coin, reserve the only unit.','Credit|2','Stock|0','Pending|!yes'],['A confirmed jam restores stock and keeps credit.','Credit|2','Stock|!1'],['Reserve again and confirm delivery.','Credit|!0','Stock|0']])
add('Token bucket rate limiter','Allow short bursts while bounding long-run traffic per client.','Give each key a capacity and refill rate. Refill, cap, check and debit as one atomic action for the key.','A per-process budget multiplies across replicas. Evicting active buckets too early also resets quotas.','This single-threaded bucket starts full with two tokens. It adds one token per whole logical tick. A monotonic tick source avoids wall-clock corrections. Multiple processes need shared atomic state or deliberately partitioned budgets. Use a bounded idle expiry after a bucket would have completely refilled.','O(1) per request · O(k) for k active clients',`~class|static class~ Bucket {
    private int tokens=2, last=0;
    public ~bool|boolean~ Allow(int tick) {
        if (tick<last) return false;
        tokens=Math.~Min|min~(2, tokens + Math.~Min|min~(2, tick-last));
        last=tick;
        if (tokens==0) return false;
        tokens--; return true;
    }
}
static ~bool|boolean~ BucketDemo() {
    var b=new Bucket();
    return b.Allow(0) && b.Allow(0) && !b.Allow(0)
        && b.Allow(1) && !b.Allow(1);
}`,'BucketDemo()','What changes if capacity is ten and refill is two tokens per second?','For integer seconds add twice the elapsed time, capped at ten before spending. At zero balance a full second buys two requests. For continuous refill preserve fractional time and expose a retry delay.','Why choose a bucket over a fixed window?','A bucket explicitly controls burst capacity. A fixed window can admit nearly twice its quota around a boundary.','Add independent clients and prove that heavy use by one cannot spend the other’s tokens.',[
['At tick zero the first request spends one token.','Tick|0','Tokens|!1'],['The second spends the last token.','Tick|0','Tokens|!0'],['Reject a third simultaneous request.','Result|!Denied'],['At tick one, refill one and immediately spend it.','Tick|1','Result|!Allowed','Tokens|0']])
module.exports=lessons


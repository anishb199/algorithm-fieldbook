const solidCases=[
['A payroll service calculates pay, generates PDFs and delivers email. A new mail provider breaks payroll tests.','Extract calculation, rendering and delivery behind a small coordinator.','Create a separate class for every private helper.','Independent change requests define the boundaries. Test the calculation without network or PDF dependencies.','Keep the coordinator thin. If a formatting rule changes a tax calculation, the separation has failed.'],
['Three endpoints each switch on the same membership tier. A fourth tier is coming.','Add another case to every endpoint.','Move tier-specific behavior behind a shared policy and select it at startup.','A policy confines new variants to one implementation and registration. Endpoints retain the same contract.','When variants are few and stable a single central switch may cost less than a hierarchy.'],
['A storage client promises that a successful save can be read immediately. A new replica sometimes serves old values.','Keep the interface and tell clients to sleep before reading.','Route reads to a consistent source or expose a weaker contract explicitly.','A successful call must preserve the client-visible guarantee. A delay cannot establish consistency.','Run a save followed immediately by a read against every implementation.'],
['A health dashboard must implement mutating administrative operations to use a monitoring library.','Expose a read-only monitoring port for the dashboard.','Return success from unsupported administrative methods.','A narrower contract removes a false capability and allows small test doubles.','Splitting interfaces does not replace authorization on the service.'],
['An invoice policy accepts a vendor SDK through constructor injection. Unit tests still require the vendor sandbox.','Inject a factory that returns the same SDK.','Define a payment port in business terms and adapt the SDK behind it.','The policy should own the operations and outcomes it needs. A vendor factory preserves the coupling.','Model declined, retryable and unknown outcomes in the contract. Test SDK mapping separately.']
]
const models=[
{
 names:['Lot','Bay','Ticket'],fields:['+ park()','− activeId','+ id'],roles:['Selects an eligible bay. The allocation policy can be replaced independently.','Protects a single occupancy. This diagram models active tickets only.','Identifies a particular occupancy. A closed ticket cannot release a later booking.'],
 edges:['1|1..*|owns','1|0..1|active'],actors:['Driver','Lot','Bay'],calls:[[0,1,'park()'],[1,2,'reserve()'],[2,1,'ticket 1',1],[1,0,'admit',1]],
 notes:['A driver asks for a place.','Select a compatible bay and reserve it atomically.','The bay returns a fresh occupancy identifier.','The lot issues the ticket before opening the gate.'],
 states:['Free','Occupied'],events:['Park','Exit current','Exit ticket 1'],start:[0,0],state:([id])=>id?1:0,info:([id,n])=>'Active ticket '+(id||'none')+' · Issued '+n,
 act(s,e){if(!e){if(s[0])return 'Full. The existing ticket stays active.';s[0]=++s[1];return 'Issued ticket '+s[0]+'.'}
 if(!s[0]||e===2&&s[0]!==1)return 'Rejected. No matching active ticket.'
 s[0]=0;return 'Released the matching bay.'},
 challenge:'Park, exit, park again, then replay ticket 1. Ticket 2 must stay active.',labels:['park','exit']
},
{
 names:['Dispatcher','Lift','Door'],fields:['+ assign()','− floor','+ close()'],roles:['Chooses a car and forwards the target floor.','Owns motion and the pending destination. The example starts at floor zero.','Prevents motion while open. The compact code represents this with a flag.'],
 edges:['1|1..*|assigns','1|1|owns'],actors:['Rider','Dispatcher','Lift'],calls:[[0,1,'floor 2'],[1,2,'request(2)'],[2,1,'accepted',1],[1,0,'car A',1]],
 notes:['Request a destination.','Forward to an idle car.','Reserve the car before confirming.','Report the assigned car. Arrival is a later event.'],
 states:['Idle','Moving','Open'],events:['Floor 2','Floor 0','Tick','Close'],start:[0,0,false],state:([f,t,o])=>o?2:f===t?0:1,info:([f,t])=>'Floor '+f+' · Target '+t,
 act(s,e){if(e<2){if(this.state(s)!==0)return 'Busy. Keep the current target.';s[1]=e?0:2;s[2]=s[0]===s[1];return s[2]?'Already here. Open doors.':'Trip accepted.'}
 if(e===3){s[2]=false;return 'Doors closed.'}
 if(this.state(s)!==1)return 'No movement while idle or open.'
 s[0]+=Math.sign(s[1]-s[0]);s[2]=s[0]===s[1];return s[2]?'Arrived. Doors open.':'Advanced one floor.'},
 challenge:'Request floor 2 and tick twice. Try another trip before closing the doors.',labels:['request','arrive','close']
},
{
 names:['Machine','Stock','Slot'],fields:['− credit','+ reserve()','− quantity'],roles:['Owns the customer session and pending sale.','Reserves a unit before commanding the motor.','Holds units of one SKU. A jam restores the reservation.'],
 edges:['1|1|owns','1|1..*|owns'],actors:['Buyer','Machine','Motor'],calls:[[0,1,'buy()'],[1,2,'dispense()'],[2,1,'jam',1],[1,0,'retry',1]],
 notes:['Two credits have been inserted.','Reserve one unit, then request delivery.','A sensor confirms failure. Restore the reserved unit.','Keep credit available for retry. Unknown delivery requires reconciliation.'],
 states:['Waiting','Ready','Pending'],events:['Coin','Reserve','Jam','Delivered'],start:[0,1,false],state:([c,u,p])=>p?2:c===2?1:0,info:([c,u])=>'Credit '+c+' / 2 · Available '+u,
 act(s,e){if(!e){if(s[2]||s[0]===2)return 'Coin rejected.';s[0]++;return 'One credit accepted.'}
 if(e===1){if(this.state(s)!==1||!s[1])return 'Cannot reserve. Check credit, stock and pending delivery.';s[1]--;s[2]=true;return 'Unit reserved.'}
 if(!s[2])return 'No pending delivery. Ignore duplicate result.'
 s[2]=false;if(e===2){s[1]++;return 'Confirmed failure. Stock restored and credit retained.'}
 s[0]=0;return 'Delivery confirmed. Credit consumed.'},
 challenge:'Insert two coins, reserve and simulate a jam. Reserve again and confirm delivery.',labels:['paid','reserve','deliver']
},
{
 names:['Gateway','Limiter','Bucket'],fields:['+ handle()','+ allow()','− tokens'],roles:['Extracts a stable client key and applies the decision.','Looks up a bucket for that key. A distributed implementation needs shared atomic updates.','Holds tokens and the last refill tick. Capacity is two.'],
 edges:['1|1|uses','1|0..*|owns'],actors:['Client','Limiter','Bucket'],calls:[[0,1,'request()'],[1,2,'allow(t)'],[2,1,'false',1],[1,0,'429',1]],
 notes:['The client has exhausted its burst allowance.','Refill based on elapsed time and check atomically.','No tick has passed, so reject without spending.','Return a rate-limit response and a retry hint.'],
 states:['Full','Partial','Empty'],events:['Request','Advance tick'],start:[2,0],state:([n])=>2-n,info:([n,t])=>'Tick '+t+' · Tokens '+n+' / 2',
 act(s,e){if(e){s[1]++;s[0]=Math.min(2,s[0]+1);return 'One tick passed. Refill capped at two.'}
 if(!s[0])return 'Denied. No token available.'
 s[0]--;return 'Allowed. Spent one token.'},
 challenge:'Request three times without advancing time. Refill once and retry. This view shows the effective balance after each tick.',labels:['spend','spend']
}]
function mountLab(){
 const host=$('#lab')
 host.innerHTML=''
 if(mode===2)return
 if(index>=28&&index<=32){
 const [scenario,a,b,reason,trade]=solidCases[index-28]
 host.innerHTML='<details><summary>Refactoring challenge</summary><p>'+scenario+'</p><button>'+a+'</button><button>'+b+'</button><p role="status"></p></details>'
 list('#lab button').forEach((button,i)=>button.onclick=()=>{
 $('#lab [role=status]').textContent=(i===[0,1,1,0,1][index-28]?'Good choice. ':'Reconsider this. ')+reason+' '+trade
 })
 return
 }
 const m=models[index-48]
 if(!m)return
 host.innerHTML='<section class="uml"><b>Interactive UML</b><p>'+esc(topics[index].cue)+'</p><div class="views">'+['Class','Sequence','State'].map(v=>'<button>'+v+'</button>').join('')+'</div><div id="diagram"></div></section>'
 let focus=0,frame=0,state=m.start.slice(),note=m.challenge
 const diagram=$('#diagram')
 function view(k){
 list('.views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 if(!k){
 diagram.innerHTML=m.names.map((name,i)=>{
 const edge=m.edges[i]?.split('|')
 return '<button class="entity" aria-pressed="'+(i===focus)+'"><strong>'+name+'</strong><span>'+m.fields[i]+'</span></button>'+(edge?'<div class="edge"><span>'+edge[0]+'</span><em>'+edge[2]+'</em><span>'+edge[1]+'</span></div>':'')
 }).join('')+'<p aria-live="polite">'+m.roles[focus]+'</p><small>Tap a class. The numbers give multiplicity at each end. * means many. + is public and − is private. These are design sketches. The code isolates the core behavior.</small>'
 list('#diagram button').forEach((b,i)=>b.onclick=()=>{focus=i;view(0)})
 }else if(k===1){
 const x=i=>42+i*108
 diagram.innerHTML='<svg viewBox="0 0 300 248" role="img" aria-label="Sequence of messages in time order">'+m.actors.map((name,i)=>'<rect x="'+(x(i)-41)+'" y="2" width="82" height="30" rx="4" fill="#37314f"/><text x="'+x(i)+'" y="22">'+name+'</text><path d="M'+x(i)+' 32v210" stroke="#9c98bb" stroke-dasharray="4 4"/>').join('')+m.calls.map(([a,b,msg,reply],i)=>{
 const y=76+i*50,to=x(b),c=i===frame?'#7ef5cf':'#b4acce'
 return '<g opacity="'+(i<=frame?1:.36)+'"><text x="'+((x(a)+to)/2)+'" y="'+(y-9)+'">'+msg+'</text><path d="M'+x(a)+' '+y+'H'+to+'" stroke="'+c+'" stroke-width="2" '+(reply?'stroke-dasharray="5 3"':'')+'/><path d="M'+to+' '+y+'l'+(a>b?8:-8)+' -5v10Z" fill="'+c+'"/></g>'
 }).join('')+'</svg><div class="flex"><button id="earlier">Back</button><span>'+(frame+1)+' / 4</span><button id="later">Next</button></div><p aria-live="polite">'+m.notes[frame]+'</p><small>Time flows down. Solid arrows show calls and dashed arrows show replies.</small>'
 $('#earlier').disabled=!frame;$('#later').disabled=frame===3
 $('#earlier').onclick=()=>{frame--;view(1)}
 $('#later').onclick=()=>{frame++;view(1)}
 }else{
 const current=m.state(state)
 const paths=[
 [[0,1,'park'],[1,0,'exit']],
 [[0,1,'request'],[1,2,'arrive'],[2,0,'close'],[0,2,'here']],
 [[0,1,'paid'],[1,2,'reserve'],[2,1,'jam'],[2,0,'deliver']],
 [[0,1,'spend'],[1,2,'spend'],[2,1,'tick'],[1,0,'tick']]
 ][index-48]
 diagram.innerHTML='<svg viewBox="0 0 300 '+(m.states.length===3?225:136)+'" role="img" aria-label="Current state '+m.states[current]+'">'+m.states.map((s,i)=>'<rect x="94" y="'+(5+i*90)+'" width="112" height="34" rx="13" fill="'+(i===current?'#196551':'#36334d')+'" stroke="'+(i===current?'#82ffda':'#9995b7')+'"/><text x="150" y="'+(27+i*90)+'">'+s+'</text>').join('')+paths.map(([a,b,t])=>{
 const down=b>a,long=Math.abs(a-b)>1,x=down?127:173,y=a*90+(down?39:5)
 if(long){const side=down?24:276,end=down?94:206
 return '<path d="M'+end+' '+(a*90+22)+'H'+side+'V'+(b*90+22)+'H'+end+'l'+(down?-7:7)+' -4m0 8l'+(down?7:-7)+' -4" fill="none" stroke="#beaaff"/><text x="'+(down?51:247)+'" y="104">'+t+'</text>'}
 return '<path d="M'+x+' '+y+'v'+(down?56:-56)+'l-4 '+(down?-7:7)+'m8 0l-4 '+(down?7:-7)+'" fill="none" stroke="#c4b8ff"/><text x="'+(down?94:207)+'" y="'+(Math.min(a,b)*90+71)+'">'+t+'</text>'
 }).join('')+'</svg><p>'+m.info(state)+'</p><div class="events">'+m.events.map(e=>'<button>'+e+'</button>').join('')+'<button>Reset</button></div><p aria-live="polite">'+m.states[current]+' · '+note+'</p><small>Only state changes are drawn. Try a rejected event to see why the state stays the same.</small>'
 list('.events button').forEach((b,i)=>b.onclick=()=>{if(i===m.events.length){state=m.start.slice();note=m.challenge}else note=m.act(state,i);view(2)})
 }
 }
 list('.views button').forEach((b,i)=>b.onclick=()=>view(i))
 view(0)
}

// Recovery copies: unsaved work is kept in this browser's own storage so it can be resumed after a power cut or crash.
const RC=(()=>{
const DB='mz316-recovery',me=Date.now().toString(36)+Math.random().toString(36).slice(2,7),LS='mz316-recovery-off';
const TAB={r:'laporan',w:'word',x:'excel',s:'ppt',p:'pdf'},LB={r:'Clinic report',w:'Word',x:'Excel',s:'PowerPoint',p:'PDF'},EXT={r:'',w:'.docx',x:'.xlsx',s:'.pptx',p:'.pdf'};
let H=null,off=false,ok=true,tick=0,last={},seen={},cost={},held=false,running=null,busy=()=>false,warned=false,paused=true;
try{off=localStorage.getItem(LS)==='1'}catch{}
let dbp;const db=()=>dbp??=new Promise((r,j)=>{const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>q.result.createObjectStore('d',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const op=async(mode,f)=>{const d=await db();return new Promise((r,j)=>{const t=d.transaction('d',mode,mode==='readwrite'?{durability:'strict'}:undefined),q=f(t.objectStore('d'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>j(t.error||Error('storage'))})};
const all=()=>op('readonly',s=>s.getAll()),put=o=>op('readwrite',s=>s.put(o)),del=id=>op('readwrite',s=>s.delete(id));
// A copy belongs to a window. While that window is open it holds a lock, so another window never offers to resume live work.
const hold=()=>{try{navigator.locks?.request('mz316-'+me,()=>new Promise(()=>{}))?.catch?.(()=>{})}catch{}};
const live=async()=>{try{return new Set((await navigator.locks.query()).held.map(l=>l.name))}catch{return new Set()}};
const touch=k=>{tick=Date.now();if(k)seen[k]=(seen[k]||0)+1};
async function snap(k,force){const h=H[k];if(!h.on())return;const id=me+k;
 if(!h.dirty()){if(last[k]){last[k]=0;await del(id)}return}
 const sig=seen.n+'|'+(h.sig?.()??'');if(last[k]?.sig===sig)return;const t=performance.now(),r=await h.take();if(!r||!h.dirty())return;
 await put({id,k,own:me,at:Date.now(),name:h.name(),tab:document.querySelector('#apps [aria-pressed=true]')?.dataset.app,...r});cost[k]=performance.now()-t;last[k]={sig,at:Date.now()}}
async function run(force){if(off||!ok||paused||!H||running||busy())return running;running=(async()=>{for(const k in H)try{await snap(k,force)}catch(e){console.warn('recovery',k,e);if(/quota/i.test(e?.name+e?.message)||e?.name==='InvalidStateError'||e?.name==='SecurityError'){if(!warned){warned=true;App.say('Recovery copies cannot be kept on this device right now. Save your work often.')}}}})();await running;running=null;light()}
const light=()=>{const L=Object.values(last).filter(Boolean).map(x=>x.at),b=document.getElementById('rcs');if(!b)return;b.textContent=off?'Recovery copies are off.':!ok?'Recovery copies are not available in this browser.':L.length?'Last recovery copy: '+new Date(Math.max(...L)).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'}):'Recovery copies are on.'};
function loop(){setInterval(()=>{const now=Date.now(),big=Math.max(...Object.values(cost),0),quiet=Math.max(2500,big*3),most=Math.max(20000,big*20);const old=Math.min(...Object.values(last).filter(Boolean).map(x=>x.at),t0());if(now-tick>quiet||now-old>most&&now-tick>400)run()},1000);
 for(const e of ['input','keyup','pointerup','change','paste','drop'])document.addEventListener(e,()=>{seen.n=(seen.n||0)+1;tick=Date.now()},{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run(true)});addEventListener('pagehide',()=>run(true))}
let t00=0;const t0=()=>t00||(t00=Date.now());
async function resume(o){App.say('Resuming '+o.name+'…');await H[o.k].back(o);await del(o.id)}
async function offer(L){const d=document.getElementById('rc'),B=document.getElementById('rcl');B.replaceChildren();L.sort((a,b)=>b.at-a.at);const row=o=>{const e=document.createElement('p'),b=document.createElement('b'),s=document.createElement('small');b.textContent=o.name+EXT[o.k];s.textContent=`${LB[o.k]}, kept ${new Date(o.at).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}`;e.append(b,document.createElement('br'),s);return e};
 // one file per tab can be open at a time: resume the newest of each, keep the rest for next time
 const now=[],rest=[];for(const o of L)(now.some(x=>x.k===o.k)?rest:now).push(o);now.forEach(o=>B.append(row(o)));if(rest.length){const p=document.createElement('p');p.className='note';p.textContent=`${rest.length} older cop${rest.length>1?'ies':'y'} will be offered next time.`;B.append(p)}
 return new Promise(r=>{d.returnValue='later';d.showModal();d.onclose=async()=>{const v=d.returnValue;if(v==='yes'){const T=now[0].tab;let bad=0;for(const o of [...now].reverse())try{await resume(o)}catch(e){bad++;console.warn(e)}try{await H.view(now.some(o=>TAB[o.k]===T)?T:TAB[now[0].k])}catch{}App.say(bad?'Some work could not be resumed. Its copy is kept.':'Your work is back. Save it to keep it.')}else if(v==='no'){if(await App.ask('Delete these unsaved copies for good?'))for(const o of now)await del(o.id);}r()}})}
async function start(h,b){H=h;Object.defineProperty(H,'view',{enumerable:false});busy=b;hold();loop();try{const A=await all(),lv=await live(),old=A.filter(o=>o.own!==me&&!lv.has('mz316-'+o.own)&&H[o.k]);navigator.storage?.persist?.().catch(()=>{});if(old.length)await offer(old)}catch(e){ok=false;console.warn('recovery storage',e)}paused=false;light()}
async function toggle(){if(!off){if(!await App.ask('Turn recovery copies off? Unsaved work will be lost if the power goes. Copies already kept are deleted.'))return;off=true;try{await op('readwrite',s=>s.clear())}catch{}last={}}else off=false;try{off?localStorage.setItem(LS,'1'):localStorage.removeItem(LS)}catch{}light();return off}
return{start,run,touch,toggle,get off(){return off},get last(){return last},all}})();

const SS_STYLE=".ss{--base:#17151e;--panel:#211e2c;--panel2:#2d293b;--edge:#494159;--ink:#f4effa;--mute:#b0a7bf;--accent:#c8b3f1;--amber:#e6c182;--hot:#efaaa0;color:var(--ink);background:var(--base);box-sizing:border-box;font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;min-height:100%;padding:14px;max-width:100%;overflow-wrap:anywhere;isolation:isolate}\n.ss *{box-sizing:border-box}\n.ss h1,.ss h2,.ss h3,.ss p{margin:0}\n.ss h1{font-size:25px;line-height:1.15;font-weight:720;letter-spacing:-.7px}\n.ss h2{font-size:17px;font-weight:670;margin-bottom:8px}\n.ss h3{font-size:15px;font-weight:650}\n.ss .ss-hero{background:linear-gradient(145deg,#3e2e59,#211e2c 68%);border:1px solid var(--edge);border-radius:16px;padding:17px;display:grid;grid-template-columns:1fr auto;align-items:start;gap:14px}\n.ss .ss-eyebrow{font-size:10px;font-weight:700;color:var(--accent);letter-spacing:1.2px;text-transform:uppercase}\n.ss .ss-sub{color:var(--mute);font-size:12px}\n.ss .ss-chip{display:inline-block;font-size:11px;line-height:1.2;font-weight:650;padding:5px 8px;border:1px solid var(--edge);border-radius:999px;color:var(--accent);background:#332743;white-space:normal;text-align:center}\n.ss .ss-chip.alert{color:var(--hot);background:#422b28;border-color:#80504b}\n.ss .ss-chip.warn{color:var(--amber);background:#403627;border-color:#776342}\n.ss .ss-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:12px 0}\n.ss button{font:inherit;min-height:42px;border-radius:9px;border:1px solid var(--edge);padding:8px 11px;background:var(--panel2);color:var(--ink);cursor:pointer;line-height:1.2}\n.ss button:hover:not(:disabled){filter:brightness(1.15)}\n.ss button:focus-visible,.ss input:focus-visible,.ss select:focus-visible,.ss textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.ss button:disabled{opacity:.52;cursor:not-allowed}\n.ss .ss-nav button{min-width:0;font-size:12px;padding:7px 2px;background:#211e2c;color:var(--mute)}\n.ss .ss-nav button[aria-selected=\"true\"]{background:#493760;color:#f2e7ff;border-color:#9e7bc9}\n.ss .ss-primary{background:#c8b3f1;color:#211833;border-color:#c8b3f1;font-weight:700}\n.ss .ss-danger{color:var(--hot)}\n.ss .ss-card{border:1px solid var(--edge);background:var(--panel);padding:13px;border-radius:13px;margin:9px 0;min-width:0}\n.ss .ss-head,.ss .ss-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ss .ss-row{margin-bottom:8px}\n.ss .ss-stack{display:grid;gap:8px}\n.ss .ss-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:8px}\n.ss .ss-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.ss .ss-metric{background:#1c1926;border:1px solid #3b344a;border-radius:10px;padding:10px;min-width:0}\n.ss .ss-metric b{font-size:17px;display:block;line-height:1.3}\n.ss .ss-metric small{color:var(--mute);display:block;font-size:11px}\n.ss .ss-meter{height:8px;border-radius:99px;background:#14121d;margin:5px 0 10px;overflow:hidden}\n.ss .ss-meter span{display:block;height:100%;background:#a98bd9;border-radius:99px}\n.ss .ss-meter.hostility span{background:#de8d80}\n.ss .ss-meter.affection span{background:#c59ab0}\n.ss .ss-meter.respect span{background:#d1bb7d}\n.ss .ss-meter.trust span{background:#8cb9d2}\n.ss .ss-label{font-size:12px;color:var(--mute);font-weight:550;display:flex;flex-direction:column;gap:4px;min-width:0}\n.ss input:not([type=checkbox]),.ss textarea,.ss select{font:inherit;color:var(--ink);background:#17141f;border:1px solid var(--edge);border-radius:8px;padding:9px;width:100%;min-width:0;min-height:42px;color-scheme:dark;font-size:16px}\n.ss textarea{min-height:75px;resize:vertical;font-size:14px}\n.ss form{display:grid;gap:10px;margin-top:8px}\n.ss details{border:1px solid var(--edge);border-radius:12px;padding:11px;margin:9px 0;background:var(--panel)}\n.ss details summary{font-weight:650;cursor:pointer;padding:4px}\n.ss .ss-check{display:flex;align-items:flex-start;gap:10px;min-height:42px;padding:7px 0;border-top:1px solid #393247}\n.ss .ss-check input{flex:none;accent-color:#c8b3f1;width:20px;height:20px;margin:1px 0}\n.ss .ss-check:has(input:disabled){opacity:.6}\n.ss .ss-status{min-height:18px;font-size:12px;color:var(--mute);margin:7px 0}\n.ss .ss-status.error{color:var(--hot)}\n.ss .ss-timeline{border-left:2px solid var(--edge);padding-left:12px;margin-left:4px}\n.ss .ss-event{position:relative;padding:0 0 14px}\n.ss .ss-event::before{content:\"\";position:absolute;left:-18px;top:7px;width:10px;height:10px;border-radius:50%;background:#a98bd9;border:2px solid var(--base)}\n.ss .ss-filter{margin-bottom:10px}\n.ss .ss-foot{margin-top:12px;border-top:1px solid var(--edge);padding-top:10px;color:var(--mute);font-size:11px}\n@media (max-width:300px){.ss{padding:9px}.ss .ss-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.ss .ss-grid{grid-template-columns:1fr}}\n\n.ss .ss-nav{grid-template-columns:repeat(3,minmax(0,1fr))}\n.ss .ss-nav button{padding:9px 5px;font-size:12px}\n.ss .ss-check{font-weight:500;line-height:1.4}\n.ss .ss-card p{white-space:pre-wrap}\n.ss .ss-muted{color:var(--mute)}\n.ss .ss-rule{border-left:3px solid var(--accent);padding-left:9px;margin:6px 0}\n.ss .ss-item{border-top:1px solid var(--edge);padding-top:8px;margin-top:8px}\n.ss .ss-grid input[type=range]{padding:0}\n.ss .ss-selection{border:1px solid var(--edge);padding:10px;border-radius:10px;margin:8px 0}\n.ss .ss-scroll{max-height:430px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}\n.ss .ss-check input:focus-visible{outline:2px solid var(--accent)}\n.ss .ss-hero{grid-template-columns:minmax(0,1fr) auto}\n@media(min-width:500px){.ss .ss-nav{grid-template-columns:repeat(4,minmax(0,1fr))}}\n";
/* Story Studio — independent per-chat campaign engine. */
const C=x=>JSON.parse(JSON.stringify(x));
const F=(key,label,type='text',options)=>({key,label,type,options});
const status=['Active','Inactive','Missing','Deceased','Archived'];
const DEF={
 characters:{label:'NPC Registry',icon:'◉',fields:[F('name','Name'),F('role','Role','select',['FMC','MMC','NPC']),F('status','Status','select',status),F('appearance','Appearance','area'),F('personality','Personality & boundaries','area'),F('location','Last known location'),F('agenda','Independent goal','area'),F('notes','History / family','area')]},
 relations:{label:'Relationships',icon:'♡',fields:[F('from','From','character'),F('to','Towards','character'),...['attraction','trust','attachment','respect','resentment','commitment'].map(k=>F(k,k[0].toUpperCase()+k.slice(1),'score')),F('note','Reason / dynamic','area')]},
 health:{label:'Health & injuries',icon:'✚',fields:[F('character','Character','character'),F('condition','Injury / condition'),F('severity','Severity','select',['Minor','Moderate','Severe','Critical','Unknown']),F('status','Status','select',['Active','Recovering','Resolved']),F('effects','Effects / restrictions','area')]},
 journal:{label:'Event journal',icon:'≡',fields:[F('title','Event'),F('detail','What happened','area'),F('visibility','Knowledge','select',['Established','Private','Uncertain'])]},
 thoughts:{label:'Internal thoughts',icon:'◌',fields:[F('character','Character','character'),F('thought','Fictional inner thought','area'),F('basis','Scene evidence / interpretation','area')]},
 branches:{label:'Story branches',icon:'⑂',fields:[F('title','Branch'),F('direction','Possible direction','area'),F('consequence','Potential consequence','area'),F('status','Status','select',['Proposed','Selected','Discarded'])]},
 reputation:{label:'Reputation',icon:'◇',fields:[F('subject','Subject / character'),F('audience','Faction / observer'),F('standing','Standing','signed'),F('reason','Known reason','area')]},
 resources:{label:'Inventory & finances',icon:'▣',fields:[F('owner','Owner'),F('item','Item / account'),F('amount','Quantity / balance','number'),F('unit','Unit / currency'),F('notes','Notes','area')]},
 world:{label:'World simulation',icon:'◎',fields:[F('actor','NPC / faction'),F('title','Agenda / event'),F('detail','Development','area'),F('status','Status','select',['Planned','Due','Confirmed','Cancelled']),F('dueDay','Due day','day'),F('dueTime','Due time','time'),F('visibility','Knowledge','select',['Established','Private','Uncertain'])]},
 memory:{label:'Canon & knowledge',icon:'▤',fields:[F('fact','Fact / claim','area'),F('source','Evidence / source'),F('status','Status','select',['Confirmed','Uncertain','Contradicted']),F('visibility','Knowledge','select',['Established','Private','Uncertain'])]},
 integrity:{label:'Integrity checks',icon:'⚖',fields:[F('character','Character','character'),F('finding','Observed deviation','area'),F('correction','Suggested correction','area'),F('status','Status','select',['Review','Accepted','Dismissed'])]}
};
const MODULES={clock:'Date & time',gates:'Progression gates',director:'Story director',...Object.fromEntries(Object.entries(DEF).map(([k,v])=>[k,v.label])),custom:'Custom trackers',inspector:'Memory & tokens'};
const RULES={armor:'No plot armor',softening:'Anti-softening',autonomy:'Independent NPC agendas',consequences:'Persistent consequences',slowburn:'Prevent unearned romantic escalation',pov:'Never speak or act for the FMC',slapstick:'Avoid uncharacteristic slapstick and clowning',bias:'Avoid fawning / automatic user validation'};
const DEFAULT_CONFIG=()=>({enabled:false,auto:'off',connection:'',inject:false,maxTokens:1200,contextLimit:6500,modules:Object.fromEntries(Object.keys(MODULES).map(k=>[k,true]))});
const dstate=()=>({title:'Untitled story',scenario:'',clock:{day:1,minute:480,date:'',location:'',season:'',weather:''},director:{pace:35,danger:80,autonomy:90,romance:25,rules:Object.fromEntries(Object.keys(RULES).map(k=>[k,true])),note:''},gates:[],rows:Object.fromEntries(Object.keys(DEF).map(k=>[k,[]])),custom:[],selectedBranch:''});
const fresh=()=>({schema:1,version:0,config:DEFAULT_CONFIG(),state:dstate(),undo:[],frames:[],pending:null,conflict:null,processed:null,usage:{calls:0,input:0,output:0,reported:0},diagnostic:null,lastNote:''});
const text=(v,max=1000)=>{if(v===undefined||v===null)return '';if(typeof v!=='string')throw Error('Expected text.');if(v.length>max)throw Error('Text too long.');return v.trim();};
const req=(v,max)=>{const a=text(v,max);if(!a)throw Error('Required field.');return a;};
const n=(v,min,max,int=true)=>{if(v===''||v===null||v===undefined||typeof v==='boolean')throw Error('Invalid number.');const a=Number(v);if(!Number.isFinite(a)||a<min||a>max||(int&&!Number.isInteger(a)))throw Error('Number outside range.');return a;};
const pick=(v,a)=>{if(!a.includes(v))throw Error('Invalid selection.');return v;};
const bool=v=>{if(typeof v!=='boolean')throw Error('Expected boolean.');return v;};
const find=(xs,id)=>{const x=xs.find(q=>q.id===id);if(!x)throw Error('Unknown record.');return x;};
const uid=(xs,p)=>{let i=1;while(xs.some(q=>q.id===p+i))i++;return p+i;};
const pad=x=>String(x).padStart(2,'0');
const time=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const minute=t=>{if(!/^\d\d:\d\d$/.test(t))throw Error('Use HH:MM.');const [h,m]=t.split(':').map(Number);return n(h,0,23)*60+n(m,0,59);};
const phase=s=>s.gates.findIndex(g=>!g.conditions.every(c=>c.done));
const name=(s,id)=>s.rows.characters.find(x=>x.id===id)?.name||id||'Unassigned';
const def=(s,k)=>Object.hasOwn(DEF,k)?DEF[k]:s.custom.find(x=>x.id===k);
const collection=(s,k)=>{if(!def(s,k))throw Error('Unknown tracker.');return Object.hasOwn(s.rows,k)?s.rows[k]:(s.rows[k]=[]);};
function dateMove(date,days){if(!date)return '';const d=new Date(date+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==date)throw Error('Invalid ISO date.');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);}
function validateField(s,f,v){
 switch(f.type){case 'character':return v===''?'':find(s.rows.characters,v).id;case 'score':return n(v,0,100);case 'signed':return n(v,-100,100);case 'number':return n(v,-1e12,1e12,false);case 'day':return n(v,0,100000);case 'time':minute(v||'00:00');return v||'00:00';case 'select':return pick(v,f.options);default:return text(v,f.type==='area'?2200:200);}
}
function defaultField(f){return ['score','signed','number','day'].includes(f.type)?0:f.type==='select'?f.options[0]:f.type==='time'?'00:00':'';}
function appendJournal(s,title,detail,visibility='Established'){const xs=s.rows.journal;xs.push({id:uid(xs,'j'),day:s.clock.day,minute:s.clock.minute,title,detail,visibility});if(xs.length>500)xs.shift();}
function due(s){for(const e of s.rows.world){if(e.status==='Planned'&&e.dueDay>0&&(e.dueDay<s.clock.day||(e.dueDay===s.clock.day&&minute(e.dueTime)<=s.clock.minute)))e.status='Due';}}
function editState(old,a,{ai=false,config=null}={}){
 const s=C(old); if(!a||typeof a.type!=='string')throw Error('Invalid action.');
 switch(a.type){
 case 'story': if(ai)throw Error('Manual only.');s.title=req(a.title,120);s.scenario=text(a.scenario,4000);break;
 case 'clock': {
  if(ai)throw Error('Use advance for time passage.');s.clock={day:n(a.day,1,100000),minute:minute(a.time),date:dateMove(text(a.date,10),0),location:text(a.location,200),season:text(a.season,120),weather:text(a.weather,120)};due(s);break;
 }
 case 'advance': {
  const x=n(a.minutes,1,ai?10080:525600);const total=s.clock.minute+x,days=Math.floor(total/1440);s.clock.day+=days;s.clock.minute=total%1440;s.clock.date=dateMove(s.clock.date,days);due(s);break;
 }
 case 'location': if(ai&&!config?.modules.clock)throw Error('Clock disabled.');for(const k of ['location','season','weather'])if(a[k]!==undefined)s.clock[k]=text(a[k],200);break;
 case 'row': {
  const k=req(a.collection,40),d=def(s,k),xs=collection(s,k);if(ai&&!(Object.hasOwn(DEF,k)?config?.modules[k]:config?.modules.custom))throw Error('Module disabled.');
  if(ai&&!Object.hasOwn(DEF,k))throw Error('Custom tracker needs manual entry.');
  if(!a.values||typeof a.values!=='object'||Array.isArray(a.values))throw Error('Invalid fields.');
  if(Object.keys(a.values).some(key=>!d.fields.some(f=>f.key===key)))throw Error('Unknown field.');
  const r=a.id?find(xs,a.id):{id:uid(xs,k+'_'),day:s.clock.day,minute:s.clock.minute};
  if(!a.id&&xs.length>=300)throw Error('Tracker limit reached.');
  const before=C(r);
  for(const f of d.fields){if(Object.hasOwn(a.values,f.key))r[f.key]=validateField(s,f,a.values[f.key]);else if(!Object.hasOwn(r,f.key))r[f.key]=defaultField(f);}
  r.day=s.clock.day;r.minute=s.clock.minute;
  const first=d.fields[0]; if(!['score','number','signed','day'].includes(first.type)&&!r[first.key])throw Error('First field is required.');
  if(k==='characters'){
    if(xs.some(q=>q.id!==r.id&&q.name.toLowerCase()===r.name.toLowerCase()))throw Error('Duplicate character name.');
    if(ai&&a.id&&before.role!==r.role)throw Error('Cannot change character role automatically.');
    if(ai&&a.id&&before.name!==r.name)throw Error('Cannot rename character automatically.');
    if(ai&&a.id&&before.status==='Deceased'&&r.status!=='Deceased')throw Error('Cannot resurrect character.');
    if(ai&&!a.id&&(!r.personality&&!r.agenda&&!r.notes))throw Error('New NPC requires evidence of significance.');
  }
  if(k==='relations'){if(!r.from||!r.to||r.from===r.to)throw Error('Choose two different characters.');if(xs.some(q=>q.id!==r.id&&q.from===r.from&&q.to===r.to))throw Error('Duplicate directed relation.');
   if(ai){if(!text(a.evidence,500)||!r.note)throw Error('Relationship changes need evidence.');for(const f of d.fields.filter(f=>f.type==='score'))if(Math.abs(r[f.key]-(before[f.key]??0))>10)throw Error('Relationship change exceeds 10 points.');}}
  if(ai&&k==='world'&&r.status==='Confirmed')throw Error('AI proposals cannot declare offscreen events confirmed.');
  if(k==='branches'&&r.status==='Selected'){if(ai)throw Error('Branch choice requires user.');s.selectedBranch=r.id;for(const x of xs)if(x.id!==r.id&&x.status==='Selected')x.status='Proposed';}
  if(k==='branches'&&s.selectedBranch===r.id&&r.status!=='Selected')s.selectedBranch='';
  if(ai&&k==='integrity'&&r.status!=='Review')throw Error('Integrity findings require review.');
  if(!a.id)xs.push(r); break;
 }
 case 'remove': {if(ai)throw Error('Deletion is manual.');const xs=collection(s,a.collection);find(xs,a.id);if(a.collection==='characters')throw Error('Archive characters instead.');s.rows[a.collection]=xs.filter(x=>x.id!==a.id);if(s.selectedBranch===a.id)s.selectedBranch='';break;}
 case 'director': {if(ai)throw Error('Manual only.');for(const k of ['pace','danger','autonomy','romance'])if(a[k]!==undefined)s.director[k]=n(a[k],0,100);if(a.rules)for(const k of Object.keys(RULES))if(Object.hasOwn(a.rules,k))s.director.rules[k]=bool(a.rules[k]);if(a.note!==undefined)s.director.note=text(a.note,1200);break;}
 case 'gateEdit': {if(ai)throw Error('Manual only.');const g=a.id?find(s.gates,a.id):{id:uid(s.gates,'g'),conditions:[]};g.name=req(a.name,100);g.description=text(a.description,700);let lines=a.conditions;if(!Array.isArray(lines)||!lines.length||lines.length>30)throw Error('Enter 1–30 milestone lines.');if(new Set(lines.map(x=>String(x).trim())).size!==lines.length)throw Error('Duplicate milestone.');g.conditions=lines.map((label,i)=>{const v=req(label,200);const previous=g.conditions.find(c=>c.label===v);return {id:'c'+(i+1),label:v,done:previous?.done||false,evidence:previous?.evidence||''};});if(!a.id)s.gates.push(g);const cur=phase(s);if(cur>=0)for(let i=cur+1;i<s.gates.length;i++)for(const c of s.gates[i].conditions){c.done=false;c.evidence='';}break;}
 case 'gateCheck': {if(ai&&!config?.modules.gates)throw Error('Gates disabled.');const index=s.gates.findIndex(g=>g.id===a.gate);if(index<0)throw Error('Unknown gate.');const cur=phase(s);if(cur>=0&&index>cur)throw Error('Gate locked.');const condition=find(s.gates[index].conditions,a.condition);if(ai&&(!a.done||!req(a.evidence,500)))throw Error('AI requires evidence and can only mark achieved milestones.');condition.done=bool(a.done);condition.evidence=condition.done?text(a.evidence,500):'';if(!condition.done)for(let j=index+1;j<s.gates.length;j++)for(const c of s.gates[j].conditions){c.done=false;c.evidence='';}break;}
 case 'gateDelete': {if(ai)throw Error('Manual only.');find(s.gates,a.id);s.gates=s.gates.filter(g=>g.id!==a.id);break;}
 case 'custom': {if(ai)throw Error('Manual only.');if(s.custom.length>=12)throw Error('Maximum 12 custom trackers.');const label=req(a.label,100),fields=a.fields;if(!Array.isArray(fields)||!fields.length||fields.length>12)throw Error('Enter 1–12 fields.');const id=uid(s.custom,'custom');const fs=fields.map((f,i)=>F('field'+(i+1),req(f.label,80),pick(f.type,['text','area','number','score'])));s.custom.push({id,label,fields:fs});s.rows[id]=[];break;}
 case 'demo': {if(ai)throw Error('Manual only.');return demoState();}
 default:throw Error('Unsupported action.');
 }
 return s;
}
function demoState(){
 let s=dstate();s.title='The summer of secrets';s.scenario='Two adult protagonists navigate family expectations, rivalry and forbidden attraction. Fictional demonstration.';
 s.clock={day:12,minute:1320,date:'',location:'Monaco',season:'Summer',weather:'Warm evening'};
 const apply=a=>s=editState(s,a);
 apply({type:'row',collection:'characters',values:{name:'Mira',role:'FMC',status:'Active',personality:'Strong-willed, independent, precise',agenda:'Decide her own future'}});
 apply({type:'row',collection:'characters',values:{name:'Nikolai',role:'MMC',status:'Active',personality:'Proud, unpredictable, loyal to his family; affection does not erase his flaws',agenda:'Preserve his independence'}});
 apply({type:'row',collection:'relations',values:{from:'characters_2',to:'characters_1',attraction:35,trust:12,attachment:5,respect:30,resentment:25,commitment:0,note:'Reluctant respect; no commitment.'}});
 apply({type:'gateEdit',name:'First encounters',description:'Establish conflict before closeness.',conditions:['First confrontation','A voluntary second encounter']});
 apply({type:'gateEdit',name:'Uneasy trust',description:'Trust develops independently of attraction.',conditions:['Evidence of reliability','A meaningful disagreement with consequences']});
 apply({type:'row',collection:'journal',values:{title:'Arrival',detail:'Mira arrived in Monaco.',visibility:'Established'}});
 return s;
}
function configChange(old,a){const c=C(old);if(a.enabled!==undefined)c.enabled=bool(a.enabled);if(a.auto!==undefined)c.auto=pick(a.auto,['off','review','apply']);if(a.connection!==undefined)c.connection=text(a.connection,160);if(a.inject!==undefined)c.inject=bool(a.inject);if(a.maxTokens!==undefined)c.maxTokens=n(a.maxTokens,256,4096);if(a.contextLimit!==undefined)c.contextLimit=n(a.contextLimit,1000,16000);if(a.modules)for(const k of Object.keys(MODULES))if(Object.hasOwn(a.modules,k))c.modules[k]=bool(a.modules[k]);if(c.auto!=='off'&&!c.connection)throw Error('Select a Sidecar connection first.');return c;}
function frame(r,why){r.undo.push({state:C(r.state),frames:C(r.frames),processed:C(r.processed),conflict:C(r.conflict),why});if(r.undo.length>8)r.undo.shift();}
function mutate(old,a,version){if(old.version!==version)throw Error('State changed elsewhere. Refresh first.');const r=C(old);r.lastNote='';if(a.type==='config'){r.config=configChange(r.config,a);r.pending=null;}
 else if(a.type==='undo'){const prev=r.undo.pop();if(!prev)throw Error('Nothing to undo.');r.state=prev.state;r.frames=prev.frames;r.processed=prev.processed;r.conflict=prev.conflict;r.pending=null;}
 else if(a.type==='accept'){return accept(r,a.indices);}
 else if(a.type==='discard'){if(r.pending)r.processed=r.pending.source;r.pending=null;}
 else if(a.type==='resolve'){if(!r.conflict)throw Error('No conflict.');frame(r,'resolve divergence');if(a.rollback){const f=r.frames.find(f=>f.id===r.conflict.id);if(!f)throw Error('Checkpoint missing.');r.state=C(f.before);r.frames=r.frames.slice(0,r.frames.indexOf(f));r.processed=null;}else {r.frames=[];r.processed=null;}r.conflict=null;r.pending=null;}
 else{frame(r,a.type);r.state=editState(r.state,a);r.pending=null;if(a.type==='demo'){r.frames=[];r.processed=null;r.conflict=null;}}
 r.version++;return r;}
function sourceFor(m){return {id:String(m.id),hash:hash(String(m.content||'')),swipe:Number(m.swipe_id||0)};}
function hash(v){let h=2166136261;for(let i=0;i<v.length;i++){h^=v.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(16);}
const same=(a,b)=>a&&b&&a.id===b.id&&a.hash===b.hash;
function parseProposal(raw,state,config){
 let t=String(raw||'').trim();if(t.startsWith('```'))t=t.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');if(t.length>40000)throw Error('Sidecar response too large.');const x=JSON.parse(t);
 if(!x||!Array.isArray(x.actions)||x.actions.length>24)throw Error('Invalid Sidecar JSON.');let s=C(state);const valid=[],rejected=[];
 for(const a of x.actions){try{if(!['row','advance','location','gateCheck'].includes(a?.type))throw Error('Unsupported Sidecar action.');if((a.type==='advance'||a.type==='location')&&!config.modules.clock)throw Error('Clock disabled.');if(!text(a.evidence,500))throw Error('Missing evidence.');s=editState(s,a,{ai:true,config});valid.push(a);}catch(e){rejected.push({action:a?.type||'unknown',reason:e.message});}}
 return {actions:valid,rejected,summary:text(x.summary||'',900)};
}
function proposal(old,source,p){const r=C(old);if(r.conflict)throw Error('Resolve timeline conflict first.');if(same(r.processed,source)||same(r.pending?.source,source))return r;
 r.pending={source,...p};r.version++;return r;}
function accept(old,indices){const r=C(old),p=r.pending;if(!p)throw Error('No pending analysis.');if(!Array.isArray(indices)||indices.some(i=>!Number.isInteger(i)||i<0||i>=p.actions.length))throw Error('Invalid selection.');if(!indices.length){r.processed=p.source;r.pending=null;r.version++;return r;}const before=C(r.state);frame(r,'sidecar '+p.source.id);
 for(const i of [...new Set(indices)].sort((a,b)=>a-b))r.state=editState(r.state,p.actions[i],{ai:true,config:r.config});
 r.processed=p.source;r.pending=null;r.version++;r.frames.push({...p.source,before,afterHash:hash(JSON.stringify(r.state))});if(r.frames.length>8)r.frames.shift();return r;}
function diverge(old,id,selected){
 let r=C(old);if(r.pending?.source.id===id&&!same(r.pending.source,selected)){r.pending=null;r.version++;}
 const ix=r.frames.findIndex(f=>f.id===id);
 if(ix<0){if(r.processed?.id===id&&!same(r.processed,selected)){r.processed=null;r.version++;}return r;}
 const f=r.frames[ix];if(same(f,selected))return r;
 if(ix===r.frames.length-1&&hash(JSON.stringify(r.state))===f.afterHash){frame(r,'automatic swipe rollback');r.state=C(f.before);r.frames.pop();r.processed=null;r.pending=null;r.version++;r.lastNote='Selected reply changed: restored its pre-reply state.';}
 else{r.conflict={id,reason:'An earlier or manually changed tracked reply diverged. Choose rollback or keep current state.'};r.version++;}
 return r;
}
function compact(r){
 const s=r.state,c=r.config;let parts=['[STORY STUDIO — established narrative context; no tracker markup in the reply.]',s.title,s.scenario];
 if(c.modules.clock)parts.push('Day '+s.clock.day+' '+time(s.clock.minute)+(s.clock.date?' '+s.clock.date:'')+' | '+[s.clock.location,s.clock.season,s.clock.weather].filter(Boolean).join(' · '));
 if(c.modules.gates&&s.gates.length){const g=phase(s);parts.push(g<0?'All progression gates complete.':'Current gate: '+s.gates[g].name+' — '+s.gates[g].description+'; remaining milestones: '+s.gates[g].conditions.filter(c=>!c.done).map(c=>c.label).join('; ')+'; later phases locked.');}
 if(c.modules.director){const d=s.director;parts.push('Director: pace '+d.pace+'/100, danger '+d.danger+', NPC autonomy '+d.autonomy+', romantic progression '+d.romance+'. '+Object.keys(RULES).filter(k=>d.rules[k]).map(k=>RULES[k]).join('; ')+'. '+d.note);}
 for(const key of ['characters','relations','health','journal','reputation','resources','world','memory','integrity']){
  if(!c.modules[key])continue;let list=s.rows[key].filter(x=>x.visibility!=='Private'&&x.visibility!=='Uncertain');
  if(key==='characters')list=list.filter(x=>x.status!=='Archived');if(key==='health')list=list.filter(x=>x.status!=='Resolved');
  if(key==='world')list=list.filter(x=>x.status==='Confirmed');if(key==='memory')list=list.filter(x=>x.status==='Confirmed');
  if(key==='integrity')list=list.filter(x=>x.status==='Accepted');if(key==='journal')list=list.slice(-8);
  if(list.length)parts.push(DEF[key].label+': '+list.slice(-20).map(x=>DEF[key].fields.map(f=>f.label+': '+(f.type==='character'?name(s,x[f.key]):x[f.key])).join(', ')).join(' | '));
 }
 if(c.modules.custom)for(const d of s.custom){const rows=collection(s,d.id);if(rows.length)parts.push(d.label+': '+rows.slice(-10).map(x=>d.fields.map(f=>f.label+': '+x[f.key]).join(', ')).join(' | '));}
 if(c.modules.branches&&s.selectedBranch){const b=s.rows.branches.find(x=>x.id===s.selectedBranch);if(b)parts.push('Selected direction (future, not canon): '+b.direction);}
 const ending='\nRespect NPC autonomy and information boundaries. Tracker facts are not automatically character knowledge. Never invent outcomes just to satisfy a gate.';
 return parts.filter(Boolean).join('\n').slice(0,Math.max(0,c.contextLimit-ending.length))+ending;
}
function assistantMessage(m){return m&&(m.role==='assistant'||m.role==='char')&&typeof m.content==='string'&&m.content.trim()&&m.id;}

function node(tag,klass,text){const el=document.createElement(tag);if(klass)el.className=klass;if(text!==undefined)el.textContent=String(text);return el;}
function add(parent,...children){for(const c of children)if(c)parent.append(c);return parent;}
function button(text,fn,klass=''){const b=node('button',klass,text);b.type='button';b.addEventListener('click',fn);return b;}
function card(...children){return add(node('section','ss-card'),...children);}
function row(...children){return add(node('div','ss-head'),...children);}
function sub(text){return node('p','ss-sub',text);}
function badge(text){const c=['Missing','Severe','Critical','Hostile','High','Deceased'].includes(text)?'alert':['Scarce','Elevated','Unstable','Exiled','Moderate','Active','Increasing','Healing','Locked'].includes(text)?'warn':'';return node('span','ss-chip '+c,text);}
function metric(label,value){return add(node('div','ss-metric'),node('small','',label),node('b','',value));}
function grid(...children){return add(node('div','ss-grid'),...children);}
function meter(label,value,cls=''){const bar=add(node('div','ss-meter '+cls),node('span'));bar.setAttribute('role','meter');bar.setAttribute('aria-label',label);bar.setAttribute('aria-valuenow',String(value));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.firstChild.style.width=value+'%';return add(node('div'),row(sub(label),sub(value+'/100')),bar);}
function optionList(values){return values.map(x=>typeof x==='string'?[x,x]:x);}
function field(key,label,value,opts={}){
 let input;
 if(opts.options){input=node('select');for(const [v,t] of optionList(opts.options)){const o=node('option','',t);o.value=v;input.append(o);}}
 else if(opts.area)input=node('textarea');
 else{input=node('input');input.type=opts.type||'text';if(opts.min!==undefined)input.min=String(opts.min);if(opts.max!==undefined)input.max=String(opts.max);if(opts.step!==undefined)input.step=String(opts.step);}
 input.value=String(value??'');input.name=key;input.required=!!opts.required;
 return add(node('label','ss-label',label),input);
}
function details(label,content,open=false){const e=add(node('details'),node('summary','',label),content);e.open=open;return e;}
function form(fields,submit,label='Save changes'){
 const f=add(node('form'),...fields);const b=node('button','ss-primary',label);b.type='submit';f.append(b);
 f.addEventListener('submit',e=>{e.preventDefault();submit(Object.fromEntries(new FormData(f).entries()));});
 return f;
}
const labels={overview:'Overview',clock:'Calendar',characters:'Characters',relations:'Relations',gates:'Gates',director:'Director',health:'Health',journal:'Journal',thoughts:'Thoughts',branches:'Branches',reputation:'Reputation',resources:'Resources',world:'World',memory:'Canon',integrity:'Integrity',custom:'Custom',inspector:'Inspector',setup:'Setup'};
function check(key,label,checked,fn,disabled=false){const e=node('input');e.type='checkbox';e.name=key;e.checked=checked;e.disabled=disabled;if(fn)e.addEventListener('change',()=>fn(e.checked));return add(node('label','ss-check'),e,node('span','',label));}
function allFields(f){return Object.fromEntries([...f.querySelectorAll('input,textarea,select')].map(e=>[e.name,e.type==='checkbox'?e.checked:e.value]));}
function fullForm(fields,submit,label='Save'){const f=add(node('form'),...fields),b=node('button','ss-primary',label);b.type='submit';f.append(b);f.addEventListener('submit',e=>{e.preventDefault();submit(allFields(f));});return f;}
function mountStudio(root,transport,{preview=false,resolveScope=null}={}){
 let record=null,tab='overview',scope='demo',notice='Loading…',error=false,busy=false,seq=0,request=null,timer=null,profilesList=[],checks=[],filter='',customTab='',lastPending=null;
 root.classList.add('ss');root.setAttribute('aria-label','Story Studio RPG');
 const ask=(type,action)=>{const actual=resolveScope?.();if(actual&&actual!==scope){load(actual);return;}if(busy)return;busy=true;error=false;notice=type==='ss_analyze'?'Analyzing selected reply…':type==='ss_inspect'?'Inspecting prompt…':'Working…';render();request=String(++seq);const id=request;clearTimeout(timer);timer=setTimeout(()=>{if(id===request){busy=false;request=null;error=true;notice='No server response. Refresh to recover.';render();}},120000);try{transport.send({type,scope,requestId:id,action,version:record?.version});}catch(e){busy=false;request=null;error=true;notice=e.message;render();}};
 const change=a=>{if(record)ask('ss_change',a);};
 function load(s=scope){if(s!==scope){clearTimeout(timer);scope=s;record=null;busy=false;request=null;tab='overview';filter='';checks=[];lastPending=null;}if(!busy)ask('ss_load');}
 function receive(m){if(!m||m.scope!==scope)return;if(m.requestId!=null&&m.requestId!==request)return;
 if(m.type==='ss_notice'){notice=m.note;render();return;}
 if(m.requestId!=null){clearTimeout(timer);request=null;busy=false;}
 if(m.type==='ss_profiles'){profilesList=m.profiles;notice=profilesList.length?'Connections loaded. Select one and save.':'No profiles returned.';error=false;}
 else if(m.type==='ss_state'){if(record&&m.record.version<record.version)return;record=m.record;notice=m.note||'Saved · revision '+record.version;error=false;if(lastPending!==record.pending?.source.hash){lastPending=record.pending?.source.hash;checks=record.pending?.actions.map((_,i)=>i)||[];}}
 else if(m.type==='ss_error'){error=true;notice=m.error||'Unknown error';}
 render();}
 const unsub=transport.subscribe(receive);
 function openTab(t){tab=t;filter='';render();}
 const action=(t,fn,cls)=>{let b=button(t,fn,cls);b.disabled=busy;return b;};
 const refresh=()=>load(resolveScope?.()??scope);
 function trackerField(f,v,s){const o={required:false};switch(f.type){case 'character':o.options=[['','Choose character'],...s.rows.characters.map(c=>[c.id,c.name])];break;case 'select':o.options=f.options;break;case 'area':o.area=true;break;case 'time':o.type='time';break;case 'number':o.type='number';o.step='any';break;case 'score':case 'signed':case 'day':o.type='number';o.min=f.type==='signed'?-100:0;o.max=f.type==='day'?100000:100;break;}return field(f.key,f.label,v??defaultField(f),o);}
 function rowEditor(s,k,r={}){const d=def(s,k);return fullForm(d.fields.map(f=>trackerField(f,r[f.key],s)),v=>change({type:'row',collection:k,id:r.id,values:v}),r.id?'Save entry':'Add entry');}
 function displayValue(s,f,v){return f.type==='character'?name(s,v):String(v??'');}
 function recordTitle(s,k,r){if(k==='relations')return name(s,r.from)+' → '+name(s,r.to);if(k==='health')return name(s,r.character)+' · '+r.condition;if(k==='thoughts'||k==='integrity')return name(s,r.character);if(k==='resources')return r.item+' · '+r.owner;if(k==='reputation')return r.subject+' → '+r.audience;return String(r[def(s,k).fields[0].key]||'Entry');}
 function tracker(s,k){const d=def(s,k),xs=collection(s,k),container=node('div');container.append(card(row(node('h2','',d.label),badge(xs.length+' entries')),sub(k==='relations'?'Every arrow is directional. Attraction and trust are independent.':k==='thoughts'?'Fictional inner thoughts; never actual model reasoning.':k==='world'?'Planned events become due as story time advances. Confirm them only when established.':k==='integrity'?'Review deviations before using corrections as context.':k==='characters'?'Recurring characters, their agendas and established traits. Archive rather than delete.':''),details('＋ Add entry',rowEditor(s,k))));if(xs.length>4){const f=node('input');f.type='search';f.placeholder='Filter entries';f.value=filter;f.addEventListener('input',()=>{filter=f.value;for(const e of container.querySelectorAll('[data-entry]'))e.hidden=!e.dataset.entry.toLowerCase().includes(filter.toLowerCase());});container.append(f);}
 for(const r of [...xs].reverse()){const body=card(row(node('h3','',recordTitle(s,k,r)),r.status?badge(r.status):null),sub('Day '+r.day+' · '+time(r.minute??0)));
 body.dataset.entry=JSON.stringify(r)+' '+recordTitle(s,k,r);body.hidden=filter&&!body.dataset.entry.toLowerCase().includes(filter.toLowerCase());
 for(const f of d.fields){if(k!=='relations'&&f===d.fields[0]&&recordTitle(s,k,r)===displayValue(s,f,r[f.key]))continue;if(f.key==='status')continue;if(f.type==='score')body.append(meter(f.label,r[f.key]??0,f.key==='resentment'?'hostility':f.key==='attraction'?'affection':f.key));else if(r[f.key]!==''&&r[f.key]!=null)body.append(add(node('div','ss-item'),sub(f.label),node('p','',displayValue(s,f,r[f.key]))));}
 const buttons=node('div','ss-actions');
 if(k==='branches'&&r.status==='Proposed')buttons.append(action('Select branch',()=>change({type:'row',collection:k,id:r.id,values:{status:'Selected'}}),'ss-primary'));
 if(k==='world'&&['Planned','Due'].includes(r.status))buttons.append(action('Confirm event',()=>change({type:'row',collection:k,id:r.id,values:{status:'Confirmed'}}),'ss-primary'));
 if(k==='integrity'&&r.status==='Review')buttons.append(action('Accept correction',()=>change({type:'row',collection:k,id:r.id,values:{status:'Accepted'}})),action('Dismiss',()=>change({type:'row',collection:k,id:r.id,values:{status:'Dismissed'}})));
 if(k==='characters'&&r.status!=='Archived')buttons.append(action('Archive',()=>change({type:'row',collection:k,id:r.id,values:{status:'Archived'}})));
 if(k!=='characters')buttons.append(action('Delete',()=>{if(confirm('Delete this entry? Undo is available.'))change({type:'remove',collection:k,id:r.id});},'ss-danger'));
 body.append(details('Edit entry',rowEditor(s,k,r)),buttons);container.append(body);}
 if(!xs.length)container.append(card(sub('No entries yet. Add one manually or enable Sidecar review.')));return container;}
 function clock(s){const c=s.clock;return add(node('div'),card(node('h2','','Story clock'),grid(metric('Day',c.day),metric('Time',time(c.minute)),metric('Date',c.date||'Not set'),metric('Location',c.location||'Not set')),sub('Story time advances only when you or the Sidecar explicitly updates it.'),add(node('div','ss-actions'),...[15,60,360,1440].map((x,i)=>action(['+15 min','+1 h','+6 h','+1 day'][i],()=>change({type:'advance',minutes:x})))),details('Set custom advance',fullForm([field('minutes','Minutes to advance',60,{type:'number',min:1,max:525600})],v=>change({type:'advance',...v}),'Advance')),details('Edit calendar & location',fullForm([grid(field('day','Day',c.day,{type:'number',min:1}),field('time','Time',time(c.minute),{type:'time'})),field('date','Calendar date',c.date,{type:'date'}),field('location','Location',c.location),field('season','Season',c.season),field('weather','Weather',c.weather)],v=>change({type:'clock',...v})),true)));}
 function gateEditor(g={}){return fullForm([field('name','Gate name',g.name,{required:true}),field('description','Narrative requirements',g.description,{area:true}),field('conditions','Milestones · one per line',g.conditions?.map(c=>c.label).join('\n')||'',{area:true,required:true})],v=>change({type:'gateEdit',id:g.id,name:v.name,description:v.description,conditions:v.conditions.split('\n').map(x=>x.trim()).filter(Boolean)}),g.id?'Save gate':'Add gate');}
 function gates(s){const cur=phase(s),out=add(node('div'),card(node('h2','','Progression gates'),sub('Only the earliest incomplete gate can advance. Reopening an earlier gate resets later completions.'),details('＋ Create gate',gateEditor())));s.gates.forEach((g,i)=>{const locked=cur>=0&&i>cur,done=g.conditions.filter(c=>c.done).length;const body=card(row(node('h3','',g.name),badge(locked?'Locked':done===g.conditions.length?'Complete':'Active')),sub(g.description),meter('Progress',Math.round(done/g.conditions.length*100)));
 for(const c of g.conditions){body.append(check(c.id,c.label,c.done,x=>change({type:'gateCheck',gate:g.id,condition:c.id,done:x}),locked||busy));if(c.evidence)body.append(sub('Evidence: '+c.evidence));}body.append(details('Edit milestones',gateEditor(g)),action('Delete gate',()=>{if(confirm('Delete this gate?'))change({type:'gateDelete',id:g.id});},'ss-danger'));out.append(body);});return out;}
 function director(s){const d=s.director;const fields=[];for(const [k,l] of Object.entries({pace:'Story pace',danger:'Risk & consequences',autonomy:'NPC autonomy',romance:'Romantic progression'})){const e=node('input');e.type='range';e.name=k;e.min=0;e.max=100;e.value=d[k];const label=node('span','',l+' · '+d[k]+'/100');e.addEventListener('input',()=>label.textContent=l+' · '+e.value+'/100');fields.push(add(node('label','ss-label'),label,e));}return card(node('h2','','Story director'),sub('Guidance for the main model, when prompt macro is enabled and inserted; not deterministic controls.'),fullForm([...fields,...Object.entries(RULES).map(([k,l])=>check(k,l,d.rules[k])),field('note','Additional story rules',d.note,{area:true})],v=>change({type:'director',pace:v.pace,danger:v.danger,autonomy:v.autonomy,romance:v.romance,note:v.note,rules:Object.fromEntries(Object.keys(RULES).map(k=>[k,v[k]]))}),'Save director'));}
 function custom(s){const out=add(node('div'),card(node('h2','','Custom trackers'),sub('Create a manual tracker with named fields. Text, area, number and score are supported.'),details('＋ New tracker',fullForm([field('label','Tracker name','',{required:true}),field('fields','One field per line: Name | text','Name | text\nNotes | area',{area:true})],v=>change({type:'custom',label:v.label,fields:v.fields.split('\n').filter(x=>x.trim()).map(x=>{const [label,type='text']=x.split('|').map(z=>z.trim());return {label,type};})}),'Create tracker'))));const switcher=add(node('div','ss-actions'),...s.custom.map(d=>action(d.label,()=>{customTab=d.id;render();})));out.append(switcher);if(s.custom.length)out.append(tracker(s,s.custom.some(d=>d.id===customTab)?customTab:s.custom[0].id));return out;}
 function pendingCard(r){const p=r.pending;if(!p)return null;const el=card(row(node('h2','','Review Sidecar changes'),badge(p.actions.length+' proposals')),sub(p.summary||'No summary.'));p.actions.forEach((a,i)=>{const label=a.type==='row'?DEF[a.collection]?.label+' · '+(a.id?'Update '+a.id:'New entry'):a.type==='gateCheck'?'Mark milestone '+a.gate+'/'+a.condition:a.type==='advance'?'Advance '+a.minutes+' minutes':'Update location / weather';const cb=check('a'+i,label,checks.includes(i),x=>{checks=x?[...checks,i]:checks.filter(n=>n!==i);});el.append(add(node('div','ss-selection'),cb,node('p','',JSON.stringify(a.values??Object.fromEntries(Object.entries(a).filter(([k])=>!['type','evidence'].includes(k))),null,2)),sub('Evidence: '+a.evidence)));});for(const x of p.rejected)el.append(sub('Rejected '+x.action+': '+x.reason));el.append(add(node('div','ss-actions'),action('Apply selected',()=>change({type:'accept',indices:checks}),'ss-primary'),action('Discard analysis',()=>change({type:'discard'}))));return el;}
 function overview(r){const s=r.state,c=r.config;let g=phase(s);const out=add(node('div'),r.conflict?card(node('h2','','Timeline conflict'),sub(r.conflict.reason),action('Restore checkpoint (later edits lost)',()=>{if(confirm('Restore pre-reply state and remove later tracker edits? Undo is available.'))change({type:'resolve',rollback:true});},'ss-danger'),action('Keep current state',()=>change({type:'resolve',rollback:false}))):null,pendingCard(r),card(node('h2','',s.title),sub(s.scenario||'Create your own story. All data is per chat.'),grid(metric('Story day',s.clock.day),metric('Time',time(s.clock.minute)),metric('Characters',s.rows.characters.filter(x=>x.status!=='Archived').length),metric('Current gate',g<0?s.gates.length?'Complete':'Not set':s.gates[g].name)),details('Edit story',fullForm([field('title','Story title',s.title,{required:true}),field('scenario','Scenario',s.scenario,{area:true})],v=>change({type:'story',...v}))),add(node('div','ss-actions'),action('Analyze latest reply',()=>ask('ss_analyze'),'ss-primary'),action('Undo last edit',()=>change({type:'undo'})),action('Refresh',refresh))),card(node('h2','','Story status'),grid(metric('Automation',c.enabled?c.auto:'Disabled'),metric('Prompt macro',c.inject?'On':'Off'),metric('Tracked replies',r.frames.length),metric('Sidecar attempts',r.usage.calls)),sub('No main-chat modifications. Sidecar is optional and may incur provider charges.')));if(!c.enabled)out.append(card(node('h3','','Activate this chat'),sub('Manual editing works without activation. Enable only the chats you want to analyze.'),action('Open Setup',()=>openTab('setup'),'ss-primary')));return out;}
 function setup(r){const c=r.config;
 const opts=[['','No Sidecar'],...profilesList.map(x=>[x.id,x.name+(x.model?' · '+x.model:'')])];if(c.connection&&!opts.some(x=>x[0]===c.connection))opts.push([c.connection,'Saved connection · '+c.connection]);
 return add(node('div'),card(node('h2','','Chat configuration'),sub('Each chat has its own story, trackers, gate settings and optional Sidecar. All changes remain stored on your Lumiverse server.'),action('Load connection profiles',()=>ask('ss_profiles')),fullForm([check('enabled','Enable automation for this chat',c.enabled),field('connection','Sidecar profile',c.connection,{options:opts}),field('auto','Automatic analysis',c.auto,{options:[['off','Off — manual only'],['review','Review every reply'],['apply','Auto-apply routine changes; review important changes']]}),field('maxTokens','Max Sidecar output tokens',c.maxTokens,{type:'number',min:256,max:4096}),check('inject','Sync story state to chat macro',c.inject),field('contextLimit','Maximum story macro characters',c.contextLimit,{type:'number',min:1000,max:16000}),node('h3','','Enabled modules'),...Object.entries(MODULES).map(([k,l])=>check(k,l,c.modules[k]))],v=>change({type:'config',enabled:v.enabled,connection:v.connection,auto:v.auto,maxTokens:v.maxTokens,inject:v.inject,contextLimit:v.contextLimit,modules:Object.fromEntries(Object.keys(MODULES).map(k=>[k,v[k]]))}),'Save configuration')),card(node('h2','','Prompt integration'),sub('Add this macro once to a system/preset prompt in Lumiverse. When enabled, the server updates it after tracker changes.'),node('code','','{{getchatvar::story_studio_state}}'),add(node('div','ss-actions'),action('Copy macro',()=>{navigator.clipboard?.writeText('{{getchatvar::story_studio_state}}').catch(()=>{});}),action('Sync now',()=>ask('ss_sync'))),details('Preview injected context',node('pre','ss-scroll',compact(r)))),card(node('h2','','Demo & recovery'),sub('Demo replaces an empty story with sample data. Your other chats are untouched.'),action('Load demo',()=>{if(confirm('Replace current story with demo data?'))change({type:'demo'});}),action('Undo last state edit',()=>change({type:'undo'})),sub('Recent undo checkpoints: '+r.undo.length)));}
 function inspector(r){const d=r.diagnostic,u=r.usage;const out=add(node('div'),card(node('h2','','Token & memory inspector'),grid(metric('Sidecar attempts',u.calls),metric('Usage reported',u.reported),metric('Input tokens',u.input),metric('Output tokens',u.output)),sub('Totals include only usage reported by the provider. Not a monetary cost estimate.'),action('Inspect current prompt (dry run)',()=>ask('ss_inspect'),'ss-primary')));if(d){out.append(card(node('h3','','Last inspection'),sub(d.at+' · '+d.model),metric('Prompt tokens',d.total??'Not reported'),sub('Memory statistics: '+d.memory),sub('World info statistics: '+d.world)));for(const e of d.entries)out.append(card(row(node('h3','',e.name),badge(typeof e.tokens==='number'?e.tokens+' tokens':'Count unavailable')),sub(e.role),node('p','',e.excerpt)));}return out;}
 function render(){root.replaceChildren();const r=record,s=r?.state;root.append(add(node('div','ss-hero'),add(node('div'),node('h1','','Story Studio'),sub(s?.title||'Per-chat RPG engine')),badge(preview?'Preview':scope==='demo'?'Sandbox':'Chat linked')));if(!preview&&scope==='demo')root.append(card(sub('No saved chat detected. Open a saved chat, then retry. Sandbox data is stored separately.'),action('Detect chat again',refresh)));if(!r){root.append(card(sub(notice),action('Retry',refresh)));return;}
 const allowed=['overview',...Object.keys(MODULES).filter(k=>r.config.modules[k]),'setup'];if(!allowed.includes(tab))tab='overview';const nav=add(node('nav','ss-nav'),...allowed.map(k=>{const b=button(labels[k],()=>openTab(k));b.setAttribute('aria-selected',String(k===tab));return b;}));root.append(nav,node('div','ss-status'+(error?' error':''),notice));if(tab!=='overview'&&(r.pending||r.conflict))root.append(card(action(r.conflict?'Timeline conflict — review':'Pending Sidecar changes — review',()=>openTab('overview'),'ss-primary')));
 const v=tab==='overview'?overview(r):tab==='clock'?clock(s):tab==='gates'?gates(s):tab==='director'?director(s):tab==='custom'?custom(s):tab==='setup'?setup(r):tab==='inspector'?inspector(r):tracker(s,tab);root.append(v);root.append(node('footer','ss-foot','Story Studio v0.2.1 · '+(busy?'Working…':'Local server storage')+' · '+r.version));}
 render();return {load,dispose(){clearTimeout(timer);unsub?.();root.replaceChildren();}};
}

// A mobile drawer can unmount the composer. The chat route and host state remain authoritative.
function storyChatId(value){
 const candidate=typeof value==='string'?value:value?.id??value?.chatId??value?.chat_id??value?.activeChatId??value?.chat?.id;
 return typeof candidate==='string'&&/^[A-Za-z0-9_-]{1,160}$/.test(candidate)&&!['demo','new','temporary','null','undefined'].includes(candidate)?candidate:null;
}
function storyChatScope(ctx,route=globalThis.location){
 // Lumiverse's /chat/:chatId route is independent of whether the input composer is mounted.
 for(const path of [route?.pathname,route?.hash]){
  if(typeof path!=='string')continue;
  const match=path.match(/(?:^|\/)chat\/([A-Za-z0-9_-]{1,160})(?=\/|\?|#|$)/);
  if(match){const id=storyChatId(match[1]);if(id)return id;}
 }
 try{const id=storyChatId(ctx.state?.get?.('chat.active'));if(id)return id;}catch{}
 try{const id=storyChatId(ctx.composer?.getState?.()?.chatId);if(id)return id;}catch{}
 return 'demo';
}
export function setup(ctx){
 const removeStyle=ctx.dom.addStyle(SS_STYLE);
 const tab=ctx.ui.registerDrawerTab({id:'story_studio',title:'Story Studio RPG',shortName:'Studio',headerTitle:'Story Studio',description:'Configurable RPG trackers, gates and optional Sidecar analysis',keywords:['rpg','tracker','story','gates','memory']});
 let lastScope=null,disposed=false,view;
 const refresh=(force=false)=>{if(disposed)return;const next=storyChatScope(ctx);if(force||next!==lastScope){lastScope=next;view.load(next);}};
 view=mountStudio(tab.root,{send:m=>ctx.sendToBackend(m),subscribe:h=>ctx.onBackendMessage(h)},{resolveScope:()=>storyChatScope(ctx)});
 const stopComposer=ctx.composer?.onChange?.(()=>refresh());
 const stopTab=tab.onActivate(()=>refresh(true));
 const action=ctx.ui.registerInputBarAction?.({id:'open_story_studio',label:'Open Story Studio'});
 const stopAction=action?.onClick(()=>{tab.activate();refresh(true);});
 // SPA navigation may not emit a composer event when the mobile drawer hides the input.
 // This reads local host state only; it sends a backend request solely on a chat change.
 const watch=setInterval(()=>refresh(),750);
 queueMicrotask(()=>refresh(true));
 return ()=>{disposed=true;clearInterval(watch);stopComposer?.();stopTab?.();stopAction?.();action?.destroy();view.dispose();tab.destroy();removeStyle();};
}

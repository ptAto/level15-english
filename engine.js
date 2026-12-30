// All learning records stay in the current browser unless the learner exports them.
const tracks = [
  ['單字聽讀','head','blue','單字','比較看字和聽音的理解速度，練習快速認出熟悉的字。'],
  ['綜合測驗與文意選填','file','violet','綜合與選填','從上下文判斷詞性、搭配詞和語意。'],
  ['篇章結構','puzzle','teal','篇章結構','找出轉折、指涉與銜接的線索，讓段落連貫。'],
  ['閱讀測驗與簡答','book','amber','閱讀與簡答','練習學測與指考原題，從題幹回到文章定位證據。'],
  ['中譯英','lang','pink','中譯英','先完成翻譯，再核對語意、時態和搭配詞。'],
  ['英文作文','pen','indigo','英文作文','從兩段式寫作著手，完成初稿、評分與改寫。'],
  ['全真模擬考','paper','blue','模擬考','用大考中心試卷限時演練，再輸入各題型得分。']
];
const mockDays=[7,14,21,25,28,30], examMax=[10,20,8,34,8,20], levels=['','基礎','進階','挑戰'];
const STORE='level15-v1', sum=a=>a.reduce((a,b)=>a+b,0), rnd=a=>a[Math.floor(Math.random()*a.length)], clamp=(n,l,h)=>Math.min(h,Math.max(l,n));
const shuffle=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const zero=()=>Array(7).fill(0);
function wordPace(){
 const total=WORDS.length,done=pool[0].reduce((n,p)=>n+Number(!!S.items[p.id]?.n),0);
 const today=Number(current().wordFirst)||0;
 return {total,done,today,goal:Math.ceil((total-done+today)/(31-S.d))};
}
function newSkill(){return {theta:2,hu:0,n:0,v:0,history:[],audit:[],by:{},sequence:[],strata:[],probes:0}}
function blank(){return {version:1,d:1,days:{},skills:Array.from({length:6},newSkill),items:{},pin:[],audio:true,rate:1,voice:'',recent:[],drafts:{},clock:{},logs:[],sessions:{},complete:false,changes:[],papers:{}}}
function readData(){try{let s=JSON.parse(localStorage.getItem(STORE));if(s?.version===1)return s}catch{}return blank()}
let S=readData(),storageError=false;
let differentTab=false;
function save(){if(differentTab)return;try{localStorage.setItem(STORE,JSON.stringify(S));storageError=false}catch{storageError=true;if(typeof notify==='function')notify('本機儲存空間不足，請先匯出備份。')}}
function day(d=S.d){
  return S.days[d]??={time:zero(),count:zero(),sum:zero(),goal:null,date:'',done:false,accuracy:zero(),base:zero(),baseSum:zero()};
}
const current=()=>day(S.d);
function mastery(skill){
  // A prior reduces the impact of short runs. Low, middle and high probe levels count equally.
  let strata=[1,2,3].map(l=>skill.audit.filter(x=>x[0]===l).slice(-10)).map(a=>(sum(a.map(x=>x[1]))+1.4)/(2+a.length));
  let weighted=skill.history.slice(-24).map(x=>clamp(x[1]+(x[0]-2)*.09,0,1));
  return .6*sum(strata)/3+.4*(sum(weighted)+2.8)/(weighted.length+4)
}
function allocate(d){
 const mock=mockDays.includes(d),rec=S.days[d],cap=(mock?260:360)/5;
 const base=d<=9?[75,60,40,75,45,65]:d<=20?[55,60,45,85,45,70]:[45,50,40,95,55,75];
 const old=rec?.goal,mins=mock?[4,4,3,6,3,5]:[6,6,4,8,5,7];
 const floor=mins.map((x,i)=>Math.max(x,Math.ceil((rec?.time[i]||0)/300)));
 const fixed=floor.map((_,i)=>!!(old&&rec.time[i]>=old[i]*60));
 const weights=base.map((n,i)=>(n/5-mins[i])*Math.exp((.7-mastery(S.skills[i]))*3.5));
 // Solve a constrained allocation in five-minute units. Never take back time already studied.
 const goal=floor.slice();
 for(let left=cap-sum(goal);left>0;left--){
  let pick=-1,v=-1;
  for(let i=0;i<6;i++){
   let value=weights[i]/(goal[i]-mins[i]+.5);
   if(!fixed[i]&&value>v){pick=i;v=value}
  }
  if(pick<0)break;
  goal[pick]++;
 }
 return [...goal.map(x=>5*x),mock?100:0];
}
function targets(d=S.d){return S.days[d]?.goal||allocate(d)}
function updatePlan(i){
 let c=current(),old=c.goal||allocate(S.d);if(c.done)return;
 c.goal=allocate(S.d);
 let changes=c.goal.map((x,j)=>x-old[j]);
 if(changes.some(Boolean)){
 S.changes.unshift({d:S.d,i,changes,n:sum(c.count)});S.changes.length=Math.min(S.changes.length,30)}
}
function initPlan(){let c=current();if(!c.goal)c.goal=allocate(S.d);if(!c.date)c.date=new Date().toLocaleDateString('zh-TW');}
initPlan();
function order(d=S.d){return mockDays.includes(d)?[6,0,1,2,3,4,5]:[0,1,2,3,4,5]}
function lowTime(i){return current().time[i]<targets()[i]*60}
function nextTrack(){
 if(S.complete)return 0;
 if(mockDays.includes(S.d)&&lowTime(6)&&!S.papers[S.d])return 6;
 let candidates=order().filter(i=>i!==6&&lowTime(i));
 if(candidates.includes(S.lastTrack)&&S.sessions[S.lastTrack]?.card&&!S.sessions[S.lastTrack].card.done)return S.lastTrack;
 // Rotate through different skills early, then prioritize under-practiced weak skills.
 let priority=i=>current().time[i]/(60*targets()[i])+.16*(current().count[i]>0)+.17*(mastery(S.skills[i])-.7);
 return candidates.sort((a,b)=>priority(a)-priority(b))[0]??order().find(lowTime)??0;
}
function newDay(){
 current().done=true;S.sessions={};S.drafts={};
 if(S.d===30)S.complete=true;else S.d++;
 initPlan();save()
}
const pool=[[],[],[],[],[],[]],byId={};
function add(t,p){
 p.t=t;
 // Old single-gap, reading and mixed cards stay available for past logs only.
 if((t!==2&&t!==3)||p.original||p.official!=null||p.short)pool[t].push(p);
 byId[p.id]=p
}
WORDS.forEach(([word,zh,level,topic,pos,band],i)=>add(0,{id:'w'+i,word,zh,level,topic,pos,band,type:'word'}));
function addTexts(t,bank,prefix,type){
 bank.forEach((g,i)=>g.qs.forEach((q,j)=>add(t,{...q,group:prefix+i,id:prefix+i+'-'+j,title:g.title,text:g.text,topic:g.topic,level:g.level,type:g.bank?'bank':type,j})));
}
addTexts(1,CLOZE,'c','cloze');addTexts(2,STRUCT,'s','structure');addTexts(3,READ,'r','read');addTexts(3,MIX,'m','mixed');
TRANSLATE.forEach((q,i)=>add(4,{...q,id:'t'+i,type:'translate'}));
ESSAY.forEach((q,i)=>add(5,{...q,id:'e'+i,type:'essay'}));
// Derive additional productive cloze exercises and sentence-placement exercises from the original readings.
const vocabByWord=new Map(pool[0].map(w=>[w.word,w]));
READ.forEach((g,i)=>{
 const words=[...g.text.matchAll(/\b[a-z]{5,}\b/g)].filter(m=>vocabByWord.has(m[0])&&g.text.indexOf(m[0])===g.text.lastIndexOf(m[0]));
 words.slice(0,6).forEach((m,j)=>{
 let v=vocabByWord.get(m[0]);
 add(1,{id:'v'+i+'-'+j,group:'r'+i,word:v.word,vId:v.id,type:'context',title:g.title,topic:g.topic,level:Math.round((g.level+v.level)/2),
 text:g.text.slice(0,m.index)+'[1]'+g.text.slice(m.index+m[0].length),j:0,why:'還原原文為 '+v.word+'（'+v.zh+'）。請核對空格前後的搭配與段落主旨。'});
 });
 const sentences=g.text.match(/[^.!?]+[.!?]+[”"]?/g)?.map(x=>x.trim())||[];
 if(sentences.join(' ')===g.text.replace(/\s+/g,' ')&&!/[“”"]|\b(Mr|Dr|Ms|Mrs)\./.test(g.text)){
 let spots=sentences.map((s,j)=>j).filter(j=>j>0&&j<sentences.length-1&&sentences[j].split(' ').length>=7);
 if(spots.length>=4)spots.slice(0,4).forEach(j=>{
 let opts=[sentences[j],...spots.filter(k=>k!==j).slice(0,3).map(k=>sentences[k])];
 let gap=sentences.map((s,k)=>opts.includes(s)?'['+(sentences.filter((x,h)=>h<=k&&opts.includes(x)).length)+']':s).join(' ');
 let idx=sentences.slice(0,j).filter(x=>opts.includes(x)).length;
 add(2,{id:'p'+i+'-'+j,group:'r'+i,type:'rebuild',title:g.title,text:gap,topic:g.topic,level:g.level,j:idx,a:opts,why:'原文銜接為「'+sentences[j-1]+' '+sentences[j]+' '+sentences[j+1]+'」'});
 });
 }
});
// Keep legacy cards addressable by ID in imported backups and historical logs.

exams.forEach(g=>{
 const group='exam'+g.year+'-'+g.start;
 g.qs.forEach((q,j)=>add(3,{id:group+'-'+j,group,type:'read',level:g.level,topic:g.topic,
   title:g.year+' 學測英文 · 閱讀原題 '+(g.start+j),text:g.text,q:q.q,a:q.a,official:q.k,why:q.why}));
});
adaptations.forEach(({i,keys,extra,why})=>{
 const g=exams[i],group='adapt'+g.year+'-'+g.start;
 const text=keys.reduce((s,x,j)=>s.replace(x,'['+(j+1)+']'),g.text);
 keys.forEach((key,j)=>add(2,{id:group+'-'+j,group,type:'structure',level:g.level,topic:g.topic,j,
   title:g.year+' 學測英文 · 第 '+g.start+'–'+(g.start+3)+' 題文章改編',text,
   a:[key,...keys.filter(x=>x!==key),extra],why:why[j],original:g.text,keys,extra,unused:why[4]}));
});
// Exam, year, make-up session and section are part of each stable ID.
archive.forEach(g=>{
 const group='paper-'+g.y+'-'+g.a;
 const common={group,level:g.level,topic:g.topic,text:g.text};
 if(g.opts){
   const order=[...g.key].map(c=>'ABCDEF'.indexOf(c));
   const keys=order.map(k=>g.opts[k]);
   const extra=g.opts.find((_,i)=>!order.includes(i));
   const original=g.text.replace(/\[(\d)\]/g,(_,n)=>keys[n-1]);
   order.forEach((official,j)=>add(2,{...common,id:group+'-'+j,type:'structure',j,
     title:g.source+' · 篇章結構原題 '+(g.a+j),a:g.opts,official,keys,extra,original,why:g.why[j],unused:g.why[5]}));
 }else{
   g.qs.forEach((q,j)=>add(3,{...common,id:group+'-'+j,type:g.short?'mixed':'read',
     title:g.source+(g.short?' · 閱讀簡答原題 ':' · 閱讀原題 ')+(g.a+j),
     a:q.a,official:q.k,also:q.also,short:g.short,q:q.q,why:q.why,
     pictures:g.y==='d108'&&g.a+j===48,illustration:g.y==='d107'&&g.a===36}));
 }
});
const labelType={word:'看字辨義',audio:'聽音辨義',cloze:'綜合測驗',bank:'文意選填',structure:'篇章結構',rebuild:'原文重組',context:'原文選字',mixed:'閱讀簡答',read:'閱讀測驗',translate:'中譯英',essay:'英文作文'};
const itemState=id=>S.items[id]||{n:0,score:0,streak:0};
function choicesForWord(v,inEnglish=false){
 let prop=inEnglish?'word':'zh';
 const valid=w=>w.id!==v.id&&w.zh!==v.zh&&!w.zh.includes(v.zh)&&!v.zh.includes(w.zh)&&w.word.toLowerCase()!==v.word.toLowerCase();
 let options=[v[prop]];
 const items=pool[0].filter(w=>valid(w)&&w.pos===v.pos);
 for(const set of [items.filter(w=>w.level===v.level&&w.topic!==v.topic),items,items.length<20?pool[0].filter(valid):[]]){
   for(let w of shuffle(set)){
    if(options.length>=4)break;
    if(!options.includes(w[prop])&&!options.some(o=>!inEnglish&&o.split('、').some(z=>w.zh.split('、').includes(z))))options.push(w[prop])
   }
   if(options.length>=4) break;
 }
 return options;
}
function makeCard(p,probe=false,audio=false,mode=''){
 let opts=p.type==='word'?choicesForWord(p):p.type==='context'?choicesForWord(byId[p.vId],true):p.a||[];
 return {id:p.id,probe,audio,mode,opts:p.official==null?shuffle(opts):opts.slice(),key:opts[p.official??0]||'',repeat:!!S.items[p.id],seconds:0,typed:'',read:false,started:false};
}
function dataPush(o,k,v){let r=o[k]??={n:0,v:0};r.n++;r.v+=v}
function due(s){return s.n&&((s.due||Infinity)<=S.d||s.last===S.d&&s.again!=null&&S.skills[0].n>=s.again)}
function probecall(s){
 if(!s.sequence.length)s.sequence=shuffle([true,false,false,false]);
 return s.sequence[0]
}
function searchCard(t,skipAudio=false){
 let skill=S.skills[t],probe=probecall(skill);
 if(!skill.strata.length)skill.strata=shuffle([1,2,3]);
 let level=probe?skill.strata[0]:clamp(Math.round(skill.theta+(Math.random()-.5)*.45),1,3);
 let candidates=pool[t];
 if(t===0&&!skill.subBands?.length)skill.subBands=shuffle([1,2,3,4,5,6]);
 if(t===0&&probe)level=Math.ceil(skill.subBands[0]/2);
 let mode='',audio=false;
 if(t===0&&!probe){
   const dueSet=candidates.filter(p=>due(itemState(p.id))&&!S.recent.slice(-4).includes(p.id));
   const fresh=candidates.filter(p=>!S.items[p.id]),pace=wordPace();
   if(dueSet.length&&Math.random()<(pace.today<pace.goal ? .27 : .57)){candidates=dueSet;mode='due'}
   else if(fresh.length){
     const core=fresh.filter(p=>p.band>0),extra=fresh.filter(p=>!p.band);
     const coreChance=clamp((core.length/fresh.length)+.02,.25,.95);
     candidates=(core.length&&(!extra.length||Math.random()<coreChance))?core:extra;
   }
 }
 // Draw a random member of the least represented topics for probes. No mastery-based filtering.
 if(probe){
   candidates=candidates.filter(p=>p.level===level&&p.type!=='context'&&p.type!=='rebuild');
   if(t===0)candidates=candidates.filter(p=>p.band===skill.subBands[0]);
   let fresh=candidates.filter(p=>!S.items[p.id]);if(fresh.length)candidates=fresh;
   const probes=skill.by,counts=candidates.map(p=>probes['@'+p.topic]?.n||0),min=Math.min(...counts);
   candidates=candidates.filter((p,j)=>counts[j]===min);
 }
 let best=null,score=-Infinity;
 for(let p of candidates){
   let s=itemState(p.id),topic=skill.by[p.topic]||{n:0,v:0},kind=skill.by['#'+p.type]||{n:0,v:0};
   let focus=1-(topic.v+1)/(topic.n+2),weak=1-(kind.v+1)/(kind.n+2);
   let rank=Math.random()*1.5-((S.recent.includes(p.id))?12:0)-(p.group&&S.recent.slice(-5).some(id=>byId[id]?.group===p.group)?3:0);
   if(probe)rank-=s.n*2;
   else {
    rank+=focus*1.8+weak*1.4-Math.abs(p.level-level)*1.55+1.4/(1+topic.n)+2.3/(1+kind.n);
    if(t===1&&p.type==='context')rank-=.65;
    if(s.n)rank-=mode==='due'?s.streak*.65:((s.last===S.d?6:2.4)+s.n*.7+s.score/s.n*1.1);
    if(t===0&&S.pin.includes(p.id))rank+=.28;
   }
   if(rank>score){best=p;score=rank}
 }
 if(t===0&&S.audio&&!skipAudio){
   let a=skill.by['#audio']?.n||0,b=skill.by['#word']?.n||0;
   audio=probe?((skill.by['#probeaudio']?.n||0)<(skill.by['#probeword']?.n||0)):
      Math.random()<clamp(.3+(b*.4-a)/12,.13,.58);
   if(mode==='due'&&itemState(best.id).missText)audio=false;
 }
 return makeCard(best,probe,audio,mode)
}
function learn(t,v,level,isProbe,topic,kind){
 let skill=S.skills[t];skill.n++;skill.v+=v;
 skill.theta=clamp(skill.theta+.88*(v-1/(1+Math.exp((level-skill.theta)*1.1-.65))),1,3);
 skill.history.push([level,v]);if(skill.history.length>60)skill.history.shift();
 if(isProbe){skill.probes++;skill.audit.push([level,v]);if(skill.audit.length>90)skill.audit.shift();dataPush(skill.by,'@'+topic,v);dataPush(skill.by,'#probe'+kind,v)}
 dataPush(skill.by,topic,v);dataPush(skill.by,'#'+kind,v);
}
function record(card,v,answer,extra={}){
 if(card.done)return;
 const p=byId[card.id],t=p.t,c=current(),skill=S.skills[t],k=card.audio?'audio':p.type;
 const s=S.items[p.id]??={n:0,score:0,streak:0};
 let prior=targets().slice();
 if(card.mode!=='review'){
   skill.sequence.shift();if(card.probe){skill.strata.shift();if(t===0)skill.subBands?.shift()}
   learn(t,v,p.level,card.probe,p.topic,k);
   if(card.probe){c.base[t]++;c.baseSum[t]+=v; if(!card.repeat&&t<4){c.first??=[0,0];c.first[0]+=v;c.first[1]++; dataPush(skill.by,'!'+p.level,v);dataPush(skill.by,'^'+p.topic,v)}}
 }
 c.count[t]++;c.sum[t]+=v;
 if(p.t===0){
  if(!s.n){s.firstDay=S.d;c.wordFirst=(c.wordFirst||0)+1}
  s[card.audio?'audio':'text']=v;
  if(!card.audio&&!card.rescue){s.textTime=card.seconds;if(v&&card.seconds>=8)s.streak=0;}
  if(!card.audio)s.missText=!v;
  s.streak=v>=.8?s.streak+1:0;
  s.due=S.d+[1,1,3,7,14,28][Math.min(5,s.streak)];
  s.again=v>=.8?(!card.audio&&card.seconds>=8?skill.n+14:null):skill.n+6;
 }
 s.n++;s.score+=v;s.last=S.d;s.v=v;s.answer=answer;
 card.done=true;card.v=v;card.answer=answer;
 Object.assign(card,extra);
 S.recent.push(p.id);if(S.recent.length>16)S.recent.shift();
 if(card.mode!=='review')updatePlan(t);
 card.delta=targets()[t]-prior[t];
 S.logs.unshift({id:p.id,d:S.d,v,answer,sec:card.seconds,probe:card.probe,k,repeat:card.repeat,review:card.mode==='review',...extra});
 if(S.logs.length>2800)S.logs.length=2800;
 save();
}
function gradePaper(scores){
 let c=current(),d=S.d;
 if(S.papers[d])return;
 S.papers[d]=scores;
 scores.forEach((n,i)=>{for(let j=0;j<4;j++)learn(i,n/examMax[i],2,false,'模考','exam')});
 c.time[6]=6000;c.count[6]=1;c.sum[6]=sum(scores)/100;
 updatePlan(6);save()
}

// Preserve spacing and avoid stopping inside titles, initials, dates and decimals.
function sentencesOf(text){
 const out=[];
 let start=0;
 for(const m of text.matchAll(/[.!?]+[”"’]?\s+|\n\n+/gu)){
   const end=m.index+m[0].trimEnd().length;
   const line=text.slice(start,end);
   if(!line.trim())continue;
   if(!m[0].includes('\n')&&(/\b(?:Mr|Mrs|Ms|Dr|Prof|St|Jr|Sr|U\.S|U\.K|U\.S\.A|D\.C|a\.m|p\.m|A\.D|e\.g|i\.e)\.$/i.test(line)||/\b[A-Z]\.$/.test(line)||/\bB\.C\.$/.test(line)&&/^\s+[a-z]/.test(text.slice(end))||/[!?][”"]$/.test(line)&&/^\s+[a-z]/.test(text.slice(end))))continue;
   out.push(line);start=end;
 }
 if(start<text.length)out.push(text.slice(start));
 return out;
}
function answerLabel(p){
 return p.also==null?p.a?.[p.official??0]:[p.a[p.official],p.a[p.also]].join(' ／ ');
}
function isAccepted(q,p,x){
 return x===q.key||(p.also!=null&&x===p.a[p.also]);
}
function shortMatch(p,value){
 const norm=x=>x.toLowerCase().replace(/[’'“”".,!?;:()]/g,'').replace(/&/g,' and ').replace(/\s+/g,' ').trim();
 const v=norm(value);
 if(p.a.some(x=>norm(x)===v))return true;
 if(p.id==='paper-90-1-0'){
   const terms=v.split(/\s+/).filter(x=>!['the','and'].includes(x));
   const types=terms.map(x=>['organs','skeleton','bones','teeth','brain'].indexOf(({organ:'organs',bone:'bones',tooth:'teeth',brains:'brain',skeletons:'skeleton'})[x]||x));
   return types.length===2&&!types.includes(-1)&&types[0]!==types[1];
 }
 if(p.id==='paper-91-1-1')return v.split(/\s+/).filter(x=>x!=='and').sort().join(' ')==='scientists students teachers';
 return false;
}
// The cloze passages and a few early papers have no paragraph breaks.
// Keep the original wording and spacing, adding listening boundaries only.
const listeningStarts={
 c0:['By the time the last','The next morning, she'],
 c1:['[2] adding more'],
 c2:['They began asking','After a month, the'],
 c3:['They asked the audience'],
 c4:['Ben called his uncle'],
 c5:['As noon approached','The next morning, thick'],
 c6:['The company had'],
 c7:['Nina put down'],
 c8:['Over the next few'],
 c9:['With their permission'],
 c10:['The students realized'],
 c11:['The designers responded'],
 c12:['Interviews later'],
 c13:['During that time','Not every name'],
 c14:['The students were'],
 c15:['At first, a few'],
 c16:['Before the class','The class designed'],
 c17:['In the new version','During a field test'],
 c18:['The map soon'],
 c19:['Under the bright'],
 c20:['In a small number'],
 c21:['Charging a deposit'],
 c22:['They eventually'],
 c23:['Their solution'],
 c24:['The council agreed'],
 c25:['Fortunately, the'],
 c26:['A series of small','The experience'],
 c27:['The distinction'],
 c28:["A tenants' group"],
 c29:['Instead, she used'],
 'paper-84-44':['A lighter and smaller'],
 'paper-87-44':['His summer course','I remember that on'],
 'paper-88-49':['The dead material','Without the carbon'],
 'paper-89-48':['Continuous as the stars'],
 'paper-90-41':['Picture an elegant','One evening a guest','When the paper-thin','A few years later'],
 'paper-91-41':['They set out from','In a radio interview','Finally some people'],
 'paper-93-45':['The ancient civilizations','The British Museum'],
 'paper-91b-41':['Many folk tales originally','Many folk tales are','A culture’s folk'],
 'paper-91b-47':['A new study by the','Colds are caused','But the outlook for'],
 'paper-d110-31':['Her famous “Nana”','Saint Phalle’s sculptural','Saint Phalle passed away'],
 'paper-86-1':['I like the anonymous'],
 'paper-88-1':['B\nAn international','C\nWanted:','D\nSoutheastern'],
 'paper-89-1':['“My weight dropped','When asked what he'],
 'paper-90-1':['These include not','These and thousands'],
 'paper-91-1':['A team of scientists','This morning, two','The men took out','Brazil’s Environmental'],
 'paper-91b-1':['One research report'],
 'paper-92-1':['By 1500 the guitar','Haydn, Schubert','Indeed the guitar'],
 'paper-92b-1':['Smiling is of great','Unfortunately, sometimes','But there is some good']
};
function listeningParts(p){
 const text=p.text,starts=listeningStarts[p.group];
 const cuts=starts?starts.map(s=>text.indexOf(s)).filter(i=>i>0):Array.from(text.matchAll(/\n\s*\n/g),m=>m.index+m[0].length);
 const lines=[],parts=[];
 let from=0;
 for(const to of [...cuts,text.length]){
   const para=text.slice(from,to);
   from=to;
   const start=lines.length;
   // Treat a sentence placement slot as its own unit even next to an abbreviation.
   const spans=p.t===2?para.split(/(\[\d+\])/):[para];
   let spaces='';
   for(const span of spans){
     for(const s of sentencesOf(span)){
       if(!s.trim()){spaces+=s;continue}
       const gap=Number(s.trim().match(/^\[(\d+)\]$/)?.[1]||0);
       lines.push({text:spaces+s,gap,part:parts.length});
       spaces='';
     }
   }
   if(lines.length>start){
     lines.at(-1).text+=spaces;
     parts.push({start,end:lines.length});
   }
 }
 return {lines,parts};
}
function listening(q,p){
 const {lines,parts}=listeningParts(p);
 const hasGaps=p.t===1||p.t===2,restored=hasGaps&&q.done;
 const hint=hasGaps?(restored?'空格會讀出原文。':'空格只讀編號。'):'';
 const tool=btn(restored?'readText':'series',restored?'聽原文':'逐句連播','tint small','volume');
 const text=parts.map(({start,end},part)=>{
   const label='播放第 '+(part+1)+' 段';
   const icon=`<button class="partPlay" lang="zh-Hant" aria-label="${label}" title="${label}" data-do="part:${part}">${I('volume')}</button>`;
   const body=lines.slice(start,end).map(({text},n)=>{
     const value=hasGaps?sourceText(p,text.trim()):esc(text.trim());
     return text.match(/^\s*/)[0]+`<span class="utterance" role="button" tabindex="0" data-do="line:${start+n}">${value}</span>`+text.match(/\s*$/)[0];
   }).join('');
   return `<span class="speechPart">${icon}${body.replace(/\n\n+$/,s=>'<span hidden>'+s+'</span>')}</span>`;
 }).join('');
 return `<div class="speechBar">
   <div class="voiceControls">${tool}${btn('backLine','上一句','ghost small')}${btn('nextLine','下一句','ghost small')}${btn('silence','停止','ghost small')}</div>
   <div id="speechNote" class="smallText" role="status"></div>
 </div>
 <p class="smallText listenHelp">按段首喇叭聽整段，點句子可重聽。${hint}</p>
 ${p.illustration?'<img src="hobby.png" class="examBike" alt="原卷附圖，早期木製雙輪車">':''}
 <div class="passage spokenText" lang="en">${text}</div>`;
}

// Reuse a single audio context and worker. A new click invalidates queued audio.
let readerContext,readerWorker,readerSource,readerTimer,readerRequest=0;
function stopReaderVoice(){
 readerRequest++;
 clearTimeout(readerTimer);
 if(readerSource){
   readerSource.onended=null;
   readerSource.stop();
   readerSource.disconnect();
   readerSource=null;
 }
}
function localPhrase(phrase,token,done,fail){
 const id=++readerRequest;
 const valid=()=>token===voiceSeq&&id===readerRequest;
 const error=()=>{
   if(!valid())return;
   readerWorker?.terminate();readerWorker=null;
   fail();
 };
 try{
   readerContext??=new (window.AudioContext||window.webkitAudioContext)();
   const resumed=readerContext.resume();
   readerWorker??=new Worker('speech/pico/reader.js',{type:'module'});
   readerTimer=setTimeout(error,20000);
   readerWorker.onerror=error;
   readerWorker.onmessage=({data})=>{
     if(!valid()||data.id!==id)return;
     if(data.error)return error();
     resumed.then(()=>{
       if(!valid())return;
       clearTimeout(readerTimer);
       const buffer=readerContext.createBuffer(1,data.samples.length,16000);
       buffer.copyToChannel(data.samples,0);
       const source=readerSource=readerContext.createBufferSource();
       source.buffer=buffer;
       source.playbackRate.value=Number(S.rate);
       source.connect(readerContext.destination);
       source.onended=()=>{
         if(!valid())return;
         source.disconnect();readerSource=null;
         done();
       };
       source.start();
     }).catch(error);
   };
   readerWorker.postMessage({id,phrase});
 }catch{error()}
}

// Long utterances can hang on mobile engines. Keep one highlight while reading
// several shorter phrases, and invalidate every pending callback on stop.
function speakEnglish(text,token,done,fail){
 const chunks=[];
 let rest=text.replace(/_{2,}/g,' blank ').replace(/\*{3,}/g,' ').replace(/\s+/g,' ').trim();
 while(rest.length>160){
   const head=rest.slice(0,160);
   const cut=Math.max(head.lastIndexOf(', '),head.lastIndexOf('; '),head.lastIndexOf(': '));
   const end=cut>70?cut+1:head.lastIndexOf(' ');
   if(end<1)break;
   chunks.push(rest.slice(0,end));rest=rest.slice(end).trimStart();
 }
 if(rest)chunks.push(rest);
 let pos=0;
 let local=S.voice==='local'||!window.speechSynthesis||!window.SpeechSynthesisUtterance;
 function next(){
   if(token!==voiceSeq)return;
   if(pos===chunks.length){done();return}
   const phrase=chunks[pos++];
   let finished=false,timer;
   function settle(ok){
     if(finished||token!==voiceSeq)return;
     finished=true;clearTimeout(timer);
     if(ok){next();return}
     local=true;
     try{window.speechSynthesis?.cancel()}catch{}
     localPhrase(phrase,token,next,fail);
   }
   if(local)return localPhrase(phrase,token,next,fail);
   try{
     const voices=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
     if(!voices.length)return settle(false);
     const u=new SpeechSynthesisUtterance(phrase);
     const voice=voices.find(v=>v.name===S.voice)||voices.find(v=>v.lang==='en-US')||voices[0];
     u.lang=voice.lang;u.voice=voice;u.rate=Number(S.rate);
     timer=setTimeout(()=>settle(false),6000);
     u.onstart=()=>{if(!finished&&token===voiceSeq){clearTimeout(timer);timer=setTimeout(()=>settle(false),45000)}};
     u.onend=()=>settle(true);
     u.onerror=()=>settle(false);
     speechSynthesis.speak(u);
   }catch{settle(false)}
 }
 next();
}
function inlineSpeech(q,p,text){
 return text.replace(/\[(\d+)\]/g,(_,n)=>{
   if(!q.done)return 'blank number '+n;
   if(p.type==='context')return p.word;
   return byId[p.group+'-'+(Number(n)-1)]?.a?.[0]||'blank number '+n;
 });
}
function playLine(q,p,index,scope='line'){
 if(paused||!q||!p)return;
 const {lines,parts}=listeningParts(p);
 const start=scope==='part'?parts[index]?.start:Math.min(index,lines.length-1);
 if(!lines[start])return;
 const end=scope==='part'?parts[index].end:scope==='all'?lines.length:start+1;
 stopSound();
 const token=voiceSeq,note=$('speechNote');
 function play(i){
   if(token!==voiceSeq||paused||question()!==q)return;
   const {part,text,gap}=lines[i],range=parts[part];
   const unit=document.querySelector('[data-do="line:'+i+'"]');
   if(!unit)return;
   q.line=i;
   const icon=document.querySelector('[data-do="part:'+part+'"]');
   unit.classList.add('speaking');
   icon.classList.add('playingPart');
   note.textContent='第 '+(part+1)+' / '+parts.length+' 段　'+(gap?'第 '+gap+' 格':'第 '+(i-range.start+1)+' / '+(range.end-range.start)+' 句');
   const r=unit.getBoundingClientRect(),panel=unit.closest('article').getBoundingClientRect();
   const bar=document.querySelector('.speechBar').getBoundingClientRect();
   const menu=header.querySelector('nav');
   const bottom=menu&&getComputedStyle(menu).position==='fixed'?menu.getBoundingClientRect().top:innerHeight;
   if(r.bottom>Math.min(bottom,panel.bottom)||r.top<Math.max(0,panel.top,bar.bottom))unit.scrollIntoView({block:'center'});
   const phrase=p.t===1?inlineSpeech(q,p,text):gap?(q.done&&p.keys?.[gap-1]||'Blank number '+gap+'.'):text;
   speakEnglish(phrase,token,()=>{
     unit.classList.remove('speaking');icon.classList.remove('playingPart');
     if(i+1<end)play(i+1);
     else note.textContent+=' · 已播放';
   },()=>{
     stopSound();note.textContent='無法朗讀，請確認網路連線和裝置音訊後重試。';
   });
 }
 play(start);
}

function questionAudio(p){
 const prompt=p.q?btn('promptAudio','聽題目','ghost small','volume'):'';
 const options=!p.short&&!p.pictures?btn('optionsAudio','聽選項','ghost small','volume'):'';
 return `<div class="wrap questionAudio mb16">${prompt}${options}<span class="smallText" role="status" id="questionNote"></span></div>`;
}
function playQuestion(q,p,options){
 const control=document.querySelector(options?'[data-do="optionsAudio"]':'[data-do="promptAudio"]');
 if(!control||paused)return;
 const toggle=control.classList.contains('playingQuestion');
 stopSound();
 if(toggle)return;
 const token=voiceSeq,note=$('questionNote');
 const rows=options?[...document.querySelectorAll('.answers .option')]:[document.querySelector('.reader h3')];
 const texts=options?q.opts.map((s,i)=>'Option '+'ABCDEF'[i]+'. '+s):[p.q];
 control.classList.add('playingQuestion');
 control.innerHTML='停止';
 function play(i){
   if(token!==voiceSeq||paused||question()!==q)return;
   const row=rows[i];
   row.classList.add('speaking');
   note.textContent=options?'選項 '+'ABCDEF'[i]:'播放中…';
   speakEnglish(texts[i],token,()=>{
     row.classList.remove('speaking');
     if(i+1<texts.length)play(i+1);
     else resetQuestionAudio();
   },()=>{
     stopSound();note.textContent='請確認網路和音訊後重試。';
   });
 }
 play(0);
}
function resetQuestionAudio(){
 const control=document.querySelector('.playingQuestion');
 if(control){
   control.classList.remove('playingQuestion');
   control.innerHTML=I('volume')+(control.dataset.do==='optionsAudio'?'聽選項':'聽題目');
 }
 if($('questionNote'))$('questionNote').textContent='';
}

function explainChoice(q,p){
 if(p.short)return esc(p.why)+'<br>本站以參考寫法比對，意思相同的其他表達也可能成立。';
 if(!p.keys)return esc(p.why);
 const j=p.keys.indexOf(q.answer);
 const other=j>=0&&j!==p.j?'你選的句子適合第 '+(j+1)+' 格。'+byId[p.group+'-'+j].why:'';
 return esc(p.why)+(other?'<br>'+esc(other):'')+'<br><b>多餘選項</b>　'+esc(p.extra)+'<br>'+esc(p.unused);
}
function notice(){
 return `<details class="smallText mt16"><summary>試題來源與著作權說明</summary>
 <p class="mt8">學測與指考原題取自財團法人大學入學考試中心基金會公開的歷屆試題。原題標示年度、考試別和題號。標示「文章改編」的篇章結構是本站依學測文章設計的練習。閱讀簡答為本站擬答，選擇題依大考中心答案判分。</p>
 <p class="mt8">依臺灣《著作權法》第 9 條第 1 項第 5 款，依法令舉行的各類考試試題及其備用試題不得為著作權之標的。試題引用的第三方文章、圖片或其他素材，相關權利仍歸原權利人所有。</p>
 <p class="mt8">本站自編解析、重點整理、版面編排及衍生內容中具原創性的部分，依法受著作權保護。本站解析並非大考中心官方解析。</p></details>`
}

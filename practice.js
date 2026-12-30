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
function listening(p){
 return `<div class="wrap mt12">${btn('series','逐句連播','tint small','volume')}${btn('backLine','上一句','ghost small')}${btn('nextLine','下一句','ghost small')}${btn('silence','停止','ghost small')}</div>
 <p class="smallText mt8">點文章任一句即可單句重聽。</p>
 <div class="passage pre" lang="en">${sentencesOf(p.text).map((s,i)=>s.match(/^\s*/)[0]+`<button class="utterance" data-do="line:${i}">${esc(s.trim())}</button>`).join('')}</div>`
}
function playLine(q,p,i,series=false){
 const lines=sentencesOf(p.original||p.text);
 if(paused||i<0||i>=lines.length)return;
 stopSound();
 const token=voiceSeq, note=$('speechNote');
 q.line=i;
 const currentLine=document.querySelector('[data-do="line:'+i+'"]');
 currentLine?.classList.add('speaking');
 if(currentLine){
 const bounds=currentLine.getBoundingClientRect(), panel=currentLine.closest('article').getBoundingClientRect();
 if(series&&(bounds.bottom>Math.min(innerHeight,panel.bottom)||bounds.top<Math.max(0,panel.top)))currentLine.scrollIntoView({block:'center'});
 }
 note.textContent='第 '+(i+1)+' / '+lines.length+' 句';
 const valid=()=>token===voiceSeq&&!paused&&question()===q;
 function finish(){
   if(!valid())return;
   currentLine?.classList.remove('speaking');
   if(series&&i+1<lines.length)playLine(q,p,i+1,true);
   else note.textContent+=' · 已播放';
 }
 function fail(){
   if(!valid())return;
   stopSound();note.textContent='無法朗讀，請確認裝置已啟用英文語音。'
 }
 try{
   const u=new SpeechSynthesisUtterance(lines[i].trim());
   const voices=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));
   u.lang='en-US';u.rate=Number(S.rate);
   u.voice=voices.find(x=>x.name===S.voice)||voices.find(x=>x.lang==='en-US')||voices[0]||null;
   let started=false;
   u.onend=()=>{started=true;finish()};u.onerror=fail;
   u.onstart=()=>{started=true};
   speechSynthesis.speak(u);
   setTimeout(()=>{if(!started&&valid())fail()},4000)
 }catch{fail()}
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

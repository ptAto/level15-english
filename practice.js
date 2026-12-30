// Keep the original whitespace so that reading controls preserve paragraph breaks.
function sentencesOf(text){
 return text.split(/(?<!\bMr\.)(?<!\bMrs\.)(?<!\bMs\.)(?<!\bDr\.)(?<!\b[ap]\.m\.)(?<=[.!?])(?=\s+)|(?<=[.!?][”"])(?=\s+[A-Z“])/u)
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
 if(!p.keys)return esc(p.why);
 const j=p.keys.indexOf(q.answer);
 const other=j>=0&&j!==p.j?'你選的句子適合第 '+(j+1)+' 格。'+byId[p.group+'-'+j].why:'';
 return esc(p.why)+(other?'<br>'+esc(other):'')+'<br><b>多餘選項</b>　'+esc(p.extra)+'<br>'+esc(p.unused);
}
function notice(){
 return `<details class="smallText mt16"><summary>試題來源與著作權說明</summary>
 <p class="mt8">學測原題取自財團法人大學入學考試中心基金會公開的歷屆試題。閱讀原題保留原題幹與選項，篇章結構由本站依歷屆文章改編，並非原卷題目。</p>
 <p class="mt8">依臺灣《著作權法》第 9 條第 1 項第 5 款，依法令舉行的各類考試試題及其備用試題不得為著作權之標的。試題引用的第三方文章、圖片或其他素材，相關權利仍歸原權利人所有。</p>
 <p class="mt8">本站自編解析、重點整理、版面編排及衍生內容中具原創性的部分，依法受著作權保護。本站解析並非大考中心官方解析。</p></details>`
}

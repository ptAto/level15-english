// Only the local helper talks to Google. The browser never receives an API key.
const assessment=(()=>{
 const url='http://127.0.0.1:47615/',model='gemini-decision-2';
 const rules='https://www.ceec.edu.tw/xcepaper/cont?qunit=0Q105367598596417147&sid=0Q111569514236767793&xsmsid=0J066588036013658199';
 const types={
   ok:['達意',0],repeat:['重複錯誤，不再扣分',0],meaning:['語意偏差或部分漏譯',.5],
   usage:['用字或搭配',.5],grammar:['文法或句構',.5],spelling:['拼字或專有名詞大小寫',.5],
   missing:['整段漏譯或未傳達原意',1],multiple:['兩處以上獨立錯誤',1],
   partial:['部分得分，錯誤類型待確認',.5],lost:['未獲分，請核對譯文',1]
 };
 const errors={
   key:'請開啟電腦上的「Level 15 中譯英評分」設定或更新金鑰。',
   request:'Google 未接受請求，請檢查 API 金鑰及模型權限。',
   denied:'Google 拒絕存取，請確認金鑰與專案有 Gemini Decision 2 的使用權限。',
   model:'此專案目前無法使用 Gemini Decision 2。',quota:'Google 用量已達上限，請稍後再試。',
   busy:'本機正在評分或請求太頻繁，請稍後再試。',input:'請確認是本題英文翻譯，最多 800 字元，並使用最新版評分程式。',
   format:'評分結果不完整，未計分。請重試或改用自評。',connection:'本機無法連上 Google，請檢查網路和金鑰設定。',
   google:'Google 暫時無法評分，請稍後再試。',offline:'連不到本機評分程式。請先開啟電腦桌面上的「Level 15 中譯英評分」，並允許 Chrome 連線到這台電腦。'
 };
 const pending=new WeakMap(),failures=new WeakMap();
 function valid(a,p){
   return p?.t===4&&a?.model===model&&typeof a.capital==='boolean'&&typeof a.punct==='boolean'&&typeof a.review==='boolean'&&
    Array.isArray(a.units)&&a.units.length===4&&a.units.every(u=>Array.isArray(u)&&u.length===2&&typeof u[0]==='string'&&u[0].length&&typeof u[1]==='string'&&Object.hasOwn(types,u[1]))&&
    a.units.map(u=>u[0]).join('').replace(/[，。]/g,'')===p.q.replace(/[，。]/g,'')&&
    (a.bands===undefined||(Array.isArray(a.bands)&&a.bands.length===4&&a.bands.every(n=>[0,1,2].includes(n))))&&
    (a.reviewParts===undefined||(Array.isArray(a.reviewParts)&&a.reviewParts.every(k=>['0','1','2','3','capital','punct','scope'].includes(k))));
 }
 // Earlier saved results only have a category. New grades carry half-point bands.
 const deduction=(a,i)=>a.bands?1-a.bands[i]/2:types[a.units[i][1]][1];
 function points(a){
   const loss=a.units.reduce((n,_,i)=>n+deduction(a,i),0);
   return Math.max(0,4-loss-(a.capital ? .5 : 0)-(a.punct ? .5 : 0));
 }
 function details(a){
   const review=a.reviewParts||[];
   const rows=a.units.map(([part,code],i)=>[part,types[code][0],deduction(a,i),String(i)]);
   if(a.capital||review.includes('capital'))rows.push(['句首',a.capital?'未大寫':'大小寫',a.capital ? .5 : 0,'capital']);
   if(a.punct||review.includes('punct'))rows.push(['標點',a.punct?'缺漏或不當':'標點用法',a.punct ? .5 : 0,'punct']);
   return '<div class="details mt16"><div class="between wrap"><b>AI 估分　'+points(a)+' / 4 分</b><span class="smallText">Gemini Decision 2</span></div>'+
     rows.map(([part,label,d,k])=>'<div class="between borderTop mt8" style="padding-top:8px"><div>'+esc(part)+(review.includes(k)?' <span class="bad smallText">待複核</span>':'')+'<div class="smallText">'+esc(label)+'</div></div><b class="'+(d?'bad':'good')+'">'+(d?'−'+d:'✓')+'</b></div>').join('')+
     (review.includes('scope')?'<p class="bad mt12">請確認作答是否為本題的英文翻譯。</p>':a.review?'<p class="bad mt12">部分判斷有疑義，請對照原句再決定是否採用。</p>':'')+
     '<p class="smallText mt12">各部分獨立計分，最低 0 分。本站分段及 AI 判斷僅供練習。</p></div>';
 }
 function help(){
   return '<div class="borderTop"></div><h3>中譯英 AI 評分</h3><p class="smallText">在這台電腦開啟桌面捷徑「Level 15 中譯英評分」，輸入自己的 Gemini API 金鑰並啟用。首次使用時，Chrome 可能詢問是否允許連線到本機。金鑰由 Windows 保管，不包含在學習備份中。</p>'+
    '<div class="wrap">'+btn('aiStatus','檢查本機連線','ghost small')+'<a class="textbtn" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a></div><p id="aiStatus" class="smallText" role="status"></p>';
 }
 async function send(path,data,signal){
   let res;
   try{
     res=await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json','X-Level15':'translation'},
       body:JSON.stringify(data),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',targetAddressSpace:'loopback',signal});
   }catch{throw Error('offline')}
   const body=await res.json().catch(()=>null);
   if(!body||!res.ok||body.model!==model)throw Error(Object.hasOwn(errors,body?.error)?body.error:'format');
   return body;
 }
 async function status(){
   const field=$('aiStatus');if(!field)return;
   field.textContent='正在檢查…';
   try{
     const info=await send('status',{},AbortSignal.timeout(4500));
     field.textContent=info.configured?'本機已連線，已儲存金鑰。首次評分時會向 Google 驗證。':errors.key;
   }catch(e){field.textContent=errors[e.message]||errors.offline}
 }
 function controls(q){
   const busy=pending.has(q);
   return '<div class="wrap mt12">'+(busy?btn('aiCancel','取消評分','ghost'):btn('aiGrade','AI 評分')+btn('check','完成並自評','ghost'))+'</div>'+
     '<div role="status" id="aiMessage" class="mt8 '+(busy?'smallText':'bad')+'">'+(busy?'Gemini Decision 2 評分中…':esc(failures.get(q)))+'</div>'+
     '<p class="smallText mt8">按「AI 評分」會透過本機程式將本題、參考譯文和作答送至 Google，依專案用量可能計費。'+
     '<button class="textbtn" data-do="settings">設定與連線</button></p>'+
     '<details class="mt12 smallText"><summary>學測中譯英扣分方式</summary>每題 4 分，本站分為四部分，各 1 分。每處錯誤扣 0.5 分，各部分扣完為止。相同拼字或文法錯誤只計一次。句首未大寫、標點不當各最多扣 0.5 分。正確達意的不同譯法也可得分。AI 分別判斷各部分得分與錯誤類別。標示「待複核」的部分請自行核對。<br><a target="_blank" rel="noopener noreferrer" href="'+rules+'">大考中心 115 學年度評分原則</a></details>';
 }
 function cancel(q){
   const req=pending.get(q);
   if(req){pending.delete(q);req.abort()}
   failures.delete(q);
 }
 async function run(q,p){
   if(paused||active!==4||q.done||q.read||pending.has(q))return;
   const answer=q.typed.trim();
   if(!wordCount(answer))return notify('請先輸入英文翻譯');
   if(answer.length>800)return notify('AI 評分限單句 800 字元以內');
   const req=new AbortController(),timer=setTimeout(()=>req.abort(),33000);
   pending.set(q,req);failures.delete(q);renderLesson();
   try{
     const a=await send('grade',{id:p.id,q:p.q,answer},req.signal);
     if(!valid(a,p))throw Error('format');
     if(pending.get(q)!==req||q.done||q.read||q.typed.trim()!==answer||differentTab)return;
     q.ai=a;q.read=true;delete q.rubric;save();
   }catch(e){
     if(pending.get(q)===req)failures.set(q,req.signal.aborted?'評分逾時，請重試或改用自評。':errors[e.message]||errors.format);
   }finally{
     clearTimeout(timer);
     if(pending.get(q)===req){
       pending.delete(q);
       if(q===question()&&active===4&&!differentTab&&!paused){renderLesson();$('aiResult')?.scrollIntoView({block:'nearest'})}
     }
   }
 }
 function result(q){
   return '<div id="aiResult">'+details(q.ai)+'</div>'+(q.done?'':'<div class="between wrap mt16">'+btn('edit','返回修改','ghost')+btn('aiManual','改用自評','ghost')+btn('aiSave','採用並記錄分數')+'</div>');
 }
 return {valid,points,details,controls,help,status,cancel,run,result,busy:q=>pending.has(q)};
})();

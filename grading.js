// New grades use the local Codex ChatGPT login. Keep old records readable.
const assessment=(()=>{
 const url='http://127.0.0.1:47615/codex/';
 const modelId=x=>typeof x==='string'&&/^[a-zA-Z0-9][.a-zA-Z0-9_-]{0,95}$/.test(x);
 const rules='https://www.ceec.edu.tw/xcepaper/cont?qunit=0Q105367598596417147&sid=0Q111569514236767793&xsmsid=0J066588036013658199';
 const types={
   ok:['達意',0],repeat:['重複錯誤，不再扣分',0],meaning:['語意偏差或部分漏譯',.5],
   usage:['用字或搭配',.5],grammar:['文法或句構',.5],spelling:['拼字或專有名詞大小寫',.5],
   missing:['整段漏譯或未傳達原意',1],multiple:['兩處以上獨立錯誤',1],
   partial:['部分得分，錯誤類型待確認',.5],lost:['未獲分，請核對譯文',1]
 };
 const errors={
   install:'找不到這台電腦的 Codex。請確認已安裝並以 ChatGPT 登入。',
   login:'請在這台電腦以 ChatGPT 登入 Codex，再重新載入模型。',
   model:'所選模型目前無法使用，請到設定重新選擇。',
   quota:'Codex 可用額度不足或已達使用上限，請稍後再試或改用自評。',
   timeout:'評分逾時，作答已保留。請稍後再試或改用自評。',
   busy:'本機還在評分，請稍後再試。',input:'請確認題目和英文作答。翻譯最多 800 字元，作文最多 6000 字元。',
   format:'評分結果不完整，未計分。請重試或改用自評。',connection:'Codex 連線失敗，請確認網路或登入狀態。',
   offline:'連不到本機評分程式。請先開啟電腦桌面上的「Level 15 中譯英評分」，並允許 Chrome 連線到這台電腦。'
 };
 const pending=new WeakMap(),failures=new WeakMap();
 function valid(a,p){
   if(p?.t===5)return a?.provider==='codex'&&modelId(a.model)&&essayAssessment.valid(a);
   return a?.kind!=='essay'&&p?.t===4&&(a?.provider==='codex'?
      modelId(a.model)&&typeof a.corrected==='string'&&a.corrected.length<=1200&&Array.isArray(a.notes)&&a.notes.length===4&&a.notes.every(n=>typeof n==='string'&&n.length<=500)&&Array.isArray(a.bands)
      :a?.model==='gemini-decision-2')&&typeof a.capital==='boolean'&&typeof a.punct==='boolean'&&typeof a.review==='boolean'&&
    Array.isArray(a.units)&&a.units.length===4&&a.units.every(u=>Array.isArray(u)&&u.length===2&&typeof u[0]==='string'&&u[0].length&&typeof u[1]==='string'&&Object.hasOwn(types,u[1]))&&
    a.units.map(u=>u[0]).join('').replace(/[，。]/g,'')===p.q.replace(/[，。]/g,'')&&
    (a.bands===undefined||(Array.isArray(a.bands)&&a.bands.length===4&&a.bands.every(n=>[0,1,2].includes(n))))&&
    (a.reviewParts===undefined||(Array.isArray(a.reviewParts)&&a.reviewParts.every(k=>['0','1','2','3','capital','punct','scope'].includes(k))));
 }
 // Earlier saved results only have a category. New grades carry half-point bands.
 const deduction=(a,i)=>a.bands?1-a.bands[i]/2:types[a.units[i][1]][1];
 function points(a){
   if(a.kind==='essay')return a.score;
   const loss=a.units.reduce((n,_,i)=>n+deduction(a,i),0);
   return Math.max(0,4-loss-(a.capital ? .5 : 0)-(a.punct ? .5 : 0));
 }
 function details(a){
   if(a.kind==='essay')return essayAssessment.details(a);
   const review=a.reviewParts||[];
   const rows=a.units.map(([part,code],i)=>[part,a.notes?.[i]?types[code][0]+' · '+a.notes[i]:types[code][0],deduction(a,i),String(i)]);
   if(a.capital||review.includes('capital'))rows.push(['句首',a.capital?'未大寫':'大小寫',a.capital ? .5 : 0,'capital']);
   if(a.punct||review.includes('punct'))rows.push(['標點',a.punct?'缺漏或不當':'標點用法',a.punct ? .5 : 0,'punct']);
   return '<div class="details mt16"><div class="between wrap"><b>AI 估分　'+points(a)+' / 4 分</b><span class="smallText">'+(a.provider==='codex'?'Codex · '+esc(a.model):'Gemini Decision 2')+'</span></div>'+
     rows.map(([part,label,d,k])=>'<div class="between borderTop mt8" style="padding-top:8px"><div style="min-width:0;overflow-wrap:anywhere">'+esc(part)+(review.includes(k)?' <span class="bad smallText">待複核</span>':'')+'<div class="smallText">'+esc(label)+'</div></div><b class="'+(d?'bad':'good')+'">'+(d?'−'+d:'✓')+'</b></div>').join('')+
     (review.includes('scope')?'<p class="bad mt12">請確認作答是否為本題的英文翻譯。</p>':a.review?'<p class="bad mt12">部分判斷有疑義，請對照原句再決定是否採用。</p>':'')+
     (a.corrected?'<p class="mt12"><b>建議譯文</b></p><p lang="en" style="overflow-wrap:anywhere">'+esc(a.corrected)+'</p>':'')+
     '<p class="smallText mt12">各部分獨立計分，最低 0 分。本站分段及 AI 判斷僅供練習。</p></div>';
 }
 function help(){
   return '<div class="borderTop"></div><h3>中譯英與英文作文 AI 評分</h3>'+
     '<label class="col">中譯英模型<select id="aiModel" style="width:100%" disabled><option>讀取模型中…</option></select></label>'+
     '<label class="col">英文作文模型<select id="essayModel" style="width:100%" disabled><option>讀取模型中…</option></select></label>'+
     '<div class="between wrap"><span id="aiStatus" class="smallText" role="status">正在連線到這台電腦…</span>'+btn('aiStatus','重新載入','ghost small')+'</div>'+
     '<p class="smallText">使用這台電腦登入的 ChatGPT 帳號與 Codex 額度。模型選擇與桌面「Level 15 中譯英評分」共用，只影響後續評分。</p>';
 }
 async function send(path,data,signal){
   let res;
   try{
     res=await fetch(url+path,{method:'POST',headers:{'Content-Type':'application/json','X-Level15':path==='essay'?'essay':'translation'},
       body:JSON.stringify(data),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',targetAddressSpace:'loopback',signal});
   }catch{throw Error('offline')}
   const body=await res.json().catch(()=>null);
   if(!body||!res.ok||body.provider!=='codex')throw Error(Object.hasOwn(errors,body?.error)?body.error:'format');
   return body;
 }
 async function status(path='status',data={}){
   const field=$('aiStatus'),select=$('aiModel'),essays=$('essayModel');
   if(!field||!select||!essays)return;
   const reload=modal.querySelector('[data-do="aiStatus"]');
   const saving=path==='model';
   essays.disabled=select.disabled=reload.disabled=true;
   field.textContent=saving?'正在儲存…':'正在讀取可用模型…';
   try{
     const info=await send(path,data,AbortSignal.timeout(25000));
     if(!Array.isArray(info.models)||!info.models.length||!modelId(info.default)||!info.models.every(m=>modelId(m.id)&&typeof m.name==='string'))throw Error('format');
     const name=info.models.find(m=>m.id===info.default)?.name||info.default;
     select.replaceChildren(new Option('Codex 預設（'+name+'）',''),...info.models.map(m=>new Option(m.name,m.id)));
     select.value=info.selected;
     essays.replaceChildren(new Option('沿用中譯英模型',''),...info.models.map(m=>new Option(m.name,m.id)));
     if(typeof info.essayModel!=='string')throw Error('format');
     essays.value=info.essayModel;
     essays.disabled=select.disabled=false;
     field.textContent=select.selectedIndex<0||essays.selectedIndex<0?errors.model:saving?'已儲存，下次評分生效。':'已連線 · '+info.models.length+' 個模型';
   }catch(e){
     for(const box of [select,essays])box.replaceChildren(new Option('無法載入模型',''));
     field.textContent=errors[e.message]||errors.offline;
   }finally{reload.disabled=false}
 }
 function controls(q,essay=false){
   const busy=pending.has(q);
   return '<div class="wrap mt12">'+(busy?btn('aiCancel','取消評分','ghost'):btn('aiGrade','AI 評分')+btn('check','完成並自評','ghost'))+'</div>'+
     '<div role="status" id="aiMessage" class="mt8 '+(busy?'smallText':'bad')+'">'+(busy?'Codex 評分中…':esc(failures.get(q)))+'</div>'+
     '<p class="smallText mt8">按「AI 評分」會將'+(essay?'作文題目和全文':'本題、參考譯文和作答')+'交給 Codex，使用你的 ChatGPT 方案額度。'+
     '<button class="textbtn" data-do="settings">選擇模型</button></p>'+
     (essay?essayAssessment.guide(rules):'<details class="mt12 smallText"><summary>學測中譯英扣分方式</summary>每題 4 分，本站分為四部分，各 1 分。每處錯誤扣 0.5 分，各部分扣完為止。相同拼字或文法錯誤只計一次。句首未大寫、標點不當各最多扣 0.5 分。正確達意的不同譯法也可得分。AI 分別判斷各部分得分與錯誤類別。標示「待複核」的部分請自行核對。<br><a target="_blank" rel="noopener noreferrer" href="'+rules+'">大考中心 115 學年度評分原則</a></details>');
 }
 function cancel(q){
   const req=pending.get(q);
   if(req){pending.delete(q);req.abort()}
   failures.delete(q);
 }
 async function run(q,p){
   const essay=p.t===5;
   if(paused||active!==p.t||(!essay&&active!==4)||q.done||q.read||pending.has(q))return;
   const answer=q.typed.trim();
   if(!wordCount(answer))return notify(essay?'請先輸入英文作文':'請先輸入英文翻譯');
   if(!essay&&answer.length>800)return notify('AI 評分限單句 800 字元以內');
   const req=new AbortController(),timer=setTimeout(()=>req.abort(),essay?210000:145000);
   pending.set(q,req);failures.delete(q);renderLesson();
   try{
     const data=essay?{id:p.id,task:{title:p.title,first:p.first,second:p.second},answer}:{id:p.id,q:p.q,answer};
     const a=await send(essay?'essay':'grade',data,req.signal);
     if(a.provider!=='codex'||!valid(a,p))throw Error('format');
     if(pending.get(q)!==req||q.done||q.read||q.typed.trim()!==answer||differentTab)return;
     q.ai=a;q.read=true;delete q.rubric;save();
   }catch(e){
     if(pending.get(q)===req)failures.set(q,req.signal.aborted?'評分逾時，請重試或改用自評。':errors[e.message]||errors.format);
   }finally{
     clearTimeout(timer);
     if(pending.get(q)===req){
       pending.delete(q);
       if(q===question()&&active===p.t&&!differentTab&&!paused){renderLesson();$('aiResult')?.scrollIntoView({block:'nearest'})}
     }
   }
 }
 function result(q){
   return '<div id="aiResult">'+details(q.ai)+'</div>'+(q.done?'':'<div class="between wrap mt16">'+btn('edit','返回修改','ghost')+btn('aiManual','改用自評','ghost')+btn('aiSave','採用並記錄分數')+'</div>');
 }
 return {valid,points,details,controls,help,status,cancel,run,result,busy:q=>pending.has(q)};
})();

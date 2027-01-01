// Taiwan GSAT English composition, 115 CEEC holistic rubric.
const essayAssessment=(()=>{
 const areas=['內容','組織','文法與句構','字彙與拼字'];
 const zeroReasons={off_topic:'完全離題',fragment:'文字不足以成句',unintelligible:'全文無法表意',blank:'未作答',copied:'完全抄襲選文'};
 const paragraphs=s=>s.split(/\r\n?|\n/).filter(line=>line.trim()).length;
 const count=s=>wordCount(s)+' 字 · '+paragraphs(s)+' 段';
 function valid(a){
   const text=(v,n=500)=>typeof v==='string'&&v.length<=n;
   const integer=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
   return a.kind==='essay'&&integer(a.base,20)&&integer(a.score,20)&&integer(a.words,6000)&&
     integer(a.paragraphs,6000)&&a.paragraphs>0&&typeof a.short==='boolean'&&(!a.short||a.words<120)&&
     (a.base?a.zero==='none':typeof a.zero==='string'&&Object.hasOwn(zeroReasons,a.zero))&&
     a.score===Math.max(0,a.base-Number(a.short||a.paragraphs===1))&&
     Array.isArray(a.checks)&&a.checks.length===4&&a.checks.every(r=>Array.isArray(r)&&r.length===2&&['優','可','差','劣'].includes(r[0])&&text(r[1]))&&
     text(a.summary,650)&&text(a.nextStep)&&text(a.original,800)&&text(a.revision,800);
 }
 function details(a){
   const flags=[a.paragraphs===1?'未分段':'',a.short?'字數明顯不足':''].filter(Boolean);
   const line=!a.base?'零分判定 · '+zeroReasons[a.zero]:
     '整體 '+a.base+' 分'+(flags.length?' · '+flags.join('、')+(flags.length>1?'，合計':'')+'扣 1 分':' · 無格式扣分');
   const checks=a.base?a.checks.map(([level,comment],i)=>
      '<div class="borderTop mt12" style="padding-top:12px"><div class="between"><b>'+areas[i]+'</b><span class="pill">'+esc(level)+'</span></div><p class="mt8">'+esc(comment)+'</p></div>').join(''):'';
   const revision=a.original&&a.revision?'<div class="hint mt12"><b>原句</b><p lang="en">'+esc(a.original)+'</p><b>改寫示例</b><p lang="en">'+esc(a.revision)+'</p></div>':'';
   return '<div class="details mt16" style="overflow-wrap:anywhere"><div class="between wrap"><h3>AI 估分　'+a.score+' / 20 分</h3><span class="smallText">Codex · '+esc(a.model)+'</span></div>'+
      '<div class="smallText mt8">'+a.words+' 字 · '+a.paragraphs+' 段　'+esc(line)+'</div><p class="mt12">'+esc(a.summary)+'</p>'+
      checks+revision+'<p class="mt12"><b>優先改進</b></p><p>'+esc(a.nextStep)+'</p>'+
      '<p class="smallText mt12">依 115 學年度學測標準模擬評閱，四項等級用來核對整體分數。</p></div>';
 }
 function guide(rules){
   return '<details class="mt12 smallText"><summary>學測作文怎麼計分？</summary>'+
    '整體給 0 至 20 的整數分，再核對內容、組織、文法與句構、字彙與拼字四項等級。未分段或字數明顯不足扣 1 分，兩者同時出現仍只扣 1 分。多於兩段不另扣分。完全離題、空白、完全抄襲選文、全文無法表意或不足成句為 0 分。'+
    '<br>按 Enter 換段，畫面自動折行不算分段。題目要求至少 120 字，稍少幾字不會自動扣分。'+
    '<br><a target="_blank" rel="noopener noreferrer" href="'+rules+'">大考中心 115 學年度評分原則</a></details>';
 }
 return {valid,count,guide,details};
})();

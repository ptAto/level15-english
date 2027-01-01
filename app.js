const $=x=>document.getElementById(x),app=$('app'),header=$('header'),modal=$('modal');
const glyph={
 grid:'M3 5a2 2 0 0 1 2-2h5v7H3ZM14 3h5a2 2 0 0 1 2 2v5h-7ZM3 14h7v7H5a2 2 0 0 1-2-2ZM14 14h7v5a2 2 0 0 1-2 2h-5Z',
 cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17.5h1m4 0h1',
 cards:'M5 6 3.6 6.5A2 2 0 0 0 2 9l3.5 11.5a1.5 1.5 0 0 0 1.9 1l5-1.4M9 3h11a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM12 8h5m-5 4h3',
 chart:'M4 20v-7m8 7V4m8 16V9',
 goal:'M20.8 10a9 9 0 1 1-6.7-6.8m2.4 7.2a5 5 0 1 1-3.1-3.2M12 12l5-5m0 0V4l4-3v3h3l-4 3Z',
 settings:'M9.7 3.1a2.4 2.4 0 0 1 4.6 0l.3 1.1 1.6.9 1.2-.3a2.4 2.4 0 0 1 2.3 4l-.9.9v2.1l1.1 1a2.4 2.4 0 0 1-2.3 4l-1.1-.2-1.9 1.1-.3 1.2a2.4 2.4 0 0 1-4.6 0l-.3-1.2-1.9-1.1-1.1.2a2.4 2.4 0 0 1-2.3-4l1.1-1V9.7l-.9-.9a2.4 2.4 0 0 1 2.3-4l1.2.3 1.6-.9ZM15.2 11a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 1 1 6.4 0Z',
 head:'M3 15v-3a9 9 0 1 1 18 0v3m-18 0a2 2 0 0 1 2-2h3v8H6a3 3 0 0 1-3-3ZM21 15a2 2 0 0 0-2-2h-3v8h2a3 3 0 0 0 3-3Z',
 file:'M6 3h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM14 3v6h6M8 13h8m-8 4h5M8 9h2',
 puzzle:'M3 6h5a3 3 0 1 1 5 0h5v5a3 3 0 1 1 0 5v5h-5a3 3 0 1 0-5 0H3v-5a3 3 0 1 0 0-5Z',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6Zm0 0v15',
 lang:'M2 5h12M8 2v3m3 0c-1 6-4 9-9 11m3-8q1 4 6 7m1 6 5-12 5 12m-8-4h6',
 pen:'M4 16 17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1ZM15 5l4 4M12 21h9',
 paper:'M8 5H5a2 2 0 0 0-2 2v13h17V7a2 2 0 0 0-2-2h-2M8 3h8v5H8ZM7 13l3 3 6-6',
 play:'M5 4a1.35 1.35 0 0 1 2-1.2l14 8a1.4 1.4 0 0 1 0 2.4l-14 8A1.35 1.35 0 0 1 5 20Z',
 pause:'M8 5v14m8-14v14',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.3',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
 adjust:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 activity:'M2 12h5l3-9 4 18 3-9h5',
 next:'m9 6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',check:'m4 12 5 5L20 6',
 bolt:'m14 2-11 12h8l-1 8 11-12h-8Z',
 volume:'M11 4 6 9H3v6h3l5 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 mark:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-4Z',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4m-2-5v-5',
 repeat:'M20 9a8.5 8.5 0 1 0 .1 6M20 4v5h-5',
 save:'M4 15v5h16v-5M12 3v12m-4-4 4 4 4-4',
 cloud:'m8 14 3 3 5-5M6 18a5 5 0 0 1-1-9 7 7 0 0 1 13-1 5 5 0 0 1 1 10',
 start:'M9 17 9 7 17 12ZM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z'
};
const I=(k,fill=false)=>`<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="${fill||k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'||k==='chart'?2.7:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph[k]}"/></svg>`;
const icon=i=>`<span class="icon ${tracks[i][2]}">${I(tracks[i][1])}</span>`;
const esc=s=>String(s??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[x]);
const pad=n=>String(n).padStart(2,'0'),pct=(v,n=1)=>n?Math.round(v*100/n)+'%':'—',minutes=s=>Math.floor(s/60),digit=n=>Number(n.toFixed(1));
const bar=(p,cls='blue')=>`<div class="progress ${cls}"><i style="width:${clamp(p,0,100)}%"></i></div>`;
const ib=(a,k,label,on=false)=>`<button class="iconbtn ${on?'on':''}" data-do="${a}" aria-label="${label}" title="${label}">${I(k,on&&k==='mark')}</button>`;
const btn=(a,s,cls='',ic='')=>`<button class="btn ${cls}" data-do="${a}">${ic?I(ic):''}${s}</button>`;
const pageTitle=(s,d,b='')=>`<div class="between pageTitle wrap"><div><h1>${s}</h1><p>${d}</p></div>${b}</div>`;
const opt=(value,s,sel)=>`<option value="${esc(value)}" ${String(sel)===String(value)?'selected':''}>${esc(s)}</option>`;
const field=(id,arr,sel,aria='選擇')=>`<select aria-label="${aria}" id="${id}">${arr.map(x=>Array.isArray(x)?opt(...x,sel):opt(x,x,sel)).join('')}</select>`;
let page='home',planDay=S.d,active=null,paused=true,review=null,reviewIndex=0,toastTimeout,watch=Date.now(),modalResume=false,scrollPos=0,tempImport=null;
const navs=[['home','grid','今日訓練'],['plan','cal','30 天課表'],['words','cards','單字庫'],['stats','chart','學習分析']];
function nav(){
 
 header.innerHTML=`<div><a class="logo" href="#home"><img src="logo.svg" alt=""><span>Level <span>15</span></span></a>
 <nav>${navs.map(([p,ic,name])=>`<a href="#${p}" class="tab ${page===p?'active':''}" ${page===p?'aria-current="page"':''}>${I(ic)}${name}</a>`).join('')}</nav>
 <div class="tool"><span class="line goal">${I('goal')}目標 15 級分</span><span class="vr"></span>${ib('settings','settings','訓練設定')}</div></div>`;
}
function notify(s){clearTimeout(toastTimeout);$('toast').textContent=s;$('toast').classList.add('open');toastTimeout=setTimeout(()=>$('toast').classList.remove('open'),3200)}
function popup(title,inside){
 if(!modal.open){modalResume=active!==null&&!paused;paused=true;stopSound()}
 modal.innerHTML=`<div class="between mb16"><h2>${title}</h2>${ib('close','close','關閉')}</div>${inside}`;if(!modal.open)modal.showModal();modal.scrollTop=0
}
function closePop(resume=true){modal.close();modal.replaceChildren();stopSound();if(resume&&modalResume&&active!==null){watch=Date.now();paused=false;if((active===4||active===5)&&$('aiMessage'))renderLesson()}modalResume=false}
modal.addEventListener('cancel',e=>{e.preventDefault();closePop()});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePop()}});
function home(){
 const c=current(),a=targets(),f=nextTrack(),sec=sum(c.time),percent=Math.floor(sec/216),n=sum(c.count.slice(0,4)),correct=sum(c.sum.slice(0,4)),finished=order().filter(i=>!lowTime(i)).length,all=sec>=21600;
 const date=new Intl.DateTimeFormat('zh-TW',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Taipei'}).formatToParts(new Date()).map(x=>x.type==='weekday'?'・'+x.value:x.value).join('');
 const started=sec>0||sum(c.count)>0;
 const title=S.complete?'30 天訓練完成！':all?'今天的訓練完成了！':started?`接下來，練習${tracks[f][3]}`:'學測英文 30 天衝刺';
 const sub=S.complete?'回顧這一個月的練習，看看哪些能力有了進步。':all?'今天已完成 6 小時，下一天的課表已依照表現更新。':started?tracks[f][4]:'從單字聽讀開始，題目難度與每日課表會隨你的表現調整。';
 app.innerHTML=`<section class="hero"><div class="heroText">
 <div class="flex" style="gap:17px"><span class="day">DAY ${pad(S.d)} <span>/ 30</span></span><span class="date line">${I('cal')}${date}</span></div>
 <h1>${title}</h1><p>${sub}</p>
 <div class="flex heroActions">${btn(S.complete?'stats':all?'endDay':'start:'+f,S.complete?'查看分析':all?'結束今天':started?'繼續訓練':'開始訓練','light',all?'check':'play')}<button data-do="how" class="minor">${I('info')}訓練說明</button></div></div></section>
 <div class="dash">
 <section class="card">
 <div class="cardHead between"><div class="flex"><h2>今日任務</h2><span class="smallText">${finished} / ${order().length} 完成</span></div>
 <button class="badge" data-do="how">${I('activity')}動態調整中</button></div>
 <div class="rows">${order().map(i=>`<button class="row" data-do="start:${i}">${icon(i)}
 <div class="info"><div class="rowTitle">${tracks[i][0]}</div><div class="meta">${I('time')}${c.time[i]?minutes(c.time[i])+' / ':''}${a[i]} 分鐘${c.count[i]&&i!==6?'　·　'+c.count[i]+' 題':''}</div></div>
 <span class="status ${!lowTime(i)?'finished':i===f?'current':''}">${!lowTime(i)?'已完成':c.time[i]||S.sessions[i]?'繼續練習':i===f?'開始練習':'待練習'}</span>${I('next')}</button>`).join('')}</div>
 <div class="between cardFoot borderTop"><button class="textbtn" data-do="logtime">${I('time')}補登時間</button>${S.complete?'':`<button class="textbtn" data-do="endDay">結束今天</button>`}</div>
 </section>
 <aside class="stack"><section class="card pad"><div class="between"><h2>今日進度</h2><button class="textbtn" data-do="stats">查看分析</button></div>
 <div class="ring"><svg viewBox="0 0 180 180" aria-hidden="true"><circle cx="90" cy="90" r="79" fill="none" stroke="#eaf0fd" stroke-width="13"/><circle cx="90" cy="90" r="79" fill="none" stroke="#3466f5" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(.02,sec/216)} 100"/></svg><div><strong>${percent}<small>%</small></strong><div class="smallText">${minutes(sec)} / 360 分鐘</div></div></div>
 <div class="kpis"><div><span class="meta">已答題數</span><strong>${sum(c.count.slice(0,6))} <small>題</small></strong></div><div><span class="meta">客觀題正確率</span><strong>${pct(correct,n)}</strong></div></div></section>
 ${insight()}</aside></div>`;
}
function insight(){
 let w=S.skills[0].by,q=S.changes[0],a=w['#audio'],b=w['#word'];
 let detail=q?`第 ${q.d} 天第 ${q.n} 次評量後，${q.changes.map((v,i)=>v?tracks[i][3]+(v>0?' 增加 ':' 減少 ')+Math.abs(v)+' 分鐘':'').filter(Boolean).join('，')}。`:'各項每 4 題保留 1 題跨難度抽樣，其餘題目會依答題表現和複習需求調整。';
 if(a?.n>=4&&b?.n>=4&&a.v/a.n-b.v/b.n>.12)detail='目前聽音表現比看字好。可到單字庫練習「聽得懂、看不懂」的單字，補強拼字辨識。';
 return `<section class="tip"><h3 class="line">${I('adjust')}自適應訓練</h3><p>${detail}</p><button class="textbtn mt12" data-do="plan">查看 30 天課表</button></section>`
}
function plan(){
 const d=planDay,c=S.days[d],a=targets(d),done=c?.done||false;
 app.innerHTML=pageTitle('30 天課表','每天 360 分鐘，依台灣日期自動換日。課表隨作答更新，已投入的時間會保留。',btn('how','調整方式','ghost','info'))+
 `<section class="card pad"><div class="between mb16"><h2>訓練日程</h2><button class="textbtn" data-do="day:${S.d}">${I('cal')}今天 · Day ${pad(S.d)}</button></div>
 <div class="month">${Array.from({length:30},(_,k)=>{let i=k+1,c=S.days[i],goals=targets(i),top=goals.slice(0,6).indexOf(Math.max(...goals.slice(0,6)));return `<button class="cell ${i===d?'selected':''} ${i===S.d?'now':''}" data-do="day:${i}"><b>Day ${pad(i)}</b><span class="${goals[6]?'mock':''}">${goals[6]?'全真模考':i===S.d?'今天':tracks[top][3]}</span>${bar(c?sum(c.time)/216:0)}</button>`}).join('')}</div></section>
 <div class="dash"><div class="card pad" id="dayDetails"><div class="between"><h2>Day ${pad(d)} ${done?'訓練紀錄':d===S.d?'今日安排':'預排課表'}</h2><span class="badge">${c?minutes(sum(c.time))+' / ':''}${sum(a)} 分鐘</span></div>
 <div class="strip mt20 mb16">${order(d).map(i=>`<span class="${tracks[i][2]}" style="flex:${a[i]}"></span>`).join('')}</div>
 ${order(d).map(i=>`<div class="between borderTop" style="padding:14px 0"><div class="flex">${icon(i)}<div><b>${tracks[i][0]}</b><div class="smallText">${c?minutes(c.time[i])+' / ':''}${a[i]} 分鐘</div></div></div>${d===S.d?btn('start:'+i,c?.time[i]?'繼續':'開始','tint small'):''}</div>`).join('')}</div>
 <div class="stack"><div class="card pad"><h3>${a[6]?paperLabel(d):d<10?'加強單字聽讀':d<21?'提升篇章理解':'考前實戰'}</h3><p class="dim mt12">${a[6]?'使用大考中心的試卷練習 100 分鐘，輸入六項得分後重排其餘 260 分鐘。':d<10?'初期預留較多單字時間，若聽讀辨識已穩定，時間會轉往其他弱項。':d<21?'中段提高閱讀比重，搭配篇章銜接與寫作。每一項都保留基本練習時間。':'加強閱讀與英文輸出，利用限時模考檢查練習成效。'}</p>
 ${a[6]?paperLinks(d):''}</div>${insight()}</div></div>`
}
function explain(){popup('動態訓練怎麼運作？',`<div class="col">
 <p><b>每一題都會影響後續訓練。</b>先選任務，作答後閱讀解析，再做下一題。短回合結束時可換項或繼續，休息時請按暫停。</p>
 <div class="details"><p><b>每項每 4 題抽樣 1 題</b><br>隨機安排抽樣位置，單字在六個參考級別間輪替，其他項目在三個難度間輪替，優先抽未見過且較少測到的主題。另 3 題會追蹤當前難度、弱項和到期單字。抽樣能減少偏差，仍會受題庫範圍與重複題影響。</p>
 <p><b>每日總量固定 6 小時</b><br>每次評量都重算今天剩餘時間和之後各天的課表。跨難度抽樣占六成、近期表現占四成，小樣本會保守調整。以 5 分鐘為單位調配，完成的項目和已使用的時間保留。</p>
 <p><b>從第 1 天到第 30 天</b><br>選擇與填答自動核對，中譯英和英文作文可用 Codex 估分或自評。第 ${mockDays.join('、')} 天另有 100 分鐘模考。每天台灣時間 00:00 自動換日，練習中則在返回課表時切換。按「結束今天」可提前進入下一天，隔天不會重複跳日。</p></div>
 <p class="smallText">題庫含學測及指考原題、歷屆文章改編及自編練習，難度為教學分層，未經正式考試校準。分析數據不直接換算級分。進度儲存在此瀏覽器，可至設定備份。</p>
 <div class="end">${btn('close','知道了')}</div></div>`)}
function paperLabel(d){return d===7?'115 起適用參考試卷':`${110+mockDays.indexOf(d)} 學年度學測英文`}
function paperLinks(d){return `<div class="wrap mt16">${PAPERS[mockDays.indexOf(d)].map((href,i)=>`<a class="btn small ${i?'ghost':''}" href="${href}" target="_blank" rel="noopener">${(d===7?['開啟試卷','答案與評分','試題解析']:['開啟試卷','選擇題答案','非選評分'])[i]}</a>`).join('')}</div>`}


let query='',filter='all',lv=0,wPage=0;
function wordList(){
 return pool[0].filter(p=>{
 const s=itemState(p.id);
 return (!query||(p.word+' '+p.zh).toLowerCase().includes(query.toLowerCase().trim()))&&(!lv||lv===7&&!p.band||lv===8&&p.band>0||lv===p.band)&&
 (filter==='all'||(filter==='fresh'&&!s.n)||filter==='pin'&&S.pin.includes(p.id)||filter==='due'&&due(s)||filter==='gap'&&s.audio===1&&s.text===0||filter==='miss'&&s.n&&s.v===0||filter==='seen'&&s.n)
 })
}
function words(){
 let pace=wordPace();
 app.innerHTML=pageTitle('單字庫',`共 ${WORDS.length.toLocaleString()} 個練習詞，分開記錄聽音與看字的結果。`,btn('review','練習篩選結果','', 'play'))+
 `<section class="card pad mb24"><div class="between wrap"><h2>單字初測進度</h2><b class="blueText">${pace.done.toLocaleString()} / ${pace.total.toLocaleString()} 字</b></div><div class="mt16">${bar(100*pace.done/pace.total)}</div>
 <div class="between wrap mt16"><span>今日初測 <b>${pace.today} / ${pace.goal}</b> 字　<span class="dim">剩 ${pace.total-pace.done} 字未測</span></span>${btn('start:0','單字聽讀訓練','small tint','head')}</div>
 <div class="smallText mt12">初測只算第一次作答，建議量依剩餘字數與訓練日更新。自行篩選的複習會記錄單字表現，不納入隨機抽樣。</div>
 <details class="mt16"><summary>六級分布與詞彙來源</summary><div class="grid3">${[1,2,3,4,5,6,0].map(l=>{let a=pool[0].filter(p=>p.band===l),seen=a.filter(p=>S.items[p.id]?.n).length;return `<div class="sample"><div class="between"><b>${l?'第 '+l+' 級':'補充字'}</b><span class="smallText">${seen} / ${a.length} 字</span></div>${bar(100*seen/a.length)}</div>`}).join('')}</div>
 <p class="smallText mt12">級別對照財團法人大學入學考試中心基金會<a href="https://www.ceec.edu.tw/xmdoc?xsmsid=0K213553204833715309" target="_blank" rel="noopener">《高中英文參考詞彙表》（111 學年度起適用）</a>。本站取常用拼法、合併同形字，選列代表詞義，部分合列詞與拼法另列為補充。級別、主題及中譯供練習參考，補充字包含生活字與跨領域進階字。</p></details></section>
 <div class="card pad"><div class="wrap"><input id="query" style="flex:1;min-width:min(100%,180px)" type="search" placeholder="搜尋英文或中文詞義" aria-label="搜尋單字" value="${esc(query)}">
 ${field('filter',[['all','全部單字'],['fresh','尚未測過'],['due','到期複習'],['pin','已收藏'],['miss','答錯的字'],['seen','已練習'],['gap','聽得懂、看不懂']],filter,'依結果篩選')}
 ${field('level',[[0,'全部級別'],[8,'參考表對照字'],...[1,2,3,4,5,6].map(i=>[i,'第 '+i+' 級']),[7,'補充字']],lv,'依級別篩選')}</div>
 <div id="wordTable"></div></div>`;wordTable()
}
function wordTable(){
 let a=wordList(),len=a.length;wPage=clamp(wPage,0,Math.max(0,Math.ceil(len/20)-1));
 let tick=v=>v===1?`<span class="good">答對</span>`:v===0?'<span class="bad">答錯</span>':'—';
 $('wordTable').innerHTML=`<div class="between mt16"><span class="smallText">共 ${len} 字</span><span class="smallText">${len?1+20*wPage:0}–${Math.min(len,(wPage+1)*20)}</span></div>
 ${len?`<div class="scroll"><table class="dict"><thead><tr><th>單字</th><th>難度</th><th>看字</th><th>聽音</th><th style="text-align:right">操作</th></tr></thead><tbody>${a.slice(wPage*20,wPage*20+20).map(p=>{let s=itemState(p.id);return `<tr><td><b>${p.word}</b><div class="smallText">${p.pos}. ${p.zh}</div></td><td><span class="pill">${p.band?"第 "+p.band+" 級":"補充字"}</span></td><td>${tick(s.text)}</td><td>${tick(s.audio)}</td><td><div class="end gap6">${ib('sound:'+p.id,'volume','聽發音')}${ib('pin:'+p.id,'mark','收藏單字',S.pin.includes(p.id))}</div></td></tr>`}).join('')}</tbody></table></div><div class="between mt16"><button class="btn small ghost" data-do="wp:-1" ${wPage?'':'disabled'}>上一頁</button><span class="smallText">${wPage+1} / ${Math.ceil(len/20)}</span><button class="btn small ghost" data-do="wp:1" ${(wPage+1)*20>=len?'disabled':''}>下一頁</button></div>`:'<div class="details mt16">目前沒有符合條件的單字。試試其他篩選條件，或先到今日訓練作答。</div>'}`
}
let logType='all',logPage=0;
function stats(){
 const ds=Object.values(S.days),overall=i=>sum(ds.map(c=>c.count[i])),answered=sum(ds.map(c=>sum(c.count.slice(0,6)))),w=S.skills[0].by;
 let rates=k=>w['#'+k]?pct(w['#'+k].v,w['#'+k].n):'—';
 let testN=sum(ds.map(c=>c.first?.[1]||0)),testV=sum(ds.map(c=>c.first?.[0]||0));
 app.innerHTML=pageTitle('學習分析','追蹤每次作答和時間分配。抽樣題單獨列出，方便與針對性練習比較。',btn('how','數據說明','ghost','info'))+
 `<div class="grid4 mb24">${[['累計訓練',digit(sum(ds.map(c=>sum(c.time)))/3600)+' 小時'],['已答題數',answered+' 題'],['首次抽樣正確率',pct(testV,testN)],['已練單字',overall(0)?pool[0].filter(p=>S.items[p.id]).length+' 字':'0 字']].map(([k,v])=>`<div class="card pad"><span class="smallText">${k}</span><div class="number">${v}</div></div>`).join('')}</div>
 <div class="card pad"><div class="between"><h2>各項表現</h2><span class="smallText">得分率 · 題數</span></div><div class="scroll"><table class="metrics"><thead><tr><th>任務</th><th>目前難度</th><th>跨難度抽樣</th><th>動態練習</th><th>今日 / 目標</th></tr></thead><tbody>
 ${S.skills.map((s,i)=>{let n=sum(ds.map(c=>c.base[i])),v=sum(ds.map(c=>c.baseSum[i])),nn=overall(i)-n,vv=sum(ds.map(c=>c.sum[i]))-v;return `<tr><td><b class="line"><span class="dot ${tracks[i][2]}"></span>${tracks[i][3]}</b></td><td>${s.n?levels[Math.round(s.theta)]:'待測'}</td><td>${pct(v,n)} <small class="dim">· ${n} 題</small></td><td>${pct(vv,nn)} <small class="dim">· ${nn} 題</small></td><td>${minutes(current().time[i])} / ${targets()[i]} 分</td></tr>`}).join('')}</tbody></table></div>
 <p class="smallText mt16">翻譯和作文以採用的 AI 估分或自評計算得分率。動態練習含單字庫自主複習，自主複習不改變難度或抽樣。少量樣本或重複題容易使結果波動。</p></div>
 <div class="grid2 mt20"><section class="card pad"><h2>單字聽讀差距</h2><div class="kpis mt16"><div><span class="meta">看字辨義</span><strong>${rates('word')}</strong></div><div><span class="meta">聽音辨義</span><strong>${rates('audio')}</strong></div></div><p class="smallText mt16">這裡只計獨立出題，聽音救援另計。兩組字不同，未必能直接比較。已確認 ${pool[0].filter(p=>S.items[p.id]?.text===0&&S.items[p.id]?.audio===1).length} 個字最近聽對、看錯。</p><button class="textbtn mt12" data-do="gap">查看這些單字</button></section>
 <section class="card pad"><h2>最近的課表調整</h2>${S.changes.slice(0,3).map(q=>`<div class="mt12 smallText"><b>Day ${pad(q.d)} · ${tracks[q.i][3]}評量後</b><br>${q.changes.map((v,i)=>v?tracks[i][3]+' '+(v>0?'+':'')+v+' 分鐘':'').filter(Boolean).join('，')}</div>`).join('')||'<p class="dim mt12">有足夠作答資料後，這裡會列出實際調整的分鐘數。</p>'}</section></div>
 ${coverage()}
 <section class="card pad mt20"><h2>近七個訓練日</h2>${Object.keys(S.days).slice(-7).map(k=>{let c=S.days[k];return `<div class="planRow"><b>Day ${pad(k)}</b>${bar(sum(c.time)/216)}<span class="smallText">${minutes(sum(c.time))} 分鐘</span></div><div class="smallText">客觀題 ${pct(sum(c.sum.slice(0,4)),sum(c.count.slice(0,4)))}　首次抽樣 ${pct(c.first?.[0]||0,c.first?.[1]||0)}（${c.first?.[1]||0} 題）　${S.papers[k]?'模考 '+digit(sum(S.papers[k]))+' / 100':''}</div>`}).join('')}</section>
 <section class="card pad mt20"><div class="between wrap"><h2>作答紀錄</h2>${field('logType',[['all','所有作答'],['wrong','錯題與待加強'],['probe','跨難度抽樣'],['write','寫作與翻譯']],logType,'篩選紀錄')}</div><div id="logs" class="mt16"></div></section>`;
 showLogs()
}
function showLogs(){
 let logs=S.logs.filter(l=>logType==='all'||logType==='wrong'&&l.v<.8||logType==='probe'&&l.probe||logType==='write'&&byId[l.id].t>=4);
 $('logs').innerHTML=logs.slice(0,(logPage+1)*15).map(l=>{
 let p=byId[l.id];return `<details><summary>Day ${pad(l.d)}　${esc(p.word||p.title||p.q)} <span class="smallText ${l.v>=.8?'good':'bad'}">${pct(l.v)}</span></summary>
 <div class="smallText">${labelType[l.k]} · ${p.topic} · ${levels[p.level]} · ${l.probe?'跨難度抽樣':l.review?'自主複習':'動態練習'}${l.repeat?' · 重練':''} · ${l.sec} 秒</div>
 <div class="details pre mt12">${esc([p.text,p.q,p.first,p.second].filter(Boolean).join('\n'))}${p.text&&p.j!=null&&p.t!==3?'\n作答空格 ['+(p.j+1)+']':''}\n<b>我的作答</b>　${esc(l.answer||'未作答')}\n<b>參考${p.type==='essay'?'開頭':'答案'}</b>　${esc(p.model||p.zh||answerLabel(p)||p.word)}${p.why?'\n'+esc(p.why):''}${l.rubric?'\n自評分項　'+l.rubric.map(esc).join('、'):''}${l.rewrite?'\n改寫　'+esc(l.rewrite):''}</div>${l.ai?assessment.details(l.ai):''}</details>`}).join('')||'<p class="dim">還沒有符合的紀錄。完成練習後，可以在這裡查看答案和解析。</p>';
 if(logs.length>(logPage+1)*15)$('logs').innerHTML+=btn('more','顯示更多','tint small')
}
function settings(){
 const voices=window.speechSynthesis?.getVoices().filter(v=>v.lang.startsWith('en'))||[];
 popup('訓練設定',`<div class="col"><label class="between"><b>加入聽音辨義</b><input id="audio" type="checkbox" ${S.audio?'checked':''}></label><p class="smallText">優先使用瀏覽器的英文語音，無法播放時會改用內建合成語音。也能改做看字題，不記為答錯。</p>
 <div class="wrap">${field('rate',[[.7,'0.7 倍速'],[.85,'0.85 倍速'],[1,'正常速度'],[1.2,'1.2 倍速'],[1.5,'1.5 倍速']],S.rate,'發音速度')}${btn('testAudio','測試發音','ghost','volume')}</div>
 ${field('voice',[['','自動選擇英文語音'],['local','內建英文語音'],...voices.map(v=>[v.name,v.name])],S.voice,'語音')}
 <p class="smallText">綜合測驗、文意選填、原文選字、篇章結構與閱讀測驗可按段首喇叭聽整段，或點句子重聽。若裝置沒有英文語音，首次播放會下載約 2.5 MB 的內建朗讀工具。</p>
 <div id="voiceMessage" role="status" class="smallText"></div>
 ${assessment.help()}
 <div class="borderTop"></div><h3>進度與備份</h3>
 <p class="smallText">訓練紀錄和草稿自動保存在此瀏覽器，換裝置或清除資料前請匯出。匯入會經確認後覆蓋現有進度。</p>
 <div class="wrap">${btn('export','匯出備份','ghost small','save')}${btn('import','匯入備份','ghost small')}<input type="file" id="upload" accept=".json,application/json" hidden>${btn('reset','重設進度','danger small')}</div>
 <div class="end">${btn('close','完成')}</div></div>`)
 assessment.status();
}

let voiceSeq=0,player,blobURL=null;
function stopSound(){
 voiceSeq++;
 stopReaderVoice();
 document.querySelector('.speaking')?.classList.remove('speaking');
 document.querySelector('.playingPart')?.classList.remove('playingPart');
 resetQuestionAudio();
 if($('speechNote'))$('speechNote').textContent='';
 if(player){player.pause();player=null}
 if(blobURL){URL.revokeObjectURL(blobURL);blobURL=null}
 try{window.speechSynthesis?.cancel()}catch{}
}
function speak(s,group=null){
 stopSound();const token=voiceSeq;
 function message(str){if(token!==voiceSeq)return;let x=$('voiceMessage')||$('speechNote');if(x)x.textContent=str;else if(str&&str!=='播放中…')notify(str)}
 const id=group||vocabByWord.get(s)?.id||'test';
 let loading=false,started=false;
 async function local(){
   if(loading||token!==voiceSeq)return;
   loading=true;
   try{window.speechSynthesis?.cancel()}catch{}
   try{
    let url;
    const clip=window.CLIPS?.[id];
    if(clip){
       const [pack,start,length]=clip;
       const response=await fetch('speech/'+pack+'.bin',{cache:'force-cache'});
       if(!response.ok)throw Error();
       const b=await response.blob();
       if(token!==voiceSeq)return;
       url=blobURL=URL.createObjectURL(b.slice(start,start+length,'audio/mpeg'));
    }else if(group&&/^[rmsc]\d+$/.test(group))url='speech/'+group+'.ogg';
    else throw Error();
    if(token!==voiceSeq)return;
    player=new Audio(url);
    player.playbackRate=Number(S.rate);
    player.onplaying=()=>message('播放中…');
    player.onended=()=>message(($('voiceMessage')||$('speechNote'))?'已播放內建語音':'');
    await player.play();
   }catch{message('無法播放，請確認裝置音訊或改做看字題。')}
 }
 if(S.voice==='local'||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return local();
 try{
 let u=new SpeechSynthesisUtterance(s),voices=speechSynthesis.getVoices().filter(x=>x.lang.toLowerCase().startsWith('en'));
 if(!voices.length)return local();
 u.lang='en-US';u.voice=voices.find(x=>x.name===S.voice)||voices.find(x=>x.lang==='en-US')||voices[0];
 u.rate=S.rate;u.onstart=()=>{started=true;message('播放中…')};u.onend=()=>{started=true;message('')};u.onerror=()=>local();
 speechSynthesis.speak(u);setTimeout(()=>{if(!started)local()},2600);
 }catch{local()}
}

function confirmEnd(){
 let m=minutes(sum(current().time)),last=S.d===30;
 popup(last?'完成 30 天訓練？':'結束今天的訓練？',`<p>Day ${pad(S.d)} 已記錄 ${m} / 360 分鐘。${m<360?'提前結束會保留實際進度，未完成的時間不會計入紀錄。':''}</p><p class="mt12">未送出的作答草稿將清除，結束後無法回到今天。${last?'之後仍可查看分析和單字庫。':'下一個訓練日會依目前表現安排完整 360 分鐘。'}</p><div class="end mt20">${btn('close','取消','ghost')}${btn('advance',last?'完成計畫':'進入第 '+(S.d+1)+' 天')}</div>`)
}
function logTime(){
 let ids=order().filter(i=>lowTime(i)&&i!==6);
 if(!ids.length){notify('一般訓練時間已滿，模考請在模考頁登記。');return}
 popup('補登離線練習時間',`<div class="col"><p class="smallText">只記錄實際練習的時間，不改變答題成績。補登最多到達該項目的今日目標。</p>${field('logTrack',ids.map(i=>[i,tracks[i][0]+'（剩 '+Math.ceil(targets()[i]-current().time[i]/60)+' 分鐘）']),ids[0],'訓練項目')}<input id="logMin" type="number" min="1" max="360" placeholder="練習分鐘數" aria-label="練習分鐘數"><div id="logError" class="bad"></div><div class="end">${btn('close','取消','ghost')}${btn('saveTime','登記分鐘數')}</div></div>`)
}


const lens=[12,5,4,4,2,1],rubrics=[
 [['語意完整','資訊與原句一致，沒有漏譯。'],['句型正確','主詞、動詞和子句結構合理。'],['文法細節','時態、單複數和冠詞恰當。'],['用字與拼寫','搭配自然，拼字和標點正確。']],
 [['內容','兩段均切題，有足以支持觀點的具體細節。'],['組織','段落分明，句子之間銜接自然。'],['文法與句構','主詞動詞一致、時態穩定且句型有變化。'],['字彙與拼字','用字精確，拼字、大小寫和標點正確。']]
];
const wordCount=s=>(s.match(/[A-Za-z]+(?:[-'’][A-Za-z]+)*/g)||[]).length;
const timeStr=s=>`${pad(Math.floor(s/60))}:${pad(s%60)}`;

function sess(){return review||S.sessions[active]}
function question(){return sess()?.card}
function setCard(){
 let session=sess();
 session.card=review?makeCard(byId[review.ids[session.values.length]],false,false,'review'):searchCard(active);
 session.summary=false;
 save()
}
function start(t){
 if(t===6&&!mockDays.includes(S.d))return;
 if(S.complete&&t===6){notify('本次模考已結束。');return}
 if(!review)S.sessions[t]??={values:[],limit:lens[t]};
 if((t===2||t===3)&&S.sessions[t]?.card&&!pool[t].includes(byId[S.sessions[t].card.id])){
   S.sessions[t].card=null;
 }
 active=t;if(!review)S.lastTrack=t;
 if(t!==6&&!question()&&!sess().summary)setCard();
 paused=false;watch=Date.now();
 renderLesson();window.scrollTo(0,0)
}
// Calendar days in Taipei, independent of the device time zone.
const DAY_MS=86400000;
function taipeiDay(){return Math.floor((Date.now()+8*3600000)/DAY_MS)}
function dateLabel(n){return new Date(n*DAY_MS).toISOString().slice(0,10)}
function parseDay(value){
 const m=/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/.exec(String(value));
 if(!m)return NaN;
 const ms=Date.UTC(+m[1],m[2]-1,+m[3]),d=new Date(ms);
 return d.getUTCMonth()===m[2]-1&&d.getUTCDate()===+m[3]?ms/DAY_MS:NaN
}
let checkedDay;
function syncCalendar(imported=false){
 if(differentTab)return false;
 const today=taipeiDay();
 checkedDay=today;
 let start=parseDay(S.calendarStart),fresh=!Number.isFinite(start);
 if(fresh){
  // Earlier versions stored local zh-TW dates and advanced only by hand.
  const first=parseDay(S.days[1]?.date),last=parseDay(current().date);
  start=Number.isFinite(first)?Math.min(today,first):today-S.d+1;
  if(S.d>1&&Number.isFinite(last))start=Math.max(start,Math.min(today,last)-S.d+1);
  if(!S.days[1]?.date||(!imported&&!localRecordExists()))start=today-S.d+1;
  S.calendarStart=dateLabel(start)
 }
 const before=S.d,target=Math.min(30,today-start+1);
 while(!S.complete&&S.d<target){
  const previous=current();
  previous.done=true;
  if(S.sessions[6]){previous.mockSession=S.sessions[6];delete S.sessions[6]}
  S.d++;
  current().date=dateLabel(start+S.d-1);
  initPlan()
 }
 if(fresh||before!==S.d){planDay=S.d;save()}
 return before!==S.d
}
function localRecordExists(){try{return !!localStorage.getItem(STORE)}catch{return false}}
function checkMidnight(){
 if(document.hidden||modal.open||differentTab||checkedDay===taipeiDay())return;
 // Never interrupt a timed exam or overwrite text being edited.
 if(active!==null)return;
 if(syncCalendar()){
  if(page==='home'||page==='plan'||page==='stats')({home,plan,stats})[page]();
  notify('已切換至 Day '+pad(S.d)+'，先前的練習紀錄已保留。')
 }
}
window.addEventListener('pageshow',checkMidnight);
window.addEventListener('focus',checkMidnight);
document.addEventListener('visibilitychange',checkMidnight);
setInterval(checkMidnight,1000);
function route(){
 stopSound();if(modal.open)closePop(false);
 active=null;review=null;paused=true;
 syncCalendar();
 let name=location.hash.slice(1).split('/')[0];
 page=navs.some(a=>a[0]===name)?name:'home';
 if(name==='train'&&/^#train\/[0-6]$/.test(location.hash)){
 const t=Number(location.hash.split('/')[1]);
 if(t!==6||mockDays.includes(S.d)){nav();start(t);return}
 }
 nav();({home,plan,words,stats})[page]();window.scrollTo(0,0)
}
function go(p){if(location.hash==='#'+p)route();else location.hash=p}
function timerFields(){
 let spent=current().time[active],left=Math.max(0,targets()[active]*60-spent);
 if($('timer'))$('timer').textContent=timeStr(left);
 if($('progressInfo'))$('progressInfo').textContent=minutes(spent)+' / '+targets()[active]+' 分鐘';
 if($('cardTime'))$('cardTime').textContent=timeStr(question()?.seconds||0);
}
function tick(){
 let now=Date.now(),dt=Math.floor((now-watch)/1000);
 if(!dt)return;
 watch+=dt*1000;
 if(paused||active===null||modal.open||sess()?.summary||S.complete)return;
 if(active!==6&&(document.hidden||dt>20))return;
 if(active===6&&(!sess().started||sess().manual||S.papers[S.d]))return;
 let c=current(),t=active,remaining=targets()[t]*60-c.time[t];
 if(remaining>0){
  c.time[t]+=Math.min(remaining,dt);
  if(c.time[t]===targets()[t]*60){
    if(active===6){notify('100 分鐘結束，請停筆並核對成績。');renderLesson()}
    else notify('已達本項今日時間，完成這一題後可更換任務。')
  }
 }
 if(question()&&!question().done)question().seconds+=dt;
 timerFields();if((c.time[t]%5===0&&remaining>0)||dt>1)save()
}
setInterval(tick,500);
document.addEventListener('visibilitychange',()=>{
 if(active===6){tick();save();return}
 if(document.hidden&&active!==null&&!paused&&!sess().summary){tick();paused=true;stopSound();save();renderLesson()}
});
window.addEventListener('pagehide',()=>{stopSound();tick();save()});
function renderLesson(){
 const t=active,session=sess(),q=question(),p=q&&byId[q.id],sub=review?'單字自主複習':tracks[t][0];
 if(session.summary){summaryPage();return}
 app.innerHTML=`<div class="lesson ${t===0||t===4||t===5||t===6?'compact':''}"><div class="between mb16"><button class="textbtn" data-do="exit">${I('close')}返回${review?'單字庫':'今日訓練'}</button><div class="flex">
 ${active!==6||session.started?`<div class="clock">${I('time')}<span class="dim">本項剩餘</span><b id="timer"></b></div>${ib('pause',paused?'play':'pause',paused?'繼續計時':'暫停')}`:''}
 </div></div>
 <div class="card pad lessonHead"><div class="between"><div class="flex">${icon(t)}<div><h2>${sub}</h2><div class="smallText">Day ${pad(S.d)}　<span id="progressInfo"></span></div></div></div>
 <div>${t===6?'<span class="badge">全卷 100 分鐘</span>':`<span class="smallText">本回合</span> <b>${session.values.length+1} / ${session.limit}</b>`}</div></div>
 ${t!==6?`<div class="mt16">${bar((session.values.length+Number(!!q.done))*100/session.limit)}</div>`:''}</div>
 ${paused?`<section class="card pad pause"><h2>訓練已暫停</h2><p class="dim mt12">進度已保留，準備好再繼續。</p>${btn('pause','繼續訓練','mt20','play')}</section>`:
 t===6?mockView():`<div class="qtags wrap"><span class="${q.probe?'badge':'pill'}">${I(q.probe?'activity':'adjust')}${q.probe?'跨難度抽樣':q.mode==='review'?'自主複習':q.mode==='due'?'到期複習':'動態練習'}</span><span>${!active&&p.band?'第 '+p.band+' 級':!active?'補充字 · '+levels[p.level]:levels[p.level]}</span><span>${labelType[q.audio?'audio':p.type]}</span>${q.repeat?'<span>再練習</span>':''}<span style="margin-left:auto" id="cardTime"></span></div>
 ${t===0?wordCard(q,p):t<=3?passage(q,p):writing(q,p)}`}
 </div>`;timerFields()
}
function choices(q,p){
 return `<div class="answers ${p.t===0||p.t===1?'two':''}">${q.opts.map((x,i)=>`<button data-do="answer:${i}" class="option ${q.done?isAccepted(q,p,x)?'right':x===q.answer?'wrong':'':''}" ${q.done?'disabled':''}><span class="letter">${'ABCDEF'[i]}</span><span>${p.pictures?`<img class="examAnimal" src="okapi${i}.png" alt="${esc(x)}">`:esc(x)}</span>${q.done&&isAccepted(q,p,x)?I('check'):''}</button>`).join('')}</div>`
}
const skip=()=>`<div class="between mt20"><button class="textbtn dim" data-do="skip">不確定，先看解析</button><span class="tiny keyNote">可按數字鍵選答</span></div>`;
function wordCard(q,p){
 const blind=(q.audio||q.rescue)&&!q.done,pace=wordPace();
 return `<section class="card pad">
 <div class="between"><div class="smallText">${blind?'播放單字，選出最合適的詞義':'選出最合適的中文詞義'}</div>${ib('pin:'+p.id,'mark','收藏單字',S.pin.includes(p.id))}</div>
 <div class="wordFocus">${blind?`<button class="speaker" data-do="listen" aria-label="播放單字">${I('volume')}</button><div class="smallText mt12">${q.read?'再聽一次':'點擊播放單字'}</div>`:`<div class="wordTitle">${p.word}</div><span class="dim">${p.pos}.</span>`}
 <div class="tiny" id="speechNote" role="status"></div></div>
 ${choices(q,p)}
 ${q.done?feedback(q,p):`<div class="between wrap mt20">${blind?`<button class="textbtn" data-do="noSound">無法播放，改做看字題</button>`:btn('rescue','看不懂，改用聽音','ghost small','volume')}<button class="textbtn dim" data-do="skip">我不認識</button></div>${q.rescue?'<p class="tiny mt12">本題已標為看字不熟，聽音結果另外記錄。</p>':''}`}
 </section><div class="between wrap mt16 smallText"><span>今日初測 ${pace.today} / ${pace.goal} 字　累計 ${pace.done} / ${pace.total}</span><label class="line"><input type="checkbox" id="quick" ${S.quick?'checked':''}>答對自動換題</label></div>`
}
function sourceText(p,text=p.text){
 return esc(text).replace(/\[(\d+)\]/g,(_,n)=>`<mark class="${Number(n)===p.j+1?'focus':''}">（${n}）</mark>`)
}
function passage(q,p){
 const prompt=p.q||`請選出最適合填入第 ${p.j+1} 格的${active===2?'句子':'選項'}。`;
 const segmented=p.t===1||p.t===3||!!p.original;
 return `<div class="reader"><article class="card pad"><div class="between"><span class="smallText">${esc(p.topic)} · ${wordCount(p.text)} words</span>${q.done&&!segmented?btn('readText','聽文章','tint small','volume'):''}</div><h2 class="mt12">${esc(p.title)}</h2>
 ${segmented?listening(q,p):`<div id="speechNote" class="smallText" role="status"></div><div class="passage pre">${sourceText(p)}</div>`}${p.t>=2?notice():''}</article>
 <section class="card pad"><h3 class="mb16">${esc(prompt)}</h3>
 ${segmented?questionAudio(p):''}
 ${p.type==='mixed'?`<div class="smallText mb16">請依題意輸入英文關鍵字或代號，系統會比對本站參考寫法。</div><input style="width:100%" type="text" placeholder="輸入英文答案" id="response" value="${esc(q.typed)}" maxlength="120" autocomplete="off" aria-label="填答" ${q.done?'disabled':''}>${q.done?'':`<div class="end mt16">${btn('check','核對答案')}</div>`}`:choices(q,p)}
 ${q.done?feedback(q,p):p.type==='mixed'?'<button class="textbtn dim mt12" data-do="skip">不確定，先看解析</button>':skip()}</section></div>`
}
function feedback(q,p){
 const next=sess().values.length+1>=sess().limit||(!lowTime(active)&&!review);
 let good=q.v>=(active>=4?.8:1);
 return `<div id="feedback" class="feedback ${good?'yes':''}" role="status"><div class="between"><b>${q.ai?'AI 估分 '+assessment.points(q.ai)+' / '+(active===5?20:4)+' 分':active>=4?'自評 '+sum(q.rubric)+' / '+(active===4?4:20)+' 分':q.rescue&&q.heard?'聽音答對，已加入文字複習':good?'答對了':p.short?'請對照參考寫法':'再練一次'}</b>${!active?btn('listen','聽發音','small ghost','volume'):''}</div>
 ${active===0?`<p class="mt8"><b>${p.word}</b>　${p.pos}. ${esc(p.zh)}</p>${!good?'<p>這個字已排入複習，會優先讓你再認一次。</p>':''}`:
 active<=3?`<p class="mt8"><b>${p.short?"本站參考答案":"答案"}</b>　${esc(p.also==null?q.key:answerLabel(p))}</p><p class="mt8">${explainChoice(q,p)}</p>`:q.ai?'<p>已記錄本次作答和 AI 估分。</p>':`<p>已記錄你的作答和自評結果。建議針對最低分項目再改寫一次。</p>`}
 ${q.delta?`<div class="smallText mt8">依最新表現，本項今日${q.delta>0?'增加':'減少'} ${Math.abs(q.delta)} 分鐘，全日維持 360 分鐘。</div>`:''}
 </div><div class="end mt16">${btn('next',next?'回合小結':'下一題')}</div>`
}
function writing(q,p){
 const essay=active===5,checked=q.read||q.done,m=essay?20:4;
 return `<section class="card pad"><span class="meta">${esc(p.topic)} · ${essay?'兩段文章，至少 120 個英文單字':'請用一句完整的英文翻譯'}</span>
 <h2 class="mt12">${esc(essay?p.title:p.q)}</h2>
 ${essay?`<div class="details mt16"><p><b>第一段</b>　${esc(p.first)}</p><p><b>第二段</b>　${esc(p.second)}</p></div>`:''}
 <textarea id="response" class="mt16" rows="${essay?10:4}" maxlength="6000" placeholder="在這裡輸入英文，也可以把紙筆作答謄入後再核對。" autocomplete="off" spellcheck="false" ${checked||assessment.busy(q)?'readonly':''}>${esc(q.typed)}</textarea>
 <div class="between mt12"><span class="smallText" id="count">${essay?essayAssessment.count(q.typed):wordCount(q.typed)+' words'}</span>${essay&&!checked?'<span class="smallText">按 Enter 換段</span>':''}</div>
 ${!checked?assessment.controls(q,essay):''}
 ${q.ai?assessment.result(q):''}
 ${checked?`<div class="hint mt12"><p><b>${essay?'開頭示例':'參考翻譯'}</b></p><p>${esc(p.model)}</p><p>${essay?'請用自己的例子回應兩段題意。檢查每段的主題句，刪除離題的句子，再檢查時態。':esc(p.why)+' 其他正確且達意的譯法也可以得分。'}</p>${essay&&wordCount(q.typed)<120?'<p class="bad">目前不足 120 字，請留意篇幅與內容。</p>':''}</div>`:''}
 ${q.done?feedback(q,p):checked&&!q.ai?`<h3 class="mt20">分項自評 · 滿分 ${m} 分</h3><p class="smallText mt8">練習用簡化標準。${essay?'0 分為未呈現，3 分為大致達成，5 分為完整達成。':'每項 1 分，部分達成可給 0.5 分。'}</p>
 ${rubrics[essay?1:0].map(([title,help],i)=>`<div class="between borderTop mt16" style="padding-top:14px"><div style="flex:1"><b>${title}</b><div class="smallText">${help}</div></div>${field('rub'+i,[['','評分'],...(essay?[0,1,2,3,4,5]:[0,.5,1]).map(x=>[x,x+' 分'])],q.rubric?.[i],title)}</div>`).join('')}
 <label class="col mt16">改寫練習（選填）<textarea rows="3" id="rewrite" maxlength="3000" placeholder="寫下改進後的句子或段落">${esc(q.rewrite)}</textarea></label>
 <div class="between mt20">${btn('edit','返回修改','ghost')}${btn('assess','儲存自評')}</div>`:''}</section>`
}
function mockView(){
 const d=S.d,begin=sess().started,graded=S.papers[d];
 return `<section class="card pad mt20"><h2>${paperLabel(d)}</h2><p class="dim mt12">開啟大考中心試卷，到紙上作答。${d>7&&d<30?'此年度的篇章結構選項數與現行題型可能不同。':''}外部 PDF 另開分頁，模考開始後切換分頁也會計時。</p>${paperLinks(d)}
 ${!begin&&!graded?`<div class="hint mt20">建議分配為選擇與混合題 62 分鐘、中譯英 8 分鐘、作文 30 分鐘。考完請依官方答案與評分原則核對。</div><div class="wrap mt20">${btn('beginMock','開始 100 分鐘計時','','play')}${btn('paperManual','已在紙上完成，登記成績','ghost')}</div>`:
 `<div class="details mt20">${graded?`<b>得分 ${digit(sum(graded))} / 100</b>　已依分項表現重排訓練。`:'依答案與評分原則輸入實得分數。綜合測驗含文意選填，閱讀含混合題。送出將記錄完整的 100 分鐘。'}</div>
 <div class="grid2 mt20">${examMax.map((n,i)=>`<label class="between">${tracks[i][3]}<span class="flex"><input type="number" style="width:88px" id="paper${i}" min="0" step="any" max="${n}" value="${esc(graded?.[i]??sess().scores?.[i]??'')}" ${graded?'disabled':''}> / ${n}</span></label>`).join('')}</div>
 <div class="end mt24">${graded?btn('exit','回今日訓練'):btn('paperDone','確認成績')}</div>`}</section>`
}
function answer(v,ans,extra={}){
 tick();
 const q=question();
 if(!q||q.done||paused)return;
 if(q.rescue){
   if(q.read&&ans){extra.heard=!!v}
   v=0;
 }
 const s=sess(),p=byId[q.id];
 if(active===1||active===2||active===3)stopSound();
 record(q,v,ans,extra);
 if(extra.heard!==undefined){S.items[p.id].audio=Number(extra.heard);save()}
 renderLesson();
 if($('feedback'))$('feedback').nextElementSibling.scrollIntoView({block:'nearest'});
 if(S.quick&&active===0&&v===1)setTimeout(()=>{if(S.quick&&q===question()&&!paused&&!modal.open)nextQ()},900)
}
function nextQ(){
 const s=sess(),q=s.card;
 if(!q?.done)return;
 s.values.push(q.v);s.card=null;
 if(s.values.length>=s.limit||!lowTime(active)&&!review)s.summary=true;
 else setCard();
 stopSound();save();renderLesson();window.scrollTo(0,0)
}
function summaryPage(){
 const ss=sess(),v=ss.values,remain=lowTime(active),all=sum(current().time)>=21600;
 let f=nextTrack();
 app.innerHTML=`<section class="card pad lesson compact"><div class="flex">${icon(active)}<h2>${tracks[active][0]} · 回合小結</h2></div><div class="kpis mt20 mb24">
 <div><span class="meta">完成</span><strong>${v.length} 題</strong></div><div><span class="meta">${active===4?'翻譯得分率':active===5?'作文得分率':'正確率'}</span><strong>${pct(sum(v),v.length)}</strong></div><div><span class="meta">本項已練</span><strong>${minutes(current().time[active])} 分鐘</strong></div></div>
 <div class="hint">${review?'自主複習已記錄，答錯的字會再出現。':all?'今日已累積 360 分鐘，回到今日訓練後可結束今天。':'已依本回合作答重算課表。'+(remain?'本項還有 '+Math.ceil((targets()[active]*60-current().time[active])/60)+' 分鐘。':'已完成本項今日目標。')+' 建議接著練習'+tracks[f][0]+'。'}</div>
 <div class="wrap mt20">${btn('exit',review?'回單字庫':'回今日訓練','ghost')}${!review&&remain?btn('moreRound','再練一回合','tint'):''}${!review&&f!==active&&!all?btn('start:'+f,'練習'+tracks[f][3]):''}</div></section>`
}


function advanceAfter(){
 tick();const s=sess();
 if(!review&&active!==null&&s?.summary)delete S.sessions[active];
 save()
}
function replaceData(data){
 closePop(false);S=data;if(!S.days[S.d])S.calendarStart=dateLabel(taipeiDay());planDay=S.d;active=null;paused=true;review=null;logPage=0;query='';lv=0;filter='all';wPage=0;
 initPlan();syncCalendar(true);save();go('home')
}
function validateImport(x){
 const number=n=>Number.isFinite(n)&&n>=0,arr=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(number);
 if(!x||x.version!==1||!Number.isInteger(x.d)||x.d<1||x.d>30||!Array.isArray(x.skills)||x.skills.length!==6||!x.days[x.d])return false;
 if(!Object.values(x.days).every(c=>arr(c.goal,7)&&sum(c.goal)===360&&arr(c.time,7)&&c.time.every((n,i)=>n<=c.goal[i]*60)&&['count','sum','baseSum','base'].every(k=>arr(c[k],7))))return false;
 if(!x.skills.every(s=>number(s.theta)&&number(s.n)&&number(s.v)&&s.by&&Object.values(s.by).every(o=>number(o.n)&&number(o.v))&&[s.history,s.audit,s.sequence,s.strata].every(Array.isArray)))return false;
 if(!x.logs.every(l=>byId[l.id]&&Number.isInteger(l.d)&&number(l.sec)&&number(l.v)&&(!l.ai||assessment.valid(l.ai,byId[l.id]))&&(!l.rubric||arr(l.rubric,4)))||!x.changes.every(c=>Number.isInteger(c.d)&&Number.isInteger(c.n)&&tracks[c.i]&&c.changes.length===7&&c.changes.every(Number.isFinite)))return false;
 if(![...x.pin,...Object.keys(x.items),...x.recent].every(id=>byId[id])||!Object.values(x.papers).every(a=>arr(a,6)))return false;
 if(!Object.values(x.days).every(c=>!c.first||arr(c.first,2)))return false;
 if(!Object.keys(x.days).every(k=>/^[1-9][0-9]?$/.test(k)))return false;
 // Drop in-progress selections on import unless the card and metadata match known content.
 for(const [i,s] of Object.entries(x.sessions)){
  if(!tracks[i]||i==='6'&&s.scores&&!s.scores.every(n=>n===''||number(Number(n))))return false;
  if(i!=='6'&&(!Array.isArray(s.values)||!s.values.every(number)||!number(s.limit)))return false;
  if(s.card?.ai&&(!s.card.read||!assessment.valid(s.card.ai,byId[s.card.id])))return false;
  if(s.card&&(!byId[s.card.id]||byId[s.card.id].t!==Number(i)||!number(s.card.seconds)||!s.card.opts.every(a=>typeof a==='string')||(s.card.delta!==undefined&&!Number.isFinite(s.card.delta))||(s.card.rubric&&!s.card.rubric.every(n=>n===''||number(n)))))return false
 }
 return true
}
function processInput(e){
 if(e.target.id==='essayModel'){assessment.status('model',{essayModel:e.target.value});return}
 if(e.target.id==='aiModel'){assessment.status('model',{model:e.target.value});return}
 let x=e.target,v=x.value,k=x.id;
 if(['query','filter','level'].includes(k)){
  if(k==='query')query=v;if(k==='filter')filter=v;if(k==='level')lv=+v;wPage=0;wordTable()
 }else if(k==='logType'){logType=v;logPage=0;showLogs()}
 else if(['audio','quick','voice','rate'].includes(k)){S[k]=(k==='audio'||k==='quick')?x.checked:k==='rate'?Number(v):v;save()}
 else if(k==='response'&&question()){
 question().typed=v;if($('count'))$('count').textContent=active===5?essayAssessment.count(v):wordCount(v)+' words';save()
 }else if(k==='rewrite'){question().rewrite=v;save()}
 else if(k.startsWith('rub')){question().rubric=Array.from({length:4},(_,i)=>$('rub'+i).value===''?'':Number($('rub'+i).value));save()}
 else if(k.match(/^paper\d$/)){sess().scores=examMax.map((n,i)=>$('paper'+i).value);save()}
 else if(k==='upload'&&x.files[0]){
 x.files[0].text().then(t=>{try{let data=JSON.parse(t);if(!validateImport(data))throw Error();tempImport=data;
 popup('還原進度？',`<p>備份為 Day ${pad(data.d)}，將取代目前的所有練習紀錄和草稿。</p><div class="end mt16">${btn('close','取消','ghost')}${btn('restore','確定還原')}</div>`)}
 catch{popup('無法匯入',`<p>檔案不是有效的 Level 15 備份，原有進度未變更。</p><div class="end mt16">${btn('settings','返回設定')}</div>`)}})
 }
}
document.addEventListener('input',processInput);
window.addEventListener('hashchange',()=>{advanceAfter();route()});
document.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat||paused||active===null)return;
 if(e.target.id==='response'&&active===3&&e.key==='Enter'&&!e.isComposing){e.preventDefault();action('check');return}
 if(e.target.closest('input,select,textarea'))return;
 if(e.target.matches('.utterance')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();action(e.target.dataset.do);return}
 if(e.key==='Enter'&&question()?.done&&e.target.tagName!=='BUTTON'){e.preventDefault();action('next')}
 if(/^[1-6]$/.test(e.key)&&question()&&!question().done&&byId[question().id].type!=='mixed'&&Number(e.key)<=question().opts.length){e.preventDefault();action('answer:'+(Number(e.key)-1))}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(b&&!b.disabled){action(b.dataset.do);return}
 if(e.target.closest('a[href^="#"]')?.getAttribute('href')===location.hash){e.preventDefault();route()}
});
function action(a){
 let [cmd,arg]=a.split(':'),q=question(),p=q&&byId[q.id],s=sess(),idx=Number(arg);
 if(differentTab){location.reload();return}
 switch(cmd){
 case 'home':case 'plan':case 'stats':go(cmd);break;
 case 'exit': if(review){review=null;active=null;paused=true;stopSound();route()}else go('home');break;
 case 'start':advanceAfter();if(S.sessions[idx]?.summary)delete S.sessions[idx];go('train/'+idx);break;
 case 'moreRound':delete S.sessions[active];start(active);break;
 case 'day':planDay=idx;plan();if(innerWidth<760)$('dayDetails').scrollIntoView({behavior:'smooth',block:'start'});break;
 case 'how':explain();break;
 case 'settings':settings();break;
 case 'aiStatus':assessment.status('status',{refresh:true});break;
 case 'aiGrade':if(q&&(p?.t===4||p?.t===5))assessment.run(q,p);break;
 case 'aiCancel':if(q&&assessment.busy(q)){assessment.cancel(q);renderLesson()}break;
 case 'aiManual':if(q?.ai&&!q.done){delete q.ai;save();renderLesson();$('rub0').scrollIntoView({block:'nearest'})}break;
 case 'aiSave':if(q?.ai&&!q.done&&assessment.valid(q.ai,p))answer(assessment.points(q.ai)/(p.t===5?20:4),q.typed,{ai:q.ai,rewrite:q.rewrite||''});break;
 case 'close':closePop();break;
 case 'testAudio':speak('Ready for English practice?');break;
 case 'reset':popup('清除所有進度？',`<p>此操作無法復原，包含你所有的答題紀錄、單字收藏、計時和草稿。</p><div class="end mt20">${btn('close','取消','ghost')}${btn('clearAll','清除並重新開始','danger')}</div>`);break;
 case 'clearAll':replaceData(blank());break;
 case 'export':{let url=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Level15-Day'+pad(S.d)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);break}
 case 'import':$('upload').click();break;
 case 'restore':if(tempImport){replaceData(tempImport);tempImport=null}break;
 case 'logtime':logTime();break;
 case 'saveTime':{let i=Number($('logTrack').value),n=Number($('logMin').value),remaining=targets()[i]*60-current().time[i];
 if(!Number.isInteger(n)||n<1||n>Math.ceil(remaining/60)){$('logError').textContent='請輸入 1 到 '+Math.ceil(remaining/60)+' 之間的整數。';return}
 current().time[i]+=Math.min(remaining,n*60);closePop();save();home();notify('已補登練習時間');break}
 case 'endDay':confirmEnd();break;
 case 'advance':closePop();if(!syncCalendar()){newDay();current().date=dateLabel(parseDay(S.calendarStart)+S.d-1);save()}planDay=S.d;route();break;
 case 'wp':wPage+=idx;wordTable();window.scrollTo(0,0);break;
 case 'pin':S.pin=S.pin.includes(arg)?S.pin.filter(id=>id!==arg):[...S.pin,arg];save();if(active===null)wordTable();else renderLesson();break;
 case 'gap':filter='gap';query='';wPage=lv=0;go('words');break;
 case 'more':logPage++;showLogs();break;
 case 'review':{let ids=shuffle(wordList()).slice(0,12).map(p=>p.id);if(!ids.length){notify('沒有符合的單字');return}
 review={ids,limit:ids.length,values:[]};start(0);break}
 case 'pause':tick();paused=!paused;stopSound();watch=Date.now();save();renderLesson();break;
 case 'sound':speak(byId[arg].word);break;
 case 'listen':if(!q.done){q.read=true;save();renderLesson()}speak(p.word);break;
 case 'rescue':q.rescue=true;q.read=true;save();renderLesson();speak(p.word);break;
 case 'noSound':q.rescue=false;q.audio=false;q.read=false;stopSound();save();renderLesson();break;
 case 'line':playLine(q,p,idx);break;
 case 'series':playLine(q,p,0,'all');break;
 case 'part':playLine(q,p,idx,'part');break;
 case 'promptAudio':case 'optionsAudio':playQuestion(q,p,cmd==='optionsAudio');break;
 case 'backLine':playLine(q,p,Math.max(0,(q.line??0)-1));break;
 case 'nextLine':playLine(q,p,(q.line??-1)+1);break;
 case 'silence':stopSound();break;
 case 'readText':{
   if(!q.done)break;
   if(p.t===1||p.original){playLine(q,p,0,'all');break}
   const text=p.type==='rebuild'?READ[Number(p.group.slice(1))].text:inlineSpeech(q,p,p.text);
   speak(text,p.group);break
 }
 case 'answer':
 if(!q||q.done||paused||!q.opts[idx])return;
 if((q.audio||q.rescue)&&!q.read){notify('請先播放單字再作答');return}
 answer(Number(isAccepted(q,p,q.opts[idx])),q.opts[idx]);break;
 case 'skip':answer(0,'');break;
 case 'next':nextQ();break;
 case 'check':{
 if(!q||q.done||q.ai||assessment.busy(q))return;
 if(!q.typed.trim()){notify('請先輸入你的答案');return}
 if(p.short){answer(Number(shortMatch(p,q.typed)),q.typed.trim());return}
 if(active===3){const normalize=s=>s.toLowerCase().trim().replace(/[.,!?]$/,'').replace(/\s+/g,' ');answer(Number(normalize(q.typed)===normalize(q.key)),q.typed.trim());return}
 if(!wordCount(q.typed)){notify('請輸入英文作答');return}
 q.read=true;save();renderLesson();$('rub0').scrollIntoView({block:'nearest'});break}
 case 'edit':if(!q||q.done)return;assessment.cancel(q);delete q.ai;q.read=false;save();renderLesson();$('response').focus();break;
 case 'assess':{let a=Array.from({length:4},(_,i)=>$('rub'+i).value);if(a.includes('')){notify('請完成四個項目的自評');return}
 let marks=a.map(Number);answer(sum(marks)/(active===4?4:20),q.typed,{rubric:marks,rewrite:q.rewrite||''});break}
 case 'beginMock':s.started=true;watch=Date.now();save();renderLesson();break;
 case 'paperManual':s.started=true;s.manual=true;watch=Date.now();save();renderLesson();break;
 case 'paperDone':{let a=examMax.map((n,i)=>$('paper'+i).value);if(a.some((x,i)=>x===''||Number(x)<0||Number(x)>examMax[i])){notify('請依各項配分填入有效的六項分數');return}
 s.scores=a;popup('確認模考成績',`<p>總分 ${digit(sum(a.map(Number)))} / 100。送出後將記錄完整 100 分鐘，並依分項表現更新課表。</p><div class="end mt20">${btn('close','繼續核對','ghost')}${btn('saveMock','確認送出')}</div>`);break}
 case 'saveMock':closePop();gradePaper(s.scores.map(Number));renderLesson();break;
 }
}
route()


function coverage(){
 const keys=S.skills.slice(0,4).map(s=>s.by);
 const topics=[...new Set(pool[0].map(p=>p.topic))];
 function info(key,title){
 const v=sum(keys.map(o=>o[key]?.v||0)),n=sum(keys.map(o=>o[key]?.n||0));
 return `<div class="sample"><div class="between"><b>${title}</b><span class="smallText">${pct(v,n)} · ${n} 題</span></div>${bar(n?100*v/n:0)}</div>`
 }
 return `<section class="card pad mt20"><h2>首次抽樣分布</h2><p class="smallText mt8">只計入第一次遇到的客觀抽樣題，排除同題重做和自行挑選的練習。同篇文章仍可能搭配不同題目。請在相同難度內比較，題數少時先看分布。</p>
 <div class="grid3 mt16">${[1,2,3].map(l=>info('!'+l,levels[l])).join('')}</div>
 <details class="mt20"><summary>查看八個主題</summary><div class="grid2">${topics.map(topic=>info('^'+topic,topic)).join('')}</div></details></section>`
}

// Never overwrite a newer practice session from another tab.
window.addEventListener('storage',e=>{
 if(e.key!==STORE||e.newValue===null||e.newValue===JSON.stringify(S))return;
 differentTab=true;paused=true;stopSound();
 popup('另一個分頁更新了進度','<p>請一次使用一個訓練分頁，避免進度互相覆蓋。重新載入可取得最新紀錄。</p><div class="end mt16">'+btn('refresh','載入最新進度')+'</div>');
});

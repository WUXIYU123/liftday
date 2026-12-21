
'use strict';
const $=q=>document.querySelector(q),app=$('#app'),layer=$('#layer'),topbar=$('#top');
const normalizeMoveId=id=>window.MOVE_ALIASES?.[id]||id;
const move=id=>MOVES.find(m=>m.id===normalizeMoveId(id)), course=id=>PLANS.find(p=>p.id===id),pick=id=>KNOWLEDGE.find(x=>x.id===id);
const copy=obj=>JSON.parse(JSON.stringify(obj)),storeKey='liftday-v1';
const defaults=()=>({version:1,plan:'mix',minutes:45,edits:{},templates:[],activeTemplate:null,weekPlan:null,safety:{cleared:false,checkedAt:0},history:[],favorites:[],notes:{},session:null,measurements:[],skills:{},nutrition:{targets:{kcal:0,protein:0,carbs:0,fat:0},logs:[]}});
const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const locales=['日','一','二','三','四','五','六'];
const pad=n=>String(n).padStart(2,'0'),key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmt=(ts,week=true)=>{let d=new Date(ts);return `${d.getMonth()+1}月${d.getDate()}日${week?' · 星期'+locales[d.getDay()]:''}`};
const clock=n=>`${pad(Math.floor(Math.max(0,n)/60))}:${pad(Math.max(0,n)%60)}`;
const ic=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]||''}</svg>`;
const btn=(a,t,cl='',attrs='')=>`<button type="button" class="${cl}" data-a="${a}" ${attrs}>${t}</button>`;
const ib=(a,i,label,cl='icon')=>btn(a,ic(i),cl,`aria-label="${esc(label)}" title="${esc(label)}"`);
const link=d=>`<a class="source" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${ic('external-link',16)} ${esc(d.source)}</a>`;
const group=(key,values,selected)=>`<div class="seg">${values.map(([k,t])=>btn(key+':'+k,t,'',`aria-pressed="${selected===k}"`)).join('')}</div>`;
const timed=m=>['秒','分钟'].includes(m.unit), loaded=m=>!timed(m)&&m.unit!=='自重',qty=m=>timed(m)?m.unit:'次';
const SET_TYPES=[['working','正式组'],['warmup','热身组'],['assistance','辅助组']];
const stepType=s=>s?.setType||(s?.phase==='热身'?'warmup':s?.phase==='力量'?'working':s?.phase==='整理'?'cooldown':'cardio');
const stepTypeLabel=s=>(SET_TYPES.find(([id])=>id===stepType(s))||['','有氧/整理'])[1];
const stepGroup=s=>typeof s?.group==='string'?s.group.trim().toUpperCase():'';
const prescription=s=>`${s.sets>1?s.sets+' 组 × ':''}${s.target} ${qty(move(s.id))}`;
const logLabel=r=>`${r.kg!=null?(r.id==='fly'?'单侧配重':move(r.id).unit)+' '+r.kg+' kg × ':''}${['dbrow','kickback'].includes(r.id)?'每侧 ':''}${r.count} ${qty(move(r.id))}${r.rpe!=null?' · RPE '+r.rpe:''}`;
const valid=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
let db=defaults(), storageError=false, toastTimer,editor,screen='home',filter='全部',query='',inspectId='',focusBack,plannerDraft=null;
let hydrating=true,dirtyBeforeHydrate=false,knowledgeReady=false,knowledgeLoading=null,nutritionLoading=null;
try{const raw=localStorage.getItem(storeKey);if(raw){const old=JSON.parse(raw);if(!validate(old))throw Error('format');db=old}}catch(e){storageError=true}
function normalizeState(state){
  if(!Array.isArray(state.templates))state.templates=[];
  if(typeof state.activeTemplate!=='string')state.activeTemplate=null;
  if(state.weekPlan&&!Array.isArray(state.weekPlan.sessions))state.weekPlan=null;
  if(!state.safety||typeof state.safety!=='object')state.safety={cleared:false,checkedAt:0};
  if(typeof state.safety.cleared!=='boolean')state.safety.cleared=false;
  if(!Number.isFinite(state.safety.checkedAt)||state.safety.checkedAt<0)state.safety.checkedAt=0;
  if(state.safety.cleared&&!state.safety.checkedAt)state.safety={cleared:false,checkedAt:0};
  if(!state.nutrition||typeof state.nutrition!=='object')state.nutrition={targets:{kcal:0,protein:0,carbs:0,fat:0},logs:[]};
  if(!state.nutrition.targets||typeof state.nutrition.targets!=='object')state.nutrition.targets={kcal:0,protein:0,carbs:0,fat:0};
  for(const field of ['kcal','protein','carbs','fat'])if(!Number.isFinite(state.nutrition.targets[field]))state.nutrition.targets[field]=0;
  if(!Array.isArray(state.nutrition.logs))state.nutrition.logs=[];
  const normalizeStep=s=>{
    if(!s||typeof s!=='object')return;
    if(typeof s.group!=='string')s.group='';
    if(typeof s.setType!=='string')s.setType=stepType(s);
  };
  for(const list of Object.values(state.edits||{}))if(Array.isArray(list))list.forEach(normalizeStep);
  for(const template of state.templates)if(Array.isArray(template.steps))template.steps.forEach(normalizeStep);
  for(const session of [...(state.history||[]),...(state.session?[state.session]:[])]){
    if(Array.isArray(session.steps))session.steps.forEach(normalizeStep);
  }
  return state;
}
normalizeState(db);
function canonicalizeMoveIds(state){
  const aliases=window.MOVE_ALIASES||{};let changed=false;
  const canonical=id=>aliases[id]||id;
  const steps=list=>{if(!Array.isArray(list))return;for(const item of list)if(item?.id&&canonical(item.id)!==item.id){item.id=canonical(item.id);changed=true}};
  for(const value of Object.values(state.edits||{}))steps(value);
  for(const template of state.templates||[])steps(template.steps);
  for(const session of [...(state.history||[]),...(state.session?[state.session]:[])]){
    steps(session.steps);
    for(const log of session.logs||[])if(log?.id&&canonical(log.id)!==log.id){log.id=canonical(log.id);changed=true}
  }
  const before=state.favorites||[],favorites=[...new Set(before.map(canonical))];
  if(favorites.length!==before.length||favorites.some((id,i)=>id!==before[i])){state.favorites=favorites;changed=true}
  for(const key of ['notes','skills']){
    const values=state[key]||{};
    for(const id of Object.keys(values))if(canonical(id)!==id){const target=canonical(id);if(!(target in values))values[target]=values[id];delete values[id];changed=true}
  }
  return changed;
}
let migrationDirty=canonicalizeMoveIds(db);
const loadScript=src=>new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.appendChild(script)});
async function ensureNutrition(){
  if(Array.isArray(window.NUTRITION))return;
  if(nutritionLoading)return nutritionLoading;
  nutritionLoading=loadScript('./nutrition.js').finally(()=>{nutritionLoading=null});
  return nutritionLoading;
}
async function ensureKnowledge(){
  if(knowledgeReady)return;
  if(knowledgeLoading)return knowledgeLoading;
  knowledgeLoading=(async()=>{
    await loadScript('./extra-knowledge.js');
    await ensureNutrition();
    const base=Array.isArray(window.KNOWLEDGE)?window.KNOWLEDGE:[];
    const extra=Array.isArray(window.EXTRA_KNOWLEDGE)?window.EXTRA_KNOWLEDGE:[];
    window.KNOWLEDGE=[...base,...extra];
    if(window.LIBRARY_STATS){window.LIBRARY_STATS.supplementalKnowledge=extra.length;window.LIBRARY_STATS.curatedKnowledge=base.length}
    knowledgeReady=true;
  })().catch(error=>{knowledgeLoading=null;throw error});
  return knowledgeLoading;
}
function toast(text){const t=$('#toast');t.hidden=false;t.textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3200)}
function save(){
  if(storageError){toast('本机存储异常，更改仅在当前页面生效');return false}
  try{localStorage.setItem(storeKey,JSON.stringify(db));window.LiftdayStore?.save(db);if(hydrating)dirtyBeforeHydrate=true;return true}catch{toast('保存失败，请导出备份并检查存储空间');return false}
}
const currentTemplate=()=>db.activeTemplate?db.templates.find(t=>t.id===db.activeTemplate):null;
const planKey=()=>db.plan+'-'+db.minutes, steps=()=>currentTemplate()?.steps||db.edits[planKey()]||course(db.plan).variants[db.minutes];
const mark=`<svg width="32" height="26" viewBox="0 0 38 26" aria-hidden="true"><path fill="currentColor" d="M0 24 10 2h7L7 24zm11 0L21 2h7L18 24zm11 0 7-15h7l-7 15z"/></svg>`;
function nav(){
  const tabs=[['home','house','今天'],['moves','dumbbell','动作库'],['learn','book-open','知识库'],['history','chart-no-axes-column-increasing','进度']];
  topbar.innerHTML=`<div class="shell bar">${btn('nav:home',`${mark}<b>练刻</b><span>LIFT DAY</span>`,'brand')}<nav>${tabs.map(([a,i,t])=>btn('nav:'+a,ic(i,21)+t,'',screen===a||a==='home'&&screen==='train'?'aria-current="page"':'')).join('')}</nav><div class="row">${db.session&&screen!=='train'&&screen!=='home'?btn('resume',ic('play',15)+'继续训练','small resume'):''}${ib('settings','settings','设置与数据','icon gear')}</div></div>`;
  document.body.classList.toggle('training',screen==='train')
}
function render(toTop=false){
  nav();
  if(screen==='home')home();
  if(screen==='train')train();
  if(['moves','learn'].includes(screen))library();
  if(screen==='history')historyView();
  if(storageError)app.insertAdjacentHTML('afterbegin','<div class="warning">无法读取本地数据。请检查设备存储并恢复备份。</div>');
  if(toTop)window.scrollTo(0,0);
  tick();
}
async function go(where){
  shut();
  try{
    if(where==='learn')await ensureKnowledge();
    else if(where==='history')await ensureNutrition();
  }catch{toast(where==='learn'?'知识库补充内容加载失败，请联网后重试':'食物参考数据加载失败，请联网后重试')}
  screen=where;filter='全部';query='';render(true)
}
function modal(title,content,wide=false){
  if(!layer.innerHTML)focusBack=document.activeElement;
  layer.innerHTML=`<div class="backdrop"><section class="sheet ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheetTop"><h2>${esc(title)}</h2>${ib('close','x','关闭')}</div><div class="inside">${content}</div></section></div>`;
  document.body.classList.add('locked');topbar.inert=app.inert=true;$('.sheetTop button').focus({preventScroll:true})
}
function shut(){if(!layer.innerHTML)return;layer.innerHTML='';document.body.classList.remove('locked');topbar.inert=app.inert=false;if(focusBack?.isConnected)focusBack.focus({preventScroll:true})}
function weekSessionForDate(date=new Date()){
  const sessions=db.weekPlan?.sessions;
  return window.LiftdayPlanner?.sessionForDate(sessions,date)||null;
}
function weekSessionIndex(session){return session&&db.weekPlan?.sessions?db.weekPlan.sessions.indexOf(session):-1}
function syncWeekPlanCourse(){
  const session=weekSessionForDate();
  if(!session||db.session)return session;
  const today=key(new Date());
  if(db.weekPlan.activeDate!==today){
    db.weekPlan.activeDate=today;
    db.plan=session.planId;
    db.minutes=session.minutes;
    db.activeTemplate=null;
    save();
  }
  return session;
}
function weekCard(){
  const now=new Date(),date=new Date();date.setHours(0,0,0,0);date.setDate(date.getDate()-(date.getDay()+6)%7);
  const days=Array.from({length:7},(_,i)=>{let d=new Date(date);d.setDate(d.getDate()+i);return d});
  const entries=db.history.filter(h=>days.some(d=>key(d)===key(new Date(h.end))));
  const weeklyPlan=db.weekPlan?.sessions?.length?`<div class="weekPlan"><div class="split"><b>本周计划</b>${btn('planner:open','调整','linkbtn')}</div><div class="weekPlanRows">${db.weekPlan.sessions.map(session=>{const plannedDay=days.find(day=>'周'+locales[day.getDay()]===session.day),plannedDone=plannedDay&&entries.some(h=>key(new Date(h.end))===key(plannedDay)),isToday=plannedDay&&key(plannedDay)===key(now);return `<span class="${isToday?'todayPlan':''}">${esc(session.day)} · ${esc(session.name)} · ${session.minutes} 分钟${plannedDone?' · 已完成':''}</span>`}).join('')}</div></div>`:'';
  return `<section class="panel week"><div class="split"><h2>本周训练</h2>${screen==='history'?`<span class="muted">${date.getMonth()+1}/${date.getDate()} – ${days[6].getMonth()+1}/${days[6].getDate()}</span>`:btn('nav:history','查看记录','linkbtn')}</div><div class="weekdays">${days.map(d=>{const done=entries.some(h=>key(new Date(h.end))===key(d)),today=key(d)===key(now);return `<div class="${today?'today ':''}${done?'checked':''}"><span>${locales[d.getDay()]}</span><b aria-label="${fmt(+d)}${done?' 已训练':''}">${done?ic('check',16):d.getDate()}</b></div>`}).join('')}</div><div class="stats">${[['训练次数',entries.length,'次'],['训练时长',Math.round(entries.reduce((n,h)=>n+h.elapsed,0)/60000),'分钟'],['力量组数',entries.flatMap(h=>h.logs).filter(l=>!l.skip&&move(l.id).unit!=='分钟').length,'组']].map(([t,n,u])=>`<div><div class="metric">${n}<small>${u}</small></div><div class="muted">${t}</div></div>`).join('')}</div>${weeklyPlan}</section>`
}
function articleFeature(){
  const d=new Date(),item=KNOWLEDGE[(d.getDate()+d.getMonth()*31)%KNOWLEDGE.length];
  return `<section class="panel read"><div class="split"><h2>每日一读</h2>${btn('nav:learn','全部知识','linkbtn')}</div>${btn('read:'+item.id,`<div class="pic"><span>${esc(item.category)}</span></div><h3>${esc(item.title)}</h3><div class="clamp">${esc(item.answer)}</div>`,'feature')}</section>`
}
const heading=(title,aside='')=>`<div class="split heading"><h1>${title}</h1>${aside}</div>`;
const thumb=id=>`<div class="thumb">${pose(id,1)}</div>`;
const isFav=id=>db.favorites.includes(id);
function fav(id){return ib('fav:'+id,'bookmark',isFav(id)?'取消收藏':'收藏','icon fav '+(isFav(id)?'on':''))}
function home(){
  const todaySession=syncWeekPlanCourse();
  const restDay=Boolean(db.weekPlan?.sessions?.length&&!todaySession);
  const nextSession=restDay?db.weekPlan.sessions.find(session=>{
    const currentIndex=(new Date().getDay()+6)%7,sessionIndex=['周一','周二','周三','周四','周五','周六','周日'].indexOf(session.day);
    return sessionIndex>currentIndex
  })||db.weekPlan.sessions[0]:null;
  const p=course(db.plan), list=steps(), t=db.session, template=currentTemplate();
  const displayPlan=template?{...p,name:template.name,tag:'自定义模板',desc:'按你的训练习惯保存的动作安排'}:p;
  const planIndex=weekSessionIndex(todaySession);
  const planDateNote=todaySession?`本周计划第 ${planIndex+1} 天`:(db.weekPlan?.sessions?.length?'本周计划 · 休息日':'');
  const hero=restDay?`<div class="hero restHero"><div class="kicker"><i></i>计划内恢复</div><h2>今天安排休息</h2><div class="facts"><span>${ic('calendar-days',17)}下一训练日：${esc(nextSession?.day||'—')}</span></div><div class="heroActions">${btn('plans',ic('repeat-2',17)+'开始自由训练','primary lime')}${btn('planner:open',ic('calendar-days',17)+'查看计划','ghost white')}</div></div>`:`<div class="hero"><div class="photo" style="background-image:url(./assets/${p.id}.webp)"></div><div class="veil"></div>
  <div class="kicker"><i></i>${displayPlan.tag}${template?'':(db.edits[planKey()]?' · 已调整':'')}</div>
  <h2>${esc(displayPlan.name)}</h2><div class="facts"><span>${ic('clock-3',17)}约 ${db.minutes} 分钟</span><span>${ic('list-checks',18)}${list.length} 项训练</span></div>
  <div class="heroActions">${btn(t?'resume':'start',ic('play',18)+(t?'继续训练':'开始训练'),'primary lime')}${btn('plans',ic('repeat-2',17)+'换课','ghost white')}</div></div>`;
  const workout=restDay?`<section class="panel workout"><h2>今天没有排定训练</h2><p class="muted">恢复日不会自动加载上一节课程。你可以休息，也可以从“开始自由训练”选择其他课程。</p>${btn('planner:open',ic('calendar-days',16)+'调整本周计划','secondary full')}</section>`:`<section class="panel workout"><div class="split"><h2>训练安排</h2>${btn('edit',ic('sliders-horizontal',16)+'调整动作','linkbtn')}</div>
  ${template?`<div class="duration"><span>模板动作可继续调整</span>${btn('template:manage',ic('layers',16)+'管理模板','linkbtn')}</div>`:`<div class="duration"><span>可用时间</span>${group('duration',[30,45,60].map(n=>[n,n+' 分钟']),db.minutes)}</div>`}
  ${list.map(s=>btn('detail:'+s.id,`${thumb(s.id)}<div class="grow"><h3>${move(s.id).name}</h3><span class="muted">${s.phase} · ${move(s.id).muscle}${s.rest?' · 休息 '+s.rest+' 秒':''}</span><div class="moveLabels homeLabels">${moveLabelMarkup(move(s.id),true)}</div></div><span class="rx">${prescription(s)}</span>${ic('chevron-right',17)}`,'exercise')).join('')}
  <div class="guide">${ic('info',17)}<div>${esc(PLAN_GUIDE.text)} ${btn('guide','课程依据','inline')}</div></div></section>`;
  const rmLauncher=`<section class="panel rmLauncher homeRmLauncher"><div><span class="eyebrow">训练工具</span><h2>1RM / 次数换算器</h2><p>输入一次训练的重量和次数，快速估算 1RM 与目标训练重量。</p></div>${btn('prog:rmCalculator',ic('ruler',19)+'打开计算器','primary')}</section>`;
  app.innerHTML=heading('今日训练',`<span class="date">${ic('calendar-days',18)}${fmt(Date.now())}${planDateNote?` · ${esc(planDateNote)}`:''}</span>`)+`<div class="columns"><div class="left">${t?`<div class="notice split"><span>进行中 · ${esc(t.name)}</span>${btn('resume','回到跟练','linkbtn')}</div>`:''}${todaySession?`<div class="notice split"><span>今天安排：${esc(todaySession.name)} · ${todaySession.minutes} 分钟</span>${btn('planner:open','查看周计划','linkbtn')}</div>`:''}${hero}${rmLauncher}${workout}</div><aside>${weekCard()}${articleFeature()}</aside></div>`;
}
function choosePlan(){
  const active=db.activeTemplate;
  const templates=db.templates||[];
  const templateRows=templates.length?templates.map(t=>{const formal=t.steps.filter(s=>s.phase==='力量'&&stepType(s)!=='warmup'),muscles=[...new Set(formal.map(s=>move(s.id).muscle))].slice(0,4).join(' · ');return `<div class="templateRow ${active===t.id?'selected':''}"><button type="button" class="templateMain" data-a="template:use:${t.id}"><span class="grow"><b>${esc(t.name)}</b><small>${t.steps.length} 个动作 · ${t.steps.reduce((n,s)=>n+s.sets,0)} 组${muscles?' · '+esc(muscles):''}</small></span>${active===t.id?ic('circle-check'):''}</button><div class="templateActions">${ib('template:edit:'+t.id,'pencil','编辑模板')}${ib('template:copy:'+t.id,'copy','复制模板')}${ib('template:delete:'+t.id,'trash-2','删除模板')}</div></div>`}).join(''):`<p class="muted">还没有自定义模板。你可以从今天的训练安排开始创建。</p>`;
  modal('选择课程',`<p class="muted">每套都可选 30、45 或 60 分钟，也能自定义内容。</p>${btn('planner:open',ic('calendar-days',17)+'生成一周计划','secondary full')}<div class="rule"></div>`+PLANS.map(p=>btn('plan:'+p.id,`<img alt="" src="./assets/${p.id}.webp"><div class="grow"><h3>${p.name}</h3><p>${p.desc}</p></div>${!active&&db.plan===p.id?ic('circle-check'):''}`,'choice '+(!active&&db.plan===p.id?'selected':''))).join('')+`<div class="rule"></div><div class="split"><h3>我的训练模板</h3>${btn('template:new',ic('plus',17)+'新建','linkbtn')}</div>${templateRows}<p class="muted">切换课程或模板不会改动正在进行的训练。</p>`)
}
function plannerOpen(){
  const planner=window.LiftdayPlanner;if(!planner)return toast('计划生成器尚未加载');
  const savedInput=db.weekPlan?.input||{};
  const input=planner.normalizeInput({goal:savedInput.goal||'health',frequency:Number(savedInput.frequency)||3,minutes:Number(savedInput.minutes)||45,experience:savedInput.experience||'beginner'});
  modal('生成一周计划',`<p class="muted">先生成一份可调整的周计划预览。它会组合现有课程，不会自动替代已保存的训练记录。</p><div class="plannerForm">
  <label>训练目标<select id="planner-goal">${Object.entries(planner.goalLabels).map(([id,label])=>`<option value="${id}" ${input.goal===id?'selected':''}>${label}</option>`).join('')}</select></label>
  <label>每周训练天数<select id="planner-frequency">${[2,3,4].map(n=>`<option value="${n}" ${Number(input.frequency)===n?'selected':''}>${n} 天</option>`).join('')}</select></label>
  <label>每次可用时长<select id="planner-minutes">${[30,45,60].map(n=>`<option value="${n}" ${Number(input.minutes)===n?'selected':''}>${n} 分钟</option>`).join('')}</select></label>
  <label>训练经验<select id="planner-experience">${Object.entries(planner.experienceLabels).map(([id,label])=>`<option value="${id}" ${input.experience===id?'selected':''}>${label}</option>`).join('')}</select></label>
  ${btn('planner:generate','生成预览','primary full')}${btn('close','取消','secondary full')}</div>`,true)
}
function plannerGenerate(){
  if(!window.LiftdayPlanner)return toast('计划生成器尚未加载');
  plannerDraft=window.LiftdayPlanner.generate({goal:$('#planner-goal')?.value,frequency:$('#planner-frequency')?.value,minutes:$('#planner-minutes')?.value,experience:$('#planner-experience')?.value});
  plannerPreview(plannerDraft)
}
function plannerPreview(plan){
  if(!plan?.sessions?.length)return toast('暂时无法生成计划');
  const rules=plan.rules?.length?`<p class="plannerRules">依据：${plan.rules.map(rule=>`${esc(rule.name)}（${esc(rule.status)}）`).join(' · ')}</p>`:'';
  const warnings=plan.warnings?.length?`<div class="plannerWarnings"><b>生成提示</b><ul>${plan.warnings.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></div>`:'';
  const sessions=plan.sessions.map(session=>`<div class="plannerSession"><div class="split"><b>${esc(session.day)} · ${esc(session.name)}</b><span>${session.minutes} 分钟</span></div><p>${esc(session.tag||'综合训练')} · ${session.steps.length} 项动作 · ${session.steps.reduce((total,step)=>total+(Number(step.sets)||0),0)} 组</p><small>${session.steps.filter(step=>step.phase==='力量').slice(0,4).map(step=>move(step.id)?.name||step.id).join(' · ')}</small></div>`).join('');
  modal('一周计划预览',`<p class="muted">目标：${esc(window.LiftdayPlanner.goalLabels[plan.input.goal])} · ${plan.input.frequency} 天/周 · ${plan.input.minutes} 分钟/次 · ${esc(window.LiftdayPlanner.experienceLabels[plan.input.experience])}</p>${warnings}${sessions}${rules}<p class="caption">保存后首页会按星期显示当天安排；休息日会明确标为恢复日。训练记录不会被改动。</p>${btn('planner:save','保存一周计划','primary full')}${btn('planner:back','返回调整','secondary full')}`,true)
}
function plannerSave(){
  if(!plannerDraft?.sessions?.length)return;
  db.weekPlan=copy(plannerDraft);db.weekPlan.activeDate='';db.plan=plannerDraft.sessions[0].planId;db.minutes=plannerDraft.input.minutes;db.activeTemplate=null;
  const ok=save();plannerDraft=null;shut();home();if(ok)toast('一周计划已保存，今日安排已按星期更新')
}
let templateEditingId='';
function templateNew(){
  modal('新建训练模板',`<p class="muted">先给模板起个名字，再从当前训练安排开始编辑。</p><label>模板名称<input id="template-name" type="text" maxlength="40" value="${esc(currentTemplate()?.name||course(db.plan).name+' 模板')}" placeholder="例如：周一上肢力量" required></label><div class="footerActions">${btn('template:create','创建并编辑','primary full')}${btn('close','取消','secondary full')}</div>`)
}
function templateCreate(){
  const input=$('#template-name');if(!input||!input.reportValidity())return;
  if(db.templates.length>=50)return toast('最多可以保存 50 个训练模板');
  const name=input.value.trim();if(!name)return;
  const id='tpl-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  db.templates.push({id,name,steps:copy(steps())});db.activeTemplate=id;templateEditingId=id;editor=copy(db.templates.at(-1).steps);save();editView();
}
function templateEdit(id){
  const t=db.templates.find(x=>x.id===id);if(!t)return;templateEditingId=id;editor=copy(t.steps);editView();
}
function templateUse(id){
  if(!db.templates.some(x=>x.id===id))return;db.activeTemplate=id;save();shut();home();toast('已应用训练模板');
}
function templateCopy(id){
  const t=db.templates.find(x=>x.id===id);if(!t)return;
  if(db.templates.length>=50)return toast('最多可以保存 50 个训练模板');
  const copyId='tpl-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  db.templates.push({id:copyId,name:t.name.slice(0,37)+' 副本',steps:copy(t.steps)});save();choosePlan();toast('已复制训练模板');
}
function templateDelete(id){
  const t=db.templates.find(x=>x.id===id);if(!t)return;
  modal('删除训练模板',`<p>确定删除「${esc(t.name)}」吗？已保存的训练记录不会受影响。</p>${btn('template:confirm-delete:'+id,'确认删除','linkbtn red full')}${btn('close','取消','secondary full')}`)
}
function templateConfirmDelete(id){
  const index=db.templates.findIndex(x=>x.id===id);if(index<0)return;db.templates.splice(index,1);if(db.activeTemplate===id)db.activeTemplate=null;if(templateEditingId===id)templateEditingId='';save();choosePlan();toast('已删除训练模板');
}
function evidenceRuleCard(rule){
  const statusLabel={ready:'可用',guarded:'谨慎使用',candidate:'候选/待复核',heuristic:'产品启发式',needs_review:'待复核'}[rule.status]||rule.status;
  const sourceText=(rule.sourceLocations||[]).map(item=>{
    const source=window.EVIDENCE_SOURCE_BY_ID?.[item.sourceId];
    return source?`<li><b>${esc(source.title)}</b> · ${esc(item.locator||'')}</li>`:'';
  }).join('');
  const auto=rule.automation?.eligible===true?'可用于限定的自动建议':'只展示依据与边界';
  return `<details class="evidenceRuleCard"><summary><b>${esc(rule.name)}</b><span class="evidenceStatus ${esc(rule.status)}">${statusLabel}</span></summary><div class="evidenceRuleBody"><p><b>适用人群：</b>${esc(rule.population)}</p><p><b>用途：</b>${esc(rule.goal)}</p><p><b>自动化：</b>${auto}。${rule.automation?.requiresUserConfirmation?'需要用户确认后才应用。':''}</p><p><b>限制：</b>${esc(rule.limitations||rule.notes||'')}</p><p><b>功能影响：</b>${esc((rule.featuresAffected||[]).join('；'))}</p><p><b>复核：</b>${esc(rule.reviewedAt||'—')}；下次提醒 ${esc(rule.reviewDueAt||'—')}</p>${sourceText?`<div><b>来源定位：</b><ul>${sourceText}</ul></div>`:''}</div></details>`;
}
function guide(){
  const sources=(PLAN_GUIDE.evidenceSources||[]).map(id=>window.EVIDENCE_SOURCE_BY_ID?.[id]).filter(Boolean);
  const rules=(PLAN_GUIDE.evidenceRules||[]).map(id=>window.evidenceRule?.(id)).filter(Boolean);
  const allRules=(window.EVIDENCE_RULES||[]).filter(rule=>['training','hypertrophy','assessment','activity','implementation'].includes(rule.module));
  const evidence=sources.length?`<h3>课程主要来源</h3><ul>${sources.map(source=>`<li>${esc(source.title)} · ${esc(source.year)}</li>`).join('')}</ul>`:'';
  modal('课程依据',`<p>${esc(PLAN_GUIDE.text)}</p><p>建议会标明适用人群、来源定位、证据状态、限制条件和复核日期。只有标记为“可用于限定的自动建议”的规则会被计算逻辑读取；谨慎或待复核规则只用于解释边界。</p>${evidence}<h3>规则索引</h3><div class="evidenceRuleList">${allRules.map(evidenceRuleCard).join('')}</div>${[PLAN_GUIDE,...PLAN_GUIDE.references].map(link).join('')}`)
}
function chooseMoves(mode,index){
  const cur=mode==='swap'?activeStep():editor?.[index];
  let moves=mode==='swap'?move(cur.id).alts.map(move).filter(Boolean):MOVES;
  modal(mode==='swap'?'替换当前动作':mode==='add'?'添加动作':'更换动作',`<p class="muted">${mode==='swap'?'保留已完成的组数，只替换本项剩余部分。不同动作侧重和难度不同，请重新确认负荷。如有疼痛，请先停止训练。':'根据需要选一个动作，可继续调整组次。'}</p>`+moves.map(m=>btn('use:'+mode+':'+m.id+':'+(index??''),`${thumb(m.id)}<div class="grow"><h3>${m.name}</h3><p class="muted">${m.muscle} · ${m.equipment} · ${m.unit}</p></div>${ic('plus',18)}`,'exercise')).join('')+(mode!=='swap'?btn('editBack','返回编辑','secondary full'):''))
}
function newItem(id,base){
  const m=move(id),like=base&&qty(move(base.id))===qty(m);
  const phase=like?base.phase:m.unit==='分钟'?'有氧':'力量';
  const restRule=window.evidenceRuleForAutomation?.('RT_REST_INTERVAL_DEFAULT')?.value||{};
  const minRest=Number(restRule.min),maxRest=Number(restRule.max);
  const defaultRest=Number.isFinite(minRest)&&Number.isFinite(maxRest)?Math.round((minRest+maxRest)/2):90;
  return {id,sets:like?base.sets:timed(m)?1:2,target:like?base.target:m.unit==='秒'?20:m.unit==='分钟'?5:10,rest:like?base.rest:timed(m)?0:defaultRest,phase,setType:like?stepType(base):phase==='力量'?'working':phase==='有氧'?'cardio':phase==='热身'?'warmup':'cooldown',group:like?stepGroup(base):'',note:m.cue}
}
function numberInput(id,title,value,min,max,step=1){return `<label>${title}<input type="number" id="${id}" value="${value}" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" step="${step}" required></label>`}
function selectInput(id,title,value,options){return `<label>${title}<select id="${id}">${options.map(([key,label])=>`<option value="${esc(key)}" ${value===key?'selected':''}>${esc(label)}</option>`).join('')}</select></label>`}
function templateCheckMarkup(list){
  const warnings=[],formal=list.filter(s=>s.phase==='力量'&&stepType(s)!=='warmup');
  const guardRule=window.evidenceRule?.('APP_TEMPLATE_GUARDS')?.value||{};
  const maxFormalSets=Number.isFinite(Number(guardRule.maxFormalSetsPerSession))?Number(guardRule.maxFormalSetsPerSession):30;
  const maxSetsPerMuscle=Number.isFinite(Number(guardRule.maxSetsPerMusclePerSession))?Number(guardRule.maxSetsPerMusclePerSession):12;
  const formalSets=formal.reduce((n,s)=>n+(Number(s.sets)||0),0);
  const muscleSummary=[...formal.reduce((map,s)=>map.set(move(s.id).muscle,(map.get(move(s.id).muscle)||0)+s.sets),new Map())].sort((a,b)=>b[1]-a[1]).map(([muscle,total])=>`${muscle} ${total}组`).join(' · ');
  if(!formal.length)warnings.push('还没有正式力量组，保存后计划达成率不会反映力量训练。');
  if(formalSets>maxFormalSets)warnings.push(`正式力量组共 ${formalSets} 组，超过模板检查提示值 ${maxFormalSets} 组，单次训练可能过长。`);
  const groups=new Map();
  list.forEach(s=>{const g=stepGroup(s);if(g){const row=groups.get(g)||[];row.push(s);groups.set(g,row)}});
  for(const [grouped,items] of groups){
    if(items.length<2)warnings.push(`超级组 ${grouped} 只有一个动作，建议清除标记或再加入一个动作。`);
    const setCounts=new Set(items.map(s=>s.sets));
    if(setCounts.size>1)warnings.push(`超级组 ${grouped} 的组数不同，跟练会以轮次较少的动作优先结束。`);
  }
  const muscles=new Map();formal.forEach(s=>muscles.set(move(s.id).muscle,(muscles.get(move(s.id).muscle)||0)+s.sets));
  for(const [muscle,total] of muscles)if(total>maxSetsPerMuscle)warnings.push(`${muscle} 已安排 ${total} 组，超过模板检查提示值 ${maxSetsPerMuscle} 组，注意恢复时间。`);
  return `<div id="template-check" class="templateCheck ${warnings.length?'hasWarnings':''}"><b>${warnings.length?'保存前请确认':'模板检查通过'}</b><span>正式力量组：${formalSets} 组${muscleSummary?' · '+esc(muscleSummary):''}</span>${warnings.length?`<ul>${warnings.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<span>正式组、热身组与超级组标记清晰。</span>'}</div>`;
}
function editView(scroll=0){
  const editingTemplate=db.templates.find(t=>t.id===templateEditingId);
  modal(editingTemplate?'编辑训练模板':'调整训练安排',`${editingTemplate?`<label>模板名称<input id="template-name-edit" type="text" maxlength="40" value="${esc(editingTemplate.name)}" required></label>`:`<p class="muted">仅更改「${course(db.plan).name}」${db.minutes} 分钟版。可用上下按钮排序。</p>`}<p class="muted">可用上下按钮排序；每个动作都能设置组数、目标次数和组间休息。</p>
  <form id="editForm">${editor.map((s,i)=>`<div class="editStep"><div class="split"><h3>${i+1}. ${move(s.id).name}</h3><div class="row tight">${i?ib('arrange:up:'+i,'chevron-up','上移'):''}${i<editor.length-1?ib('arrange:down:'+i,'chevron-down','下移'):''}${ib('choose:'+i,'repeat-2','换动作')}${editor.length>1?ib('arrange:remove:'+i,'trash-2','移除动作'):''}</div></div><div class="inputs inputsPlan">${numberInput('sets'+i,'组数',s.sets,1,20)}${numberInput('target'+i,'每组'+qty(move(s.id)),s.target,1,3600)}${numberInput('rest'+i,'休息（秒）',s.rest,0,1800)}${selectInput('type'+i,'组别',stepType(s),SET_TYPES.concat([['cardio','有氧'],['cooldown','整理']]))}${selectInput('group'+i,'超级组',stepGroup(s),[['','单项'],['A','A 组'],['B','B 组'],['C','C 组'],['D','D 组']])}</div></div>`).join('')}
  ${editor.length<40?btn('add',ic('plus',17)+'添加动作','secondary full'):''}
  ${templateCheckMarkup(editor)}
  <div class="footerActions">${btn('defaultPlan',editingTemplate?'导入当前课程动作':'恢复默认','linkbtn')}${btn('savePlan',editingTemplate?'保存模板':'保存安排','primary')}</div></form>`,true);
  $('.sheet').scrollTop=scroll;
}
function readEditor(){
  const form=$('#editForm');if(!form.reportValidity())return false;
  editor.forEach((s,i)=>{for(const k of ['sets','target','rest'])s[k]=form.querySelector('#'+k+i).valueAsNumber;s.setType=form.querySelector('#type'+i).value;s.group=form.querySelector('#group'+i).value});return true
}


let offlineReady=false,previewScroll=0,waitingUpdate=false;
function settings(){
  const safetyText=db.safety?.cleared&&db.safety.checkedAt?`已完成训练前自查（${fmt(db.safety.checkedAt,false)}）`:'尚未完成训练前自查';
  modal('设置与数据',`<div class="settingHead"><img src="./assets/icon-180.png" alt="" width="56" height="56"><div><h3>练刻 · LIFT DAY</h3><span class="muted" id="status">${cacheText()}</span></div></div>
    <h3>安装到 iPhone</h3><p>用 Safari 打开本站，轻点「分享」再选「添加到主屏幕」。如有「作为网页 App 打开」，请将它开启。首次从桌面打开时保持联网，等到上方显示“离线内容已就绪”。</p>
    <div class="rule"></div><h3>备份与恢复</h3><p>记录仅保存在当前浏览器或已安装的 App 中。换设备、清理网站数据、删除图标或从浏览器切到桌面版前请导出备份。备份包含你的个人记录，请妥善保管。</p>
    ${btn('export',ic('download',18)+'导出 JSON 备份','primary full')}${btn('import',ic('upload',18)+'从备份恢复','secondary full')}
    <div class="rule"></div><h3>内容与安全</h3><p>课程供健康成年人参考。图示为简化动作，请先核对器械型号与现场说明。若有伤病或拿不准动作，请咨询专业人员。如感到胸痛、头晕或其他不适，请立即停止训练并按需就医。</p><div class="safetyStatus"><span>${esc(safetyText)}</span>${btn('safety:reset','重新自查','linkbtn')}</div>
    ${btn('guide','课程依据与参考资料','linkbtn')}<p class="caption">动作库含 146 个去重动作，其中 121 个 CC0-1.0 补充动作完成来源映射；118 个显示同名真人首帧，3 个已确认错配的封面和视频停用并显示待补状态。13 个精编动作已接入严格同动作视频，另有 9 个精编动作已补严格匹配真人封面但暂未内置视频，剩余 3 个精编动作仍显示“真人封面待补”，不使用近似动画冒充。视频只在动作详情中加载，不进入离线缓存。知识库含研究速读和 USDA SR Legacy 2018 食物参考，进度页还可以记录每日饮食并按热量、蛋白质、碳水和脂肪目标查看当天汇总。营养数据仅作通用参考，不是医疗或个体化处方。</p><p class="caption">动作封面优先使用已核验的同动作真人素材；只有图片的动作会标注“严格匹配真人封面”，来源页见动作详情和素材记录。已抽查发现错配时会停用素材。界面图标采用 Lucide。外部参考资料需联网查看。</p><p class="caption">应用会在联网时检查更新，新版可在这里立即切换。</p>${btn(waitingUpdate?'applyUpdate':'checkUpdate',ic(waitingUpdate?'download':'refresh-cw',16)+(waitingUpdate?'立即更新':'检查更新'),'secondary full','id="updateAction"')}`)
}
function cacheText(){return waitingUpdate?'新版本已下载，点击“立即更新”即可切换':offlineReady?'离线内容已就绪':'离线内容尚未就绪，请保持联网'}
function showCache(){
  if($('#status'))$('#status').textContent=cacheText();
  const action=$('#updateAction');
  if(action){action.dataset.a=waitingUpdate?'applyUpdate':'checkUpdate';action.innerHTML=ic(waitingUpdate?'download':'refresh-cw',16)+(waitingUpdate?'立即更新':'检查更新')}
}
async function enableOffline(){
  if(!('serviceWorker' in navigator))return;
  try{
    const registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
    function watch(){
      const sw=registration.installing;
      sw?.addEventListener('statechange',()=>{if(sw.state==='installed'&&navigator.serviceWorker.controller){waitingUpdate=true;showCache()}})
    }
    watch();registration.addEventListener('updatefound',watch);
    waitingUpdate=!!registration.waiting;
    await navigator.serviceWorker.ready;offlineReady=true;showCache()
  }catch{offlineReady=false;showCache()}
}
async function checkUpdate(){
  try{const r=await navigator.serviceWorker.getRegistration();if(!r||!navigator.onLine)throw Error();await r.update();waitingUpdate=!!r.waiting;showCache();toast(waitingUpdate?'新版本已下载，点击“立即更新”切换':'已是最新版本')}catch{toast('暂时无法检查更新，请联网后重试')}
}
function applyUpdate(){
  navigator.serviceWorker.getRegistration().then(r=>{
    const waiting=r?.waiting;if(!waiting)return checkUpdate();
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
    waiting.postMessage({type:'SKIP_WAITING'});
  }).catch(()=>toast('更新失败，请重新打开应用'))
}
function toggleFav(id){
  const was=isFav(id);db.favorites=was?db.favorites.filter(x=>x!==id):[...db.favorites,id];save();
  if($('#results'))updateResults();
  const el=layer.querySelector('.fav');if(el)el.outerHTML=fav(id);
  toast(was?'已取消收藏':'已收藏')
}
function editArrange(mode,i){
  if(!readEditor())return;
  const scroll=$('.sheet').scrollTop;
  const row=editor.splice(i,1)[0];if(mode!=='remove')editor.splice(mode==='up'?i-1:i+1,0,row);
  editView(scroll)
}
function updateDraft(input){
  if(!db.session?.draft)return;
  const {id,value,valueAsNumber:n}=input;
  if(id==='rpe'){
    const selected=Number(value);
    if(value===''||(input.validity.valid&&Number.isInteger(selected)&&selected>=1&&selected<=10)){db.session.draft.rpe=value===''?'':selected;save()}
    return;
  }
  if(id==='cardio-intensity'){if(['','moderate','vigorous'].includes(value)){db.session.draft.cardioIntensity=value;save()}return;}
  if(id==='kg'&&value==='')db.session.draft.kg='';
  else if(input.validity.valid&&Number.isFinite(n))db.session.draft[id]=n;
  else return;
  save()
}
function chooseAlt(mode,id,index){
  if(mode==='swap'){
    const s=db.session,st=activeStep();if(!st)return;
    const updated=newItem(id,st);updated.sets=st.sets;updated.rest=st.rest;
    if(st.phase==='整理')updated.note='逐步放慢节奏，轻松完成整理。';
    if(st.phase==='热身')updated.note='先用低强度热身，逐渐进入状态。';
    s.steps[current(s)]=updated;
    initDraft();save();shut();train();toast('已更换动作，完成记录已保留');return
  }
  if(mode==='add')editor.push(newItem(id));else editor[index]=newItem(id,editor[index]);
  editView(mode==='add'?1e6:previewScroll)
}
function togglePause(s){
  if(!s.hold){s.hold=Date.now();if(s.timer){s.timer.autoResume=!!s.timer.end;freeze(s.timer)}}
  else{s.paused+=Math.max(0,Date.now()-s.hold);s.hold=null;if(s.timer?.autoResume){s.timer.end=Date.now()+s.timer.left;s.timer.autoResume=false}}
  save();train()
}
function applySuggestion(moveId,kg){
  const st=activeStep(),m=st&&move(st.id);
  const value=Number(kg);
  if(!st||!m||m.id!==moveId||!Number.isFinite(value)||value<=0)return toast('建议已失效，请重新查看当前动作');
  if(!db.session?.draft)return;
  db.session.draft.kg=value;save();train();toast('已将建议重量填入当前组，请确认后再记录');
}
function act(button){
  const [a,b,c,d]=button.dataset.a.split(':'),s=db.session;
  switch(a){
    case 'nav':return go(b);
    case 'resume':if($('#note'))noteSave();return go(s?'train':'home');
    case 'close':if($('#editForm'))templateEditingId='';return shut();
    case 'settings':return settings();
    case 'checkUpdate':return checkUpdate();
    case 'applyUpdate':return applyUpdate();
    case 'import':return $('#import').click();
    case 'export':return exportBackup();
    case 'restore':return confirmRestore();
    case 'prog':return progressAction(a,b,c);
    case 'plans':return choosePlan();
    case 'planner':
      if(b==='open')return plannerOpen();
      if(b==='generate')return plannerGenerate();
      if(b==='save')return plannerSave();
      if(b==='back')return plannerOpen();
      return;
    case 'safety':
      if(b==='confirm')return confirmSafetyScreen();
      if(b==='reset'){db.safety={cleared:false,checkedAt:0};save();return safetyScreen();}
      return;
    case 'plan':db.plan=b;db.activeTemplate=null;save();shut();return home();
    case 'duration':db.minutes=Number(b);save();return home();
    case 'template':
      if(b==='new')return templateNew();
      if(b==='create')return templateCreate();
      if(b==='manage')return choosePlan();
      if(b==='use')return templateUse(c);
      if(b==='edit')return templateEdit(c);
      if(b==='copy')return templateCopy(c);
      if(b==='delete')return templateDelete(c);
      if(b==='confirm-delete')return templateConfirmDelete(c);
      return;
    case 'guide':return guide();
    case 'detail':return detail(b);
    case 'feedback':return feedback(b);
    case 'feedbackSave':return saveFeedback(b);
    case 'feedbackCopy':return copyFeedback(b);
    case 'read':return article(b);
    case 'fav':return toggleFav(b);
    case 'skill':db.skills[inspectId]=b;button.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===button));save();if($('#results'))updateResults();return;
    case 'saveNote':{const ok=noteSave();shut();if(screen==='train')train();if(ok)toast('设置已保存');return}
    case 'single':noteSave();return begin(b);
    case 'filter':filter=b;button.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===button));return updateResults();
    case 'clear':filter='全部';query='';return library();
    case 'edit':templateEditingId='';editor=copy(steps());return editView();
    case 'editBack':return editView(previewScroll);
    case 'add':case 'choose':if(!readEditor())return;previewScroll=$('.sheet').scrollTop;return chooseMoves(a,Number(b));
    case 'arrange':return editArrange(b,Number(c));
    case 'savePlan':
      if(!readEditor())return;
      if(templateEditingId){
        const target=db.templates.find(t=>t.id===templateEditingId),name=$('#template-name-edit');
        if(!target||!name||!name.reportValidity())return;
        const clean=name.value.trim();if(!clean)return toast('请填写模板名称');
        target.name=clean;target.steps=copy(editor);db.activeTemplate=target.id;
        const ok=save();templateEditingId='';shut();home();if(ok)toast('训练模板已保存');return;
      }
      if(JSON.stringify(editor)===JSON.stringify(course(db.plan).variants[db.minutes]))delete db.edits[planKey()];
      else db.edits[planKey()]=copy(editor);
      {const ok=save();shut();home();if(ok)toast('训练安排已保存')}return;
    case 'defaultPlan':editor=copy(course(db.plan).variants[db.minutes]);editView();return toast('已恢复默认内容，保存后生效');
    case 'use':return chooseAlt(b,c,Number(d));
    case 'start':return begin();
    case 'swap':return chooseMoves('swap');
    case 'copyLast':{
      const st=activeStep();if(!st)return;
      const last=s.logs.slice().reverse().find(l=>!l.skip&&l.id===st.id)||previous(st.id);
      if(!last)return toast('还没有可复制的上一组');
      s.draft={kg:last.kg??'',count:last.count,rpe:last.rpe??''};save();train();toast('已复制上一组数据');return
    }
    case 'inc':case 'dec':{
      const input=$('#'+b);if(!input)return;
      input.value=+Math.max(+input.min,Math.min(+input.max,(input.valueAsNumber||0)+(a==='inc'?1:-1)*Number(input.dataset.step))).toFixed(3);
      return updateDraft(input)
    }
    case 'pause':case 'unpause':return togglePause(s);
    case 'timer':{
      if(!$('#count').reportValidity())return;
      const duration=$('#count').valueAsNumber*(move(activeStep().id).unit==='分钟'?60000:1000);
      s.timer={mode:'work',end:Date.now()+duration,left:0};break
    }
    case 'timerStop':s.timer=null;break;
    case 'timerToggle':if(!s.timer)return;if(s.timer.end)freeze(s.timer);else s.timer.end=Date.now()+s.timer.left;break;
    case 'more':if(!s.timer)return;s.timer.end?s.timer.end+=15000:s.timer.left+=15000;break;
    case 'undo':return undo();
    case 'skip':return commit(true);
    case 'log':return commit(false);
    case 'finish':return askEnd();
    case 'effort':s.feel=b;button.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===button));save();return;
    case 'suggestion':if(b==='apply')return applySuggestion(c,d);return;
    case 'saveSession':return finish();
    case 'discard':return modal('放弃本次训练？',`<p>本次未保存的训练记录将被清除。之前的历史记录不会改变。</p>${btn('confirmDiscard','确认放弃','secondary red full')}${btn('close','继续跟练','primary full')}`);
    case 'confirmDiscard':db.session=null;save();return go('home');
    default:return
  }
  save();train();tick()
}
document.addEventListener('click',e=>{
  if(e.target.classList.contains('backdrop'))return shut();
  const b=e.target.closest('button[data-a]');if(b&&b.isConnected)act(b)
});
document.addEventListener('input',e=>{
  if(e.target.id==='query'){query=e.target.value;updateResults()}
  else if(['kg','count'].includes(e.target.id))updateDraft(e.target)
  else if(e.target.id?.startsWith('rm-'))updateRmCalculator()
  else if(e.target.id==='food-grams')updateFoodCalc()
  else if(e.target.id==='nutrition-food-query'){const select=$('#nutrition-food');if(select){select.innerHTML=nutritionFoodOptions(e.target.value);updateNutritionPreview()}}
  else if(e.target.id==='nutrition-grams')updateNutritionPreview()
});
document.addEventListener('change',e=>{if(e.target.id==='rpe')updateDraft(e.target);if(e.target.id==='nutrition-food')updateNutritionPreview()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(screen==='home'&&!layer.innerHTML)home()}});
window.addEventListener('storage',e=>{if(e.key!==storeKey||!e.newValue)return;try{const newer=JSON.parse(e.newValue);if(validate(newer)){db=normalizeState(newer);migrationDirty=canonicalizeMoveIds(db);shut();render();if(migrationDirty)save()}}catch{}});
setupImport();render();setInterval(tick,500);enableOffline();
window.LiftdayStore?.load().then(restored=>{
  if(!hydrating||dirtyBeforeHydrate||!restored||!validate(restored))return;
  db=normalizeState(restored);migrationDirty=canonicalizeMoveIds(db);storageError=false;render();
}).catch(()=>{}).finally(()=>{hydrating=false;if(migrationDirty)save()});


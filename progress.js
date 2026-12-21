
// The progress screen only derives statistics from completed sessions.
// Session steps may repeat, or be substituted midway through a set.
'use strict';
let progressMoveID='',progressField='kg',progressLimit=6,nutritionDay='';
const progDate=(ts)=>new Date(ts).toLocaleDateString('zh-CN',{year:'numeric',month:'numeric',day:'numeric'});
const progTime=(ts)=>new Date(ts).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
const progDone=s=>s.logs.filter(l=>!l.skip);
const progDuration=ms=>{
  const seconds=Math.floor(ms/1000);
  return seconds<60?`${seconds} 秒`:`${Math.floor(seconds/60)} 分 ${seconds%60} 秒`;
};
const progBodyFields={kg:['体重','kg'],waist:['腰围','cm']};
const progStrengthLog=(session,log)=>session.steps?.[log.pos]?.phase==='力量'&&session.steps?.[log.pos]?.setType!=='warmup';
const progLoadedSet=l=>Number.isFinite(l?.kg)&&l.kg>0&&Number.isFinite(l?.count)&&l.count>0;
const progVolume=l=>progLoadedSet(l)?l.kg*l.count:0;
const progE1RM=l=>{
  if(!progLoadedSet(l)||l.count>30)return 0;
  const formula=window.evidenceRule?.('RT_E1RM_EPLEY')?.value?.formula;
  if(formula==='weight * (1 + reps / 30)')return l.kg*(1+l.count/30);
  return l.kg*(1+l.count/30);
};
const rmValue=(id,min,max)=>{
  const value=Number(document.querySelector('#'+id)?.value);
  return Number.isFinite(value)&&value>=min&&value<=max?value:null;
};
const rmRound=value=>Math.round(value*10)/10;
const rmWeightForReps=(oneRm,reps)=>oneRm/(1+reps/30);
const rmRepsForWeight=(oneRm,weight)=>30*(oneRm/weight-1);
function updateRmCalculator(){
  const output=document.querySelector('#rm-calculator-output');if(!output)return;
  const weight=rmValue('rm-weight',0.5,1000),reps=rmValue('rm-reps',1,30),oneRm=rmValue('rm-one-rm',0.5,1000),targetReps=rmValue('rm-target-reps',1,30);
  const estimate=weight&&reps?progE1RM({kg:weight,count:reps}):null;
  const sourceOneRm=oneRm||estimate;
  const targetWeight=sourceOneRm&&targetReps?rmWeightForReps(sourceOneRm,targetReps):null;
  const inverseReps=sourceOneRm&&weight?rmRepsForWeight(sourceOneRm,weight):null;
  const display=value=>Number.isFinite(value)?rmRound(value).toLocaleString('zh-CN',{maximumFractionDigits:1}):'—';
  const tableReps=[1,3,5,8,10,12];
  const table=sourceOneRm?`<div class="rmTable"><div class="rmTableRow rmTableHead"><b>次数</b><b>估算重量</b><b>约占 1RM</b></div>${tableReps.map(n=>`<div class="rmTableRow"><span>${n} 次</span><strong>${display(rmWeightForReps(sourceOneRm,n))} kg</strong><small>${Math.round(100/(1+n/30))}%</small></div>`).join('')}</div>`:'<p class="rmEmpty">填写当前重量+次数，或直接填写 1RM 后，这里会显示换算表。</p>';
  output.innerHTML=`<div class="rmResultGrid"><div><span>估算 1RM</span><strong>${display(estimate)}${estimate?' kg':''}</strong><small>当前重量 ×（1 + 次数 ÷ 30）</small></div><div><span>目标训练重量</span><strong>${display(targetWeight)}${targetWeight?' kg':''}</strong><small>${targetReps?`按 ${targetReps} 次换算`:'填写目标次数'}</small></div><div><span>按当前重量估算次数</span><strong>${inverseReps&&inverseReps>0&&inverseReps<=30?display(inverseReps):'—'}${inverseReps&&inverseReps>0&&inverseReps<=30?' 次':''}</strong><small>需要同时有重量和 1RM</small></div></div><h3 class="rmSubhead">按 1RM 换算常见次数</h3>${table}`;
}
function rmCalculatorModal(){
  const latest=db.history.flatMap(session=>(session.logs||[]).slice().reverse().map(log=>({session,log}))).find(({session,log})=>!log.skip&&progStrengthLog(session,log)&&progLoadedSet(log));
  const latestWeight=latest?.log?.kg??'',latestReps=latest?.log?.count??'',latestOneRm=latest?rmRound(progE1RM(latest.log)):'';
  const rule=window.evidenceRule?.('RT_E1RM_EPLEY');
  modal('1RM ↔ 次数换算器',`<p class="muted">用一次带重量和次数的训练记录估算 1RM，再按目标次数换算训练重量。结果用于同一动作、相近器械和相近动作标准下的趋势比较，不建议为了测算而直接尝试极限重量。</p><div class="rmForm"><div class="rmFormGroup"><h3>从训练记录估算 1RM</h3><label>当前训练重量（kg）<input id="rm-weight" type="number" min="0.5" max="1000" step="0.5" inputmode="decimal" value="${latestWeight}" placeholder="例如 60"></label><label>完成次数（1–30）<input id="rm-reps" type="number" min="1" max="30" step="1" inputmode="numeric" value="${latestReps}" placeholder="例如 8"></label></div><div class="rmFormGroup"><h3>按 1RM 换算训练重量</h3><label>已知 1RM（kg）<input id="rm-one-rm" type="number" min="0.5" max="1000" step="0.5" inputmode="decimal" value="${latestOneRm}" placeholder="例如 76"></label><label>目标次数（1–30）<input id="rm-target-reps" type="number" min="1" max="30" step="1" inputmode="numeric" value="10" placeholder="例如 10"></label></div></div><div id="rm-calculator-output"></div><p class="pg-caption">Epley 估算规则${rule?.reviewDueAt?' · 复核日期 '+rule.reviewDueAt:''}。这不是实测 1RM，也不是医学处方；次数越高、动作越复杂或越接近力竭时，误差可能越大。</p>${btn('close','关闭','secondary full')}`,true);
  updateRmCalculator();
}
window.LiftdayProgressLogic={e1rm:progE1RM,cardioEquivalent:(moderate,vigorous)=>Math.max(0,Number(moderate)||0)+Math.max(0,Number(vigorous)||0)*2,weightForReps:rmWeightForReps,repsForWeight:rmRepsForWeight};
function progWeekStart(ts){
  const d=new Date(ts);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d;
}
function progWeekStats(start){
  const end=new Date(start);end.setDate(end.getDate()+7);
  const out={start:+start,end:+end,sessions:0,sets:0,planned:0,volume:0,cardio:0};
  for(const s of db.history){
    if(!(s.end>=out.start&&s.end<out.end))continue;
    out.sessions++;
    out.planned+=(s.steps||[]).reduce((n,step)=>{
      const plannedMove=move(step.id);return n+(step.phase==='力量'&&step.setType!=='warmup'&&plannedMove&&plannedMove.unit!=='分钟'?(Number(step.sets)||0):0)
    },0);
    for(const l of progDone(s)){
      const m=move(l.id);if(!m||!progStrengthLog(s,l))continue;
      if(m.unit==='分钟')out.cardio+=Number(l.count)||0;
      else {out.sets++;out.volume+=progVolume(l)}
    }
  }
  out.rate=out.planned?Math.min(100,Math.round(out.sets/out.planned*100)):0;
  return out;
}
function progOverviewStats(){
  const best=new Map(),now=Date.now(),since=now-28*86400000;
  let sessions=0,sets=0,volume=0,cardio=0,planned=0;
  for(const s of db.history){
    if(s.end<since)continue;
    sessions++;planned+=(s.steps||[]).reduce((n,step)=>{
      const plannedMove=move(step.id);return n+(step.phase==='力量'&&step.setType!=='warmup'&&plannedMove&&plannedMove.unit!=='分钟'?(Number(step.sets)||0):0)
    },0);
    for(const l of progDone(s)){
      const m=move(l.id);if(!m||!progStrengthLog(s,l))continue;
      if(m.unit==='分钟'){cardio+=Number(l.count)||0;continue}
      sets++;volume+=progVolume(l);
      if(!progLoadedSet(l))continue;
      const e1rm=progE1RM(l),old=best.get(m.id);
      if(!old||e1rm>old.e1rm)best.set(m.id,{id:m.id,name:m.name,kg:l.kg,count:l.count,e1rm});
    }
  }
  return {sessions,sets,volume,cardio,rate:planned?Math.min(100,Math.round(sets/planned*100)):0,best:[...best.values()].sort((a,b)=>b.e1rm-a.e1rm)};
}
function progOverview(){
  const stats=progOverviewStats(),weeks=Array.from({length:6},(_,i)=>{const d=progWeekStart(Date.now());d.setDate(d.getDate()-(5-i)*7);return progWeekStats(d)});
  const maxSets=Math.max(1,...weeks.map(w=>w.sets));
  const cards=[['近 4 周',stats.sessions,'次训练'],['完成力量组',stats.sets,'组'],['训练容量',Math.round(stats.volume).toLocaleString('zh-CN'),'kg·次'],['计划达成',stats.rate+'%','完成率']];
  const best=stats.best.slice(0,4);
  return `<section class="panel pg-box pg-overview">${progHeading('训练概览','<span class="pg-caption">近 4 周</span>')}
  <div class="pg-metrics">${cards.map(([label,value,unit])=>`<div class="pg-metric"><span>${label}</span><strong>${value}<small>${unit}</small></strong></div>`).join('')}</div>
  <div class="pg-week-head"><h3>每周完成组数</h3><span class="pg-caption">最近 6 周</span></div>
  <div class="pg-week-chart" role="img" aria-label="最近六周力量组数趋势">${weeks.map(w=>`<div class="pg-week-col"><b>${w.sets||0}</b><span><i style="height:${Math.max(w.sets?8:2,Math.round(w.sets/maxSets*100))}%"></i></span><small>${progDate(w.start).slice(5)}</small></div>`).join('')}</div>
  ${best.length?`<div class="pg-week-head"><h3>个人最佳（估算 1RM）</h3><span class="pg-caption">Epley 估算</span></div><div class="pg-bests">${best.map(x=>`<div class="pg-best"><span><b>${esc(x.name)}</b><small>${x.kg} kg × ${x.count} 次</small></span><strong>${Math.round(x.e1rm*10)/10}<small> kg</small></strong></div>`).join('')}</div>`:'<p class="pg-note">完成带重量和次数的力量组后，这里会显示个人最佳。</p>'}
  <p class="pg-caption">容量只统计同时有重量和次数的力量组；自重、计时和有氧动作单独统计，不与负重容量混算。</p></section>`;
}
function progHeading(label,action=''){
  return `<div class="split pg-head"><h2>${esc(label)}</h2>${action}</div>`;
}
function progHistoryRow(h,i){
  const done=progDone(h),n=new Set(done.map(l=>l.id)).size;
  return btn(`prog:history:${i}`,`<span class="pg-icon">${ic('dumbbell',20)}</span><span class="pg-grow"><b>${esc(h.name)}</b><span>${progDate(h.end)} · ${progTime(h.end)}</span></span><span class="pg-time">${n} 个动作<span>${progDuration(h.elapsed)}</span></span>${ic('chevron-right',17)}`,'pg-line pg-history');
}
function progList(){
  const n=db.history.length;
  return `<section class="panel pg-box">${progHeading('训练记录',`<span class="pg-caption">共 ${n} 次</span>`)}
  ${n?db.history.slice(0,progressLimit).map(progHistoryRow).join('')+(n>progressLimit?btn('prog:more','查看更多记录','linkbtn full'):''):
  `<div class="pg-blank"><span class="pg-symbol">${ic('clipboard-list',27)}</span><h3>还没有训练记录</h3><p>保存第一节训练后，就能回看每组的重量、次数和时长。</p>${btn(db.session?'resume':'nav:home',ic('play',16)+(db.session?'继续训练':'去选课程'),'primary')}</div>`}</section>`;
}
function progMuscles(){
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);
  const end=new Date(start);end.setDate(end.getDate()+7);
  const totals=new Map();
  let minutes=0;
  for(const s of db.history){
    if(s.end<+start||s.end>=+end)continue;
    for(const l of progDone(s)){
      const m=move(l.id);if(!m)continue;
      if(m.unit==='分钟'){minutes+=l.count;continue}
      if(!progStrengthLog(s,l))continue;
      totals.set(m.muscle,(totals.get(m.muscle)||0)+1);
    }
  }
  const sorted=[...totals].sort((a,b)=>b[1]-a[1]);
  const volumeRule=window.evidenceRule?.('RT_WEEKLY_VOLUME_REFERENCE'),reference=Number(volumeRule?.value?.reference);
  const referenceText=Number.isFinite(reference)?`肌肥大目标常见参考中心点约 ${reference} 组/肌群/周，仅作起始参考，不是硬性达标线。`:'';
  return `<section class="panel pg-box">${progHeading('本周训练部位')}
  ${sorted.length?`<div class="pg-muscles">${sorted.map(([name,total])=>`<div class="pg-bar"><span>${esc(name)}</span><span><i style="width:${100*total/sorted[0][1]}%"></i></span><b>${total} 组</b></div>`).join('')}</div>
  <p class="pg-caption">每组只计入动作的主要训练部位。${referenceText}</p>`:
  `<p class="pg-note">本周还没有力量训练记录。完成后可查看各部位的组数分布。</p>`}
  ${!sorted.length&&referenceText?`<p class="pg-caption">${referenceText}</p>`:''}
  ${minutes?`<div class="pg-cardio">${ic('activity',18)}已记录活动 ${minutes} 分钟；未分类分钟不会计入有氧目标折算。</div>`:''}</section>`;
}
function progActivity(){
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);
  const end=new Date(start);end.setDate(end.getDate()+7);
  let moderate=0,vigorous=0,unclassified=0;
  for(const session of db.history){
    if(session.end<+start||session.end>=+end)continue;
    for(const log of progDone(session)){
      const m=move(log.id);if(!m||m.unit!=='分钟')continue;
      const minutes=Math.max(0,Number(log.count)||0);
      if(log.intensity==='moderate')moderate+=minutes;
      else if(log.intensity==='vigorous')vigorous+=minutes;
      else unclassified+=minutes;
    }
  }
  const rule=window.evidenceRule?.('CARDIO_WEEKLY_REFERENCE'),value=rule?.value||{},equivalent=moderate+vigorous*(Number(value.vigorousToModerate)||2),minimum=Number(value.minimumModerateEquivalent)||150,percent=Math.min(100,Math.round(equivalent/minimum*100));
  const status=equivalent>=minimum?'已达到参考下限':'逐步接近参考下限';
  return '<section class="panel pg-box cardioGoal">'+progHeading('有氧与日常活动周目标','<span class="pg-caption">本周</span>')+
    '<div class="cardioGoalMetrics"><div><b>'+moderate+'</b><span>中等强度分钟</span></div><div><b>'+vigorous+'</b><span>高强度分钟</span></div><div><b>'+equivalent+'</b><span>中等强度当量</span></div></div>'+
    '<div class="cardioGoalTrack"><i style="width:'+percent+'%"></i></div><p class="pg-caption">'+status+'；按 1 分钟高强度约折算 2 分钟中等强度计算。</p>'+
    (unclassified?'<div class="cardioUnclassified">未分类 '+unclassified+' 分钟：已单独保留，标注强度后才计入折算进度。</div>':'')+
    '<p class="pg-caption">WHO 成人公共健康参考：每周 150–300 分钟中等强度，或 75–150 分钟高强度。它是群体层面的参考，不是每个人必须立刻达到的个人处方。'+(rule?.reviewDueAt?' 复核提醒 '+rule.reviewDueAt+'。':'')+'</p></section>';
}
function progExercise(){
  const ids=[...new Set(db.history.flatMap(s=>progDone(s).map(l=>l.id)))].filter(id=>move(id));
  if(!ids.length)return '';
  if(!ids.includes(progressMoveID))progressMoveID=ids[0];
  const m=move(progressMoveID);
  const rows=db.history.map(h=>({time:h.end,sets:progDone(h).filter(l=>l.id===m.id&&((m.unit==='分钟'||m.unit==='秒')||progStrengthLog(h,l)))})).filter(r=>r.sets.length);
  const recent=rows.slice(0,5);
  const chronological=rows.slice(0,8).reverse();
  const values=chronological.map(row=>{
    const valid=row.sets.filter(l=>progLoadedSet(l));
    return loaded(m)?(valid.length?Math.max(...valid.map(progE1RM)):0):Math.max(...row.sets.map(l=>Number(l.count)||0));
  });
  const best=values.length?Math.max(...values):0,latest=values.at(-1)||0;
  const min=Math.min(...values,0),max=Math.max(...values,1),points=values.map((value,i)=>{
    const x=values.length===1?146:6+i*280/(values.length-1),y=max===min?36:62-(value-min)/(max-min)*52;
    return [Math.round(x),Math.round(y)];
  }),pointString=points.map(p=>p.join(',')).join(' ');
  const chart=values.length>1?`<div class="pg-exercise-chart"><svg viewBox="0 0 292 72" role="img" aria-label="${esc(m.name)}最近${values.length}次趋势"><path d="M6 62H286M6 36H286M6 10H286" stroke="#dce8df" stroke-dasharray="3 4" fill="none"/><polyline points="${pointString}" fill="none" stroke="#14745c" stroke-width="2.4" stroke-linejoin="round"/>${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===points.length-1?4:2.6}" fill="#14745c" stroke="#fff" stroke-width="1"><title>${progDate(chronological[i].time)} · ${Math.round(values[i]*10)/10}</title></circle>`).join('')}</svg><div class="split pg-caption"><span>${progDate(chronological[0].time)}</span><span>${progDate(chronological.at(-1).time)}</span></div></div>`:'';
  return `<section class="panel pg-box">${progHeading('动作对比',btn('prog:pick','切换动作','linkbtn'))}
  <div class="pg-focus"><h3>${esc(m.name)}</h3><span class="pg-caption">最近 ${recent.length} 次</span></div>
  <div class="pg-exercise-metrics"><div><b>${Math.round(latest*10)/10}</b><span>${loaded(m)?'最新估算 1RM（kg）':'最新完成次数'}</span></div><div><b>${Math.round(best*10)/10}</b><span>${loaded(m)?'历史最高估算 1RM（kg）':'历史最高次数'}</span></div></div>${chart}
  ${recent.map(r=>`<div class="pg-set"><span>${fmt(r.time,false)} ${progTime(r.time)}</span><b>${r.sets.map(l=>esc(logLabel(l))).join('，')}</b></div>`).join('')}
  <p class="pg-caption">${loaded(m)?'请在同一器械、相近次数下比较负重。':'记录按训练日期排列，每次列出全部已完成组。'}</p></section>`;
}
function progPick(){
  const ids=[...new Set(db.history.flatMap(s=>progDone(s).map(l=>l.id)))];
  modal('查看动作记录',`<div class="pg-picker">${ids.filter(move).map(id=>btn(`prog:select:${id}`,`<b>${esc(move(id).name)}</b>${progressMoveID===id?ic('check',18):''}`,'pg-line')).join('')}</div>`);
}
function progBodyPlot(){
  const [name,unit]=progBodyFields[progressField];
  const entries=db.measurements.filter(r=>Number.isFinite(r[progressField])).sort((a,b)=>a.date-b.date).slice(-12);
  if(!entries.length)return `<p class="pg-note">暂未记录${name}。每次尽量在相似的时间和条件下测量，方便比较。</p>`;
  const recent=entries.at(-1),first=entries[0],value=recent[progressField],n=entries.length;
  const delta=Math.round((value-first[progressField])*100)/100;
  const reading=`<div class="pg-reading"><strong>${value}<small> ${unit}</small></strong><span>${progDate(recent.date)}</span></div>`;
  if(n===1)return `${reading}<p class="pg-caption">再次记录${name}后，即可看到变化趋势。</p>`;
  const values=entries.map(r=>r[progressField]),min=Math.min(...values),max=Math.max(...values);
  const points=entries.map((r,i)=>{
    const x=first.date===recent.date?i/(n-1):(r.date-first.date)/(recent.date-first.date);
    const y=max===min ? .5 : (r[progressField]-min)/(max-min);
    return [Math.round(6+x*280),Math.round(62-y*52)];
  });
  const str=points.map(p=>p.join(',')).join(' ');
  return `${reading}<div class="pg-trend">
  <svg viewBox="0 0 292 72" role="img" aria-label="最近${n}次${name}，从${values[0]}到${value}${unit}">
  <path d="M6 62H286M6 36H286M6 10H286" stroke="#dcE7df" stroke-dasharray="3 4" fill="none"/>
  <polygon points="6,69 ${str} 286,69" fill="#e1f4e8" fill-opacity=".72"/>
  <polyline points="${str}" fill="none" stroke="#14745c" stroke-width="2.4" stroke-linejoin="round"/>
  ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===n-1?4:2.6}" fill="#14745c" stroke="#fff" stroke-width="1"><title>${progDate(entries[i].date)} · ${values[i]} ${unit}</title></circle>`).join('')}</svg>
  <div class="split pg-caption"><span>${fmt(first.date,false)} · ${values[0]} ${unit}</span><span>${fmt(recent.date,false)} · ${value} ${unit}</span></div></div>
  <p class="pg-caption">最近 ${n} 次记录 · ${delta===0?'首尾持平':(delta>0?'增加 ':'减少 ')+Math.abs(delta)+' '+unit}</p>`;
}
function progBody(){
  return `<section class="panel pg-box">${progHeading('身体数据',btn('prog:measure',ic('plus',17)+'记录','linkbtn'))}
  <div class="seg pg-seg">${Object.entries(progBodyFields).map(([field,[name]])=>btn('prog:field:'+field,name,'',`aria-pressed="${progressField===field}"`)).join('')}</div>
  ${progBodyPlot()}
  ${db.measurements.length?btn('prog:measurements','查看全部测量记录','linkbtn full'):''}</section>`;
}
function nutritionState(){
  if(!db.nutrition)db.nutrition={targets:{kcal:0,protein:0,carbs:0,fat:0},logs:[]};
  if(!db.nutrition.targets)db.nutrition.targets={kcal:0,protein:0,carbs:0,fat:0};
  if(!Array.isArray(db.nutrition.logs))db.nutrition.logs=[];
  return db.nutrition;
}
function nutritionSelectedDay(){return nutritionDay||key(new Date())}
function nutritionDayLabel(day){
  const today=key(new Date());
  return day===today?'今天':fmt(new Date(day+'T12:00:00').getTime(),false);
}
function nutritionShift(delta){
  const current=nutritionSelectedDay(),date=new Date(current+'T12:00:00');date.setDate(date.getDate()+delta);
  const next=key(date),today=key(new Date());
  if(next>today)return;
  nutritionDay=next;historyView();
}
function nutritionTotals(day=nutritionSelectedDay()){
  const state=nutritionState(),totals={kcal:0,protein:0,carbs:0,fat:0,fiber:0,sodium:0};
  const rows=state.logs.filter(row=>row.day===day);
  for(const row of rows){
    const item=window.nutritionById?.(row.foodId);if(!item)continue;
    const value=window.calculateNutrition?.(item,row.grams);if(!value)continue;
    for(const field of Object.keys(totals))if(value[field]!=null)totals[field]+=value[field];
  }
  for(const field of Object.keys(totals))totals[field]=Math.round(totals[field]*10)/10;
  return {totals,rows};
}
function nutritionProgress(value,target){return target>0?Math.min(100,Math.round(value/target*100)):0}
function nutritionCard(){
  const state=nutritionState(),day=nutritionSelectedDay(),today=key(new Date()),data=nutritionTotals(day),target=state.targets;
  if(!window.NUTRITION)return `<section class="panel pg-box"><div class="split pg-head"><h2>每日营养</h2><span class="pg-caption">本地记录</span></div><p class="pg-note">本地食物参考暂时不可用，请联网后重试。</p><div class="nutritionActions">${btn('prog:nutritionAdd',ic('plus',16)+'重试加载','secondary')}${btn('prog:nutritionTargets',ic('sliders-horizontal',16)+'设置目标','linkbtn')}</div></section>`;
  const fields=[['kcal','热量','千卡'],['protein','蛋白质','克'],['carbs','碳水','克'],['fat','脂肪','克']];
  const rows=data.rows.slice().reverse().slice(0,4).map(row=>{const item=nutritionById(row.foodId),value=calculateNutrition(item,row.grams);return item&&value?`<div class="nutri-row"><span><b>${esc(item.food)}</b><small>${esc(row.meal)} · ${row.grams} 克</small></span><strong>${Math.round(value.kcal||0)} kcal</strong>${btn('prog:nutritionDelete:'+row.id,ic('trash-2',15),'icon','aria-label="删除饮食记录"')}</div>`:''}).join('');
  const previous=btn('prog:nutritionPrev',ic('chevron-left',16),'icon','aria-label="前一天"'),next=btn('prog:nutritionNext',ic('chevron-right',16),'icon','aria-label="后一天"'+(day===today?' disabled':'')),todayButton=day===today?'':btn('prog:nutritionToday','回到今天','linkbtn');
  return `<section class="panel pg-box nutritionBox"><div class="split pg-head"><h2>每日营养</h2><span class="pg-caption">${nutritionDayLabel(day)}</span></div><div class="nutritionDayNav">${previous}<b>${day}</b>${next}${todayButton}</div><div class="nutritionMetrics">${fields.map(([field,label,unit])=>`<div class="nutritionMetric"><div class="split"><span>${label}</span><b>${Math.round(data.totals[field]*10)/10}<small> / ${target[field]||'—'} ${unit}</small></b></div><span class="nutritionTrack"><i style="width:${nutritionProgress(data.totals[field],target[field])}%"></i></span></div>`).join('')}</div>${rows||'<p class="pg-note">这一天还没有饮食记录。</p>'}<div class="nutritionActions">${btn('prog:nutritionAdd',ic('plus',16)+'记录食物','secondary')}${btn('prog:nutritionTargets',ic('sliders-horizontal',16)+'设置目标','linkbtn')}</div></section>`;
}
function nutritionFoodOptions(query=''){
  const q=query.trim().toLowerCase();
  return (window.NUTRITION||[]).filter(item=>!q||[item.food,item.title,item.group].join(' ').toLowerCase().includes(q)).slice(0,80)
    .map(item=>`<option value="${esc(item.id)}">${esc(item.food)} · ${esc(item.group||'')}</option>`).join('');
}
function nutritionAddModal(){
  if(!window.NUTRITION)return toast('食物数据尚未加载，请联网后重试');
  const day=nutritionSelectedDay(),today=key(new Date());
  modal('记录饮食',`<div class="nutritionForm"><label>日期<input id="nutrition-day" type="date" value="${day}" max="${today}" required></label><label>餐次<select id="nutrition-meal"><option>早餐</option><option>午餐</option><option>晚餐</option><option>加餐</option></select></label><label>搜索食物<input id="nutrition-food-query" type="search" placeholder="例如：鸡胸、米饭、牛奶"></label><label>食物<select id="nutrition-food" size="5">${nutritionFoodOptions()}</select></label><label>食用重量（克）<input id="nutrition-grams" type="number" min="1" max="5000" step="1" value="100" required></label><div id="nutrition-preview" class="nutritionPreview"></div><p class="pg-error" id="nutrition-error"></p>${btn('prog:nutritionSave','保存记录','primary full')}${btn('close','取消','secondary full')}</div>`,true);
  updateNutritionPreview();
}
function updateNutritionPreview(){
  const select=$('#nutrition-food'),grams=$('#nutrition-grams'),out=$('#nutrition-preview');if(!select||!grams||!out)return;
  const item=nutritionById(select.value),value=calculateNutrition(item,grams.valueAsNumber);if(!value){out.textContent='请选择食物并填写重量。';return}
  out.innerHTML=`${esc(item.food)} · ${value.grams} 克：${value.kcal??'—'} 千卡 · 蛋白质 ${value.protein??'—'} 克 · 碳水 ${value.carbs??'—'} 克 · 脂肪 ${value.fat??'—'} 克`;
}
function nutritionTargetModal(){
  const target=nutritionState().targets;
  const proteinRule=window.evidenceRule?.('PROTEIN_DAILY'),latest=db.measurements.slice().sort((a,b)=>b.date-a.date).find(row=>Number.isFinite(row.kg)&&row.kg>0);
  const proteinHint=proteinRule&&latest?(()=>{const min=latest.kg*Number(proteinRule.value?.min),max=latest.kg*Number(proteinRule.value?.max);const minText=Math.round(min*10)/10,maxText=Math.round(max*10)/10;return `<p class="pg-caption">蛋白质参考：最近体重 ${latest.kg} kg × ${proteinRule.value.min}–${proteinRule.value.max} g/kg/天 ≈ ${minText}–${maxText} g/天。此范围来自 ISSN 立场声明，仅作一般参考；如有疾病、用药或特殊饮食需求，请按专业建议调整。</p>`})():'<p class="pg-caption">记录体重后，这里会显示基于体重的蛋白质参考范围。目标用于对照记录，不是医疗或个体化营养处方。</p>';
  modal('设置每日营养目标',`<div class="nutritionForm">${proteinHint}${[['kcal','热量','千卡',20000],['protein','蛋白质','克',1000],['carbs','碳水','克',2000],['fat','脂肪','克',1000]].map(([field,label,unit,max])=>`<label>${label}（${unit}）<input id="nutrition-target-${field}" type="number" min="0" max="${max}" step="1" value="${target[field]||''}" placeholder="选填"></label>`).join('')}<p class="pg-error" id="nutrition-error"></p>${btn('prog:nutritionTargetSave','保存目标','primary full')}${btn('close','取消','secondary full')}</div>`,true);
}
function nutritionSave(){
  const day=$('#nutrition-day'),meal=$('#nutrition-meal'),food=$('#nutrition-food'),grams=$('#nutrition-grams'),error=$('#nutrition-error');
  if(!day||!day.reportValidity()||!grams.reportValidity()||!food.value)return;
  const item=nutritionById(food.value),value=calculateNutrition(item,grams.valueAsNumber);if(!item||!value){error.textContent='请选择食物并填写有效重量。';return}
  nutritionState().logs.push({id:'nut-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6),day:day.value,meal:meal.value,foodId:item.id,grams:grams.valueAsNumber});
  nutritionDay=day.value;const ok=save();shut();historyView();if(ok!==false)toast('已记录饮食');
}
function nutritionTargetSave(){
  const state=nutritionState(),fields=['kcal','protein','carbs','fat'];
  for(const field of fields){const input=$('#nutrition-target-'+field);if(!input||!input.reportValidity())return;state.targets[field]=input.value?input.valueAsNumber:0}
  const ok=save();shut();historyView();if(ok!==false)toast('营养目标已保存');
}
function nutritionDelete(id){
  const state=nutritionState(),index=state.logs.findIndex(row=>row.id===id);if(index<0)return;
  state.logs.splice(index,1);const ok=save();historyView();if(ok!==false)toast('已删除饮食记录');
}
function historyView(){
  app.innerHTML=heading('训练进度',`<span class="progressActions">${btn('prog:nutritionAdd',ic('plus',18)+'记饮食','linkbtn')}${btn('prog:measure',ic('scale',18)+'记身体数据','linkbtn')}</span>`)+`<section class="panel rmLauncher"><div><span class="eyebrow">训练工具</span><h2>1RM / 次数换算器</h2><p>用训练重量和完成次数估算 1RM，再换算目标次数的建议重量。</p></div>${btn('prog:rmCalculator',ic('ruler',19)+'打开计算器','primary')}</section><div class="pg-layout">
  <div class="pg-main">${progOverview()}${progList()}${progExercise()}</div><div class="pg-side">${weekCard()}${progMuscles()}${progActivity()}${progBody()}${nutritionCard()}</div></div>`;
}
function review(index,justFinished=false){
  const s=db.history[index];if(!s)return;
  // Group by slot and actual exercise. This preserves pre-swap sets and repeated
  // cardio slots, even if the remaining prescription was later changed.
  const groups=[];
  for(const l of s.logs){
    let g=groups.at(-1);
    if(!g||g.pos!==l.pos||g.id!==l.id){g={id:l.id,pos:l.pos,logs:[]};groups.push(g)}
    g.logs.push(l);
  }
  const n=progDone(s).length;
  modal(justFinished?'已保存训练':'训练详情',`<div class="pg-review">
  <h2>${esc(s.name)}</h2><p class="pg-caption">${progDate(s.end)} ${progTime(s.end)} · ${progDuration(s.elapsed)}</p>
  <div class="pg-summary">${ic('circle-check',20)}完成 ${n} 组${s.feel?' · 强度感受 '+esc(s.feel):''}</div>
  ${groups.map(g=>`<div class="pg-entry"><div class="pg-focus"><b>${esc(move(g.id)?.name)}</b><span class="pg-caption">${esc(s.steps[g.pos]?.phase)}</span></div>
  <p>${g.logs.map((l,i)=>l.skip?(i?'剩余已跳过':'已跳过'):esc(logLabel(l))).join('，')}</p></div>`).join('')}
  ${justFinished?btn('close','查看进度','primary full'):btn('prog:askSession:'+index,'删除此条训练','linkbtn red full')}</div>`);
}
function progMeasure(i){
  const rec=db.measurements[i],today=key(new Date());
  modal(rec?'编辑身体数据':'记录身体数据',`<div class="pg-form">
  <p class="pg-caption">体重和腰围任选一项。每个日期保存一条记录。</p>
  <label>测量日期<input type="date" id="pg-date" max="${today}" min="1970-01-02" value="${rec?key(new Date(rec.date)):today}" required></label>
  ${Object.entries(progBodyFields).map(([field,[name,unit]])=>`<label>${name}（${unit}）<input type="number" id="pg-${field}" inputmode="decimal" step="any" min="1" max="${field==='kg'?600:400}" placeholder="选填" value="${esc(rec?.[field]??'')}"></label>`).join('')}
  <p class="pg-error" role="alert" id="pg-error"></p>
  ${btn('prog:saveMeasurement:'+(rec?i:'new'),'保存数据','primary full')}
  ${rec?btn('prog:askMeasurement:'+i,'删除这次测量','linkbtn red full'):''}</div>`);
}
function progMeasurements(){
  const rows=db.measurements.map((r,i)=>({r,i})).sort((a,b)=>b.r.date-a.r.date);
  modal('测量记录',`<div class="pg-picker">${rows.map(({r,i})=>btn('prog:edit:'+i,`<span class="pg-grow"><b>${progDate(r.date)}</b><span>${[r.kg==null?'':`体重 ${esc(r.kg)} kg`,r.waist==null?'':`腰围 ${esc(r.waist)} cm`].filter(Boolean).join(' · ')}</span></span>${ic('pencil',17)}`,'pg-line')).join('')}</div>${btn('prog:measure',ic('plus',18)+'新增测量','secondary full')}`);
}
function progSaveMeasurement(i){
  const day=$('#pg-date'),kg=$('#pg-kg'),waist=$('#pg-waist'),error=$('#pg-error');
  if(!day||!day.reportValidity()||!kg.reportValidity()||!waist.reportValidity())return;
  if(!kg.value&&!waist.value){error.textContent='请填写体重或腰围。';kg.focus();return}
  const index=db.measurements.findIndex((r,j)=>j!==i&&key(new Date(r.date))===day.value);
  if(index!==-1){
    error.innerHTML=`当天已有记录。${btn('prog:edit:'+index,'编辑已有记录','linkbtn')}`;return;
  }
  const row={date:new Date(day.value+'T12:00:00').getTime(),kg:kg.value?kg.valueAsNumber:null,waist:waist.value?waist.valueAsNumber:null};
  if(!Number.isFinite(row.date)){error.textContent='请检查测量日期。';return}
  if(db.measurements[i])db.measurements[i]=row;
  else db.measurements.push(row);
  db.measurements.sort((a,b)=>b.date-a.date);
  if(row[progressField]==null)progressField=row.kg==null?'waist':'kg';
  const ok=save();shut();render();if(ok!==false)toast('已保存身体数据');
}
function progressAction(a,b,c){
  if(a!=='prog')return;
  const i=c==null||!/^\d+$/.test(c)?-1:Number(c);
  switch(b){
    case 'history':review(i);break;
    case 'rmCalculator':rmCalculatorModal();break;
    case 'more':progressLimit+=10;historyView();break;
    case 'pick':progPick();break;
    case 'select':if(move(c)){progressMoveID=c;shut();historyView()}break;
    case 'measure':progMeasure(-1);break;
    case 'edit':if(db.measurements[i])progMeasure(i);break;
    case 'field':if(['kg','waist'].includes(c)){progressField=c;historyView()}break;
    case 'measurements':progMeasurements();break;
    case 'saveMeasurement':progSaveMeasurement(i);break;
    case 'nutritionAdd':ensureNutrition().then(nutritionAddModal).catch(()=>toast('食物数据加载失败，请联网后重试'));break;
    case 'nutritionPrev':nutritionShift(-1);break;
    case 'nutritionNext':nutritionShift(1);break;
    case 'nutritionToday':nutritionDay=key(new Date());historyView();break;
    case 'nutritionTargets':nutritionTargetModal();break;
    case 'nutritionSave':nutritionSave();break;
    case 'nutritionTargetSave':nutritionTargetSave();break;
    case 'nutritionDelete':nutritionDelete(c);break;
    case 'askSession':case 'askMeasurement':{
      const session=b==='askSession',row=(session?db.history:db.measurements)[i];if(!row)return;
      const task=session?'训练记录':'测量记录';
      modal('删除'+task,`<p>确定删除 ${progDate(session?row.end:row.date)} 的${task}吗？删除后无法撤销。</p><div class="footerActions">${btn(`prog:${session?'history':'edit'}:${i}`,'取消','secondary')}${btn(`prog:${session?'deleteSession':'deleteMeasurement'}:${i}`,'确认删除','linkbtn red')}</div>`);
      break;
    }
    case 'deleteSession':case 'deleteMeasurement':{
      const rows=b==='deleteSession'?db.history:db.measurements;if(!rows[i])return;
      rows.splice(i,1);const ok=save();shut();render();if(ok!==false)toast('已删除记录');break;
    }
  }
}


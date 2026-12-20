
// The progress screen only derives statistics from completed sessions.
// Session steps may repeat, or be substituted midway through a set.
'use strict';
let progressMoveID='',progressField='kg',progressLimit=6;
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
const progE1RM=l=>progLoadedSet(l)&&l.count<=30?l.kg*(1+l.count/30):0;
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
  return `<section class="panel pg-box">${progHeading('本周训练部位')}
  ${sorted.length?`<div class="pg-muscles">${sorted.map(([name,total])=>`<div class="pg-bar"><span>${esc(name)}</span><span><i style="width:${100*total/sorted[0][1]}%"></i></span><b>${total} 组</b></div>`).join('')}</div>
  <p class="pg-caption">每组只计入动作的主要训练部位。</p>`:
  `<p class="pg-note">本周还没有力量训练记录。完成后可查看各部位的组数分布。</p>`}
  ${minutes?`<div class="pg-cardio">${ic('activity',18)}步行与骑行合计 ${minutes} 分钟，含热身与整理。</div>`:''}</section>`;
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
function historyView(){
  app.innerHTML=heading('训练进度',btn('prog:measure',ic('scale',18)+'记身体数据','linkbtn'))+`<div class="pg-layout">
  <div class="pg-main">${progOverview()}${progList()}${progExercise()}</div><div class="pg-side">${weekCard()}${progMuscles()}${progBody()}</div></div>`;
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
    case 'more':progressLimit+=10;historyView();break;
    case 'pick':progPick();break;
    case 'select':if(move(c)){progressMoveID=c;shut();historyView()}break;
    case 'measure':progMeasure(-1);break;
    case 'edit':if(db.measurements[i])progMeasure(i);break;
    case 'field':if(['kg','waist'].includes(c)){progressField=c;historyView()}break;
    case 'measurements':progMeasurements();break;
    case 'saveMeasurement':progSaveMeasurement(i);break;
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


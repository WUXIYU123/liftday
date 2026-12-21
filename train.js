
function muscleDetailMarkup(m){
  const primary=m.primaryMuscleLabel||m.muscle||'';
  const secondary=(m.secondaryMuscles||[]).filter(Boolean);
  const mobility=/活动度|放松/.test(m.trainingType||'');
  const primaryLabel=mobility?'主要目标区域':'主要训练部位';
  const secondaryLabel=mobility?'相关区域':'协同部位';
  return `<div class="muscleSummary"><b>${primaryLabel}：${esc(primary)}</b>${secondary.length?`<span>${secondaryLabel}：${esc(secondary.join('、'))}</span>`:''}${m.trainingType?`<span>类型：${esc(m.trainingType)}</span>`:''}</div>`;
}
function moveLabelMarkup(m,compact=false){
  return (m.labels||[]).map(key=>{
    const meta=window.MOVE_LABEL_META?.[key];
    return meta?`<span class="moveLabel ${meta.className}" title="${esc(meta.title)}">${esc(meta.label)}</span>`:'';
  }).join('');
}
function moveLabelFilter(value){
  return ({'热门动作':'popular','基础动作':'foundational','新手/商业健身房':'beginnerGym'})[value]||'';
}
function contentReviewFilter(value){
  return ({'教学已核对':'curated-checked','结构化草案':'curated-draft-unverified','待精编':'source-mapped-unverified'})[value]||'';
}
function library(){
  const lib=screen==='moves',arr=lib?MOVES:KNOWLEDGE;
  const tags=lib?['全部','已收藏','教学已核对','结构化草案','待精编','热门动作','基础动作','新手/商业健身房',...new Set(arr.map(m=>m.primaryMuscleLabel||m.muscle))]:['全部','已收藏',...new Set(arr.map(m=>m.category))];
  const contentCounts=lib?{
    checked:arr.filter(m=>m.contentAudit?.reviewStatus==='curated-checked').length,
    draft:arr.filter(m=>m.contentAudit?.reviewStatus==='curated-draft-unverified').length,
    pending:arr.filter(m=>m.contentAudit?.reviewStatus==='source-mapped-unverified').length
  }:null;
  app.innerHTML=heading(lib?'动作库':'知识库',`<span class="muted">${lib?arr.length+' 个动作':arr.length+' 篇问答'}</span>`)+
    `<div class="search">${ic('search')}<input type="search" id="query" aria-label="搜索" placeholder="${lib?'搜索动作、器械、肌群、标签或英文名':'搜索训练、营养与恢复问题'}" value="${esc(query)}"></div>
    <div class="filters">${tags.map(t=>btn('filter:'+t,t,'pill',`aria-pressed="${t===filter}"`)).join('')}</div>
    ${lib?`<div class="labelGuide"><span class="muted">教学进度</span><span class="contentProgress">已核对 ${contentCounts.checked} · 结构化草案 ${contentCounts.draft} · 待精编 ${contentCounts.pending}</span><span class="caption">草案已补动作专属字段并标注来源范围，仍待逐项人工复核；筛选项可查看各状态。</span><span class="muted">动作标签</span><span class="moveLabel popular">热门动作</span><span class="moveLabel foundational">基础动作</span><span class="moveLabel beginner-gym">新手/商业健身房</span><span class="caption">热门来自主流健身 App 训练记录；其余按动作模式和健身房使用场景归类。</span></div>`:''}
    <div id="results" class="cards ${lib?'movement':''}"></div>`;
  updateResults()
}
function updateResults(){
  const lib=screen==='moves',arr=lib?MOVES:KNOWLEDGE;
  const labelFilter=lib&&moveLabelFilter(filter);
  const reviewFilter=lib&&contentReviewFilter(filter);
  const found=arr.filter(x=>{
    const matchesFilter=filter==='全部'||filter==='已收藏'&&isFav(x.id)||reviewFilter&&x.contentAudit?.reviewStatus===reviewFilter||labelFilter&&x.labels?.includes(labelFilter)||filter===(lib?(x.primaryMuscleLabel||x.muscle):x.category);
    const labelText=lib?(x.labels||[]).map(key=>window.MOVE_LABEL_META?.[key]?.label||'').join(' '):'';
    const text=(lib?[x.name,x.en,x.equipment,x.primaryMuscleLabel||x.muscle,x.cue,labelText]:[x.title,x.answer,x.detail,x.source,x.category]).join(' ').toLowerCase();
    return matchesFilter&&text.includes(query.trim().toLowerCase());
  });
  const ordered=lib?[
    ...found.filter(x=>!['needs-real-poster','source-mismatch'].includes(x.contentAudit?.coverStatus)),
    ...found.filter(x=>['needs-real-poster','source-mismatch'].includes(x.contentAudit?.coverStatus))
  ]:found;
  $('#results').innerHTML=ordered.map(x=>`<div class="panel item">${fav(x.id)}${lib?btn('detail:'+x.id,`<div class="picture">${pose(x.id,1)}</div><div class="cardbody"><span class="eyebrow">${esc(x.primaryMuscleLabel||x.muscle)} · ${x.level}</span><h3>${x.name}</h3><div class="moveLabels">${moveLabelMarkup(x,true)}</div><span class="muted">${x.equipment}${db.skills[x.id]?' · '+esc(db.skills[x.id]):''}</span></div>`,'movecard'):btn('read:'+x.id,`<span class="eyebrow">${x.category}</span><h3>${esc(x.title)}</h3><p class="clamp">${esc(x.answer)}</p><span class="by">${ic('badge-check',16)} ${esc(x.source)}</span>`,'textcard')}</div>`).join('')||`<div class="empty">${ic('search',30)}<p>${filter==='已收藏'&&!query?'点书签即可收藏到这里。':'没有找到相关内容，试试其他关键词。'}</p>${btn('clear','查看全部','linkbtn')}</div>`;
}
function foodCalcMarkup(k){
  if(!k?.nutrientsPer100g)return '';
  const grams=Number(k.portionGrams)||100;
  return `<div class="foodCalc"><h3>按克数换算</h3><p class="muted">基础值按每 100 克记录；示例份量为 ${grams} 克。实际品牌、含水量和烹调方式可能不同。</p><label>食用重量（克）<input id="food-grams" type="number" min="0" max="5000" step="1" inputmode="decimal" value="${grams}"></label><div id="food-calc" class="foodStats"></div><p class="caption">数据源：美国农业部 FoodData Central · SR Legacy 2018。纤维缺失时显示“未提供”，不按 0 计算。</p></div>`;
}
function updateFoodCalc(){
  const out=$('#food-calc'),input=$('#food-grams'),k=pick(inspectId);
  if(!out||!input||!k?.nutrientsPer100g)return;
  const result=window.calculateNutrition?window.calculateNutrition(k,input.valueAsNumber):null;
  if(!result){out.textContent='请输入 0～5000 克的重量。';return}
  const val=(n,u)=>n==null?'未提供':`${n} ${u}`;
  out.innerHTML=`<div><b>${val(result.kcal,'千卡')}</b><span>能量</span></div><div><b>${val(result.protein,'克')}</b><span>蛋白质</span></div><div><b>${val(result.carbs,'克')}</b><span>碳水</span></div><div><b>${val(result.fat,'克')}</b><span>脂肪</span></div><div><b>${val(result.fiber,'克')}</b><span>膳食纤维</span></div><div><b>${val(result.sodium,'毫克')}</b><span>钠</span></div>`;
}
function article(id){
  const k=pick(id);if(!k)return;
  inspectId=id;
  const dateNote=k.dataYear?`数据年份 ${k.dataYear} · 核对日期 ${k.checkedAt||k.date||'—'}`:`核对日期 ${k.date||k.checkedAt||'—'}`;
  modal(k.category,`<article><div class="split"><h2>${esc(k.title)}</h2>${fav(id)}</div><div class="answer">${esc(k.answer)}</div><h3>训练中怎么用</h3><p>${esc(k.detail)}</p>${foodCalcMarkup(k)}<div class="rule"></div><h3>参考资料</h3>${link(k)}<span class="muted">${dateNote}</span></article>`);
  updateFoodCalc();
}
function instruction(m){
  if(m.id.startsWith('ex-'))return `<div class="diagrams single"><figure>${pose(m.id,0)}<figcaption>同名动作封面</figcaption></figure></div>`;
  return `<div class="diagrams">${[0,1].map(n=>`<figure>${pose(m.id,n)}<figcaption>${m.id==='plank'?'保持姿势':n?'姿势二':'姿势一'}</figcaption></figure>`).slice(0,m.id==='plank'?1:2).join('')}</div>`
}
function videoStatus(m){
  if(m.videoStatus==='strict-match')return '<span class="videoBadge verified">严格同动作视频</span>';
  if(m.videoStatus==='licensed-local')return '<span class="videoBadge verified">授权同动作视频</span>';
  if(m.videoStatus==='local-source')return '<span class="videoBadge verified">内置动作视频</span>';
  if(m.coverOnly)return '<span class="videoBadge verified">严格匹配真人封面</span>';
  if(m.videoStatus==='source-mismatch')return '<span class="videoBadge pending">来源素材不匹配 · 已停用</span>';
  if(m.videoStatus==='mainland-external')return '<span class="videoBadge external">B站中文教学（外部）</span>';
  return '<span class="videoBadge search">暂无内置视频 · B 站中文搜索</span>';
}
function contentAuditStatus(m){
  const a=m.contentAudit;if(!a)return '';
  if(a.reviewStatus==='curated-checked')return `<div class="contentAudit verifiedAudit"><span class="auditBadge verified">内容已核对</span><span>核对日期 ${esc(a.checkedAt)}</span></div>`;
  if(a.reviewStatus==='curated-draft-unverified')return `<div class="contentAudit pendingAudit"><span class="auditBadge pending">结构化教学草案 · 待复核</span><span>已补动作专属设置、口令、行程和错误修正；来源范围见下方，仍待逐项人工核验 · ${esc(a.checkedAt)}</span></div>`;
  const mediaNote=a.coverStatus==='source-mismatch'?'；封面和视频因来源错配已停用':'；配套素材仍可通过反馈入口报告错配';
  return `<div class="contentAudit pendingAudit"><span class="auditBadge pending">待人工核验</span><span>动作名、器械、部位和原始提示已映射，尚未逐项人工校核${mediaNote} · ${esc(a.checkedAt)}</span></div>`;
}
function educationList(items, mapper){
  return (items || []).map(item => `<li>${esc(mapper(item))}</li>`).join('');
}
function educationMarkup(m){
  const e=m.education;
  if(!e)return '';
  const p=e.preparation||{};
  const b=e.bracingBreathing||{};
  const r=e.romControl||{};
  const muscles=e.muscles||{};
  const cues=(e.cues||[]).slice(0,3);
  const faults=e.faultFix||[];
  const fits=e.individualFit||[];
  const safety=e.safety||{};
  const evidence=e.evidence||[];
  const referenceBasis=e.referenceBasis||[];
  const level=e.contentLevel==='curated'?'精编教学摘要 · 已核对':e.contentLevel==='curated-draft'?'结构化教学草案 · 待复核':'来源字段整理 · 待逐项人工复核';
  return `<section class="educationPanel">
    <div class="educationHeader"><h3>动作要点</h3><span class="educationLevel ${e.contentLevel==='curated-draft'?'draft':''}">${esc(level)}</span></div>
    ${e.reviewNote?`<p class="educationScopeNote">${esc(e.reviewNote)}</p>`:''}
    <div class="educationBlock"><b>准备与检查</b><ul>${educationList([
      ['器械调节',p.equipmentAdjustments],['身体位置',p.bodyPosition],['握法/站距',p.gripOrStance],['开始前',p.startCheck]
    ].filter(([,text])=>text), ([label,text])=>`${label}：${text}`)}</ul></div>
    ${b.brace||b.inhale||b.exhale?`<div class="educationBlock"><b>核心与呼吸</b><ul>${educationList([
      ['核心',b.brace],['吸气',b.inhale],['呼气',b.exhale]
    ].filter(([,text])=>text), ([label,text])=>`${label}：${text}`)}</ul></div>`:''}
    ${cues.length?`<div class="educationBlock"><b>组间速览 · ${cues.length} 条口令</b><ol class="cueList">${educationList(cues, item=>item.text||item)}</ol></div>`:''}
    <div class="educationBlock"><b>行程与控制</b><ul>${educationList([
      ['活动范围',r.range],['速度',r.tempo],['停顿',r.pause],['结束条件',r.stopRule]
    ].filter(([,text])=>text), ([label,text])=>`${label}：${text}`)}</ul></div>
    ${faults.length?`<div class="educationBlock"><b>常见错误 → 快修</b><div class="faultList">${faults.map(item=>`<div class="faultItem ${item.severity==='stop'?'stopFault':''}"><strong>${esc(item.fault)}</strong><span>${esc(item.fix)}</span></div>`).join('')}</div></div>`:''}
    ${fits.length?`<div class="educationBlock"><b>个体适配</b><div class="fitList">${fits.map(item=>`<div class="fitItem"><strong>${esc(item.when)}</strong><span>${esc(item.adjustment)}</span><small>${esc(item.reason)}</small></div>`).join('')}</div></div>`:''}
    ${muscles.target?`<details class="educationMuscles"><summary>参与肌群层级</summary><div class="educationBlock"><ul>${educationList([
      ['目标肌群',muscles.target],['协同肌',muscles.synergists?.join('、')],['稳定肌',muscles.stabilizers?.join('、')],['动态稳定肌',muscles.dynamicStabilizers?.join('、')]
    ].filter(([,text])=>text), ([label,text])=>`${label}：${text}`)}</ul><small>这是动作数据库的分类字段，不表示各肌群负荷比例或适用于所有人的肌电结论。</small></div></details>`:''}
    ${safety.stop||safety.setupCheck?`<div class="educationBlock safetyBlock"><b>安全边界</b><ul>${educationList([
      ['停止信号',safety.stop],['器械检查',safety.setupCheck]
    ].filter(([,text])=>text), ([label,text])=>`${label}：${text}`)}</ul></div>`:''}
    ${evidence.length?`<div class="educationSources"><span>依据与适用范围：</span>${evidence.map(item=>`<div class="educationSourceItem"><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title||item.sourceId)}</a><small>${esc(item.claimScope||'该来源的适用范围尚未说明。')}</small></div>`).join('')}<small>动作文案为应用自写摘要；来源不会自动为未标明范围的建议背书。</small></div>`:''}
    ${referenceBasis.length?`<details class="educationReferences"><summary>本地教材依据与定位</summary><div class="educationReferenceList">${referenceBasis.map(item=>`<div class="educationReferenceItem"><strong>${esc(item.title||item.sourceId)}</strong><span>${esc(item.locator||'定位待补')}</span><small>${esc(item.claimScope||'仅作背景参考。')}</small></div>`).join('')}</div><small>开发时根据本地工作区教材核对；公开版本只展示书名、章节和页码摘要，不包含 PDF，也不复制教材原文。</small></details>`:''}
  </section>`;
}
function feedbackRecords(){
  try{const value=JSON.parse(localStorage.getItem('liftday-content-feedback-v1')||'[]');return Array.isArray(value)?value:[]}catch{return []}
}
function feedbackEntry(id){
  const m=move(id),saved=feedbackRecords().find(item=>item.id===id);
  const kindOptions=[['cover','封面与动作不匹配'],['equipment','器械或姿势不匹配'],['muscle','肌群标签不准确'],['video','视频或链接有问题'],['other','其他内容问题']];
  const savedKind=saved?.kind||'other';
  const savedAt=saved?.createdAt?new Date(saved.createdAt).toLocaleString('zh-CN',{hour12:false}):'';
  return `<p class="muted">反馈只保存在本机，不会自动上传。复制反馈内容后，可发送给维护者。</p>${saved?`<div class="feedbackSaved"><b>已有本机反馈</b><span>${esc(kindOptions.find(([key])=>key===saved.kind)?.[1]||'其他内容问题')}${savedAt?' · '+esc(savedAt):''}</span></div>`:''}<label>问题类型<select id="feedback-kind">${kindOptions.map(([value,label])=>`<option value="${value}" ${savedKind===value?'selected':''}>${label}</option>`).join('')}</select></label><label>补充说明<textarea id="feedback-note" maxlength="500" rows="5" placeholder="例如：封面看起来是站姿夹胸，但动作卡写的是坐姿推胸。">${esc(saved?.note||'')}</textarea></label><div class="feedbackPreview"><b>${esc(m.name)}</b><span>动作 ID：${esc(m.id)}</span></div><div class="footerActions">${btn('feedbackSave:'+id,'保存到本机','secondary')}${btn('feedbackCopy:'+id,'复制反馈内容','primary')}</div>`;
}
function feedback(id){const m=move(id);if(m)modal('报告动作问题',feedbackEntry(id));}
function feedbackPayload(id){
  const m=move(id);if(!m)return null;
  const kind=$('#feedback-kind')?.value||'other',note=$('#feedback-note')?.value.trim()||'';
  return {id:m.id,name:m.name,kind,note,auditDate:m.contentAudit?.checkedAt||'',createdAt:new Date().toISOString()};
}
function saveFeedback(id){
  const entry=feedbackPayload(id);if(!entry)return;
  const records=feedbackRecords().filter(item=>item.id!==id);records.unshift(entry);
  try{localStorage.setItem('liftday-content-feedback-v1',JSON.stringify(records.slice(0,100)));shut();toast('反馈已保存在本机，可复制给维护者')}catch{toast('无法保存反馈，请先复制内容')}
}
function copyFeedback(id){
  const entry=feedbackPayload(id);if(!entry)return;
  const text=`练刻动作问题反馈\n动作：${entry.name}（${entry.id}）\n问题类型：${entry.kind}\n说明：${entry.note||'未填写'}\n审核日期：${entry.auditDate||'—'}`;
  const fallback=()=>{const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();try{document.execCommand('copy');toast('反馈内容已复制')}catch{toast('复制失败，请手动选择反馈内容')}area.remove()};
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>toast('反馈内容已复制')).catch(fallback);else fallback();
}
function detail(id){
  const m=move(id);inspectId=id;
  const videoSourceNote=m.video?.sourceKind==='licensed-local' ? `动作演示（无声）· ${esc(m.video.sourceName||'授权来源')} · ${esc(m.video.license||'授权素材')}。来源页：<a href="${esc(m.video.sourceUrl||'#')}" target="_blank" rel="noopener noreferrer">查看来源</a>。视频已随应用同源托管，不进入离线缓存。` : '动作循环演示（无声）· Workout Free Videos · CC0-1.0。视频已随应用同源托管，不进入离线缓存。';
  const video=m.video?.url?`<div class="exerciseVideo">${videoStatus(m)}<video controls muted playsinline preload="metadata" ${m.posterUrl?`poster="${esc(m.posterUrl)}"`:m.slug?`poster="${esc(`./assets/exercises/${m.slug}.webp`)}"`:''} src="${esc(m.video.url)}"></video><p class="caption">${videoSourceNote}</p>${m.videoSearchUrl?`<a class="secondary full videoLink" href="${esc(m.videoSearchUrl)}" target="_blank" rel="noopener noreferrer">去 B 站找中文教学</a>`:''}</div>`:
    `<div class="videoMissing">${videoStatus(m)}${m.videoStatus==='source-mismatch'?`<b>原来源素材与动作不匹配，已暂时停用</b><p>该条目的视频或首帧未演示动作名称所描述的器械/设置。已移除素材展示，等待真正匹配的来源。</p>`:m.mainlandVideo?`<b>${m.coverOnly?'已补严格匹配真人封面，并找到 B 站外部教学':'已找到 B 站外部教学链接'}</b><p>这是中国大陆 B 站的外部中文教学页，未下载到应用内。播放受设备网络、地区和视频状态影响，请打开后核对动作名称、器械型号和姿势。</p>${m.coverOnly&&m.coverSource?`<p class="caption">封面来源：<a href="${esc(m.coverSource.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.coverSource.sourceName)}</a> · ${esc(m.coverSource.license)}</p>`:''}<a class="secondary full videoLink externalVideoLink" href="${esc(m.mainlandVideo.url)}" target="_blank" rel="noopener noreferrer">打开 B 站：${esc(m.mainlandVideo.title)}</a>`:m.coverOnly?`<b>已补严格匹配真人封面</b><p>当前只补入真人封面，暂未把视频下载到应用内；动作、器械和姿势已按封面逐项核对。</p>${m.coverSource?`<p class="caption">封面来源：<a href="${esc(m.coverSource.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.coverSource.sourceName)}</a> · ${esc(m.coverSource.license)}</p>`:''}`:`<b>暂无已核验的内置视频</b><p>这张动作卡暂未找到与动作、器械和姿势完全一致的短片。打开 B 站搜索结果后，请核对动作名称、器械型号和教练演示。</p>`}<a class="secondary full videoLink" href="${esc(m.videoSearchUrl||'https://search.bilibili.com/all?keyword='+encodeURIComponent(m.name+' 标准动作 教学'))}" target="_blank" rel="noopener noreferrer">去 B 站搜索更多教学</a></div>`;
  modal(m.name,`<div class="split"><div><div class="eyebrow">${esc(m.en)}</div><p class="muted">${m.equipment} · ${m.level}</p>${muscleDetailMarkup(m)}<div class="moveLabels detailLabels">${moveLabelMarkup(m)}</div></div>${fav(id)}</div>${instruction(m)}${video}
  <div class="caption">动作示意，具体机型请以现场铭牌和厂家说明为准。</div>
  ${contentAuditStatus(m)}
  <div class="answer">${esc(m.cue)}</div>
  ${educationMarkup(m)}
  ${m.education?`<div class="contentAuditActions">${btn('feedback:'+id,'报告动作问题','secondary full')}</div>`:`<article><h3>准备与调节</h3><p>${esc(m.setup)}</p><h3>${m.techniqueCues?'动作提示':'动作分解'}</h3>
  <ol>${m.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><h3>常见错误与改正</h3><p>${esc(m.mistake)}</p>${link(m)}<div class="contentAuditActions">${btn('feedback:'+id,'报告动作问题','secondary full')}</div></article>`}<div class="rule"></div>
  <h3>我的器械与设置</h3><p class="muted">记录这台器械的编号、座椅档位或个人提示。</p>
  <input id="note" type="text" maxlength="120" placeholder="例如，2 号机，座椅 4 档" aria-label="器械与设置" value="${esc(db.notes[id]||'')}">
  <div class="split skill"><b>动作掌握</b>${group('skill',['初学','复习','熟悉'].map(v=>[v,v]),db.skills[id]||'初学')}</div>
  <div class="footerActions">${btn('saveNote','保存设置','secondary')}${db.session?btn('resume','返回跟练','primary'):btn('single:'+id,ic('play',16)+'单项跟练','primary')}</div>`)
}
function noteSave(){if(!$('#note'))return;db.notes[inspectId]=$('#note').value.trim();return save()}
const elapsed=s=>Math.max(0,(s.hold||Date.now())-s.start-s.paused);
const recordedSets=(s,i)=>s.logs.filter(l=>l.pos===i&&!l.skip).length;
function current(s){
  const first=s.steps.findIndex((st,i)=>!s.logs.some(l=>l.pos===i&&l.skip)&&recordedSets(s,i)<st.sets);
  if(first<0)return -1;
  const group=stepGroup(s.steps[first]);if(!group)return first;
  const same=s.steps.map((st,i)=>({st,i,count:recordedSets(s,i)})).filter(x=>stepGroup(x.st)===group&&x.count<x.st.sets);
  const round=Math.min(...same.map(x=>x.count));
  return same.find(x=>x.count===round)?.i??first;
}
function groupRestAfter(s,pos){
  const st=s.steps[pos],next=current(s),group=stepGroup(st);
  if(!group)return next===pos;
  return next>=0&&stepGroup(s.steps[next])===group&&next<pos;
}
const activeStep=()=>db.session?.steps[current(db.session)];
const previous=id=>db.history.flatMap(h=>h.logs.slice().reverse()).find(l=>l.id===id&&!l.skip);
function suggestionSessions(id){
  return db.history.filter(session=>session.logs?.some(log=>!log.skip&&log.id===id)).slice(0,4).map(session=>({session,logs:session.logs.filter(log=>!log.skip&&log.id===id&&Number.isFinite(log.count))})).filter(item=>item.logs.length);
}
function currentWeekMuscleSets(muscle){
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-(start.getDay()+6)%7);
  const end=new Date(start);end.setDate(end.getDate()+7);
  return db.history.filter(session=>session.end>=+start&&session.end<+end).flatMap(session=>session.logs||[]).filter(log=>!log.skip&&move(log.id)?.muscle===muscle).length;
}
function decideProgressionSuggestion(history,target,sets,ruleValue,weekSets=0){
  const latest=history?.[0];
  if(!latest)return {kind:'保持',label:'保持当前计划',reason:'还没有足够的同动作记录，先熟悉动作和记录 RPE。',apply:false};
  const complete=item=>item.logs.length>=Number(sets||1)&&item.logs.every(log=>log.count>=target);
  const latestComplete=complete(latest),latestRpe=Math.max(...latest.logs.map(log=>Number(log.rpe)||0));
  const allReady=(history||[]).slice(0,2).length>=2&&(history||[]).slice(0,2).every(item=>complete(item)&&Math.max(...item.logs.map(log=>Number(log.rpe)||0))<=Number(ruleValue?.maxRpeToConsiderIncrease||8));
  const lastWeight=latest.logs.find(log=>Number.isFinite(log.kg)&&log.kg>0)?.kg;
  const context=weekSets?'本周主肌群已记录 '+weekSets+' 组；这只是训练背景，不是硬性达标线。':'';
  if(!latestComplete)return {kind:'先补足次数',label:'先补足目标次数',reason:'上次有组数未达到目标（'+latest.logs.map(log=>log.count).join('、')+' / '+target+'），先保持重量并把动作做稳。 '+context,apply:false};
  if(latestRpe>=9)return {kind:'保持',label:'保持或适当减重',reason:'上次完成目标但最高 RPE 为 '+latestRpe+'，先保证动作质量，不急着加重。 '+context,apply:false};
  if(allReady&&lastWeight){
    const percent=Number(ruleValue?.maxIncreasePercent)||0.025,rounding=Number(ruleValue?.roundingKg)||0.5;
    const delta=Math.max(rounding,Math.round(lastWeight*percent/rounding)*rounding),suggested=Math.round((lastWeight+delta)*100)/100;
    return {kind:'考虑小幅加重',label:'填入 '+suggested+' kg',reason:'最近两次都完成目标次数，RPE 均不高于 '+(ruleValue?.maxRpeToConsiderIncrease||8)+'；可考虑增加约 '+delta+' kg。'+context,apply:true,kg:suggested};
  }
  return {kind:'保持',label:'保持当前重量',reason:'上次完成目标，但还没有连续两次满足加重条件；先保持并继续记录 RPE。 '+context,apply:false};
}
function progressionSuggestion(m,st){
  const rule=window.evidenceRuleForAutomation?.('RT_PROGRESSION_RULE');
  if(!rule)return null;
  return decideProgressionSuggestion(suggestionSessions(m.id),Number(st.target)||0,Number(st.sets)||1,rule.value,currentWeekMuscleSets(m.muscle));
}
function progressionHint(m,st,last){
  const suggestion=progressionSuggestion(m,st);
  if(!suggestion)return '';
  const estimate=Number.isFinite(last?.kg)&&Number.isFinite(last?.count)&&last.count>0&&last.count<=30?',估算 1RM 约 '+(Math.round(last.kg*(1+last.count/30)*10)/10)+' kg':'';
  const source='依据：'+suggestion.kind+'；仅作保守建议，复核日期 '+(window.evidenceRule?.('RT_PROGRESSION_RULE')?.reviewDueAt||'—')+'。';
  const action=suggestion.apply?btn('suggestion:apply:'+m.id+':'+suggestion.kg,suggestion.label,'secondary full'):'<span class="suggestionLabel">'+esc(suggestion.label)+'</span>';
  return '<div class="progressHint"><b>训练调整建议 · '+esc(suggestion.kind)+'</b><span>'+esc(suggestion.reason+estimate)+'</span><small>'+esc(source)+'</small>'+action+'</div>';
}
window.LiftdayTrainingLogic={decideProgressionSuggestion};
function initDraft(){
  const s=db.session,st=activeStep();s.timer=null;s.draft=null;
  if(!st)return;
  const last=s.logs.slice().reverse().find(l=>!l.skip&&l.id===st.id)||previous(st.id);
  s.draft={kg:last?.kg??'',count:st.target,rpe:'',cardioIntensity:last?.intensity||''};
}
let safetyPendingOne;
function safetyScreen(one){
  safetyPendingOne=one||'';
  modal('训练前安全自查',`<p class="muted">这只是开始训练前的自查提醒，不是医疗诊断或经过验证的医学筛查。课程按健康成年人设计；如你有慢性病、近期手术、妊娠或正在用药，请先按专业建议安排运动。</p><p class="muted"><a href="https://eparmedx.com/wp-content/uploads/2025/01/PARQPlus2025Fillable.pdf" target="_blank" rel="noopener noreferrer">查看官方 PAR-Q+ 2025 完整问卷</a>。App 不改写、不复刻官方问卷。</p>
  <label class="checkline"><input id="safety-risk-cardiac" type="checkbox"> 我目前或近期有胸痛、晕厥、异常气促，或曾被告知需要限制运动。</label>
  <label class="checkline"><input id="safety-risk-injury" type="checkbox"> 我有未评估的急性伤病、明显疼痛或器械相关不适。</label>
  <label class="checkline"><input id="safety-clear" type="checkbox"> 上述情况均不适用；训练中如出现不适，我会立即停止。</label>
  <p class="pg-error" id="safety-error" role="alert"></p>
  ${btn('safety:confirm','确认并开始','primary full')}${btn('close','暂不开始','secondary full')}`,true)
}
function confirmSafetyScreen(){
  const error=$('#safety-error'),risk=$('#safety-risk-cardiac')?.checked||$('#safety-risk-injury')?.checked,clear=$('#safety-clear')?.checked;
  if(risk){if(error)error.textContent='当前勾选情况不适合直接开始。请先咨询医生或合格的运动专业人员。';return}
  if(!clear){if(error)error.textContent='请确认上述情况均不适用后再开始。';return}
  db.safety={cleared:true,checkedAt:Date.now()};save();const one=safetyPendingOne;safetyPendingOne='';shut();begin(one)
}
function begin(one){
  if(db.session){go('train');return}
  if(!db.safety?.cleared){safetyScreen(one);return}
  const items=one?[newItem(one)]:copy(steps());
  db.session={name:one?move(one).name:course(db.plan).name,start:Date.now(),steps:items,logs:[],timer:null,paused:0,hold:null,draft:null};
  initDraft();save();go('train')
}
function deltaFromTimer(t){return Math.max(0,Math.ceil((t.end?t.end-Date.now():t.left)/1000))}
function tick(){
  const s=db.session;if(!s||screen!=='train')return;
  if($('#elapsed'))$('#elapsed').textContent=clock(Math.floor(elapsed(s)/1000));
  const timer=s.timer;
  if(timer?.end&&deltaFromTimer(timer)===0){
    const was=timer.mode;s.timer=null;save();train();toast(was==='work'?'计时结束，请确认实际完成量':'休息结束，准备好再继续');return
  }
  if($('#cd')&&timer)$('#cd').textContent=clock(deltaFromTimer(timer));
}
function counter(field,label,n,min,max,step){
  return `<div class="counter"><b>${label}</b><div class="adjust">${ib('dec:'+field,'minus','减少'+label)}
  <input id="${field}" type="number" min="${min}" max="${max}" step="${field==='kg'?'any':1}" value="${n}" inputmode="${field==='kg'?'decimal':'numeric'}" placeholder="—" aria-label="${label}" data-step="${step}" required>
  ${ib('inc:'+field,'plus','增加'+label)}</div></div>`
}
function train(){
  const s=db.session;if(!s){go('home');return}
  const pos=current(s),st=s.steps[pos],m=st&&move(st.id),done=s.logs.filter(l=>!l.skip).length;
  const recorded=s.logs.filter(l=>l.pos===pos&&!l.skip).length,last=m&&previous(m.id);
  const t=s.timer;
  const title=`<div class="split trainingTitle">${btn('nav:home',ic('chevron-left',18)+'今天','linkbtn')}<b>${esc(s.name)}</b>${btn('finish','结束','linkbtn red')}</div>
  <div class="split tracktitle"><span>${st?`${stepGroup(st)?'超级组 '+stepGroup(st)+' · ':''}${st.phase} · 第 ${recordedSets(s,pos)+1} / ${st.sets} 组`:'训练结束'}</span><span class="row">${ic('clock-3',16)}<span id="elapsed">${clock(Math.floor(elapsed(s)/1000))}</span></span></div>
  <div class="track">${s.steps.map((item,i)=>`<i class="${i===pos?'here':i<pos||pos===-1?'done':''}"></i>`).join('')}</div>`;
  let main='';
  if(s.hold)main=`<div class="centered"><h2>训练已暂停</h2><p>已完成 ${done} 组，训练时间和倒计时已暂停。</p>${btn('unpause',ic('play')+'继续训练','primary full')}</div>`;
  else if(!st)main=`<div class="centered">${ic('circle-check',50)}<h2>${done?'本次训练已结束':'所有动作已跳过'}</h2><p>共记录 ${done} 组，跳过 ${s.logs.filter(l=>l.skip).length} 项。</p>${btn('finish',done?'保存训练':'退出跟练','primary full')}</div>`;
  else if(t?.mode==='rest')main=`<div class="centered"><h2>组间休息</h2><p>已记录 ${logLabel(s.logs.at(-1))}</p><div class="bigtime" id="cd">${clock(deltaFromTimer(t))}</div>
  <div class="row center timerControls">${btn('more','＋ 15 秒','secondary timerControl')}${btn('timerToggle',ic(t.end?'pause':'play',16)+(t.end?'暂停计时':'继续计时'),'secondary timerControl')}</div>
  <div class="upnext">${thumb(m.id)}<div><div class="muted">下一组</div><h3>${m.name} · 第 ${recorded+1} 组</h3></div></div>
  ${btn('timerStop','结束休息','primary full')}</div>`;
  else main=`<div class="split"><div><h2>${m.name}</h2><p class="muted">${st.phase} · 第 ${recorded+1} / ${st.sets} 组</p></div>${btn('detail:'+m.id,ic('book-open',17)+'动作要点','linkbtn')}</div>
  ${instruction(m)}<div class="motivation">${esc(st.note||m.cue)}${m.id==='deadbug'?' 左右各做一次计为一次。':''}</div>
  ${m.education?.cues?.length?`<div class="sessionCues" aria-label="动作口令">${m.education.cues.slice(0,3).map(item=>`<span>${esc(item.text||item)}</span>`).join('')}</div>`:''}
  ${db.notes[m.id]?`<p class="muted">我的设置 · ${esc(db.notes[m.id])}</p>`:''}
  ${last?`<p class="muted">上次记录 · ${logLabel(last)}，请核实器械与负荷</p>${progressionHint(m,st,last)}`:''}
  ${timed(m)?`<div class="singleTimer">${t?`<strong id="cd">${clock(deltaFromTimer(t))}</strong>${btn('timerToggle',ic(t.end?'pause':'play',16)+(t.end?'暂停':'继续'),'secondary timerControl')}${btn('timerStop','结束计时','linkbtn timerStopControl')}`:btn('timer',ic('timer')+`开始计时`,'secondary timerControl full')}</div>`:''}
  <div class="entry">${loaded(m)?counter('kg',(m.id==='fly'?'单侧配重':m.unit)+'（kg）',s.draft.kg,0,1500,m.unit==='单只'?0.5:2.5):''}
  ${counter('count',['dbrow','kickback'].includes(m.id)?'每侧次数':'完成'+qty(m),s.draft.count,1,3600,1)}
   ${timed(m)?`<div class='cardioIntensity'><label for='cardio-intensity'>活动强度（可选）</label><select id='cardio-intensity'><option value=''>未分类</option><option value='moderate' ${s.draft.cardioIntensity==="moderate"?"selected":""}>中等强度</option><option value='vigorous' ${s.draft.cardioIntensity==="vigorous"?"selected":""}>高强度</option></select><small>未分类分钟会单独列出，不计入有氧目标折算。</small></div>`:''}
   ${!timed(m)?`<div class='rpeRow'><label for='rpe'>本组用力感（RPE，可选）</label><select id='rpe'><option value=''>未记录</option>${Array.from({length:10},(_,i)=>i+1).map(n=>`<option value="${n}" ${Number(s.draft.rpe)===n?"selected":""}>${n} · ${n<=3?"轻松":n<=5?"较轻":n<=7?"吃力但稳定":n<=9?"非常吃力":"极限"}</option>`).join("")}</select></div>`:''}
  ${btn('copyLast',ic('copy',15)+'复制上组','secondary full copySet')}</div>
  ${btn('log',ic('check')+(recorded+1<st.sets&&st.rest?'记录本组并休息':pos===s.steps.length-1&&recorded+1===st.sets?'记录并完成':'记录本组'),'primary full mainrecord')}
  <div class="split minor">${btn('swap',ic('repeat-2',17)+'换动作','linkbtn actionControl swapControl')}${btn('skip','跳过此项','linkbtn actionControl skipControl')}</div>`;
  app.innerHTML=`<div class="trainingWrap">${title}<section class="panel session">${main}</section><div class="split footTrain">${s.logs.length?btn('undo',ic('undo-2',17)+'撤销上一步','linkbtn actionControl'):'<span></span>'}${st&&!s.hold?btn('pause',ic('pause',16)+'暂停训练','linkbtn actionControl'):''}</div><p class="caption">如有疼痛、眩晕或器械异常，请立即停止训练。</p></div>`
}
function commit(skip){
  const s=db.session,st=activeStep();if(!st||s.hold||s.timer?.mode==='rest')return;
  const pos=current(s),m=move(st.id);
  if(!skip){for(const field of ['#kg','#count']){let el=$(field);if(el&&!el.reportValidity())return}}
  s.logs.push({id:m.id,pos,skip,kg:!skip&&loaded(m)?$('#kg').valueAsNumber:null,count:skip?1:$('#count').valueAsNumber,rpe:!skip&&$('#rpe')?.value?Number($('#rpe').value):null,intensity:!skip&&timed(m)?($('#cardio-intensity')?.value||''):null,at:Date.now()});
  initDraft();if(!skip&&st.rest&&groupRestAfter(s,pos))s.timer={mode:'rest',end:Date.now()+st.rest*1000,left:0};
  save();train();window.scrollTo(0,0)
}
function undo(){
  const s=db.session,l=s.logs.pop();if(!l)return;
  if(s.steps[l.pos].id!==l.id){s.steps[l.pos].id=l.id;s.steps[l.pos].note=move(l.id).cue;s.steps[l.pos].target=l.count}
  initDraft();if(!l.skip)s.draft={kg:l.kg??'',count:l.count,rpe:l.rpe??''};save();train()
}
function freeze(t){if(t?.end){t.left=Math.max(0,t.end-Date.now());t.end=0}}
function askEnd(){
  const s=db.session,done=s.logs.filter(l=>!l.skip).length;
  modal('结束训练',`<p>已完成 ${done} 组，累计 ${clock(Math.floor(elapsed(s)/1000))}。${done?'保存后可以在进度页回顾。':'还没有可以保存的组。'}</p>${done?`<h3>本次感觉</h3>${group('effort',['轻松','适中','吃力'].map(k=>[k,k]),s.feel||'适中')}${btn('saveSession','保存到训练记录','primary full')}`:''}${btn('close','返回跟练','secondary full')}${btn('discard','放弃本次记录','linkbtn red full')}`)
}
function finish(){
  const s=db.session;if(!s.logs.some(l=>!l.skip))return;
  s.end=Date.now();s.elapsed=elapsed(s);s.feel=s.feel||'适中';s.timer=null;s.draft=null;s.hold=null;
  db.history.unshift(s);db.session=null;const ok=save();go('history');review(0,ok)
}


/* Evidence-backed weekly plan generator. It returns data only; the UI decides how to present or save it. */
(() => {
  'use strict';
  const clone=value=>JSON.parse(JSON.stringify(value));
  const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
  const rule=id=>window.evidenceRule?.(id)||null;
  const automationRule=id=>window.evidenceRuleForAutomation?.(id)||null;
  const ruleValue=id=>rule(id)?.value||{};
  const automationValue=id=>automationRule(id)?.value||{};
  const goalLabels={health:'一般健康',hypertrophy:'肌肥大',strength:'力量提升'};
  const experienceLabels={beginner:'入门',intermediate:'有训练经验'};
  const dayPatterns={2:['周一','周四'],3:['周一','周三','周六'],4:['周一','周二','周四','周六']};
  const weekdayLabels=['周日','周一','周二','周三','周四','周五','周六'];
  const defaultInput={goal:'health',frequency:3,minutes:45,experience:'beginner'};

  function normalizeInput(input={}){
    const rawFrequency=Number(input.frequency);
    const frequency=clamp(Number.isFinite(rawFrequency)?Math.round(rawFrequency):defaultInput.frequency,2,4);
    const minutes=[30,45,60].includes(Number(input.minutes))?Number(input.minutes):defaultInput.minutes;
    const goal=Object.hasOwn(goalLabels,input.goal)?input.goal:defaultInput.goal;
    const experience=Object.hasOwn(experienceLabels,input.experience)?input.experience:defaultInput.experience;
    return {goal,frequency,minutes,experience,requestedFrequency:Number.isFinite(rawFrequency)?Math.round(rawFrequency):frequency};
  }

  function planIds(input){
    if(input.experience==='beginner'){
      if(input.frequency===2)return input.goal==='strength'?['starter','strength']:['starter','mix'];
      if(input.frequency===3)return input.goal==='hypertrophy'?['starter','upper','mix']:['starter','strength','mix'];
      return ['starter','upper','strength','mix'];
    }
    if(input.frequency===2)return input.goal==='hypertrophy'?['upper','strength']:['strength','mix'];
    if(input.frequency===3)return input.goal==='hypertrophy'?['upper','strength','upper']:['strength','upper','mix'];
    return input.goal==='strength'?['strength','upper','strength','mix']:['upper','strength','upper','mix'];
  }

  function variantFor(plan,minutes){
    return plan?.variants?.[minutes]||plan?.variants?.[45]||Object.values(plan?.variants||{})[0]||[];
  }

  function sessionForDate(sessions,date=new Date()){
    if(!Array.isArray(sessions)||!sessions.length||!date||typeof date.getDay!=='function'||!Number.isFinite(date.getTime?.()))return null;
    return sessions.find(session=>session.day===weekdayLabels[date.getDay()])||null;
  }

  function generate(input={}){
    const normalized=normalizeInput(input);
    const frequencyRule=automationRule('RT_FREQUENCY_MIN');
    const volumeRule=rule('RT_WEEKLY_VOLUME_REFERENCE');
    const restRule=rule('RT_REST_INTERVAL_DEFAULT');
    const minFrequency=Number(frequencyRule?.value?.min)||2;
    // Guarded/candidate rules are shown as context only. Automatic plan generation uses product defaults.
    const volumeReference=null;
    const restMin=60;
    const restMax=120;
    const warnings=[];
    if(normalized.requestedFrequency<minFrequency)warnings.push(`已按每周至少 ${minFrequency} 天抗阻训练的规则调整频率。`);
    if(normalized.goal==='hypertrophy'&&normalized.experience==='beginner')warnings.push('肌肥大目标从较低训练量开始，先观察动作质量、RPE 和恢复，再逐步增加组数。');
    const ids=planIds(normalized),days=dayPatterns[normalized.frequency]||dayPatterns[3];
    const sessions=ids.map((planId,index)=>{
      const plan=window.PLANS?.find(item=>item.id===planId);
      return {
        day:days[index]||`第 ${index+1} 天`,
        planId,
        name:plan?.name||planId,
        tag:plan?.tag||'',
        minutes:normalized.minutes,
        steps:clone(variantFor(plan,normalized.minutes))
      };
    });
    const rules=[frequencyRule,volumeRule,restRule].filter(Boolean).map(item=>({id:item.id,name:item.name,status:item.status,automation:item.automation,limitations:item.limitations,reviewDueAt:item.reviewDueAt}));
    return {
      version:1,
      createdAt:Date.now(),
      input:normalized,
      sessions,
      targets:{minimumFrequency:minFrequency,volumeReference,restRange:[restMin,restMax]},
      rules,
      warnings
    };
  }

  window.LiftdayPlanner={
    goalLabels,
    experienceLabels,
    normalizeInput,
    generate,
    sessionForDate
  };
})();

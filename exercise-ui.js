/* UI adapters for the supplemental CC0 exercise library. */
(() => {
  const muscleZh = {
    chest:'胸部', back:'背部', shoulders:'肩部', biceps:'手臂', triceps:'手臂', forearms:'前臂', forearm:'前臂',
    quadriceps:'大腿前侧', quads:'大腿前侧', hamstrings:'大腿后侧', glutes:'臀部', calves:'小腿', abs:'核心', obliques:'侧腹',
    lower_back:'下背部', lowerBack:'下背部', upper_back:'上背部', upperBack:'上背部', middleBack:'中背部', lats:'背阔肌', traps:'斜方肌', hip_flexors:'髋屈肌', hipFlexors:'髋屈肌', adductors:'大腿内侧',
    abductors:'臀中肌', neck:'颈部', full_body:'全身', cardio:'有氧', mobility:'活动度', hands:'手部', feet:'足部',
    rear_delts:'后束肩', rearDelts:'后束肩', rotator_cuff:'肩袖', rotatorCuff:'肩袖', tibialis:'胫骨前肌', thoracic:'胸椎', itBand:'髂胫束', palmar:'手掌', plantar:'足底'
  };
  const equipmentZh = {
    barbell:'杠铃', dumbbell:'哑铃', kettlebell:'壶铃', cable:'绳索', machine:'器械', bodyweight:'自重',
    bench:'平凳', bands:'弹力带', band:'弹力带', pullupBar:'单杠', dipBars:'双杠', plate:'杠铃片',
    ezBar:'曲杆', ball:'药球', roller:'泡沫轴', lacrosse:'按摩球', box:'训练箱', sled:'雪橇'
  };
  const levelZh = { beginner:'入门', intermediate:'中级', advanced:'高级' };
  const primary = x => muscleZh[x] || x.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('_',' ');
  const gear = x => (x||[]).map(v => equipmentZh[v] || v.replaceAll('_',' ')).join('、') || '徒手';
  const weighted = x => (x||[]).some(v => !['bodyweight','roller','lacrosse','mobility'].includes(v));
  window.EXTRA_MOVES = (window.EXTRA_EXERCISES || []).map(x => ({
    id: 'ex-' + x.slug,
    sourceId: x.id,
    slug: x.slug,
    name: x.nameZh || x.name,
    en: x.name,
    equipment: gear(x.equipment),
    muscle: primary(x.primaryMuscle),
    level: levelZh[x.level] || x.level,
    unit: weighted(x.equipment) ? '配重' : '自重',
    cue: (x.cues || []).join('；'),
    setup: '这是 Workout Free Videos 的通用动作提示。请先核对现场器械型号、锁扣和活动空间；不同机型以厂家铭牌和现场说明为准。',
    steps: (x.cues || []),
    techniqueCues: (x.cues || []),
    mistake: '如果出现疼痛、失去控制或需要借力完成，请停止并降低难度；如不确定器械调节，先请场馆人员示范。',
    alts: [],
    source: 'Workout Free Videos · CC0-1.0',
    url: 'https://github.com/namnq/workout-free-videos',
    video: x.video ? {...x.video, url: `https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@v2.0.0/${x.video.sourcePath}`} : null,
    license: 'CC0-1.0'
  }));
  window.ALL_MOVES = [...(window.MOVES || []), ...window.EXTRA_MOVES];
})();

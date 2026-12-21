/* UI adapters for the supplemental CC0 exercise library. */
(() => {
  const SOURCE_COMMIT = '723c84faac2cb6e09c3d3efda4e2b64753c3bd29';
  // These upstream records do not demonstrate their named movement/setup.
  // Suppress their media until corrected source assets are available.
  const sourceMismatches = new Set(['machine-shrug', 'hip-flexor-lacrosse-ball', 'plantar-fascia-lacrosse-ball']);
  window.CONTENT_AUDIT_SOURCE_MISMATCHES = sourceMismatches;
  const bilibiliSearch = query => `https://search.bilibili.com/all?keyword=${encodeURIComponent(query + ' 标准动作 教学')}`;
  const strictCuratedVideo = {
    dbpress: 'dumbbell-bench-press',
    pulldown: 'lat-pull-down',
    row: 'seated-cable-row',
    goblet: 'dumbbell-goblet-squat',
    curl: 'seated-leg-curl',
    extension: 'leg-extension',
    raise: 'dumbbell-lateral-raise',
    hammer: 'standing-hammer-curl',
    bridge: 'bodyweight-glute-bridge',
    deadbug: 'dead-bug'
  };
  window.CURATED_POSTERS = Object.fromEntries(Object.entries(strictCuratedVideo).map(([id, slug]) => [id, `./assets/exercises/${slug}.webp`]));
  // These are independently licensed, exact-match recordings. Keep them
  // separate from the CC0 slug map so the UI can show the correct source and
  // rights notice for each file.
  const licensedCurated = {
    press: {
      video: './assets/curated-licensed/cdc-press.mp4',
      poster: './assets/curated-licensed/cdc-press.jpg',
      sourceName: 'CDC · Muscle Strengthening at the Gym — Chest Press',
      sourceUrl: 'https://www.cdc.gov/physicalactivity/videos/Chest_press_Ipod-Lg.mp4',
      license: 'Public domain · U.S. federal government work'
    },
    legpress: {
      video: './assets/curated-licensed/cdc-legpress.mp4',
      poster: './assets/curated-licensed/cdc-legpress.jpg',
      sourceName: 'CDC · Muscle Strengthening at the Gym — Seated Leg Press',
      sourceUrl: 'https://www.cdc.gov/physicalactivity/videos/Seated_Leg_Press_and_Tip_Ipod-Lg.mp4',
      license: 'Public domain · U.S. federal government work'
    },
    hinge: {
      video: './assets/curated-licensed/dumbbell-romanian-deadlift-dvids.mp4',
      poster: './assets/curated-licensed/dumbbell-romanian-deadlift-dvids.jpg',
      sourceName: 'DVIDS · Dumbbell Romanian Deadlift',
      sourceUrl: 'https://www.dvidshub.net/video/548459/dumbbell-romanian-deadlift',
      license: 'Public domain · DVIDS page marked PUBLIC DOMAIN'
    }
  };
  // These are exact-match still images used when a verified video is not
  // available. Keep them separate from licensedCurated so the UI never
  // presents a cover-only asset as an embedded demonstration video.
  const coverOnlyCurated = {
    dbrow: {
      poster: './assets/curated-licensed/pexels-dbrow-29825221.jpg',
      sourceName: 'Pexels · Dedicated man lifting weights in modern gym',
      sourceUrl: 'https://www.pexels.com/photo/dedicated-man-lifting-weights-in-modern-gym-29825221/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '单臂哑铃划船，手掌支撑平凳'
    },
    squat: {
      poster: './assets/curated-licensed/pexels-squat-30500778.jpg',
      sourceName: 'Pexels · Fit woman performing squats during workout',
      sourceUrl: 'https://www.pexels.com/photo/fit-woman-performing-squats-during-workout-30500778/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '徒手深蹲，无杠铃或哑铃'
    },
    shoulder: {
      poster: './assets/curated-licensed/pexels-shoulder-34669288.jpg',
      sourceName: 'Pexels · Man exercising with shoulder press machine in gym',
      sourceUrl: 'https://www.pexels.com/photo/man-exercising-with-shoulder-press-machine-in-gym-34669288/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '坐姿器械推肩，双手握住上推把手'
    },
    fly: {
      poster: './assets/curated-licensed/pexels-fly-32695897.jpg',
      sourceName: 'Pexels · Man performing cable fly exercise in gym',
      sourceUrl: 'https://www.pexels.com/photo/man-performing-cable-fly-exercise-in-gym-32695897/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '站姿龙门架绳索夹胸'
    },
    biceps: {
      poster: './assets/curated-licensed/pexels-biceps-3763115.jpg',
      sourceName: 'Pexels · Young man working out with dumbbells',
      sourceUrl: 'https://www.pexels.com/photo/young-man-working-out-with-dumbbells-3763115/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '站姿单臂哑铃弯举'
    },
    triceps: {
      poster: './assets/curated-licensed/pexels-triceps-6243176.jpg',
      sourceName: 'Pexels · A man working out at the gym',
      sourceUrl: 'https://www.pexels.com/photo/a-man-working-out-at-the-gym-6243176/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '站姿绳索下压，直杆握法'
    },
    plank: {
      poster: './assets/curated-licensed/pexels-plank-8691940.jpg',
      sourceName: 'Pexels · Woman doing plank exercise',
      sourceUrl: 'https://www.pexels.com/photo/woman-doing-plank-exercise-8691940/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '前臂平板支撑'
    },
    treadmill: {
      poster: './assets/curated-licensed/pexels-treadmill-6455853.jpg',
      sourceName: 'Pexels · Energetic man walking on treadmill in gym',
      sourceUrl: 'https://www.pexels.com/photo/energetic-man-walking-on-treadmill-in-gym-6455853/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '跑步机步行'
    },
    bike: {
      poster: './assets/curated-licensed/pexels-bike-6456142.jpg',
      sourceName: 'Pexels · Man exercising on stationary bike',
      sourceUrl: 'https://www.pexels.com/photo/man-exercising-on-stationary-bike-6456142/',
      license: 'Pexels License · app display permitted; no standalone redistribution',
      matchNote: '直立健身车骑行'
    }
  };
  Object.entries(licensedCurated).forEach(([id, media]) => {
    window.CURATED_POSTERS[id] = media.poster;
  });
  Object.entries(coverOnlyCurated).forEach(([id, media]) => {
    window.CURATED_POSTERS[id] = media.poster;
  });
  window.LICENSED_CURATED_MEDIA = licensedCurated;
  window.COVER_ONLY_CURATED_MEDIA = coverOnlyCurated;
  window.CURATED_POSTER_KIND = Object.fromEntries([
    ...Object.keys(licensedCurated).map(id => [id, 'video-frame']),
    ...Object.keys(coverOnlyCurated).map(id => [id, 'cover-only'])
  ]);
  const mainlandSearch = {
    press:'坐姿推胸机', ilbph:'Hammer Strength IL-BPH 横握把 推胸', pushup:'跪姿俯卧撑', dbrow:'单臂哑铃划船 平凳支撑',
    legpress:'坐姿腿举机', squat:'徒手深蹲', shoulder:'坐姿推肩机', fly:'站姿绳索夹胸 龙门架',
    biceps:'站姿哑铃弯举', triceps:'绳索下压 三头肌', kickback:'俯身哑铃臂屈伸', hinge:'哑铃罗马尼亚硬拉',
    plank:'前臂平板支撑', treadmill:'跑步机 步行 安全 使用', bike:'直立健身车 座椅 调节 骑行'
  };
  const mainlandVideo = {
    pushup: { url:'https://www.bilibili.com/video/BV1pN4y157rD/', title:'跪姿俯卧撑｜动作要领与常见错误' },
    dbrow: { url:'https://www.bilibili.com/video/BV1ij411H773/', title:'单臂哑铃划船｜平凳支撑与发力路线' },
    legpress: { url:'https://www.bilibili.com/video/BV1E3ySYRE9G/', title:'腿举机 + 坐姿腿举机｜使用方法与动作要领' },
    squat: { url:'https://www.bilibili.com/list/ml2981935083?bvid=BV1Ae4y1o7xv&oid=557732507', title:'徒手深蹲｜标准动作教学' },
    shoulder: { url:'https://www.bilibili.com/video/BV15nRwYzEuv/', title:'坐姿推肩机｜器械调节与动作示范' },
    fly: { url:'https://www.bilibili.com/video/BV1F3411i78u/', title:'绳索夹胸｜龙门架动作教学' },
    biceps: { url:'https://www.bilibili.com/video/BV1Fp4y1d73D/', title:'哑铃弯举详解｜站姿动作教学' },
    triceps: { url:'https://www.bilibili.com/video/BV1fjMyzZEt5/', title:'绳索下压｜肱三头肌动作教学' },
    kickback: { url:'https://www.bilibili.com/video/BV1r441137t8/', title:'俯身哑铃臂屈伸｜动作示范与常见错误' },
    hinge: { url:'https://www.bilibili.com/video/BV1u84y1q795/', title:'哑铃罗马尼亚硬拉｜动作要领' },
    plank: { url:'https://www.bilibili.com/video/BV1mD4y1d7NF/', title:'前臂平板支撑｜标准姿势教学' }
  };
  const moveLabelMeta = {
    popular: {label:'热门动作', className:'popular', title:'根据多种主流健身 App 的训练记录整理的高频动作'},
    foundational: {label:'基础动作', className:'foundational', title:'覆盖推、拉、蹲、髋铰链或核心等基础动作模式'},
    beginnerGym: {label:'新手/商业健身房', className:'beginner-gym', title:'器械入口清晰，适合常见商业健身房和入门训练'}
  };
  const popularMoves = new Set(['dbpress','pulldown','squat','hinge','shoulder','row','raise','extension','legpress','biceps','triceps','dbrow','curl','press','fly']);
  const foundationalMoves = new Set(['press','dbpress','pushup','pulldown','row','dbrow','squat','goblet','legpress','shoulder','hinge','bridge','plank','deadbug']);
  const beginnerGymMoves = new Set(['press','pulldown','row','legpress','curl','extension','shoulder','fly','triceps','treadmill','bike','pushup','squat','goblet','biceps','raise','bridge']);
  const moveLabels = id => [
    popularMoves.has(id) ? 'popular' : null,
    foundationalMoves.has(id) ? 'foundational' : null,
    beginnerGymMoves.has(id) ? 'beginnerGym' : null
  ].filter(Boolean);
  const CONTENT_AUDIT_DATE = '2026-12-21';
  const contentAudit = (m, supplemental = false) => {
    const teachingDraft = supplemental && m.education?.contentLevel === 'curated-draft';
    return ({
    checkedAt: CONTENT_AUDIT_DATE,
    reviewStatus: teachingDraft ? 'curated-draft-unverified' : supplemental ? 'source-mapped-unverified' : 'curated-checked',
    coverStatus: supplemental ? (sourceMismatches.has(m.slug) ? 'source-mismatch' : 'source-slug') : ((m.slug || licensedCurated[m.id] || coverOnlyCurated[m.id]) ? 'strict-match-poster' : 'needs-real-poster'),
    equipmentStatus: supplemental ? 'source-mapped' : 'curated-checked',
    muscleStatus: teachingDraft ? 'curated-draft-unverified' : supplemental ? 'source-mapped-unverified' : 'curated-checked',
    primaryMuscle: m.primaryMuscleLabel || m.muscle,
    secondaryMuscles: m.secondaryMuscles || [],
    sourceKind: supplemental ? (sourceMismatches.has(m.slug) ? 'source-mismatch-blocked' : 'workout-free-videos-cc0') : (licensedCurated[m.id] ? 'licensed-curated-reference' : coverOnlyCurated[m.id] ? 'licensed-cover-only-reference' : 'curated-reference'),
    trainingPattern: m.trainingType || (m.unit === '分钟' ? '有氧' : m.unit === '秒' ? '计时控制' : '力量/阻力'),
    equipmentVariant: m.equipment || '未标注',
    confidence: supplemental ? 'medium' : (m.slug ? 'medium' : 'low'),
    sourceLocations: [{sourceId: m.sourceId || ('MOVE_SOURCE_' + String(m.id || '').toUpperCase()), scope: '动作名称、器械、主/协同肌群和训练模式字段；不是肌电百分比结论'}],
    requiresManualReview: supplemental
    });
  };
  window.CONTENT_AUDIT_DATE = CONTENT_AUDIT_DATE;
  window.MOVE_LABEL_META = moveLabelMeta;
  window.MOVE_LABEL_KEYS = {popular:'热门动作', foundational:'基础动作', beginnerGym:'新手/商业健身房'};
  window.moveLabels = moveLabels;

  const muscleZh = {
    chest:'胸部', back:'背部', shoulders:'肩部', biceps:'肱二头肌', triceps:'肱三头肌', forearms:'前臂', forearm:'前臂',
    quadriceps:'大腿前侧', quads:'大腿前侧', hamstrings:'大腿后侧', glutes:'臀部', calves:'小腿', abs:'核心', obliques:'侧腹',
    lower_back:'下背部', lowerBack:'下背部', upper_back:'上背部', upperBack:'上背部', middleBack:'中背部', lats:'背阔肌', traps:'斜方肌', hip_flexors:'髋屈肌', hipFlexors:'髋屈肌', adductors:'大腿内侧',
    abductors:'臀中肌', neck:'颈部', full_body:'全身', cardio:'有氧', mobility:'活动度', hands:'手部', feet:'足部',
    rear_delts:'后束肩', rearDelts:'后束肩', rotator_cuff:'肩袖', rotatorCuff:'肩袖', tibialis:'胫骨前肌', thoracic:'胸椎', itBand:'髂胫束', palmar:'手掌', plantar:'足底'
  };
  const equipmentZh = {
    barbell:'杠铃', dumbbell:'哑铃', kettlebell:'壶铃', cable:'绳索', machine:'器械', bodyweight:'自重',
    bench:'平凳', bands:'弹力带', band:'弹力带', pullupBar:'单杠', dipBars:'双杠', plate:'杠铃片',
    ezBar:'曲杆', ball:'瑞士球/稳定球', roller:'泡沫轴', lacrosse:'按摩球', box:'训练箱', sled:'雪橇'
  };
  const levelZh = { beginner:'入门', intermediate:'中级', advanced:'高级' };
  const typeZh = { compound:'复合动作', isolation:'孤立动作' };
  const primary = x => muscleZh[x] || x.replace(/([a-z])([A-Z])/g,'$1 $2').replaceAll('_',' ');
  const gear = x => (x||[]).map(v => equipmentZh[v] || v.replaceAll('_',' ')).join('、') || '徒手';
  const weighted = x => (x||[]).some(v => !['bodyweight','roller','lacrosse','mobility'].includes(v));
  const curatedMuscleMeta = {
    press:{primary:'胸部',secondary:['肱三头肌','前三角肌']}, ilbph:{primary:'胸部',secondary:['肱三头肌','前三角肌']}, dbpress:{primary:'胸部',secondary:['肱三头肌','前三角肌']}, pushup:{primary:'胸部',secondary:['肱三头肌','前三角肌','核心']},
    pulldown:{primary:'背阔肌',secondary:['肱二头肌','上背部']}, row:{primary:'上背部',secondary:['背阔肌','肱二头肌']}, dbrow:{primary:'背阔肌/上背部',secondary:['肱二头肌','核心']},
    legpress:{primary:'大腿前侧/臀部',secondary:['大腿内侧']}, squat:{primary:'大腿前侧/臀部',secondary:['大腿内侧','核心']}, goblet:{primary:'大腿前侧/臀部',secondary:['大腿内侧','核心']},
    curl:{primary:'大腿后侧',secondary:[]}, extension:{primary:'大腿前侧',secondary:[]}, shoulder:{primary:'肩部',secondary:['肱三头肌','斜方肌']}, raise:{primary:'肩部中束',secondary:['斜方肌']}, fly:{primary:'胸部',secondary:['前三角肌']},
    biceps:{primary:'肱二头肌',secondary:['前臂']}, hammer:{primary:'肱二头肌/肱肌',secondary:['前臂']}, triceps:{primary:'肱三头肌',secondary:[]}, kickback:{primary:'肱三头肌',secondary:[]},
    hinge:{primary:'大腿后侧/臀部',secondary:['下背部']}, bridge:{primary:'臀部',secondary:['大腿后侧','核心']}, plank:{primary:'核心',secondary:['肩部','臀部']}, deadbug:{primary:'核心',secondary:['髋屈肌']},
    treadmill:{primary:'下肢与心肺',secondary:[],trainingType:'有氧'}, bike:{primary:'下肢与心肺',secondary:[],trainingType:'有氧'}
  };
  const exerciseCorrections = {
    '90-90-hip-crossover':{primary:'髋部',secondary:['下背部','臀部'],trainingType:'活动度'}, 'rollover-into-v-sits':{primary:'核心',secondary:['大腿后侧','下背部'],trainingType:'活动度/核心控制'}, 'fire-hydrant-circles':{primary:'臀中肌',secondary:['髋部'],trainingType:'活动度'}, 'kneeling-posterior-hip-capsule-mobilization':{primary:'髋部',secondary:['臀部'],trainingType:'活动度'},
    'bent-over-low-pulley-rear-delt-fly':{primary:'后束肩',secondary:['上背部'],trainingType:'力量'}, 'smith-machine-deadlift':{primary:'大腿后侧/臀部',secondary:['下背部'],trainingType:'力量'}, 'superman':{primary:'下背部/臀部',secondary:['大腿后侧'],trainingType:'力量'}, 'good-mornings':{primary:'大腿后侧',secondary:['臀部','下背部'],trainingType:'力量'}, 'knee-break-ankle-mobilization':{primary:'踝部',secondary:['小腿'],trainingType:'活动度'},
    'concept-2-rowing-machine':{primary:'全身',secondary:['上背部','大腿前侧','臀部'],trainingType:'有氧'}, 'bodyweight-jump-squat':{primary:'大腿前侧/臀部',secondary:['小腿'],trainingType:'爆发力/有氧'}, 'barbell-thruster':{primary:'全身',secondary:['大腿前侧','肩部','臀部'],trainingType:'全身力量/体能'},
    'cable-face-pull':{primary:'后束肩/上背部',secondary:['肩袖','斜方肌'],trainingType:'力量'}, 'dumbbell-front-raise':{primary:'前三角肌',secondary:['上胸部'],trainingType:'力量'}, 'barbell-upright-row':{primary:'肩部/斜方肌',secondary:['肱二头肌','前臂'],trainingType:'力量'},
    'alternating-lateral-lunge-with-overhead-reach':{primary:'大腿内侧/臀部',secondary:['大腿前侧','核心','肩部'],trainingType:'动态热身/活动度'}, 'deep-squat-prying':{primary:'髋部/大腿内侧',secondary:['踝部'],trainingType:'活动度'}, 'rocking-frog-stretch':{primary:'大腿内侧/髋部',secondary:[],trainingType:'活动度'},
    'deadlifts':{primary:'臀部/大腿后侧',secondary:['大腿前侧','下背部','上背部'],trainingType:'力量'}, 'hyperextension':{primary:'臀部/大腿后侧',secondary:['下背部'],trainingType:'力量'}, 'barbell-back-squat':{primary:'大腿前侧/臀部',secondary:['大腿内侧','核心'],trainingType:'力量'}, 'leg-press':{primary:'大腿前侧/臀部',secondary:['核心'],trainingType:'力量'}, 'machine-hack-squat':{primary:'大腿前侧/臀部',secondary:['核心'],trainingType:'力量'}, 'exercise-ball-wall-squat':{primary:'大腿前侧/臀部',secondary:['核心'],trainingType:'力量'}, 'front-squat':{primary:'大腿前侧/臀部',secondary:['核心'],trainingType:'力量'}, 'dumbbell-goblet-squat':{primary:'大腿前侧/臀部',secondary:['大腿内侧','核心'],trainingType:'力量'},
    'standing-machine-calf-raise':{primary:'腓肠肌',secondary:['比目鱼肌'],trainingType:'力量'}, '45-degree-leg-press-calf-raise':{primary:'腓肠肌',secondary:['比目鱼肌'],trainingType:'力量'}, 'bodyweight-standing-calf-raise':{primary:'腓肠肌',secondary:['比目鱼肌'],trainingType:'力量'}, 'donkey-calf-raise':{primary:'腓肠肌',secondary:['比目鱼肌'],trainingType:'力量'}, 'seated-calf-raise':{primary:'比目鱼肌',secondary:['腓肠肌'],trainingType:'力量'}, 'seated-dumbbell-calf-raise':{primary:'比目鱼肌',secondary:['腓肠肌'],trainingType:'力量'},
    'it-band-foam-rolling':{primary:'大腿外侧（髂胫束区域）',secondary:['臀中肌'],trainingType:'放松'}, 'adductor-foam-rolling':{primary:'大腿内侧',secondary:[],trainingType:'放松'}, 'foam-rolling-anterior-calf':{primary:'小腿前侧',secondary:[],trainingType:'放松'},
    'palmar-fascia-lacrosse-ball':{primary:'手掌',secondary:['前臂'],trainingType:'放松'}, 'plantar-fascia-lacrosse-ball':{primary:'足底',secondary:[],trainingType:'放松'}, 'neck-tiger-tail':{primary:'颈部',secondary:['斜方肌'],trainingType:'放松'},
    'bench-t-spine-mobilization':{primary:'胸椎',secondary:['背部','肩部'],trainingType:'活动度'}, 'quadruped-extension-rotation':{primary:'胸椎',secondary:['上背部'],trainingType:'活动度'}, 'foam-rolling-thoracic-spine':{primary:'胸椎',secondary:['上背部'],trainingType:'放松'},
    'cradle-walk':{primary:'髋部',secondary:['臀部'],trainingType:'活动度'}, 'cradle-walk-to-forward-lunge':{primary:'髋部/腿部',secondary:['臀部','大腿前侧'],trainingType:'活动度'}, 'foam-rolling-hip-flexor':{primary:'髋屈肌',secondary:['大腿前侧'],trainingType:'放松'}, 'hip-flexor-lacrosse-ball':{primary:'髋屈肌',secondary:[],trainingType:'放松'}
  };
  const supplementalEducation = x => {
    const specificDraft = window.MOVE_CONTENT?.['ex-' + x.slug];
    if (specificDraft) return specificDraft;
    return ({
    version: 1,
    contentLevel: 'source-mapped',
    preparation: {
      equipmentAdjustments: `先核对${gear(x.equipment)}、锁扣和活动空间，按现场器械铭牌调整。`,
      bodyPosition: '先从能保持身体稳定、无痛的起始位开始。',
      gripOrStance: '按来源动作提示摆位，不为了追求幅度而牺牲稳定。',
      startCheck: '先用低难度或小幅度试做，确认动作路径可控。'
    },
    cues: (x.cues || []).slice(0, 3).map(text => ({text, type: 'source'})),
    romControl: {
      range: '本条仅整理来源记录，未完成逐帧人工核验；以无痛、可控范围为准。',
      tempo: '保持可控速度，避免借力和反弹。',
      pause: '需要停顿时，以能保持姿势和呼吸为准。',
      stopRule: '出现疼痛、失去控制或器械设置不确定时停止并核对现场说明。'
    },
    faultFix: [{fault: '动作路径或器械设置与名称不一致', fix: '停止使用该素材，核对器械铭牌、源记录和动作详情反馈。', severity: 'caution'}],
    individualFit: [{when: '身高、肢体比例或活动度不同', adjustment: '优先调整站距、握距、座椅和动作幅度，保持无痛可控。', reason: '来源映射不等于对所有人都适用的唯一姿势。'}],
    safety: {
      stop: '疼痛、头晕、胸闷、失去控制或无法确认器械设置时停止。',
      setupCheck: '不同机型的调节刻度和安全挡不能直接套用。'
    },
    evidence: [{
      sourceId: 'WORKOUT_FREE_VIDEOS',
      title: 'Workout Free Videos',
      url: 'https://github.com/namnq/workout-free-videos',
      kind: 'open-source-record',
      claimScope: '动作名称、器械字段、原始口令和同名媒体的来源映射',
      checkedAt: CONTENT_AUDIT_DATE
    }],
    checkedAt: CONTENT_AUDIT_DATE
    });
  };
  window.EXTRA_MOVES = (window.EXTRA_EXERCISES || []).map(x => {
    const correction = exerciseCorrections[x.slug] || {};
    return {
    id: 'ex-' + x.slug,
    sourceId: x.id,
    slug: x.slug,
    name: x.nameZh || x.name,
    en: x.name,
    equipment: gear(x.equipment),
    // Keep the broad legacy category stable for filters and plan-volume groups;
    // the more precise anatomy label is exposed separately below.
    muscle: ['biceps','triceps'].includes(x.primaryMuscle) ? '手臂' : primary(x.primaryMuscle),
    primaryMuscleLabel: correction.primary || primary(x.primaryMuscle),
    secondaryMuscles: (correction.secondary || x.secondaryMuscles || []).map(primary),
    trainingType: correction.trainingType || typeZh[x.type] || '',
    level: levelZh[x.level] || x.level,
    unit: weighted(x.equipment) ? '配重' : '自重',
    cue: (x.cues || []).join('；'),
    setup: '这是 Workout Free Videos 的通用动作提示。请先核对现场器械型号、锁扣和活动空间；不同机型以厂家铭牌和现场说明为准。',
    steps: (x.cues || []),
    techniqueCues: (x.cues || []),
    mistake: '如果出现疼痛、失去控制或需要借力完成，请停止并降低难度；如不确定器械调节，先请场馆人员示范。',
    education: supplementalEducation(x),
    alts: [],
    source: 'Workout Free Videos · CC0-1.0',
    url: 'https://github.com/namnq/workout-free-videos',
    video: x.video && !sourceMismatches.has(x.slug) ? {...x.video, url: `./assets/exercises/${x.slug}.mp4`, sourceCommit: SOURCE_COMMIT, sourceKind: 'cc0-local'} : null,
    videoStatus: sourceMismatches.has(x.slug) ? 'source-mismatch' : x.video ? 'local-source' : 'search-only',
    labels: [],
    contentAudit: null,
    videoSearchUrl: bilibiliSearch(x.nameZh || x.name),
    license: 'CC0-1.0'
    };
  });
  (window.MOVES || []).forEach(m => {
    const slug = strictCuratedVideo[m.id];
    if(slug){
      m.slug = slug;
      m.posterUrl = `./assets/exercises/${slug}.webp`;
      m.video = {url:`./assets/exercises/${slug}.mp4`, posterUrl:m.posterUrl, sourcePath:`media/video/${slug}.mp4`, sourceCommit:SOURCE_COMMIT, sourceKind:'cc0-local'};
      m.videoStatus = 'strict-match';
    }
    const licensed = licensedCurated[m.id];
    if(licensed){
      m.posterUrl = licensed.poster;
      m.video = {url:licensed.video, posterUrl:licensed.poster, sourceUrl:licensed.sourceUrl, sourceName:licensed.sourceName, license:licensed.license, sourceKind:'licensed-local'};
      m.videoStatus = 'licensed-local';
      m.mediaLicense = licensed.license;
    }
    const coverOnly = coverOnlyCurated[m.id];
    if(coverOnly){
      m.posterUrl = coverOnly.poster;
      m.coverOnly = true;
      m.coverSource = {
        sourceName: coverOnly.sourceName,
        sourceUrl: coverOnly.sourceUrl,
        license: coverOnly.license,
        matchNote: coverOnly.matchNote
      };
      m.mediaLicense = coverOnly.license;
      if(!m.videoStatus)m.videoStatus = 'cover-only';
    }
    if(!m.videoStatus)m.videoStatus=m.video?'local-source':'search-only';
    if(!m.video && mainlandVideo[m.id]){
      m.mainlandVideo = {...mainlandVideo[m.id], checkedAt:'2026-12-21', sourceKind:'bilibili-external'};
      m.videoStatus = 'mainland-external';
    }
    const education = window.MOVE_CONTENT?.[m.id] || null;
    m.education = education ? {
      ...education,
      evidence: [
        ...(m.source && m.url ? [{sourceId:`MOVE_SOURCE_${m.id.toUpperCase()}`,title:m.source,url:m.url,kind:'movement-reference',claimScope:'动作卡已有外部参考；页面教学文字为应用自写摘要',checkedAt:CONTENT_AUDIT_DATE}] : []),
        ...(education.evidence || [])
      ],
      referenceBasis: education.referenceBasis || []
    } : null;
    const curatedMeta = curatedMuscleMeta[m.id] || {};
    m.primaryMuscleLabel = curatedMeta.primary || m.muscle;
    m.secondaryMuscles = curatedMeta.secondary || [];
    m.trainingType = curatedMeta.trainingType || '';
    m.labels = moveLabels(m.id);
    m.contentAudit = contentAudit(m, false);
    const query = mainlandSearch[m.id] || m.name;
    m.videoSearchUrl = bilibiliSearch(query);
  });
  window.EXTRA_MOVES.forEach(m => { m.contentAudit = contentAudit(m, true); });
  // The release bridge applies name-based deduplication after this adapter.
  // Keep the pre-bridge set under RAW_MOVES rather than exposing a misleading
  // `ALL_MOVES` count during boot.
  window.RAW_MOVES = [...(window.MOVES || []), ...window.EXTRA_MOVES];
  window.ALL_MOVES = window.RAW_MOVES;
})();

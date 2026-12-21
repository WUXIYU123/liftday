/*
 * Structured teaching notes for the 25 curated movements.
 *
 * The Chinese text is original app copy. Sources are kept as links and
 * evidence metadata; copyrighted books, articles, images, and videos are not
 * copied into the app. Keep this file small enough to review movement by
 * movement and add a new checkedAt date when a note changes.
 */
(() => {
  const checkedAt = '2026-12-21';
  const ref = (sourceId, title, url, kind, claimScope) => ({sourceId, title, url, kind, claimScope, checkedAt});
  const refs = {
    ace: ref('ACE_EXERCISE_LIBRARY', 'ACE Exercise Library', 'https://www.acefitness.org/resources/everyone/exercise-library/', 'official-library', '大众友好的起始姿势、执行步骤和基础安全提示'),
    mayo: ref('MAYO_EXERCISE_GUIDE', 'Mayo Clinic Exercise Videos', 'https://www.mayoclinic.org/healthy-lifestyle/fitness', 'clinical-exercise-guide', '基础动作演示与一般安全边界'),
    life: ref('LIFE_FITNESS_MANUAL', 'Life Fitness 官方设备手册', 'https://support.lifefitness.com/hc/en-us', 'manufacturer-manual', '器械调节、急停和设备使用检查'),
    cleveland: ref('CLEVELAND_CORE', 'Cleveland Clinic Core Exercises', 'https://health.clevelandclinic.org/best-core-exercises', 'health-system-guide', '核心动作的基础执行和停止提示'),
    puregym: ref('PUREGYM_WEIGHT_GUIDE', 'PureGym Weight Training Guide', 'https://www.puregym.com/blog/full-body-workout-with-weights/', 'gym-guide', '哑铃动作的基本准备与动作路径'),
    sbsSquat: ref('SBS_SQUAT_GUIDE', 'Stronger by Science · How to Squat', 'https://www.strongerbyscience.com/how-to-squat/', 'evidence-guide', '深蹲站距、躯干角度和个体差异的自写摘要'),
    sbsBench: ref('SBS_BENCH_GUIDE', 'Stronger by Science · How to Bench', 'https://www.strongerbyscience.com/how-to-bench/', 'evidence-guide', '卧推握距、肩胛稳定和个体差异的自写摘要'),
    sbsDeadlift: ref('SBS_DEADLIFT_GUIDE', 'Stronger by Science · How to Deadlift', 'https://www.strongerbyscience.com/how-to-deadlift/', 'evidence-guide', '硬拉起始位置、杠铃路径和个体差异的自写摘要')
  };
  const cue = (text, type = 'external') => ({text, type});
  const fault = (faultText, fix, severity = 'caution') => ({fault: faultText, fix, severity});
  const fit = (when, adjustment, reason) => ({when, adjustment, reason});
  const base = (content, evidence) => ({
    version: 1,
    contentLevel: 'curated',
    ...content,
    evidence: evidence.map(x => typeof x === 'string' ? refs[x] : x),
    checkedAt
  });

  window.MOVE_CONTENT = {
    press: base({
      preparation: {equipmentAdjustments: '座椅调到握把与胸中部大致齐平；先用轻配重试推。', bodyPosition: '头、肩背和臀部贴住靠垫，双脚踩稳。', gripOrStance: '握把略宽于肩，手腕与前臂保持一线。', startCheck: '确认插销、座椅锁和活动范围都已锁定。'},
      bracingBreathing: {brace: '吸气时轻收腹，保持肋骨不过度上翻。', inhale: '回程时吸气。', exhale: '向前推过最费力点时呼气。'},
      cues: [cue('把靠垫压稳'), cue('手肘朝前推'), cue('回程慢一点')],
      romControl: {range: '推到手臂接近伸直但肩膀仍贴垫；回程到胸前有拉伸、无肩前顶的位置。', tempo: '推 1 秒，回 2 秒。', pause: '前端停半秒，不要撞击限位。', stopRule: '肩前出现尖锐痛或肩胛离垫时停止。'},
      faultFix: [fault('肩膀离开靠垫', '减轻重量，缩短末端幅度并重新调座椅。'), fault('回程失控', '把回程放慢到两秒，必要时降重。')],
      individualFit: [fit('上臂较长或肩活动度有限', '握把可略高，回程不要追求过深。', '无痛和肩背稳定优先于固定角度。'), fit('肩前不适', '改用中立握把或更短行程。', '减少肩前方被迫拉伸。')],
      safety: {stop: '胸痛、头晕、肩部尖锐痛或无法控制回程时停止。', setupCheck: '任何座椅、配重和限位调整都要在下机后完成。'},
      muscles: {target: '胸部', synergists: ['肱三头肌', '前三角肌'], stabilizers: ['肩胛稳定肌群'], dynamicStabilizers: ['旋转袖']}
    }, ['ace']),
    ilbph: base({
      preparation: {equipmentAdjustments: '先确认是 IL-BPH 横握把机；座椅调到握把略低于胸中线。', bodyPosition: '背部和头部贴垫，双脚踩稳。', gripOrStance: '双手中立握横把，左右肩胛保持对称。', startCheck: '确认每侧挂片、起始阻力和安全挡设置一致。'},
      bracingBreathing: {brace: '收紧腹部，保持胸廓稳定，不用挺腰代偿。', inhale: '回程吸气。', exhale: '推出时呼气。'},
      cues: [cue('把肩胛压进靠垫'), cue('两侧一起推'), cue('回程别砸到底')],
      romControl: {range: '推到手臂接近伸直；回程到肩膀仍贴垫且无前肩牵拉。', tempo: '推 1 秒，回 2 至 3 秒。', pause: '前端短暂停顿。', stopRule: '两侧不同步、机器撞击或肩部疼痛时停止。'},
      faultFix: [fault('把插销重量当成挂片重量', '记录每侧挂片并保留机器起始阻力说明。'), fault('身体离开靠垫', '降重并重新调座椅。')],
      individualFit: [fit('左右力量不对称', '用更轻重量，先保持两侧同步。', '固定轨迹不能替代对称控制。')],
      safety: {stop: '无法控制回程、挂片晃动或出现胸肩疼痛时停止。', setupCheck: '挂片和安全挡必须在坐下前检查。'},
      muscles: {target: '胸部', synergists: ['肱三头肌', '前三角肌'], stabilizers: ['肩胛稳定肌群'], dynamicStabilizers: ['旋转袖']}
    }, ['life']),
    dbpress: base({
      preparation: {equipmentAdjustments: '平凳放稳，选择能独立拿起和放回的重量。', bodyPosition: '头、上背和臀部接触凳面，双脚踩地。', gripOrStance: '握距让前臂在底部大致垂直地面，手腕不折。', startCheck: '先确认落哑铃路径和放下位置没有障碍。'},
      bracingBreathing: {brace: '吸气后轻收腹，保持胸廓和肩胛稳定。', inhale: '下放时吸气。', exhale: '推起过最费力点时呼气。'},
      cues: [cue('把凳子踩稳'), cue('哑铃向上向内'), cue('肘部别沉太深')],
      romControl: {range: '下放到上臂与躯干大致齐平或肩部仍舒适的位置；顶端不必互撞。', tempo: '下放 2 秒，推起 1 秒。', pause: '底部短暂停，不借反弹。', stopRule: '肩前痛、哑铃路径明显偏斜或无法安全放下时停止。'},
      faultFix: [fault('肘部过度下沉', '缩短下放幅度并把肘部略收向躯干。'), fault('靠蹬腿弹起', '降重，保持臀部在凳上。')],
      individualFit: [fit('上臂较长或肩活动度有限', '握距略窄、底部略浅。', '让前臂垂直且肩部无痛比追求统一深度更重要。'), fit('左右稳定性不同', '减重或改用单臂轻重量练习。', '先建立路径控制。')],
      safety: {stop: '肩、肘或胸部出现尖锐痛，或不能安全回收哑铃时停止。', setupCheck: '重量过大时请使用保护者或选择器械版本。'},
      muscles: {target: '胸部', synergists: ['肱三头肌', '前三角肌'], stabilizers: ['肩胛稳定肌群'], dynamicStabilizers: ['旋转袖']}
    }, ['mayo', 'sbsBench']),
    pushup: base({
      preparation: {equipmentAdjustments: '垫子防滑；膝盖下方有足够缓冲。', bodyPosition: '肩、髋和膝大致成线，头颈跟随脊柱。', gripOrStance: '双手略宽于肩，手指张开，肘部向后约 30 至 45 度。', startCheck: '先做一小段下放确认腰背能保持稳定。'},
      bracingBreathing: {brace: '轻收腹和臀部，保持肋骨不向前翻。', inhale: '下放时吸气。', exhale: '推地起身时呼气。'},
      cues: [cue('把地面推开'), cue('胸口和髋一起动'), cue('肘部朝后下')],
      romControl: {range: '胸口接近地面且腰背稳定即可；不必为了深度牺牲躯干。', tempo: '下放 2 秒，推起 1 秒。', pause: '底部可短暂停，不塌腰。', stopRule: '腰部塌陷、髋部先起或肩痛时结束该组。'},
      faultFix: [fault('腰部塌下', '缩短下放深度或抬高手部做斜板版本。'), fault('臀部先抬起', '减慢速度并把脚或膝盖位置调稳。')],
      individualFit: [fit('腕部不适', '用俯卧撑把手或握拳支撑，前提是稳定。', '减少腕关节过伸。'), fit('力量不足', '从墙面、斜板再到跪姿逐级进阶。', '保持全身一条线比追求地面深度更重要。')],
      safety: {stop: '胸肩或腕部尖锐痛、头晕或无法保持躯干时停止。', setupCheck: '地面和垫子必须防滑。'},
      muscles: {target: '胸部', synergists: ['肱三头肌', '前三角肌'], stabilizers: ['核心'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['mayo']),
    pulldown: base({
      preparation: {equipmentAdjustments: '压腿垫压住大腿但不限制呼吸；横杆连接扣闭合。', bodyPosition: '坐稳，躯干只保留轻微后倾，胸骨自然抬起。', gripOrStance: '握距略宽于肩，手腕保持中立。', startCheck: '先用轻重量确认横杆会从脸前经过。'},
      bracingBreathing: {brace: '腹部保持张力，避免用腰部摆动。', inhale: '上放回程时吸气。', exhale: '肘部向下拉时呼气。'},
      cues: [cue('肘部往地面走'), cue('肩膀远离耳朵'), cue('横杆到上胸前')],
      romControl: {range: '拉到锁骨至上胸前方；回程到手臂伸展但肩膀不被猛拉。', tempo: '下拉 1 秒，回程 2 秒。', pause: '下端停半秒，不撞胸。', stopRule: '肩前疼痛、颈部代偿或身体大幅摆动时停止。'},
      faultFix: [fault('大幅后仰借力', '降重，保持胸骨和骨盆相对稳定。'), fault('拉到颈后', '改为胸前下拉，避免强迫肩外旋。')],
      individualFit: [fit('肩活动度有限', '握距略窄或使用中立握把。', '让肩关节在无痛范围内完成下拉。')],
      safety: {stop: '肩、肘或颈部疼痛，或横杆无法控制时停止。', setupCheck: '确认压腿垫、插销和滑轮状态。'},
      muscles: {target: '背阔肌', synergists: ['肱二头肌', '上背部'], stabilizers: ['核心'], dynamicStabilizers: ['肩胛下压肌群']}
    }, ['ace']),
    row: base({
      preparation: {equipmentAdjustments: '低位滑轮和把手连接扣闭合；脚踏板固定。', bodyPosition: '坐骨稳定，膝盖微屈，胸口自然抬起。', gripOrStance: '窄握时手腕中立，肘部沿肋骨后移。', startCheck: '前伸到肩部舒适、背部仍中立的位置。'},
      bracingBreathing: {brace: '腹部保持张力，避免用躯干前后甩。', inhale: '前伸回程吸气。', exhale: '把手靠近腹部时呼气。'},
      cues: [cue('胸口保持在原位'), cue('肘部向后走'), cue('先放肩再伸手')],
      romControl: {range: '拉到把手接近腹部；前伸到肩胛可滑动但腰背不塌的位置。', tempo: '拉 1 秒，放 2 秒。', pause: '后端停半秒，避免耸肩。', stopRule: '腰部疼痛或需要摆动才能完成时停止。'},
      faultFix: [fault('身体前后摇摆', '降重并把动作范围缩小。'), fault('耸肩拉把手', '先放松颈部，想象肘部向后。')],
      individualFit: [fit('腿后侧紧或髋活动受限', '把起始位调得更直，不强行前伸。', '保持脊柱稳定比追求极限前伸更重要。')],
      safety: {stop: '腰背、肩肘出现尖锐痛或连接扣异常时停止。', setupCheck: '脚踏板和滑轮路径不能有障碍。'},
      muscles: {target: '上背部', synergists: ['背阔肌', '肱二头肌'], stabilizers: ['核心'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['ace']),
    dbrow: base({
      preparation: {equipmentAdjustments: '平凳放稳，高度允许支撑手和膝盖。', bodyPosition: '支撑侧手在肩下，背部接近中立，髋部摆正。', gripOrStance: '非支撑手中立握哑铃，双脚保持稳定。', startCheck: '先空手练习肩胛滑动，不用转体抬重量。'},
      bracingBreathing: {brace: '腹部收紧，骨盆和胸廓保持相对稳定。', inhale: '放下时吸气。', exhale: '肘部向后拉时呼气。'},
      cues: [cue('凳子推远'), cue('肘部向后兜'), cue('肩膀别耸起')],
      romControl: {range: '拉到躯干仍稳定且肩胛不前翻的位置；下放到肩部可控伸展。', tempo: '拉 1 秒，放 2 秒。', pause: '上端停半秒。', stopRule: '转体、肩部前顶或腰痛时停止。'},
      faultFix: [fault('身体旋转借力', '减重并缩短拉起高度。'), fault('肩膀向耳朵靠近', '先把重量放低，保持颈部放松。')],
      individualFit: [fit('左右活动度或力量不同', '从较弱侧开始并让强侧匹配次数。', '单侧动作可以暴露差异，先追求稳定。')],
      safety: {stop: '支撑侧腕、肩或腰部不适时停止。', setupCheck: '平凳不能晃动，哑铃落点要清楚。'},
      muscles: {target: '背阔肌/上背部', synergists: ['肱二头肌'], stabilizers: ['核心'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['ace']),
    legpress: base({
      preparation: {equipmentAdjustments: '按机身说明调座位和安全挡；先空载或轻载试动。', bodyPosition: '臀背贴垫，骨盆不卷离，双手握把。', gripOrStance: '双脚约肩宽，脚尖自然外展，膝盖追随脚尖。', startCheck: '确认安全挡和配重插销已锁定。'},
      bracingBreathing: {brace: '下放前吸气并保持腹压，避免肋骨上翻。', inhale: '下放时吸气。', exhale: '推开踏板时呼气。'},
      cues: [cue('整只脚踩踏板'), cue('膝盖跟着脚尖'), cue('推开但不锁膝')],
      romControl: {range: '下放到骨盆仍贴垫、膝盖无痛的位置；顶端保留轻微屈膝。', tempo: '下放 2 秒，推起 1 秒。', pause: '底部停半秒，不弹。', stopRule: '臀部卷离、膝盖内夹或膝痛时停止。'},
      faultFix: [fault('臀部卷离靠垫', '减少深度，调整座椅或降重。'), fault('膝盖内夹', '让膝盖朝第二脚趾方向，必要时减重。')],
      individualFit: [fit('股骨较长或髋屈曲受限', '座位可略后移、站距略宽，深度以骨盆稳定为准。', '腿长和髋活动度会改变可用深度。')],
      safety: {stop: '安全挡异常、膝腰疼痛或无法控制回程时停止。', setupCheck: '必须先确认本机安全挡，不把不同机型的档位混用。'},
      muscles: {target: '大腿前侧/臀部', synergists: ['大腿内侧'], stabilizers: ['核心'], dynamicStabilizers: ['膝关节稳定肌群']}
    }, ['mayo', 'sbsSquat']),
    squat: base({
      preparation: {equipmentAdjustments: '选择防滑平地，前后留出空间。', bodyPosition: '头颈自然，胸廓叠在骨盆上方。', gripOrStance: '双脚略宽于髋，脚尖角度以膝盖能顺畅跟随为准。', startCheck: '先做半程确认脚跟、膝盖和腰背都能稳定。'},
      bracingBreathing: {brace: '下蹲前吸气，腹部和躯干形成均匀张力。', inhale: '下蹲时吸气。', exhale: '站起过最费力点时呼气。'},
      cues: [cue('把地面踩开'), cue('髋膝一起弯'), cue('全脚掌推地')],
      romControl: {range: '蹲到脚跟仍贴地、骨盆和腰背可控的深度；深度不设唯一标准。', tempo: '下蹲 2 秒，站起 1 秒。', pause: '底部可短暂停，不塌腰反弹。', stopRule: '疼痛、失衡或动作变形时停止该组。'},
      faultFix: [fault('脚跟抬起', '减少深度或调整站距/脚尖角度。'), fault('膝盖内夹', '减慢下蹲，膝盖跟随脚尖。'), fault('下背部失控', '缩短深度并加强腹部张力。')],
      individualFit: [fit('股骨较长', '尝试略宽站距和更明显脚尖外展。', '腿长比例会影响躯干前倾和髋部路径。'), fit('踝背屈受限', '脚跟垫高或改做箱式深蹲，并逐步练活动度。', '先让动作稳定，再追求更深。')],
      safety: {stop: '膝、髋或腰部尖锐痛，或连续失去平衡时停止。', setupCheck: '地面防滑，周围没有会绊倒的物品。'},
      muscles: {target: '大腿前侧/臀部', synergists: ['大腿内侧', '核心'], stabilizers: ['足踝稳定肌群'], dynamicStabilizers: ['膝关节稳定肌群']}
    }, ['ace', 'sbsSquat']),
    goblet: base({
      preparation: {equipmentAdjustments: '选能贴胸托稳的哑铃，不要为深度牺牲姿势。', bodyPosition: '哑铃贴胸，躯干保持自然。', gripOrStance: '双脚约肩宽，脚尖角度让膝盖顺畅前移。', startCheck: '先做无重量深蹲确认活动范围。'},
      bracingBreathing: {brace: '吸气并收紧腹部，保持哑铃不向前掉。', inhale: '下蹲时吸气。', exhale: '站起时呼气。'},
      cues: [cue('哑铃贴胸'), cue('膝盖向脚尖走'), cue('脚底推地')],
      romControl: {range: '在脚跟稳定、躯干可控的范围下蹲；不强求统一深度。', tempo: '下放 2 秒，站起 1 秒。', pause: '底部短暂停。', stopRule: '腰背塌陷、哑铃离胸或膝痛时停止。'},
      faultFix: [fault('哑铃离胸太远', '降重并让肘部靠近身体。'), fault('用手臂抱住重量', '把重量收回胸前，用腿和髋完成动作。')],
      individualFit: [fit('髋踝活动度有限', '调整站距和脚尖角度，必要时脚跟略垫高。', '哑铃前置可帮助平衡，但不能强迫关节深度。')],
      safety: {stop: '无法稳住重量或出现膝髋腰部尖锐痛时停止。', setupCheck: '哑铃握把和落点要清楚，别在拥挤通道练习。'},
      muscles: {target: '大腿前侧/臀部', synergists: ['大腿内侧', '核心'], stabilizers: ['足踝稳定肌群'], dynamicStabilizers: ['膝关节稳定肌群']}
    }, ['ace', 'sbsSquat']),
    curl: base({
      preparation: {equipmentAdjustments: '膝关节对准机器转轴，脚踝滚垫放在小腿下段；压腿垫固定大腿。', bodyPosition: '臀背贴垫，骨盆保持中立。', gripOrStance: '双腿对称，脚尖自然。', startCheck: '调节件锁好，先用轻重量试回程。'},
      bracingBreathing: {brace: '腹部轻收，保持臀部不离座。', inhale: '回程伸膝时吸气。', exhale: '弯膝下压时呼气。'},
      cues: [cue('大腿压住座椅'), cue('脚跟向下勾'), cue('回程慢')],
      romControl: {range: '在膝盖和腿后侧舒适范围内弯曲；回程不要猛打直。', tempo: '弯曲 1 秒，回程 2 秒。', pause: '底端停半秒。', stopRule: '膝后或小腿尖锐痛、臀部离座时停止。'},
      faultFix: [fault('臀部翘起', '重新调压腿垫并减重。'), fault('回程撞击', '缩短伸膝末端并控制速度。')],
      individualFit: [fit('膝后敏感或腿后侧紧', '减小弯曲角度，逐步增加。', '舒适范围比机器刻度更重要。')],
      safety: {stop: '膝后疼痛、抽筋或机器调节件松动时停止。', setupCheck: '膝轴、滚垫和压腿垫都要在坐下前检查。'},
      muscles: {target: '大腿后侧', synergists: ['腓肠肌'], stabilizers: ['核心'], dynamicStabilizers: ['膝关节稳定肌群']}
    }, ['mayo']),
    extension: base({
      preparation: {equipmentAdjustments: '膝关节对准转轴，滚垫放在小腿前侧、脚踝上方。', bodyPosition: '背部贴靠背，骨盆不前滑。', gripOrStance: '双腿对称，脚尖自然。', startCheck: '从轻重量开始，确认膝盖没有被迫顶到末端。'},
      bracingBreathing: {brace: '腹部轻收，保持臀部坐稳。', inhale: '回落时吸气。', exhale: '抬起小腿时呼气。'},
      cues: [cue('大腿留在座上'), cue('小腿向前抬'), cue('别踢甩滚垫')],
      romControl: {range: '抬到接近伸直且膝部舒适的位置；顶端保留可控余量。', tempo: '抬起 1 秒，回落 2 秒。', pause: '顶端停半秒。', stopRule: '膝部疼痛、滚垫撞击或骨盆滑动时停止。'},
      faultFix: [fault('用惯性踢腿', '降重并放慢回程。'), fault('顶端猛锁膝', '保留轻微屈膝，控制每次停顿。')],
      individualFit: [fit('膝关节对末端伸展敏感', '缩短顶端范围并选择更轻重量。', '股四头肌刺激不要求疼痛或强行锁定。')],
      safety: {stop: '膝部尖锐痛或无法控制滚垫时停止。', setupCheck: '转轴、滚垫和起始角度必须按机器图示调整。'},
      muscles: {target: '大腿前侧', synergists: [], stabilizers: ['核心'], dynamicStabilizers: ['膝关节稳定肌群']}
    }, ['mayo']),
    shoulder: base({
      preparation: {equipmentAdjustments: '座椅调到握把位于肩部附近；先用轻配重试推。', bodyPosition: '头、背部和臀部贴垫，脚踩稳。', gripOrStance: '握距让肘部略在手腕下方，肘尖不强行外翻。', startCheck: '确认插销和活动范围，避免把手从头后方启动。'},
      bracingBreathing: {brace: '腹部收紧，肋骨不向上翻。', inhale: '回程吸气。', exhale: '上推时呼气。'},
      cues: [cue('背部压住靠垫'), cue('肘部略向前'), cue('推到可控高度')],
      romControl: {range: '推到手臂接近伸直；回程到肩部舒适位置，不强行过低。', tempo: '推 1 秒，回 2 秒。', pause: '顶端停半秒。', stopRule: '肩痛、腰部过度拱起或头部离垫时停止。'},
      faultFix: [fault('挺腰顶重量', '降重并把肋骨收回。'), fault('肘部过度外翻', '改用中立握或略收肘。')],
      individualFit: [fit('肩活动度有限', '减少下放深度，选择中立握把。', '肩峰下空间和肩胛运动存在个体差异。')],
      safety: {stop: '肩颈尖锐痛、头晕或无法控制回程时停止。', setupCheck: '调座椅和配重时先下机。'},
      muscles: {target: '肩部', synergists: ['肱三头肌', '斜方肌'], stabilizers: ['核心'], dynamicStabilizers: ['旋转袖']}
    }, ['ace']),
    raise: base({
      preparation: {equipmentAdjustments: '选择轻重量，两侧留出空间。', bodyPosition: '站稳，胸廓和骨盆叠放，肩膀放松。', gripOrStance: '手肘微屈，掌心相对或朝大腿。', startCheck: '先做空手侧举，确认不需要耸肩借力。'},
      bracingBreathing: {brace: '腹部轻收，保持躯干不晃。', inhale: '下放时吸气。', exhale: '抬起时呼气。'},
      cues: [cue('肘部带动手'), cue('肩膀远离耳朵'), cue('到肩高就够')],
      romControl: {range: '抬到肩高或肩部舒适高度；下放到手臂自然垂落。', tempo: '抬 1 秒，放 2 秒。', pause: '顶端短暂停，不耸肩。', stopRule: '肩峰疼痛或身体明显摆动时停止。'},
      faultFix: [fault('身体摆动', '降重，改成单侧或坐姿。'), fault('耸肩', '减重并把手肘想象成向两侧滑。')],
      individualFit: [fit('肩前方夹挤感', '手臂略向前移，减少高度。', '肩胛平面常比正侧面更舒适。')],
      safety: {stop: '肩部尖锐痛、麻木或无法控制重量时停止。', setupCheck: '不要在旁人通道内甩动哑铃。'},
      muscles: {target: '肩部中束', synergists: ['斜方肌'], stabilizers: ['核心'], dynamicStabilizers: ['旋转袖']}
    }, ['ace']),
    fly: base({
      preparation: {equipmentAdjustments: '滑轮高度和两侧配重保持一致；连接扣闭合。', bodyPosition: '向前迈步站稳，躯干轻微前倾但不塌腰。', gripOrStance: '肘部微屈并尽量保持角度。', startCheck: '先用轻重量确认肩前无牵拉。'},
      bracingBreathing: {brace: '腹部收紧，脚底保持稳定。', inhale: '打开回程吸气。', exhale: '双手合拢时呼气。'},
      cues: [cue('双臂环抱大球'), cue('肘角保持不变'), cue('胸口面对前方')],
      romControl: {range: '打开到胸肩舒适且肩胛受控的位置；合拢到双手接近即可。', tempo: '合拢 1 秒，打开 2 秒。', pause: '前端短暂停，不撞手。', stopRule: '肩前疼痛或肘角反复变化时停止。'},
      faultFix: [fault('动作变成推胸', '减轻重量，固定肘角。'), fault('腰部后仰', '缩短站距并收紧腹部。')],
      individualFit: [fit('肩活动度有限', '减少打开幅度，手臂略在身体前方。', '拉伸感不应转化为肩前疼痛。')],
      safety: {stop: '肩、肘或胸部尖锐痛时停止。', setupCheck: '滑轮和连接扣检查完再拿把手。'},
      muscles: {target: '胸部', synergists: ['前三角肌'], stabilizers: ['核心'], dynamicStabilizers: ['旋转袖']}
    }, ['ace']),
    biceps: base({
      preparation: {equipmentAdjustments: '选择能保持躯干不摆动的哑铃。', bodyPosition: '站稳，肩膀放松，上臂靠近身体。', gripOrStance: '掌心朝前，手腕与前臂保持直线。', startCheck: '先做半程确认肘部不会前移。'},
      bracingBreathing: {brace: '腹部轻收，避免后仰。', inhale: '下放时吸气。', exhale: '弯举时呼气。'},
      cues: [cue('肘部留在身侧'), cue('小指向肩膀'), cue('下放比举起慢')],
      romControl: {range: '从手臂接近伸直到前臂接近上臂；不必挤压到肩前。', tempo: '举 1 秒，放 2 秒。', pause: '顶端短暂停。', stopRule: '肘部或腕部疼痛、身体后仰时停止。'},
      faultFix: [fault('身体后仰', '降重，前后错步或改坐姿。'), fault('手腕内卷', '降低重量并保持拇指环握。')],
      individualFit: [fit('肘部敏感', '缩短伸直末端并选择中立握版本。', '避免在疼痛范围内强行锁肘。')],
      safety: {stop: '肘腕尖锐痛或无法控制哑铃时停止。', setupCheck: '左右重量相同，落点不能阻挡通道。'},
      muscles: {target: '肱二头肌', synergists: ['肱肌', '前臂'], stabilizers: ['核心'], dynamicStabilizers: ['肩关节稳定肌群']}
    }, ['mayo']),
    hammer: base({
      preparation: {equipmentAdjustments: '选择轻到中等重量，确保掌心相对的握法稳定。', bodyPosition: '躯干直立，肩膀放松。', gripOrStance: '掌心相对，拇指环握，肘部贴近身侧。', startCheck: '先做一侧半程确认肘部不前跑。'},
      bracingBreathing: {brace: '收紧腹部，避免借腰。', inhale: '下放时吸气。', exhale: '弯举时呼气。'},
      cues: [cue('像握锤子'), cue('肘部不前跑'), cue('控制放下')],
      romControl: {range: '举到肩前舒适高度，回到手臂接近伸直但不锁死。', tempo: '举 1 秒，放 2 秒。', pause: '顶端短暂停。', stopRule: '肘腕疼痛或身体摇摆时停止。'},
      faultFix: [fault('肘部前移', '降重并把上臂垂直固定。'), fault('借腰甩动', '改成交替轻重量。')],
      individualFit: [fit('前臂或腕部不适', '保持中立握并缩小底部范围。', '中立握不代表可以忽略疼痛信号。')],
      safety: {stop: '肘、腕或肩部尖锐痛时停止。', setupCheck: '哑铃握把无松动，脚下防滑。'},
      muscles: {target: '肱二头肌/肱肌', synergists: ['前臂'], stabilizers: ['核心'], dynamicStabilizers: ['肘关节稳定肌群']}
    }, ['ace']),
    triceps: base({
      preparation: {equipmentAdjustments: '高位滑轮接好双头绳，连接扣闭合。', bodyPosition: '站稳，躯干直立或轻微前倾。', gripOrStance: '上臂靠近身体，肘部朝地面。', startCheck: '先用轻重量确认肘部不会跟着躯干移动。'},
      bracingBreathing: {brace: '腹部保持张力，肩膀远离耳朵。', inhale: '回程吸气。', exhale: '伸肘压下时呼气。'},
      cues: [cue('上臂像铰链'), cue('绳端分向大腿'), cue('回程慢')],
      romControl: {range: '从肘部弯曲到接近伸直；顶端不必猛锁肘。', tempo: '压下 1 秒，回程 2 秒。', pause: '底端短暂停。', stopRule: '肘部疼痛或躯干前扑时停止。'},
      faultFix: [fault('整个人向前扑', '降重，脚步站稳并固定上臂。'), fault('肘部向前跑', '减小动作幅度。')],
      individualFit: [fit('肘部末端敏感', '避免完全锁死，保持舒适余量。', '伸肘训练不需要疼痛或猛压。')],
      safety: {stop: '肘腕尖锐痛、绳索异常或无法控制回程时停止。', setupCheck: '滑轮高度和绳结都要在开始前检查。'},
      muscles: {target: '肱三头肌', synergists: [], stabilizers: ['核心'], dynamicStabilizers: ['肩关节稳定肌群']}
    }, ['ace']),
    kickback: base({
      preparation: {equipmentAdjustments: '选择能保持上臂稳定的轻哑铃。', bodyPosition: '屈髋俯身，背部接近中立，支撑手稳定。', gripOrStance: '上臂与躯干平行，掌心朝内。', startCheck: '先空手伸肘，确认动作来自肘关节。'},
      bracingBreathing: {brace: '腹部收紧，骨盆保持摆正。', inhale: '屈肘回程吸气。', exhale: '伸肘向后时呼气。'},
      cues: [cue('上臂留在原位'), cue('把哑铃送向后'), cue('回程别掉落')],
      romControl: {range: '从前臂向下到接近伸直；不必为了高度抬肩。', tempo: '伸肘 1 秒，回程 2 秒。', pause: '后端短暂停。', stopRule: '腰部、肘部疼痛或躯干旋转时停止。'},
      faultFix: [fault('整条手臂甩动', '降重并用支撑改变身体稳定性。'), fault('肩膀抬起', '把上臂降到与躯干平行。')],
      individualFit: [fit('髋部或腰部难以保持俯身', '改为胸托凳或站姿绳索伸肘。', '让躯干稳定后再练单关节动作。')],
      safety: {stop: '腰、肩或肘部尖锐痛时停止。', setupCheck: '支撑面稳定，哑铃不会碰到凳脚。'},
      muscles: {target: '肱三头肌', synergists: [], stabilizers: ['核心'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['ace']),
    hinge: base({
      preparation: {equipmentAdjustments: '选择能贴腿移动的两只哑铃；先空手练屈髋。', bodyPosition: '头颈和脊柱自然，膝盖微屈。', gripOrStance: '双脚约髋宽，哑铃在大腿前侧。', startCheck: '确认臀部后方有空间，哑铃不会碰到膝盖。'},
      bracingBreathing: {brace: '下放前吸气并收紧腹部，保持躯干像一块板。', inhale: '下放时吸气。', exhale: '髋部回到站立位时呼气。'},
      cues: [cue('臀部向后送'), cue('哑铃贴近腿'), cue('站起夹紧臀部')],
      romControl: {range: '下放到大腿后侧有拉伸且背部仍中立；不要求哑铃碰地。', tempo: '下放 2 至 3 秒，站起 1 秒。', pause: '底部短暂停，不弹。', stopRule: '背部变圆、腿后侧尖锐痛或无法控制时停止。'},
      faultFix: [fault('把动作做成深蹲', '减少膝盖前移，想象臀部向后找墙。'), fault('哑铃离腿太远', '减重并让手臂自然垂直。')],
      individualFit: [fit('腿后侧紧或臂展较短', '缩小下放幅度，使用垫高起始位。', '终点由脊柱稳定和髋部控制决定。'), fit('腰背容易疲劳', '改用轻重量或臀桥建立髋伸。', '先建立屈髋模式。')],
      safety: {stop: '腰背尖锐痛、腿后侧拉伤感或握力失控时停止。', setupCheck: '哑铃落点和脚下空间清楚。'},
      muscles: {target: '大腿后侧/臀部', synergists: ['下背部'], stabilizers: ['核心'], dynamicStabilizers: ['背阔肌']}
    }, ['puregym', 'sbsDeadlift']),
    bridge: base({
      preparation: {equipmentAdjustments: '垫子防滑，脚下留出空间。', bodyPosition: '仰卧，双膝弯曲，头颈和肩部放松。', gripOrStance: '双脚约髋宽，脚跟位于膝盖下方附近。', startCheck: '先做小幅抬髋，确认腰部不会主导。'},
      bracingBreathing: {brace: '抬髋前轻收腹和臀部。', inhale: '下放时吸气。', exhale: '抬髋时呼气。'},
      cues: [cue('脚跟踩地'), cue('臀部抬起'), cue('肋骨别翻开')],
      romControl: {range: '抬到肩髋膝大致成线，不追求过度拱腰。', tempo: '抬 1 秒，放 2 秒。', pause: '顶端停 1 秒。', stopRule: '腰部疼痛或腿后侧抽筋时停止。'},
      faultFix: [fault('顶端过度挺腰', '降低高度并把肋骨收回。'), fault('腿后侧抽筋', '脚跟略远离臀部并降低高度。')],
      individualFit: [fit('髋伸力量不足', '从短程桥开始，逐步延长顶端停顿。', '先让臀部完成动作，再增加负荷。')],
      safety: {stop: '腰髋尖锐痛或无法控制骨盆时停止。', setupCheck: '地面防滑，颈部保持放松。'},
      muscles: {target: '臀部', synergists: ['大腿后侧', '核心'], stabilizers: ['核心'], dynamicStabilizers: ['髋关节稳定肌群']}
    }, ['ace']),
    plank: base({
      preparation: {equipmentAdjustments: '垫子防滑；肘部放在肩正下方。', bodyPosition: '头、躯干和腿接近一条线，眼睛看向垫面。', gripOrStance: '前臂平行或双手相扣，脚尖蹬地。', startCheck: '先做短时长，确认呼吸不会屏住。'},
      bracingBreathing: {brace: '像准备挨一拳一样收紧腹部和臀部。', inhale: '保持张力下吸气。', exhale: '缓慢呼气，不放松躯干。'},
      cues: [cue('肘部向后拉'), cue('脚跟向后推'), cue('身体一条线')],
      romControl: {range: '这是等长动作，保持稳定线形，不追求抬高或塌低。', tempo: '持续均匀张力，不憋气。', pause: '每次从短时长开始。', stopRule: '腰部塌陷、臀部抬高或呼吸无法保持时结束。'},
      faultFix: [fault('塌腰', '缩短时长，先做跪姿或高位支撑。'), fault('抬臀', '把脚跟向后推并收紧臀部。')],
      individualFit: [fit('腰部容易代偿', '缩短时长并提高支撑面。', '质量和呼吸比坚持更久重要。')],
      safety: {stop: '腰部尖锐痛、头晕或无法呼吸时立即停止。', setupCheck: '垫子和肘部支撑面防滑。'},
      muscles: {target: '核心', synergists: ['肩部', '臀部'], stabilizers: ['腹横肌', '脊柱稳定肌群'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['ace', 'cleveland']),
    deadbug: base({
      preparation: {equipmentAdjustments: '垫子平整，头顶和脚下留出完整伸展空间。', bodyPosition: '仰卧，髋膝约 90 度，腰背保持可控接触。', gripOrStance: '双臂向上，动作采用对侧手脚。', startCheck: '先只移动一只手或一只脚，确认骨盆不晃。'},
      bracingBreathing: {brace: '呼气时轻收腹，让肋骨和骨盆保持相对稳定。', inhale: '回到起始位时吸气。', exhale: '伸展对侧手脚时呼气。'},
      cues: [cue('腰背保持稳定'), cue('手脚向远处伸'), cue('慢慢回收')],
      romControl: {range: '伸到腰背仍稳定的位置，不要求手脚触地。', tempo: '伸出 2 秒，回收 2 秒。', pause: '末端短暂停，不借惯性。', stopRule: '腰部离垫、骨盆旋转或屏息时停止。'},
      faultFix: [fault('腰部离垫', '缩短手脚伸展距离或只动一侧。'), fault('骨盆左右晃', '减慢速度并减少动作幅度。')],
      individualFit: [fit('髋屈肌紧张', '膝盖保持弯曲，先做脚跟点地版本。', '降低杠杆长度，优先保持腰背稳定。')],
      safety: {stop: '腰髋尖锐痛或无法保持呼吸时停止。', setupCheck: '垫子防滑，避免头顶和脚下有硬物。'},
      muscles: {target: '核心', synergists: ['髋屈肌'], stabilizers: ['腹壁', '脊柱稳定肌群'], dynamicStabilizers: ['肩胛稳定肌群']}
    }, ['cleveland']),
    treadmill: base({
      preparation: {equipmentAdjustments: '确认安全钥匙/急停夹，先设低速。', bodyPosition: '站在指定起步位置，目视前方。', gripOrStance: '步幅自然，双手只在起步和失衡时扶握。', startCheck: '先读懂本机启动、减速和急停标识。'},
      bracingBreathing: {brace: '保持自然躯干，不要抓紧扶手代替平衡。', inhale: '按自然步频呼吸。', exhale: '保持能说短句的节奏。'},
      cues: [cue('低速起步'), cue('看前方'), cue('停稳再下机')],
      romControl: {range: '保持自然步幅，速度和坡度以可控为准。', tempo: '先稳定，再小幅调速。', pause: '结束前逐步减速。', stopRule: '失衡、胸闷、头晕或无法说话时立即减速并停机。'},
      faultFix: [fault('边走边低头操作', '先减速或停机再调设置。'), fault('跳离跑带', '使用急停和减速流程，不直接跳下。', 'stop')],
      individualFit: [fit('初次使用或平衡差', '低速、短时长，靠近扶手但不持续悬挂。', '先熟悉机器和急停流程。')],
      safety: {stop: '胸痛、明显气促、头晕或失衡时立即按急停并按需求助。', setupCheck: '不要站在高速跑带上启动，也不要边走边调机器。'},
      muscles: {target: '下肢与心肺', synergists: [], stabilizers: ['核心'], dynamicStabilizers: ['足踝稳定肌群']}
    }, ['life']),
    bike: base({
      preparation: {equipmentAdjustments: '下车后调座高并锁紧；踏板脚带先松开。', bodyPosition: '骨盆坐稳，肩颈放松。', gripOrStance: '踏板最低点膝盖仍微屈，双手轻扶车把。', startCheck: '先低阻力慢踩，确认座管和脚带锁好。'},
      bracingBreathing: {brace: '躯干保持稳定，不用耸肩压踏板。', inhale: '按可持续节奏自然吸气。', exhale: '保持均匀呼气，避免屏息。'},
      cues: [cue('骨盆坐稳'), cue('膝盖微屈'), cue('轻阻力起步')],
      romControl: {range: '脚踏完整回转，膝盖不被迫伸直或向内塌。', tempo: '先稳定节奏，再逐步调阻力。', pause: '结束前逐渐降阻力和速度。', stopRule: '膝髋疼痛、头晕或脚带异常时停止。'},
      faultFix: [fault('踩到底时膝盖伸直', '停稳下车后升低座椅或重新检查。'), fault('骨盆左右摇摆', '减轻阻力并重新调座高。')],
      individualFit: [fit('腿长比例不同', '以最低点膝盖微屈和骨盆稳定为准，不套用固定刻度。', '座高是个体化设置。')],
      safety: {stop: '胸痛、头晕、膝髋尖锐痛或脚带松脱时停止。', setupCheck: '切勿边骑边调座高；停稳、下车后再调整。'},
      muscles: {target: '下肢与心肺', synergists: [], stabilizers: ['核心'], dynamicStabilizers: ['膝踝稳定肌群']}
    }, ['life'])
  };
})();

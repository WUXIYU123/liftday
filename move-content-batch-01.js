/* First batch of 15 supplemental exercise teaching drafts.
 * All copy is original app text. Evidence is narrowly scoped per source; these
 * entries remain pending human review and must not be presented as verified prescriptions.
 */
(() => {
  const draftedAt = '2026-12-21';
  const ref = (sourceId, title, url, kind, claimScope) =>
    ({sourceId, title, url, kind, claimScope, checkedAt: draftedAt});
  const refs = {
    wfv: ref('WFV_PINNED_RECORDS', 'Workout Free Videos · pinned exercise records',
      'https://github.com/namnq/workout-free-videos/tree/723c84faac2cb6e09c3d3efda4e2b64753c3bd29',
      'open-source-record', '仅支持对应记录中的动作名称、器械、主/协同肌群及原始提示；不证明新增教学建议'),
    sbsBench: ref('SBS_BENCH_GUIDE', 'Stronger by Science · How to Bench',
      'https://www.strongerbyscience.com/how-to-bench/', 'evidence-informed-guide',
      '杠铃卧推的一般设置、杠路与个体差异讨论；不直接规定所有人的固定角度或幅度'),
    sbsSquat: ref('SBS_SQUAT_GUIDE', 'Stronger by Science · How to Squat',
      'https://www.strongerbyscience.com/how-to-squat/', 'evidence-informed-guide',
      '深蹲站距、躯干姿态与体型差异的一般讨论；不把单一姿势作为唯一标准'),
    sbsDeadlift: ref('SBS_DEADLIFT_GUIDE', 'Stronger by Science · How to Deadlift',
      'https://www.strongerbyscience.com/how-to-deadlift/', 'evidence-informed-guide',
      '杠铃硬拉的一般起始位置、路径与个体调整讨论；不覆盖所有直腿硬拉变式'),
    acePush: ref('ACE_BENT_KNEE_PUSHUP', 'ACE · Bent-Knee Push-Up',
      'https://www.acefitness.org/resources/everyone/exercise-library/13/bent-knee-push-up/',
      'professional-exercise-library', '膝支撑俯卧撑回归的支撑位和动作提示；不等同标准俯卧撑完整变式'),
    aceCableRow: ref('ACE_CABLE_ROW', 'ACE · Seated Row - Cable',
      'https://www.acefitness.org/resources/everyone/exercise-library/48/seated-row/',
      'professional-exercise-library', '坐姿绳索划船的基础步骤和器械动作参考'),
    aceMachineRow: ref('ACE_MACHINE_ROW', 'ACE · Seated Row - Machine',
      'https://www.acefitness.org/resources/everyone/exercise-library/168/seated-row/',
      'professional-exercise-library', '坐姿器械划船的基础步骤和机器动作参考；具体机型仍以厂家说明为准'),
    acePull: ref('ACE_PULL_UPS', 'ACE · Pull-Ups',
      'https://www.acefitness.org/resources/everyone/exercise-library/191/pull-ups/',
      'professional-exercise-library', '通用引体向上的悬垂、躯干控制、拉起和回程；不证明宽握更优'),
    aceLegPress: ref('ACE_SEATED_LEG_PRESS', 'ACE · Seated Leg Press',
      'https://www.acefitness.org/resources/everyone/exercise-library/154/seated-leg-press/',
      'professional-exercise-library', '坐姿腿举机的基础器械动作参考；不同机器的挡位和轨迹有差异'),
    life: ref('LIFE_FITNESS_SUPPORT', 'Life Fitness · Support / Product Manuals',
      'https://support.lifefitness.com/hc/en-us', 'manufacturer-support',
      '具体型号的调节件和安全操作应查该型号手册；不把刻度跨机型套用'),
    puregymRow: ref('PUREGYM_BARBELL_ROW', 'PureGym · Barbell Bent Over Row',
      'https://www.puregym.com/exercises/back/rows/barbell-bent-over-row/', 'gym-exercise-guide',
      '杠铃俯身划船的髋折叠、躯干稳定和受控回程参考；不把约45°写成唯一姿势'),
    bret: ref('BRET_HIP_THRUST', 'Bret Contreras · How to Hip Thrust',
      'https://bretcontreras.com/how-to-hip-thrust/', 'specialist-technique-guide',
      '杠铃臀推的凳位、负重放置和动作组织参考；仍需按器材与个人体型调整'),
    concept2: ref('CONCEPT2_ROWING_TECHNIQUE', 'Concept2 · Rowing Technique',
      'https://www.concept2.com/training/rowing-technique', 'manufacturer-technique-guide',
      '划船机驱动与回程的动作顺序和基本器械说明')
  };
  const cue = text => ({text, type: 'external'});
  const fault = (faultText, fix) => ({fault: faultText, fix, severity: 'caution'});
  const fit = (when, adjustment, reason) => ({when, adjustment, reason});
  const note = (content, sourceIds) => ({
    version: 1,
    contentLevel: 'curated-draft',
    evidenceLevel: 'source-scoped-editorial',
    ...content,
    evidence: sourceIds.map(id => refs[id]),
    draftedAt,
    reviewNote: '应用自写教学草案；下方来源仅支持各自标明的范围，仍待逐项人工复核。'
  });

  window.MOVE_CONTENT = window.MOVE_CONTENT || {};
  Object.assign(window.MOVE_CONTENT, {
    'ex-barbell-bench-press': note({
      preparation: {equipmentAdjustments: '平凳放稳；检查杠铃架和安全挡，先选可控负荷。', bodyPosition: '头、上背和臀部接触凳面，双脚踩稳地面。', gripOrStance: '握距从底部前臂大致垂直、肩部可稳定的位置试起。', startCheck: '确认架高、安全挡和回架路线后再起杠。'},
      bracingBreathing: {brace: '吸气并建立腹部张力，肩背稳定贴凳。', inhale: '下放时吸气。', exhale: '推起过最费力处时呼气。'},
      cues: [cue('肩背压稳凳面'), cue('杠铃落向胸中部'), cue('脚底踩稳地面')],
      romControl: {range: '沿可控路径下放至胸前附近；幅度以肩背稳定和可控为准。', tempo: '下放受控，推起平稳。', pause: '可在底部短暂停，不借胸口反弹。', stopRule: '路径失控、无法安全回架或身体明显离位时结束该组。'},
      faultFix: [fault('杠铃路径偏斜', '降重并重新确认握距和起杠位置。'), fault('臀部离凳', '减轻负荷，重设脚位和躯干张力。')],
      individualFit: [fit('臂长或握距不同', '微调握距，以底部前臂较稳定、肩背舒适为准。', 'SBS 讨论卧推的个体路径和设置差异。'), fit('独自训练', '设置合适安全挡，或选择可安全回收的负荷。', '安全配置优先于强行完成次数。')],
      safety: {stop: '出现尖锐痛、头晕、失控或无法安全回架时停止。', setupCheck: '杠铃架、凳子、安全挡和回架路线在起杠前检查。'},
      muscles: {target: '胸部（来源主肌群字段）', synergists: ['肱三头肌', '肩部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'sbsBench']),

    'ex-incline-bench-press': note({
      preparation: {equipmentAdjustments: '锁定可调凳；源记录的 30–45°只作示例，按肩背舒适度调整。', bodyPosition: '头、上背和臀部有支撑，双脚踩稳。', gripOrStance: '握距以肩部稳定、手腕和前臂可控为起点。', startCheck: '确认靠背、架高、安全挡和回架路线锁定。'},
      bracingBreathing: {brace: '保持腹部与上背张力，不用拱腰抢幅度。', inhale: '下放时吸气。', exhale: '推起过难点时呼气。'},
      cues: [cue('上背贴稳靠垫'), cue('杠铃向上推稳'), cue('慢下放不反弹')],
      romControl: {range: '向上胸方向下放至肩背仍稳定的位置；不把固定凳角或深度当作人人标准。', tempo: '下放受控，推起平稳。', pause: '底部可短暂停，不借胸口反弹。', stopRule: '肩背离凳、杠路失控或不能安全回架时停止。'},
      faultFix: [fault('沿用平板卧推杠路', '减重，重新找到适合当前凳角的可控路径。'), fault('肩部向前顶', '缩短幅度并检查凳角和握距。')],
      individualFit: [fit('肩活动范围或臂长不同', '调整凳角、握距和下放位置，保留稳定余量。', '角度和杠路可按体型与舒适度调整。')],
      safety: {stop: '疼痛、头晕、失控或无法安全回架时停止。', setupCheck: '可调凳、杠铃架和安全挡必须锁定后再起杠。'},
      muscles: {target: '胸部（来源主肌群字段）', synergists: ['肩部', '肱三头肌'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'sbsBench']),

    'ex-push-up': note({
      preparation: {equipmentAdjustments: '选择防滑地面或垫子，周围留出空间。', bodyPosition: '从头到脚保持可控的躯干位置，目视地面。', gripOrStance: '双手约肩宽或略宽，手腕保持可承受的位置。', startCheck: '先小幅下放，确认胸口和髋部能同步移动。'},
      bracingBreathing: {brace: '轻收腹和臀部，保持躯干稳定。', inhale: '下放时吸气。', exhale: '推地起身时呼气。'},
      cues: [cue('把地面推开'), cue('胸口和髋同步'), cue('身体保持稳定')],
      romControl: {range: '下放至躯干仍稳定的范围；不为追求触地而牺牲控制。', tempo: '下放受控，推起平稳。', pause: '底部可短暂停，不塌腰反弹。', stopRule: '躯干失控、无法保持呼吸或出现明显不适时结束该组。'},
      faultFix: [fault('腰部下沉', '缩短幅度，或改做膝支撑/斜板回归。'), fault('髋部先抬', '降低难度，让胸口与髋部同步移动。')],
      individualFit: [fit('当前难以完成标准版', '先做斜板或膝支撑版本，再逐步降低支撑高度。', 'ACE 的膝支撑版本可作回归参考。'), fit('手腕不适应地面角度', '尝试稳定的俯卧撑把手并缩短幅度；不适持续则停止。', '不同支撑方式会改变手腕姿势。')],
      safety: {stop: '疼痛、头晕、失控或无法保持躯干时停止。', setupCheck: '垫子防滑；把手必须稳定，不能滚动。'},
      muscles: {target: '胸部（来源主肌群字段）', synergists: ['肱三头肌', '肩部', '核心'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'acePush']),

    'ex-pec-dec': note({
      preparation: {equipmentAdjustments: '按本机说明调座椅和起始位；先用轻配重试动。', bodyPosition: '背部有靠垫支撑，头颈自然，双脚踩稳。', gripOrStance: '握把或前臂垫按机型设置，肘部保持轻微弯曲。', startCheck: '确认这是夹胸机而非反向飞鸟设置，检查插销和限位。'},
      bracingBreathing: {brace: '轻收腹，肩背保持在舒适支撑位。', inhale: '把手受控打开时吸气。', exhale: '把手合拢时呼气。'},
      cues: [cue('肩背靠稳靠垫'), cue('把手向胸前合'), cue('回程保持受控')],
      romControl: {range: '合拢和打开到肩部仍舒适、可控的位置；不强追极限拉伸。', tempo: '合拢与回程均保持平稳。', pause: '合拢处可短暂停，不撞击限位。', stopRule: '肩背离垫、配重撞击或回程失控时停止。'},
      faultFix: [fault('肩膀离开靠垫', '减重并重新调节座椅。'), fault('肘部反复伸屈', '减重，保持舒适的轻微弯曲。')],
      individualFit: [fit('身高或臂长不同', '调整座高和起始位置，让肩部保持舒适。', '机器尺寸与刻度因型号而异。'), fit('把手轨迹不适', '缩小幅度并检查机型设置；不适仍在则停止。', '夹胸机与反向飞鸟设定不能混用。')],
      safety: {stop: '肩部尖锐痛、机器异响或无法控制配重时停止。', setupCheck: '调节件、插销和限位以本机手册为准。'},
      muscles: {target: '胸部（来源主肌群字段）', synergists: ['肩部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'life']),

    'ex-bent-over-row': note({
      preparation: {equipmentAdjustments: '杠铃和地面无障碍；先用轻负荷确认髋折叠。', bodyPosition: '膝微屈，从髋部前倾，躯干角度以能稳定保持为准。', gripOrStance: '双脚站稳，握距以杠铃可贴近身体划动为起点。', startCheck: '检查握持、片夹和脚下空间。'},
      bracingBreathing: {brace: '收紧腹部，维持躯干稳定。', inhale: '下放时吸气。', exhale: '拉起时呼气。'},
      cues: [cue('髋部折叠背稳'), cue('肘部向后拉'), cue('别用身体甩')],
      romControl: {range: '拉到躯干稳定且肩部可控的位置；下放到手臂受控伸展。', tempo: '拉起平稳，回程稍慢。', pause: '顶端可短暂停，不借摆动。', stopRule: '躯干不能稳定、杠铃路径失控或握持松动时停止。'},
      faultFix: [fault('腰背姿势失控', '减重并缩小前倾幅度。'), fault('身体前后摆动', '让肘部带动杠铃，必要时改胸托划船。')],
      individualFit: [fit('难以维持俯身姿势', '减小前倾或改用胸托/坐姿划船。', '替代动作可减少维持俯身的要求。')],
      safety: {stop: '出现疼痛、头晕、握持失控或躯干无法稳定时停止。', setupCheck: '杠铃片夹、地面和回放路线在开始前检查。'},
      muscles: {target: '上背部（来源主肌群字段）', synergists: ['背阔肌', '下背部（来源协同字段）'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'puregymRow']),

    'ex-seated-cable-row': note({
      preparation: {equipmentAdjustments: '检查滑轮和把手连接扣，确认脚踏板固定。', bodyPosition: '坐骨稳定、膝微屈，躯干保持自然。', gripOrStance: '按把手形式握住，手腕尽量与前臂一线。', startCheck: '前伸到肩部可控、腰背仍稳定的位置。'},
      bracingBreathing: {brace: '腹部保持张力，避免前后甩动。', inhale: '前伸回程吸气。', exhale: '拉向躯干时呼气。'},
      cues: [cue('胸口保持稳定'), cue('肘部向后走'), cue('回程放慢')],
      romControl: {range: '拉至把手靠近躯干；前伸到腰背仍稳定的位置。', tempo: '拉起平稳，回程约两秒。', pause: '后端短暂停，不耸肩。', stopRule: '需要大幅摆动或无法控制回程时结束该组。'},
      faultFix: [fault('躯干前后摇摆', '降低重量并缩短动作范围。'), fault('耸肩拉把手', '放松颈部，减重后再练。')],
      individualFit: [fit('腿后侧紧或髋活动受限', '把起始位调直些，不强行前伸。', '起始范围应服从躯干稳定。')],
      safety: {stop: '腰背、肩肘出现尖锐痛或连接扣异常时停止。', setupCheck: '脚踏板、滑轮和把手连接在开始前检查。'},
      muscles: {target: '上背部（来源主肌群字段）', synergists: ['背阔肌', '肱二头肌'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'aceCableRow']),

    'ex-machine-row': note({
      preparation: {equipmentAdjustments: '按本机说明调胸垫、座椅和起始位置。', bodyPosition: '胸骨舒适靠住胸垫，双脚踩稳。', gripOrStance: '双手握把，手腕保持舒适中立。', startCheck: '确认座椅、胸垫和配重锁定，再用轻重量试拉。'},
      bracingBreathing: {brace: '腹部轻收，胸垫为躯干提供支撑。', inhale: '手臂前伸时吸气。', exhale: '拉把手时呼气。'},
      cues: [cue('胸口靠稳胸垫'), cue('肘部向后走'), cue('还原保持控制')],
      romControl: {range: '拉到肩部仍稳定的位置；回程到手臂可控伸展，不猛拉肩。', tempo: '拉起平稳，回程稍慢。', pause: '后端短暂停，不撞限位。', stopRule: '胸垫松动、回程失控或出现不适时结束该组。'},
      faultFix: [fault('肩膀耸起', '减重，让颈部放松后再拉。'), fault('躯干离开胸垫', '减重并重新调好胸垫。')],
      individualFit: [fit('胸垫高度不合适', '调到胸部有支撑且肩部可自然活动的位置。', '机器尺寸与躯干长度不同。')],
      safety: {stop: '机器锁件异常、配重失控或出现尖锐痛时停止。', setupCheck: '胸垫、座椅、插销和限位按机型说明检查。'},
      muscles: {target: '中背部（来源主肌群字段）', synergists: ['背阔肌', '肱二头肌'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'aceMachineRow', 'life']),

    'ex-wide-grip-pull-up': note({
      preparation: {equipmentAdjustments: '确认单杠固定；需要时准备辅助引体机或弹力带。', bodyPosition: '从可控悬垂开始，避免身体摆荡。', gripOrStance: '使用本动作宽握；若不舒适可缩窄握距，不强求宽度。', startCheck: '确认握力、单杠和落脚区域安全。'},
      bracingBreathing: {brace: '收紧腹部，减少摆荡。', inhale: '下放时吸气。', exhale: '拉起时呼气。'},
      cues: [cue('从悬垂开始'), cue('肘部向下拉'), cue('控制下放')],
      romControl: {range: '在肩部可控范围内拉起并受控回到伸臂位，不强迫不适角度。', tempo: '拉起平稳，下放约两秒。', pause: '顶端可短暂停，不甩腿。', stopRule: '脱手风险、摆荡失控或肩肘出现尖锐痛时停止。'},
      faultFix: [fault('用摆腿借力', '改用辅助机或弹力带，减少难度。'), fault('回程失控', '减少次数，练习受控下放。')],
      individualFit: [fit('暂时无法完成自重引体', '使用辅助机、弹力带或较低强度回归。', 'ACE 列出渐进难度与回程控制提示。'), fit('宽握让肩部不舒服', '缩窄握距或停止该组。', 'ACE 通用引体指导强调肩部舒适，不支持宽握更优结论。')],
      safety: {stop: '握力将失、摆荡无法控制或出现尖锐痛时停止。', setupCheck: '检查单杠固定、地面净空和辅助器械状态。'},
      muscles: {target: '背阔肌（来源主肌群字段）', synergists: ['肱二头肌', '上背部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'acePull']),

    'ex-barbell-back-squat': note({
      preparation: {equipmentAdjustments: '按身高调架高和安全挡；用空杠检查退架与回架。', bodyPosition: '杠铃放在可稳定控制的位置，躯干建立张力。', gripOrStance: '站距和脚尖角度以脚底稳定、膝盖顺畅移动为准。', startCheck: '确认安全挡高度、片夹和退架路线。'},
      bracingBreathing: {brace: '下蹲前吸气并建立躯干张力。', inhale: '下蹲前吸气。', exhale: '站起过难点时呼气。'},
      cues: [cue('全脚掌踩稳'), cue('膝盖顺脚尖走'), cue('稳住躯干起身')],
      romControl: {range: '下蹲到脚底和躯干仍可控的深度；不把统一深度当成标准答案。', tempo: '下蹲受控，起身平稳。', pause: '底部可短暂停，不借反弹。', stopRule: '失衡、杠路失控或安全挡设置不当时停止。'},
      faultFix: [fault('脚跟抬起', '缩小深度，试调站距或脚尖方向。'), fault('膝盖向内塌', '减重并让膝盖顺脚尖移动。'), fault('躯干姿势失控', '减轻负荷，回到可控深度。')],
      individualFit: [fit('股骨比例或髋活动不同', '尝试调整站距和脚尖角度，保留平衡。', 'SBS 说明站距和躯干角度存在个体差异。'), fit('踝活动受限', '缩小深度或调整脚跟支撑，先保持稳定。', '不强求所有人达到相同深度。')],
      safety: {stop: '无法安全退架、失衡或出现尖锐痛时停止。', setupCheck: '使用合适安全挡；超过独自可控的负荷应寻求保护。'},
      muscles: {target: '大腿前侧（来源主肌群字段）', synergists: ['臀部', '大腿内侧'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'sbsSquat']),

    'ex-leg-press': note({
      preparation: {equipmentAdjustments: '按本机说明调座椅和安全挡，先空载或轻载试动。', bodyPosition: '臀背贴垫，骨盆保持稳定，双手握把。', gripOrStance: '双脚放在踏板稳定位置，站距可按舒适度调整。', startCheck: '确认安全挡、配重插销和释放方式。'},
      bracingBreathing: {brace: '下放前轻收腹，保持躯干稳定。', inhale: '下放时吸气。', exhale: '推开踏板时呼气。'},
      cues: [cue('整只脚踩踏板'), cue('膝盖顺脚尖走'), cue('推起保持可控')],
      romControl: {range: '下放到骨盆仍贴垫、关节可控的位置；不把固定膝角用于所有机器。', tempo: '下放受控，推起平稳。', pause: '底部短暂停，不弹起。', stopRule: '臀部卷离、回程失控或出现尖锐痛时停止。'},
      faultFix: [fault('臀部离开靠垫', '减小深度或调整座椅，再降低负荷。'), fault('膝盖向内塌', '减重，让膝盖顺脚尖方向移动。'), fault('顶端猛锁膝', '减少末端冲击，保持连续控制。')],
      individualFit: [fit('腿长或髋屈曲范围不同', '调座位、脚位和下放幅度，以骨盆稳定为准。', '机器几何和体型会改变可用范围。')],
      safety: {stop: '安全挡异常、失衡或膝髋腰出现尖锐痛时停止。', setupCheck: '先确认本机安全挡和释放方式，不套用其他机型刻度。'},
      muscles: {target: '大腿前侧（来源主肌群字段）', synergists: ['臀部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'aceLegPress', 'life']),

    'ex-machine-hack-squat': note({
      preparation: {equipmentAdjustments: '按机身说明调肩垫、背垫和安全挡；先空载试动。', bodyPosition: '背部和臀部贴靠垫，头颈自然。', gripOrStance: '脚位和脚尖角度以踏板稳定、膝盖可顺畅移动为准。', startCheck: '确认安全挡和释放手柄能正常工作。'},
      bracingBreathing: {brace: '下放前建立腹部张力。', inhale: '下放时吸气。', exhale: '推起时呼气。'},
      cues: [cue('背部贴稳靠垫'), cue('膝盖顺脚尖走'), cue('慢下放再推起')],
      romControl: {range: '下放到骨盆和背部仍贴垫、脚底稳定的位置；不强求统一深度。', tempo: '保持可控速度，不套固定秒数。', pause: '底部可短暂停，不借弹起。', stopRule: '安全挡异常、轨迹失控或出现尖锐痛时停止。'},
      faultFix: [fault('臀部卷离靠垫', '减小幅度，调整脚位或降低负荷。'), fault('膝盖内夹', '减重并重新找稳定脚位。')],
      individualFit: [fit('踝活动度或腿长不同', '微调站距和脚位，使用能保持背部贴垫的幅度。', '不同机型轨迹与体型会改变舒适范围。')],
      safety: {stop: '膝髋腰尖锐痛、回程失控或安全挡异常时停止。', setupCheck: '不同哈克机的轨迹和挡位不能互相套用。'},
      muscles: {target: '大腿前侧（来源主肌群字段）', synergists: ['臀部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'life']),

    'ex-deadlifts': note({
      preparation: {equipmentAdjustments: '杠铃置于平整地面并固定片夹；先用可控重量。', bodyPosition: '双脚站稳，杠铃起始位置贴近身体，躯干主动稳定。', gripOrStance: '握距能让双臂自然垂下，站距按杠铃起拉稳定度调整。', startCheck: '确认杠铃、片夹、地面和放回路线无障碍。'},
      bracingBreathing: {brace: '起拉前吸气并建立腹部张力。', inhale: '每次起拉前吸气。', exhale: '杠铃放稳后呼气。'},
      cues: [cue('杠铃贴近身体'), cue('先稳住再起拉'), cue('髋膝一起站起')],
      romControl: {range: '从可稳定起始位拉至站立，再按控制放回；不为速度牺牲姿势。', tempo: '起拉和放回均平稳可控。', pause: '每次从稳定位置重新开始，不借地面反弹。', stopRule: '杠铃路径失控、握持松脱或身体无法稳定时停止。'},
      faultFix: [fault('杠铃离身体太远', '降低负荷，调整起始距离。'), fault('起拉时背部姿势失控', '减重或提高起始位置，先稳住躯干。')],
      individualFit: [fit('臂长或腿长比例不同', '调整站距和髋部起始高度，以稳定起拉为准。', 'SBS 对硬拉起始位存在个体化讨论。')],
      safety: {stop: '腰髋或腿后侧尖锐痛、麻木、握持失控时停止。', setupCheck: '检查片夹、地面和杠铃落点；确保有放回空间。'},
      muscles: {target: '大腿后侧（来源主肌群字段）', synergists: ['臀部', '下背部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'sbsDeadlift']),

    'ex-stiff-leg-deadlift': note({
      preparation: {equipmentAdjustments: '检查杠铃和片夹；从轻重量练习髋部后移。', bodyPosition: '脊柱自然，膝盖保持轻微弯曲而非强锁。', gripOrStance: '双脚约髋宽，杠铃靠近腿部移动。', startCheck: '确认臀部后方有空间，杠铃落点清楚。'},
      bracingBreathing: {brace: '下放前吸气并建立躯干张力。', inhale: '髋部后移下放时吸气。', exhale: '髋部回正站起时呼气。'},
      cues: [cue('杠铃贴腿移动'), cue('膝盖微屈保持'), cue('臀部向后再站起')],
      romControl: {range: '下放到腿后侧有牵伸感且躯干仍稳定的位置；不要求杠铃触地。', tempo: '下放受控，回程平稳。', pause: '底部短暂停，不借反弹。', stopRule: '背部姿势失控、尖锐痛或握持松脱时停止。'},
      faultFix: [fault('膝盖越弯越多', '减重并把注意力放回髋部后移。'), fault('下放过深导致躯干失稳', '缩小幅度，保持可控位置。')],
      individualFit: [fit('腿后侧活动范围有限', '缩短下放幅度，逐步找到可控位置。', '终点不需要固定在地面或小腿某一点。')],
      safety: {stop: '腰背或腿后侧尖锐痛、麻木或无法控制杠铃时停止。', setupCheck: '片夹、杠铃落点和脚下空间应保持清楚。'},
      muscles: {target: '大腿后侧（来源主肌群字段）', synergists: ['臀部', '下背部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'sbsDeadlift']),

    'ex-barbell-hip-thrust': note({
      preparation: {equipmentAdjustments: '凳子放稳；杠铃加合适髋垫并固定片夹。', bodyPosition: '上背靠在凳沿，头颈自然，髋部下方有清晰活动空间。', gripOrStance: '双脚站稳；脚距以顶端髋伸展可控为准。', startCheck: '确认凳子不滑、杠铃不会滚动，负重路径安全。'},
      bracingBreathing: {brace: '抬髋前收腹，避免用腰部过度拱起。', inhale: '下放时吸气。', exhale: '抬髋时呼气。'},
      cues: [cue('上背靠稳凳沿'), cue('髋部平稳抬起'), cue('顶端收住肋骨')],
      romControl: {range: '抬至髋部伸展且躯干可控的位置；下放至负重仍能稳定控制。', tempo: '抬起和下放都平稳。', pause: '顶端短暂停，保持骨盆控制。', stopRule: '凳子移动、杠铃滚动或髋腰出现尖锐痛时停止。'},
      faultFix: [fault('顶端过度挺腰', '降低抬起高度，重新控制肋骨和骨盆。'), fault('脚位导致动作不稳', '轻载调整脚距，找到稳定支撑。')],
      individualFit: [fit('腿长或凳高不同', '微调脚距和上背接触位置。', '比例与器械高度会影响稳定的起始设置。')],
      safety: {stop: '髋腰尖锐痛、凳子滑动或杠铃不稳时停止。', setupCheck: '凳面防滑、杠铃垫和片夹必须在开始前检查。'},
      muscles: {target: '臀部（来源主肌群字段）', synergists: ['大腿后侧'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'bret']),

    'ex-concept-2-rowing-machine': note({
      preparation: {equipmentAdjustments: '脚带固定但不勒，阻力设置从可控档位开始。', bodyPosition: '坐骨稳定，脊柱自然延展，肩颈放松。', gripOrStance: '握把稳定但不过度攥紧，手腕平直。', startCheck: '检查脚托、脚带、链条和滑轨，确认周围净空。'},
      bracingBreathing: {brace: '躯干保持稳定，避免塌腰或耸肩。', inhale: '回程时吸气。', exhale: '驱动拉桨时自然呼气。'},
      cues: [cue('腿先蹬再拉手'), cue('拉柄到下肋附近'), cue('先伸臂再屈膝')],
      romControl: {range: '驱动按腿、躯干、手臂顺序；回程先伸臂，再前倾，最后屈膝。', tempo: '保持连续顺畅，不突然猛拉。', pause: '每次启动前确认脚带和坐姿稳定。', stopRule: '胸痛、头晕、腰背失控或设备异常时停止并求助。'},
      faultFix: [fault('手臂过早拉动', '先完成腿部驱动，再让躯干和手臂接上。'), fault('回程屈膝过早', '先伸臂、再前倾，最后让座椅滑回。')],
      individualFit: [fit('髋或腿部活动范围有限', '缩小前倾和屈膝范围，保持动作顺畅。', '划程不必为了幅度牺牲姿势控制。')],
      safety: {stop: '胸痛、明显头晕、尖锐痛或脚带异常时停止并求助。', setupCheck: '脚带、脚托、链条和滑轨在开始前检查。'},
      muscles: {target: '全身（来源主肌群字段）', synergists: ['上背部', '大腿前侧', '臀部'], stabilizers: [], dynamicStabilizers: []}
    }, ['wfv', 'concept2'])
  });
})();

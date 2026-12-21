// Each variant contains independent, editable steps. An exercise may reappear
// in a different phase (e.g. cycling at a steady pace and then cooling down).
(() => {
  const ruleValue=id=>window.evidenceRuleForAutomation?.(id)?.value||{};
  const frequencyRule=ruleValue('RT_FREQUENCY_MIN');
  const volumeRule=ruleValue('RT_WEEKLY_VOLUME_REFERENCE');
  const restRule=ruleValue('RT_REST_INTERVAL_DEFAULT');
  const frequency=Number(frequencyRule.min)||2;
  const volumeReference=Number(volumeRule.reference)||10;
  const restMin=Number(restRule.min)||60;
  const restMax=Number(restRule.max)||120;
  const warm = (target, note = '从轻松步行开始，逐渐加快脚步。') =>
    ({ id: 'treadmill', sets: 1, target, rest: 0, phase: '热身', note });
  const lift = (id, sets, target, rest, note) =>
    ({ id, sets, target, rest: rest ?? Math.round((restMin+restMax)/2), phase: '力量', note });
  const ride = (target, note = '逐步加速，保持能交谈但不易唱歌的强度。') =>
    ({ id: 'bike', sets: 1, target, rest: 0, phase: '有氧', note });
  const cool = (id = 'treadmill') => ({
    id, sets: 1, target: 5, rest: 0, phase: '整理',
    note: id === 'bike' ? '逐步降低阻力和踏频，轻松骑到呼吸平稳。' : '慢慢放缓步速，让呼吸逐渐平稳。'
  });

  window.PLAN_GUIDE = {
    text: `供健康成年人参考。时长含调节器械、试做和休息。先用轻负荷熟悉动作，姿势不稳就减重或减次，有疼痛就停止。组次和休息可调整，无需练到力竭。以一般力量与健康为目标时，可把每周至少 ${frequency} 天抗阻训练作为起点；以肌肥大为目标时，每肌群约 ${volumeReference} 组/周只是参考中心点，不是硬性达标线。常规力量训练的组间休息默认参考 ${restMin}–${restMax} 秒，需按动作和表现调整。`,
    source: 'ACSM · 健康成年人抗阻训练指南解读（2026）',
    url: 'https://acsm.org/resistance-training-guidelines-update-2026/',
    evidenceSources: ['ACSM_GUIDELINES_12E', 'NSCA_ESSENTIALS_5E', 'ACSM_RT_2026'],
    evidenceRules: ['RT_FREQUENCY_MIN', 'RT_WEEKLY_VOLUME_REFERENCE', 'RT_REST_INTERVAL_DEFAULT'],
    references: [
      { source: '美国心脏协会 · 热身与整理', url: 'https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/warm-up-cool-down' },
      { source: '美国 CDC · 用说话测试判断有氧强度', url: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html' },
      { source: '梅奥诊所 · 力量训练的动作与安全', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842' }
    ]
  };

  window.PLANS = [
    {
      id: 'mix', name: '力量与有氧', tag: '综合体能',
      desc: '先练腿、胸和背，再用健身车练心肺。',
      focus: '力量动作留有余力，骑行时保持能交谈的节奏。',
      variants: {
        30: [
          warm(5),
          lift('legpress', 2, 10, 75, '从较轻的阻力试起，脚掌贴稳踏板。'),
          lift('press', 2, 10, 75, '让肩背贴稳靠垫，推起时呼气。'),
          lift('row', 2, 10, 75, '手肘向后拉，躯干别来回摆。'),
          ride(5), cool('bike')
        ],
        45: [
          warm(5),
          lift('legpress', 2, 10, 90, '先试做几次，回落时保持臀部贴垫。'),
          lift('press', 2, 10, 90, '双侧一起推，慢慢回到起点。'),
          lift('row', 2, 10, 90, '身体保持稳定，手肘沿身体两侧后拉。'),
          lift('curl', 2, 10, 90, '膝关节对准器械转轴，回程别让配重撞击。'),
          lift('plank', 2, 20, 60, '保持自然呼吸，腰部开始下沉就结束这一组。'),
          ride(10), cool('bike')
        ],
        60: [
          warm(6),
          lift('legpress', 3, 10, 90, '脚掌均匀发力，膝盖跟随脚尖方向。'),
          lift('press', 3, 10, 90, '让肩背贴稳靠垫，推起时呼气。'),
          lift('row', 3, 10, 90, '身体保持稳定，手肘沿身体两侧后拉。'),
          lift('curl', 2, 10, 90, '把大腿固定好，再缓慢屈膝。'),
          lift('plank', 2, 25, 60, '前臂压稳地面，别为了坚持时间而塌腰。'),
          ride(15), cool('bike')
        ]
      }
    },
    {
      id: 'starter', name: '器械入门', tag: '动作学习',
      desc: '认识常用固定器械，练习调节座椅和控制回程。',
      focus: '先核对机身说明，调好位置再试做，记下合适的档位。',
      variants: {
        30: [
          warm(5, '先熟悉跑步机的停止键，再从慢走开始。'),
          lift('legpress', 2, 10, 90, '对照机身图示调座椅，确认安全限位。'),
          lift('press', 2, 10, 90, '按机身说明调节座高，记下舒适的档位。'),
          lift('row', 2, 10, 90, '先稳住躯干，试着让双臂平稳伸出和拉回。'),
          cool()
        ],
        45: [
          warm(6, '先熟悉跑步机的停止键，再从慢走开始。'),
          lift('legpress', 2, 10, 90, '确认安全限位，臀部和背部贴稳靠垫。'),
          lift('press', 2, 10, 90, '按机身说明调节座高，握住把手时保持肩部放松。'),
          lift('row', 2, 10, 90, '调好座位，确认握把在舒适的触及范围内。'),
          lift('curl', 2, 12, 90, '先对准膝部转轴，再调节小腿后方的滚垫。'),
          lift('pulldown', 2, 10, 90, '调好压腿垫，向胸前拉，避免向后猛仰。'),
          ride(5, '确认车座固定，先用轻阻力熟悉踩踏节奏。'), cool('bike')
        ],
        60: [
          warm(6, '从慢走开始，逐步加快到身体微微发热。'),
          lift('legpress', 3, 10, 90, '调节座椅和安全限位，先小幅度试做。'),
          lift('press', 3, 10, 90, '核对座高和起始位置，回程时肩背贴垫。'),
          lift('row', 3, 10, 90, '先用轻阻力试拉，避免靠后仰带动握把。'),
          lift('curl', 2, 12, 90, '确认膝部对准转轴，屈膝时保持臀部稳定。'),
          lift('pulldown', 2, 10, 90, '确认大腿稳稳压在垫下，把横杆拉向胸前。'),
          lift('shoulder', 2, 10, 90, '按机身说明调好座高，试推时避免腰部过度弯曲。'),
          ride(8, '调好车座后从轻阻力开始，保持能轻松交谈的速度。'), cool('bike')
        ]
      }
    },
    {
      id: 'strength', name: '全身力量', tag: '力量提升',
      desc: '结合哑铃和器械，练习深蹲、推、拉和髋部发力。',
      focus: '适合已熟悉哑铃基本动作的人。姿势稳定后再考虑加重。',
      variants: {
        30: [
          warm(5),
          lift('goblet', 2, 8, 120, '先徒手试蹲，找到脚跟能踩稳的深度。'),
          lift('dbpress', 2, 8, 120, '双脚踩稳，左右哑铃同步推起。'),
          lift('row', 2, 8, 120, '用手肘带动后拉，回程保持控制。'),
          lift('hinge', 2, 8, 120, '屈髋向后坐，哑铃沿腿下移，背部保持稳定。'),
          cool()
        ],
        45: [
          warm(6),
          lift('goblet', 3, 8, 120, '先徒手试蹲，负重时把哑铃靠近胸口。'),
          lift('dbpress', 3, 8, 120, '双脚和上背保持稳定，不追求过深的下放。'),
          lift('row', 3, 8, 120, '保持躯干稳定，双肘平稳后拉。'),
          lift('hinge', 2, 8, 120, '先练习徒手向后送髋，再让哑铃贴近双腿。'),
          lift('plank', 2, 20, 60, '收紧腹部并自然呼吸，姿势不稳就结束。'),
          cool()
        ],
        60: [
          warm(7),
          lift('goblet', 3, 8, 120, '先试蹲，膝盖顺着脚尖方向移动。'),
          lift('dbpress', 3, 8, 120, '双脚踩稳，双侧同步推起并控制下放。'),
          lift('row', 3, 8, 120, '握稳把手，避免借身体摆动拉起配重。'),
          lift('hinge', 3, 8, 120, '向后送髋，背部难以保持稳定前就起身。'),
          lift('pulldown', 3, 10, 120, '把手肘拉向身体两侧，避免耸肩借力。'),
          lift('shoulder', 2, 8, 120, '保持背部贴垫，推起时避免挺腰。'),
          lift('plank', 2, 25, 60, '保持自然呼吸，腰开始下沉就结束。'),
          cool()
        ]
      }
    },
    {
      id: 'upper', name: '上肢推拉', tag: '上肢增肌',
      desc: '交替训练胸背和肩部，长课再加入手臂练习。',
      focus: '每组都控制回程。另选一天安排下肢训练。',
      variants: {
        30: [
          warm(5, '轻松步行摆臂，随后用轻阻力试做推拉。'),
          lift('press', 2, 10, 90, '双肩靠稳，平稳推出后缓慢回程。'),
          lift('row', 2, 10, 90, '拉近握把，避免向后倒。'),
          lift('shoulder', 2, 10, 90, '重新确认座高，推起时避免腰部过度弯曲。'),
          lift('pulldown', 2, 10, 90, '横杆向胸前下拉，保持颈部自然。'),
          cool()
        ],
        45: [
          warm(6, '轻松步行摆臂，随后用轻阻力试做推拉。'),
          lift('press', 3, 10, 90, '平稳推出，回程中双肩贴稳靠垫。'),
          lift('row', 3, 10, 90, '上身保持稳定，手肘朝后移动。'),
          lift('shoulder', 2, 10, 90, '背部保持稳定，避免挺腰借力。'),
          lift('pulldown', 2, 10, 90, '调整压腿垫，向胸前拉，别向颈后拉。'),
          lift('biceps', 2, 10, 75, '上臂贴近两侧，避免用身体摆动带起哑铃。'),
          lift('triceps', 2, 10, 75, '上臂保持稳定，让前臂带动绳索下压。'),
          cool()
        ],
        60: [
          warm(7, '先步行热身，再用轻阻力试做推拉。'),
          lift('press', 3, 10, 120, '握稳把手，回程时让肩背继续贴垫。'),
          lift('row', 3, 10, 120, '让双肘靠近身体向后拉，避免耸肩。'),
          lift('shoulder', 3, 10, 120, '调整座高，手腕与前臂保持对齐。'),
          lift('pulldown', 3, 10, 120, '双肘向下拉，慢慢伸直手臂。'),
          lift('raise', 2, 12, 75, '双肘微屈，抬到舒适高度，不借惯性摆动。'),
          lift('biceps', 2, 12, 75, '上臂靠近身体，慢慢放低哑铃。'),
          lift('triceps', 2, 12, 75, '手肘靠近身体两侧，回程时控制绳索。'),
          cool()
        ]
      }
    }
  ];
})();

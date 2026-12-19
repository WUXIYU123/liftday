// Each alternative shares a training goal. Loads and rep counts are independent.
window.MOVES = [
  {
    id: 'press', name: '坐姿推胸', en: 'Seated Chest Press', equipment: '坐姿推胸机', muscle: '胸部', level: '入门', unit: '配重',
    cue: '肩背贴稳靠垫，手腕保持直，缓慢推回。',
    setup: '适用于插销式推胸机。调座椅使握把约与胸中部齐平，起始位别让握把退到胸部后方。按机身说明锁紧座椅和配重插销。',
    steps: ['脚踩实，肩背靠稳，用拇指环握把手，手腕与前臂保持一线。', '呼气向前推，直到手臂接近伸直，肩背保持贴垫。', '吸气慢慢收回，回到起始位再做下一次。'],
    mistake: '推到最后肩膀离开靠垫，往往是推得太远。缩短末端幅度，必要时减轻配重。',
    alts: ['dbpress', 'pushup', 'ilbph'], source: 'ACE · Seated Chest Press', url: 'https://www.acefitness.org/resources/everyone/exercise-library/188/seated-chest-press/'
  },
  {
    id: 'ilbph', name: '挂片式推胸', en: 'Hammer Strength IL-BPH · Bench Press Horizontal Handles', equipment: 'IL-BPH 横握把推胸机', muscle: '胸部', level: '进阶', unit: '每侧挂片',
    cue: '本机使用横握把，双肩贴垫，推出和回程都要平稳。',
    setup: '请先核对机身型号 IL-BPH。按厂家说明固定杠铃片，调节座椅，使握把略低于胸部中线。这里记录每侧额外挂片的重量，不含机器本身阻力。其他机型请按现场说明操作。',
    steps: ['握稳横向把手，挺胸，头部自然抬起，肩部靠紧背垫。','保持身体稳定，控制两侧把手向前推出至手臂伸展。','平稳回到起始位置，保持身体与肩部稳定。'],
    mistake: '不要把插销机的配重直接换成挂片数。先确认机器起始阻力，若无法控制回程，应停止并减轻负荷。',
    alts: ['press', 'dbpress', 'pushup'], source: 'Life Fitness · Hammer Strength Iso-Lateral 官方手册第 2.1 节', url: 'https://resources.lifefitness.com/hub/life-fitness/en-US/1000419-0001-xd_32ce9968be620066-6b5ac64-1817a3e5ec1--7f3d.ditamap?onepage=true'
  },
  {
    id: 'dbpress', name: '哑铃卧推', en: 'Dumbbell Chest Press', equipment: '哑铃与平凳', muscle: '胸部', level: '进阶', unit: '单只',
    cue: '双手平稳上推，回落时肘部不低于躯干。',
    setup: '确认平凳平稳，周围没有障碍。选择能安全拿起和放下的哑铃，仰卧时头背有支撑，双脚踩稳。记录单只重量。',
    steps: ['双手各握一只哑铃，屈肘，让前臂朝向天花板。', '头颈放松，双手平稳上推，手臂接近伸直时停下。', '慢慢回落，到肘部约与躯干齐平的位置再推起。'],
    mistake: '肘部过度下沉会增加肩部负担。缩短下放幅度，避免靠蹬腿或弹起哑铃完成动作。',
    alts: ['press', 'pushup'], source: 'Mayo Clinic · Chest press with dumbbell', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/chest-press/vid-20084677'
  },
  {
    id: 'pushup', name: '跪姿俯卧撑', en: 'Kneeling Push-Up', equipment: '训练垫', muscle: '胸部', level: '入门', unit: '自重',
    cue: '肩、髋、膝成线，让胸口和髋部一起起落。',
    setup: '选用防滑训练垫，双膝舒适分开，双手撑地略宽于肩。膝盖不舒服时可改用墙面俯卧撑。',
    steps: ['眼睛看向地面，轻收腹部，使肩、髋和膝盖大致成一线。', '缓缓屈肘，让胸口靠近地面，维持躯干稳定。', '双手推地，胸口和髋部一起抬起，回到起始位。'],
    mistake: '如果腰塌下或臀部先抬起，先减少下放深度。仍无法保持姿势时，改用更容易的墙面版本。',
    alts: ['press', 'dbpress'], source: 'Mayo Clinic · Modified pushup', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/modified-pushup/vid-20084674'
  },
  {
    id: 'pulldown', name: '高位下拉', en: 'Seated Lat Pulldown', equipment: '高位下拉机', muscle: '背部', level: '入门', unit: '配重',
    cue: '大腿压稳，肘向下拉，横杆朝胸前移动。',
    setup: '调好压腿垫，坐稳后大腿能贴住垫子，双脚踩实。确认横杆连接牢固，按本机标识选轻配重试拉。',
    steps: ['双手握紧横杆，收紧腹部，身体略向后倾并保持稳定。', '肩膀远离耳朵，肘部向下拉，让横杆靠近上胸前方。', '缓慢伸臂，让横杆受控回到头顶上方，保持身体稳定。'],
    mistake: '靠大幅后仰或猛甩身体拉下横杆时，先减轻重量。让横杆始终在脸前经过，避免拉到颈后。',
    alts: ['row', 'dbrow'], source: 'ACE · Seated Lat Pulldown', url: 'https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/'
  },
  {
    id: 'row', name: '坐姿划船', en: 'Seated Cable Row', equipment: '低位绳索划船机', muscle: '背部', level: '入门', unit: '配重',
    cue: '稳住躯干，手肘贴近身体向后拉。',
    setup: '本动作使用低位滑轮和窄握把。确认连接扣闭合，双脚稳踩踏板或地面，膝盖微屈，起始位能直背握住把手。',
    steps: ['坐直，胸口自然抬起，双手握住把手，手臂向前伸展。', '双肘贴近肋骨向后拉，让把手靠近腹部。', '稍停，再慢慢伸直双臂，控制配重回落。'],
    mistake: '划船时身体前后摇摆会把拉力转移给躯干。调低配重，让胸口位置基本不变。',
    alts: ['dbrow', 'pulldown'], source: 'ACE · Seated Row', url: 'https://www.acefitness.org/resources/everyone/exercise-library/48/seated-row/'
  },
  {
    id: 'dbrow', name: '单臂哑铃划船', en: 'Single-Arm Dumbbell Row', equipment: '哑铃与平凳', muscle: '背部', level: '进阶', unit: '单只',
    cue: '髋部摆正，肘沿身侧向后拉，左右都练。',
    setup: '平凳放稳。左手和左膝支撑在凳上，左手置于肩下，右脚踩稳地面，右手握哑铃。两侧各做完再记一组，次数填每侧次数。',
    steps: ['背部保持平直，头颈与脊柱自然对齐，让右臂向下伸展。', '右肘贴近身体向后提，拉到躯干仍能保持稳定的位置。', '慢慢放低哑铃，避免肩膀随重量下坠。完成后换边。'],
    mistake: '如果必须抬起一侧肩膀、转动身体才能拉高，减少重量或缩短上拉范围。',
    alts: ['row', 'pulldown'], source: 'ACE · Single-arm Row', url: 'https://www.acefitness.org/resources/everyone/exercise-library/126/single-arm-row/'
  },
  {
    id: 'legpress', name: '坐姿腿举', en: 'Seated Leg Press', equipment: '坐姿腿举机', muscle: '腿部', level: '入门', unit: '配重',
    cue: '脚掌贴实，膝盖顺着脚尖方向，伸腿不锁膝。',
    setup: '本卡适用于坐姿配重式腿举机。按机身说明调好座位、锁定配重，起始时双膝约呈直角。斜板挂片机的安全挡操作请另查对应说明。',
    steps: ['臀背贴垫，双手握稳把手。双脚约与肩同宽踩在踏板上。', '双脚均匀发力推开踏板，膝盖接近伸直时停止。', '慢慢屈膝回到起始位，脚跟不抬起，膝盖跟随脚尖方向。'],
    mistake: '膝盖内夹、臀部卷离靠垫或顶端突然锁膝时，缩小活动幅度并降低配重。',
    alts: ['squat', 'goblet'], source: 'Mayo Clinic · Seated leg press with weight machine', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/leg-press/vid-20084684'
  },
  {
    id: 'squat', name: '徒手深蹲', en: 'Bodyweight Squat', equipment: '徒手', muscle: '腿部', level: '入门', unit: '自重',
    cue: '全脚掌踩实，髋膝一起弯，膝盖顺着脚尖。',
    setup: '在防滑平地上站稳，双脚略宽于髋，脚尖自然微向外。前方和身后留出空间。',
    steps: ['轻收腹部，双臂可向前伸以保持平衡。', '髋部向后下方移动，同时屈膝，蹲到脚跟仍贴地、背部能保持稳定的位置。', '双脚均匀推地，髋膝一起伸展，站回起始位。'],
    mistake: '若脚跟抬起或膝盖向内夹，减少下蹲深度，让膝盖与脚尖方向一致。',
    alts: ['goblet', 'legpress'], source: 'ACE · Bodyweight Squat', url: 'https://www.acefitness.org/resources/everyone/exercise-library/135/bodyweight-squat/'
  },
  {
    id: 'goblet', name: '高脚杯深蹲', en: 'Goblet Squat', equipment: '哑铃', muscle: '腿部', level: '进阶', unit: '单只',
    cue: '一只哑铃贴近胸口，肘靠肋骨，脚掌踩实。',
    setup: '选择能稳妥托住的固定式哑铃，双手托住上端，竖直置于胸前。双脚约与肩同宽。',
    steps: ['双肘靠近身体，收紧腹部，背部保持自然。', '屈髋屈膝向下蹲，膝盖朝向脚尖，哑铃始终贴近胸口。', '在站稳、脚跟不抬起的范围内下蹲，再用双脚推地站起。'],
    mistake: '把哑铃伸到身体前方容易失去平衡。将重量收回胸前，必要时先练徒手深蹲。',
    alts: ['squat', 'legpress'], source: 'ACE · Goblet Squat', url: 'https://www.acefitness.org/resources/everyone/exercise-library/362/goblet-squat/'
  },
  {
    id: 'curl', name: '坐姿腿弯举', en: 'Seated Leg Curl', equipment: '坐姿腿弯举机', muscle: '腿部', level: '入门', unit: '配重',
    cue: '大腿保持稳定，脚跟向后下方勾，缓缓回程。',
    setup: '按机身图示调节靠背，让膝关节对准机器转轴。小腿后侧靠近脚踝处搭在滚垫上，压腿垫稳住大腿，确认调节件锁好。',
    steps: ['臀背贴垫，握好把手，双腿向前伸，膝盖微屈。', '弯曲膝盖，用小腿后侧压下滚垫，脚跟朝座位下方移动。', '慢慢伸膝，让滚垫回到双腿接近伸直的位置。'],
    mistake: '臀部翘起或借力猛压时，重新检查压腿垫位置并减轻配重，保持双腿同步。',
    alts: ['hinge', 'bridge'], source: 'Mayo Clinic · Seated hamstring curl with weight machine', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-hamstring-curl/vid-20084685'
  },
  {
    id: 'extension', name: '坐姿腿屈伸', en: 'Leg Extension', equipment: '腿屈伸机', muscle: '腿部', level: '入门', unit: '配重',
    cue: '大腿贴座，小腿缓缓抬起，接近伸直就回落。',
    setup: '按本机图示让膝部对准转轴，滚垫靠在小腿前侧、脚踝上方。调好靠背和起始角度，双膝约呈直角。',
    steps: ['坐稳贴靠背垫，握好把手，让大腿贴住座垫。', '用大腿前侧发力，带动小腿缓慢抬起，到接近伸直时暂停。', '缓缓屈膝回到起点，让配重平稳下降。'],
    mistake: '避免踢甩滚垫或在顶端猛锁膝。若膝部出现疼痛，立即停止，不强行重复。',
    alts: ['legpress', 'squat'], source: 'Mayo Clinic · Knee extension with weight machine', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/knee-extension/vid-20084686'
  },
  {
    id: 'shoulder', name: '器械推肩', en: 'Seated Shoulder Press', equipment: '坐姿推肩机', muscle: '肩部', level: '入门', unit: '配重',
    cue: '背靠稳，肘略向前，平稳上推不顶腰。',
    setup: '按机身说明调好座椅，让握把在肩部或略高的位置。脚踩稳，背靠垫，确认插销固定后用轻重量试推。',
    steps: ['双手环握把手，手腕保持平直，肘部稍微朝向身前。', '收紧腹部，呼气慢慢向上推，接近伸直时保持肘部放松。', '稍作停顿，控制把手回落到肩部附近。'],
    mistake: '如果为了把重量推高而挺腰、肋骨上翻，减轻配重，保持躯干贴稳靠垫。',
    alts: ['raise'], source: 'ACE · Seated Shoulder Press', url: 'https://www.acefitness.org/resources/everyone/exercise-library/186/seated-shoulder-press/'
  },
  {
    id: 'raise', name: '哑铃侧平举', en: 'Dumbbell Lateral Raise', equipment: '哑铃', muscle: '肩部', level: '入门', unit: '单只',
    cue: '肘微弯，双臂向两侧平稳抬起，最高到肩高。',
    setup: '两侧各留出一臂距离。双脚略宽于髋，双手各握一只轻哑铃，掌心朝向大腿，记录单只重量。',
    steps: ['站直，腹部收紧，肩膀放松，手肘微屈。', '肘部带动双臂缓慢向外抬起，到舒适高度即可，最高与肩齐平。', '手腕保持自然，缓慢放回大腿两侧。'],
    mistake: '如果身体来回摆、耸肩或必须甩起哑铃，换轻一些的重量再做。',
    alts: ['shoulder'], source: 'ACE · Lateral Raise', url: 'https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/'
  },
  {
    id: 'fly', name: '绳索夹胸', en: 'Standing Cable Chest Fly', equipment: '龙门架', muscle: '胸部', level: '进阶', unit: '配重',
    cue: '肘角保持稳定，双手沿弧线在胸前靠拢。',
    setup: '两侧滑轮调到略高于肩的位置，装好单手握把，确认滑轮锁定和连接扣闭合。两边选择相同配重，记录单侧配重读数。',
    steps: ['两手各握一个把手，向前迈步站稳，双臂展开，肘微屈。', '保持肘部角度，让双手沿弧线向胸前合拢，稍停。', '慢慢向两侧打开，回到肩前侧没有不适的范围。'],
    mistake: '肘部反复大幅弯伸会把夹胸做成推胸。减小重量，想象双臂环抱一个大球。',
    alts: ['press', 'dbpress'], source: 'ACE · Standing Chest Fly', url: 'https://www.acefitness.org/resources/everyone/exercise-library/160/standing-chest-fly/'
  },
  {
    id: 'biceps', name: '哑铃弯举', en: 'Dumbbell Biceps Curl', equipment: '哑铃', muscle: '手臂', level: '入门', unit: '单只',
    cue: '掌心向前，肘贴近身侧，手腕保持平直。',
    setup: '双脚站稳，双手各持一只哑铃，掌心朝前，手臂自然下垂。左右同时弯举，记录单只重量。',
    steps: ['肩膀放松，上臂靠近身体，握紧哑铃。', '弯曲手肘，将哑铃平稳举向肩前，手腕和前臂成一直线。', '保持上臂位置不变，慢慢放下哑铃。'],
    mistake: '手腕向里卷或身体后仰会改变受力。减轻重量，让肘部保持在体侧。',
    alts: ['hammer'], source: 'Mayo Clinic · Biceps curl with dumbbell', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/biceps-curl/vid-20084675'
  },
  {
    id: 'hammer', name: '锤式弯举', en: 'Hammer Curl', equipment: '哑铃', muscle: '手臂', level: '进阶', unit: '单只',
    cue: '掌心相对，像握锤子一样将哑铃举向肩前。',
    setup: '前后错步站稳，双手各握一只哑铃，掌心朝向大腿，拇指环握。以下为双臂同时完成的版本，记录单只重量。',
    steps: ['站直收腹，肘部贴近身侧，肩膀放松。', '掌心始终相对，屈肘将两只哑铃举向肩部前方。', '保持手腕平直，控制哑铃回落到身体两侧。'],
    mistake: '肘部向前跑或身体后仰时，先减轻重量。上臂稳定后再逐步增加幅度。',
    alts: ['biceps'], source: 'ACE · Hammer Curl', url: 'https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/'
  },
  {
    id: 'triceps', name: '绳索下压', en: 'Rope Triceps Pressdown', equipment: '龙门架', muscle: '手臂', level: '入门', unit: '配重',
    cue: '固定上臂，伸肘把绳子压向大腿两侧。',
    setup: '把滑轮固定在高位，接上双头绳并检查扣环。面对滑轮站稳，双脚约与髋同宽，双膝微屈。',
    steps: ['两手分别握住绳端，弯曲肘部，让上臂靠近身体。', '慢慢伸肘，把绳端压向大腿两侧，保持躯干稳定。', '控制绳索向上回收，屈肘回到起始位。'],
    mistake: '若需要整个人向前扑才能压下，降低配重，缩小躯干动作，让手肘留在体侧。',
    alts: ['kickback'], source: 'ACE · Triceps Pressdown', url: 'https://www.acefitness.org/resources/everyone/exercise-library/3/triceps-pressdown/'
  },
  {
    id: 'kickback', name: '俯身哑铃臂屈伸', en: 'Triceps Kickback', equipment: '哑铃', muscle: '手臂', level: '入门', unit: '单只',
    cue: '上臂贴近躯干，只伸肘向后推，左右都练。',
    setup: '右脚在前、左脚在后，右手支撑在右大腿，左手持轻哑铃。屈髋俯身，背部保持平直。左右各做完记一组，填每侧次数。',
    steps: ['让左上臂贴近并平行于躯干，左前臂朝下。', '保持上臂位置不动，伸直手肘，把哑铃向后送。', '慢慢屈肘回到起始位，保持背部稳定。完成后换边。'],
    mistake: '别抬肩或猛甩整条手臂。若身体跟着转动，先减重，让动作集中在手肘。',
    alts: ['triceps'], source: 'ACE · Triceps Kickback', url: 'https://www.acefitness.org/resources/everyone/exercise-library/55/triceps-kickback/'
  },
  {
    id: 'hinge', name: '哑铃罗马尼亚硬拉', en: 'Dumbbell Romanian Deadlift', equipment: '哑铃', muscle: '臀部', level: '进阶', unit: '单只',
    cue: '膝盖微屈，臀部向后送，哑铃沿腿下移。',
    setup: '先空手熟悉屈髋动作，再选两只轻哑铃。双脚约与肩同宽，前后留出空间，记录单只重量。',
    steps: ['双手持哑铃站稳，膝盖微屈，腹部收紧，背部保持自然。', '臀部向后移动，躯干从髋部前倾。哑铃贴近双腿下移，到大腿后侧有拉伸感且背部仍稳定的位置。', '双脚推地，收紧臀部，髋部回到站立位，避免向后仰。'],
    mistake: '哑铃不必碰地。若下放时背部开始变圆，缩小幅度，必要时回到徒手练习。',
    alts: ['bridge', 'curl'], source: 'PureGym · Full Body Workout With Weights，第 4 项', url: 'https://www.puregym.com/blog/full-body-workout-with-weights/'
  },
  {
    id: 'bridge', name: '臀桥', en: 'Glute Bridge', equipment: '训练垫', muscle: '臀部', level: '入门', unit: '自重',
    cue: '脚跟踩稳，用臀部抬髋，腰部不过度拱起。',
    setup: '仰卧在平整的训练垫上，双膝弯曲，两脚约与髋同宽，脚掌平放，双臂自然放在身体两侧。',
    steps: ['轻收腹部，双脚踩实，头颈和肩部放松。', '呼气，收紧臀部抬高髋部，肩、髋、膝大致成一线时停下。', '吸气，缓缓把臀部放回垫面，保持双膝朝向脚尖。'],
    mistake: '顶端过度挺腰会让腰部代偿。降低抬髋高度，感觉臀部发力即可。',
    alts: ['hinge'], source: 'ACE · Glute Bridge', url: 'https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/'
  },
  {
    id: 'plank', name: '平板支撑', en: 'Forearm Plank', equipment: '训练垫', muscle: '核心', level: '进阶', unit: '秒',
    cue: '肘在肩下，身体保持一线，持续自然呼吸。',
    setup: '俯卧在防滑垫上，双肘在肩正下方，前臂平放，脚尖蹬地。留出足够空间让双腿伸直。',
    steps: ['收紧腹部和大腿，用前臂和脚尖撑起身体。', '保持头、躯干、腿大致成一线，眼睛看向垫面，自然呼吸。', '姿势开始变形前结束，轻轻将身体放回垫面，记录实际秒数。'],
    mistake: '塌腰、抬臀或憋气时，先结束这一组，下一组缩短时长。若腰部疼痛，立即停止。',
    alts: ['deadbug'], source: 'ACE · Front Plank', url: 'https://www.acefitness.org/resources/everyone/exercise-library/32/front-plank/'
  },
  {
    id: 'deadbug', name: '死虫式', en: 'Dead Bug', equipment: '训练垫', muscle: '核心', level: '进阶', unit: '自重',
    cue: '对侧手脚慢慢伸远，腰背稳定，左右各做算一次。',
    setup: '仰卧在垫上，头顶和脚下留出完整伸展空间。屈膝，双脚先放地，双臂向上伸直。',
    steps: ['腹部收紧，抬起双腿，髋、膝各约九十度，腰背轻贴垫面。', '右臂缓慢举过头顶，同时向前伸出左腿，到腰背仍稳定的位置。', '收回手脚，换左臂与右腿重复。左右各一次合计为一次。'],
    mistake: '若腰部离垫或骨盆晃动，缩短四肢伸出的距离，先练稳定再增加幅度。',
    alts: ['plank'], source: 'Cleveland Clinic · 15 Best Core Exercises，Dead bugs', url: 'https://health.clevelandclinic.org/best-core-exercises'
  },
  {
    id: 'treadmill', name: '跑步机步行', en: 'Treadmill Walk', equipment: '跑步机', muscle: '有氧', level: '入门', unit: '分钟',
    cue: '先确认急停装置，低速起步，停稳再下机。',
    setup: '看清本机启动、减速和急停标识。带安全绳的机型先把夹子固定在衣物上，确认安全钥匙就位。不同机型按现场说明操作。',
    steps: ['按本机标识站到指定起步位置，低速启动，扶稳后开始步行。', '目视前方，步伐自然。适应后再小幅调速，初次可保持能轻松说话的速度。', '逐渐减速，按停止键，等跑带完全停稳再解开安全夹、下机。'],
    mistake: '避免站上高速运转的跑带、边走边低头输入或跳离跑带。失去平衡时按本机指示使用急停装置。',
    alts: ['bike'], source: 'Life Fitness · Atmos 跑步机急停装置示范', url: 'https://support.lifefitness.com/hc/en-us/articles/42814055083031-Life-Fitness-Atmos-Treadmill-How-to-Use-the-Emergency-Stop-and-Prevent-Child-Use'
  },
  {
    id: 'bike', name: '健身车骑行', en: 'Upright Exercise Bike', equipment: '直立式健身车', muscle: '有氧', level: '入门', unit: '分钟',
    cue: '踩到底时膝盖仍微屈，骨盆坐稳，轻阻力起步。',
    setup: '本卡适用于直立式健身车。下车后按本机说明调节座高，确认座管锁紧。脚掌前部踩住踏板，踏到最低点时膝盖仍略弯。',
    steps: ['踩稳踏板，如有脚带先调好。肩颈放松，双手轻扶车把。', '从轻阻力平稳踩动，保持臀部坐稳，逐步调整到能持续的节奏。', '结束前放慢速度，按本机说明停下踏板，再松开脚带、下车。'],
    mistake: '若踩到底时需要扭髋或伸直膝盖才能够到踏板，先停稳下车，再检查座高，切勿边骑边调。',
    alts: ['treadmill'], source: 'Life Fitness · Atmos 直立式健身车座高调节', url: 'https://support.lifefitness.com/hc/en-us/articles/42862231037335-How-to-Adjust-the-Seat-on-Your-Life-Fitness-Atmos-Upright-Bike'
  }
];

/* Supplemental exercise library derived from Workout Free Videos.
 * Source: https://github.com/namnq/workout-free-videos
 * License: CC0 1.0 Universal (https://creativecommons.org/public-domain/cc0/)
 * The media files are intentionally not bundled here; `video.src` names the
 * relative path expected if the clips are later hosted under media/exercises/.
 */
window.EXTRA_EXERCISES = [
  {
    "id": "c01",
    "slug": "dumbbell-bench-press",
    "name": "Dumbbell Bench Press",
    "nameZh": "哑铃卧推",
    "cues": [
      "从胸中部向上推起，保持手腕在手肘正上方",
      "肩胛骨收紧贴实凳面",
      "下放两秒，推起时不借胸口反弹"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "triceps",
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench",
      "accessory.gloves"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-bench-press.mp4",
      "sourcePath": "media/video/dumbbell-bench-press.mp4",
      "bytes": 535961,
      "sha256": "4a672966883d6720d51e95463ea0d2ea3f21aa4446ce3577dfd51e223f176dc9",
      "width": 1280,
      "height": 720,
      "durationSec": 7.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c02",
    "slug": "incline-bench-press",
    "name": "Incline Bench Press",
    "nameZh": "上斜杠铃卧推",
    "cues": [
      "将训练凳调至30至45度",
      "杠铃下放轻触上胸",
      "向上并略微向后推起杠铃"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "shoulders",
      "triceps"
    ],
    "region": "upper",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.bench",
      "equipment.plates"
    ],
    "video": {
      "src": "./media/exercises/incline-bench-press.mp4",
      "sourcePath": "media/video/incline-bench-press.mp4",
      "bytes": 491230,
      "sha256": "862c4522582458244eaf207eb931fbd5e4f237f41f9f4842be80e11b667d85b4",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c03",
    "slug": "exercise-ball-dumbbell-bench-press",
    "name": "Stability Ball Dumbbell Press",
    "nameZh": "瑞士球哑铃卧推",
    "cues": [
      "头部与上背靠稳球面，髋部保持水平",
      "收紧臀部维持平直桥式",
      "在胸口正上方将哑铃向上推起"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "abs",
      "triceps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "ball"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.stability-ball",
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/exercise-ball-dumbbell-bench-press.mp4",
      "sourcePath": "media/video/exercise-ball-dumbbell-bench-press.mp4",
      "bytes": 590257,
      "sha256": "ea22859352c10c6d9eb9de31986dafd46989e15023e0faa5fb0aebae65abc1b1",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c04",
    "slug": "chest-dip",
    "name": "Chest Dip",
    "nameZh": "双杠臂屈伸（练胸）",
    "cues": [
      "躯干微微前倾",
      "下放至肩部略低于肘部",
      "向上推起，顶端不锁死肘关节"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "triceps",
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "dipBars"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/chest-dip.mp4",
      "sourcePath": "media/video/chest-dip.mp4",
      "bytes": 503569,
      "sha256": "0996d992fec2fd8cb5ca48155a78118d72bc0dbec3cdd59a60a531faf5f303fd",
      "width": 1280,
      "height": 720,
      "durationSec": 7.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c05",
    "slug": "barbell-bench-press",
    "name": "Barbell Bench Press",
    "nameZh": "杠铃平板卧推",
    "cues": [
      "双脚踩实地面，肩胛骨收紧压向凳面",
      "有控制地将杠铃下放至胸中部",
      "平稳向上推起，不在胸口反弹"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "triceps",
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder",
      "wrist"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.bench",
      "equipment.plates"
    ],
    "video": {
      "src": "./media/exercises/barbell-bench-press.mp4",
      "sourcePath": "media/video/barbell-bench-press.mp4",
      "bytes": 413322,
      "sha256": "2f0a6b3de577c7dddebfd961cc5adc0830e0075139e1d9712baedfb837cb137d",
      "width": 1280,
      "height": 720,
      "durationSec": 5.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c06",
    "slug": "push-up",
    "name": "Push-Up",
    "nameZh": "俯卧撑",
    "cues": [
      "收紧核心，保持从头到脚跟成一条直线",
      "下放胸部，双肘与躯干约呈45度夹角",
      "手掌发力推起至双臂完全伸直"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "triceps",
      "shoulders",
      "abs"
    ],
    "region": "upper",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "shoulder",
      "wrist"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/push-up.mp4",
      "sourcePath": "media/video/push-up.mp4",
      "bytes": 454253,
      "sha256": "ca962fe49ade5e3da1bcb4753c1cc477eecedec94acfad5fd20b8bab0f8d23a7",
      "width": 1280,
      "height": 720,
      "durationSec": 6.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "c07",
    "slug": "pec-dec",
    "name": "Pec Deck Fly",
    "nameZh": "蝴蝶机夹胸",
    "cues": [
      "调整座椅高度使握把与胸中部齐平",
      "手肘微屈，双臂向中间夹拢",
      "顶峰收紧胸肌停顿一拍，再有控制地还原"
    ],
    "primaryMuscle": "chest",
    "secondaryMuscles": [
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "accessory.gloves"
    ],
    "video": {
      "src": "./media/exercises/pec-dec.mp4",
      "sourcePath": "media/video/pec-dec.mp4",
      "bytes": 443061,
      "sha256": "eab821cb993f91877c6c13b720b0caac3277483c32e827dd0a2f75119f705537",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s01",
    "slug": "military-press",
    "name": "Overhead Press",
    "nameZh": "站姿杠铃推举",
    "cues": [
      "每次推举前收紧腹部与臀部",
      "沿直线贴近面部向上推起",
      "顶端时大臂位于双耳两侧"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [
      "triceps",
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder",
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.belt"
    ],
    "video": {
      "src": "./media/exercises/military-press.mp4",
      "sourcePath": "media/video/military-press.mp4",
      "bytes": 570359,
      "sha256": "58ea0205a5fa98cd3d5ecb9dc5f1d8ec198a7b5336b505918a0ae4f7df3d1320",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s02",
    "slug": "dumbbell-lateral-raise",
    "name": "Dumbbell Lateral Raise",
    "nameZh": "哑铃侧平举",
    "cues": [
      "手肘保持微屈",
      "以肘部引领举至与肩同高",
      "缓慢下放，避免借力摆动"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-lateral-raise.mp4",
      "sourcePath": "media/video/dumbbell-lateral-raise.mp4",
      "bytes": 317798,
      "sha256": "a9add5a9e8d0aaa4b5667bc11e3422c802a3a35942011de18cfd04b37d1f3e18",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s03",
    "slug": "bent-over-low-pulley-rear-delt-fly",
    "name": "Cable Rear Delt Fly",
    "nameZh": "俯身低位绳索反向飞鸟",
    "cues": [
      "保持背部平直，屈髋前倾",
      "双臂呈弧线向两侧大幅打开",
      "双手到达肩线时短暂定格"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/bent-over-low-pulley-rear-delt-fly.mp4",
      "sourcePath": "media/video/bent-over-low-pulley-rear-delt-fly.mp4",
      "bytes": 630185,
      "sha256": "70a0424e11f617fec9e10404f009c600210b77168f5a46a0db5f3f91262bf3dd",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s04",
    "slug": "seated-arnold-press",
    "name": "Seated Arnold Press",
    "nameZh": "坐姿阿诺德推举",
    "cues": [
      "起始时哑铃举至肩高，掌心朝向自己",
      "向上推举的同时流畅外旋至掌心朝前",
      "缓慢下放并反向旋回起始位置"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [
      "triceps",
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/seated-arnold-press.mp4",
      "sourcePath": "media/video/seated-arnold-press.mp4",
      "bytes": 467885,
      "sha256": "f4db3ae0da627ecf7130e4fdb026d04464b2981456ac366c498f3fa73eeb0006",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s05",
    "slug": "cable-face-pull",
    "name": "Cable Face Pull",
    "nameZh": "绳索面拉",
    "cues": [
      "前后分腿站稳，双臂伸直正手握住绳索",
      "保持高肘，将绳索向面部方向拉近",
      "夹紧肩胛骨稍作停顿，再有控制地缓慢还原"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [
      "upperBack",
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-face-pull.mp4",
      "sourcePath": "media/video/cable-face-pull.mp4",
      "bytes": 615686,
      "sha256": "de7c3b05146ac0042ea0d6786bea7aff06215c1580a82dfb64fc887e9b0948a0",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "s06",
    "slug": "dumbbell-front-raise",
    "name": "Dumbbell Front Raise",
    "nameZh": "哑铃前平举",
    "cues": [
      "挺直站立，哑铃置于大腿前侧",
      "手肘微屈，将双臂前举至与肩同高",
      "缓慢下放，避免躯干前后晃动"
    ],
    "primaryMuscle": "shoulders",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-front-raise.mp4",
      "sourcePath": "media/video/dumbbell-front-raise.mp4",
      "bytes": 226708,
      "sha256": "a2be213665391bac98160f393eeb22001e630615106b1d64707c4a817f1de26b",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rd01",
    "slug": "machine-reverse-fly",
    "name": "Machine Reverse Fly",
    "nameZh": "器械反向飞鸟",
    "cues": [
      "面向靠垫坐稳，将握把调至与肩同高",
      "手肘微屈，双臂呈弧线向后大幅展开",
      "挤压三角肌后束停顿片刻，再有控制地还原"
    ],
    "primaryMuscle": "rearDelts",
    "secondaryMuscles": [
      "upperBack",
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/machine-reverse-fly.mp4",
      "sourcePath": "media/video/machine-reverse-fly.mp4",
      "bytes": 526678,
      "sha256": "096573d56c66719f43959edf49d1bd4f341938824ca9ebd16ffa9d9f0608f4d0",
      "width": 1280,
      "height": 720,
      "durationSec": 7.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rd02",
    "slug": "bent-over-dumbbell-reverse-fly",
    "name": "Bent-Over Dumbbell Reverse Fly",
    "nameZh": "俯身哑铃反向飞鸟",
    "cues": [
      "屈膝微屈，保持背部平直屈髋前倾",
      "以肘部带动将哑铃向两侧抬起",
      "缓慢下放，避免身体借力晃动"
    ],
    "primaryMuscle": "rearDelts",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/bent-over-dumbbell-reverse-fly.mp4",
      "sourcePath": "media/video/bent-over-dumbbell-reverse-fly.mp4",
      "bytes": 326201,
      "sha256": "aff2bd08d4cb687f3e4f1918c8196b983d72cac1c8b33abe46c7d6ab0dc06b32",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rd03",
    "slug": "dumbbell-reverse-fly-on-incline-bench",
    "name": "Incline Dumbbell Reverse Fly",
    "nameZh": "上斜凳俯卧哑铃反向飞鸟",
    "cues": [
      "俯卧于30至45度上斜凳，双臂自然垂下",
      "胸部贴紧靠垫，双臂向两侧扫至肩线高度",
      "顶端短暂定格，再有控制地下放"
    ],
    "primaryMuscle": "rearDelts",
    "secondaryMuscles": [
      "upperBack",
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-reverse-fly-on-incline-bench.mp4",
      "sourcePath": "media/video/dumbbell-reverse-fly-on-incline-bench.mp4",
      "bytes": 257009,
      "sha256": "3d71456f0c94b9ce46eb9b8b9074cd957f4afbd3482db66bb83ef55e13b5bd68",
      "width": 1280,
      "height": 720,
      "durationSec": 4.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rc01",
    "slug": "cable-external-rotation",
    "name": "Cable External Rotation",
    "nameZh": "绳索肩外旋",
    "cues": [
      "将滑轮调至手肘高度，训练侧肘部贴紧体侧",
      "前臂平稳向外旋离腹部",
      "缓慢控制还原，避免肩部向前扣"
    ],
    "primaryMuscle": "rotatorCuff",
    "secondaryMuscles": [
      "rearDelts"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-external-rotation.mp4",
      "sourcePath": "media/video/cable-external-rotation.mp4",
      "bytes": 574595,
      "sha256": "7fc7e0f6e93ac0522c5640c1891ad34b1e85f34040f187ad539f853532095af1",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rc02",
    "slug": "cable-internal-rotation",
    "name": "Cable Internal Rotation",
    "nameZh": "绳索肩内旋",
    "cues": [
      "侧身站立，训练侧手臂靠近滑轮且屈肘90度",
      "肘部紧贴肋部，将手掌向腹部前方内旋",
      "有控制地平稳还原至起始角度"
    ],
    "primaryMuscle": "rotatorCuff",
    "secondaryMuscles": [
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-internal-rotation.mp4",
      "sourcePath": "media/video/cable-internal-rotation.mp4",
      "bytes": 326222,
      "sha256": "a75fe76d627a2ce2e58f384a44e18884ce3f4d24fc093a57ae526ab5fe2454b4",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "rc03",
    "slug": "bench-supported-dumbbell-external-rotation",
    "name": "Bench-Supported Dumbbell External Rotation",
    "nameZh": "靠凳支撑哑铃肩外旋",
    "cues": [
      "站立于竖直训练凳后方，将手肘置于靠背顶端",
      "从前臂平行身体开始，向上外旋至接近竖直",
      "严格控制缓慢将哑铃放回起始位置"
    ],
    "primaryMuscle": "rotatorCuff",
    "secondaryMuscles": [
      "rearDelts"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/bench-supported-dumbbell-external-rotation.mp4",
      "sourcePath": "media/video/bench-supported-dumbbell-external-rotation.mp4",
      "bytes": 443139,
      "sha256": "276045046ad8ef47db0582562ec1f4293dcf759f582f59ef8c36d83db48a916f",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t01",
    "slug": "close-grip-bench-press",
    "name": "Close-Grip Bench Press",
    "nameZh": "窄距杠铃卧推",
    "cues": [
      "双手与肩同宽握杠",
      "双肘贴近身体两侧",
      "下放轻触下胸，推起至伸直锁定"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [
      "chest"
    ],
    "region": "upper",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.bench",
      "accessory.wraps"
    ],
    "video": {
      "src": "./media/exercises/close-grip-bench-press.mp4",
      "sourcePath": "media/video/close-grip-bench-press.mp4",
      "bytes": 544845,
      "sha256": "8fd6eebecac7baf42150feb653f76e74aa1b638a6eec74b991dac77a2a237217",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t02",
    "slug": "ez-bar-skullcrusher",
    "name": "EZ Bar Skullcrusher",
    "nameZh": "曲杆仰卧臂屈伸",
    "cues": [
      "大臂保持竖直不动",
      "将杠铃向额头方向下放",
      "仅通过伸展肘关节向上推起"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "ezBar",
      "bench"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.ez-bar",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/ez-bar-skullcrusher.mp4",
      "sourcePath": "media/video/ez-bar-skullcrusher.mp4",
      "bytes": 580309,
      "sha256": "b921addf1f8e8417f7b62b4c8c47ca45b13edaaa34269429a7407902bb888ad1",
      "width": 1280,
      "height": 720,
      "durationSec": 7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t03",
    "slug": "weighted-tricep-dips",
    "name": "Weighted Tricep Dip",
    "nameZh": "负重双杠臂屈伸",
    "cues": [
      "躯干保持直立",
      "下放至手肘呈90度",
      "推起并充分收缩肱三头肌"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [
      "chest"
    ],
    "region": "upper",
    "equipment": [
      "dipBars"
    ],
    "level": "advanced",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "accessory.dip-belt",
      "equipment.plates"
    ],
    "video": {
      "src": "./media/exercises/weighted-tricep-dips.mp4",
      "sourcePath": "media/video/weighted-tricep-dips.mp4",
      "bytes": 349698,
      "sha256": "3e25a2d9d5f7239b8aff969e3acebfcfd29e17192e7ef13ca1b50fbb4d8798ff",
      "width": 1280,
      "height": 720,
      "durationSec": 4.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t04",
    "slug": "cable-tricep-extension-with-v-bar",
    "name": "V-Bar Tricep Pushdown",
    "nameZh": "V把绳索三头下压",
    "cues": [
      "双肘紧贴肋侧，髋部微微前倾",
      "将V把向下压至手肘接近完全伸直",
      "有控制地平稳还原至起始角度"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-tricep-extension-with-v-bar.mp4",
      "sourcePath": "media/video/cable-tricep-extension-with-v-bar.mp4",
      "bytes": 494811,
      "sha256": "a7a3a90900cd982de26ca8fd1d2c149128800100ee501665909da4be922a2ebc",
      "width": 1280,
      "height": 720,
      "durationSec": 7.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t05",
    "slug": "two-arm-dumbbell-extension",
    "name": "Seated Overhead Dumbbell Extension",
    "nameZh": "坐姿双手颈后哑铃臂屈伸",
    "cues": [
      "双手托住单只哑铃顶端片举过头顶",
      "大臂保持竖直，双肘朝前",
      "下放至脑后充分拉伸，再干脆地向上伸直"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/two-arm-dumbbell-extension.mp4",
      "sourcePath": "media/video/two-arm-dumbbell-extension.mp4",
      "bytes": 301915,
      "sha256": "e520632ae9f6ed6e3955badf6a4f4d125b33da962ce137a2080889546a9f82d4",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "t06",
    "slug": "tricep-bench-dip",
    "name": "Bench Dip",
    "nameZh": "凳上反屈伸",
    "cues": [
      "双手与肩同宽撑于凳沿，脚跟垫高，背部贴近凳面",
      "缓慢下放至手肘与肩齐平，避免耸肩",
      "收缩肱三头肌推起，顶端不刻意锁死肘部"
    ],
    "primaryMuscle": "triceps",
    "secondaryMuscles": [
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "bench"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "shoulder",
      "wrist"
    ],
    "gear": [
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/tricep-bench-dip.mp4",
      "sourcePath": "media/video/tricep-bench-dip.mp4",
      "bytes": 180688,
      "sha256": "2bc5138d43ab168e6376f3b67678be615a945f58083d923cdef6b0d8b298db8a",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b01",
    "slug": "standing-barbell-curl",
    "name": "Standing Barbell Curl",
    "nameZh": "站姿杠铃弯举",
    "cues": [
      "双肘固定贴紧身体两侧",
      "弯举时身体不后仰借力",
      "下放至双臂完全伸直"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.barbell"
    ],
    "video": {
      "src": "./media/exercises/standing-barbell-curl.mp4",
      "sourcePath": "media/video/standing-barbell-curl.mp4",
      "bytes": 410834,
      "sha256": "f4b18a0452de7b5fc10fe7fc8dd73ccda67204bd0bab788aef3bfcafe5f2b182",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b02",
    "slug": "incline-dumbbell-curl",
    "name": "Incline Dumbbell Curl",
    "nameZh": "上斜哑铃弯举",
    "cues": [
      "双臂自然垂于躯干后方",
      "保持手肘稳定进行弯举",
      "顶峰收紧，缓慢下放"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/incline-dumbbell-curl.mp4",
      "sourcePath": "media/video/incline-dumbbell-curl.mp4",
      "bytes": 568802,
      "sha256": "515edca026978f7305e566403a578d19a203712fe2ac4e6c8fde4a9b8ef07e22",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b03",
    "slug": "dumbbell-hammer-preacher-curl",
    "name": "Hammer Preacher Curl",
    "nameZh": "牧师凳锤式弯举",
    "cues": [
      "对握哑铃，大拇指朝上",
      "腋窝紧贴牧师凳靠垫",
      "顶端在接近垂直前停住"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-hammer-preacher-curl.mp4",
      "sourcePath": "media/video/dumbbell-hammer-preacher-curl.mp4",
      "bytes": 685184,
      "sha256": "8312c3981a89228e6d3632be292dde90e8c53be68249c6dce313a05a5f37754d",
      "width": 1280,
      "height": 720,
      "durationSec": 7.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b04",
    "slug": "standing-hammer-curl",
    "name": "Standing Hammer Curl",
    "nameZh": "站姿锤式弯举",
    "cues": [
      "对握哑铃，双掌相对",
      "弯举时双肘贴紧体侧不动",
      "有控制地下放至双臂完全伸直"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/standing-hammer-curl.mp4",
      "sourcePath": "media/video/standing-hammer-curl.mp4",
      "bytes": 268462,
      "sha256": "f90a9a3afe400bb1a303244763a9ad49a933848c07ebb2f44303a4762594a97d",
      "width": 1280,
      "height": 720,
      "durationSec": 5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b05",
    "slug": "ez-bar-preacher-curl",
    "name": "EZ Bar Preacher Curl",
    "nameZh": "曲杆牧师凳弯举",
    "cues": [
      "大臂平贴牧师凳靠垫，腋窝紧靠上沿",
      "平稳向上弯举，顶端充分收紧肱二头肌",
      "缓慢下放，底端不猛然弹直手肘"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "upper",
    "equipment": [
      "ezBar",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.ez-bar",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/ez-bar-preacher-curl.mp4",
      "sourcePath": "media/video/ez-bar-preacher-curl.mp4",
      "bytes": 255007,
      "sha256": "b6dd7b2640f636abd69620c67ff98852e3ed8ac368b29151914578f6d498d662",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "b06",
    "slug": "cable-curl",
    "name": "Standing Cable Curl",
    "nameZh": "站姿绳索弯举",
    "cues": [
      "面向低位滑轮站立，双脚与肩同宽",
      "双肘贴紧体侧，向肩部方向流畅弯举",
      "顶端收紧肱二头肌，再在持续张力下缓慢下放"
    ],
    "primaryMuscle": "biceps",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-curl.mp4",
      "sourcePath": "media/video/cable-curl.mp4",
      "bytes": 208406,
      "sha256": "784f3bc1c6a2f1f3c95f0cc32dac382bcb29885a0d4659f22e383e6eb17d130f",
      "width": 1280,
      "height": 720,
      "durationSec": 4.2
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f01",
    "slug": "seated-barbell-wrist-curl",
    "name": "Seated Wrist Curl",
    "nameZh": "坐姿杠铃腕弯举",
    "cues": [
      "前臂平放于大腿上，掌心朝上",
      "让杠铃缓慢滚向指尖",
      "屈腕向上卷起并收紧前臂"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.barbell"
    ],
    "video": {
      "src": "./media/exercises/seated-barbell-wrist-curl.mp4",
      "sourcePath": "media/video/seated-barbell-wrist-curl.mp4",
      "bytes": 495081,
      "sha256": "023ac9098f1ba04b0266954904ff5311bfa121a0530973e87d956856703c719b",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f02",
    "slug": "reverse-grip-barbell-curl",
    "name": "Reverse-Grip EZ Curl",
    "nameZh": "曲杆反握弯举",
    "cues": [
      "正手握住曲杆斜角处",
      "弯举全程保持手腕中立",
      "有控制地缓慢下放"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "ezBar"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.ez-bar"
    ],
    "video": {
      "src": "./media/exercises/reverse-grip-barbell-curl.mp4",
      "sourcePath": "media/video/reverse-grip-barbell-curl.mp4",
      "bytes": 370334,
      "sha256": "e3b63ede814c7ca0ff6fd2d298741321212b222c9fac2021d1abcd5b74609ad8",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f03",
    "slug": "plate-pinch-carry",
    "name": "Plate Pinch Carry",
    "nameZh": "捏片行走",
    "cues": [
      "将两片杠铃片光滑面朝外捏紧",
      "挺胸抬头，迈小步稳步行走",
      "在握力力竭前稳妥放下"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [
      "traps"
    ],
    "region": "upper",
    "equipment": [
      "plate"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.plates",
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/plate-pinch-carry.mp4",
      "sourcePath": "media/video/plate-pinch-carry.mp4",
      "bytes": 847319,
      "sha256": "75f5420784ee68271090d8b997dc821515f0cd9bbdd8af9396114c5e82f30270",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f04",
    "slug": "farmers-walk",
    "name": "Dumbbell Farmer's Carry",
    "nameZh": "哑铃农夫行走",
    "cues": [
      "双手紧握重哑铃垂于体侧，双肩下沉收稳",
      "核心收紧，挺直身体迈快而稳的步伐行走",
      "保持哑铃稳定，不晃动或磕碰双腿"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [
      "traps",
      "abs"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/farmers-walk.mp4",
      "sourcePath": "media/video/farmers-walk.mp4",
      "bytes": 727110,
      "sha256": "469d4731aac5046ee4d9c3a9a71b6338f1f1065139e55519b5cdd54b10bda976",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f05",
    "slug": "reverse-barbell-wrist-curl",
    "name": "Reverse Barbell Wrist Curl",
    "nameZh": "反握杠铃腕弯举",
    "cues": [
      "前臂平放于大腿上，掌心朝下",
      "在舒适范围内尽量向上伸腕抬起杠铃",
      "缓慢下放至手腕充分屈曲"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/reverse-barbell-wrist-curl.mp4",
      "sourcePath": "media/video/reverse-barbell-wrist-curl.mp4",
      "bytes": 215872,
      "sha256": "ee93c170f76cda9752dfc64ecb41c9b7b2ca3c0f2503ae45cff508d6187e2314",
      "width": 1280,
      "height": 720,
      "durationSec": 4
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "f06",
    "slug": "dumbbell-wrist-curl",
    "name": "Seated Dumbbell Wrist Curl",
    "nameZh": "坐姿哑铃腕弯举",
    "cues": [
      "前臂平放于大腿上，掌心朝上且手腕探出膝盖",
      "有控制地将哑铃下放至指尖方向",
      "流畅向上卷腕并收紧前臂肌群"
    ],
    "primaryMuscle": "forearm",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "wrist"
    ],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-wrist-curl.mp4",
      "sourcePath": "media/video/dumbbell-wrist-curl.mp4",
      "bytes": 339711,
      "sha256": "4951f1e3b61583802c2a867af1d0114a0792bf92b4f56c4f3b338a2fc00ac02d",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r01",
    "slug": "barbell-shrug",
    "name": "Barbell Shrug",
    "nameZh": "杠铃耸肩",
    "cues": [
      "挺直站立，双臂伸直",
      "双肩垂直向双耳方向提起",
      "顶端停顿一秒，不要转肩"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.barbell",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/barbell-shrug.mp4",
      "sourcePath": "media/video/barbell-shrug.mp4",
      "bytes": 361259,
      "sha256": "af3f75530fcbc75d97529a03b2bfeff3729abfb9046752f1a712d848997e046f",
      "width": 1280,
      "height": 720,
      "durationSec": 6.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r02",
    "slug": "dumbbell-shrug",
    "name": "Dumbbell Shrug",
    "nameZh": "哑铃耸肩",
    "cues": [
      "哑铃垂于体侧，采用对握",
      "双肩垂直向上耸起",
      "下放至充分拉伸"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-shrug.mp4",
      "sourcePath": "media/video/dumbbell-shrug.mp4",
      "bytes": 395334,
      "sha256": "10a75b59e6f8a6fabe17a3d6541da6e252c22edfe266ccaf6765f5e40215d8fb",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r03",
    "slug": "barbell-upright-row",
    "name": "Barbell Upright Row",
    "nameZh": "杠铃直立划船",
    "cues": [
      "握距略宽于肩",
      "以肘部引领向上提拉杠铃",
      "拉至下胸高度即停"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [
      "shoulders"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder",
      "wrist"
    ],
    "gear": [
      "equipment.barbell"
    ],
    "video": {
      "src": "./media/exercises/barbell-upright-row.mp4",
      "sourcePath": "media/video/barbell-upright-row.mp4",
      "bytes": 303755,
      "sha256": "1517a93fbd1233cbe3391f12d341728a364ad90985231e5ad3c49e69209ce51b",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r04",
    "slug": "cable-shrug",
    "name": "Cable Shrug",
    "nameZh": "绳索耸肩",
    "cues": [
      "双手各握低位滑轮手柄挺直站立，双臂伸直",
      "不弯曲手肘，双肩垂直向双耳耸起",
      "顶端用力收紧，再缓慢下放至充分拉伸"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/cable-shrug.mp4",
      "sourcePath": "media/video/cable-shrug.mp4",
      "bytes": 332890,
      "sha256": "ec4f3203f1129311c1103ea657b306710be47f3105aeff896aaf1d6fc5ea83a0",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r05",
    "slug": "machine-shrug",
    "name": "Machine Shrug",
    "nameZh": "器械耸肩",
    "cues": [
      "挺直站立，对握抓牢器械把手",
      "双肩垂直向上提起，切勿前后绕肩",
      "顶端稍作停顿，缓慢下放至完全拉伸"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/machine-shrug.mp4",
      "sourcePath": "media/video/machine-shrug.mp4",
      "bytes": 310469,
      "sha256": "025015ce37753fd1480eb316be1d84f21e4121fd58ca9340dab1b229cb540b05",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "r06",
    "slug": "behind-the-back-barbell-shrug",
    "name": "Behind-the-Back Barbell Shrug",
    "nameZh": "背后杠铃耸肩",
    "cues": [
      "双手与肩同宽在臀后握住杠铃",
      "双臂保持伸直，将双肩垂直向上提起",
      "顶端停顿一秒，有控制地放回"
    ],
    "primaryMuscle": "traps",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.barbell",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/behind-the-back-barbell-shrug.mp4",
      "sourcePath": "media/video/behind-the-back-barbell-shrug.mp4",
      "bytes": 292361,
      "sha256": "e1fb9dcb14fcf7eb95230ed86c09fbe2d15c516b0776ccd8caa6a8e78876a767",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u01",
    "slug": "seated-cable-row",
    "name": "Seated Cable Row",
    "nameZh": "坐姿绳索划船",
    "cues": [
      "挺直坐稳，双膝微屈",
      "将握把拉向肋骨下缘",
      "还原时让肩胛骨自然向前伸展"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/seated-cable-row.mp4",
      "sourcePath": "media/video/seated-cable-row.mp4",
      "bytes": 432526,
      "sha256": "855c11d0f0d9ed68ee342208832d94c93e40f9ed9f799fcc86812cef38ad28ef",
      "width": 1280,
      "height": 720,
      "durationSec": 7.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u02",
    "slug": "machine-t-bar-row",
    "name": "Chest-Supported T-Bar Row",
    "nameZh": "俯卧支撑T杆划船",
    "cues": [
      "胸部全程贴紧靠垫",
      "将双肘向后拉过躯干平面",
      "顶峰停顿并夹紧肩胛骨"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/machine-t-bar-row.mp4",
      "sourcePath": "media/video/machine-t-bar-row.mp4",
      "bytes": 529219,
      "sha256": "f9d7e7011fc842dd6cdf97cbb96764370a2545ed170fdf83d631fb8c0b5c61cf",
      "width": 1280,
      "height": 720,
      "durationSec": 7.2
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u03",
    "slug": "bent-over-row",
    "name": "Barbell Bent-Over Row",
    "nameZh": "俯身杠铃划船",
    "cues": [
      "屈髋前倾约45度，保持背部平直",
      "将杠铃拉向肚脐位置",
      "下放时保持髋部前倾角度不变"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "lowerBack"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/bent-over-row.mp4",
      "sourcePath": "media/video/bent-over-row.mp4",
      "bytes": 531910,
      "sha256": "bc4a8c75c6a3896f7206dcc12b9c31059f3a5c697d135a6b917bdd78636a0157",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u04",
    "slug": "chest-supported-dumbbell-row",
    "name": "Chest-Supported Dumbbell Row",
    "nameZh": "胸托上斜哑铃划船",
    "cues": [
      "俯卧于上斜凳，双臂自然垂直下垂",
      "双肘向后带动，将哑铃拉向髋部",
      "夹紧肩胛骨后缓慢下放"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/chest-supported-dumbbell-row.mp4",
      "sourcePath": "media/video/chest-supported-dumbbell-row.mp4",
      "bytes": 369461,
      "sha256": "4e6df37eb4caad810ec4594e75193c00ee6f3e7bcd1549f3962b30cd9bc4f8a6",
      "width": 1280,
      "height": 720,
      "durationSec": 5.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u05",
    "slug": "high-inverted-row",
    "name": "Inverted Row",
    "nameZh": "反向划船",
    "cues": [
      "悬垂于固定杠铃下方，肩部至脚跟成一直线",
      "收紧上背将胸部拉起轻触杠铃",
      "有控制地下放，不让髋部下塌"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "equipment.barbell"
    ],
    "video": {
      "src": "./media/exercises/high-inverted-row.mp4",
      "sourcePath": "media/video/high-inverted-row.mp4",
      "bytes": 308009,
      "sha256": "eb079422e93040573ab88b391741e758006fc682bc9412c7345709146a0b6e90",
      "width": 1280,
      "height": 720,
      "durationSec": 4.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "u06",
    "slug": "pendlay-row",
    "name": "Pendlay Row",
    "nameZh": "潘德勒划船",
    "cues": [
      "保持背部平直，屈髋至躯干接近与地面平行",
      "从地面爆发式将杠铃拉向肚脐",
      "每次拉完均将杠铃完全放回地面静止后再做下一次"
    ],
    "primaryMuscle": "upperBack",
    "secondaryMuscles": [
      "lats",
      "lowerBack"
    ],
    "region": "upper",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.belt"
    ],
    "video": {
      "src": "./media/exercises/pendlay-row.mp4",
      "sourcePath": "media/video/pendlay-row.mp4",
      "bytes": 381558,
      "sha256": "c9411897cf43581ea0f216534d223a085361e481bd367a67a9e331b53ffa0c41",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "mb01",
    "slug": "bent-over-dumbbell-row",
    "name": "Bent-Over Dumbbell Row",
    "nameZh": "俯身哑铃划船",
    "cues": [
      "背部平直屈髋前倾，哑铃垂于肩部正下方",
      "收紧中背，将两只哑铃拉向髋部",
      "有控制地下放，保持屈髋姿态不松懈"
    ],
    "primaryMuscle": "middleBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/bent-over-dumbbell-row.mp4",
      "sourcePath": "media/video/bent-over-dumbbell-row.mp4",
      "bytes": 353855,
      "sha256": "aa8bfae7fa0cd62065d6ebe61b766738bf4633f5cfa803b5c69f781cdc27d1c3",
      "width": 1280,
      "height": 720,
      "durationSec": 6
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "mb02",
    "slug": "machine-row",
    "name": "Seated Machine Row",
    "nameZh": "坐姿器械划船",
    "cues": [
      "调整座椅高度，使胸垫舒适支撑胸骨",
      "双肘向后拉过肋部带动握把后移",
      "夹紧肩胛骨，再平稳还原至手臂伸直"
    ],
    "primaryMuscle": "middleBack",
    "secondaryMuscles": [
      "lats",
      "biceps"
    ],
    "region": "upper",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/machine-row.mp4",
      "sourcePath": "media/video/machine-row.mp4",
      "bytes": 447916,
      "sha256": "e460b295ca61837a8ce2644cb7907b3d9d8eb1d873063be17f567258dc151e98",
      "width": 1280,
      "height": 720,
      "durationSec": 9.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "mb03",
    "slug": "seated-high-cable-row",
    "name": "Seated High Cable Row",
    "nameZh": "坐姿高位绳索划船",
    "cues": [
      "端坐于训练凳面向低位滑轮，对握抓紧绳索",
      "将绳索向上向后拉向胸口上部",
      "顶端短暂定格，再有控制地伸臂还原"
    ],
    "primaryMuscle": "middleBack",
    "secondaryMuscles": [
      "upperBack",
      "rearDelts"
    ],
    "region": "upper",
    "equipment": [
      "cable",
      "bench"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/seated-high-cable-row.mp4",
      "sourcePath": "media/video/seated-high-cable-row.mp4",
      "bytes": 388234,
      "sha256": "135900b5a20255a21cc0fe94160a764213af7ad3e97c26187d6d1d9786a6f74e",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l01",
    "slug": "lat-pull-down",
    "name": "Lat Pulldown",
    "nameZh": "高位下拉",
    "cues": [
      "握距略宽于肩",
      "将横杆拉至上胸位置",
      "全程控制缓慢放回顶端"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [
      "biceps",
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.straps",
      "accessory.gloves"
    ],
    "video": {
      "src": "./media/exercises/lat-pull-down.mp4",
      "sourcePath": "media/video/lat-pull-down.mp4",
      "bytes": 488608,
      "sha256": "6e036970d11a21751ff82f0f510210aadd735fed2028dfd048d75ae19d35942f",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l02",
    "slug": "wide-grip-pull-up",
    "name": "Wide-Grip Pull-Up",
    "nameZh": "宽距引体向上",
    "cues": [
      "从完全悬垂姿势启动",
      "将胸部向单杠方向拉近",
      "每次均完全下放至双臂伸直"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [
      "biceps",
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "pullupBar"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.pullup-bar",
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/wide-grip-pull-up.mp4",
      "sourcePath": "media/video/wide-grip-pull-up.mp4",
      "bytes": 419675,
      "sha256": "36cd4dd2c16527e1fc191e5f771a72dd28e4c4e66f8ad29b4af003c2f6ff4e93",
      "width": 1280,
      "height": 720,
      "durationSec": 5.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l03",
    "slug": "straight-arm-lat-pull-down",
    "name": "Straight-Arm Pulldown",
    "nameZh": "直臂下压",
    "cues": [
      "双臂接近伸直，躯干微倾",
      "将横杆呈弧线压至大腿前侧",
      "专注感受背阔肌发力，而非肱三头肌"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/straight-arm-lat-pull-down.mp4",
      "sourcePath": "media/video/straight-arm-lat-pull-down.mp4",
      "bytes": 641063,
      "sha256": "fa032c542b06b7193fc0818077a4616f30ce8467c5aaef329535497407d9b966",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l04",
    "slug": "chin-up",
    "name": "Chin-Up",
    "nameZh": "反手引体向上",
    "cues": [
      "掌心朝向自己，与肩同宽握杠",
      "双肘向下发力，拉至下巴明显过杠",
      "有控制地完全下放回悬垂位"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [
      "biceps",
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "pullupBar"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.pullup-bar",
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/chin-up.mp4",
      "sourcePath": "media/video/chin-up.mp4",
      "bytes": 356268,
      "sha256": "7621aa71a20fcf499fce6ea76aad0c85aca0a949321450c27a510e635d3515d2",
      "width": 1280,
      "height": 720,
      "durationSec": 4.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l05",
    "slug": "v-bar-pull-down",
    "name": "V-Bar Lat Pulldown",
    "nameZh": "V把高位下拉",
    "cues": [
      "对握V把，上身略微后仰",
      "双肘下沉将握把拉向上胸",
      "顶端双臂完全伸直以充分拉伸背阔肌"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [
      "biceps",
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/v-bar-pull-down.mp4",
      "sourcePath": "media/video/v-bar-pull-down.mp4",
      "bytes": 382119,
      "sha256": "2bc902645780234d5010a37019fff90194e88ce7f3660a742676afd08f69ec13",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "l06",
    "slug": "reverse-grip-lat-pull-down",
    "name": "Underhand Lat Pulldown",
    "nameZh": "反手高位下拉",
    "cues": [
      "挺胸抬头，与肩同宽反手握杠",
      "保持双肘贴近身体，将横杆拉至上胸",
      "有控制地放回至肩部完全伸展"
    ],
    "primaryMuscle": "lats",
    "secondaryMuscles": [
      "biceps",
      "upperBack"
    ],
    "region": "upper",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/reverse-grip-lat-pull-down.mp4",
      "sourcePath": "media/video/reverse-grip-lat-pull-down.mp4",
      "bytes": 430172,
      "sha256": "b16904195b0a8e7c9a05fb86b56ed5c2a33b843af102e2fbb09ef887a28f4201",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "k01",
    "slug": "superman",
    "name": "Superman",
    "nameZh": "超人式背伸",
    "cues": [
      "俯卧于垫上，双臂向前伸直",
      "同时抬起双臂与双腿",
      "顶端保持两秒"
    ],
    "primaryMuscle": "lowerBack",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/superman.mp4",
      "sourcePath": "media/video/superman.mp4",
      "bytes": 507965,
      "sha256": "3338ecce8e2991629c79fc7d4315dfd94c679ee18531614c8de716b7466f97bd",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "k02",
    "slug": "smith-machine-deadlift",
    "name": "Smith Machine Deadlift",
    "nameZh": "史密斯机硬拉",
    "cues": [
      "贴近杠铃站立，双脚与髋同宽，脊柱保持中立",
      "双脚蹬地，髋部与膝部同步伸直站起",
      "杠铃贴近双腿，有控制地屈髋下放"
    ],
    "primaryMuscle": "lowerBack",
    "secondaryMuscles": [
      "glutes",
      "hamstrings"
    ],
    "region": "core",
    "equipment": [
      "machine"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "accessory.belt",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/smith-machine-deadlift.mp4",
      "sourcePath": "media/video/smith-machine-deadlift.mp4",
      "bytes": 718510,
      "sha256": "775b74105d2ec70ce36d017b209058d20e3df56156dda94bac17de228b3275a2",
      "width": 1280,
      "height": 720,
      "durationSec": 7.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "k03",
    "slug": "90-90-hip-crossover",
    "name": "90/90 Hip Crossover",
    "nameZh": "仰卧90/90髋部旋转",
    "cues": [
      "仰卧平躺，双臂向两侧打开，双膝屈曲呈90度",
      "双肩贴地不动，双膝并拢缓慢转向一侧",
      "短暂定格后平稳换至另一侧"
    ],
    "primaryMuscle": "lowerBack",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/90-90-hip-crossover.mp4",
      "sourcePath": "media/video/90-90-hip-crossover.mp4",
      "bytes": 349763,
      "sha256": "fa10251364c4b513314afababd053ac070008a2973b601fec2e1689a5ed8d4c8",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "k04",
    "slug": "rollover-into-v-sits",
    "name": "Rollover Into V-Sit",
    "nameZh": "仰卧翻滚接V字坐姿伸展",
    "cues": [
      "有控制地向后滚至上背，双腿越过头顶伸展",
      "向前滚起成宽距V字坐姿，双手向双腿间前伸",
      "保持平稳节奏，避免颈部或下背猛然借力"
    ],
    "primaryMuscle": "lowerBack",
    "secondaryMuscles": [
      "abs",
      "hamstrings"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/rollover-into-v-sits.mp4",
      "sourcePath": "media/video/rollover-into-v-sits.mp4",
      "bytes": 621886,
      "sha256": "f9305eb3fd9691eb36509e11fe7e50e413f15bbdd98ba18082b00f63393804c1",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a01",
    "slug": "sit-up",
    "name": "Sit-Up",
    "nameZh": "仰卧起坐",
    "cues": [
      "双脚固定，双膝弯曲",
      "逐节卷起脊柱坐起",
      "缓慢下放回地面"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/sit-up.mp4",
      "sourcePath": "media/video/sit-up.mp4",
      "bytes": 355090,
      "sha256": "c627ecaf66037b3b7865dfa611c9d4f1db576758e625bb235bd537f5281bf314",
      "width": 1280,
      "height": 720,
      "durationSec": 5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a02",
    "slug": "lying-floor-leg-raise",
    "name": "Lying Leg Raise",
    "nameZh": "仰卧举腿",
    "cues": [
      "下背部紧贴地面",
      "双腿伸直抬至与地面垂直",
      "缓慢下放至略高于地面处"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [
      "hipFlexors"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/lying-floor-leg-raise.mp4",
      "sourcePath": "media/video/lying-floor-leg-raise.mp4",
      "bytes": 593734,
      "sha256": "00d60f108cf9e28b55ca1871c777d78359f6bfb070ca604ee8074a2028f36716",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a03",
    "slug": "weighted-crunch",
    "name": "Weighted Plate Crunch",
    "nameZh": "负重杠铃片卷腹",
    "cues": [
      "双手托住杠铃片置于胸前",
      "将肋骨向髋部方向卷曲收缩",
      "顶端用力呼气"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [],
    "region": "core",
    "equipment": [
      "plate"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.plates",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/weighted-crunch.mp4",
      "sourcePath": "media/video/weighted-crunch.mp4",
      "bytes": 515602,
      "sha256": "94ca8aa1346a66ec4477be3dd6f4d276b82fd6d27460029a36c36af0bc75eef5",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a04",
    "slug": "cable-crunch",
    "name": "Kneeling Cable Crunch",
    "nameZh": "跪姿绳索卷腹",
    "cues": [
      "跪于高位滑轮下方，双手握绳置于头侧",
      "保持髋部固定，将肋骨向下卷向骨盆",
      "底端用力呼气，在张力控制下缓慢还原"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [],
    "region": "core",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/cable-crunch.mp4",
      "sourcePath": "media/video/cable-crunch.mp4",
      "bytes": 313121,
      "sha256": "7374e778a3152726db2b3c0d8f9022bbeb4652ec502fc36991c26cb884dcaa6f",
      "width": 1280,
      "height": 720,
      "durationSec": 6.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a05",
    "slug": "abdominal-barbell-rollouts",
    "name": "Barbell Ab Rollout",
    "nameZh": "杠铃健腹滚轮",
    "cues": [
      "跪于配重杠铃后方，收紧腹肌与臀部",
      "平稳向前推出杠铃，防止下背部塌腰",
      "用核心与背阔肌发力将杠铃拉回起始位"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [
      "shoulders",
      "lats"
    ],
    "region": "core",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack",
      "shoulder"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/abdominal-barbell-rollouts.mp4",
      "sourcePath": "media/video/abdominal-barbell-rollouts.mp4",
      "bytes": 519049,
      "sha256": "69dc3b52cfe51a0b028502897a0011a1727d557a975dd943b467bc6a6cd3bfff",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "a06",
    "slug": "dead-bug",
    "name": "Dead Bug",
    "nameZh": "死虫式",
    "cues": [
      "仰卧平躺，下背部紧贴地面不留空隙",
      "呼气同时缓慢伸展对侧手臂与腿部",
      "有控制地收回中立位并交替换边"
    ],
    "primaryMuscle": "abs",
    "secondaryMuscles": [
      "hipFlexors"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/dead-bug.mp4",
      "sourcePath": "media/video/dead-bug.mp4",
      "bytes": 353641,
      "sha256": "27b74c4a755772f519b1a8a2ddf9539680f64a2ae781c8c4afc1a42d8738eb10",
      "width": 1280,
      "height": 720,
      "durationSec": 4.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o01",
    "slug": "tall-kneeling-cable-lift",
    "name": "Kneeling Cable Lift",
    "nameZh": "高跪姿绳索斜上拉",
    "cues": [
      "高跪姿挺直，骨盆摆正朝前",
      "将绳索斜向上方拉过身体",
      "还原时对抗旋转缓慢回放"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "abs"
    ],
    "region": "core",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/tall-kneeling-cable-lift.mp4",
      "sourcePath": "media/video/tall-kneeling-cable-lift.mp4",
      "bytes": 557043,
      "sha256": "8814320a8ae2ad1772aa008fae68d061af5969c796668fce32ee6a9cbc12df47",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o02",
    "slug": "tall-kneeling-cable-chop",
    "name": "Kneeling Cable Chop",
    "nameZh": "高跪姿绳索斜下拉",
    "cues": [
      "从一侧高位起始",
      "斜向下方劈拉过身体",
      "全程保持骨盆朝前稳定"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "abs"
    ],
    "region": "core",
    "equipment": [
      "cable"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/tall-kneeling-cable-chop.mp4",
      "sourcePath": "media/video/tall-kneeling-cable-chop.mp4",
      "bytes": 536918,
      "sha256": "f832c70f2dec70a83672e084b6871caafc8394fe7f6d61a86b0954c14dade629",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o03",
    "slug": "split-stance-cable-lift",
    "name": "Split-Stance Cable Lift",
    "nameZh": "分腿站姿绳索斜上拉",
    "cues": [
      "采用窄距前后分腿站姿",
      "由低向高斜拉过身体",
      "以前脚稳稳支撑保持平衡"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "core",
    "equipment": [
      "cable"
    ],
    "level": "intermediate",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/split-stance-cable-lift.mp4",
      "sourcePath": "media/video/split-stance-cable-lift.mp4",
      "bytes": 636756,
      "sha256": "5de6e474047aa95988f550332a0be3e33cee094d37d9022657dbd3c70420127c",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o04",
    "slug": "side-plank-with-hip-dip",
    "name": "Side Plank with Hip Dip",
    "nameZh": "侧平板支撑髋部点地",
    "cues": [
      "手肘垂直置于肩部正下方，成直线侧平板",
      "有控制地将下侧髋部轻放接近地面",
      "发力顶起髋部并收紧侧腰"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "abs",
      "shoulders"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "shoulder"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/side-plank-with-hip-dip.mp4",
      "sourcePath": "media/video/side-plank-with-hip-dip.mp4",
      "bytes": 188361,
      "sha256": "e4ad2da691c03a946c35188c4d04391ed3d98df93b86f501d1575d94fbed743a",
      "width": 1280,
      "height": 720,
      "durationSec": 4
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o05",
    "slug": "dumbbell-side-bends",
    "name": "Dumbbell Side Bend",
    "nameZh": "哑铃体侧屈",
    "cues": [
      "双脚与肩同宽挺直站立，双手持哑铃垂于体侧",
      "不旋转躯干，腰部纯侧向向膝盖方向弯曲",
      "收缩对侧腹斜肌将身体拉回直立"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "lowerBack"
    ],
    "region": "core",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-side-bends.mp4",
      "sourcePath": "media/video/dumbbell-side-bends.mp4",
      "bytes": 218988,
      "sha256": "2d6bb219329c4b3dfe038215069a9d55bd269b37e78ac72ae05a84cf7dfc9617",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "o06",
    "slug": "low-wood-chop",
    "name": "Low Cable Wood Chop",
    "nameZh": "低位绳索伐木",
    "cues": [
      "侧对低位滑轮站立，双手紧握拉柄",
      "转动髋部与躯干，斜向上方拉过身体",
      "有控制地放回至低位滑轮方向"
    ],
    "primaryMuscle": "obliques",
    "secondaryMuscles": [
      "abs",
      "shoulders"
    ],
    "region": "core",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/low-wood-chop.mp4",
      "sourcePath": "media/video/low-wood-chop.mp4",
      "bytes": 313853,
      "sha256": "e9c1a4cb43d322eb6a6f64c6e950cdf2993cecaca03af498acecb05319367033",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g01",
    "slug": "barbell-hip-thrust",
    "name": "Barbell Hip Thrust",
    "nameZh": "杠铃臀推",
    "cues": [
      "上背靠于凳沿，杠铃置于髋部上方",
      "脚跟发力蹬起至髋部完全伸展",
      "顶端收下巴、压低肋骨"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "hamstrings"
    ],
    "region": "lower",
    "equipment": [
      "barbell",
      "bench"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.barbell-pad"
    ],
    "video": {
      "src": "./media/exercises/barbell-hip-thrust.mp4",
      "sourcePath": "media/video/barbell-hip-thrust.mp4",
      "bytes": 479580,
      "sha256": "5a398e255028ed9b9344872d33cc23b0df577665b03ae6590c808cc7f8510e44",
      "width": 1280,
      "height": 720,
      "durationSec": 7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g02",
    "slug": "hyperextension",
    "name": "Back Extension",
    "nameZh": "山羊挺身",
    "cues": [
      "靠垫调至髋折痕略下方",
      "保持背部平直屈髋俯身",
      "抬起至身体成一条直线"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "hamstrings",
      "lowerBack"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/hyperextension.mp4",
      "sourcePath": "media/video/hyperextension.mp4",
      "bytes": 446825,
      "sha256": "d42636a992b73dab6b2ffbf26abbd786c2922aa3039c619c555b908fea16347f",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g03",
    "slug": "good-mornings",
    "name": "Good Morning",
    "nameZh": "早安式体前屈",
    "cues": [
      "杠铃扛于上背，双膝微屈",
      "臀部向后推至躯干接近平行地面",
      "收紧臀部发力站直"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "hamstrings",
      "lowerBack"
    ],
    "region": "lower",
    "equipment": [
      "barbell"
    ],
    "level": "advanced",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "accessory.belt"
    ],
    "video": {
      "src": "./media/exercises/good-mornings.mp4",
      "sourcePath": "media/video/good-mornings.mp4",
      "bytes": 441917,
      "sha256": "bf14b80adcbdba7951b9260e0ce4851d5879f5008421a7cbd02115b34724d38b",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g04",
    "slug": "bodyweight-glute-bridge",
    "name": "Glute Bridge",
    "nameZh": "自重臀桥",
    "cues": [
      "仰卧屈膝，双脚跟贴近臀部",
      "脚跟蹬地顶起髋部，使膝、髋、肩成一直线",
      "顶端用力夹紧臀部，切勿过度反弓下背"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "hamstrings",
      "abs"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/bodyweight-glute-bridge.mp4",
      "sourcePath": "media/video/bodyweight-glute-bridge.mp4",
      "bytes": 430006,
      "sha256": "2ba2116b8447ab7f59cc92d0792673ed8fcf00e5472b177cf95de28f12bd8cbe",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g05",
    "slug": "curtsy-lunge",
    "name": "Curtsy Lunge",
    "nameZh": "屈膝礼箭步蹲",
    "cues": [
      "一脚向斜后方交叉迈过前腿后侧",
      "下蹲至前侧大腿接近与地面平行",
      "前脚跟发力蹬起站直并换边交替"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "quads",
      "abductors"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/curtsy-lunge.mp4",
      "sourcePath": "media/video/curtsy-lunge.mp4",
      "bytes": 404049,
      "sha256": "025f18c28b29605cc0702d4bfa92298dcd4e9f5a51d6a5f9971ecb7341503b1e",
      "width": 1280,
      "height": 720,
      "durationSec": 5.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "g06",
    "slug": "glute-kick-back",
    "name": "Quadruped Glute Kickback",
    "nameZh": "跪姿后踢腿",
    "cues": [
      "四足跪撑，收紧核心并保持背部平直",
      "保持屈膝角度，单侧脚跟向后上方蹬起",
      "顶端收紧臀部，避免骨盆歪斜翻转"
    ],
    "primaryMuscle": "glutes",
    "secondaryMuscles": [
      "hamstrings"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/glute-kick-back.mp4",
      "sourcePath": "media/video/glute-kick-back.mp4",
      "bytes": 297297,
      "sha256": "361cfb0129fc902b2e6cfd7c55e0801501ceb48971c47042a952def48f7958ee",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q01",
    "slug": "barbell-back-squat",
    "name": "Barbell Back Squat",
    "nameZh": "杠铃颈后深蹲",
    "cues": [
      "下蹲前先收紧核心",
      "膝盖沿脚尖方向移动",
      "全脚掌发力稳稳蹬起"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes",
      "adductors"
    ],
    "region": "lower",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "knee",
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.belt",
      "apparel.lifting-shoes"
    ],
    "video": {
      "src": "./media/exercises/barbell-back-squat.mp4",
      "sourcePath": "media/video/barbell-back-squat.mp4",
      "bytes": 589793,
      "sha256": "efeb07ad150adda0c4fb9c54ef8935d6ba72b20cbb9eb44fe83048b0725163f6",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q02",
    "slug": "leg-press",
    "name": "Leg Press",
    "nameZh": "倒蹬机腿举",
    "cues": [
      "双脚与肩同宽置于踏板中部",
      "下放至膝关节约呈90度",
      "推起顶端不要锁死膝盖"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "apparel.lifting-shoes"
    ],
    "video": {
      "src": "./media/exercises/leg-press.mp4",
      "sourcePath": "media/video/leg-press.mp4",
      "bytes": 667366,
      "sha256": "8c176158b027eef44a33513b04cf83559605ce1b5237b48eeaf1fb9d03fcca76",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q03",
    "slug": "machine-hack-squat",
    "name": "Hack Squat",
    "nameZh": "哈克深蹲",
    "cues": [
      "背部平贴靠垫",
      "有控制地深蹲到底",
      "脚掌中部发力向上推起"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "apparel.lifting-shoes"
    ],
    "video": {
      "src": "./media/exercises/machine-hack-squat.mp4",
      "sourcePath": "media/video/machine-hack-squat.mp4",
      "bytes": 750603,
      "sha256": "2ffcdc5d4cbf60039907ac528d9d1c20dc10c0752febaadb76fd7a72cc87b984",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q04",
    "slug": "exercise-ball-wall-squat",
    "name": "Stability Ball Wall Squat",
    "nameZh": "瑞士球靠墙深蹲",
    "cues": [
      "将瑞士球夹于下背与墙面之间",
      "随球滚动顺畅下蹲",
      "站直时收紧臀部"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "ball"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.stability-ball"
    ],
    "video": {
      "src": "./media/exercises/exercise-ball-wall-squat.mp4",
      "sourcePath": "media/video/exercise-ball-wall-squat.mp4",
      "bytes": 340239,
      "sha256": "f021447ebe74898d886b9ba23ffc11ea663e416231ec01f40bdc1da8f52d2244",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q05",
    "slug": "front-squat",
    "name": "Barbell Front Squat",
    "nameZh": "杠铃颈前深蹲",
    "cues": [
      "将杠铃架于三角肌前束，双肘用力抬高",
      "保持躯干挺直向下蹲至大腿低于水平线",
      "保持高肘，全脚掌发力蹬起"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes",
      "abs"
    ],
    "region": "lower",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "knee",
      "wrist",
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "apparel.lifting-shoes"
    ],
    "video": {
      "src": "./media/exercises/front-squat.mp4",
      "sourcePath": "media/video/front-squat.mp4",
      "bytes": 585415,
      "sha256": "803dc28e89b7708b14872c257f9b0f1773dfbcd216f1c9567aafd61c1704c92d",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q06",
    "slug": "leg-extension",
    "name": "Leg Extension",
    "nameZh": "坐姿腿屈伸",
    "cues": [
      "膝关节对齐器械转轴，滚垫置于脚踝上方",
      "平稳伸直双腿，顶端充分收紧股四头肌",
      "缓慢下放，避免配重片撞击"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/leg-extension.mp4",
      "sourcePath": "media/video/leg-extension.mp4",
      "bytes": 406584,
      "sha256": "837dc42bc25d63d57acd710e34bbd370fabc480043c808496547c33cd49b6c5e",
      "width": 1280,
      "height": 720,
      "durationSec": 5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "q07",
    "slug": "dumbbell-goblet-squat",
    "name": "Dumbbell Goblet Squat",
    "nameZh": "哑铃高脚杯深蹲",
    "cues": [
      "双手竖直托住单只哑铃贴近胸前，双肘内收",
      "挺胸坐入双髋之间，膝盖顺着脚尖方向打开",
      "脚跟发力平稳蹬起站直"
    ],
    "primaryMuscle": "quads",
    "secondaryMuscles": [
      "glutes",
      "abs"
    ],
    "region": "lower",
    "equipment": [
      "dumbbell"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.dumbbell"
    ],
    "video": {
      "src": "./media/exercises/dumbbell-goblet-squat.mp4",
      "sourcePath": "media/video/dumbbell-goblet-squat.mp4",
      "bytes": 306857,
      "sha256": "39c0a81cbc21d9fc99ceb5e25abafb519eb50e7b88c89e82c4a2a461e1e09cd8",
      "width": 1280,
      "height": 720,
      "durationSec": 4.2
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h01",
    "slug": "stiff-leg-deadlift",
    "name": "Stiff-Leg Deadlift",
    "nameZh": "直腿硬拉",
    "cues": [
      "双膝微屈，杠铃贴近双腿",
      "屈髋下放至腘绳肌产生强烈拉伸感",
      "向前顶髋发力还原站立"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [
      "glutes",
      "lowerBack"
    ],
    "region": "lower",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.straps"
    ],
    "video": {
      "src": "./media/exercises/stiff-leg-deadlift.mp4",
      "sourcePath": "media/video/stiff-leg-deadlift.mp4",
      "bytes": 421810,
      "sha256": "0eb070d20b01b5c6c53744ae0934c7d2f69f2fbc6303cf7a8b7d42fa05cfcc03",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h02",
    "slug": "seated-leg-curl",
    "name": "Seated Leg Curl",
    "nameZh": "坐姿腿弯举",
    "cues": [
      "膝关节对齐器械转轴",
      "向座椅下方屈膝勾回滚垫",
      "缓慢还原并保持持续张力"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/seated-leg-curl.mp4",
      "sourcePath": "media/video/seated-leg-curl.mp4",
      "bytes": 530075,
      "sha256": "f88603a2d40de9d742dccdccd88e44a7abb7d2504aa6dabb8b0c4098b829f2b0",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h03",
    "slug": "exercise-ball-leg-curl",
    "name": "Stability Ball Leg Curl",
    "nameZh": "瑞士球仰卧腿弯举",
    "cues": [
      "脚跟置于球面，抬高髋部",
      "屈膝将球向臀部方向勾回",
      "全程保持髋部抬起不塌落"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "ball"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.stability-ball",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/exercise-ball-leg-curl.mp4",
      "sourcePath": "media/video/exercise-ball-leg-curl.mp4",
      "bytes": 443191,
      "sha256": "ccf47a6bea898e544448fb28eba61a352213ab79f805c4f602610951acacc8cc",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h04",
    "slug": "nordic-hamstring-curl",
    "name": "Nordic Hamstring Curl",
    "nameZh": "北欧腘绳肌弯举",
    "cues": [
      "双膝跪地，脚踝稳固卡紧",
      "尽可能缓慢地向前下放身体",
      "双手撑地缓冲后推起复位"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "advanced",
    "type": "isolation",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/nordic-hamstring-curl.mp4",
      "sourcePath": "media/video/nordic-hamstring-curl.mp4",
      "bytes": 625988,
      "sha256": "ebe48b779a3e0d6d05ae6da4c0e169141ad6ac0d8f79b07378d9165082df044a",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h05",
    "slug": "deadlifts",
    "name": "Barbell Deadlift",
    "nameZh": "杠铃硬拉",
    "cues": [
      "双脚与髋同宽，杠铃位于脚掌中正上方，核心收紧",
      "杠铃贴近小腿，双脚用力蹬离地面",
      "髋膝同步锁定站直，再有控制地屈髋下放"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [
      "glutes",
      "lowerBack"
    ],
    "region": "lower",
    "equipment": [
      "barbell"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "lowBack"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "accessory.belt",
      "accessory.chalk"
    ],
    "video": {
      "src": "./media/exercises/deadlifts.mp4",
      "sourcePath": "media/video/deadlifts.mp4",
      "bytes": 683545,
      "sha256": "20e2f6fd753ad81b4d4e55a03104afafd457cdda586e97c8cb843343c1c93c88",
      "width": 1280,
      "height": 720,
      "durationSec": 10.2
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h06",
    "slug": "leg-curl",
    "name": "Lying Leg Curl",
    "nameZh": "俯卧腿弯举",
    "cues": [
      "俯卧于器械上，髋部贴紧靠垫，滚垫压于脚跟上方",
      "收缩腘绳肌将脚跟向臀部方向勾起",
      "不抬离髋部，缓慢下放至双膝完全伸直"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/leg-curl.mp4",
      "sourcePath": "media/video/leg-curl.mp4",
      "bytes": 605437,
      "sha256": "f2c552258d97140b0e0b7265f29c97747389994f2f196737dc97b28859c5fbe8",
      "width": 1280,
      "height": 720,
      "durationSec": 7.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "h07",
    "slug": "glute-ham-raise",
    "name": "Glute-Ham Raise",
    "nameZh": "臀腿挺身（GHR）",
    "cues": [
      "稳固卡紧脚踝，保持从膝盖到头部成一直线",
      "有控制地向前放低躯干至与地面平行",
      "脚尖蹬紧踏板，用腘绳肌与臀部发力拉回起身"
    ],
    "primaryMuscle": "hamstrings",
    "secondaryMuscles": [
      "glutes",
      "calves"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "intermediate",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/glute-ham-raise.mp4",
      "sourcePath": "media/video/glute-ham-raise.mp4",
      "bytes": 462694,
      "sha256": "5d7c3eb7500ad686e98324ab006a02a0139adefeb6970825b14fbca453b56726",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d01",
    "slug": "hip-adduction-machine",
    "name": "Hip Adduction Machine",
    "nameZh": "坐姿髋内收机",
    "cues": [
      "背部挺直贴靠垫坐稳",
      "双腿向内发力夹紧",
      "缓慢打开至舒适拉伸范围"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/hip-adduction-machine.mp4",
      "sourcePath": "media/video/hip-adduction-machine.mp4",
      "bytes": 351994,
      "sha256": "81e64b8fe0dd420ab8b6f4fd7c0c5131fac4e7358a90813006358f417e7a7183",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d02",
    "slug": "alternating-lateral-lunge-with-overhead-reach",
    "name": "Lateral Lunge with Reach",
    "nameZh": "交替侧弓步上举",
    "cues": [
      "向侧方迈一大步，重心坐入单侧髋部",
      "双臂向上高举过头",
      "有控制地左右交替进行"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [
      "glutes",
      "quads"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/alternating-lateral-lunge-with-overhead-reach.mp4",
      "sourcePath": "media/video/alternating-lateral-lunge-with-overhead-reach.mp4",
      "bytes": 756229,
      "sha256": "d84a87b56c24cc22321ed6984e7966aa89c84583d262fadbb2aa2b94678df06e",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d03",
    "slug": "deep-squat-prying",
    "name": "Deep Squat Pry",
    "nameZh": "深蹲开髋撑膝",
    "cues": [
      "脚跟踩实地面蹲至深蹲底端",
      "用双肘将双膝向外撑开",
      "缓慢向左右两侧转移重心"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [
      "hipFlexors"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/deep-squat-prying.mp4",
      "sourcePath": "media/video/deep-squat-prying.mp4",
      "bytes": 501514,
      "sha256": "0fab2ae96ce1b097d64afc1533ffb62c5dbb0eaa9b1e5f0010d92c0ddbe59bf5",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d04",
    "slug": "cable-hip-adduction",
    "name": "Cable Hip Adduction",
    "nameZh": "绳索髋内收",
    "cues": [
      "脚踝绑带连接低位滑轮，侧身站立扶稳机架",
      "将训练腿平稳扫过支撑腿前方",
      "躯干不歪斜，有控制地还原至体侧"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-hip-adduction.mp4",
      "sourcePath": "media/video/cable-hip-adduction.mp4",
      "bytes": 240830,
      "sha256": "7200b1665c9ee59823099000c7918981b0fd108c47c5495405df68b8a0976a54",
      "width": 1280,
      "height": 720,
      "durationSec": 4.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d05",
    "slug": "rocking-frog-stretch",
    "name": "Rocking Frog Stretch",
    "nameZh": "青蛙趴动态后坐拉伸",
    "cues": [
      "四足撑地，双手置于肩下，双膝宽距打开并勾起脚尖",
      "双手推地将髋部缓慢向后坐，同时保持挺胸",
      "感受到大腿内侧舒适拉伸后平稳回到起始位"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [
      "hipFlexors"
    ],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/rocking-frog-stretch.mp4",
      "sourcePath": "media/video/rocking-frog-stretch.mp4",
      "bytes": 350385,
      "sha256": "4cbb82dab9c22c01dc37b088cc13567071ef1a85fa86183361659d713a520f59",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "d06",
    "slug": "adductor-foam-rolling",
    "name": "Adductor Foam Rolling",
    "nameZh": "大腿内收肌泡沫轴放松",
    "cues": [
      "俯卧前臂支撑，单侧大腿内侧横搭于泡沫轴上",
      "从膝盖内侧上方缓慢滚向腹股沟方向",
      "在酸紧点停留并配合深呼吸放松20至30秒"
    ],
    "primaryMuscle": "adductors",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.foam-roller",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/adductor-foam-rolling.mp4",
      "sourcePath": "media/video/adductor-foam-rolling.mp4",
      "bytes": 451735,
      "sha256": "0d8ad90c996138bdd7b6ff2f89c95f981c21465f086165ce64f9785198336b79",
      "width": 1280,
      "height": 720,
      "durationSec": 5.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "e02",
    "slug": "cable-hip-abduction",
    "name": "Cable Hip Abduction",
    "nameZh": "绳索髋外展",
    "cues": [
      "将脚踝绑带系于外侧脚踝",
      "躯干保持直立不倾斜，将腿向外侧平扫",
      "用两秒缓慢控制还原"
    ],
    "primaryMuscle": "abductors",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "cable"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "accessory.cable-attachment"
    ],
    "video": {
      "src": "./media/exercises/cable-hip-abduction.mp4",
      "sourcePath": "media/video/cable-hip-abduction.mp4",
      "bytes": 350458,
      "sha256": "de7685b61d4b5fead2a0b1e291621d90c8416a299b9bbe5a461ed152ccbd8050",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "e03",
    "slug": "hip-abduction-machine",
    "name": "Hip Abduction Machine",
    "nameZh": "坐姿髋外展机",
    "cues": [
      "端坐背部贴紧靠垫，大腿外侧抵住挡板",
      "由髋部外侧与臀肌发力平稳将双腿向两侧推开",
      "最大幅度处短暂定格，再有控制地合拢"
    ],
    "primaryMuscle": "abductors",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/hip-abduction-machine.mp4",
      "sourcePath": "media/video/hip-abduction-machine.mp4",
      "bytes": 404468,
      "sha256": "8efc7033d7c6e8cc1b0f568ff3674a86ae0f522920537b6ee27040df4e10b7c2",
      "width": 1280,
      "height": 720,
      "durationSec": 5.7
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v01",
    "slug": "standing-machine-calf-raise",
    "name": "Standing Calf Raise",
    "nameZh": "站姿器械提踵",
    "cues": [
      "前脚掌踩于踏板边缘",
      "尽力向上踮高脚跟",
      "下放至小腿充分拉伸"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/standing-machine-calf-raise.mp4",
      "sourcePath": "media/video/standing-machine-calf-raise.mp4",
      "bytes": 457605,
      "sha256": "722bcb2ff5d63b6a295d950bdd8b9013d961c289611946f1c207106deefc9844",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v02",
    "slug": "seated-calf-raise",
    "name": "Seated Calf Raise",
    "nameZh": "坐姿提踵",
    "cues": [
      "靠垫紧贴压于膝盖上方",
      "通过大脚趾球发力向上顶起",
      "底端拉伸处稍作停顿"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/seated-calf-raise.mp4",
      "sourcePath": "media/video/seated-calf-raise.mp4",
      "bytes": 557530,
      "sha256": "85c92922dd116ca5011688c9862b4bedad61095535dec1dd22dcd262a17682cd",
      "width": 1280,
      "height": 720,
      "durationSec": 5.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v03",
    "slug": "45-degree-leg-press-calf-raise",
    "name": "Leg Press Calf Raise",
    "nameZh": "45度倒蹬机提踵",
    "cues": [
      "仅以前脚掌踩在踏板下沿",
      "双膝伸直但不锁死",
      "全程慢速做足完整幅度"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/45-degree-leg-press-calf-raise.mp4",
      "sourcePath": "media/video/45-degree-leg-press-calf-raise.mp4",
      "bytes": 757410,
      "sha256": "4b986a6c86916f7044c3381e2577024524eb2b305994a466606b2cce1b76f38d",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v04",
    "slug": "bodyweight-standing-calf-raise",
    "name": "Bodyweight Standing Calf Raise",
    "nameZh": "自重站姿提踵",
    "cues": [
      "挺直站立，前脚掌踩在地面或台阶边缘",
      "平稳踮起脚尖，顶峰收缩处稍作停顿",
      "缓慢下放脚跟至小腿充分拉伸"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/bodyweight-standing-calf-raise.mp4",
      "sourcePath": "media/video/bodyweight-standing-calf-raise.mp4",
      "bytes": 213477,
      "sha256": "fea63d7dc052c0947a4e0ca11793498805ce2df7bdd038cc458f9cc548feb751",
      "width": 1280,
      "height": 720,
      "durationSec": 3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v05",
    "slug": "seated-dumbbell-calf-raise",
    "name": "Seated Dumbbell Calf Raise",
    "nameZh": "坐姿哑铃提踵",
    "cues": [
      "挺直坐稳，双膝上方各竖放一只哑铃",
      "前脚掌发力将脚跟高高顶起",
      "缓慢下放低于水平线以深度拉伸比目鱼肌"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "dumbbell",
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.dumbbell",
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/seated-dumbbell-calf-raise.mp4",
      "sourcePath": "media/video/seated-dumbbell-calf-raise.mp4",
      "bytes": 181261,
      "sha256": "6eff413d3a431542e279a9f3d26b4c3620c569866bfb2c9471a59c196637958d",
      "width": 1280,
      "height": 720,
      "durationSec": 3.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "v06",
    "slug": "donkey-calf-raise",
    "name": "Donkey Calf Raise",
    "nameZh": "驴式提踵",
    "cues": [
      "屈髋前倾将前臂撑在训练凳上，双膝保持伸直",
      "前脚掌发力高高踮起并收紧小腿",
      "缓慢下放脚跟，在底端充分拉伸"
    ],
    "primaryMuscle": "calves",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "bench"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [
      "equipment.bench"
    ],
    "video": {
      "src": "./media/exercises/donkey-calf-raise.mp4",
      "sourcePath": "media/video/donkey-calf-raise.mp4",
      "bytes": 180127,
      "sha256": "5042fb1f76c6deefaf0077242e997ed5935e632e13dad9132b2c2f52ffc58091",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "tb01",
    "slug": "45-degree-toe-raise",
    "name": "45-Degree Toe Raise",
    "nameZh": "45度勾脚尖提胫",
    "cues": [
      "双脚跟稳踩倒蹬机踏板，脚尖自然悬空",
      "尽量向上将脚尖朝小腿胫骨方向勾起",
      "顶端短暂定格，再有控制地平稳放回"
    ],
    "primaryMuscle": "tibialis",
    "secondaryMuscles": [
      "calves"
    ],
    "region": "lower",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "isolation",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/45-degree-toe-raise.mp4",
      "sourcePath": "media/video/45-degree-toe-raise.mp4",
      "bytes": 198693,
      "sha256": "cdbfbba8fd3ab73c196e56f525dc324e42a865facd53b16445623aa4571c466c",
      "width": 1280,
      "height": 720,
      "durationSec": 3.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "tb02",
    "slug": "knee-break-ankle-mobilization",
    "name": "Knee-Break Ankle Mobilization",
    "nameZh": "垫片屈膝踝关节灵活性训练",
    "cues": [
      "直立站姿，在双脚前半掌下方垫一块杠铃片",
      "保持躯干挺直，双膝平稳前屈以充分活动踝关节",
      "到达踝关节最大活动范围后伸直双膝站回"
    ],
    "primaryMuscle": "tibialis",
    "secondaryMuscles": [
      "calves"
    ],
    "region": "lower",
    "equipment": [
      "plate"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.plates",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/knee-break-ankle-mobilization.mp4",
      "sourcePath": "media/video/knee-break-ankle-mobilization.mp4",
      "bytes": 273471,
      "sha256": "7e1644115704ce337d7676acc9933dfbe4b8ef557adb1184f2cc9501c6b38847",
      "width": 1280,
      "height": 720,
      "durationSec": 5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "tb03",
    "slug": "foam-rolling-anterior-calf",
    "name": "Anterior Calf Foam Rolling",
    "nameZh": "胫骨前肌泡沫轴放松",
    "cues": [
      "跪压于泡沫轴上，略微外旋使小腿胫骨外侧肌肉接触轴面",
      "从膝盖下方缓慢向脚踝方向滚动",
      "避开尖锐胫骨骨棱，在酸紧处短暂停留"
    ],
    "primaryMuscle": "tibialis",
    "secondaryMuscles": [],
    "region": "lower",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.foam-roller",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/foam-rolling-anterior-calf.mp4",
      "sourcePath": "media/video/foam-rolling-anterior-calf.mp4",
      "bytes": 409065,
      "sha256": "a4f150d59c638d88fbca7b87d014a7823bfcb98b90422a72ad9f015ba94dec91",
      "width": 1280,
      "height": 720,
      "durationSec": 6
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m01",
    "slug": "cradle-walk",
    "name": "Cradle Walk",
    "nameZh": "抱腿开髋走",
    "cues": [
      "抬起一侧小腿抱向胸前",
      "支撑脚顺势踮起脚尖",
      "向前迈步并交替换边"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "mobility",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/cradle-walk.mp4",
      "sourcePath": "media/video/cradle-walk.mp4",
      "bytes": 569861,
      "sha256": "c56eff174eaa9f00bf467203bfb572f1aa4d24fabb51009711d617106b55ed10",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m02",
    "slug": "fire-hydrant-circles",
    "name": "Fire Hydrant Circles",
    "nameZh": "四足跪撑绕膝",
    "cues": [
      "双手置于肩下，双膝置于髋下",
      "单侧膝盖向外画大圆",
      "全程保持躯干稳定不动"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [
      "abductors"
    ],
    "region": "mobility",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/fire-hydrant-circles.mp4",
      "sourcePath": "media/video/fire-hydrant-circles.mp4",
      "bytes": 432945,
      "sha256": "a0365104831fb9499a64f3d94aa5d92f768548faf63416f78f8566ab9e8153ec",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m03",
    "slug": "kneeling-posterior-hip-capsule-mobilization",
    "name": "Kneeling Hip Capsule Mobilization",
    "nameZh": "跪姿髋关节后囊松动",
    "cues": [
      "跪姿，一侧小腿向后交叉",
      "将髋部向后并向侧方移动",
      "配合呼吸深入拉伸"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [
      "glutes"
    ],
    "region": "mobility",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [
      "knee"
    ],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/kneeling-posterior-hip-capsule-mobilization.mp4",
      "sourcePath": "media/video/kneeling-posterior-hip-capsule-mobilization.mp4",
      "bytes": 449470,
      "sha256": "86ac4397eeaf99dd4e1ae73c45d458117a9348679d5f1b024395517ec191f468",
      "width": 1280,
      "height": 720,
      "durationSec": 6.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m04",
    "slug": "cradle-walk-to-forward-lunge",
    "name": "Cradle Walk to Forward Lunge",
    "nameZh": "抱腿开髋接前弓步",
    "cues": [
      "迈步前先将单侧小腿抱向胸前充分打开髋部",
      "挺胸顺势向前迈出，平稳落入控制良好的前弓步",
      "蹬起站直并在另一侧重复动作"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [
      "glutes",
      "quads"
    ],
    "region": "mobility",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/cradle-walk-to-forward-lunge.mp4",
      "sourcePath": "media/video/cradle-walk-to-forward-lunge.mp4",
      "bytes": 954646,
      "sha256": "c1be68832a93367c6086b6d2b2225f45ed021cf3750d1ee4872b5f645c3619f7",
      "width": 1280,
      "height": 720,
      "durationSec": 10.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m05",
    "slug": "foam-rolling-hip-flexor",
    "name": "Hip Flexor Foam Rolling",
    "nameZh": "屈髋肌泡沫轴放松",
    "cues": [
      "前臂支撑俯卧，将泡沫轴置于骨盆前侧骨点略下方",
      "在大腿上端与前髋折痕之间缓慢滚动",
      "遇到酸痛点停顿并配合缓慢放松呼吸"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [
      "quads"
    ],
    "region": "mobility",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.foam-roller",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/foam-rolling-hip-flexor.mp4",
      "sourcePath": "media/video/foam-rolling-hip-flexor.mp4",
      "bytes": 351499,
      "sha256": "2aa59386c74779a7d883d2878bc9a83cd4233909482a471f51000b40361e01a0",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "m06",
    "slug": "hip-flexor-lacrosse-ball",
    "name": "Hip Flexor Lacrosse Ball Release",
    "nameZh": "屈髋肌筋膜球放松",
    "cues": [
      "俯卧平躺，将按摩球置于前髋折痕略下方",
      "轻柔将体重压向球体，避免下背部塌腰",
      "放慢呼吸，在紧张部位周围小幅打圈按压"
    ],
    "primaryMuscle": "hipFlexors",
    "secondaryMuscles": [],
    "region": "mobility",
    "equipment": [
      "lacrosse"
    ],
    "level": "intermediate",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.massage-ball",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/hip-flexor-lacrosse-ball.mp4",
      "sourcePath": "media/video/hip-flexor-lacrosse-ball.mp4",
      "bytes": 457574,
      "sha256": "daf7949b32fd5787fc3f9c1654bb5d5e02472de6749fc567873a2b166512d6d1",
      "width": 1280,
      "height": 720,
      "durationSec": 7.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "z01",
    "slug": "it-band-foam-rolling",
    "name": "IT Band Foam Rolling",
    "nameZh": "髂胫束泡沫轴放松",
    "cues": [
      "侧卧将大腿外侧压在泡沫轴上",
      "从髋部缓慢滚至膝盖略上方",
      "在紧绷处停顿并配合一次深呼吸"
    ],
    "primaryMuscle": "itBand",
    "secondaryMuscles": [
      "quads"
    ],
    "region": "mobility",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.foam-roller"
    ],
    "video": {
      "src": "./media/exercises/it-band-foam-rolling.mp4",
      "sourcePath": "media/video/it-band-foam-rolling.mp4",
      "bytes": 547525,
      "sha256": "232f2ee8fe2032a1ed025396dadeefc7c4e38da3a13788c535b7a875f78fb991",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "z04",
    "slug": "neck-tiger-tail",
    "name": "Neck Release",
    "nameZh": "颈部滚棒放松",
    "cues": [
      "沿颈部两侧轻柔滚动按摩棒",
      "仅施加轻度压力",
      "滚动同时缓慢转动头部"
    ],
    "primaryMuscle": "neck",
    "secondaryMuscles": [
      "traps"
    ],
    "region": "mobility",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.massage-gun",
      "recovery.foam-roller"
    ],
    "video": {
      "src": "./media/exercises/neck-tiger-tail.mp4",
      "sourcePath": "media/video/neck-tiger-tail.mp4",
      "bytes": 470511,
      "sha256": "011e4718aa259242667d1a6b6edaa28e16ce8858960de932dbec150ece25d0c6",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "z03",
    "slug": "palmar-fascia-lacrosse-ball",
    "name": "Palm Release",
    "nameZh": "手掌筋膜球放松",
    "cues": [
      "在桌面上用手掌压住按摩球",
      "以小圆圈方式缓慢滚动",
      "滚动时配合手指张开与合拢"
    ],
    "primaryMuscle": "palmar",
    "secondaryMuscles": [
      "forearm"
    ],
    "region": "mobility",
    "equipment": [
      "lacrosse"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.massage-ball"
    ],
    "video": {
      "src": "./media/exercises/palmar-fascia-lacrosse-ball.mp4",
      "sourcePath": "media/video/palmar-fascia-lacrosse-ball.mp4",
      "bytes": 438529,
      "sha256": "59c5ad5015abfda4df6a4bfd23c790a2421440f4c916f98c1d9031223e74dbc3",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "z02",
    "slug": "plantar-fascia-lacrosse-ball",
    "name": "Plantar Fascia Release",
    "nameZh": "足底筋膜球放松",
    "cues": [
      "站立并将按摩球置于足弓下方",
      "轻压从脚跟缓慢滚向脚趾",
      "在酸痛点多停留片刻"
    ],
    "primaryMuscle": "plantar",
    "secondaryMuscles": [],
    "region": "mobility",
    "equipment": [
      "lacrosse"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.massage-ball"
    ],
    "video": {
      "src": "./media/exercises/plantar-fascia-lacrosse-ball.mp4",
      "sourcePath": "media/video/plantar-fascia-lacrosse-ball.mp4",
      "bytes": 472690,
      "sha256": "d46872c8cc73c90787012fabaea369d317a0a54999fe59cafa74c9ce895a1a6a",
      "width": 1280,
      "height": 720,
      "durationSec": 8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "th01",
    "slug": "bench-t-spine-mobilization",
    "name": "Bench T-Spine Mobilization",
    "nameZh": "靠凳胸椎伸展松动",
    "cues": [
      "跪于训练凳前，双肘撑在凳沿，双手放于脑后",
      "臀部向后坐，胸部轻柔向地面下沉",
      "呼气加深上背胸椎伸展，再缓缓起身还原"
    ],
    "primaryMuscle": "thoracic",
    "secondaryMuscles": [
      "lats",
      "shoulders"
    ],
    "region": "mobility",
    "equipment": [
      "bench"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.bench",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/bench-t-spine-mobilization.mp4",
      "sourcePath": "media/video/bench-t-spine-mobilization.mp4",
      "bytes": 451669,
      "sha256": "40ecaa304967d7d7955eafe86d30894f8a84fcfe76207974e6f48115cfb36819",
      "width": 1280,
      "height": 720,
      "durationSec": 6.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "th02",
    "slug": "quadruped-extension-rotation",
    "name": "Quadruped Thoracic Rotation",
    "nameZh": "四足跪撑胸椎旋转",
    "cues": [
      "四足跪撑保持骨盆稳定，单手放于脑后",
      "旋转上背将手肘朝天花板打开，目光随肘移动",
      "顶端短暂定格，再平稳将手肘转回对侧手臂方向"
    ],
    "primaryMuscle": "thoracic",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "mobility",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "mobility",
    "jointStress": [],
    "gear": [
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/quadruped-extension-rotation.mp4",
      "sourcePath": "media/video/quadruped-extension-rotation.mp4",
      "bytes": 324675,
      "sha256": "1be7abb60932def2c4c10a4598ce10bcc569462a83e47f6cecb3576af4a13cd5",
      "width": 1280,
      "height": 720,
      "durationSec": 4.5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "th03",
    "slug": "foam-rolling-thoracic-spine",
    "name": "Thoracic Spine Foam Rolling",
    "nameZh": "胸椎泡沫轴放松",
    "cues": [
      "泡沫轴横放于上背下方，双臂抱肩或轻托后脑",
      "微抬臀部，在中背与肩胛骨上缘之间缓慢滚动",
      "避免直接滚压下背部或颈部"
    ],
    "primaryMuscle": "thoracic",
    "secondaryMuscles": [
      "upperBack"
    ],
    "region": "mobility",
    "equipment": [
      "roller"
    ],
    "level": "beginner",
    "type": "recovery",
    "jointStress": [],
    "gear": [
      "recovery.foam-roller",
      "equipment.mat"
    ],
    "video": {
      "src": "./media/exercises/foam-rolling-thoracic-spine.mp4",
      "sourcePath": "media/video/foam-rolling-thoracic-spine.mp4",
      "bytes": 492439,
      "sha256": "4ac3dbdccf1fbf4825675c64d239cd43ba06e3bd121d499ef6238b2862085778",
      "width": 1280,
      "height": 720,
      "durationSec": 6.8
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "cd01",
    "slug": "concept-2-rowing-machine",
    "name": "Rowing Machine",
    "nameZh": "划船机",
    "cues": [
      "保持双臂伸直、背部挺直，先由双腿用力蹬伸启动",
      "上身微微后仰，顺畅将拉柄拉向肋骨下缘",
      "按相反顺序还原：先伸臂、再前倾、最后屈膝"
    ],
    "primaryMuscle": "cardio",
    "secondaryMuscles": [
      "upperBack",
      "quads",
      "glutes"
    ],
    "region": "core",
    "equipment": [
      "machine"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [],
    "gear": [],
    "video": {
      "src": "./media/exercises/concept-2-rowing-machine.mp4",
      "sourcePath": "media/video/concept-2-rowing-machine.mp4",
      "bytes": 338748,
      "sha256": "8030ca48e72cb01c7c1ba991c430ab6e19cdd4128004498e10abbd027892d501",
      "width": 1280,
      "height": 720,
      "durationSec": 5
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "cd02",
    "slug": "bodyweight-jump-squat",
    "name": "Bodyweight Squat Jump",
    "nameZh": "自重深蹲跳",
    "cues": [
      "双臂交叉于胸前，下蹲至大腿与地面平行",
      "前脚掌发力垂直向上爆发式起跳",
      "脚尖轻柔落地缓冲，顺势衔接下一次深蹲"
    ],
    "primaryMuscle": "cardio",
    "secondaryMuscles": [
      "quads",
      "glutes",
      "calves"
    ],
    "region": "core",
    "equipment": [
      "bodyweight"
    ],
    "level": "beginner",
    "type": "compound",
    "jointStress": [
      "knee"
    ],
    "gear": [],
    "video": {
      "src": "./media/exercises/bodyweight-jump-squat.mp4",
      "sourcePath": "media/video/bodyweight-jump-squat.mp4",
      "bytes": 256900,
      "sha256": "52585247b1c49ff894ecfd5baea108c0572bb4ab55a1262229b2766d383b9f58",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  },
  {
    "id": "cd03",
    "slug": "barbell-thruster",
    "name": "Barbell Thruster",
    "nameZh": "杠铃火箭推",
    "cues": [
      "将杠铃架于肩前，高肘完成颈前深蹲",
      "从深蹲底部爆发式起身，借腿部惯性将杠铃推举过头",
      "平稳将杠铃放回肩前，顺势衔接下一次深蹲"
    ],
    "primaryMuscle": "cardio",
    "secondaryMuscles": [
      "quads",
      "shoulders",
      "glutes"
    ],
    "region": "core",
    "equipment": [
      "barbell"
    ],
    "level": "advanced",
    "type": "compound",
    "jointStress": [
      "knee",
      "shoulder",
      "wrist"
    ],
    "gear": [
      "equipment.barbell",
      "equipment.plates",
      "apparel.lifting-shoes"
    ],
    "video": {
      "src": "./media/exercises/barbell-thruster.mp4",
      "sourcePath": "media/video/barbell-thruster.mp4",
      "bytes": 311766,
      "sha256": "831d64b31342a10d9a6875b8a79e0a6d970e10b2fa71e93aaf35ef537dddcdb3",
      "width": 1280,
      "height": 720,
      "durationSec": 4.3
    },
    "source": {
      "name": "Workout Free Videos",
      "repo": "https://github.com/namnq/workout-free-videos",
      "license": "CC0-1.0",
      "licenseUrl": "https://creativecommons.org/public-domain/cc0/"
    }
  }
]
;

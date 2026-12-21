# 高频动作内容审核

核对日期：2026 年 12 月 21 日

本清单覆盖 25 个应用内精编动作，重点检查动作名称、器械类型、封面/视频是否同一动作，以及没有内置视频时的中国大陆教学入口。

## 结论

- 10 个动作使用严格同动作视频。视频和封面来自同一个 Workout Free Videos 动作 slug，应用显示「严格同动作视频」。
- 11 个动作找到 B 站中文教学外部链接，应用显示「B站中文教学（外部）」；链接未下载到应用内，也不计入严格匹配视频。
- 4 个动作暂时只提供 B 站中文搜索入口，搜索词包含动作和器械信息。
- 121 个补充动作使用同名 CC0-1.0 本地封面和无声循环视频，显示「内置动作视频」。
- 搜索结果不计入已审核视频。用户打开 B 站后仍需核对动作名称、器械型号和教练演示。

## 严格同动作视频

| 动作 | 本地素材 slug | 核对结论 |
| --- | --- | --- |
| 哑铃卧推 | `dumbbell-bench-press` | 哑铃、平凳、卧推一致 |
| 高位下拉 | `lat-pull-down` | 高位下拉机、坐姿、向下拉一致 |
| 坐姿划船 | `seated-cable-row` | 低位绳索、坐姿、划船一致 |
| 高脚杯深蹲 | `dumbbell-goblet-squat` | 哑铃贴胸、深蹲一致 |
| 坐姿腿弯举 | `seated-leg-curl` | 坐姿腿弯举机一致 |
| 坐姿腿屈伸 | `leg-extension` | 坐姿腿屈伸机一致 |
| 哑铃侧平举 | `dumbbell-lateral-raise` | 哑铃、站姿、侧平举一致 |
| 锤式弯举 | `standing-hammer-curl` | 站姿、掌心相对、锤式弯举一致 |
| 臀桥 | `bodyweight-glute-bridge` | 自重、垫上、臀桥一致 |
| 死虫式 | `dead-bug` | 仰卧、对侧手脚、死虫式一致 |

## B 站中文教学外部链接

这些动作没有本地严格匹配视频，但已逐条找到 B 站中文教学页。应用只保存外部链接，不下载视频；播放受设备网络、地区和视频状态影响，用户仍需核对动作名称、器械型号和姿势。

| 动作 | 外部教学页 |
| --- | --- |
| 跪姿俯卧撑 | [打开 B 站](https://www.bilibili.com/video/BV1pN4y157rD/) |
| 单臂哑铃划船 | [打开 B 站](https://www.bilibili.com/video/BV1ij411H773/) |
| 坐姿腿举 | [打开 B 站](https://www.bilibili.com/video/BV1E3ySYRE9G/) |
| 徒手深蹲 | [打开 B 站](https://www.bilibili.com/list/ml2981935083?bvid=BV1Ae4y1o7xv&oid=557732507) |
| 器械推肩 | [打开 B 站](https://www.bilibili.com/video/BV15nRwYzEuv/) |
| 绳索夹胸 | [打开 B 站](https://www.bilibili.com/video/BV1F3411i78u/) |
| 哑铃弯举 | [打开 B 站](https://www.bilibili.com/video/BV1Fp4y1d73D/) |
| 绳索下压 | [打开 B 站](https://www.bilibili.com/video/BV1fjMyzZEt5/) |
| 俯身哑铃臂屈伸 | [打开 B 站](https://www.bilibili.com/video/BV1r441137t8/) |
| 哑铃罗马尼亚硬拉 | [打开 B 站](https://www.bilibili.com/video/BV1u84y1q795/) |
| 平板支撑 | [打开 B 站](https://www.bilibili.com/video/BV1mD4y1d7NF/) |

## 仅 B 站搜索入口

以下动作暂未接入具体外部页面，应用生成带动作和器械信息的搜索链接：

| 动作 | 搜索关键词 |
| --- | --- |
| 坐姿推胸 | `坐姿推胸机` |
| 挂片式推胸 | `Hammer Strength IL-BPH 横握把 推胸` |
| 跑步机步行 | `跑步机 步行 安全 使用` |
| 健身车骑行 | `直立健身车 座椅 调节 骑行` |

外部链接和搜索结果都不计入严格匹配视频，也不会进入离线缓存。

export const CHARACTERS = [
  {
    id: 1,
    name: 'RYU',
    nameJa: 'リュウ',
    difficulty: 'SHOTO',
    tier: 'S',
    easeRating: 3,
    winRate: '62%',
    lp: 45200,
    description: '永远追寻真正格斗家之道的流浪者。隆以强大的牵制能力与毁灭性的近身确反取得完美平衡。',
    stats: { driveEfficiency: 88, parryRate: 42 },
    badges: ['local_fire_department', 'sports_martial_arts', 'military_tech'],
    image: 'https://static.wikia.nocookie.net/streetfighter/images/3/3a/Sf6-ryu.png/revision/latest?cb=20220603010542',
    avatar: 'https://images.wallpapersden.com/image/download/ryu-hd-street-fighter-6_bWlmaWiUmZqaraWkpJRmbmdlrWZlbWU.jpg',
    frames: [
      { move: '5LP', startup: 4, active: 2, recovery: 7, onBlock: -2, onHit: 4, damage: 300 },
      { move: '5MP', startup: 6, active: 3, recovery: 13, onBlock: -4, onHit: 1, damage: 600 },
      { move: '5HP', startup: 9, active: 3, recovery: 18, onBlock: -6, onHit: 0, damage: 800 },
      { move: '5LK', startup: 5, active: 3, recovery: 8, onBlock: -2, onHit: 3, damage: 280 },
      { move: '5MK', startup: 7, active: 3, recovery: 12, onBlock: -3, onHit: 2, damage: 500 },
      { move: '5HK', startup: 10, active: 3, recovery: 20, onBlock: -8, onHit: -2, damage: 900 },
      { move: '2LP', startup: 4, active: 2, recovery: 6, onBlock: -1, onHit: 5, damage: 250 },
      { move: '2MP', startup: 5, active: 3, recovery: 11, onBlock: -3, onHit: 2, damage: 550 },
      { move: '2HP', startup: 8, active: 3, recovery: 16, onBlock: -5, onHit: 1, damage: 750 },
      { move: '2MK', startup: 7, active: 3, recovery: 12, onBlock: -3, onHit: 2, damage: 480 },
      { move: '236LP', startup: 12, active: 4, recovery: 25, onBlock: -12, onHit: -4, damage: 1000 },
      { move: '236HP', startup: 14, active: 5, recovery: 28, onBlock: -14, onHit: -6, damage: 1300 },
      { move: '623LP', startup: 5, active: 8, recovery: 35, onBlock: -28, onHit: -20, damage: 1200 },
      { move: '214LK', startup: 8, active: 6, recovery: 22, onBlock: -8, onHit: 0, damage: 800 },
    ],
    combos: [
      { id: 1, starter: '2MK', route: '2MK > DR > 5HP > 214HK', damage: 2850, driveCost: 3, difficulty: '中等', cornerOnly: false, type: 'optimal' },
      { id: 2, starter: '2MK', route: '2MK > 236HK', damage: 1420, driveCost: 0, difficulty: '简单', cornerOnly: false, type: 'meterless' },
      { id: 3, starter: '5HP', route: '5HP > 236HP > SA3', damage: 4200, driveCost: 2, difficulty: '困难', cornerOnly: false, type: 'high-damage' },
      { id: 4, starter: 'DI', route: 'DI > 5HP > 214HK > SA1', damage: 3800, driveCost: 1, difficulty: '困难', cornerOnly: true, type: 'corner' },
    ],
  },
]

export const COMMUNITY_POSTS = [
  {
    id: 1,
    author: 'RyuMaster99',
    time: '2 小时前',
    title: '隆的最优推板连段',
    content: '在确反站立重拳后发现了新的连段路线。消耗 2 格驱动槽，但几乎能从任何位置保证推板到角落。',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfRBkOpilP997DBOdYSSz8nBxhnzgBrC1r8--dMdjCrWadU70rBoKXQR7rcllqoc6QbPVKgx_wiuT_oRg0ivwFzqQPS0EuAITCfFBywWsgrHnUqXHkUn_ysizuouryHQUogpgucHWiEA3EEsFzuRRQvD-fDanQp9YlcqQqhWig3N0elpW-PSOJlddRFV0EpCuGc6X3zQ60m47Nx3rRmV6iOoMv64-520pDlqb54cQg8pdrg-TkiHDK9Qb4IlCwNmRfMcAz10Xc84o',
    likes: 142,
    comments: 38,
  },
  {
    id: 2,
    author: 'ChunLiMain',
    time: '5 小时前',
    title: '求助：如何应对现代模式桑吉尔夫',
    content: '每次试图压制时总被瞬间指令投抓住。在避免被旋风拳打到的前提下，最安全的诱招方式是什么？',
    tags: ['对局', '求助'],
    likes: 56,
    comments: 112,
  },
]

export const TRENDING_TAGS = ['绿冲', '赛事', '技巧', '波动拳', '升龙拳']

export const TOP_CONTRIBUTORS = ['DaigoUme', 'PunkDaGod']

export const AI_SAMPLE_RESULT = {
  routeA: {
    label: '最优伤害',
    moves: ['2MK', '绿冲取消', '5HP', '2MP', '214HK'],
    damage: 2850,
    driveCost: 3,
    difficulty: '中等',
  },
  routeB: {
    label: '无消耗压制',
    moves: ['2MK', '236HK'],
    damage: 1420,
    driveCost: 0,
    difficulty: '简单',
  },
}

export const COMBO_STARTERS = ['2MK', '5HP', 'DI', '5MP', '2HP']

export const CAROUSEL_SLIDES = [
  {
    title: 'Season 3 版本更新现已上线',
    subtitle: '角色平衡调整 · 新机制 · 战斗改动',
    tag: '版本更新',
    color: '#9040d0',
    bg: 'linear-gradient(135deg, rgba(100,30,180,0.3) 0%, rgba(20,10,40,0.8) 60%, #0c0e12 100%)',
  },
  {
    title: 'EVO 2026 报名正式开启',
    subtitle: '拉斯维加斯 · 7月31日-8月2日 · 奖金池 $100,000',
    tag: '赛事',
    color: '#c080f0',
    bg: 'linear-gradient(135deg, rgba(180,80,240,0.3) 0%, rgba(20,10,40,0.8) 60%, #0c0e12 100%)',
  },
  {
    title: '全新角色即将登场',
    subtitle: '神秘格斗家加入战斗 · 敬请期待',
    tag: '预告',
    color: '#60c0f0',
    bg: 'linear-gradient(135deg, rgba(60,120,220,0.3) 0%, rgba(10,20,40,0.8) 60%, #0c0e12 100%)',
  },
  {
    title: 'CPT 2026 积分榜更新',
    subtitle: '最新排名 · 地区预选赛结果 · 世界总决赛资格',
    tag: '排名',
    color: '#f0a060',
    bg: 'linear-gradient(135deg, rgba(200,120,60,0.3) 0%, rgba(40,20,10,0.8) 60%, #0c0e12 100%)',
  },
]

export const NEWS_ITEMS = [
  {
    id: 1,
    tag: '版本更新',
    tagColor: 'bg-tertiary-container text-on-tertiary-container',
    title: 'Ver 3.02 平衡补丁说明',
    summary: '隆的 2MK 发生帧数从 7f 调整为 6f，波动拳伤害微调。多名角色获得帧数优化。',
    time: '2026-05-10',
    link: '#',
    content: `Ver 3.02 平衡补丁已于 5 月 10 日正式上线。本次更新聚焦于帧数微调与角色平衡性优化。

## 主要改动

### 隆 (RYU)
- 2MK 发生帧数从 7f 调整为 6f，使其下段牵制更加灵活
- 波动拳 (236LP) 伤害从 1000 调整为 950
- 236HP 伤害从 1300 调整为 1250
- 5HP 被防硬直差从 -6 调整为 -5

### 肯 (KEN)
- 5MK 发生帧数从 8f 调整为 7f
- 龙尾脚 (623LK) 被防硬直差从 -12 调整为 -10
- 2HP 伤害从 700 调整为 730

### 春丽 (CHUN-LI)
- 2MK 有效距离略微增加
- 百裂脚 (236LK) 发生帧数从 10f 调整为 9f

## 系统改动
- Drive Impact 的伤害缩放从 60% 调整为 55%
- Perfect Parry 后的确反窗口从 3f 扩展至 4f

完整补丁说明请关注官方渠道。`,
  },
  {
    id: 2,
    tag: '赛事',
    tagColor: 'bg-secondary-container text-on-secondary-container',
    title: 'EVO 2026 赛程公布',
    summary: 'SF6 项目确认为主舞台 Day 3 压轴项目。中国区预选赛将于 6 月在线上举行。',
    time: '2026-05-08',
    link: '#',
    content: `EVO 2026 官方赛程已于近日正式公布！本届赛事将于 7 月 31 日至 8 月 2 日在拉斯维加斯举办。

## SF6 赛程安排

### Day 1 (7月31日)
- 小组赛阶段
- 预计参赛人数突破 7000 人，创下系列历史新高
- 采用双败淘汰制，前 256 名晋级 Day 2

### Day 2 (8月1日)
- 256 进 8 强
- 全程在副舞台直播
- 所有 Top 8 比赛使用 FT3 赛制

### Day 3 (8月2日)
- **SF6 Top 8 决赛 — 主舞台压轴项目**
- 采用 FT5 赛制
- 冠军奖金 $50,000

## 中国区预选赛
- 时间：6 月 20 日 - 7 月 5 日
- 形式：线上赛，通过 CPT 官方平台报名
- 前 2 名获得 EVO 2026 正赛资格与往返机票

## 已确认参赛选手
- DaigoUme (日本)
- PunkDaGod (美国)
- AngryBird (阿联酋)
- MenaRD (多米尼加)
- 更多顶级选手持续确认中

期待今年 EVO 的精彩对决！`,
  },
  {
    id: 3,
    tag: '攻略',
    tagColor: 'bg-primary-container text-on-primary-container',
    title: '隆的角落最优连段深度解析',
    summary: '从 DI 确反到 SA3 收尾，完整拆解每个环节的帧数优势与派生选择。',
    time: '2026-05-06',
    link: '#',
    content: `本文深度解析隆在角落位置的最优连段路线，涵盖从 DI 确反到 SA3 收尾的完整流程。

## 核心起手

### DI 确反 (角落)
当对手被 Drive Impact 击中撞墙后，隆获得 +4 帧优势。此时最优选择为 5HP 起手：

\`DI (Wall Splat) → 5HP → 214HK → SA3\`

- 总伤害：4200
- 驱动消耗：2 格
- 难度：中等

## 帧数拆解

### 第一步：5HP (发生 9f)
- DI 墙壁反弹后 +4f，5HP 发生 9f，中间有 13f 缓冲
- 对手无法行动，确认为真连

### 第二步：214HK (发生 8f)
- 5HP 命中后 +1f，214HK 发生 8f — **这里不是真连！**
- 需要 5HP 的击飞动画让对手滞空，利用空中受击判定完成连接
- 若对手在角落，214HK 会将对手重新击飞到墙壁

### 第三步：SA3 收尾
- 214HK 命中后将对手弹墙，落地前可接入 SA3
- SA3 发生 6f，有充足时间确认
- 若驱动槽不足，可用 SA1 替代（伤害降低约 500）

## 变体路线

### 节省资源版
\`DI → 5HP → 2MP → 236HP\`
- 伤害：2800
- 驱动消耗：1 格

### 高伤害版（需满资源）
\`DI → 5HP → 214HK → SA3 (CA)\`
- 伤害：4800（CA 版）
- 驱动消耗：3 格

## 实战要点
1. 确认对手是否在角落 — 墙壁反弹距离影响连段稳定性
2. 注意驱动槽余量 — 确保 DI 后有足够资源
3. 对某些角色（如桑吉尔夫）214HK 后的 SA3 时机需要微调

多加练习，在实战中灵活运用！`,
  },
  {
    id: 4,
    tag: '社区',
    tagColor: 'bg-surface-variant text-on-surface',
    title: '五月社区锦标赛结果出炉',
    summary: 'PunkDaGod 以 3:1 击败 DaigoUme 夺冠。决赛视频与帧数分析已上传。',
    time: '2026-05-03',
    link: '#',
    content: `五月社区锦标赛圆满结束！本次赛事吸引了 256 名玩家报名参赛，经过两周的激烈角逐，最终 PunkDaGod 夺得冠军。

## 决赛回顾：PunkDaGod vs DaigoUme

### 第一局 — PunkDaGod (肯) vs DaigoUme (隆)
PunkDaGod 凭借肯的强压能力不断施压，2MK → DR 取消的套路屡试不爽。DaigoUme 虽然在防守端表现出色，但在角落被压制时未能找到突破口。
**PunkDaGod 1-0**

### 第二局 — PunkDaGod (肯) vs DaigoUme (隆)
DaigoUme 调整策略，加强了中距离的波动拳牵制。在一次关键的 DI 确反后，以 SA3 收尾扳回一局。
**1-1 平**

### 第三局 — PunkDaGod (嘉米) vs DaigoUme (隆)
PunkDaGod 换用嘉米，以高速的左右择和 Divekick 压制打乱了 DaigoUme 的节奏。最终以 Perfect KO 结束。
**PunkDaGod 2-1**

### 第四局 — PunkDaGod (嘉米) vs DaigoUme (肯)
双方都换了角色。PunkDaGod 的嘉米持续强势，最终以 3:1 锁定胜局。

## 最终排名
1. 🥇 PunkDaGod — $5,000
2. 🥈 DaigoUme — $2,500
3. 🥉 AngryBird — $1,000
4. 第四名：MenaRD — $500

决赛全程录像与帧数分析已上传至社区视频区，欢迎观看学习！`,
  },
  {
    id: 5,
    tag: '版本更新',
    tagColor: 'bg-tertiary-container text-on-tertiary-container',
    title: '新系统机制：Drive Reversal 强化',
    summary: 'Drive Reversal 现可在防御硬直中提前输入缓存，窗口从 3f 扩展至 5f。',
    time: '2026-04-28',
    link: '#',
    content: `Ver 3.01 更新为 Drive Reversal 系统带来了重要强化，显著提升了其作为防御选项的实用性。

## 改动内容

### 输入缓存窗口扩展
- **旧版**：防御硬直中仅 3f 输入窗口
- **新版**：窗口扩展至 5f
- **意义**：大幅降低输入时机要求，普通玩家也能稳定使用

### 可提前缓存输入
- 现在可以在防御硬直动画中提前输入 Drive Reversal 指令
- 系统会自动在硬直结束后的第一帧执行
- 无需精确计时，降低了操作门槛

## 战术影响

### 对防守方
- Drive Reversal 从一个高风险选项变为可靠的防御工具
- 面对持续压制时可以更自信地选择 Reversal 而非赌 Perfect Parry
- 特别适合应对绿冲取消后的连续压制

### 对进攻方
- 需要更加注意对手的驱动槽余量
- 不能无脑绿冲压制 — 对手有 2 格驱动槽时随时可能 Reversal
- 建议在压制中穿插投技来惩罚 Reversal 的投技弱点

## 数据对比

| 属性 | 旧版 (3.00) | 新版 (3.01) |
|------|------------|------------|
| 输入窗口 | 3f | 5f |
| 可缓存 | 否 | 是 |
| 伤害 | 500 | 500 |
| 驱动消耗 | 2 格 | 2 格 |
| 被防硬直 | -8 | -8 |

Drive Reversal 的强化让 SF6 的防御体系更加完善。建议在训练场中多加练习新的输入时机！`,
  },
  {
    id: 6,
    tag: '赛事',
    tagColor: 'bg-secondary-container text-on-secondary-container',
    title: 'CPT 亚洲区积分赛上海站',
    summary: '6月15日-17日 · 线下赛 · 报名截止 6月10日。冠军获得 Capcom Cup 资格。',
    time: '2026-04-25',
    link: '#',
    content: `Capcom Pro Tour 2026 亚洲区积分赛上海站即将开战！这是中国内地今年最重要的 SF6 线下赛事。

## 赛事信息

- **日期**：6 月 15 日 - 17 日
- **地点**：上海国家会展中心
- **赛制**：双败淘汰，FT3（决赛 FT5）
- **报名截止**：6 月 10 日 23:59（北京时间）
- **报名方式**：CPT 官方网站
- **参赛费**：免费

## 奖励

| 名次 | 奖金 | CPT 积分 |
|------|------|---------|
| 🥇 冠军 | $10,000 + Capcom Cup 资格 | 500 |
| 🥈 亚军 | $5,000 | 300 |
| 🥉 季军 | $2,500 | 200 |
| 4th | $1,000 | 150 |
| 5-6th | $500 | 100 |
| 7-8th | $250 | 50 |

## 已报名知名选手
- Vxbao (中国)
- Zhen (中国)
- NL (韩国)
- Kawano (日本)
- 更多选手陆续确认中

## 赛程安排

### Day 1 (6月15日)
- 小组赛 (Pools)
- 预计 128+ 人参赛
- 各组前 2 晋级

### Day 2 (6月16日)
- 32 强至 8 强
- 全程直播

### Day 3 (6月17日)
- Top 8 决赛
- 现场观众可入场观赛
- 赛后签名会

期待在上海见证精彩的线下对决！`,
  },
]

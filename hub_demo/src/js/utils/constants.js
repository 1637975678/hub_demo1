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
  },
  {
    id: 2,
    tag: '赛事',
    tagColor: 'bg-secondary-container text-on-secondary-container',
    title: 'EVO 2026 赛程公布',
    summary: 'SF6 项目确认为主舞台 Day 3 压轴项目。中国区预选赛将于 6 月在线上举行。',
    time: '2026-05-08',
    link: '#',
  },
  {
    id: 3,
    tag: '攻略',
    tagColor: 'bg-primary-container text-on-primary-container',
    title: '隆的角落最优连段深度解析',
    summary: '从 DI 确反到 SA3 收尾，完整拆解每个环节的帧数优势与派生选择。',
    time: '2026-05-06',
    link: '#',
  },
  {
    id: 4,
    tag: '社区',
    tagColor: 'bg-surface-variant text-on-surface',
    title: '五月社区锦标赛结果出炉',
    summary: 'PunkDaGod 以 3:1 击败 DaigoUme 夺冠。决赛视频与帧数分析已上传。',
    time: '2026-05-03',
    link: '#',
  },
  {
    id: 5,
    tag: '版本更新',
    tagColor: 'bg-tertiary-container text-on-tertiary-container',
    title: '新系统机制：Drive Reversal 强化',
    summary: 'Drive Reversal 现可在防御硬直中提前输入缓存，窗口从 3f 扩展至 5f。',
    time: '2026-04-28',
    link: '#',
  },
  {
    id: 6,
    tag: '赛事',
    tagColor: 'bg-secondary-container text-on-secondary-container',
    title: 'CPT 亚洲区积分赛上海站',
    summary: '6月15日-17日 · 线下赛 · 报名截止 6月10日。冠军获得 Capcom Cup 资格。',
    time: '2026-04-25',
    link: '#',
  },
]

export interface TopicSummary {
  num: string;
  title: string;
  slug: string;
  href: string;
  group: 'brand' | 'network' | 'client' | 'ai' | 'media' | 'plans';
  groupLabel: string;
  desc: string;
  keywords: string[];
}

export const ALL_24_TOPICS: TopicSummary[] = [
  // 第一类：品牌信誉与机场严选
  { num: '01', title: '品牌信誉研究', slug: 'reputation', href: '/topics/reputation/', group: 'brand', groupLabel: '品牌严选', desc: '研究机场运营历史、信息透明度、服务条款、用户口碑及品牌可信度评估方法。', keywords: ['品牌信誉', '口碑', '运营历史', '靠谱机场'] },
  { num: '02', title: '机场综合品牌对比', slug: 'brand-comparison', href: '/topics/brand-comparison/', group: 'brand', groupLabel: '品牌严选', desc: '围绕现有18家机场进行品牌资料、套餐价格、线路支持及设备兼容性客观对照。', keywords: ['品牌对比', '18家机场', '套餐对比'] },
  { num: '03', title: '购买风险研究', slug: 'purchase-risk', href: '/topics/purchase-risk/', group: 'brand', groupLabel: '品牌严选', desc: '研究机场跑路风险、年付预付风险、退款政策、服务限制及购买前10项检查清单。', keywords: ['购买风险', '避坑', '年付风险', '退款'] },
  { num: '04', title: '机场长期运营观察', slug: 'long-term-operation', href: '/topics/long-term-operation/', group: 'brand', groupLabel: '品牌严选', desc: '整理具有公开来源的品牌公告、套餐调整记录、域名变更及长期运营稳定性观察。', keywords: ['长期运营', '公告', '老牌机场', '稳定性'] },

  // 第二类：网络性能与专业线路
  { num: '05', title: '高速机场研究', slug: 'performance', href: '/topics/performance/', group: 'network', groupLabel: '网络技术', desc: '研究网络带宽、下载与上传速度、可复现测试环境及网络性能客观评价方法。', keywords: ['高速机场', '千兆带宽', '测速', '下载速度'] },
  { num: '06', title: '专业线路研究', slug: 'network', href: '/topics/network/', group: 'network', groupLabel: '网络技术', desc: '研究 IEPL、IPLC、BGP、CN2、中转及直连等网络技术差异与线路宣传核查。', keywords: ['IEPL', 'IPLC', 'BGP', 'CN2', '专线'] },
  { num: '07', title: '晚高峰稳定性研究', slug: 'peak-hour-stability', href: '/topics/peak-hour-stability/', group: 'network', groupLabel: '网络技术', desc: '研究 20:00–23:00 晚高峰国际出口拥塞、共享带宽抢占与连续多日采样验证方法。', keywords: ['晚高峰', '稳定性', '丢包率', '网络抖动'] },
  { num: '08', title: '全球节点与IP研究', slug: 'global-nodes-ip', href: '/topics/global-nodes-ip/', group: 'network', groupLabel: '网络技术', desc: '研究香港、日本、新加坡、台湾、美国、韩国与欧洲节点分布及原生IP与共享IP差异。', keywords: ['全球节点', '原生IP', '共享IP', '独享IP', '香港', '日本'] },

  // 第三类：客户端与第三方订阅
  { num: '09', title: 'Clash客户端严选', slug: 'clash', href: '/topics/clash/', group: 'client', groupLabel: '客户端', desc: '研究 Clash、Clash Verge Rev、Mihomo 内核版本、软件来源安全性及订阅兼容情况。', keywords: ['Clash', 'Clash Verge Rev', 'Mihomo', '客户端'] },
  { num: '10', title: 'Shadowrocket小火箭专题', slug: 'shadowrocket', href: '/topics/shadowrocket/', group: 'client', groupLabel: '客户端', desc: '研究 Shadowrocket（小火箭）客户端、iOS 设备兼容性、正规获取渠道与订阅限制。', keywords: ['Shadowrocket', '小火箭', 'iOS', 'iPhone', 'iPad'] },
  { num: '11', title: '第三方订阅导入研究', slug: 'third-party-subscription', href: '/topics/third-party-subscription/', group: 'client', groupLabel: '客户端', desc: '依据18家品牌实际资料，区分全套餐支持、指定门槛支持与仅限官方客户端的订阅政策。', keywords: ['第三方订阅', '订阅导入', '订阅链接', 'YAML'] },
  { num: '12', title: '设备兼容研究', slug: 'devices', href: '/topics/devices/', group: 'client', groupLabel: '客户端', desc: '研究 Windows、macOS、iOS、Android、Linux、OpenWrt 路由器及电视端支持与并发限制。', keywords: ['Windows', 'macOS', 'Android', 'Linux', 'OpenWrt', '多设备'] },

  // 第四类：AI工具与海外办公
  { num: '13', title: 'ChatGPT网络服务严选', slug: 'chatgpt', href: '/topics/chatgpt/', group: 'ai', groupLabel: 'AI办公', desc: '研究 ChatGPT 使用条件、网络连续性、地区政策、账号风控与不同代理方案的适用性。', keywords: ['ChatGPT', 'OpenAI', 'AI', 'AI办公'] },
  { num: '14', title: 'Claude网络使用研究', slug: 'claude', href: '/topics/claude/', group: 'ai', groupLabel: 'AI办公', desc: '研究 Claude 网页端、开发辅助工具对出口 IP 一致性与地区合规环境的网络需求。', keywords: ['Claude', 'Anthropic', 'AI编程', 'AI办公'] },
  { num: '15', title: 'Gemini网络使用研究', slug: 'gemini', href: '/topics/gemini/', group: 'ai', groupLabel: 'AI办公', desc: '研究 Google Gemini 的设备兼容、地区支持政策、多模态大文件传输及稳定连接需求。', keywords: ['Gemini', 'Google AI', 'AI办公'] },
  { num: '16', title: 'GitHub与海外办公研究', slug: 'github-remote-work', href: '/topics/github-remote-work/', group: 'ai', groupLabel: 'AI办公', desc: '研究 GitHub 代码拉取、终端代理配置、跨境远程会议与云端开发协作的网络稳定性要求。', keywords: ['GitHub', '海外办公', '远程会议', 'SSH', 'TUN'] },

  // 第五类：流媒体与游戏平台
  { num: '17', title: 'Netflix流媒体严选', slug: 'netflix', href: '/topics/netflix/', group: 'media', groupLabel: '流媒体与游戏', desc: '研究 Netflix 4K 画质带宽需求、地区片库政策、自制剧与非自制剧限制及账号安全。', keywords: ['Netflix', '奈飞', '流媒体', '4K'] },
  { num: '18', title: 'YouTube 4K/8K研究', slug: 'youtube', href: '/topics/youtube/', group: 'media', groupLabel: '流媒体与游戏', desc: '研究 YouTube 4K/8K 视频码率、缓冲机制、晚高峰持续吞吐要求与小时级流量消耗估算。', keywords: ['YouTube', 'YouTube 4K', '8K', '流媒体'] },
  { num: '19', title: 'Disney+流媒体研究', slug: 'disney-plus', href: '/topics/disney-plus/', group: 'media', groupLabel: '流媒体与游戏', desc: '研究 Disney+ 平台地区支持范围、客户端设备兼容性、带宽门槛及多账号共用限制。', keywords: ['Disney+', '迪士尼', '流媒体'] },
  { num: '20', title: 'Steam游戏下载与游戏网络', slug: 'steam', href: '/topics/steam/', group: 'media', groupLabel: '流媒体与游戏', desc: '明确区分 Steam 大文件下载吞吐与在线联机低延迟/低丢包需求，分析流量消耗与分流策略。', keywords: ['Steam', '游戏下载', '游戏延迟', 'UDP'] },

  // 第六类：套餐价值与消费研究
  { num: '21', title: 'VPN严选', slug: 'vpn', href: '/topics/vpn/', group: 'plans', groupLabel: '套餐研究', desc: '研究传统商业 VPN 与机场代理的技术差异、隐私审计边界、服务成本及适用人群。', keywords: ['VPN', 'VPN严选', '隐私审计'] },
  { num: '22', title: '高性价比机场研究', slug: 'value-for-money', href: '/topics/value-for-money/', group: 'plans', groupLabel: '套餐研究', desc: '围绕实际套餐价格、流量利用率、节点倍率与设备支持，核算真实每 GB 使用成本。', keywords: ['高性价比', '每GB成本', '便宜机场'] },
  { num: '23', title: '高端旗舰套餐研究', slug: 'premium-plans', href: '/topics/premium-plans/', group: 'plans', groupLabel: '套餐研究', desc: '围绕高品质网络、大流量旗舰套餐、IEPL/IPLC 专线及定制服务进行溢价合理性分析。', keywords: ['高端套餐', '旗舰机场', '精品机场'] },
  { num: '24', title: '月付年付与长期成本研究', slug: 'subscription-cost', href: '/topics/subscription-cost/', group: 'plans', groupLabel: '套餐研究', desc: '研究月付、季付、年付与一次性流量包的首次实付金额、月均折算与长期预付风险。', keywords: ['月付', '年付', '长期成本', '一次性流量包'] }
];

export const TOPIC_GROUPS = [
  { id: 'brand', label: '品牌严选', fullTitle: '第一类：品牌信誉与机场严选' },
  { id: 'network', label: '网络技术', fullTitle: '第二类：网络性能与专业线路' },
  { id: 'client', label: '客户端', fullTitle: '第三类：客户端与第三方订阅' },
  { id: 'ai', label: 'AI办公', fullTitle: '第四类：AI工具与海外办公' },
  { id: 'media', label: '流媒体与游戏', fullTitle: '第五类：流媒体与游戏平台' },
  { id: 'plans', label: '套餐研究', fullTitle: '第六类：套餐价值与消费研究' }
] as const;

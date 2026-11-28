import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const BRANDS_FILE = path.join(ROOT, 'src', 'data', 'brands.json');
const OUT_FILE = path.join(ROOT, 'public', 'search-index.json');

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const yaml = m[1];
  const body = m[2];
  const data = {};
  for (const line of yaml.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();
    if (val.startsWith('[')) {
      try {
        data[key] = JSON.parse(val);
      } catch {
        data[key] = [];
      }
    } else if (val === 'true' || val === 'false') {
      data[key] = val === 'true';
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { data, body };
}

function stripMarkdown(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\|[-:]+\|/g, ' ')
    .replace(/[#>*_`|\[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const index = [];

// 1. Index published articles
const articleFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));
for (const file of articleFiles) {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf-8');
  const { data, body } = parseFrontmatter(raw);
  if (data.draft) continue;
  const slug = file.replace(/\.md$/, '');
  index.push({
    title: data.title || slug,
    url: `/articles/${slug}/`,
    type: '原创文章',
    category: data.categoryName || '',
    excerpt: data.description || '',
    keywords: [
      data.primaryKeyword || '',
      ...(Array.isArray(data.relatedKeywords) ? data.relatedKeywords : []),
      ...(Array.isArray(data.tags) ? data.tags : [])
    ].filter(Boolean),
    body: stripMarkdown(body).slice(0, 1200)
  });
}

// 2. Index 18 brands
const brands = JSON.parse(fs.readFileSync(BRANDS_FILE, 'utf-8'));
for (const b of brands) {
  index.push({
    title: `${b.name}（${b.enName}）品牌档案`,
    url: `/airports/${b.slug}/`,
    type: '品牌档案',
    category: `序位 ${b.editorialRank}`,
    excerpt: b.summary,
    keywords: [...b.aliases, b.promoCode, b.entryPrice, '品牌档案'].filter(Boolean),
    body: b.plans.map((p) => `${p.name} ${p.price} ${p.cycle} ${p.quota}`).join(' ')
  });
}

// 3. Index core pillars & topics
const staticPages = [
  { title: '机场选购指南', url: '/guides/', type: '核心栏目', category: '选购指南', excerpt: '从品牌信誉、需求及风险出发进行理性选择', keywords: ['机场严选指南', '机场推荐指南', '机场品牌怎么选'] },
  { title: '机场网络知识', url: '/knowledge/', type: '核心栏目', category: '网络知识', excerpt: '理解线路、带宽、延迟与实际网络性能', keywords: ['IEPL', 'IPLC', 'BGP', 'CN2', '测速'] },
  { title: '机场使用教程', url: '/tutorials/', type: '核心栏目', category: '使用教程', excerpt: '覆盖主流操作系统、客户端及设备', keywords: ['Windows', 'macOS', 'iPhone', 'Android', 'OpenWrt'] },
  { title: '机场套餐分析', url: '/plans/', type: '核心栏目', category: '套餐分析', excerpt: '比较真实价格、流量、长期成本及购买风险', keywords: ['月付', '年付', '每GB成本', '退款'] },
  { title: '2026 优质机场推荐与品牌对比', url: '/recommend/', type: '综合对比', category: '推荐', excerpt: '18家机场品牌客观字段对照与选购场景建议', keywords: ['机场推荐', '2026机场推荐', '机场严选排行榜'] },
  { title: '八维严选标准（SELECT STANDARD 8）', url: '/methodology/', type: '研究方法', category: '严选标准', excerpt: '品牌运营可靠性、透明度、网络质量等八大研究维度与权重说明', keywords: ['机场严选测评', '八维标准'] },
  { title: '机场购买风险研究中心', url: '/topics/purchase-risk/', type: '研究专题', category: '购买风险', excerpt: '10项购买前交互式检查清单与运营中断、年付、退款风险分析', keywords: ['购买风险', '年付风险', '退款', '检查清单'] },
  { title: '品牌信誉与运营可靠性研究', url: '/topics/reputation/', type: '研究专题', category: '品牌信誉', excerpt: '运营历史核查、信息透明度与口碑证据评估', keywords: ['品牌信誉', '口碑机场', '运营可靠性'] },
  { title: '2026 VPN 严选专题', url: '/topics/vpn/', type: '研究专题', category: 'VPN严选', excerpt: '传统商业VPN与机场代理订阅的区别及隐私风险', keywords: ['VPN严选', 'VPN推荐', 'VPN和机场区别'] },
  { title: '机场综合品牌对比研究中心', url: '/topics/brand-comparison/', type: '研究专题', category: '品牌严选', excerpt: '18家机场套餐价格、订阅政策与已知限制对比', keywords: ['品牌对比', '18家机场'] },
  { title: '机场长期运营观察专题', url: '/topics/long-term-operation/', type: '研究专题', category: '品牌严选', excerpt: '运营历史核查、公告维护与政策变更记录', keywords: ['长期运营', '老牌机场'] },
  { title: '晚高峰稳定性研究专题', url: '/topics/peak-hour-stability/', type: '研究专题', category: '网络技术', excerpt: '20:00-23:00晚高峰拥塞、丢包与多日采样验证', keywords: ['晚高峰', '稳定性', '丢包'] },
  { title: '全球节点与IP质量研究专题', url: '/topics/global-nodes-ip/', type: '研究专题', category: '网络技术', excerpt: '全球地区延迟规律与原生IP、共享IP风控差异', keywords: ['全球节点', '原生IP', '共享IP'] },
  { title: 'Clash客户端严选研究', url: '/topics/clash/', type: '研究专题', category: '客户端', excerpt: 'Clash Verge Rev、Mihomo内核与第三方订阅兼容', keywords: ['Clash', 'Clash Verge Rev', 'Mihomo'] },
  { title: 'Shadowrocket小火箭专题', url: '/topics/shadowrocket/', type: '研究专题', category: '客户端', excerpt: 'iOS Shadowrocket小火箭正规购买渠道与订阅支持', keywords: ['Shadowrocket', '小火箭', 'iOS', 'iPhone'] },
  { title: '第三方订阅导入研究', url: '/topics/third-party-subscription/', type: '研究专题', category: '客户端', excerpt: '区分全套餐支持、指定套餐门槛与专用客户端政策', keywords: ['第三方订阅', '订阅导入', 'YAML'] },
  { title: 'ChatGPT网络服务严选研究', url: '/topics/chatgpt/', type: '研究专题', category: 'AI办公', excerpt: 'ChatGPT地区合规、网络连续性与账号风控边界', keywords: ['ChatGPT', 'OpenAI', 'AI'] },
  { title: 'Claude网络使用研究', url: '/topics/claude/', type: '研究专题', category: 'AI办公', excerpt: 'Claude网页端与编程辅助对IP一致性的要求', keywords: ['Claude', 'Anthropic', 'AI办公'] },
  { title: 'Gemini网络使用研究', url: '/topics/gemini/', type: '研究专题', category: 'AI办公', excerpt: 'Gemini地区政策、多模态上传带宽与分流设置', keywords: ['Gemini', 'Google AI'] },
  { title: 'GitHub与海外办公研究', url: '/topics/github-remote-work/', type: '研究专题', category: 'AI办公', excerpt: 'GitHub代码拉取、SSH低抖动与TUN模式配置', keywords: ['GitHub', '海外办公', '远程会议'] },
  { title: 'Netflix流媒体严选研究', url: '/topics/netflix/', type: '研究专题', category: '流媒体与游戏', excerpt: 'Netflix 4K持续带宽、自制剧与片库限制分析', keywords: ['Netflix', '奈飞', '流媒体'] },
  { title: 'YouTube 4K/8K研究', url: '/topics/youtube/', type: '研究专题', category: '流媒体与游戏', excerpt: 'YouTube 4K/8K码率、缓冲与小时级流量消耗', keywords: ['YouTube', 'YouTube 4K', '8K'] },
  { title: 'Disney+流媒体研究', url: '/topics/disney-plus/', type: '研究专题', category: '流媒体与游戏', excerpt: 'Disney+地区政策、电视端兼容与4K带宽要求', keywords: ['Disney+', '迪士尼', '流媒体'] },
  { title: 'Steam游戏下载与游戏网络研究', url: '/topics/steam/', type: '研究专题', category: '流媒体与游戏', excerpt: '区分Steam大文件下载吞吐与在线联机低延迟需求', keywords: ['Steam', '游戏下载', '游戏延迟'] },
  { title: '高性价比机场研究', url: '/topics/value-for-money/', type: '研究专题', category: '套餐研究', excerpt: '核算真实每GB成本、节点倍率与隐性成本', keywords: ['高性价比', '每GB成本'] },
  { title: '高端旗舰套餐研究', url: '/topics/premium-plans/', type: '研究专题', category: '套餐研究', excerpt: '高端专线套餐溢价合理性与伪高端鉴别', keywords: ['高端套餐', '旗舰机场'] },
  { title: '月付年付与长期成本研究', url: '/topics/subscription-cost/', type: '研究专题', category: '套餐研究', excerpt: '月付、季付、年付与一次性流量包成本与风险对比', keywords: ['月付', '年付', '长期成本'] }
];

for (const p of staticPages) {
  index.push({ ...p, body: p.excerpt });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2), 'utf-8');
console.log(`Generated search index with ${index.length} entries -> ${OUT_FILE}`);

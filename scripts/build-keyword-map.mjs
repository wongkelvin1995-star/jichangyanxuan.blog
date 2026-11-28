import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

// 135 original keywords preserving exact IDs from Section 08
const RAW_KEYWORDS = [
  // A. 机场严选核心关键词 (19)
  ['001', '机场严选', '/', '品牌与核心主题导航'],
  ['002', '2026机场严选', '/', '当年品牌核心主题'],
  ['004', '机场严选推荐', '/', '核心推荐决策'],
  ['005', '优质机场严选', '/', '优质服务筛选决策'],
  ['006', '精品机场严选', '/articles/premium-selection/', '精品服务筛选标准'],
  ['007', '高端机场严选', '/articles/premium-selection/', '高端服务筛选标准'],
  ['008', '稳定机场严选', '/articles/stable-airports/', '稳定性评估与筛选'],
  ['009', '靠谱机场严选', '/articles/reliable-airports/', '可靠性与信誉判断'],
  ['010', '高速机场严选', '/topics/performance/', '高速与性能专题'],
  ['011', '高性价比机场严选', '/plans/', '套餐价格与长期成本'],
  ['012', '科学上网机场严选', '/articles/network-selection/', '网络服务选择需求'],
  ['013', '魔法机场严选', '/articles/network-selection/', '网络服务选择需求'],
  ['014', '梯子严选', '/articles/network-selection/', '网络服务选择需求'],
  ['015', 'VPN严选', '/topics/vpn/', 'VPN专题研究'],
  ['016', 'Clash机场严选', '/articles/clash-selection/', 'Clash客户端兼容筛选'],
  ['017', '全球机场严选', '/articles/global-airports/', '全球多地区节点筛选'],
  ['018', '机场严选排行榜', '/recommend/', '综合品牌资料对比'],
  ['019', '机场严选指南', '/guides/', '选购指南与方法论'],
  ['020', '机场严选测评', '/methodology/', '八维严选评价体系'],

  // B. 综合机场推荐关键词 (19)
  ['021', '机场推荐', '/recommend/', '综合品牌推荐'],
  ['022', '2026机场推荐', '/recommend/', '2026综合品牌推荐'],
  ['024', '优质机场推荐', '/recommend/', '优质品牌筛选与对比'],
  ['025', '精品机场推荐', '/articles/premium-selection/', '精品定位判断'],
  ['026', '高端机场推荐', '/articles/premium-selection/', '高端定位判断'],
  ['027', '顶级机场推荐', '/articles/premium-selection/', '旗舰服务筛选标准'],
  ['028', '热门机场推荐', '/articles/mainstream-airports/', '主流热门服务筛选'],
  ['029', '主流机场推荐', '/articles/mainstream-airports/', '主流服务评估'],
  ['030', '老牌机场推荐', '/articles/established-airports/', '长期运营记录分析'],
  ['031', '口碑机场推荐', '/topics/reputation/', '品牌信誉与口碑研究'],
  ['032', '良心机场推荐', '/articles/service-transparency/', '价格与服务透明度'],
  ['033', '科学上网机场推荐', '/articles/network-selection/', '网络服务选择指南'],
  ['034', '魔法上网机场推荐', '/articles/network-selection/', '网络服务选择指南'],
  ['035', '国内好用的机场推荐', '/articles/network-selection/', '国内访问环境适配'],
  ['036', '长期使用机场推荐', '/articles/long-term-selection/', '长期订阅与风险控制'],
  ['037', '高品质机场推荐', '/articles/premium-selection/', '高品质筛选标准'],
  ['038', '机场推荐大全', '/airports/', '品牌资料库索引'],
  ['039', '机场推荐指南', '/guides/', '选购决策指南'],
  ['040', '机场服务商推荐', '/airports/', '服务商档案索引'],

  // C. 品牌信誉与长期可靠性关键词 (20)
  ['061', '靠谱机场推荐', '/articles/reliable-airports/', '可靠性判断标准'],
  ['062', '可靠机场推荐', '/articles/reliable-airports/', '可靠性判断标准'],
  ['063', '正规机场怎么判断', '/articles/provider-compliance/', '资质与信息透明度'],
  ['064', '优质机场服务商', '/articles/provider-selection/', '服务商选择标准'],
  ['065', '长期运营机场推荐', '/articles/established-airports/', '长期运营记录研究'],
  ['066', '运营多年的机场', '/articles/established-airports/', '运营历史核查'],
  ['067', '不容易跑路的机场', '/articles/provider-exit-risk/', '跑路风险与特征分析'],
  ['068', '机场品牌信誉', '/topics/reputation/', '品牌信誉研究专题'],
  ['069', '机场品牌口碑', '/topics/reputation/', '品牌口碑与评价专题'],
  ['070', '机场品牌实力', '/articles/provider-capability/', '实际服务能力判断'],
  ['071', '机场品牌对比', '/articles/brand-comparison/', '品牌横向对比方法'],
  ['072', '机场品牌评价', '/topics/reputation/', '品牌评价证据体系'],
  ['073', '机场品牌怎么选', '/guides/', '品牌筛选指南'],
  ['074', '机场运营时间查询', '/articles/provider-history/', '运营时间核查方法'],
  ['075', '机场运营可靠性', '/articles/provider-reliability/', '运营可靠性与风险'],
  ['076', '如何判断机场是否靠谱', '/articles/reliable-airports/', '靠谱程度检查方法'],
  ['077', '如何筛选优质机场', '/guides/', '优质服务筛选流程'],
  ['078', '机场服务商选择标准', '/articles/provider-selection/', '服务商检查清单'],
  ['079', '值得信赖的机场怎么选', '/guides/', '信任度评估指南'],
  ['080', '值得长期购买的机场', '/articles/long-term-selection/', '长期购买决策分析'],

  // D. 高速机场与网络性能关键词 (20)
  ['101', '高速机场推荐', '/topics/performance/', '高速机场性能专题'],
  ['102', '超高速机场推荐', '/topics/performance/', '超高速性能专题'],
  ['103', '高带宽机场推荐', '/articles/bandwidth-comparison/', '带宽宣传与实测差异'],
  ['104', '千兆机场推荐', '/articles/bandwidth-comparison/', '千兆带宽宣传分析'],
  ['105', '低延迟机场推荐', '/articles/latency-testing/', '低延迟选择与测试'],
  ['106', '低丢包机场推荐', '/articles/packet-loss/', '丢包率评估与测试'],
  ['107', '高性能机场推荐', '/topics/performance/', '网络性能专题'],
  ['108', '高速科学上网机场', '/topics/performance/', '高速网络体验分析'],
  ['109', '高速Clash机场', '/articles/clash-selection/', 'Clash内核与高速节点'],
  ['110', '高速VPN机场', '/articles/vpn-performance/', '高速VPN性能需求'],
  ['111', '机场下载速度对比', '/articles/speed-testing/', '下载速度测试方法'],
  ['112', '机场上传速度对比', '/articles/speed-testing/', '上传速度测试方法'],
  ['113', '机场网络速度排名', '/articles/speed-testing/', '速度测试方法与口径'],
  ['114', '机场带宽对比', '/articles/bandwidth-comparison/', '带宽与实际速度差异'],
  ['115', '机场速度测试', '/articles/speed-testing/', '可复现测速方法'],
  ['116', '机场延迟测试', '/articles/latency-testing/', '延迟测试方法'],
  ['117', '机场网络抖动分析', '/articles/network-jitter/', '抖动原理与影响'],
  ['118', '机场高速节点选择', '/articles/node-selection/', '节点地区与负载选择'],
  ['119', '机场网络性能评估', '/articles/performance-evaluation/', '综合性能评估框架'],
  ['120', '高速机场选购指南', '/topics/performance/', '高速机场选购指南'],

  // E. 专业线路关键词 (20)
  ['221', 'IEPL机场推荐', '/articles/iepl/', 'IEPL专线技术与核查'],
  ['222', 'IPLC机场推荐', '/articles/iplc/', 'IPLC专线特点与注意'],
  ['223', '专线机场推荐', '/topics/network/', '专业线路专题'],
  ['224', '精品专线机场推荐', '/topics/network/', '精品线路专题'],
  ['225', '国际专线机场', '/topics/network/', '国际跨境专线专题'],
  ['226', '中转机场推荐', '/articles/relay-network/', '中转线路选择标准'],
  ['227', '直连机场推荐', '/articles/direct-network/', '直连线路特点与限制'],
  ['228', 'BGP机场推荐', '/articles/bgp/', 'BGP线路宣传理解'],
  ['229', 'CN2机场推荐', '/articles/cn2/', 'CN2线路特点与识别'],
  ['230', '多线中转机场', '/articles/relay-network/', '多线中转架构分析'],
  ['231', '机场线路对比', '/articles/network-comparison/', '专线中转直连对比'],
  ['232', 'IEPL机场是什么', '/articles/iepl/', 'IEPL概念定义与核查'],
  ['233', 'IPLC机场是什么', '/articles/iplc/', 'IPLC概念定义与注意'],
  ['234', 'IEPL和IPLC区别', '/articles/iepl-vs-iplc/', 'IEPL与IPLC选购对比'],
  ['235', '专线机场和中转机场区别', '/articles/dedicated-vs-relay/', '专线与中转架构差异'],
  ['236', '直连机场和中转机场区别', '/articles/direct-vs-relay/', '直连与中转架构差异'],
  ['237', '机场网络线路怎么选', '/articles/network-comparison/', '按需求选择线路'],
  ['238', '机场线路质量分析', '/articles/route-quality/', '线路质量核查方法'],
  ['239', '机场跨境网络架构', '/articles/network-architecture/', '跨境网络架构基础'],
  ['240', '精品网络线路选购指南', '/articles/network-comparison/', '线路选购指南'],

  // F. VPN严选关键词 (17)
  ['304', '稳定VPN推荐', '/articles/vpn-stability/', 'VPN连接稳定性分析'],
  ['305', '便宜VPN推荐', '/articles/vpn-price-comparison/', 'VPN价格与成本对比'],
  ['306', '高速VPN推荐', '/articles/vpn-performance/', '高速VPN性能需求'],
  ['307', '高端VPN推荐', '/topics/vpn/', 'VPN严选专题'],
  ['308', '靠谱VPN推荐', '/topics/vpn/', 'VPN严选专题'],
  ['309', 'VPN排行榜', '/topics/vpn/', 'VPN严选专题'],
  ['310', 'VPN加速器推荐', '/topics/vpn/', 'VPN严选专题'],
  ['311', 'VPN机场推荐', '/articles/vpn-vs-airport/', 'VPN与机场服务对比'],
  ['312', 'VPN价格对比', '/articles/vpn-price-comparison/', 'VPN长期订阅成本'],
  ['313', 'VPN深度测评', '/articles/vpn-evaluation/', 'VPN测评证据标准'],
  ['314', 'VPN购买指南', '/articles/vpn-selection/', 'VPN选购与隐私风险'],
  ['315', 'VPN使用教程', '/articles/vpn-tutorial/', 'VPN安全配置基础'],
  ['316', 'VPN和机场有什么区别', '/articles/vpn-vs-airport/', '技术架构与服务差异'],
  ['317', 'VPN和机场哪个好', '/articles/vpn-vs-airport/', '适用场景比较'],
  ['318', 'VPN和梯子有什么区别', '/articles/vpn-vs-airport/', '概念辨析与选择'],
  ['319', 'VPN连接稳定性分析', '/articles/vpn-stability/', '稳定性影响因素'],
  ['320', 'VPN服务商选购指南', '/articles/vpn-selection/', '服务商筛选方法'],

  // G. 设备与操作系统关键词 (20)
  ['401', 'Windows机场推荐', '/articles/windows-selection/', 'Windows客户端与兼容性'],
  ['402', 'Windows 11机场推荐', '/articles/windows-selection/', 'Windows 11客户端兼容'],
  ['403', 'Windows 10机场推荐', '/articles/windows-selection/', 'Windows 10客户端兼容'],
  ['404', 'Windows科学上网教程', '/articles/windows-guide/', 'Windows配置教程'],
  ['405', 'Mac机场推荐', '/articles/mac-selection/', 'Mac客户端兼容选择'],
  ['406', 'macOS科学上网教程', '/articles/macos-guide/', 'macOS配置与安全设置'],
  ['407', 'iPhone机场推荐', '/articles/ios-selection/', 'iPhone订阅与客户端'],
  ['408', 'iOS机场推荐', '/articles/ios-selection/', 'iOS客户端兼容指南'],
  ['409', 'iPad机场推荐', '/articles/ios-selection/', 'iPad客户端兼容指南'],
  ['410', '安卓机场推荐', '/articles/android-selection/', 'Android设备支持分析'],
  ['411', 'Android科学上网教程', '/articles/android-guide/', 'Android配置与排查'],
  ['412', '鸿蒙系统机场推荐', '/articles/harmonyos-selection/', 'HarmonyOS兼容指南'],
  ['413', 'Linux机场推荐', '/articles/linux-guide/', 'Linux客户端支持'],
  ['414', 'Ubuntu机场配置教程', '/articles/linux-guide/', 'Ubuntu客户端配置'],
  ['415', '路由器机场推荐', '/articles/router-selection/', '路由器端配置与选择'],
  ['416', 'OpenWrt机场推荐', '/articles/router-selection/', 'OpenWrt方案分析'],
  ['417', '软路由机场推荐', '/articles/router-selection/', '软路由与家庭网络'],
  ['418', 'Apple TV机场推荐', '/articles/tv-selection/', 'Apple TV兼容指南'],
  ['419', 'Google TV机场推荐', '/articles/tv-selection/', 'Google TV兼容指南'],
  ['420', '多设备同时使用机场推荐', '/articles/multi-device/', '多设备连接限制与策略']
];

// Metadata for known URLs
const URL_META = {
  '/': { type: '首页', title: '2026机场严选 - 靠谱机场推荐、品牌信誉与优质机场选购指南', h1: '2026 机场严选', status: '已上线' },
  '/guides/': { type: '核心栏目', title: '机场严选指南：品牌筛选、购买风险与长期使用｜机场严选', h1: '机场选购指南', status: '已上线' },
  '/knowledge/': { type: '核心栏目', title: '机场网络知识：线路架构、速度、延迟与稳定性｜机场严选', h1: '机场网络知识', status: '已上线' },
  '/tutorials/': { type: '核心栏目', title: '机场使用教程与多设备客户端选择指南｜机场严选', h1: '机场使用教程', status: '已上线' },
  '/plans/': { type: '核心栏目', title: '机场套餐分析：价格、流量及长期购买成本｜机场严选', h1: '机场套餐分析', status: '已上线' },
  '/recommend/': { type: '核心栏目', title: '2026优质机场推荐与品牌综合对比｜机场严选', h1: '2026 优质机场推荐与品牌资料对比', status: '已上线' },
  '/airports/': { type: '品牌索引', title: '2026机场品牌资料库与服务商研究｜机场严选', h1: '2026 机场品牌资料库', status: '已上线' },
  '/methodology/': { type: '评价标准', title: '八维严选标准与机场资料评价方法｜机场严选', h1: '机场八维严选标准（SELECT STANDARD 8）', status: '已上线' },
  '/topics/reputation/': { type: '研究专题', title: '机场品牌信誉、口碑与运营可靠性研究｜机场严选', h1: '品牌信誉与运营可靠性研究', status: '已上线' },
  '/topics/performance/': { type: '研究专题', title: '高速机场选购指南与网络性能评估｜机场严选', h1: '高速机场与网络性能专题', status: '已上线' },
  '/topics/network/': { type: '研究专题', title: 'IEPL、IPLC专线机场与精品线路选购指南｜机场严选', h1: 'IEPL / IPLC 与专业线路专题', status: '已上线' },
  '/topics/vpn/': { type: '研究专题', title: '2026 VPN严选：服务商、隐私及选购指南｜机场严选', h1: '2026 VPN 严选专题', status: '已上线' },
  '/topics/devices/': { type: '研究专题', title: 'Windows、macOS、iOS与多设备机场选择指南｜机场严选', h1: '多设备与客户端兼容研究', status: '已上线' },
  '/topics/purchase-risk/': { type: '研究专题', title: '机场购买风险研究中心：运营可靠性、年付风险与服务商检查清单｜机场严选', h1: '机场购买风险研究中心', status: '已上线' }
};

// Check which articles actually exist in src/content/articles
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const existingArticles = fs.existsSync(ARTICLES_DIR)
  ? new Set(fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')))
  : new Set();

const records = RAW_KEYWORDS.map(([id, keyword, url, intent]) => {
  const meta = URL_META[url];
  const isArticle = url.startsWith('/articles/');
  const slug = isArticle ? url.replace('/articles/', '').replace(/\/$/, '') : '';
  const status = meta
    ? meta.status
    : isArticle
      ? (existingArticles.has(slug) ? '已上线' : '规划中（首批30篇完成后扩展）')
      : '已上线';
  const pageType = meta ? meta.type : (isArticle ? '原创文章' : '专题页');
  const title = meta ? meta.title : `${keyword}分析与选购标准｜机场严选`;
  const h1 = meta ? meta.h1 : keyword;

  return {
    id,
    keyword,
    intent,
    url,
    pageType,
    title,
    h1,
    outline: `围绕「${keyword}」提供独立判断标准、证据核查方法、适用场景与购买风险提示`,
    source: '用户135词库 + 18家品牌MD资料 + 独立研究',
    status,
    indexStrategy: 'index,follow'
  };
});

// Write JSON
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'keyword-map.json'), JSON.stringify(records, null, 2), 'utf-8');

// Write Markdown
const mdLines = [
  '# SEO-KEYWORD-MAP（135个原始SEO关键词完整映射）',
  '',
  `> 更新时间：2026-11-27 · 关键词总数：${records.length} · 保留原始编号（含正常编号间隔）`,
  '',
  '| 原始编号 | 原始关键词 | 搜索意图 | 主要目标URL | 页面类型 | SEO Title | H1 | 资料来源 | 内容完成状态 | 索引策略 |',
  '|---|---|---|---|---|---|---|---|---|---|'
];
for (const r of records) {
  mdLines.push(`| ${r.id} | ${r.keyword} | ${r.intent} | \`${r.url}\` | ${r.pageType} | ${r.title} | ${r.h1} | ${r.source} | ${r.status} | ${r.indexStrategy} |`);
}
fs.writeFileSync(path.join(ROOT, 'docs', 'SEO-KEYWORD-MAP.md'), mdLines.join('\n'), 'utf-8');

// Write CSV with UTF-8 BOM for Excel compatibility
const csvEscape = (v) => `"${String(v).replace(/"/g, '""')}"`;
const csvLines = [
  ['原始编号', '原始关键词', '搜索意图', '主要目标URL', '页面类型', 'SEO Title', 'H1', '内容提纲', '资料来源', '内容完成状态', '索引策略'].map(csvEscape).join(',')
];
for (const r of records) {
  csvLines.push([r.id, r.keyword, r.intent, r.url, r.pageType, r.title, r.h1, r.outline, r.source, r.status, r.indexStrategy].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(ROOT, 'docs', 'SEO-KEYWORD-MAP.csv'), '\uFEFF' + csvLines.join('\n'), 'utf-8');

console.log(`Generated keyword map with ${records.length} keywords.`);

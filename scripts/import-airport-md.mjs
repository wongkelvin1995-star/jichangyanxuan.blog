import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MD_DIR = path.join(ROOT, 'content-source', 'airport-brand-md');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'brands.json');

const BRAND_META = [
  { order: 1, editorialRank: '1', slug: 'lingdongyun', name: '灵动云', enName: 'Lingdong Cloud', aliases: ['灵动云', 'Lingdong Cloud', 'lingdongaff'], filePrefix: '01_' },
  { order: 2, editorialRank: '2', slug: 'twilight', name: '暮光加速', enName: 'Twilight', aliases: ['暮光加速', '暮光', 'Twilight', 'twilightaff'], filePrefix: '02_' },
  { order: 3, editorialRank: '3', slug: 'breezenet', name: '微风网络', enName: 'BreezeNet', aliases: ['微风网络', '微风', 'BreezeNet', 'breezenetttt'], filePrefix: '03_' },
  { order: 4, editorialRank: '4', slug: 'flycat', name: '飞猫云', enName: 'FlyCat', aliases: ['飞猫云', '飞猫', 'FlyCat', 'flycatvipaff'], filePrefix: '04_' },
  { order: 5, editorialRank: '5', slug: 'dalaoyun', name: '大佬云', enName: 'Dalaoyun', aliases: ['大佬云', '大佬', 'Dalaoyun', 'dalaoyunaff'], filePrefix: '05_' },
  { order: 6, editorialRank: '6（并列）', slug: 'flyv', name: '飞V', enName: 'FlyV', aliases: ['飞V', 'FlyV', 'flyvaff'], filePrefix: '06_' },
  { order: 7, editorialRank: '6（并列）', slug: 'wavenet', name: '浪网', enName: 'WaveNet', aliases: ['浪网', 'WaveNet', 'wavenetaff'], filePrefix: '07_' },
  { order: 8, editorialRank: '7', slug: 'yinxingren', name: '隐形人', enName: 'Invisible', aliases: ['隐形人', 'Invisible', 'invisibleaff'], filePrefix: '08_' },
  { order: 9, editorialRank: '8', slug: 'laddercloud', name: '梯子云', enName: 'LadderCloud', aliases: ['梯子云', 'LadderCloud', 'ladderaff'], filePrefix: '09_' },
  { order: 10, editorialRank: '9', slug: 'wuyou', name: '无忧连接', enName: 'WorryFree', aliases: ['无忧连接', '无忧链接', '无忧', 'WorryFree', 'worryfreeaff'], filePrefix: '10_' },
  { order: 11, editorialRank: '10', slug: 'firefly', name: 'Firefly', enName: 'Firefly', aliases: ['Firefly', 'fireflyxx', '萤火虫'], filePrefix: '11_' },
  { order: 12, editorialRank: '11', slug: 'globalcloud', name: '全球云', enName: 'GlobalCloud', aliases: ['全球云', 'GlobalCloud', 'quanqiugttt1'], filePrefix: '12_' },
  { order: 13, editorialRank: '12', slug: 'lingmao', name: '灵猫网络', enName: 'Lingmao', aliases: ['灵猫网络', '灵猫', 'Lingmao', 'civetaff'], filePrefix: '13_' },
  { order: 14, editorialRank: '13', slug: 'flashleap', name: '闪跃 FlashLeap', enName: 'FlashLeap', aliases: ['闪跃', 'FlashLeap', '闪跃 FlashLeap', 'flashleapaff'], filePrefix: '14_' },
  { order: 15, editorialRank: '14', slug: 'kuajieyun', name: '跨界云', enName: 'Kuajie Cloud', aliases: ['跨界云', '跨界', 'Kuajie', 'kuajieaff'], filePrefix: '15_' },
  { order: 16, editorialRank: '15', slug: 'sogo', name: 'Sogo云', enName: 'Sogo Cloud', aliases: ['Sogo云', 'Sogo', 'sogotztz2'], filePrefix: '16_' },
  { order: 17, editorialRank: '16', slug: 'u1s1', name: 'U1S1（有一说一）', enName: 'U1S1', aliases: ['U1S1', '有一说一', 'U1S1（有一说一）'], filePrefix: '17_' },
  { order: 18, editorialRank: '17', slug: 'v2cloud', name: '唯兔云（V2云）', enName: 'V2Yun', aliases: ['唯兔云', 'V2云', '唯兔云（V2云）', 'V2Yun', 'v2yunvipaff'], filePrefix: '18_' }
];

function parseSections(mdText) {
  const lines = mdText.split(/\r?\n/);
  const sections = {};
  let currentNum = null;
  let currentTitle = null;
  let buffer = [];

  for (const line of lines) {
    const match = line.match(/^##\s+(\d+)\.\s+(.+)$/);
    if (match) {
      if (currentNum !== null) {
        sections[currentNum] = {
          num: currentNum,
          title: currentTitle,
          content: buffer.join('\n').trim()
        };
      }
      currentNum = match[1].padStart(2, '0');
      currentTitle = match[2].trim();
      buffer = [];
    } else if (currentNum !== null) {
      buffer.push(line);
    }
  }
  if (currentNum !== null) {
    sections[currentNum] = {
      num: currentNum,
      title: currentTitle,
      content: buffer.join('\n').trim()
    };
  }
  return sections;
}

function parsePlanTable(section07Content) {
  if (!section07Content) return [];
  const lines = section07Content.split(/\r?\n/);
  const plans = [];
  let inTable = false;
  for (const line of lines) {
    if (line.trim().startsWith('|套餐|')) {
      inTable = true;
      continue;
    }
    if (inTable && line.trim().startsWith('|---')) {
      continue;
    }
    if (inTable && line.trim().startsWith('|')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells.length >= 6) {
        plans.push({
          name: cells[0],
          price: cells[1],
          cycle: cells[2],
          quota: cells[3],
          monthlyEquivalent: cells[4],
          costPerGb: cells[5]
        });
      }
    } else if (inTable && !line.trim().startsWith('|')) {
      break;
    }
  }
  return plans;
}

function extractAffLink(section06Content) {
  if (!section06Content) return '';
  const codeMatch = section06Content.match(/原始链接：`([^`]+)`/);
  if (codeMatch) return codeMatch[1].trim();
  const mdLinkMatch = section06Content.match(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/);
  if (mdLinkMatch) return mdLinkMatch[1].trim();
  return '';
}

function extractPromoCode(section24Content) {
  if (!section24Content) return '';
  const m = section24Content.match(/活动标识：`([^`]+)`|优惠码[：:]\s*`([^`]+)`|`([A-Za-z0-9_-]{3,20})`/);
  return m ? (m[1] || m[2] || m[3] || '').trim() : '';
}

function extractDomain(section05Content, affLink) {
  if (section05Content) {
    const m = section05Content.match(/域名：`([^`]+)`/);
    if (m) return m[1].trim();
  }
  if (affLink) {
    try {
      return new URL(affLink).hostname;
    } catch {
      return '';
    }
  }
  return '';
}

function extractSummary(section02Content) {
  if (!section02Content) return '';
  const firstPara = section02Content.split(/\n\n/)[0] || section02Content;
  return firstPara.replace(/\s+/g, ' ').trim();
}

function clampText(text, maxLen = 115) {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1) + '…';
}

function extractCoreFeatures(sections) {
  const route = (sections['12']?.content || '').split(/[。！？\n]/)[0] || '';
  const adv = (sections['25']?.content || '').split(/[。！？\n]/)[0] || '';
  const parts = [];
  if (route && !route.includes('未取得')) parts.push(route.replace(/为外部资料所列线路/g, '').trim());
  if (adv) parts.push(adv.replace(/^已发现的产品结构优势是\s*/, '').trim());
  return clampText(parts.join('；') || '含公开历史套餐记录，支持按周期或流量分层选择', 85);
}

function extractSuitableFor(sections) {
  const s27 = (sections['27']?.content || '').replace(/以上为条件式建议。?/g, '').trim();
  return clampText(s27 || '建议结合月付试错与自身终端兼容性后按需选择', 75);
}

const files = fs.readdirSync(MD_DIR);
const brands = [];

for (const meta of BRAND_META) {
  const filename = files.find((f) => f.startsWith(meta.filePrefix) && f.endsWith('.md'));
  if (!filename) {
    console.warn(`Missing MD for ${meta.name}`);
    continue;
  }
  const fullPath = path.join(MD_DIR, filename);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  const sections = parseSections(raw);
  const affLink = extractAffLink(sections['06']?.content);
  const plans = parsePlanTable(sections['07']?.content);
  const promoCode = extractPromoCode(sections['24']?.content);
  const domain = extractDomain(sections['05']?.content, affLink);
  const summary = extractSummary(sections['02']?.content);

  // Build 28-chapter structure mapped cleanly from the 36-chapter source MD
  const chapters = [
    { id: '01', title: '品牌名称及别名', content: sections['01']?.content || '' },
    { id: '02', title: '品牌介绍', content: sections['02']?.content || '' },
    { id: '03', title: '品牌市场定位', content: sections['03']?.content || '' },
    { id: '04', title: '品牌运营历史', content: sections['04']?.content || '' },
    { id: '05', title: '运营信息透明度', content: sections['04']?.content ? `公开资料可见性说明：${sections['05']?.content || ''}` : '' },
    { id: '06', title: '品牌信誉资料', content: sections['29']?.content || '' },
    { id: '07', title: '官网及专属推广入口', content: sections['06']?.content || '' },
    { id: '08', title: '全部真实套餐价格', content: sections['07']?.content || '' },
    { id: '09', title: '套餐付款周期', content: sections['08']?.content || '' },
    { id: '10', title: '套餐流量额度', content: sections['09']?.content || '' },
    { id: '11', title: '流量重置及有效期', content: sections['08']?.content || '' },
    { id: '12', title: '套餐实际价值分析', content: sections['10']?.content || '' },
    { id: '13', title: '网络线路架构', content: [sections['12']?.content, sections['13']?.content].filter(Boolean).join('\n\n') },
    { id: '14', title: '全球节点覆盖', content: sections['11']?.content || '' },
    { id: '15', title: '网络性能资料', content: [sections['14']?.content, sections['15']?.content].filter(Boolean).join('\n\n') },
    { id: '16', title: '流媒体支持情况', content: sections['16']?.content || '' },
    { id: '17', title: 'AI工具支持情况', content: sections['17']?.content || '' },
    { id: '18', title: '客户端兼容性', content: [sections['19']?.content, sections['20']?.content].filter(Boolean).join('\n\n') },
    { id: '19', title: '第三方订阅政策', content: sections['21']?.content || '' },
    { id: '20', title: '多设备使用限制', content: sections['22']?.content || '' },
    { id: '21', title: '隐私保护政策', content: '本轮未从公开可读页面取得完整隐私政策原文。购买前建议核查服务商是否明确说明连接日志、流量元数据保存周期与账号注销规则，不以未核实的“零日志”宣传作为唯一依据。' },
    { id: '22', title: '客服与售后服务', content: sections['31']?.content || '' },
    { id: '23', title: '退款及升级政策', content: [sections['23']?.content, sections['30']?.content].filter(Boolean).join('\n\n') },
    { id: '24', title: '有依据的品牌优势', content: sections['25']?.content || '' },
    { id: '25', title: '已知品牌不足及限制', content: sections['26']?.content || '' },
    { id: '26', title: '长期购买建议', content: [sections['27']?.content, sections['28']?.content, sections['32']?.content].filter(Boolean).join('\n\n') },
    { id: '27', title: '品牌常见问题', content: sections['24']?.content ? `**优惠码与活动说明：** ${sections['24'].content}` : '购买前请核对当期结算页价格、流量重置口径与退款条款。' },
    { id: '28', title: '资料来源与核验日期', content: `资料档案：\`${filename}\`；检索整理日期：2026-11-27。所有价目与节点记录均为公开历史资料参考，并非当前商家后台确认价，亦不代表本站独立实测结论。` }
  ];

  // Determine starting monthly price for display
  const monthlyPlans = plans.filter((p) => p.cycle.includes('月'));
  const entryPlan = monthlyPlans[0] || plans[0];
  const entryPrice = entryPlan?.price || '待核实';
  const entryQuota = entryPlan?.quota || '见套餐表';
  const entryCycle = entryPlan?.cycle || '周期付';
  const cardSummary = clampText(summary, 115);
  const coreFeatures = extractCoreFeatures(sections);
  const suitableFor = extractSuitableFor(sections);

  brands.push({
    order: meta.order,
    editorialRank: meta.editorialRank,
    slug: meta.slug,
    name: meta.name,
    enName: meta.enName,
    aliases: meta.aliases,
    sourceFile: filename,
    verifiedDate: '2026-11-27',
    domain,
    affLink,
    promoCode,
    entryPrice,
    entryQuota,
    entryCycle,
    planCount: plans.length,
    summary,
    cardSummary,
    coreFeatures,
    suitableFor,
    plans,
    chapters,
    evidenceStatus: '公开历史资料参考（未做独立实测）'
  });
}

fs.writeFileSync(OUT_FILE, JSON.stringify(brands, null, 2), 'utf-8');
console.log(`Generated ${brands.length} brands into ${OUT_FILE}`);

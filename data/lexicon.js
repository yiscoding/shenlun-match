// ============================================================
// 申论短语 · 动宾搭配词库
// 每一条：动词(verb) + 宾语短语(object)，配对后组成规范表达
// 分类 category：根基类 / 效能类 / 发展类 / 治理类 / 生态类 / 民生类 ...
// ============================================================

const LEXICON = [
  // ---------- 根基类（筑牢/夯实/稳固/守住/兜牢/托住） ----------
  { verb: "筑牢", object: "……的根基", full: "筑牢……的根基", cat: "根基" },
  { verb: "筑牢", object: "……的底座", full: "筑牢……的底座", cat: "根基" },
  { verb: "筑牢", object: "……的底盘", full: "筑牢……的底盘", cat: "根基" },
  { verb: "筑牢", object: "……的安全屏障", full: "筑牢……的安全屏障", cat: "根基" },
  { verb: "夯实", object: "……的现实基础", full: "夯实……的现实基础", cat: "根基" },
  { verb: "夯实", object: "……的生存根基", full: "夯实……的生存根基", cat: "根基" },
  { verb: "稳固", object: "……的基本盘", full: "稳固……的基本盘", cat: "根基" },
  { verb: "守住", object: "……的安全底线", full: "守住……的安全底线", cat: "根基" },
  { verb: "兜牢", object: "……的民生底线", full: "兜牢……的民生底线", cat: "根基" },
  { verb: "托住", object: "……的基本盘", full: "托住……的基本盘", cat: "根基" },

  // ---------- 效能类（释放/降低/激活/盘活/打通/提升/压缩/撬动） ----------
  { verb: "释放", object: "……的发展效能", full: "释放……的发展效能", cat: "效能" },
  { verb: "释放", object: "……的内在效能", full: "释放……的内在效能", cat: "效能" },
  { verb: "释放", object: "……的运行效能", full: "释放……的运行效能", cat: "效能" },
  { verb: "降低", object: "……的综合成本", full: "降低……的综合成本", cat: "效能" },
  { verb: "激活", object: "……的内生活力", full: "激活……的内生活力", cat: "效能" },
  { verb: "盘活", object: "……的资源禀赋", full: "盘活……的资源禀赋", cat: "效能" },
  { verb: "打通", object: "……的流动通道", full: "打通……的流动通道", cat: "效能" },
  { verb: "提升", object: "……的运行效率", full: "提升……的运行效率", cat: "效能" },
  { verb: "压缩", object: "……的转化周期", full: "压缩……的转化周期", cat: "效能" },
  { verb: "撬动", object: "……的增长动能", full: "撬动……的增长动能", cat: "效能" },

  // ---------- 发展类（打开/拓展/抬升/构筑/抢占/拓宽/培育/锻造/催生） ----------
  { verb: "打开", object: "……的上升空间", full: "打开……的上升空间", cat: "发展" },
  { verb: "拓展", object: "……的发展格局", full: "拓展……的发展格局", cat: "发展" },
  { verb: "抬升", object: "……的发展上限", full: "抬升……的发展上限", cat: "发展" },
  { verb: "构筑", object: "……的竞争优势", full: "构筑……的竞争优势", cat: "发展" },
  { verb: "抢占", object: "……的战略制高点", full: "抢占……的战略制高点", cat: "发展" },
  { verb: "拓宽", object: "……的战略纵深", full: "拓宽……的战略纵深", cat: "发展" },
  { verb: "培育", object: "……的造血能力", full: "培育……的造血能力", cat: "发展" },
  { verb: "锻造", object: "……的硬核实力", full: "锻造……的硬核实力", cat: "发展" },
  { verb: "催生", object: "……的新动能", full: "催生……的新动能", cat: "发展" },
  { verb: "催生", object: "……的新业态", full: "催生……的新业态", cat: "发展" },

  // ---------- 治理类（健全/完善/优化/深化/压实/细化/强化/织密） ----------
  { verb: "健全", object: "……的制度体系", full: "健全……的制度体系", cat: "治理" },
  { verb: "完善", object: "……的体制机制", full: "完善……的体制机制", cat: "治理" },
  { verb: "优化", object: "……的营商环境", full: "优化……的营商环境", cat: "治理" },
  { verb: "优化", object: "……的空间布局", full: "优化……的空间布局", cat: "治理" },
  { verb: "深化", object: "……的改革举措", full: "深化……的改革举措", cat: "治理" },
  { verb: "压实", object: "……的主体责任", full: "压实……的主体责任", cat: "治理" },
  { verb: "细化", object: "……的政策举措", full: "细化……的政策举措", cat: "治理" },
  { verb: "强化", object: "……的监管力度", full: "强化……的监管力度", cat: "治理" },
  { verb: "织密", object: "……的保障网络", full: "织密……的保障网络", cat: "治理" },
  { verb: "构建", object: "……的长效机制", full: "构建……的长效机制", cat: "治理" },

  // ---------- 生态类（践行/守护/厚植/涵养/筑牢·生态/擦亮） ----------
  { verb: "践行", object: "……的发展理念", full: "践行……的发展理念", cat: "生态" },
  { verb: "守护", object: "……的绿水青山", full: "守护……的绿水青山", cat: "生态" },
  { verb: "厚植", object: "……的生态底色", full: "厚植……的生态底色", cat: "生态" },
  { verb: "涵养", object: "……的生态本底", full: "涵养……的生态本底", cat: "生态" },
  { verb: "擦亮", object: "……的生态名片", full: "擦亮……的生态名片", cat: "生态" },
  { verb: "守护", object: "……的共同家园", full: "守护……的共同家园", cat: "生态" },

  // ---------- 民生类（增进/保障/改善/补齐/兜住·民生/回应） ----------
  { verb: "增进", object: "……的民生福祉", full: "增进……的民生福祉", cat: "民生" },
  { verb: "保障", object: "……的基本生活", full: "保障……的基本生活", cat: "民生" },
  { verb: "改善", object: "……的生活品质", full: "改善……的生活品质", cat: "民生" },
  { verb: "补齐", object: "……的民生短板", full: "补齐……的民生短板", cat: "民生" },
  { verb: "回应", object: "……的急难愁盼", full: "回应……的急难愁盼", cat: "民生" },
  { verb: "增强", object: "……的获得感", full: "增强……的获得感", cat: "民生" },
  { verb: "提升", object: "……的幸福感", full: "提升……的幸福感", cat: "民生" },
  { verb: "增强", object: "……的安全感", full: "增强……的安全感", cat: "民生" },

  // ---------- 人才/创新类（激发/汇聚/培养/搭建/营造/厚植·人才） ----------
  { verb: "激发", object: "……的创新活力", full: "激发……的创新活力", cat: "创新" },
  { verb: "汇聚", object: "……的创新资源", full: "汇聚……的创新资源", cat: "创新" },
  { verb: "培养", object: "……的拔尖人才", full: "培养……的拔尖人才", cat: "创新" },
  { verb: "搭建", object: "……的转化平台", full: "搭建……的转化平台", cat: "创新" },
  { verb: "营造", object: "……的创新生态", full: "营造……的创新生态", cat: "创新" },
  { verb: "厚植", object: "……的人才沃土", full: "厚植……的人才沃土", cat: "创新" },
  { verb: "攻克", object: "……的核心技术", full: "攻克……的核心技术", cat: "创新" },
  { verb: "突破", object: "……的卡脖子难题", full: "突破……的卡脖子难题", cat: "创新" },

  // ---------- 精神/文化类（传承/弘扬/赓续/讲好/坚定/凝聚） ----------
  { verb: "传承", object: "……的优秀文化", full: "传承……的优秀文化", cat: "文化" },
  { verb: "弘扬", object: "……的时代精神", full: "弘扬……的时代精神", cat: "文化" },
  { verb: "赓续", object: "……的红色血脉", full: "赓续……的红色血脉", cat: "文化" },
  { verb: "讲好", object: "……的中国故事", full: "讲好……的中国故事", cat: "文化" },
  { verb: "坚定", object: "……的文化自信", full: "坚定……的文化自信", cat: "文化" },
  { verb: "凝聚", object: "……的精神力量", full: "凝聚……的精神力量", cat: "文化" },
  { verb: "绘就", object: "……的宏伟蓝图", full: "绘就……的宏伟蓝图", cat: "文化" },
  { verb: "书写", object: "……的时代华章", full: "书写……的时代华章", cat: "文化" },
];

// 每个动词的唯一正确宾语（用于判定配对是否正确）
// 注意：同一动词可能对应多个宾语（如"筑牢根基/底座/底盘/屏障"），
// 因此用"动词+宾语"全串做唯一键判定。
const PAIR_KEY = (verb, obj) => `${verb}||${obj}`;

function isValidPair(verb, obj) {
  return LEXICON.some(item => item.verb === verb && item.object === obj);
}

function getFull(verb, obj) {
  const hit = LEXICON.find(item => item.verb === verb && item.object === obj);
  return hit ? hit.full : null;
}

// 取一组题目：每个动词 + 一个正确宾语 + 若干干扰宾语
function buildRound(count = 6, seedVerbs = null) {
  // 打乱
  const shuffled = [...LEXICON].sort(() => Math.random() - 0.5);
  // 优先取不同的动词，保证题目多样性
  const usedVerbs = new Set();
  const picked = [];
  for (const item of shuffled) {
    if (picked.length >= count) break;
    if (!usedVerbs.has(item.verb)) {
      usedVerbs.add(item.verb);
      picked.push(item);
    }
  }
  // 如果动词不够，补充
  for (const item of shuffled) {
    if (picked.length >= count) break;
    if (!picked.includes(item)) picked.push(item);
  }

  const verbs = picked.map(p => p.verb);
  const correctObjs = picked.map(p => p.object);

  // 干扰项：从其他 item 的 object 里取
  const distractorPool = LEXICON.filter(i => !correctObjs.includes(i.object))
    .map(i => i.object);
  // 去重
  const uniqueDistractors = [...new Set(distractorPool)].sort(() => Math.random() - 0.5);

  // 每个正确宾语配 3 个干扰，组成宾语选项
  const objOptions = correctObjs.map(correct => {
    const distractors = uniqueDistractors
      .filter(d => d !== correct)
      .slice(0, 3);
    return [correct, ...distractors].sort(() => Math.random() - 0.5);
  });

  return { verbs, correctObjs, objOptions };
}

// 导出（CommonJS 兼容 node 脚本，浏览器直接挂 window）
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LEXICON, isValidPair, getFull, buildRound, PAIR_KEY };
}

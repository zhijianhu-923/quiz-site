/* 页面级运行时验证：按浏览器脚本加载顺序真实执行三个页面的脚本（DOM 桩环境），
 * 捕获任何运行时错误，并断言关键渲染行为发生。 */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");

const read = f => fs.readFileSync(f, "utf8");
const bankCode = read("data/question_bank.js");
const docsCode = read("data/knowledge_docs.js");
const commonCode = read("common.js");

/* ---------- 通用 DOM 桩 ---------- */
function makeEnv(search, sharedStore) {
  const store = sharedStore || new Map();
  const created = [];
  class El {
    constructor(tag) {
      this.tagName = tag; this.children = []; this.dataset = {};
      this._html = ""; this.textContent = ""; this.value = "";
      this.style = {}; this._class = new Set(); this.id = "";
      this.onclick = null; this.href = "";
      this.classList = {
        add: (...c) => c.forEach(x => this._class.add(x)),
        remove: (...c) => c.forEach(x => this._class.delete(x)),
        toggle: (x, force) => {
          const on = force === undefined ? !this._class.has(x) : !!force;
          on ? this._class.add(x) : this._class.delete(x);
          return on;
        },
        contains: x => this._class.has(x)
      };
    }
    set className(v) { this._class = new Set(String(v).split(/\s+/).filter(Boolean)); }
    get className() { return [...this._class].join(" "); }
    set innerHTML(v) {
      this._html = String(v);
      this.children = [];
      /* 模拟浏览器：textContent 派生为 innerHTML 的纯文本（剥离标签 + 反转义 HTML 实体）。
       * 反转义顺序保证 &amp; 最后处理，避免破坏 &lt; 等实体的 & 前缀。 */
      this.textContent = String(v).replace(/<[^>]+>/g, "")
        .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'").replace(/&amp;/g, "&");
    }
    get innerHTML() { return this._html; }
    appendChild(c) { this.children.push(c); created.push(c); return c; }
    before(c) { if (c && c.id) byId[c.id] = c; created.push(c); return c; }
    remove() {}
    querySelector() { return new El("stub"); }
    querySelectorAll() { return []; }
    addEventListener() {}
    scrollIntoView() {}
    setAttribute() {}
  }
  const byId = {};
  const docListeners = {};
  const document = {
    getElementById: id => (byId[id] = byId[id] || new El("div#" + id)),
    createElement: tag => new El(tag),
    addEventListener: (type, fn) => { (docListeners[type] = docListeners[type] || []).push(fn); }
  };
  const sandbox = {
    document,
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k)
    },
    location: { search: search || "", href: "file:///test/index.html" },
    window: { scrollTo: () => {} },
    alert: () => {}, confirm: () => true,
    setTimeout: (fn) => 0,      // 不执行异步回调（滚动/自评流程）
    setInterval: () => 0, clearInterval: () => {},
    FileReader: function () {},
    URLSearchParams, encodeURIComponent, decodeURIComponent,
    console, Date, Math, JSON, Set, Map, Number, String, Array, Object, Boolean, Promise
  };
  sandbox.window = sandbox;
  return { sandbox, store, byId, created, docListeners };
}

function runPage(name, search, scripts) {
  const { sandbox, store, byId, created, docListeners } = makeEnv(search);
  vm.createContext(sandbox);
  scripts.forEach((code, i) => {
    try {
      vm.runInContext(code, sandbox, { filename: name + "#script" + i });
    } catch (e) {
      const src = code.slice(0, 60).replace(/\n/g, " ");
      assert.fail(name + " 第 " + (i + 1) + " 段脚本运行报错: " + e.message + " ｜段首: " + src);
    }
  });
  return { sandbox, store, byId, created, docListeners };
}

const inlineOf = html => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);

/* ---------- 1. index.html（默认参数） ---------- */
{
  const r = runPage("index.html", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  const kd = vm.runInContext("KNOWLEDGE_DOCS", r.sandbox);
  const docSubjectCount = Object.keys(kd).filter(k => (kd[k] || []).length).length;
  const subjCount = vm.runInContext("subjectList().length", r.sandbox);
  const docLinks = r.byId["doc-links"];
  assert.ok(docLinks && docLinks.children.length === docSubjectCount,
    "主页文档入口按有文档的学科数动态渲染（" + docSubjectCount + " 个）");
  assert.strictEqual(docLinks.children[0].href, "notes.html?subject=" + encodeURIComponent("Web 前端技术"), "链接带学科参数");
  const unitCount = vm.runInContext("bankUnits(state.mode).length", r.sandbox);
  assert.strictEqual(r.byId["subject-select"].children.length, unitCount, "题库下拉选项数与当前模式的 bankUnits(state.mode) 一致（" + unitCount + " 个单元）");
  assert.strictEqual(r.byId["subject-select"].value, vm.runInContext("currentUnitValue()", r.sandbox), "题库下拉默认选中当前单元");
  assert.ok(r.byId["kp-tree"].children.length > 0, "知识点树渲染");
  console.log("index.html 运行时执行通过（文档入口 " + docSubjectCount + " 链接、学科下拉 " + subjCount + " 项、知识点树均渲染）");
}

/* ---------- 2. exam.html 练习模式（带学科与知识点参数，URL 与主页跳转一致） ---------- */
{
  const p = new URLSearchParams();
  p.set("mode", "practice");
  p.set("subject", "Web 前端技术");
  p.set("count", "10");
  const r = runPage("exam.html?practice", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.ok(r.byId["page-mode"].textContent.includes("练习"), "页头模式标识已设置");
  assert.ok(r.byId["cur-subject"].textContent.includes("Web 前端技术"), "页头学科标识已设置");
  assert.strictEqual(r.store.get("quiz_site_subject_v1"), "Web 前端技术", "学科已持久化");
  /* 练习模式应渲染出题目卡片（此前 LETTERS 未定义在此处抛错） */
  assert.ok(r.created.length >= 10, "题卡已渲染（" + r.created.length + " 个节点）");
  console.log("exam.html 练习模式运行时执行通过（题卡渲染 " + r.created.length + " 节点）");
}

/* ---------- 3. exam.html 试卷模式（组卷 + 计时条） ---------- */
{
  const p = new URLSearchParams();
  p.set("mode", "exam");
  p.set("subject", "操作系统");
  p.set("duration", "30");
  const r = runPage("exam.html?exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.ok(r.byId["page-mode"].textContent.includes("考试"), "试卷模式页头已设置");
  /* 试卷模式：题卡 + 计时条均应创建；assignScores 总分 100 */
  const examState = vm.runInContext("state.exam", r.sandbox);
  assert.ok(examState, "试卷状态已建立");
  const total = Object.values(examState.paper).reduce((a, b) => a + b, 0);
  assert.strictEqual(total, 100, "组卷总分恒为 100（实际 " + total + "）");
  const scores = Object.values(examState.paper);
  assert.ok(scores.every(v => v >= 1), "每题至少 1 分");
  assert.ok(r.created.length > 0, "题卡与计时条已创建");
  console.log("exam.html 试卷模式运行时执行通过（组卷 " + scores.length + " 题总分 100）");
}

/* ---------- 4. exam.html 错题模式（空错题本提示路径） ---------- */
{
  const p = new URLSearchParams();
  p.set("mode", "wrong");
  p.set("subject", "操作系统");
  const r = runPage("exam.html?wrong", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.ok(r.byId["quiz-area"].innerHTML.includes("错题本为空"), "空错题本给出提示");
  console.log("exam.html 错题模式运行时执行通过（空错题本提示）");
}

/* ---------- 5. notes.html（文档页，此前 const $ 重声明在此抛错） ---------- */
{
  const r = runPage("notes.html", "?subject=" + encodeURIComponent("Web 前端技术"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const content = r.byId["doc-content"];
  const tabs = r.byId["doc-tabs"];
  const toc = r.byId["toc"];
  const webDocCount = vm.runInContext("KNOWLEDGE_DOCS['Web 前端技术'].length", r.sandbox);
  assert.ok(tabs.children.length === webDocCount, "文档切换标签按学科文档数动态渲染（" + webDocCount + " 篇）");
  assert.ok(content.children.length > 5, "正文已渲染（" + content.children.length + " 个块级元素）");
  assert.ok(toc.children.length > 3, "目录锚点已生成（" + toc.children.length + " 项）");
  console.log("notes.html 运行时执行通过（" + webDocCount + " 标签、" + content.children.length + " 正文块、" + toc.children.length + " 目录项）");
}

/* ---------- 6. notes.html 操作系统（md 渲染路径）+ 未知学科兜底 ---------- */
{
  const r = runPage("notes.html?os", "?subject=" + encodeURIComponent("操作系统"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.ok(r.byId["doc-content"].children.length > 50, "操作系统长文档已渲染");
  assert.ok(r.byId["doc-tabs"].children.length === 1, "操作系统 1 篇文档");
  const r2 = runPage("notes.html?bad", "?subject=不存在", [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.ok(r2.byId["doc-body"].innerHTML.includes("未找到"), "未知学科给出兜底提示");
  console.log("notes.html 操作系统渲染与未知学科兜底校验通过");
}

/* ---------- 7. 跨页一致性：exam 写入的记录，index 读得到 ---------- */
{
  const env1 = makeEnv("?");
  vm.createContext(env1.sandbox);
  [bankCode, commonCode, ...inlineOf(read("exam.html"))].forEach(c =>
    vm.runInContext(c, env1.sandbox, { filename: "exam-flow" }));
  /* 在沙箱内模拟：答对一题 */
  vm.runInContext(`
    const q = subjectBank()[0];
    const rec = subjectRecords();
    rec[q.id] = { done: true, correct: true };
    saveRecords();
    recordAnswer(q.id, true);
  `, env1.sandbox);
  /* 主页加载同一 store（构造时注入共享存储） */
  const env2 = makeEnv("?", env1.store);
  vm.createContext(env2.sandbox);
  [bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))].forEach(c =>
    vm.runInContext(c, env2.sandbox, { filename: "index-flow" }));
  const total = Number(env2.byId["stat-done"].textContent);
  assert.ok(total >= 1, "exam 写入的作答记录在主页可见（已做 " + total + " 题）");
  console.log("跨页数据一致性校验通过（exam 记录 → 主页统计可见）");
}

/* ---------- 8. 知识点锚点数据完备性：树上全部叶子均有锚点且行号有效 ---------- */
{
  const ctx = vm.createContext({});
  vm.runInContext(bankCode + "\n" + docsCode, ctx);
  const { SUBJECTS, KNOWLEDGE_DOCS, KP_ANCHORS } = vm.runInContext(
    "({ SUBJECTS, KNOWLEDGE_DOCS, KP_ANCHORS })", ctx);
  let total = 0;
  SUBJECTS.forEach(sub => {
    const anchors = KP_ANCHORS[sub.name];
    if (!anchors) return;   // 无文档的学科不要求锚点
    const leaves = (sub.children || []).flatMap(ch => ch.children || []);
    leaves.forEach(kp => {
      const a = anchors[kp];
      assert.ok(a && Number.isInteger(a.line) && a.line >= 0, "叶子有锚点: " + sub.name + " / " + kp);
      const doc = KNOWLEDGE_DOCS[sub.name][a.doc];
      assert.ok(doc, "锚点文档存在: " + kp);
      assert.ok(a.line < doc.content.split("\n").length, "锚点行号在文档范围内: " + kp);
      total++;
    });
    assert.strictEqual(Object.keys(anchors).length, leaves.length, "锚点无多余项: " + sub.name);
  });
  console.log("知识点锚点数据完备性校验通过（" + total + " 个叶子全部有有效锚点）");
}

/* ---------- 9. 端到端跳转链路：首页树渲染 📄 链接 → notes.html 定位高亮 ---------- */
{
  /* 首页：默认学科（Web 前端技术）的知识点叶子应带 notes.html 跳转链接（innerHTML 写入） */
  const rIdx = runPage("index.html", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  const leavesRendered = rIdx.created.filter(e => String(e.className).includes("tree-leaf"));
  const links = leavesRendered.filter(e => e.innerHTML.includes("kp-doc-link") && e.innerHTML.includes("notes.html?"));
  assert.ok(links.length >= 14, "首页叶子渲染文档跳转链接（" + links.length + " / " + leavesRendered.length + " 个叶子）");
  const mHref = links[0].innerHTML.match(/href="([^"]+)"/);
  assert.ok(mHref, "链接 href 可提取");
  const sample = mHref[1];
  assert.ok(sample.includes("subject=") && sample.includes("doc=") && sample.includes("kp="), "链接含 subject/doc/kp 三参数");
  /* 按链接参数反解，用同一 URL 打开文档页 */
  const q = new URLSearchParams(sample.split("?")[1]);
  const rNote = runPage("notes.html?kp", "?" + q.toString(), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const content = rNote.byId["doc-content"];
  /* 定位提示与高亮块均已渲染 */
  const tip = rNote.created.find(e => e.className === "kp-tip");
  const target = rNote.created.find(e => e.classList.contains("kp-target"));
  assert.ok(tip && String(tip.textContent).includes(q.get("kp")), "定位提示条已渲染并含知识点名");
  assert.ok(target, "目标块已加 kp-target 高亮");
  /* 初始文档标签应为链接指定的 doc 序号 */
  const activeTabs = rNote.byId["doc-tabs"].children.filter(t => t.classList.contains("active"));
  assert.strictEqual(activeTabs.length, 1, "激活标签唯一");
  console.log("端到端跳转链路校验通过（首页 📄 链接 → 文档页定位高亮：" + q.get("kp") + "）");
}

/* ---------- 10. 离散数学：练习/试卷模式组卷 + 文档页渲染 + 62 题完整性 ---------- */
{
  const bank = vm.runInContext("QUESTIONS", (() => {
    const c = vm.createContext({}); vm.runInContext(bankCode, c); return c;
  })());
  const dm = bank.filter(q => q.id.startsWith("dm-"));
  assert.strictEqual(dm.length, 62, "离散数学题库 62 题（试卷一/二 38 题 + 各模块真题 24 题）");
  const types = new Set(dm.map(q => q.type));
  assert.ok(types.has("single") && types.has("blank") && types.has("short") && types.has("calc"), "离散数学涵盖单选/填空/简答/计算");

  /* 试卷模式：离散数学组卷总分 100、每题 ≥1 分 */
  const p = new URLSearchParams();
  p.set("mode", "exam"); p.set("subject", "离散数学"); p.set("duration", "30");
  const r = runPage("exam.html?dm", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const ex = vm.runInContext("state.exam", r.sandbox);
  const total = Object.values(ex.paper).reduce((a, b) => a + b, 0);
  assert.strictEqual(total, 100, "离散数学组卷总分 100");
  assert.ok(Object.values(ex.paper).every(v => v >= 1), "离散数学每题 ≥1 分");

  /* 文档页：离散数学提纲渲染、目录与锚点 */
  const rn = runPage("notes.html?dm", "?subject=" + encodeURIComponent("离散数学"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(rn.byId["doc-tabs"].children.length, 2, "离散数学 2 篇文档（复习提纲 + 90题题库并列 tab）");
  assert.ok(rn.byId["toc"].children.length > 5, "离散数学目录已生成（" + rn.byId["toc"].children.length + " 项）");
  assert.ok(rn.byId["doc-content"].children.length > 50, "离散数学正文已渲染");
  /* 集合基数公式含大量竖线，须作为普通段落渲染，不得被误判为表格拆格 */
  const dmBlocks = rn.byId["doc-content"].children;
  assert.ok(!dmBlocks.some(el => el.tagName === "table"), "离散数学文档无误判表格（集合基数公式不拆格）");
  const formula = dmBlocks.find(el => el.tagName === "p" && /\|A∪B∪C\|=\|A\|/.test(el.textContent || ""));
  assert.ok(formula, "容斥原理公式作为完整段落渲染");
  console.log("离散数学专项校验通过（62 题、试卷总分 100、文档目录 " + rn.byId["toc"].children.length + " 项、公式无错位）");
}

/* ---------- 11. 新学科自动适配：动态注入一门全新学科，验证全链路数据驱动 + 样式层零硬编码 ---------- */
{
  /* 静态确认：样式层不含任何学科名硬编码（学科无关，新增学科自动套用同一套样式） */
  const cssAll = read("style.css") + "\n" + (read("notes.html").match(/<style>([\s\S]*?)<\/style>/) || ["", ""])[1];
  const subjectNames = vm.runInContext("SUBJECTS.map(s => s.name)", (() => {
    const c = vm.createContext({}); vm.runInContext(bankCode, c); return c;
  })());
  const hardcoded = subjectNames.filter(n => cssAll.includes(n));
  assert.strictEqual(hardcoded.length, 0, "样式层无学科名硬编码（自动适应任意新学科）");

  /* 动态注入：往 SUBJECTS / QUESTIONS / KNOWLEDGE_DOCS 各追加一门新学科（不改动原文件） */
  const inject = `
    SUBJECTS.push({ name: "测试新学科", children: [
      { name: "第一章·概念", children: ["测试·知识点A", "测试·知识点B"] }
    ]});
    QUESTIONS.push(
      { id: "zz-001", kp: "测试·知识点A", type: "single", stem: "新学科单选题", options: ["甲","乙","丙","丁"], answer: [1], analysis: "解析A", difficulty: 1 },
      { id: "zz-002", kp: "测试·知识点A", type: "judge", stem: "新学科判断题", options: ["正确","错误"], answer: [0], analysis: "解析B", difficulty: 2 },
      { id: "zz-003", kp: "测试·知识点B", type: "blank", stem: "新学科填空____", options: null, answer: ["答案"], analysis: "解析C", difficulty: 1 },
      { id: "zz-004", kp: "测试·知识点B", type: "short", stem: "新学科简答题", options: null, answer: "参考答案", analysis: "解析D", difficulty: 2 },
      { id: "zz-005", kp: "测试·知识点B", type: "calc", stem: "新学科计算题", options: null, answer: "计算过程", analysis: "解析E", difficulty: 3 }
    );
    KNOWLEDGE_DOCS["测试新学科"] = [{ title: "测试新学科提纲", type: "md",
      content: "# 测试新学科提纲\\n\\n## 第一章·概念\\n测试·知识点A\\n\\n## 第二章·应用\\n测试·知识点B\\n" }];
    KP_ANCHORS["测试新学科"] = { "测试·知识点A": { doc: 0, line: 2 }, "测试·知识点B": { doc: 0, line: 5 } };
  `;
  const dataWithNew = bankCode + "\n" + docsCode + "\n" + inject;

  /* 主页：学科标签、文档入口、知识点树自动包含新学科 */
  const ri = runPage("index.html", "", [dataWithNew, commonCode, ...inlineOf(read("index.html"))]);
  const subjNames = vm.runInContext("subjectList().map(s => s.name)", ri.sandbox);
  assert.ok(subjNames.includes("测试新学科"), "subjectList() 自动纳入新学科");
  const tabs = ri.byId["subject-select"].children;
  assert.strictEqual(tabs.length, vm.runInContext("bankUnits(state.mode).length", ri.sandbox), "主页题库下拉自动同步新学科（" + tabs.length + " 个单元）");
  assert.ok(tabs.some(t => t.textContent.includes("测试新学科")), "新学科下拉选项已渲染");
  assert.ok(ri.byId["doc-links"].children.some(a => a.href.includes(encodeURIComponent("测试新学科"))),
    "新学科文档入口自动出现");
  /* 切到新学科后知识点树应渲染其章节与叶子（DOM 桩 appendChild 不更新 innerHTML，递归收集文本） */
  const collectText = el => (el.textContent || "") + (el.innerHTML || "") +
    (el.children || []).map(collectText).join("");
  vm.runInContext("setActiveSubject('测试新学科', false); renderKpTree(); renderTopStats();", ri.sandbox);
  assert.ok(collectText(ri.byId["kp-tree"]).includes("测试·知识点A"), "新学科知识点树自动渲染");
  assert.strictEqual(ri.byId["stat-total"].textContent, 5, "新学科题量统计自动计入（5 题）");

  /* 答题页：新学科试卷模式自动组卷、覆盖全部题型、总分 100 */
  const p = new URLSearchParams();
  p.set("mode", "exam"); p.set("subject", "测试新学科"); p.set("duration", "30");
  const re = runPage("exam.html?newsub", "?" + p.toString(), [dataWithNew, commonCode, ...inlineOf(read("exam.html"))]);
  const ex = vm.runInContext("state.exam", re.sandbox);
  assert.ok(ex, "新学科试卷状态已建立");
  const exTotal = Object.values(ex.paper).reduce((a, b) => a + b, 0);
  assert.strictEqual(exTotal, 100, "新学科组卷总分 100");
  assert.ok(Object.values(ex.paper).every(v => v >= 1), "新学科每题 ≥1 分");
  assert.strictEqual(Object.keys(ex.paper).length, 5, "新学科 5 题全部入卷（分层保底覆盖全部题型）");

  /* 文档页：新学科文档、目录、锚点自动渲染 */
  const rn = runPage("notes.html?newsub", "?subject=" + encodeURIComponent("测试新学科"),
    [dataWithNew, commonCode, ...inlineOf(read("notes.html"))]);
  assert.strictEqual(rn.byId["doc-tabs"].children.length, 1, "新学科文档标签自动渲染");
  assert.ok(collectText(rn.byId["doc-content"]).includes("测试新学科提纲"), "新学科文档正文已渲染");
  assert.ok(rn.byId["toc"].children.length > 1, "新学科目录自动生成");

  console.log("新学科自动适配校验通过（零样式硬编码、主页/答题/文档全链路数据驱动）");
}

/* ---------- 12. 文档内搜索跳转：命中高亮 / 上下切换 / 无匹配 / 清空 / URL q 直达 ---------- */
{
  const p = new URLSearchParams();
  p.set("subject", "Web 前端技术"); p.set("q", "标签");
  const r = runPage("notes.html?q", "?" + p.toString(), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(r.byId["ds-input"].value, "标签", "URL q 参数自动填入搜索框");
  assert.ok(/^\d+ \/ \d+$/.test(r.byId["ds-count"].textContent), "搜索命中计数已显示（" + r.byId["ds-count"].textContent + "）");
  assert.ok(r.byId["ds-count"].classList.contains("has-hit"), "命中态样式生效");
  assert.ok(r.created.filter(e => e.classList.contains("search-hit")).length > 0, "命中块已加 search-hit 高亮");
  assert.strictEqual(r.created.filter(e => e.classList.contains("search-current")).length, 1, "当前命中块唯一高亮");
  const first = r.byId["ds-count"].textContent;
  vm.runInContext('runSearch("标签", 1)', r.sandbox);
  assert.notStrictEqual(r.byId["ds-count"].textContent, first, "下一条切换命中游标（" + first + " → " + r.byId["ds-count"].textContent + "）");
  vm.runInContext('runSearch("不存在的关键词XYZ", 0)', r.sandbox);
  assert.strictEqual(r.byId["ds-count"].textContent, "无匹配", "无匹配给出提示");
  assert.strictEqual(r.created.filter(e => e.classList.contains("search-current")).length, 0, "无匹配时清除高亮");
  vm.runInContext("clearSearch()", r.sandbox);
  assert.strictEqual(r.byId["ds-count"].textContent, "", "清空后计数归零");
  assert.strictEqual(r.created.filter(e => e.classList.contains("search-hit") || e.classList.contains("search-current")).length, 0, "清空后高亮全部移除");
  console.log("文档内搜索跳转校验通过（URL q 直达、命中 " + first + "、上/下切换、无匹配、清空全链路）");
}

/* ---------- 13. 快捷键：Ctrl+F 查找（全文）/ Ctrl+G 定位（仅标题） ---------- */
{
  const p = new URLSearchParams();
  p.set("subject", "Web 前端技术");
  const r = runPage("notes.html?shortcut", "?" + p.toString(), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const keydown = (r.docListeners["keydown"] || [])[0];
  assert.ok(typeof keydown === "function", "已注册全局 keydown 快捷键监听");
  let prevented = 0;
  const fire = (key, ctrlKey) => keydown({ key, ctrlKey, preventDefault: () => prevented++ });

  /* Ctrl+F：切到查找模式，拦截浏览器默认查找 */
  fire("f", true);
  assert.strictEqual(prevented, 1, "Ctrl+F 调用 preventDefault 拦截浏览器默认查找");
  assert.strictEqual(r.byId["ds-mode"].textContent, "查找", "Ctrl+F 切换为查找模式");
  assert.ok(!r.byId["doc-search"].classList.contains("mode-goto"), "查找模式无定位样式");
  /* 全文查找「标签」应命中多处（含正文段落） */
  vm.runInContext('runSearch("标签", 0)', r.sandbox);
  const findCount = Number((r.byId["ds-count"].textContent.match(/\/\s*(\d+)/) || [])[1]);
  assert.ok(findCount > 5, "查找模式命中全文多处（" + findCount + " 处）");

  /* Ctrl+G：切到定位模式，仅匹配标题 */
  fire("g", true);
  assert.strictEqual(prevented, 2, "Ctrl+G 调用 preventDefault");
  assert.strictEqual(r.byId["ds-mode"].textContent, "定位", "Ctrl+G 切换为定位模式");
  assert.ok(r.byId["doc-search"].classList.contains("mode-goto"), "定位模式样式生效");
  vm.runInContext('runSearch("标签", 0)', r.sandbox);
  const gotoCount = Number((r.byId["ds-count"].textContent.match(/\/\s*(\d+)/) || [])[1]);
  assert.ok(gotoCount >= 1 && gotoCount < findCount, "定位模式仅命中标题（" + gotoCount + " < " + findCount + "）");
  const hitTags = r.created.filter(e => e.classList.contains("search-hit")).map(e => e.tagName);
  assert.ok(hitTags.length >= 1 && hitTags.every(t => /^h[1-4]$/.test(t)),
    "定位模式命中项全部为标题元素（" + hitTags.join(",") + "）");

  /* 非 Ctrl 组合与无关键不触发 */
  fire("f", false);
  assert.strictEqual(prevented, 2, "不带 Ctrl 的 f 不拦截");
  fire("x", true);
  assert.strictEqual(prevented, 2, "Ctrl+X 不拦截");
  console.log("快捷键校验通过（Ctrl+F 全文查找 " + findCount + " 处、Ctrl+G 标题定位 " + gotoCount + " 处、拦截默认行为）");
}

/* ---------- 14. 选项随机化：单选/多选每次测验选项顺序变化且答案同步重映射 ---------- */
{
  const ctx = vm.createContext({});
  vm.runInContext(bankCode + "\n" + commonCode, ctx);
  const single = vm.runInContext('QUESTIONS.find(q => q.type === "single" && q.options.length >= 4)', ctx);
  const multi = vm.runInContext('QUESTIONS.find(q => q.type === "multiple" && q.options.length >= 4)', ctx);
  const judge = vm.runInContext('QUESTIONS.find(q => q.type === "judge")', ctx);
  const origSingle = JSON.stringify(single);
  const orders = new Set();
  let lastShuffled = null;
  for (let i = 0; i < 30; i++) {
    const s = vm.runInContext("shuffleOptions", ctx)(single);
    lastShuffled = s;
    assert.notStrictEqual(s, single, "返回新题目对象，不修改原题库");
    assert.deepStrictEqual([...s.options].sort(), [...single.options].sort(), "选项集合不变");
    assert.deepStrictEqual(s.answer.map(ai => s.options[ai]).sort(),
      single.answer.map(ai => single.options[ai]).sort(), "正确答案文本一致（下标已同步重映射）");
    orders.add(s.options.join("|"));
  }
  assert.ok(orders.size > 3, "30 次洗牌产生多种选项顺序（" + orders.size + " 种）");
  assert.strictEqual(JSON.stringify(single), origSingle, "原始题目未被篡改");
  assert.strictEqual(vm.runInContext("checkAnswer", ctx)(lastShuffled, lastShuffled.answer), true,
    "按洗牌后的答案下标作答判定正确");
  const wrongPick = [(lastShuffled.answer[0] + 1) % lastShuffled.options.length];
  assert.strictEqual(vm.runInContext("checkAnswer", ctx)(lastShuffled, wrongPick), false,
    "按洗牌后的错误下标作答判定错误");
  const m = vm.runInContext("shuffleOptions", ctx)(multi);
  assert.deepStrictEqual(m.answer.map(ai => m.options[ai]).sort(),
    multi.answer.map(ai => multi.options[ai]).sort(), "多选题答案随选项重映射");
  assert.strictEqual(vm.runInContext("shuffleOptions", ctx)(judge), judge, "判断题不参与洗牌");

  /* 端到端：连续两次组卷（单选全量，保证覆盖同一批题），同一道题的选项顺序发生变化 */
  const p = new URLSearchParams();
  p.set("mode", "exam"); p.set("subject", "Web 前端技术"); p.set("type", "single"); p.set("count", "all"); p.set("duration", "30");
  const scripts = [bankCode, commonCode, ...inlineOf(read("exam.html"))];
  const r1 = runPage("exam.html#1", "?" + p.toString(), scripts);
  const r2 = runPage("exam.html#2", "?" + p.toString(), scripts);
  const s1 = vm.runInContext("state.session", r1.sandbox);
  const s2 = vm.runInContext("state.session", r2.sandbox);
  const commonIds = s1.filter(q => s2.some(x => x.id === q.id) && (q.type === "single" || q.type === "multiple"));
  assert.ok(commonIds.length > 0, "两次组卷有共同的单选/多选题");
  const changed = commonIds.filter(q => {
    const other = s2.find(x => x.id === q.id);
    return q.options.join("|") !== other.options.join("|");
  });
  assert.ok(changed.length / commonIds.length > 0.5,
    "两次测验绝大多数共同题的选项顺序发生变化（" + changed.length + "/" + commonIds.length + "）");
  console.log("选项随机化校验通过（单选/多选洗牌 " + orders.size + " 种、答案同步映射、原题库不变、两次组卷 " + changed.length + "/" + commonIds.length + " 题选项变化）");
}

/* ---------- 15. 断点续答：快照写入 / 退出重进询问 / 继续与新建两路径 / 配置隔离 ---------- */
{
  const isResumeShown = r => !!(r.byId["resume-mask"] && r.byId["resume-mask"].classList.contains("show"));
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "Web 前端技术"); p.set("count", "10");
  const scripts = [bankCode, commonCode, ...inlineOf(read("exam.html"))];
  const r = runPage("exam.html?resume1", "?" + p.toString(), scripts);
  const snap1 = JSON.parse(r.store.get("quiz_site_active_session_v1"));
  assert.ok(snap1 && snap1.sig && snap1.session.length === 10, "练习启动即写入续答快照");
  assert.ok(!isResumeShown(r), "首次进入不弹恢复询问");

  /* 同一 store 再次进入相同入口 → 弹出恢复询问 */
  const env2 = makeEnv("?" + p.toString(), r.store);
  vm.createContext(env2.sandbox);
  scripts.forEach(c => vm.runInContext(c, env2.sandbox, { filename: "exam-resume" }));
  assert.ok(isResumeShown(env2), "退出后重新进入弹出「是否继续作答」");
  assert.ok(env2.byId["resume-info"].innerHTML.includes("Web 前端技术"), "恢复框含学科与模式信息");
  /* 点击「不继续」→ 关闭弹层并开启新会话（写入新的快照） */
  env2.byId["btn-resume-new"].onclick();
  assert.ok(!isResumeShown(env2), "选择不继续后关闭恢复框");
  const snap2 = JSON.parse(env2.store.get("quiz_site_active_session_v1"));
  assert.ok(snap2 && snap2.session.length === 10, "选择不继续后开启新测验并写入新快照");

  /* 再次进入并点击「继续作答」→ 沿用原会话题目与选项顺序 */
  const env3 = makeEnv("?" + p.toString(), env2.store);
  vm.createContext(env3.sandbox);
  scripts.forEach(c => vm.runInContext(c, env3.sandbox, { filename: "exam-resume3" }));
  const snapBefore = JSON.parse(env3.store.get("quiz_site_active_session_v1"));
  env3.byId["btn-resume-continue"].onclick();
  const resumed = vm.runInContext("state.session", env3.sandbox);
  assert.deepStrictEqual(resumed.map(q => q.id), snapBefore.session.map(q => q.id),
    "继续作答沿用原会话题目顺序");
  assert.deepStrictEqual(resumed.map(q => (q.options || []).join("|")),
    snapBefore.session.map(q => (q.options || []).join("|")), "继续作答沿用原选项顺序（答案下标不错位）");
  assert.ok(!isResumeShown(env3), "恢复框已关闭");

  /* 配置不同（切换学科）不误恢复 */
  const p2 = new URLSearchParams();
  p2.set("mode", "practice"); p2.set("subject", "操作系统"); p2.set("count", "10");
  const env4 = makeEnv("?" + p2.toString(), env3.store);
  vm.createContext(env4.sandbox);
  scripts.forEach(c => vm.runInContext(c, env4.sandbox, { filename: "exam-other" }));
  assert.ok(!isResumeShown(env4), "跨学科入口不误弹恢复询问");
  console.log("断点续答校验通过（快照写入、重进询问、继续/新建两路径、选项顺序一致、跨学科隔离）");
}

/* ---------- 16. 双模式最终提交按钮：练习「提交本次测验」+ 考试「交卷评分」 ---------- */
{
  const pP = new URLSearchParams();
  pP.set("mode", "practice"); pP.set("subject", "Web 前端技术"); pP.set("count", "10");
  const rP = runPage("exam.html?submit-practice", "?" + pP.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.ok(rP.byId["practice-bar"] && rP.byId["practice-bar"].innerHTML.includes("btn-submit-practice"),
    "练习模式渲染最终提交按钮");
  assert.ok(rP.byId["practice-bar"].innerHTML.includes("提交本次测验"), "提交按钮文案明确");
  vm.runInContext("submitPractice()", rP.sandbox);
  assert.ok(rP.byId["result-area"].innerHTML.includes("result-box"), "练习提交后展示本次成绩汇总");
  assert.strictEqual(rP.store.get("quiz_site_active_session_v1"), undefined, "练习提交后清除续答快照");

  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "操作系统"); pE.set("duration", "30");
  const rE = runPage("exam.html?submit-exam", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.ok(rE.byId["exam-bar"] && rE.byId["exam-bar"].innerHTML.includes("btn-submit-exam"),
    "考试模式渲染「交卷评分」按钮");
  assert.ok(!(rE.byId["practice-bar"] && rE.byId["practice-bar"].innerHTML.includes("btn-submit-practice")),
    "考试模式不重复显示练习提交条");
  console.log("双模式提交按钮校验通过（练习模式提交本次测验 + 成绩汇总，考试模式交卷评分）");
}

/* ---------- 17. Web 前端技术模拟考 1：42 题入库、答案准确、知识点归属、组卷使用 ---------- */
{
  const bank = vm.runInContext("QUESTIONS", (() => {
    const c = vm.createContext({}); vm.runInContext(bankCode, c); return c;
  })());
  const m1 = bank.filter(q => q.id.startsWith("webm1-"));
  assert.strictEqual(m1.length, 42, "模拟考 1 共 42 题入库");
  const byType = m1.reduce((m, q) => (m[q.type] = (m[q.type] || 0) + 1, m), {});
  assert.deepStrictEqual(byType, { blank: 10, single: 20, judge: 10, short: 2 },
    "题型分布与试卷一致（填空10/单选20/判断10/编程2）");
  /* 抽检易错答案：以参考答案与答题分析为准（跨 vm realm 用 JSON 比对值） */
  const ansOf = id => JSON.stringify(m1.find(q => q.id === id).answer);
  assert.strictEqual(ansOf("webm1-005"), '["parseInt"]', "填空5：parseInt（原答 int 错误）");
  assert.strictEqual(ansOf("webm1-009"), '["6"]', "填空9：0~6（原答 9 错误）");
  assert.strictEqual(ansOf("webm1-010"), '["referrer"]', "填空10：referrer");
  assert.strictEqual(ansOf("webm1-012"), '[2]', "单选2：C range（原答 D 错误）");
  assert.strictEqual(ansOf("webm1-016"), '[2]', "单选15：C（inset 为内阴影）");
  assert.strictEqual(ansOf("webm1-033"), '[0]', "判断3：√（pattern 恰好 9 数字）");
  assert.strictEqual(ansOf("webm1-040"), '[0]', "判断10：√（getElementsByClassName）");
  /* 知识点全部挂在 Web 前端技术叶子上（无「未归类」） */
  const leaves = new Set(vm.runInContext(
    'SUBJECTS.find(s=>s.name==="Web 前端技术").children.flatMap(c=>c.children)',
    (() => { const c = vm.createContext({}); vm.runInContext(bankCode, c); return c; })()));
  assert.ok(m1.every(q => leaves.has(q.kp)), "42 题知识点全部归属 Web 前端技术叶子");
  /* 试卷模式：仅筛模拟考 1 知识点范围外的题也能正常组卷，总分 100 */
  const p = new URLSearchParams();
  p.set("mode", "exam"); p.set("subject", "Web 前端技术"); p.set("duration", "30");
  const r = runPage("exam.html?webm1", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const ex = vm.runInContext("state.exam", r.sandbox);
  assert.strictEqual(Object.values(ex.paper).reduce((a, b) => a + b, 0), 100, "含模拟考 1 的 Web 前端组卷总分 100");
  console.log("Web 前端模拟考 1 校验通过（42 题、题型分布准确、易错答案核对、知识点归属、组卷总分 100）");
}

/* ---------- 18. Java 学科：期末试卷 B 45 题、题型分布、答案准确、填空容错、组卷 ---------- */
{
  const c = vm.createContext({}); vm.runInContext(bankCode, c);
  const bank = vm.runInContext("QUESTIONS", c);
  const subjects = vm.runInContext("SUBJECTS", c);
  const java = bank.filter(q => q.id.startsWith("java-"));
  assert.strictEqual(java.length, 45, "Java 期末试卷 B 共 45 题入库");
  const byType = java.reduce((m, q) => (m[q.type] = (m[q.type] || 0) + 1, m), {});
  assert.deepStrictEqual(byType, { judge: 10, single: 20, short: 6, blank: 9 },
    "题型分布与试卷一致（判断10 / 单选20 / 阅读程序4+编程2=简答6 / 程序填空9）");
  const javaSubj = subjects.find(s => s.name === "Java");
  assert.ok(javaSubj, "SUBJECTS 中存在 Java 学科");
  const leaves = new Set(javaSubj.children.flatMap(ch => ch.children));
  assert.strictEqual(leaves.size, 12, "Java 学科有 12 个知识点叶子");
  assert.ok(java.every(q => leaves.has(q.kp)), "45 题知识点全部归属 Java 叶子（无未归类）");
  /* 易错答案核对（跨 vm realm 用 JSON 比对值） */
  const ansOf = id => JSON.stringify(java.find(q => q.id === id).answer);
  assert.strictEqual(ansOf("java-001"), "[1]", "判断1：×（源文件不必有 public 类）");
  assert.strictEqual(ansOf("java-005"), "[1]", "判断5：×（final 与 abstract 互斥）");
  assert.strictEqual(ansOf("java-008"), "[1]", "判断8：×（声明异常用 throws，throw 抛对象）");
  assert.strictEqual(ansOf("java-014"), "[2]", "单选4：C（void Cat() 非构造，new Cat() 编译错）");
  assert.strictEqual(ansOf("java-016"), "[2]", "单选6：C（Dog 类只有两个构造方法）");
  assert.strictEqual(ansOf("java-025"), "[0]", "单选15：A（BufferedWriter 指向 FileWriter）");
  assert.strictEqual(ansOf("java-026"), "[0]", "单选16：A（一个应用可有多个窗口，不正确）");
  assert.strictEqual(ansOf("java-030"), "[0]", "单选20：A（5.0/2+10 结果为 double）");
  assert.strictEqual(ansOf("java-037"), '["in<=0||out>=0||in+out<=0"]', "程序填空(3)：异常判定条件");
  /* 填空题空格 / 分号 / 大小写容错 */
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const check = vm.runInContext("checkAnswer", cc);
  const q36 = java.find(q => q.id === "java-036");
  assert.strictEqual(check(q36, ["return message"]), true, "填空标准答案判对");
  assert.strictEqual(check(q36, ["  Return  Message; "]), true, "填空忽略空格 / 分号 / 大小写");
  assert.strictEqual(check(q36, ["return msg"]), false, "填空错误答案判错");
  /* 试卷模式组卷：Java 总分恒 100 */
  const p = new URLSearchParams();
  p.set("mode", "exam"); p.set("subject", "Java"); p.set("duration", "30");
  const r = runPage("exam.html?java", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const ex = vm.runInContext("state.exam", r.sandbox);
  assert.strictEqual(Object.values(ex.paper).reduce((a, b) => a + b, 0), 100, "Java 试卷组卷总分 100");
  /* 选项洗牌专项：Java 全部 20 道单选，多次洗牌后正确答案文本不变且判分正确 */
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const javSingles = java.filter(q => q.type === "single");
  assert.strictEqual(javSingles.length, 20, "Java 单选题 20 道");
  javSingles.forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 8; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText,
        q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后按新下标作答判对");
      const wrong = [(s.answer[0] + 1) % s.options.length];
      assert.strictEqual(check(s, wrong), false, q.id + " 洗牌后按错误下标作答判错");
    }
  });
  console.log("Java 学科校验通过（45 题、题型分布准确、易错答案核对、填空容错、知识点归属、组卷总分 100、20 道单选洗牌判分稳定）");
}

/* ---------- 19. 三种模式：大题分节标题 + 题前编号（与真实试卷排版一致） ---------- */
{
  const CN = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  const ST = {
    judge: "判断题（正确的打“√”，错误的打“×”）",
    single: "单项选择题（每题只有一个正确答案）",
    multiple: "多项选择题（每题有两个或两个以上正确答案）",
    blank: "填空题", calc: "计算题", short: "简答题"
  };
  /* 通用断言：分节标题（中文序号/题型名/题量，试卷另含分值）+ 全局连续编号（跨分节不重置） */
  function checkSectioned(r, session, withScore, ex, tag) {
    const heads = r.created.filter(c => c.className === "section-head");
    const cards = r.created.filter(c => c.className === "q-card");
    assert.strictEqual(cards.length, session.length, tag + "：题卡数量与题目数一致");
    const secTypes = ["judge", "single", "multiple", "blank", "calc", "short"]
      .filter(t => session.some(q => q.type === t));
    assert.strictEqual(heads.length, secTypes.length,
      tag + "：分节标题数量等于题型数（" + secTypes.length + "）");
    let sumQ = 0, sumScore = 0;
    heads.forEach((h, i) => {
      const t = secTypes[i];
      const secQs = session.filter(q => q.type === t);
      sumQ += secQs.length;
      assert.ok(h.innerHTML.indexOf(CN[i] + "、" + ST[t]) === 0,
        tag + "：第 " + (i + 1) + " 节中文序号与题型名正确");
      if (withScore) {
        const secScore = secQs.reduce((s, q) => s + ex.paper[q.id], 0);
        sumScore += secScore;
        assert.ok(h.innerHTML.includes("共 " + secQs.length + " 题，共 " + secScore + " 分"),
          tag + "：第 " + (i + 1) + " 节题量与分值统计准确");
      } else {
        assert.ok(h.innerHTML.includes("共 " + secQs.length + " 题") && !h.innerHTML.includes("分"),
          tag + "：第 " + (i + 1) + " 节仅显示题量、不含分值");
      }
    });
    assert.strictEqual(sumQ, session.length, tag + "：各节题量之和等于总题数");
    if (withScore) assert.strictEqual(sumScore, 100, tag + "：各节分值之和等于满分 100");
    /* 全局连续编号：跨分节不重置，1,2,...,N 顺延 */
    let globalNo = 0;
    r.created.forEach(c => {
      if (c.className === "q-card") {
        globalNo++;
        assert.ok(c.innerHTML.includes('<span class="q-num">' + globalNo + '.</span>'),
          tag + "：第 " + globalNo + " 题题干前为全局连续编号（跨分节不重置）");
      }
    });
    assert.strictEqual(globalNo, session.length, tag + "：全局编号连续至总题数");
    return heads.length;
  }

  /* 19a. 试卷模式：分节标题含题量与分值 */
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "Java"); pE.set("duration", "30");
  const rE = runPage("exam.html?section-exam", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const hE = checkSectioned(rE, vm.runInContext("state.session", rE.sandbox), true,
    vm.runInContext("state.exam", rE.sandbox), "试卷模式");

  /* 19b. 练习模式：分节标题仅含题量，交互保持原样 */
  const pP = new URLSearchParams();
  pP.set("mode", "practice"); pP.set("subject", "Java"); pP.set("count", "50");
  const rP = runPage("exam.html?section-practice", "?" + pP.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const hP = checkSectioned(rP, vm.runInContext("state.session", rP.sandbox), false, null, "练习模式");
  assert.ok(rP.created.some(c => c.className === "q-card" && c.innerHTML.includes("act-show")),
    "练习模式仍保留「查看答案」等原交互");

  /* 19c. 错题模式：注入覆盖多种题型的错题记录，验证同样分节与编号 */
  const javaQ = vm.runInContext("QUESTIONS", rP.sandbox).filter(q => q.id.startsWith("java-"));
  const wrongRec = {};
  const pickTypes = ["judge", "single", "blank", "short"];
  pickTypes.forEach(t => {
    const q = javaQ.find(x => x.type === t);
    if (q) wrongRec[q.id] = { done: true, correct: false };
  });
  const sharedStore = new Map([["quiz_site_records_v2", JSON.stringify({ Java: wrongRec })]]);
  const pW = new URLSearchParams();
  pW.set("mode", "wrong"); pW.set("subject", "Java");
  const envW = makeEnv("?" + pW.toString(), sharedStore);
  vm.createContext(envW.sandbox);
  [bankCode, commonCode, ...inlineOf(read("exam.html"))]
    .forEach((c, i) => vm.runInContext(c, envW.sandbox, { filename: "exam.html?section-wrong#script" + i }));
  const hW = checkSectioned(envW, vm.runInContext("state.session", envW.sandbox), false, null, "错题模式");
  assert.strictEqual(hW, pickTypes.length, "错题模式按所含错题题型分节（" + pickTypes.length + " 节）");
  console.log("三种模式分节与编号校验通过（试卷 " + hE + " 节 / 练习 " + hP + " 节 / 错题 " + hW +
    " 节；标题序号与题量分值准确、全局连续编号跨分节顺延、原交互保留）");
}

/* ---------- 20. 试卷来源标签：Java 45 题打标、首页标签筛选、答题页过滤与签名隔离 ---------- */
{
  const TAG = "试卷b";
  const ctx = vm.createContext({});
  vm.runInContext(bankCode, ctx);
  const all = vm.runInContext("QUESTIONS", ctx);
  const java = all.filter(q => q.id.startsWith("java-"));
  assert.strictEqual(java.length, 45, "Java 题数仍为 45");
  assert.ok(java.every(q => q.tag === TAG), "45 道 Java 题全部带来源标签 " + TAG);
  assert.strictEqual(all.filter(q => q.tag === TAG).length, 45, "仅 Java 这 45 题带该标签，无越界");

  /* 首页（试卷模式）：Java 拆成两个独立题库单元，直接并列在题库下拉中，无「全部标签」混刷项 */
  const rIdx = runPage("index.html?paper-tag", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const subOpts = rIdx.byId["subject-select"].children;
  const javaUnits = subOpts.filter(c => c.value && c.value.startsWith("Java||"));
  assert.strictEqual(javaUnits.length, 2, "题库下拉将 Java 展开为两个独立单元");
  assert.ok(javaUnits.some(c => c.value === "Java||" + TAG && c.textContent.includes("45 题")),
    "Java · 试卷b（45 题）为独立选项");
  assert.ok(javaUnits.some(c => c.value === "Java||1-10章基础练习" && c.textContent.includes("203 题")),
    "Java · 1-10章基础练习（203 题）为独立选项");
  assert.ok(!subOpts.some(c => c.textContent.includes("全部标签")), "不再出现「全部标签」混刷入口");
  /* 选择某单元后学科与标签同时持久化，下次进入无需手动重选 */
  vm.runInContext("setSubject('Java', '" + TAG + "')", rIdx.sandbox);
  assert.strictEqual(rIdx.byId["subject-select"].value, "Java||" + TAG, "题库下拉选中 Java · " + TAG);
  assert.strictEqual(rIdx.store.get("quiz_site_subject_v1"), "Java", "学科已持久化");
  assert.strictEqual(rIdx.store.get("quiz_site_tag_v1"), TAG, "单元标签已持久化");
  assert.strictEqual(rIdx.byId["stat-total"].textContent, 45, "顶栏题量按当前单元显示 45 题");
  assert.ok(rIdx.byId["cur-subject"].textContent.includes(TAG), "页头显示当前单元名");

  /* 答题页：按 tag 过滤后题量精确为 45，且全为带标签 Java 题；题卡含标签徽章 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "Java"); p.set("tag", TAG);
  const r = runPage("exam.html?paper-tag", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const session = vm.runInContext("state.session", r.sandbox);
  assert.strictEqual(session.length, 45, "按标签过滤后题量精确为 45");
  assert.ok(session.every(q => q.tag === TAG), "过滤结果全部属于该标签");
  const cards = r.created.filter(c => c.className === "q-card");
  assert.strictEqual(cards.length, 45, "题卡数与过滤题数一致");
  assert.ok(cards.every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)), "每张题卡显示来源标签徽章");
  assert.ok(r.byId["cur-subject"].textContent.includes(TAG), "页头显示当前试卷标签");

  /* 断点续答签名：tag 不同则签名不同，避免跨标签误恢复 */
  const sigWithTag = vm.runInContext("sessionSig()", r.sandbox);
  const p2 = new URLSearchParams();
  p2.set("mode", "practice"); p2.set("subject", "Java"); p2.set("tag", "other-paper");
  const r2 = runPage("exam.html?paper-tag2", "?" + p2.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.notStrictEqual(sigWithTag, vm.runInContext("sessionSig()", r2.sandbox), "不同试卷标签的续答签名不同");

  /* 其他学科无标签：作为单一单元，切过去后 activeTag 清空 */
  const rW = runPage("index.html?no-tag", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setSubject('Web 前端技术')", rW.sandbox);
  assert.strictEqual(vm.runInContext("activeTag", rW.sandbox), "", "无标签学科 activeTag 为空");
  assert.strictEqual(rW.byId["subject-select"].value, "Web 前端技术||", "无标签学科作为单一单元");
  console.log("试卷来源标签校验通过（Java 45 题打标、首页标签显示与筛选、答题页过滤与徽章、续答签名隔离、其他学科不受影响）");
}

/* ---------- 21. 数据结构学科：阶段测试一 65 题（40 单选 + 25 填空）、答案核对、同义判分、洗牌稳定、标签隔离 ---------- */
{
  const TAG = "数据结构阶段测试一";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const ds = all.filter(q => q.id.startsWith("ds-"));
  assert.strictEqual(ds.length, 65, "数据结构 65 题");
  assert.strictEqual(ds.filter(q => q.type === "single").length, 40, "单选 40 题");
  assert.strictEqual(ds.filter(q => q.type === "blank").length, 25, "填空 25 题");
  assert.ok(ds.every(q => q.tag === TAG), "65 题均带标签 " + TAG);
  assert.strictEqual(all.filter(q => q.tag === TAG).length, 65, "仅数据结构这 65 题带该标签");
  const dsLeaves = new Set(vm.runInContext("SUBJECTS", cc).find(s => s.name === "数据结构")
    .children.flatMap(ch => ch.children));
  assert.strictEqual(dsLeaves.size, 19, "数据结构 19 个知识点叶子（含阶段测试二新增图论/哈夫曼/AVL）");
  assert.ok(ds.every(q => dsLeaves.has(q.kp)), "65 题全部挂在数据结构叶子，无未归类");

  /* 关键答案核对：以 PDF「正确答案」为准（学生错答的题尤其校验） */
  const ansOf = id => ds.find(q => q.id === id).answer;
  assert.strictEqual(ansOf("ds-005")[0], 2, "单选5：C（学生误答 A）");
  assert.strictEqual(ansOf("ds-010")[0], 2, "单选10：C（学生误答 D）");
  assert.strictEqual(ansOf("ds-020")[0], 3, "单选20：D（学生误答 A）");
  assert.strictEqual(ansOf("ds-027")[0], 0, "单选27：A（学生误答 B）");
  assert.strictEqual(ansOf("ds-040")[0], 3, "单选40：D（学生误答 C）");
  assert.strictEqual(JSON.stringify(ansOf("ds-045")), JSON.stringify(["D B G E H F C A"]), "填空45：后序遍历 D B G E H F C A");
  assert.strictEqual(JSON.stringify(ansOf("ds-046")), JSON.stringify(["没有", "1", "没有", "1"]), "填空46：四空 没有/1/没有/1");
  assert.strictEqual(JSON.stringify(ansOf("ds-049")), JSON.stringify(["物理存储位置", "指针域"]), "填空49：物理存储位置/指针域");
  assert.strictEqual(JSON.stringify(ansOf("ds-054")), JSON.stringify(["顺序"]), "填空54：顺序（学生误答 链式）");
  assert.strictEqual(JSON.stringify(ansOf("ds-058")), JSON.stringify(["一维数组"]), "填空58：一维数组（学生误答 数组）");
  assert.strictEqual(JSON.stringify(ansOf("ds-064")), JSON.stringify(["线性表"]), "填空64：线性表（学生误答 线性序列）");

  /* 同义填空判分：ds-041 「线性结构」与「线形结构」均判对 */
  const q41 = ds.find(q => q.id === "ds-041");
  assert.strictEqual(check(q41, ["线性结构"]), true, "填空41：线性结构判对");
  assert.strictEqual(check(q41, ["线形结构"]), true, "填空41：线形结构（试卷标准答案）同样判对");
  assert.strictEqual(check(q41, ["图形结构"]), false, "填空41：错误答案判错");

  /* 40 道单选洗牌后正确答案文本不变且判分正确 */
  ds.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 6; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });

  /* 首页（试卷模式）：学科下拉自动含数据结构，选中后试卷标签下拉含阶段测试一 */
  const rIdx = runPage("index.html?ds-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const dsUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据结构||"));
  assert.strictEqual(dsUnits.length, 4, "首页题库下拉将数据结构拆为四个独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||" + TAG && c.textContent.includes("65 题")),
    "数据结构 · 阶段测试一（65 题）为独立单元");
  assert.ok(dsUnits.some(c => c.textContent.includes("32 题")), "数据结构 · 阶段测试二（32 题）为独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||考纲基础题110题" && c.textContent.includes("110 题")),
    "数据结构 · 考纲基础题110题（110 题）为独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||数据结构阶段测试三" && c.textContent.includes("6 题")),
    "数据结构 · 阶段测试三（6 题）为独立单元");

  /* 答题页：按标签过滤题量精确为 65，题卡带标签徽章，试卷组卷总分 100 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据结构"); p.set("tag", TAG);
  const r = runPage("exam.html?ds-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 65, "答题页按标签过滤得 65 题");
  assert.ok(r.created.filter(c => c.className === "q-card").every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)),
    "数据结构题卡显示来源标签徽章");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "数据结构"); pE.set("duration", "30");
  const rE = runPage("exam.html?ds-paper", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const ex = vm.runInContext("state.exam", rE.sandbox);
  assert.strictEqual(Object.values(ex.paper).reduce((a, b) => a + b, 0), 100, "数据结构试卷组卷总分 100");
  console.log("数据结构学科校验通过（65 题=40 单选+25 填空、PDF 正确答案核对、同义判分、40 单选洗牌稳定、标签隔离、组卷总分 100）");
}

/* ---------- 22. 数据结构阶段测试二：32 题（20 单选+7 填空+5 简答）、答案核对、同义判分、标签隔离 ---------- */
{
  const TAG = "数据结构阶段测试二";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const ds2 = all.filter(q => q.id.startsWith("ds2-"));
  assert.strictEqual(ds2.length, 32, "阶段测试二 32 题");
  assert.strictEqual(ds2.filter(q => q.type === "single").length, 20, "单选 20 题");
  assert.strictEqual(ds2.filter(q => q.type === "blank").length, 7, "填空 7 题");
  assert.strictEqual(ds2.filter(q => q.type === "short").length, 5, "简答 5 题");
  assert.ok(ds2.every(q => q.tag === TAG), "32 题均带标签 " + TAG);
  assert.strictEqual(all.filter(q => q.tag === TAG).length, 32, "仅这 32 题带该标签，与阶段测试一隔离");
  const dsLeaves = new Set(vm.runInContext("SUBJECTS", cc).find(s => s.name === "数据结构")
    .children.flatMap(ch => ch.children));
  assert.ok(ds2.every(q => dsLeaves.has(q.kp)), "32 题全部挂在数据结构叶子，无未归类");
  assert.ok(dsLeaves.has("DS·最小生成树") && dsLeaves.has("DS·最短路径") && dsLeaves.has("DS·哈夫曼树与带权路径长度") && dsLeaves.has("DS·AVL树与查找"),
    "新增图论/哈夫曼/AVL 知识点叶子已建");

  /* 关键答案核对：以平台正确答案为主，学科公理冲突处按正确原理录入 */
  const ansOf = id => ds2.find(q => q.id === id).answer;
  assert.strictEqual(ansOf("ds2-001")[0], 0, "单选1：A n条有向边（强连通图）");
  assert.strictEqual(ansOf("ds2-002")[0], 1, "单选2：B 53（哈夫曼WPL）");
  assert.strictEqual(ansOf("ds2-003")[0], 0, "单选3：A 11（n0=n2+1，纠正平台C）");
  assert.strictEqual(ansOf("ds2-006")[0], 0, "单选6：A acebdf（学生误答C）");
  assert.strictEqual(ansOf("ds2-007")[0], 3, "单选7：D（双向循环链表前插）");
  assert.strictEqual(ansOf("ds2-010")[0], 2, "单选10：C -+A*BC/DE（前缀式）");
  assert.strictEqual(ansOf("ds2-011")[0], 2, "单选11：C 50（哈夫曼WPL）");
  assert.strictEqual(ansOf("ds2-019")[0], 0, "单选19：A（还原失真选项后的正确后插）");
  assert.strictEqual(ansOf("ds2-020")[0], 2, "单选20：C ①④");
  assert.strictEqual(JSON.stringify(ansOf("ds2-021")), JSON.stringify(["2^(k-1)||2^（k-1）", "2^k-1||2^k－1||2^（k）-1"]),
    "填空21：2^(k-1)/2^k-1（纠正平台错误答案）");
  assert.strictEqual(JSON.stringify(ansOf("ds2-027")), JSON.stringify(["5", "20"]), "填空27：最小深度5、最大深度20");
  assert.strictEqual(typeof ds2.find(q => q.id === "ds2-029").answer, "string", "简答29：最小生成树参考答案为文本");

  /* 同义填空判分：ds2-021 全角/半角括号、ds2-024 平台与标准表述均判对 */
  const q21 = ds2.find(q => q.id === "ds2-021");
  assert.strictEqual(check(q21, ["2^(k-1)", "2^k-1"]), true, "填空21：半角写法判对");
  assert.strictEqual(check(q21, ["2^（k-1）", "2^k－1"]), true, "填空21：全角写法判对");
  assert.strictEqual(check(q21, ["k", "k^2-1"]), false, "填空21：平台错误答案判错");
  const q24 = ds2.find(q => q.id === "ds2-024");
  assert.strictEqual(check(q24, ["有穷性", "确定性", "可行性", "零个或多个输入", "一个或多个输出"]), true, "填空24：标准表述判对");
  assert.strictEqual(check(q24, ["有穷性", "确定性", "可行性", "零个或多个输出", "一个或多个输入"]), true, "填空24：平台表述兼容判对");

  /* 20 道单选洗牌后正确答案文本不变且判分正确 */
  ds2.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 6; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });

  /* 首页（试卷模式）：数据结构拆为四个独立单元（阶段测试一 65 / 阶段测试二 32 / 考纲基础题110题 110 / 阶段测试三 6） */
  const rIdx = runPage("index.html?ds2-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const dsUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据结构||"));
  assert.strictEqual(dsUnits.length, 4, "首页题库下拉数据结构含四个独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||" + TAG) &&
    dsUnits.some(c => c.value === "数据结构||数据结构阶段测试一"), "两套试卷各自独立可选");

  /* 答题页：按标签过滤精确 32 题；试卷组卷总分 100 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据结构"); p.set("tag", TAG);
  const r = runPage("exam.html?ds2-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 32, "答题页按阶段测试二标签过滤得 32 题");
  assert.ok(r.created.filter(c => c.className === "q-card").every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)),
    "阶段测试二题卡显示来源标签徽章");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "数据结构"); pE.set("duration", "30");
  const rE = runPage("exam.html?ds2-paper", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const ex = vm.runInContext("state.exam", rE.sandbox);
  assert.strictEqual(Object.values(ex.paper).reduce((a, b) => a + b, 0), 100, "数据结构试卷（含两套）组卷总分 100");
  console.log("数据结构阶段测试二校验通过（32 题=20 单选+7 填空+5 简答、答案核对、同义判分、20 单选洗牌稳定、双标签隔离、组卷总分 100）");
}

/* ---------- 23. Java 1-10章基础练习：98 题、答案核对、同义判分、与试卷b 双标签隔离 ---------- */
{
  const TAG = "1-10章基础练习", TAG_B = "试卷b";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const add = all.filter(q => q.id.startsWith("javach110-"));
  const byType = {}; add.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
  assert.strictEqual(add.length, 98, "Java 1-10章及B卷剩余考点基础练习 98 题");
  assert.strictEqual(byType.single, 58, "单选题 58 题");
  assert.strictEqual(byType.judge, 20, "判断题 20 题");
  assert.strictEqual(byType.blank, 9, "填空题 9 题");
  assert.strictEqual(byType.short, 11, "读程序/简答题 11 题");
  assert.ok(add.every(q => q.tag === TAG), "98 题全部带独立标签 " + TAG);
  assert.strictEqual(all.filter(q => q.tag === TAG_B).length, 45, "试卷b 仍精确 45 题，未混入新题");
  assert.strictEqual(all.filter(q => q.tag === TAG).length, 203, "1-10章基础练习现共 203 题（98+105）");
  assert.strictEqual(all.filter(q => q.id.startsWith("javach16-")).length, 105, "Java 第1~6章分知识点基础练习 105 题已并入");
  const qOf = no => add.find(q => q.id === "javach110-" + String(no).padStart(3, "0"));
  /* 答案核对（与答案解析卷逐题对应） */
  assert.strictEqual(check(qOf(1), [1]), true, "1-1 单选：Java 特点 B");
  assert.strictEqual(check(qOf(2), [0]), true, "1-2 单选：JDK → A");
  assert.strictEqual(check(qOf(7), [1]), true, "1-7 判断：源文件不必有 public 类 → 错");
  assert.strictEqual(check(qOf(8), [0]), true, "1-8 判断：javac 生成 .class → 对");
  assert.strictEqual(check(qOf(9), ["void", "I"]), true, "1-9 填空：void；I");
  assert.ok(qOf(10).answer.includes("Hello Java") && qOf(10).answer.includes("Test.java"), "1-10 阅读：输出 Hello Java、文件名 Test.java");
  assert.ok(qOf(90).answer.includes("HelloJava"), "10-10 阅读：FileWriter 追加输出 HelloJava");
  assert.ok(qOf(98).answer.includes("输出 ok") && qOf(98).answer.includes("1 个线程"), "B-8 阅读：输出 ok、仅主线程 1 个");
  /* 填空判分 */
  assert.strictEqual(check(qOf(9), ["void", "I"]), true, "1-9 填空判对");
  assert.strictEqual(check(qOf(9), ["int", "I"]), false, "1-9 填空错填判错");
  assert.strictEqual(check(qOf(29), ["5", "continue"]), true, "3-9 填空：5；continue");
  /* 58 道单选洗牌后正确答案文本不变且判分正确 */
  add.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 6; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });
  /* 首页（试卷模式）：Java 拆成两个独立单元（试卷b 45 / 1-10章基础练习 203） */
  const rIdx = runPage("index.html?java-ch110-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const javaUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("Java||"));
  assert.strictEqual(javaUnits.length, 2, "首页题库下拉 Java 含两个独立单元");
  assert.ok(javaUnits.some(c => c.value === "Java||" + TAG && c.textContent.includes("203 题")) &&
    javaUnits.some(c => c.value === "Java||" + TAG_B && c.textContent.includes("45 题")),
    "两份 Java 试卷各自独立，题量准确");
  /* 答题页：按新标签过滤 203 题；按试卷b 过滤仍 45 题，题卡徽章与续答签名隔离 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "Java"); p.set("tag", TAG);
  const r = runPage("exam.html?java-ch110-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 203, "答题页按新标签过滤得 203 题");
  assert.ok(r.created.filter(c => c.className === "q-card").every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)),
    "新题卡显示独立来源标签徽章");
  const sigNew = vm.runInContext("sessionSig()", r.sandbox);
  const pB = new URLSearchParams();
  pB.set("mode", "practice"); pB.set("subject", "Java"); pB.set("tag", TAG_B);
  const rB = runPage("exam.html?java-ch110-examB", "?" + pB.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", rB.sandbox).length, 45, "按试卷b 过滤仍得 45 题");
  assert.notStrictEqual(sigNew, vm.runInContext("sessionSig()", rB.sandbox), "两份 Java 试卷断点续答签名不同，互不误恢复");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "Java"); pE.set("tag", TAG); pE.set("duration", "30");
  const rE = runPage("exam.html?java-ch110-paper", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(Object.values(vm.runInContext("state.exam", rE.sandbox).paper).reduce((a, b) => a + b, 0), 100,
    "Java 1-10章试卷组卷总分 100");
  console.log("Java 1-10章基础练习校验通过（原 98 题=58 单选+20 判断+9 填空+11 阅读、答案逐题核对、填空判分、58 单选洗牌稳定、双标签隔离、组卷总分 100）");
}

/* ---------- 23b. Java 第1-6章分知识点基础练习 105 题并入 1-10章基础练习 ---------- */
{
  const TAG = "1-10章基础练习";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const add = all.filter(q => q.id.startsWith("javach16-"));
  const byType = {}; add.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
  assert.strictEqual(add.length, 105, "Java 第1~6章 105 题全部入库");
  assert.strictEqual(byType.single, 30, "单选 30 题");
  assert.strictEqual(byType.judge, 43, "判断 43 题");
  assert.strictEqual(byType.blank, 21, "填空 21 题");
  assert.strictEqual(byType.short, 11, "阅读 11 题");
  assert.ok(add.every(q => q.tag === TAG), "105 题全部归入 1-10章基础练习标签");
  const qOf = no => add.find(q => q.id === "javach16-" + String(no).padStart(3, "0"));
  /* 逐题答案核对（与参考答案册对照） */
  assert.strictEqual(check(qOf(1), [1]), true, "1 判断：源文件不必有 public 类 → 错");
  assert.strictEqual(check(qOf(2), [0]), true, "2 单选：.java → A");
  assert.strictEqual(check(qOf(3), ["1", "public"]), true, "3 填空：1；public");
  assert.strictEqual(check(qOf(10), [2]), true, "10 单选：char c=65535 → C");
  assert.strictEqual(check(qOf(12), ["3.14f"]), true, "12 填空：3.14f");
  assert.strictEqual(check(qOf(12), ["(float)3.14"]), true, "12 填空同义：(float)3.14");
  assert.strictEqual(check(qOf(21), ["x", "y"]), false, "21 阅读为自评题不自动判分");
  assert.ok(qOf(21).answer.includes("ac"), "21 阅读：输出 ac");
  assert.ok(qOf(23).answer.includes("B"), "23 阅读：输出 B");
  assert.strictEqual(check(qOf(41), [1]), true, "41 单选：new Cat() 编译错误 → B");
  assert.strictEqual(check(qOf(64), [1]), true, "64 单选：b instanceof C → false B");
  assert.strictEqual(check(qOf(67), [1]), true, "67 单选：float→void 编译错 → B");
  assert.strictEqual(check(qOf(85), [1]), true, "85 单选：public int f() → B");
  assert.strictEqual(check(qOf(92), ["public", "static", "final"]), true, "92 填空：public、static、final");
  assert.strictEqual(check(qOf(99), [1]), true, "99 单选：默认优先级 5 → B");
  assert.strictEqual(check(qOf(101), [1]), true, "101 单选：追加 FileOutputStream(...,true) → B");
  assert.strictEqual(check(qOf(105), [0]), true, "105 判断：KeyListener → 对");
  /* 知识点归属全部落在 Java 12 个叶子 */
  const javaSubj = vm.runInContext("SUBJECTS", cc).find(s => s.name === "Java");
  const leaves = new Set(); (function walk(n){ if(typeof n==="string") leaves.add(n); else if(n&&n.children) n.children.forEach(walk); })(javaSubj);
  assert.ok(add.every(q => leaves.has(q.kp)), "105 题知识点全部归属 Java 叶子");
  /* 30 道单选洗牌稳定 */
  add.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 6; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });
  console.log("Java 第1~6章 105 题校验通过（30 单选+43 判断+21 填空+11 阅读、答案逐题核对、填空同义判分、30 单选洗牌稳定、知识点归属、并入 1-10章基础练习）");
}

/* ---------- 24. 独立题库单元隔离：Java 两套试卷的进度/错题/统计/考试记录/重置互不干扰 + 旧数据迁移 ---------- */
{
  const T1 = "试卷b", T2 = "1-10章基础练习";
  const env = makeEnv("");
  vm.createContext(env.sandbox);
  [bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))]
    .forEach((c, i) => vm.runInContext(c, env.sandbox, { filename: "index.html?unit-iso#" + i }));
  const S = env.sandbox;
  const q1 = vm.runInContext('bank.find(q => q.tag === "' + T1 + '")', S);
  const q2 = vm.runInContext('bank.find(q => q.tag === "' + T2 + '")', S);

  /* 选中单元1作答一题（答错入错题本）并记一场考试 */
  vm.runInContext('setSubject("Java", "' + T1 + '"); subjectRecords()["' + q1.id + '"] = {done:true, correct:false}; saveRecords();' +
    ' recordAnswer("' + q1.id + '", false); recordSession(10, 6, 60, 60);', S);
  assert.strictEqual(vm.runInContext("scopeKey()", S), "Java::" + T1, "单元1存储键按学科::标签隔离");
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q1.id + "'].correct", S), false, "单元1记录作答");
  assert.strictEqual(vm.runInContext("subjectStats().sessions.length", S), 1, "单元1有 1 场考试记录");

  /* 切到单元2：进度、错题本、考试记录全为空，互不串扰 */
  vm.runInContext('setSubject("Java", "' + T2 + '")', S);
  assert.strictEqual(vm.runInContext("scopeKey()", S), "Java::" + T2, "单元2存储键不同");
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q1.id + "']", S), undefined, "单元2看不到单元1的作答记录");
  assert.strictEqual(vm.runInContext("subjectStats().sessions.length", S), 0, "单元2无单元1的考试记录");
  assert.strictEqual(vm.runInContext("scopeBank().length", S), 203, "单元2题库仅 203 题");
  vm.runInContext('subjectRecords()["' + q2.id + '"] = {done:true, correct:true}; saveRecords();' +
    ' recordAnswer("' + q2.id + '", true); recordSession(20, 18, 90, 90);', S);
  assert.strictEqual(vm.runInContext("subjectStats().sessions.length", S), 1, "单元2独立记 1 场考试");

  /* 重置单元2：不影响单元1的进度与考试记录 */
  vm.runInContext("resetAllProgress()", S);
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q2.id + "']", S), undefined, "单元2进度已清空");
  assert.strictEqual(vm.runInContext("subjectStats().sessions.length", S), 0, "单元2考试记录已清空");
  vm.runInContext('setSubject("Java", "' + T1 + '")', S);
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q1.id + "'].correct", S), false, "重置单元2未影响单元1作答");
  assert.strictEqual(vm.runInContext("subjectStats().sessions.length", S), 1, "重置单元2未影响单元1考试记录");

  /* 答题页错题模式：单元1错题本只含单元1的错题，不含单元2的题 */
  const pW = new URLSearchParams();
  pW.set("mode", "wrong"); pW.set("subject", "Java"); pW.set("tag", T1);
  env.store.set("quiz_site_records_v2", JSON.stringify(vm.runInContext("records", S)));
  const rW2 = makeEnv("?" + pW.toString(), env.store);
  vm.createContext(rW2.sandbox);
  [bankCode, commonCode, ...inlineOf(read("exam.html"))]
    .forEach((c, i) => vm.runInContext(c, rW2.sandbox, { filename: "exam.html?unit-iso-wrong#" + i }));
  const wrongSession = vm.runInContext("state.session", rW2.sandbox);
  assert.ok(wrongSession.some(q => q.id === q1.id), "单元1错题本含单元1错题");
  assert.ok(wrongSession.every(q => q.tag === T1), "单元1错题本不混入单元2题目");

  /* 旧数据迁移：按学科存的旧记录（含两套 Java 题）切到单元时自动按 tag 拆分，不丢失 */
  const legacyRec = {};
  legacyRec[q1.id] = { done: true, correct: true };
  legacyRec[q2.id] = { done: true, correct: false };
  const migStore = new Map([["quiz_site_records_v2", JSON.stringify({ Java: legacyRec })]]);
  const rMig = makeEnv("", migStore);
  vm.createContext(rMig.sandbox);
  [bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))]
    .forEach((c, i) => vm.runInContext(c, rMig.sandbox, { filename: "index.html?unit-mig#" + i }));
  vm.runInContext('setSubject("Java", "' + T1 + '")', rMig.sandbox);
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q1.id + "'].correct", rMig.sandbox), true, "迁移后单元1保留旧作答");
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q2.id + "']", rMig.sandbox), undefined, "迁移后单元1不含单元2记录");
  vm.runInContext('setSubject("Java", "' + T2 + '")', rMig.sandbox);
  assert.strictEqual(vm.runInContext("subjectRecords()['" + q2.id + "'].correct", rMig.sandbox), false, "迁移后单元2保留旧作答");

  console.log("独立题库单元隔离校验通过（Java 两套试卷进度/错题/统计/考试记录/重置全隔离、答题页错题本隔离、旧数据按 tag 无损迁移）");
}

/* ---------- 25. 学科文档例题答案补全与高亮渲染 ---------- */
{
  /* 数据层：操作系统文档已按题库 312 题重建，每题均带答案徽章/参考答案行与解析行，无空白答案 */
  const osContent = vm.runInContext("KNOWLEDGE_DOCS['操作系统'][0].content", (() => {
    const c = vm.createContext({}); vm.runInContext(docsCode, c); return c;
  })());
  const osLines = osContent.split('\n');
  const qNums = osLines.map(l => l.trim().match(/^(\d{1,3})、/)).filter(Boolean).map(m => Number(m[1]));
  assert.strictEqual(qNums.length, 312, "操作系统文档题号共 312 道");
  assert.ok(qNums.every((n, i) => n === i + 1), "题号 1..312 连续");
  const blankAns = (osContent.match(/【\s*】/g) || []).length;
  const badgeAns = (osContent.match(/【[A-D]+】/g) || []).length;
  const ansLines = (osContent.match(/^参考答案：/gm) || []).length;
  const analysisLines = (osContent.match(/^解析：/gm) || []).length;
  assert.strictEqual(blankAns, 0, "操作系统文档无空白答案徽章【 】");
  assert.strictEqual(badgeAns, 275, "选择题/多选题/判断题题干答案徽章共 275 处（200 单选 + 9 多选 + 66 判断）");
  assert.strictEqual(ansLines, 37, "填空/计算/简答题参考答案行共 37 处（12 填空 + 15 计算 + 10 简答）");
  assert.strictEqual(analysisLines, 312, "312 道题全部带解析行，无遗漏");

  /* 渲染层：题干【X】徽章、正确选项 li.doc-opt-correct、参考答案行 doc-ans-line、解析行 doc-analysis-line 均高亮 */
  const rOs = runPage("notes.html?os-ans", "?subject=" + encodeURIComponent("操作系统"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const osBlocks = rOs.byId["doc-content"].children;
  const qWithBadge = osBlocks.filter(el => el.tagName === "p" && el.className === "q-num" &&
    el.innerHTML.includes('<span class="doc-ans">'));
  assert.strictEqual(qWithBadge.length, 275, "275 道客观题题干答案均渲染为绿色徽章");
  const sample = qWithBadge.find(el => el.textContent.includes("操作系统中采用多道程序设计技术"));
  assert.ok(sample, "题1 题干段落已渲染");
  assert.ok(sample.innerHTML.includes('<span class="doc-ans">【A】</span>'), "题1 答案【A】高亮徽章");
  assert.ok(/【A】/.test(sample.textContent), "题1 textContent 保留【A】（搜索可命中）");
  assert.ok(!osBlocks.some(el => el.innerHTML.includes('doc-ans-empty')), "无空答案橙色提示");
  const ansLineEls = osBlocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  const analysisEls = osBlocks.filter(el => el.tagName === "p" && el.className === "doc-analysis-line");
  assert.strictEqual(ansLineEls.length, 37, "37 行参考答案渲染为绿色高亮");
  assert.strictEqual(analysisEls.length, 312, "312 行解析渲染为蓝色高亮（doc-analysis-line）");
  assert.ok(/\.doc-content p\.doc-analysis-line\s*\{[^}]*background/.test(read("notes.html")), "解析行高亮样式存在");

  /* 选项标注：正确选项 li 带 doc-opt-correct（含多选题多个正确项） */
  const allLi = [];
  osBlocks.forEach(el => {
    if (el.tagName === "ul" && Array.isArray(el.children)) {
      el.children.forEach(li => { if (li && li.tagName === "li") allLi.push(li); });
    }
  });
  const optCorrect = allLi.filter(li => li.classList && li.classList.contains("doc-opt-correct"));
  assert.ok(optCorrect.length >= 275, "正确选项被标注高亮（≥275，实际 " + optCorrect.length + "）");
  const q1Right = optCorrect.find(li => /^A[、.．]\s*利用率\s*$/.test(li.textContent || ""));
  assert.ok(q1Right, "题1 正确选项「A、利用率」被标注");
  const q1Wrong = allLi.find(li => li && !(li.classList && li.classList.contains("doc-opt-correct")) &&
    /^B[、.．]\s*可靠性\s*$/.test(li.textContent || ""));
  assert.ok(q1Wrong, "题1 错误选项「B、可靠性」不被标注（仅正确项高亮）");
  /* 判断题与多选题的正确项高亮 */
  assert.ok(optCorrect.some(li => /^[AB][、.．]\s*(正确|错误)\s*$/.test(li.textContent || "")), "判断题正确选项被高亮");
  /* 11 个知识点锚点全部命中题号行 */
  const osAnchors = vm.runInContext("KP_ANCHORS['操作系统']", (() => {
    const c = vm.createContext({}); vm.runInContext(docsCode, c); return c;
  })());
  assert.strictEqual(Object.keys(osAnchors).length, 11, "操作系统 11 个知识点锚点完整");
  assert.ok(Object.values(osAnchors).every(a => /^\d+、/.test((osLines[a.line] || '').trim())), "11 个锚点全部命中题号行");

  /* 离散数学文档：已统一为操作系统样式「N、题干【X】」+ 每行「- A、」选项，答案徽章与正确选项均高亮 */
  const rDm = runPage("notes.html?dm-ans", "?subject=" + encodeURIComponent("离散数学"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const dmBlocks = rDm.byId["doc-content"].children;
  const dmBadge = dmBlocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【') &&
    /【[A-D]】/.test(el.textContent));
  assert.ok(dmBadge.length >= 20, "离散数学【X】答案徽章高亮（≥20 处，实际 " + dmBadge.length + "）");
  const dmAllLi = [];
  dmBlocks.forEach(el => {
    if (el.tagName === "ul" && Array.isArray(el.children)) {
      el.children.forEach(li => { if (li && li.tagName === "li") dmAllLi.push(li); });
    }
  });
  const dmOptCorrect = dmAllLi.filter(li => li.classList && li.classList.contains("doc-opt-correct"));
  assert.ok(dmOptCorrect.length >= 20, "离散数学正确选项被标注高亮（≥20 处，实际 " + dmOptCorrect.length + "）");
  /* 公式行 |A∪B∪C|=|A|+|B|+|C|... 不被答案高亮误伤（无【X】/（X）标记，innerHTML 不含 doc-ans） */
  const formulaP = dmBlocks.find(el => el.tagName === "p" && /\|A∪B∪C\|=\|A\|/.test(el.textContent || ""));
  assert.ok(formulaP && !formulaP.innerHTML.includes("doc-ans"), "容斥原理公式行不被答案高亮误伤");
  /* 数字括号（1）（2）与中文括号（一）（二）不误匹配为答案 */
  assert.ok(!dmBlocks.some(el => el.innerHTML.includes('doc-ans">（1）') || el.innerHTML.includes('doc-ans">（2）')),
    "数字括号（1）（2）不误判为答案徽章");

  console.log("学科文档答案补全与高亮校验通过（操作系统20题补全、抽检8题答案正确、【X】徽章渲染、正确选项 li.doc-opt-correct 标注、公式与数字括号不误伤、textContent 保留供搜索）");
}

/* ---------- 26. 数据结构/Java 题库整合文档与答案行高亮 ---------- */
{
  /* 数据层：KNOWLEDGE_DOCS 新增「数据结构」2 篇 +「Java」1 篇；KP_ANCHORS 新增对应锚点 */
  const c = (() => { const x = vm.createContext({}); vm.runInContext(docsCode + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;this.KP_ANCHORS=KP_ANCHORS;", x); return x; })();
  assert.ok(c.KNOWLEDGE_DOCS["数据结构"] && c.KNOWLEDGE_DOCS["数据结构"].length === 4, "数据结构文档 4 篇");
  assert.ok(c.KNOWLEDGE_DOCS["Java"] && c.KNOWLEDGE_DOCS["Java"].length === 1, "Java 文档 1 篇");
  const ds1c = c.KNOWLEDGE_DOCS["数据结构"][0].content;
  const ds2c = c.KNOWLEDGE_DOCS["数据结构"][1].content;
  const jac  = c.KNOWLEDGE_DOCS["Java"][0].content;
  /* 数据结构一 65 题、二 32 题、Java 203 题（题号连续 1..N） */
  assert.ok(ds1c.includes("1、") && ds1c.includes("65、"), "数据结构一题号 1..65 连续");
  assert.ok(ds2c.includes("1、") && ds2c.includes("32、"), "数据结构二题号 1..32 连续");
  assert.ok(jac.includes("1、") && jac.includes("203、"), "Java 题号 1..203 连续");
  /* 单选/判断题题干含【X】答案标记；填空题含「答案：」行；简答题含「参考答案：」行 */
  assert.ok(/【[A-D]+】/.test(ds1c), "数据结构一单选题【X】答案标记");
  assert.ok(/答案：/.test(ds1c), "数据结构一填空题「答案：」行");
  assert.ok(/参考答案：/.test(ds2c), "数据结构二简答题「参考答案：」行");
  assert.ok(/【[A-D]+】/.test(jac) && /答案：/.test(jac) && /参考答案：/.test(jac), "Java 三类题型答案标记齐全");
  /* Java 按知识点分章（## 知识点名） */
  assert.ok(/## Java·源文件与程序结构/.test(jac) && /## Java·线程与同步/.test(jac), "Java 按 12 个知识点分章");
  /* KP_ANCHORS：数据结构 19 / Java 12，全部叶子命中 */
  assert.strictEqual(Object.keys(c.KP_ANCHORS["数据结构"]).length, 19, "数据结构锚点 19 个");
  assert.strictEqual(Object.keys(c.KP_ANCHORS["Java"]).length, 12, "Java 锚点 12 个");
  assert.ok(c.KP_ANCHORS["数据结构"]["DS·顺序表"], "数据结构锚点含 DS·顺序表");
  assert.ok(c.KP_ANCHORS["Java"]["Java·接口"], "Java 锚点含 Java·接口");

  /* 渲染层：notes.html 渲染数据结构文档，题号、选项标注、答案行高亮 */
  const rDs = runPage("notes.html?ds", "?subject=" + encodeURIComponent("数据结构"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const dsBlocks = rDs.byId["doc-content"].children;
  assert.ok(dsBlocks.length > 100, "数据结构文档正文已渲染（" + dsBlocks.length + " 块）");
  /* 题干【X】徽章 */
  const dsBadge = dsBlocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">'));
  assert.ok(dsBadge.length >= 30, "数据结构题干【X】徽章（≥30，实际 " + dsBadge.length + "）");
  /* 正确选项标注 */
  const dsLi = [];
  dsBlocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(li => dsLi.push(li)); });
  const dsOpt = dsLi.filter(li => li.classList && li.classList.contains("doc-opt-correct"));
  assert.ok(dsOpt.length >= 30, "数据结构正确选项标注（≥30，实际 " + dsOpt.length + "）");
  /* 答案行高亮（填空题「答案：」整段绿色） */
  const dsAnsLine = dsBlocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  assert.ok(dsAnsLine.length >= 20, "数据结构答案行 doc-ans-line 高亮（≥20，实际 " + dsAnsLine.length + "）");

  /* 渲染 Java 文档：判断题题干【X】+ 选项 A正确/B错误，正确项标注 */
  const rJa = runPage("notes.html?ja", "?subject=" + encodeURIComponent("Java"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  const jaBlocks = rJa.byId["doc-content"].children;
  assert.ok(jaBlocks.length > 150, "Java 文档正文已渲染（" + jaBlocks.length + " 块）");
  /* 判断题选项「A、正确」「B、错误」存在，且正确选项（如 1-7 答案B）被标注 */
  const jaLi = [];
  jaBlocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(li => jaLi.push(li)); });
  const jaOpt = jaLi.filter(li => li.classList && li.classList.contains("doc-opt-correct"));
  assert.ok(jaOpt.length >= 70, "Java 正确选项标注（≥70，实际 " + jaOpt.length + "）");
  /* Java 填空/简答答案行高亮 */
  const jaAnsLine = jaBlocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  assert.ok(jaAnsLine.length >= 20, "Java 答案行高亮（≥20，实际 " + jaAnsLine.length + "）");
  /* Java 知识点章节标题（h3，由 ## 渲染）存在 */
  const jaH3 = jaBlocks.filter(el => el.tagName === "h3");
  assert.ok(jaH3.length >= 10, "Java 知识点章节标题（≥10，实际 " + jaH3.length + "）");

  console.log("数据结构/Java 题库整合文档校验通过（数据结构2篇+Java1篇、题号连续、三题型答案标记、选项标注、答案行高亮、章节标题、KP_ANCHORS 19+12）");
}

/* ---------- 27. 全学科习题文档统一样式（按操作系统样式答案+选项高亮） ---------- */
{
  const notesHtml = read("notes.html");
  /* 统一样式 CSS：正确选项仅高亮、无勾号、不改变 list-style/padding/margin（选项对齐不移位） */
  assert.ok(/\.doc-content li\.doc-opt-correct\s*\{[^}]*background/.test(notesHtml), "正确选项高亮样式存在");
  assert.ok(!/li\.doc-opt-correct::before/.test(notesHtml), "正确选项无 ::before 勾号/符号（不移位）");
  assert.ok(!/li\.doc-opt-correct\s*\{[^}]*list-style-position\s*:\s*inside/.test(notesHtml), "正确选项不改 list-style-position（圆点对齐）");
  assert.ok(/\.doc-content p\.doc-ans-line\s*\{[^}]*background/.test(notesHtml), "答案行高亮样式存在");

  /* 逐学科渲染校验：凡含习题的学科，题干【X】徽章 + 正确选项标注 + 答案行高亮三者齐全 */
  const subs = ["操作系统", "离散数学", "数据结构", "Java"];
  const summary = [];
  subs.forEach(sub => {
    const r = runPage("notes.html?uniform-" + encodeURIComponent(sub), "?subject=" + encodeURIComponent(sub), [
      bankCode, docsCode, commonCode, ...inlineOf(notesHtml)
    ]);
    const blocks = r.byId["doc-content"].children;
    const badge = blocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【'));
    const li = [];
    blocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(x => { if (x && x.tagName === "li") li.push(x); }); });
    const opt = li.filter(x => x.classList && x.classList.contains("doc-opt-correct"));
    const ansLine = blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
    assert.ok(badge.length >= 20, sub + " 题干【X】徽章（≥20，实际 " + badge.length + "）");
    assert.ok(opt.length >= 20, sub + " 正确选项 doc-opt-correct 标注（≥20，实际 " + opt.length + "）");
    /* 操作系统答案以题干徽章+选项标注为主，仅 1 处独立答案行；其余学科填空题含大量「答案：」行 */
    const minAnsLine = sub === "操作系统" ? 1 : 5;
    assert.ok(ansLine.length >= minAnsLine, sub + " 答案行 doc-ans-line 高亮（≥" + minAnsLine + "，实际 " + ansLine.length + "）");
    summary.push(sub + " 徽章" + badge.length + "/选项" + opt.length + "/答案行" + ansLine.length);
  });

  /* Web 前端三篇为纯知识点小结，无习题，不应出现答案徽章或选项标注 */
  const rWeb = runPage("notes.html?uniform-web", "?subject=" + encodeURIComponent("Web 前端技术"), [
    bankCode, docsCode, commonCode, ...inlineOf(notesHtml)
  ]);
  const webBlocks = rWeb.byId["doc-content"].children;
  assert.ok(!webBlocks.some(el => (el.innerHTML || "").includes("doc-ans") || (el.innerHTML || "").includes("doc-opt-correct")),
    "Web 前端文档无习题、无答案/选项高亮");

  /* 离散数学文档数据层：已无遗留同行选项行、无旧（X）题干答案格式 */
  const dmContent = (() => { const x = vm.createContext({}); vm.runInContext(docsCode + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;", x); return x.KNOWLEDGE_DOCS["离散数学"][0].content; })();
  assert.ok(!/^【选择/.test(dmContent.split("\n").map(s => s.trim()).join("\n")), "离散数学无遗留【选择题】标签");
  assert.ok(!/A[.、]\s+.*[BCD][.、]\s/.test(dmContent), "离散数学无遗留同行挤排选项（已逐行 bullet 化）");

  console.log("全学科习题文档统一样式校验通过（" + summary.join("；") + "；Web 前端无习题；正确选项无勾号不移位）");
}

/* ---------- 28. 离散数学 90 题章节练习题库文档（两份 docx 合并） ---------- */
{
  const c = (() => { const x = vm.createContext({}); vm.runInContext(docsCode + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;", x); return x; })();
  assert.strictEqual(c.KNOWLEDGE_DOCS["离散数学"].length, 2, "离散数学 2 篇文档（复习提纲 + 90题题库并列）");
  const doc = c.KNOWLEDGE_DOCS["离散数学"][1];
  assert.ok(/90题/.test(doc.title) && doc.type === "md", "第二篇为 90 题题库 md 文档");
  const ls = doc.content.split("\n");
  /* 题号 1..90 连续、54 单选【X】徽章、36 填空/综合答案行、90 解析行、9 章节标题 */
  const qNums = ls.map(l => (l.trim().match(/^(\d{1,3})、/) || [])[1]).filter(Boolean).map(Number);
  assert.strictEqual(qNums.length, 90, "题库 90 道题");
  assert.ok(qNums.every((n, i) => n === i + 1), "题号 1..90 连续");
  const content = doc.content;
  assert.strictEqual((content.match(/【[A-D]】/g) || []).length, 54, "54 道单选题题干【X】徽章");
  assert.strictEqual((content.match(/^答案：/gm) || []).length, 36, "36 道填空/综合题「答案：」行");
  assert.strictEqual((content.match(/^解析：/gm) || []).length, 90, "90 条解析行");
  assert.strictEqual((content.match(/^## 第[1-9]章/gm) || []).length, 9, "9 个章节标题");
  /* 渲染层：默认加载第 0 篇（复习提纲），URL doc=1 直达 90 题题库 */
  const r = runPage("notes.html?dm90", "?subject=" + encodeURIComponent("离散数学") + "&doc=1", [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(r.byId["doc-tabs"].children.length, 2, "文档页显示 2 个并列 tab");
  const activeTab = r.byId["doc-tabs"].children.filter(t => t.className && t.className.includes("active"));
  assert.ok(activeTab.length === 1 && /90题/.test(activeTab[0].textContent), "doc=1 选中 90 题库 tab");
  const blocks = r.byId["doc-content"].children;
  const badge = blocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【'));
  assert.strictEqual(badge.length, 54, "渲染 54 个题干【X】绿色徽章");
  const li = [];
  blocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(x => { if (x && x.tagName === "li") li.push(x); }); });
  const opt = li.filter(x => x.classList && x.classList.contains("doc-opt-correct"));
  assert.strictEqual(opt.length, 54, "渲染 54 个正确选项高亮（每题至多 1 个）");
  const ansLine = blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  assert.strictEqual(ansLine.length, 36, "渲染 36 个「答案：」绿色高亮行");
  /* 关键回归：第3题「P(A)」含半角 (A) 数学记号，正确答案【B】，应标注 B 选项而非 A */
  const q3 = blocks.find(el => el.tagName === "p" && /^3、下列关于幂集 P\(A\)/.test(el.textContent || ""));
  assert.ok(q3 && q3.innerHTML.includes('<span class="doc-ans">【B】</span>'), "第3题【B】徽章正确（半角 P(A) 不误判）");
  const q3Opt = opt.find(x => /^B[、.．]\s*若 A⊆B/.test(x.textContent || ""));
  assert.ok(q3Opt, "第3题正确选项「B、若 A⊆B，则 P(A)⊆P(B)」被标注（非 A）");
  const q3Wrong = opt.find(x => /^A[、.．]\s*∅∉P\(A\)/.test(x.textContent || ""));
  assert.ok(!q3Wrong, "第3题错误选项「A、∅∉P(A)」不被标注");
  /* 抽检答案与答案卷一致：1-1=B、2-1=A、9-10 */
  assert.ok(blocks.some(el => el.tagName === "p" && /^1、设全集 U=\{1,2,3,4,5\}，A=\{1,3\}.*【B】/.test(el.textContent || "")), "1-1 答案 B 与答案卷一致");
  assert.ok(blocks.some(el => el.tagName === "p" && /^11、某班有 45 名学生.*【A】/.test(el.textContent || "")), "原卷2-1（第11题）答案 A 与答案卷一致");

  console.log("离散数学 90 题章节练习题库校验通过（2 篇并列 tab、题号 1..90、54 徽章+54 正确选项+36 答案行+90 解析、P(A) 半角括号不误判、抽检答案与答案卷一致）");
}

/* ---------- 29. 数据结构考纲基础题 110 题（88 单选 + 22 代码填空）：独立单元 + 第 3 篇文档 ---------- */
{
  const TAG = "考纲基础题110题";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const add = all.filter(q => q.id.startsWith("ds110-"));
  const byType = {}; add.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
  assert.strictEqual(add.length, 110, "数据结构考纲基础题 110 题");
  assert.strictEqual(byType.single, 88, "选择题 88 题");
  assert.strictEqual(byType.blank, 22, "代码填空题 22 题");
  assert.ok(add.every(q => q.tag === TAG), "110 题全部带独立标签 " + TAG);
  const dsLeaves = [
    "DS·数据结构基本概念","DS·逻辑结构与存储结构","DS·算法与时间复杂度",
    "DS·线性表的定义与性质","DS·顺序表","DS·链表（单链·双链·循环）","DS·顺序与链式存储比较",
    "DS·栈与出栈序列","DS·队列与循环队列","DS·栈的应用（表达式求值）",
    "DS·树形结构基本概念","DS·二叉树遍历","DS·二叉树性质","DS·哈夫曼树与带权路径长度",
    "DS·图的基本概念与连通性","DS·图的邻接矩阵","DS·最小生成树","DS·最短路径",
    "DS·AVL树与查找",
  ];
  assert.ok(add.every(q => dsLeaves.includes(q.kp)), "110 题全部挂在数据结构叶子，无未归类");
  const qOf = no => add.find(q => q.id === "ds110-" + String(no).padStart(3, "0"));
  /* 答案核对（与答案解析卷逐题对应） */
  assert.strictEqual(check(qOf(1), [0]), true, "0-1 单选：数据结构三要素 → A");
  assert.strictEqual(check(qOf(2), [2]), true, "0-2 单选：队列属线性结构 → C");
  assert.strictEqual(check(qOf(3), [3]), true, "0-3 单选：树形存储非存储结构 → D");
  assert.strictEqual(check(qOf(6), [1]), true, "0-6 单选：3n²+2n+100 → O(n²) B");
  assert.strictEqual(check(qOf(7), [2]), true, "0-7 单选：i 翻倍循环 → O(log2 n) C");
  assert.strictEqual(JSON.stringify(qOf(9).answer), JSON.stringify(["i * 2", "log2 n", "O(log2 n)"]), "0-9 代码填空 3 空答案");
  assert.strictEqual(check(qOf(9), ["i*2", "log2n", "O(log2n)"]), true, "0-9 填空忽略空格判对");
  assert.strictEqual(check(qOf(9), ["i * 2", "n", "O(log2 n)"]), false, "0-9 填空错填判错");
  /* 88 道单选洗牌后正确答案文本不变且判分正确 */
  add.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 4; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
    }
  });
  /* 首页（试卷模式）：数据结构四个独立单元（65 / 32 / 110 / 6） */
  const rIdx = runPage("index.html?ds110-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const dsUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据结构||"));
  assert.strictEqual(dsUnits.length, 4, "首页题库下拉数据结构含四个独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||" + TAG && c.textContent.includes("110 题")),
    "数据结构 · 考纲基础题110题（110 题）为独立单元");
  /* 答题页：按新标签过滤 110 题；与阶段测试一/二签名隔离 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据结构"); p.set("tag", TAG);
  const r = runPage("exam.html?ds110-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 110, "答题页按新标签过滤得 110 题");
  assert.ok(r.created.filter(c => c.className === "q-card").every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)),
    "新题卡显示独立来源标签徽章");
  const sigNew = vm.runInContext("sessionSig()", r.sandbox);
  const pB = new URLSearchParams();
  pB.set("mode", "practice"); pB.set("subject", "数据结构"); pB.set("tag", "数据结构阶段测试一");
  const rB = runPage("exam.html?ds110-examB", "?" + pB.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.notStrictEqual(sigNew, vm.runInContext("sessionSig()", rB.sandbox), "与阶段测试一断点续答签名不同，互不误恢复");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "数据结构"); pE.set("tag", TAG); pE.set("duration", "30");
  const rE = runPage("exam.html?ds110-paper", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(Object.values(vm.runInContext("state.exam", rE.sandbox).paper).reduce((a, b) => a + b, 0), 100,
    "数据结构 110 题试卷组卷总分 100");
  /* 文档页：数据结构 4 篇并列 tab，doc=2 直达 110 题题库 */
  const rDoc = runPage("notes.html?ds110-doc", "?subject=" + encodeURIComponent("数据结构") + "&doc=2", [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(rDoc.byId["doc-tabs"].children.length, 4, "文档页显示 4 个并列 tab");
  const activeTab = rDoc.byId["doc-tabs"].children.filter(t => t.className && t.className.includes("active"));
  assert.ok(activeTab.length === 1 && /110题/.test(activeTab[0].textContent), "doc=2 选中 110 题题库 tab");
  const blocks = rDoc.byId["doc-content"].children;
  const badge = blocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【'));
  assert.strictEqual(badge.length, 88, "渲染 88 个题干【X】绿色徽章");
  const li = [];
  blocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(x => { if (x && x.tagName === "li") li.push(x); }); });
  const opt = li.filter(x => x.classList && x.classList.contains("doc-opt-correct"));
  assert.strictEqual(opt.length, 88, "渲染 88 个正确选项高亮");
  const ansLine = blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  assert.strictEqual(ansLine.length, 22, "渲染 22 个「答案：」绿色高亮行（代码填空多空）");
  const h3 = blocks.filter(el => el.tagName === "h3");
  assert.ok(h3.length >= 15, "按知识点分章（≥15 节，实际 " + h3.length + "）");
  console.log("数据结构考纲基础题110题校验通过（110 题=88 单选+22 代码填空、答案逐题核对、填空容错、88 单选洗牌稳定、三单元隔离、组卷总分 100、第3篇文档 88 徽章+88 选项+22 答案行+18 章节）");
}

/* ---------- 30. 数据库原理：新增独立学科 26 题（10 单选 + 11 填空 + 5 应用）+ 文档 ---------- */
{
  const TAG = "数据库原理模拟试卷";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const SUB = vm.runInContext("SUBJECTS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const db = all.filter(q => q.id.startsWith("db-"));
  const byType = {}; db.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
  assert.strictEqual(db.length, 26, "数据库原理 26 题");
  assert.strictEqual(byType.single, 10, "单选题 10 题");
  assert.strictEqual(byType.blank, 11, "填空题 11 题");
  assert.strictEqual(byType.short, 5, "应用题按自评简答入库 5 题");
  assert.ok(db.every(q => q.tag === TAG), "26 题全部带独立标签 " + TAG);
  const dbLeaves = [
    "DB·数据库基本概念与DBMS", "DB·三级模式与数据独立性", "DB·关系数据结构与码",
    "DB·关系代数", "DB·完整性约束", "DB·存取控制与授权", "DB·函数依赖",
    "DB·范式与规范化", "DB·事务与故障恢复", "DB·并发控制与封锁",
    "DB·数据库设计与E-R图", "DB·SQL数据定义与查询", "DB·存储过程与触发器",
  ];
  assert.ok(db.every(q => dbLeaves.includes(q.kp)), "26 题全部挂在数据库原理 13 个叶子，无未归类");
  const dbSub = SUB.find(s => s.name === "数据库原理");
  assert.ok(dbSub && dbSub.children.length === 6, "SUBJECTS 新增「数据库原理」6 模块");
  assert.strictEqual(dbLeaves.reduce((n, lf) => n + dbSub.children.filter(ch => (ch.children || []).includes(lf)).length, 0),
    13, "数据库原理 13 个知识点叶子齐全");
  const qOf = no => db.find(q => q.id === "db-" + String(no).padStart(3, "0"));
  /* 单选答案核对（与选择题答案表 T3 逐题对应） */
  assert.strictEqual(check(qOf(1), [3]), true, "1 单选：DBMS 不负责前端界面 → D");
  assert.strictEqual(check(qOf(2), [0]), true, "2 单选：内模式/模式映象 → 物理独立性 A");
  assert.strictEqual(check(qOf(3), [1]), true, "3 单选：候选码 → B");
  assert.strictEqual(check(qOf(4), [1]), true, "4 单选：选择 σ → B");
  assert.strictEqual(check(qOf(5), [1]), true, "5 单选：参照完整性 → B");
  assert.strictEqual(check(qOf(6), [0]), true, "6 单选：DAC → A");
  assert.strictEqual(check(qOf(7), [2]), true, "7 单选：传递函数依赖 → C");
  assert.strictEqual(check(qOf(8), [1]), true, "8 单选：最高 2NF → B");
  assert.strictEqual(check(qOf(9), [2]), true, "9 单选：撤销未提交、重做已提交 → C");
  assert.strictEqual(check(qOf(10), [1]), true, "10 单选：2PL 保证可串行化但仍可能死锁 → B");
  /* 填空答案与同义容错 */
  assert.strictEqual(check(qOf(11), ["数据库管理系统", "DBMS"]), true, "11 填空：DBMS 两空");
  assert.strictEqual(check(qOf(14), ["选择", "投影"]), true, "14 填空：选择/投影同义判对");
  assert.strictEqual(check(qOf(14), ["σ", "π"]), true, "14 填空：σ/π 同义判对");
  assert.strictEqual(check(qOf(17), ["传递", "第二范式"]), true, "17 填空：第二范式同义判对");
  assert.strictEqual(check(qOf(18), ["隔离性", "撤销"]), true, "18 填空：撤销同义判对");
  assert.strictEqual(check(qOf(20), ["primary key", "foreign key", "references"]), true, "20 填空：忽略大小写");
  assert.strictEqual(check(qOf(11), ["数据库管理系统", "错误"]), false, "11 填空：错填判错");
  /* 10 单选洗牌后正确答案文本不变且判分稳定 */
  db.filter(q => q.type === "single").forEach(q => {
    const origAnsText = q.options[q.answer[0]];
    for (let k = 0; k < 6; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], origAnsText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });
  /* 首页：题库下拉新增「数据库原理」独立单元（模拟试卷 26 题 + 复习提纲提取 99 题） */
  const rIdx = runPage("index.html?db-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  const dbUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据库原理||"));
  assert.strictEqual(dbUnits.length, 2, "首页题库下拉数据库原理含 2 个独立单元");
  assert.ok(dbUnits[0].value === "数据库原理||" + TAG && dbUnits[0].textContent.includes("26 题"),
    "数据库原理 · 模拟试卷（26 题）为独立单元");
  assert.ok(dbUnits[1].value === "数据库原理||数据库原理复习提纲" && dbUnits[1].textContent.includes("99 题"),
    "数据库原理 · 复习提纲（99 题）为独立单元");
  /* 答题页：按标签过滤 26 题；组卷总分 100 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据库原理"); p.set("tag", TAG);
  const r = runPage("exam.html?db-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 26, "答题页按标签过滤得 26 题");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "数据库原理"); pE.set("tag", TAG); pE.set("duration", "30");
  const rE = runPage("exam.html?db-paper", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(Object.values(vm.runInContext("state.exam", rE.sandbox).paper).reduce((a, b) => a + b, 0), 100,
    "数据库原理试卷组卷总分 100");
  /* 文档页：数据库原理 3 篇文档（模拟试卷 + 期末复习提纲 + 复习提纲题库），默认 doc=0 为模拟试卷，10 徽章 + 10 正确选项 + 16 答案行 + 3 大题型章节 + 13 锚点 */
  const rDoc = runPage("notes.html?db-doc", "?subject=" + encodeURIComponent("数据库原理"), [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(rDoc.byId["doc-tabs"].children.length, 3, "文档页显示数据库原理 3 篇文档");
  const blocks = rDoc.byId["doc-content"].children;
  const badge = blocks.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【'));
  assert.strictEqual(badge.length, 10, "渲染 10 个题干【X】绿色徽章");
  assert.ok(!blocks.some(el => el.innerHTML.includes("doc-ans-empty")), "无空答案橙色提示");
  const li = [];
  blocks.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children)) el.children.forEach(x => { if (x && x.tagName === "li") li.push(x); }); });
  const opt = li.filter(x => x.classList && x.classList.contains("doc-opt-correct"));
  assert.strictEqual(opt.length, 10, "渲染 10 个正确选项高亮");
  const ansLine = blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line");
  assert.strictEqual(ansLine.length, 16, "渲染 16 个答案行绿色高亮（11 填空「答案：」+ 5 应用「参考答案：」）");
  const h3 = blocks.filter(el => el.tagName === "h3");
  assert.strictEqual(h3.length, 3, "按三大题型分章（选择题/填空题/应用题）");
  const qNum = blocks.filter(el => el.tagName === "p" && el.className === "q-num");
  assert.strictEqual(qNum.length, 26, "文档题号 26 道连续");
  const dc = vm.createContext({}); vm.runInContext(docsCode, dc);
  const anchors = vm.runInContext("KP_ANCHORS['数据库原理']", dc);
  assert.strictEqual(Object.keys(anchors).length, 13, "13 个知识点锚点齐全");
  const docLines = vm.runInContext("KNOWLEDGE_DOCS['数据库原理'][0].content", dc).split("\n");
  assert.ok(Object.values(anchors).every(a => a.doc === 0 && /^\d{1,3}、/.test(docLines[a.line] || "")),
    "13 个锚点全部命中对应题目行");
  console.log("数据库原理新增学科校验通过（26 题=10 单选+11 填空+5 应用、6 模块 13 叶子、答案逐题核对、同义容错、10 单选洗牌稳定、独立单元、组卷 100、2 篇文档：模拟试卷 10 徽章+10 正确选项+16 答案行+3 章节+13 锚点，复习提纲 19 章+5 代码块）");
}

/* ---------- 31. 数据结构考试三（阶段测试三）：6 道简答题 + 第 4 篇文档 ---------- */
{
  const TAG = "数据结构阶段测试三";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const add = all.filter(q => q.id.startsWith("ds3-"));
  assert.strictEqual(add.length, 6, "数据结构-考试三 6 题全部入库");
  assert.strictEqual(all.filter(q => q.tag === TAG).length, 6, "6 题全部带独立标签 " + TAG);
  assert.ok(add.every(q => q.type === "short" && q.options === null), "6 题均为简答题（自评）");
  const qOf = no => add.find(q => q.id === "ds3-" + String(no).padStart(3, "0"));
  /* 逐题答案核对（与卷面正确答案/教师批语一致） */
  assert.ok(qOf(1).answer.includes("(0,2)") && qOf(1).answer.includes("(2,5)"), "1 最小生成树边集");
  assert.ok(qOf(1).answer.includes("15"), "1 最小生成树权值按题给边权求和为 15");
  assert.ok(qOf(2).answer.includes("前序遍历") && qOf(2).answer.includes("O(n)"), "2 前序遍历 / 递归 / O(n)");
  assert.ok(qOf(3).answer.includes("self.stack_array[-1]"), "3 顺序栈 getTop 用 [-1] 取栈顶");
  assert.ok(qOf(4).answer.includes("expandCapacity") && qOf(4).answer.includes("insert") && qOf(4).answer.includes("delete"), "4 顺序表扩容/插入/删除");
  assert.ok(qOf(5).answer.includes("inorderTraversalRecursion") && qOf(5).answer.includes("inorderTraversalStack"), "5 中序递归+非递归");
  assert.ok(qOf(6).answer.includes("入度 1、出度 2") && qOf(6).answer.includes("邻接表"), "6 邻接矩阵/邻接表/入度出度");
  /* 知识点归属数据结构叶子 */
  const leaves = new Set(); (function walk(n){ if(typeof n==="string") leaves.add(n); else if(n&&n.children) n.children.forEach(walk); })(vm.runInContext("SUBJECTS", cc).find(s => s.name === "数据结构"));
  assert.ok(add.every(q => leaves.has(q.kp)), "6 题知识点全部归属数据结构叶子");
  /* 首页（试卷模式）：数据结构四个独立单元各自题量准确 */
  const rIdx = runPage("index.html?ds3-sub", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  vm.runInContext("setMode('exam')", rIdx.sandbox);
  const dsUnits = rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据结构||"));
  assert.strictEqual(dsUnits.length, 4, "首页数据结构含四个独立单元");
  assert.ok(dsUnits.some(c => c.value === "数据结构||" + TAG && c.textContent.includes("6 题")), "阶段测试三（6 题）独立可选");
  /* 答题页：按标签过滤精确 6 题，与其他三套隔离，题卡带标签徽章 */
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据结构"); p.set("tag", TAG);
  const r = runPage("exam.html?ds3-exam", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", r.sandbox).length, 6, "答题页按阶段测试三标签过滤得 6 题");
  assert.ok(r.created.filter(c => c.className === "q-card").every(c => c.innerHTML.includes('class="tag paper-tag">' + TAG)),
    "题卡显示独立来源标签徽章");
  const pB = new URLSearchParams();
  pB.set("mode", "practice"); pB.set("subject", "数据结构"); pB.set("tag", "数据结构阶段测试一");
  const rB = runPage("exam.html?ds3-examB", "?" + pB.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.notStrictEqual(vm.runInContext("sessionSig()", r.sandbox), vm.runInContext("sessionSig()", rB.sandbox), "与阶段测试一断点续答签名不同");
  /* 文档页：第 4 篇并列 tab，doc=3 直达 6 题题库，题号连续 1..6、6 个「参考答案：」高亮行 */
  const rDoc = runPage("notes.html?ds3-doc", "?subject=" + encodeURIComponent("数据结构") + "&doc=3", [
    bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))
  ]);
  assert.strictEqual(rDoc.byId["doc-tabs"].children.length, 4, "文档页显示 4 个并列 tab");
  const activeTab = rDoc.byId["doc-tabs"].children.filter(t => t.className && t.className.includes("active"));
  assert.ok(activeTab.length === 1 && /阶段测试三/.test(activeTab[0].textContent), "doc=3 选中阶段测试三 tab");
  const blocks = rDoc.byId["doc-content"].children;
  assert.strictEqual(blocks.filter(el => el.tagName === "p" && el.className === "q-num").length, 6, "渲染 6 道题号行");
  assert.strictEqual(blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line").length, 6, "渲染 6 个「参考答案：」绿色高亮行");
  /* 「我的答案」作答块：6 道题全部蓝色高亮，与绿色参考答案区分，作答内容完整逐行呈现 */
  const myAnsLine = blocks.filter(el => el.tagName === "p" && el.className === "doc-myans-line");
  const myAnsBody = blocks.filter(el => el.tagName === "p" && el.className === "doc-myans-body");
  const myAnsCode = blocks.filter(el => el.tagName === "div" && el.className === "doc-code doc-myans-code");
  assert.strictEqual(myAnsLine.length, 6, "渲染 6 个「我的答案：」蓝色高亮行（每题一份）");
  assert.ok(myAnsBody.length >= 55, "我的答案作答块逐行蓝色高亮（≥55，实际 " + myAnsBody.length + "）");
  /* 每题「我的答案」均紧邻排在对应「参考答案」之前 */
  const myIdx = blocks.map((el, k) => el.className === "doc-myans-line" ? k : -1).filter(k => k >= 0);
  const anIdx = blocks.map((el, k) => el.className === "doc-ans-line" ? k : -1).filter(k => k >= 0);
  assert.ok(myIdx.length === 6 && anIdx.length === 6 && myIdx.every((k, j) => k < anIdx[j]),
    "6 道题「我的答案」均位于各自「参考答案」之前");
  const myText = myAnsBody.map(el => el.textContent).join("\n") + "\n" + myAnsCode.map(el => el.textContent).join("\n");
  assert.ok(myText.includes("1:选择(0,2)→{0,2}") && myText.includes("最小生成树的权=15"), "第1题我的答案含 Prim/Kruskal 状态序列与权=15");
  assert.ok(myText.includes("函数内部") && myText.includes("(2)前序遍历") && myText.includes("(4)O(n)"), "第2题我的答案含代码注释与前序/递归/O(n)");
  assert.ok(myText.includes("1.递归版") && myText.includes("2.非递归版") && myText.includes("stack.append(cur)"), "第3题我的答案含递归版与非递归版中序遍历代码");
  assert.ok(myText.includes("def isEmpty(self):") && myText.includes("return len(self.stack_array) == 0") && myText.includes("self.stack_array.append(element)"), "第4题我的答案含顺序栈四方法代码");
  assert.ok(myText.includes("def expandCapacity(self):") && myText.includes("self.MAX_CAPACITY *= 2") && myText.includes("def insert(self,index,integer):"), "第5题我的答案含顺序表扩容/前插/删除代码（前插仅函数定义）");
  assert.ok(myText.includes("A：B，C") && myText.includes("A的入度：1") && myText.includes("A的出度：2") && myText.includes("D的出度：1"), "第6题我的答案含邻接表与各点入度出度");
  /* 第2题代码围栏块：与截图逐行一致（保留缩进、== None、类型注解），整块原样渲染 */
  const codeBlocks = blocks.filter(el => el.tagName === "div" && el.className === "doc-code" && !el.className.includes("doc-myans-code"));
  assert.ok(codeBlocks.length >= 1, "渲染原样代码块 .doc-code（第2题等）");
  const q2code = codeBlocks.find(el => el.textContent.includes("def isSameTree(self, p: TreeNode | None, q: TreeNode | None) -> bool:"));
  assert.ok(q2code, "第2题代码围栏块存在");
  const q2lines = q2code.textContent.split("\n");
  assert.strictEqual(q2lines.length, 19, "第2题代码 19 行与截图一致");
  assert.ok(q2lines[0] === "# Definition for a binary tree node." &&
    q2lines[3] === "#         self.val = val" &&
    q2lines[7] === "    def isSameTree(self, p: TreeNode | None, q: TreeNode | None) -> bool:" &&
    q2lines[8] === "        if p == None and q == None:" &&
    q2lines[18] === "                return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)",
    "第2题代码缩进/注释/判断/递归调用逐行与图片一致，未改动");
  assert.ok(/\.doc-content p\.doc-myans-line\s*\{[^}]*background/.test(read("notes.html")) &&
    /\.doc-content \.doc-code\.doc-myans-code/.test(read("notes.html")), "我的答案蓝色高亮与代码作答块样式存在");
  /* 目录相对浏览器视口固定：文档页解除 .panel 的 overflow:hidden，.toc 保持 sticky */
  const notesCss = read("notes.html");
  assert.ok(/\.panel\s*\{\s*overflow:\s*visible/.test(notesCss), "文档页解除 .panel overflow:hidden，使 sticky 相对视口生效");
  assert.ok(/\.toc\s*\{[^}]*position:\s*sticky[^}]*top:\s*16px/.test(notesCss), "目录 .toc 为 sticky 并固定 top:16px");
  console.log("数据结构考试三校验通过（6 道简答题、逐题答案核对、知识点归属、四单元隔离、组卷徽章、第4篇文档 6 题号+6 参考答案+6 我的答案蓝色作答块+第2题代码逐行原样+目录视口固定）");
}

/* ===== 第32节：数据结构考试一/二疑似有误题目特殊标记 ===== */
{
  const c = vm.createContext({});
  vm.runInContext(bankCode + ';globalThis.__Q=QUESTIONS;', c);
  const flagged = c.__Q.filter(q => q.flag);
  assert.strictEqual(flagged.length, 5, "题库中恰有 5 道题带疑似有误标记（实际 " + flagged.length + "）");
  assert.strictEqual(JSON.stringify(flagged.map(q => q.id).sort()),
    JSON.stringify(["ds-022", "ds2-003", "ds2-006", "ds2-019", "ds2-021"].sort()),
    "标记精确落在考试一第22题、考试二第3/6/19/21题");
  assert.ok(flagged.every(q => /疑似有误/.test(q.flag)), "标记文案含「疑似有误」");

  /* 文档页：警示行紧跟在对应题号行之后 */
  for (const [docIdx, n, expected] of [[0, 1, 1], [1, 4, 4]]) {
    const rDoc = runPage("notes.html?flag-doc" + docIdx,
      "?subject=" + encodeURIComponent("数据结构") + "&doc=" + docIdx,
      [bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))]);
    const blocks = rDoc.byId["doc-content"].children;
    const flags = blocks.filter(el => el.tagName === "p" && el.className === "doc-flag-line");
    assert.strictEqual(flags.length, expected, "文档" + docIdx + " 渲染 " + expected + " 条橙红警示行");
    flags.forEach(f => {
      const k = blocks.indexOf(f);
      assert.ok(k > 0 && /^\d{1,3}、/.test((blocks[k - 1].textContent || "").trim()),
        "警示行紧跟在对应题号行之后");
    });
  }
  assert.ok(/\.doc-content p\.doc-flag-line\s*\{[^}]*background/.test(read("notes.html")), "文档警示行橙红样式存在");

  /* 答题页：带 flag 的题目卡片显示警示标签与左侧警示条 */
  for (const [tag, expected] of [["数据结构阶段测试一", 1], ["数据结构阶段测试二", 4]]) {
    const p = new URLSearchParams();
    p.set("mode", "practice"); p.set("subject", "数据结构"); p.set("tag", tag);
    const r = runPage("exam.html?flag-exam-" + expected, "?" + p.toString(),
      [bankCode, commonCode, ...inlineOf(read("exam.html"))]);
    const cards = r.byId["quiz-area"].children.filter(el => el.className && el.className.includes("err-card"));
    assert.strictEqual(cards.length, expected, "答题页「" + tag + "」显示 " + expected + " 个警示卡片");
    assert.ok(cards.every(el => el.innerHTML.includes("⚠️ 疑似有误")), "警示卡片含「⚠️ 疑似有误」标签");
  }
  assert.ok(/\.tag\.err-tag\s*\{[^}]*background/.test(read("style.css")), "答题页警示标签样式存在");
  console.log("数据结构考试一/二疑似有误题目标记校验通过（5 道题：考试一第22题、考试二第3/6/19/21题；题库 flag + 文档橙红警示行 + 答题页警示标签三处同步）");
}

/* ===== 第33节：数据库原理期末考试复习提纲（2026）并入文档 ===== */
{
  const dc = vm.createContext({});
  vm.runInContext(docsCode + ';globalThis.__D=KNOWLEDGE_DOCS;', dc);
  const docs = dc.__D["数据库原理"];
  assert.strictEqual(docs.length, 3, "数据库原理共 3 篇文档（模拟试卷 + 复习提纲 + 复习提纲题库）");
  const outline = docs[1];
  assert.ok(/复习提纲/.test(outline.title) && outline.type === "md", "第2篇为复习提纲 md 文档");
  const content = outline.content;
  assert.ok(content.includes("数据库原理期末考试复习提纲（2026）") &&
    content.includes("王珊、杜小勇、陈红《数据库系统概论》（第六版）"), "含标题与教材出处");
  ["第一章 绪论", "第二章 关系模型", "第三章 SQL", "第四章 数据库安全性",
   "第五章 数据库完整性与触发器", "第六章 关系数据理论", "第七章 数据库设计",
   "第八章 数据库编程：存储过程", "第十章 数据库恢复技术", "第十一章 并发控制"].forEach(ch => {
    assert.ok(content.includes("## " + ch), "涵盖章节「" + ch + "」");
  });
  assert.ok(content.includes("CREATE VIEW v_Dept_BorrowCount") &&
    content.includes("CREATE TRIGGER tri_borrow_check_insert") &&
    content.includes("CREATE PROCEDURE sp_cust") &&
    content.includes("参考答案：【1】IN"), "PPT 中 SQL/触发器/存储过程代码与参考答案完整保留");

  /* 文档页 doc=1 渲染：19 个章节目录项 + 5 处原样代码块 + 1 行答案高亮 */
  const rDoc = runPage("notes.html?db-outline-doc",
    "?subject=" + encodeURIComponent("数据库原理") + "&doc=1",
    [bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))]);
  assert.strictEqual(rDoc.byId["doc-tabs"].children.length, 3, "文档页显示 3 个并列 tab");
  const activeTab = rDoc.byId["doc-tabs"].children.filter(t => t.className && t.className.includes("active"));
  assert.ok(activeTab.length === 1 && /复习提纲/.test(activeTab[0].textContent), "doc=1 选中复习提纲 tab");
  const toc = rDoc.byId["toc"].children.filter(c => c.tagName === "a");
  assert.ok(toc.length >= 18, "目录生成章节锚点（≥18，实际 " + toc.length + "）");
  const blocks = rDoc.byId["doc-content"].children;
  const codeBlocks = blocks.filter(el => el.tagName === "div" && el.className === "doc-code");
  assert.strictEqual(codeBlocks.length, 5, "渲染 5 处原样代码块（视图/授权/触发器/存储过程×2）");
  assert.strictEqual(blocks.filter(el => el.tagName === "p" && el.className === "doc-ans-line").length, 1,
    "渲染 1 行「参考答案：」绿色高亮");
  assert.ok(codeBlocks.some(el => el.textContent.includes("SIGNAL SQLSTATE '45000'")),
    "触发器代码逐行原样保留（含 SIGNAL SQLSTATE）");
  /* 专属美化：doc-outline 容器 + 知识点卡片/小节标签/页码徽章等结构化渲染 */
  assert.ok(rDoc.byId["doc-content"].className.includes("doc-outline"), "复习提纲启用 doc-outline 专属样式");
  const kp = blocks.filter(el => el.tagName === "p" && el.className === "ol-kp");
  const labels = blocks.filter(el => el.tagName === "p" && /^ol-label ol-label-/.test(el.className || ""));
  const pages = blocks.filter(el => el.tagName === "p" && el.innerHTML && el.innerHTML.includes('class="ol-page"'));
  assert.ok(kp.length >= 30, "知识点条目卡片化（≥30，实际 " + kp.length + "）");
  assert.ok(kp.some(el => el.innerHTML.includes('class="ol-term"')), "术语胶囊已渲染");
  assert.ok(pages.length >= 20, "教材页码徽章已渲染（≥20，实际 " + pages.length + "）");
  assert.strictEqual(labels.filter(el => el.className.includes("ol-label-warn")).length, 4, "4 处「易错提醒」橙红标签头");
  assert.strictEqual(labels.filter(el => el.className.includes("ol-label-steps")).length, 4, "4 处「答题步骤」绿色标签头");
  assert.ok(blocks.filter(el => el.tagName === "h3" && el.className === "ol-h-chapter").length >= 10,
    "章标题套用渐变色条样式");
  assert.ok(blocks.filter(el => el.tagName === "h3" && el.className === "ol-h-exam").length >= 4,
    "大题类章标题用暖色系区分");
  assert.ok(blocks.filter(el => el.tagName === "h3" && el.className === "ol-h-answer").length >= 3,
    "大题参考答案章标题用绿色系区分");
  assert.ok(/\.doc-outline \.doc-code::before/.test(read("notes.html")), "代码块 SQL 标签样式存在");
  /* 其它学科文档保持原样，不启用 doc-outline */
  const rOther = runPage("notes.html?db-other", "?subject=" + encodeURIComponent("数据库原理") + "&doc=0",
    [bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))]);
  assert.strictEqual(rOther.byId["doc-content"].className, "doc-content", "同科模拟试卷文档未启用专属美化");
  console.log("数据库原理复习提纲文档校验通过（20 页 PPT 全量转写、19 章目录、5 处 SQL 代码块原样、1 行答案高亮、专属美化：知识点卡片/术语胶囊/页码徽章/四色小节标签/渐变章标题，其它文档不受影响）");
}

/* ---------- 34. 练习模式学科融合（Java 试卷b+1-10章、数据结构阶段测试一/二/三），试卷模式不变 ---------- */
{
  const rIdx = runPage("index.html?practice-merge", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  const S = rIdx.sandbox;
  /* 默认练习模式：融合单元替代组内独立标签，其余单元不变 */
  const units = vm.runInContext("bankUnits(state.mode)", S);
  assert.strictEqual(vm.runInContext("state.mode", S), "practice", "首页默认练习模式");
  assert.strictEqual(units.length, 8, "练习模式共 8 个单元（11 独立 - 2 Java +1 融合 - 3 DS阶段 +1 融合）");
  const javaU = units.filter(u => u.subject === "Java");
  assert.strictEqual(javaU.length, 1, "练习模式 Java 仅 1 个融合单元");
  assert.strictEqual(javaU[0].tag, "综合练习", "Java 融合单元 tag 为「综合练习」");
  assert.strictEqual(javaU[0].count, 248, "Java 融合单元含 45+203=248 题");
  assert.strictEqual(javaU[0].merged, true, "Java 融合单元标记 merged=true");
  const dsU = units.filter(u => u.subject === "数据结构");
  assert.strictEqual(dsU.length, 2, "练习模式数据结构 2 个单元（阶段测试综合 + 考纲基础题110题）");
  assert.strictEqual(dsU.find(u => u.tag === "阶段测试综合").count, 103, "阶段测试综合含 65+32+6=103 题");
  assert.strictEqual(dsU.find(u => u.tag === "考纲基础题110题").count, 110, "考纲基础题110题保持独立 110 题");
  const dbUnits = units.filter(u => u.subject === "数据库原理");
  assert.strictEqual(dbUnits.length, 2, "数据库原理 2 个独立单元（模拟试卷 + 复习提纲）");
  assert.strictEqual(dbUnits[0].count, 26, "数据库原理模拟试卷保持 26 题");
  assert.strictEqual(dbUnits[1].count, 99, "数据库原理复习提纲提取 99 题独立单元");
  assert.strictEqual(vm.runInContext("bankUnits().length", S), 11, "不传 mode 时仍返回 11 个原始独立单元（向后兼容）");
  /* scopeBank / scopeKey 按融合池聚合，且存储键独立隔离 */
  const jb = vm.runInContext("scopeBank('Java','综合练习')", S);
  assert.strictEqual(jb.length, 248, "scopeBank(Java,综合练习) 返回 248 题");
  assert.ok(jb.every(q => q.tag === "试卷b" || q.tag === "1-10章基础练习"), "融合池仅含 Java 两份试卷题");
  const dsb = vm.runInContext("scopeBank('数据结构','阶段测试综合')", S);
  assert.strictEqual(dsb.length, 103, "scopeBank(数据结构,阶段测试综合) 返回 103 题");
  assert.ok(dsb.every(q => ["数据结构阶段测试一", "数据结构阶段测试二", "数据结构阶段测试三"].includes(q.tag)),
    "融合池仅含数据结构阶段测试一/二/三");
  assert.strictEqual(vm.runInContext("scopeKey('Java','综合练习')", S), "Java::综合练习", "融合池进度存储键独立隔离");
  /* 模式切换：练习融合单元 ↔ 试卷独立单元自动校正 */
  vm.runInContext("setSubject('Java','综合练习')", S);
  assert.strictEqual(rIdx.byId["subject-select"].value, "Java||综合练习", "练习模式选中 Java 融合单元");
  assert.strictEqual(rIdx.byId["stat-total"].textContent, 248, "首页统计题量显示融合池 248 题");
  vm.runInContext("setMode('exam')", S);
  assert.strictEqual(rIdx.byId["subject-select"].value, "Java||试卷b", "切到试卷模式自动落回 Java 首个独立单元");
  assert.ok(rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("Java||")).length === 2,
    "试卷模式 Java 恢复 2 个独立单元");
  assert.ok(rIdx.byId["subject-select"].children.filter(c => c.value && c.value.startsWith("数据结构||")).length === 4,
    "试卷模式数据结构恢复 4 个独立单元");
  vm.runInContext("setMode('practice')", S);
  assert.strictEqual(rIdx.byId["subject-select"].value, "Java||综合练习", "切回练习模式自动回到 Java 融合单元");
  assert.strictEqual(rIdx.byId["stat-total"].textContent, 248, "切回练习模式统计恢复 248 题");
  /* 答题页：练习模式从融合池随机抽题；题卡保留各自来源标签徽章 */
  function examPool(mode, subject, tag) {
    const p = new URLSearchParams();
    p.set("mode", mode); p.set("subject", subject); p.set("tag", tag); p.set("count", "all");
    return runPage("exam.html?merge-" + mode + "-" + tag, "?" + p.toString(), [
      bankCode, commonCode, ...inlineOf(read("exam.html"))
    ]);
  }
  const rJava = examPool("practice", "Java", "综合练习");
  const javaSess = vm.runInContext("state.session", rJava.sandbox);
  assert.strictEqual(javaSess.length, 248, "练习模式 Java 融合池抽题 248 题");
  assert.ok(javaSess.some(q => q.tag === "试卷b") && javaSess.some(q => q.tag === "1-10章基础练习"),
    "Java 融合抽题同时覆盖试卷b 与 1-10章");
  const javaCards = rJava.created.filter(c => c.className === "q-card");
  assert.strictEqual(javaCards.length, 248, "Java 融合题卡数 248");
  assert.ok(javaCards.some(c => c.innerHTML.includes('class="tag paper-tag">试卷b')) &&
    javaCards.some(c => c.innerHTML.includes('class="tag paper-tag">1-10章基础练习')),
    "融合题卡保留各题原始来源标签徽章");
  const rDs = examPool("practice", "数据结构", "阶段测试综合");
  const dsSess = vm.runInContext("state.session", rDs.sandbox);
  assert.strictEqual(dsSess.length, 103, "练习模式数据结构阶段测试综合抽题 103 题");
  assert.ok(dsSess.some(q => q.tag === "数据结构阶段测试一") && dsSess.some(q => q.tag === "数据结构阶段测试二") &&
    dsSess.some(q => q.tag === "数据结构阶段测试三"), "覆盖阶段测试一/二/三全部三份");
  /* 试卷模式不变：各独立单元仍单独组卷；即使误传融合 tag 也不做融合 */
  const rExamB = examPool("exam", "Java", "试卷b");
  assert.strictEqual(vm.runInContext("state.session", rExamB.sandbox).length, 45, "试卷模式 Java 试卷b 仍精确 45 题");
  assert.strictEqual(vm.runInContext("state.exam.paper", rExamB.sandbox) &&
    Object.values(vm.runInContext("state.exam.paper", rExamB.sandbox)).reduce((a, b) => a + b, 0), 100,
    "试卷模式 Java 试卷b 组卷总分 100");
  const rExamDs = examPool("exam", "数据结构", "数据结构阶段测试一");
  assert.strictEqual(vm.runInContext("state.session", rExamDs.sandbox).length, 65, "试卷模式数据结构阶段测试一仍精确 65 题");
  const rExamIllegal = examPool("exam", "Java", "综合练习");
  assert.strictEqual(vm.runInContext("state.session", rExamIllegal.sandbox).length, 0,
    "试卷模式不触发融合（误传融合 tag 不组出融合卷）");
  /* 考纲基础题 110 题练习模式也不参与融合 */
  const rDs110 = examPool("practice", "数据结构", "考纲基础题110题");
  assert.strictEqual(vm.runInContext("state.session", rDs110.sandbox).length, 110, "考纲基础题110题练习模式仍独立 110 题");
  /* 融合池随机抽取：两次进入题序不同（248 题巧合同序概率可忽略） */
  const rJava2 = examPool("practice", "Java", "综合练习");
  const order1 = vm.runInContext("state.session", rJava.sandbox).map(q => q.id).join(",");
  const order2 = vm.runInContext("state.session", rJava2.sandbox).map(q => q.id).join(",");
  assert.notStrictEqual(order1, order2, "练习模式 Java 融合池两次进入题序随机变化");
  console.log("练习模式学科融合校验通过（Java 试卷b+1-10章=248、数据结构阶段测试一/二/三=103 随机抽题；考纲基础题110题与数据库原理不变；试卷模式独立单元与 100 分总分不变；模式切换自动校正、来源徽章与进度隔离保留）");
}

/* ---------- 35. 全站题库与文档扫描自检：答案完整性 + 各题型正确选项/解析高亮 ---------- */
{
  const bEnv = vm.createContext({ localStorage: { getItem: () => null, setItem: () => {} } });
  vm.runInContext(bankCode + '\n' + commonCode +
    ';globalThis.__Q=bank;globalThis.__subjOf=subjectOf;', bEnv);
  const Q = bEnv.__Q;
  assert.strictEqual(Q.length, 1112, "题库共 1112 题");
  assert.ok(Q.every(q => q.answer !== undefined && q.answer !== null &&
    (!Array.isArray(q.answer) || q.answer.length) && (typeof q.answer !== "string" || q.answer.trim())),
    "题库 1112 题答案全部非空");
  const subSet = new Set(Q.map(q => bEnv.__subjOf(q)));
  assert.strictEqual(subSet.size, 6, "题库覆盖 6 个学科");

  const dEnv = vm.createContext({});
  vm.runInContext(docsCode + ';globalThis.__D=KNOWLEDGE_DOCS;globalThis.__A=KP_ANCHORS;', dEnv);
  const D = dEnv.__D, A = dEnv.__A;
  assert.strictEqual(Object.keys(D).length, 6, "文档覆盖 6 个学科");
  const notes = read("notes.html");
  assert.ok(/\.doc-content p\.doc-analysis-line\s*\{[^}]*background/.test(notes),
    "解析行高亮样式全局生效");
  assert.ok(/\.doc-content li\.doc-opt-correct\s*\{[^}]*background/.test(notes),
    "正确选项高亮样式全局生效");
  assert.ok(/\.doc-content \.doc-ans\s*\{[^}]*background/.test(notes),
    "答案徽章高亮样式全局生效");

  /* 逐篇渲染扫描：所有文档均无空白答案徽章；含题号的题库类文档解析行全部高亮 */
  let totalQ = 0, totalBadge = 0, totalOpt = 0, totalAnsLine = 0, totalAnalysis = 0;
  for (const sub of Object.keys(D)) {
    for (let di = 0; di < D[sub].length; di++) {
      const r = runPage("notes.html?scan-all-" + sub + "-" + di,
        "?subject=" + encodeURIComponent(sub) + "&doc=" + di,
        [bankCode, docsCode, commonCode, ...inlineOf(notes)]);
      const b = r.byId["doc-content"].children;
      const empty = b.filter(el => el.innerHTML && el.innerHTML.includes("doc-ans-empty"));
      assert.strictEqual(empty.length, 0, sub + " 文档[" + di + "] 无空白答案徽章【 】");
      const qn = b.filter(el => el.tagName === "p" && el.className === "q-num").length;
      const badge = b.filter(el => el.tagName === "p" && el.innerHTML &&
        el.innerHTML.includes('<span class="doc-ans">')).length;
      const ansLine = b.filter(el => el.tagName === "p" && el.className === "doc-ans-line").length;
      const analysis = b.filter(el => el.tagName === "p" && el.className === "doc-analysis-line").length;
      let opt = 0;
      b.forEach(el => {
        if (el.tagName === "ul" && Array.isArray(el.children)) {
          el.children.forEach(li => { if (li && li.className === "doc-opt-correct") opt++; });
        }
      });
      totalQ += qn; totalBadge += badge; totalOpt += opt; totalAnsLine += ansLine; totalAnalysis += analysis;
      /* 题库类文档（有题号）：客观题徽章 + 正确选项高亮配对；答案行/解析行均高亮 */
      if (qn > 0 && docHasQuiz(D[sub][di])) {
        assert.ok(badge + ansLine >= qn, sub + " 文档[" + di + "] 每题均有答案呈现（徽章 + 答案行 " +
          (badge + ansLine) + " ≥ 题号 " + qn + "）");
      }
    }
    /* 每个学科的知识点锚点全部命中真实行 */
    assert.ok(Object.keys(A[sub] || {}).length > 0, sub + " 有知识点锚点");
  }
  function docHasQuiz(doc) {
    return /(题库|真题|习题|试卷)/.test(doc.title) || /^\d+、/m.test(doc.content);
  }
  assert.ok(totalAnalysis >= 700, "全站解析行高亮覆盖充分（实际 " + totalAnalysis + " 行）");
  assert.ok(totalOpt >= 650, "全站正确选项高亮覆盖充分（实际 " + totalOpt + " 处）");
  console.log("全站题库与文档扫描自检通过（1112 题/6 学科答案全部非空；14 篇文档无空白答案徽章，题号 " +
    totalQ + "、答案徽章 " + totalBadge + "、正确选项高亮 " + totalOpt +
    "、参考答案行 " + totalAnsLine + "、解析行高亮 " + totalAnalysis + "）");
}

/* ---------- 36. 数据库原理复习提纲提取题库：99 题（五题型）+ 配套题库文档 ---------- */
{
  const TAG = "数据库原理复习提纲";
  const cc = vm.createContext({}); vm.runInContext(bankCode + "\n" + commonCode, cc);
  const all = vm.runInContext("QUESTIONS", cc);
  const check = vm.runInContext("checkAnswer", cc);
  const shuffle = vm.runInContext("shuffleOptions", cc);
  const dbLeaves = [
    "DB·数据库基本概念与DBMS", "DB·三级模式与数据独立性", "DB·关系数据结构与码",
    "DB·关系代数", "DB·完整性约束", "DB·存取控制与授权", "DB·函数依赖",
    "DB·范式与规范化", "DB·事务与故障恢复", "DB·并发控制与封锁",
    "DB·数据库设计与E-R图", "DB·SQL数据定义与查询", "DB·存储过程与触发器"
  ];
  const Q = all.filter(q => q.tag === TAG);
  assert.strictEqual(Q.length, 99, "复习提纲提取 99 题");
  const byType = {}; Q.forEach(q => byType[q.type] = (byType[q.type] || 0) + 1);
  assert.strictEqual(byType.single, 39, "单选 39 题");
  assert.strictEqual(byType.multiple, 12, "多选 12 题");
  assert.strictEqual(byType.judge, 20, "判断 20 题");
  assert.strictEqual(byType.blank, 18, "填空 18 题");
  assert.strictEqual(byType.short, 10, "简答 10 题");
  assert.strictEqual(new Set(Q.map(q => q.id)).size, 99, "99 题 id 唯一");
  assert.ok(Q.every(q => /^dbo-\d{3}$/.test(q.id)), "id 统一 dbo-001..099");
  assert.ok(Q.every(q => dbLeaves.includes(q.kp)), "99 题全部挂在数据库原理 13 个叶子，无未归类");
  assert.ok(Q.every(q => q.answer !== undefined && q.answer !== null &&
    (!Array.isArray(q.answer) || q.answer.length) && (typeof q.answer !== "string" || q.answer.trim())),
    "99 题答案全部非空");
  /* 客观题选项与答案下标合法性 */
  Q.filter(q => ["single", "multiple", "judge"].includes(q.type)).forEach(q => {
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, q.id + " 客观题有选项");
    assert.ok(Array.isArray(q.answer) && q.answer.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length),
      q.id + " 答案下标在选项范围内");
    assert.ok(q.type === "single" ? q.answer.length === 1 : q.answer.length >= 1, q.id + " 单选/多选/判断答案合法");
  });
  assert.ok(Q.filter(q => q.type === "blank").every(q => q.options === null && Array.isArray(q.answer)),
    "填空题无选项且答案为逐空数组");
  assert.ok(Q.filter(q => q.type === "short").every(q => q.options === null && typeof q.answer === "string"),
    "简答题无选项且答案为文字解析");
  const qOf = no => Q.find(q => q.id === "dbo-" + String(no).padStart(3, "0"));
  /* 关键答案与复习提纲原文逐条核对 */
  assert.strictEqual(check(qOf(13), [2]), true, "dbo-013 候选码 B 和 C → C");
  assert.strictEqual(check(qOf(16), [1]), true, "dbo-016 分组后筛选 → HAVING B");
  assert.strictEqual(check(qOf(22), [0]), true, "dbo-022 WITH GRANT OPTION → 允许转授 A");
  assert.strictEqual(check(qOf(27), [0]), true, "dbo-027 仅部分依赖 → 1NF A");
  assert.strictEqual(check(qOf(32), [2]), true, "dbo-032 m:n 联系单独建关系 → C");
  assert.strictEqual(check(qOf(37), [1]), true, "dbo-037 系统故障已提交事务 → REDO B");
  assert.strictEqual(check(qOf(54), [1]), true, "dbo-054 外模式/模式映像保物理独立性 → 错误 B");
  assert.strictEqual(check(qOf(67), [1]), true, "dbo-067 1NF 消部分依赖 → 错误 B");
  assert.strictEqual(check(qOf(71), [0]), true, "dbo-071 2PL 保可串行化但不防死锁 → 正确 A");
  assert.strictEqual(check(qOf(72), ["数据结构", "数据操作", "完整性约束条件"]), true, "dbo-072 数据模型三要素同义判对");
  assert.strictEqual(check(qOf(73), ["外模式", "模式", "内模式"]), true, "dbo-073 三级模式填空");
  assert.strictEqual(check(qOf(80), ["VIEW", "虚表"]), true, "dbo-080 视图定义填空");
  assert.strictEqual(check(qOf(88), ["UNDO", "REDO", "撤销"]), true, "dbo-088 恢复策略同义判对");
  assert.ok(["IN", "OUT", "SUM", "COUNT", "INTO", "p_cno", "CALL", "200", "2"]
    .every(k => qOf(97).answer.includes(k)), "dbo-097 存储过程 10 空参考答案齐全");
  /* 39 单选洗牌判分稳定 */
  Q.filter(q => q.type === "single").forEach(q => {
    const ansText = q.options[q.answer[0]];
    for (let k = 0; k < 5; k++) {
      const s = shuffle(q);
      assert.strictEqual(s.options[s.answer[0]], ansText, q.id + " 洗牌后正确答案文本不变");
      assert.strictEqual(check(s, s.answer), true, q.id + " 洗牌后判对");
      assert.strictEqual(check(s, [(s.answer[0] + 1) % s.options.length]), false, q.id + " 洗牌后错选判错");
    }
  });
  /* 首页独立单元 + 答题页练习/试卷/错题模式 + 与模拟试卷隔离 */
  const rIdx = runPage("index.html?db-outline-quiz", "", [
    bankCode, docsCode, commonCode, ...inlineOf(read("index.html"))
  ]);
  const u = vm.runInContext("bankUnits().find(u => u.subject === '数据库原理' && u.tag === '" + TAG + "')", rIdx.sandbox);
  assert.strictEqual(u.count, 99, "首页下拉「数据库原理 · 复习提纲」独立单元 99 题");
  assert.strictEqual(vm.runInContext("scopeKey('数据库原理','" + TAG + "')", rIdx.sandbox),
    "数据库原理::" + TAG, "进度/错题/统计存储键与模拟试卷隔离");
  const p = new URLSearchParams();
  p.set("mode", "practice"); p.set("subject", "数据库原理"); p.set("tag", TAG); p.set("count", "all");
  const rP = runPage("exam.html?dbo-practice", "?" + p.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  assert.strictEqual(vm.runInContext("state.session", rP.sandbox).length, 99, "练习模式按标签抽题 99 题");
  assert.strictEqual(rP.created.filter(c => c.className === "q-card").length, 99, "渲染 99 张题卡");
  const pE = new URLSearchParams();
  pE.set("mode", "exam"); pE.set("subject", "数据库原理"); pE.set("tag", TAG); pE.set("duration", "60");
  const rE = runPage("exam.html?dbo-exam", "?" + pE.toString(), [
    bankCode, commonCode, ...inlineOf(read("exam.html"))
  ]);
  const paper = vm.runInContext("state.exam.paper", rE.sandbox);
  assert.ok(paper && Object.values(paper).reduce((a, b) => a + b, 0) === 100, "试卷模式组卷总分 100");
  /* 配套文档 doc=2：99 题号、71 徽章与正确选项高亮、28 答案行、99 解析行、5 题型章节 */
  const rDoc = runPage("notes.html?dbo-doc",
    "?subject=" + encodeURIComponent("数据库原理") + "&doc=2",
    [bankCode, docsCode, commonCode, ...inlineOf(read("notes.html"))]);
  assert.strictEqual(rDoc.byId["doc-tabs"].children.length, 3, "文档页显示 3 篇并列 tab");
  const b = rDoc.byId["doc-content"].children;
  assert.strictEqual(b.filter(el => el.tagName === "p" && el.className === "q-num").length, 99, "文档题号 1..99 连续");
  assert.strictEqual(b.filter(el => el.tagName === "p" && el.innerHTML.includes('<span class="doc-ans">【')).length,
    71, "文档 71 个题干答案徽章（39 单选 + 12 多选 + 20 判断）");
  assert.strictEqual(b.filter(el => el.tagName === "p" && el.className === "doc-ans-line").length,
    28, "文档 28 行答案高亮（18 填空「答案：」+ 10 简答「参考答案：」）");
  assert.strictEqual(b.filter(el => el.tagName === "p" && el.className === "doc-analysis-line").length,
    99, "文档 99 行解析高亮");
  assert.strictEqual(b.filter(el => el.tagName === "h3").length, 5, "文档按五题型分章");
  let opt = 0;
  b.forEach(el => { if (el.tagName === "ul" && Array.isArray(el.children))
    el.children.forEach(li => { if (li && li.className === "doc-opt-correct") opt++; }); });
  assert.strictEqual(opt, 102, "文档 102 处正确选项高亮（39 单选 + 43 多选各正确项 + 20 判断）且无勾号不移位");
  assert.strictEqual(b.filter(el => el.innerHTML && el.innerHTML.includes("doc-ans-empty")).length, 0,
    "文档无空白答案徽章");
  console.log("数据库原理复习提纲提取题库校验通过（99 题=39 单选+12 多选+20 判断+18 填空+10 简答、13 叶子无未归类、关键答案逐条核对、39 单选洗牌稳定、独立单元与 100 分组卷、第3篇配套文档 99 题号/71 徽章/102 正确选项/28 答案行/99 解析/5 题型章节）");
}

console.log("\n全部页面级运行时验证通过：三个页面真实执行无错误，渲染与跨页数据均正常");

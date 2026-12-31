/* ============================================================
 * 考前刷题 · 共享基础层
 * 由 index.html（主页配置）与 exam.html（答题界面）共同加载。
 * 职责：题库载入、学科映射、按学科隔离的存储层与统计层、
 *       答案判定纯函数、试卷赋分算法、工具函数、顶栏统计。
 * 依赖：须先加载 data/question_bank.js（提供 QUESTIONS / SUBJECTS）。
 * ============================================================ */

/* ================= 题库载入（localStorage 合并层，优先于内置文件） ================= */
const BANK_KEY = "quiz_site_bank_v1";
function loadBank() {
  try {
    const saved = JSON.parse(localStorage.getItem(BANK_KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (e) {}
  return QUESTIONS;
}
function saveBank(list) {
  try { localStorage.setItem(BANK_KEY, JSON.stringify(list)); } catch (e) {}
}
let bank = loadBank();

/* ================= 学科划分（kp → 学科 的确定性映射） ================= */
let kpSubjectMapCache = null;
function subjectList() {
  if (typeof SUBJECTS !== "undefined" && Array.isArray(SUBJECTS) && SUBJECTS.length) {
    const subs = SUBJECTS.map(sub => ({
      name: sub.name,
      kps: new Set((sub.children || []).flatMap(ch => ch.children || []))
    }));
    const known = new Set();
    subs.forEach(s => s.kps.forEach(kp => known.add(kp)));
    const unknown = [...new Set(bank.map(q => q.kp))].filter(kp => !known.has(kp));
    if (unknown.length) subs.push({ name: "未归类", kps: new Set(unknown) });
    return subs;
  }
  return [{ name: "全部题目", kps: new Set(bank.map(q => q.kp)) }];
}
function kpSubjectMap() {
  if (kpSubjectMapCache) return kpSubjectMapCache;
  const map = {};
  subjectList().forEach(s => s.kps.forEach(kp => { map[kp] = s.name; }));
  kpSubjectMapCache = map;
  return map;
}
function subjectOf(q) { return kpSubjectMap()[q.kp] || "未归类"; }
function subjectBank(sub) { return bank.filter(q => subjectOf(q) === (sub || activeSubject)); }
/* 当前学科下的试卷/来源标签（按首次出现顺序去重，空标签忽略） */
function subjectTags(sub) {
  const seen = [];
  subjectBank(sub).forEach(q => {
    const t = q.tag ? String(q.tag).trim() : "";
    if (t && !seen.includes(t)) seen.push(t);
  });
  return seen;
}

/* 当前学科（持久化，两页共用同一份） */
const SUBJ_KEY = "quiz_site_subject_v1";
let activeSubject = null;
try { activeSubject = localStorage.getItem(SUBJ_KEY); } catch (e) {}
function setActiveSubject(name, persist) {
  activeSubject = name;
  if (persist !== false) {
    try { localStorage.setItem(SUBJ_KEY, name); } catch (e) {}
  }
}

/* ================= 独立题库单元（学科 + 来源标签） =================
 * 带来源标签的学科按标签拆成互不混淆的独立题库单元（如 Java 的「java25年试卷b」
 * 与「java第1-6章基础练习」），进度/错题/统计/考试记录/重置全部按单元隔离。
 * activeTag 为 "" 表示该学科无标签或作为单一单元。 */
const TAG_KEY = "quiz_site_tag_v1";
let activeTag = "";
try { activeTag = localStorage.getItem(TAG_KEY) || ""; } catch (e) {}
function setActiveTag(tag, persist) {
  activeTag = tag ? String(tag).trim() : "";
  if (persist !== false) {
    try { localStorage.setItem(TAG_KEY, activeTag); } catch (e) {}
  }
}
/* ================= 练习模式学科融合组 =================
 * 练习模式下，同一学科内的多个来源标签合并为一个随机抽取池（如 Java 的
 * 「试卷b + 1-10章基础练习」、数据结构的「阶段测试一/二/三」），从合并池
 * 随机抽题；试卷模式、错题模式仍按各原始独立单元运行，不受影响。
 * 未列入融合组的标签（如「数据结构 · 考纲基础题110题」）保持独立不变。 */
const PRACTICE_MERGES = [
  { subject: "Java", tag: "综合练习", name: "Java · 综合练习（试卷b + 1-10章）",
    tags: ["试卷b", "1-10章基础练习"] },
  { subject: "数据结构", tag: "阶段测试综合", name: "数据结构 · 阶段测试综合（一 + 二 + 三）",
    tags: ["数据结构阶段测试一", "数据结构阶段测试二", "数据结构阶段测试三"] }
];
/* 若 (学科, 标签) 命中某个练习融合组，返回该组配置，否则 null */
function practiceMergeOf(sub, tag) {
  return PRACTICE_MERGES.find(m => m.subject === sub && m.tag === tag) || null;
}
/* 当前单元题库：命中练习融合组时返回组内全部标签的题，否则按 activeTag 精确过滤 */
function scopeBank(sub, tag) {
  const s = sub || activeSubject;
  const t = tag !== undefined ? tag : activeTag;
  const mg = practiceMergeOf(s, t);
  if (mg) return subjectBank(s).filter(q => mg.tags.includes(q.tag || ""));
  return subjectBank(s).filter(q => !t || (q.tag || "") === t);
}
/* 单元展示名：带标签时以「学科 · 标签」呈现 */
function scopeName(sub, tag) {
  const s = sub || activeSubject;
  const t = tag !== undefined ? tag : activeTag;
  return t ? s + " · " + t : s;
}
/* 隔离存储键：无标签时沿用学科名（向后兼容），有标签时按「学科::标签」独立存储 */
function scopeKey(sub, tag) {
  const s = sub || activeSubject;
  const t = tag !== undefined ? tag : activeTag;
  return t ? s + "::" + t : s;
}
/* 所有可选单元：[{ subject, tag, name, count }]，按 SUBJECTS 顺序、标签首次出现顺序展开。
 * mode === "practice" 时，配置了融合组的学科以「综合练习」单元替代组内各独立标签；
 * 试卷/错题模式或不传 mode 时，保持原有独立单元划分不变（向后兼容）。 */
function bankUnits(mode) {
  const merged = mode === "practice";
  const units = [];
  subjectList().forEach(s => {
    const tags = subjectTags(s.name);
    if (!tags.length) {
      units.push({ subject: s.name, tag: "", name: s.name,
        count: bank.filter(q => subjectOf(q) === s.name).length });
      return;
    }
    const consumed = new Set();
    const mg = merged ? PRACTICE_MERGES.find(m => m.subject === s.name) : null;
    if (mg) {
      const groupTags = mg.tags.filter(t => tags.includes(t));
      if (groupTags.length) {
        groupTags.forEach(t => consumed.add(t));
        units.push({ subject: s.name, tag: mg.tag, name: mg.name,
          count: bank.filter(q => subjectOf(q) === s.name && groupTags.includes(q.tag || "")).length,
          merged: true });
      }
    }
    tags.forEach(t => {
      if (consumed.has(t)) return;
      units.push({ subject: s.name, tag: t, name: s.name + " · " + t,
        count: bank.filter(q => subjectOf(q) === s.name && q.tag === t).length });
    });
  });
  return units;
}

/* ================= 存储层（按学科隔离） =================
 * records 结构：{ [学科名]: { [qid]: { done:true, correct:true|false } } }
 * 旧版扁平结构（学科隔离前）会按题目所属学科自动拆分迁移。 */
const STORE_KEY = "quiz_site_records_v2";
const LEGACY_STORE_KEY = "quiz_site_records_v1";
let records = loadRecords();

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) return saved;
  } catch (e) {}
  const migrated = {};
  let old = null;
  try { old = JSON.parse(localStorage.getItem(LEGACY_STORE_KEY)); } catch (e) {}
  if (old && typeof old === "object" && !Array.isArray(old)) {
    Object.keys(old).forEach(qid => {
      const q = bank.find(x => x.id === qid);
      if (!q) return;
      const sub = subjectOf(q);
      (migrated[sub] = migrated[sub] || {})[qid] = old[qid];
    });
    try { localStorage.removeItem(LEGACY_STORE_KEY); } catch (e) {}
  }
  return migrated;
}
function saveRecords() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(records)); } catch (e) {}
}
/* 惰性迁移：把学科隔离前按学科存的旧记录/统计，按题目 tag 拆分到各自独立单元 */
function migrateScoped(sub) {
  const tags = subjectTags(sub);
  if (!tags.length) return;
  const oldRec = records[sub];
  if (oldRec && typeof oldRec === "object") {
    let moved = false;
    Object.keys(oldRec).forEach(qid => {
      const q = bank.find(x => x.id === qid);
      const t = q && q.tag ? String(q.tag).trim() : "";
      if (!t || !tags.includes(t)) return;
      const key = sub + "::" + t;
      (records[key] = records[key] || {})[qid] = oldRec[qid];
      delete oldRec[qid];
      moved = true;
    });
    if (moved) saveRecords();
  }
  const oldSt = stats[sub];
  if (oldSt && typeof oldSt === "object") {
    const oldByQ = oldSt.byQ || {};
    let moved = false;
    Object.keys(oldByQ).forEach(qid => {
      const q = bank.find(x => x.id === qid);
      const t = q && q.tag ? String(q.tag).trim() : "";
      if (!t || !tags.includes(t)) return;
      const key = sub + "::" + t;
      const st = stats[key] = stats[key] || emptyStats();
      st.byQ[qid] = oldByQ[qid];
      delete oldByQ[qid];
      moved = true;
    });
    /* 旧考试记录无法按题归属标签，整体归入该学科首个标签单元，避免历史丢失 */
    if (oldSt.sessions && oldSt.sessions.length) {
      const firstKey = sub + "::" + tags[0];
      const st = stats[firstKey] = stats[firstKey] || emptyStats();
      st.sessions = st.sessions.concat(oldSt.sessions);
      oldSt.sessions = [];
      moved = true;
    }
    if (moved) saveStats();
  }
}
/* 当前单元的作答记录（错题本数据源），按「学科::标签」隔离 */
function subjectRecords() {
  if (activeTag) migrateScoped(activeSubject);
  const key = scopeKey();
  if (!records[key]) records[key] = {};
  return records[key];
}

/* 题目归一化：导入数据可能字段缺失，统一在此校验 */
function normalizeQuestion(q, idx) {
  if (!q || typeof q !== "object") return null;
  const type = q.type;
  if (!["single", "multiple", "judge", "blank", "short", "calc"].includes(type)) return null;
  if (!q.stem || typeof q.stem !== "string") return null;
  let options = null, answer = null;
  if (type === "short" || type === "calc") {
    /* 简答/计算题：answer 为参考答案文本字符串，作答后自评判分 */
    if (typeof q.answer !== "string" || !q.answer.trim()) return null;
    answer = q.answer;
  } else if (type === "blank") {
    if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some(a => typeof a !== "string")) return null;
    answer = q.answer.map(a => String(a).trim());
  } else {
    if (!Array.isArray(q.options) || q.options.length < 2) return null;
    options = q.options.map(String);
    if (type === "judge") { options = ["正确", "错误"]; }
    if (!Array.isArray(q.answer) || !q.answer.length) return null;
    const idxs = q.answer.map(Number);
    if (idxs.some(i => !Number.isInteger(i) || i < 0 || i >= options.length)) return null;
    answer = type === "multiple" ? [...new Set(idxs)].sort((a, b) => a - b) : [idxs[0]];
  }
  return {
    id: String(q.id || ("auto-" + idx + "-" + Date.now())),
    kp: String(q.kp || "未分类"),
    type, stem: q.stem, options, answer,
    analysis: String(q.analysis || ""),
    difficulty: [1, 2, 3].includes(Number(q.difficulty)) ? Number(q.difficulty) : 1,
    tag: q.tag ? String(q.tag).trim() : ""
  };
}

/* ================= 工具函数 ================= */
const TYPE_NAME = { single: "单选", multiple: "多选", judge: "判断", blank: "填空", short: "简答", calc: "计算题" };
/* 主观题（文本作答 + 对照参考答案自评）：简答与计算题共用同一交互模型 */
function isSelfGradeQ(q) { return q.type === "short" || q.type === "calc"; }
const DIFF_NAME = { 1: "简单", 2: "中等", 3: "困难" };
const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];   // 选项字母标号
function $(id) { return document.getElementById(id); }
function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/* 选项随机化：仅对单选/多选打乱选项顺序，并同步重映射正确答案下标。
 * 返回新题目对象，绝不修改题库原始题目（保证错题本、上次答对标记稳定）。
 * 判断题「正确/错误」顺序固定，不参与洗牌。 */
function shuffleOptions(q) {
  if (!q || (q.type !== "single" && q.type !== "multiple")) return q;
  if (!Array.isArray(q.options) || q.options.length < 2 || !Array.isArray(q.answer)) return q;
  const n = q.options.length;
  const perm = shuffleArr(Array.from({ length: n }, (_, i) => i)); // perm[新位] = 原下标
  const inv = new Array(n);
  perm.forEach((oldIdx, newIdx) => { inv[oldIdx] = newIdx; });
  const options = perm.map(oldIdx => q.options[oldIdx]);
  const answer = q.answer.map(oldIdx => inv[oldIdx]).sort((a, b) => a - b);
  return Object.assign({}, q, { options, answer });
}

/* ================= 进行中作答快照（断点续答） =================
 * 只保留一份当前会话，按「配置签名」匹配，避免跨学科/模式误恢复。
 * 快照保存洗牌后的题目与已作答内容，恢复时选项顺序与答案下标保持一致。 */
const ACTIVE_KEY = "quiz_site_active_session_v1";
function loadActiveSession() {
  try {
    const s = JSON.parse(localStorage.getItem(ACTIVE_KEY));
    if (s && typeof s === "object" && s.sig && Array.isArray(s.session) && s.session.length && !s.graded) return s;
  } catch (e) {}
  return null;
}
function saveActiveSession(snap) {
  try {
    if (snap) localStorage.setItem(ACTIVE_KEY, JSON.stringify(snap));
    else localStorage.removeItem(ACTIVE_KEY);
  } catch (e) {}
}
function clearActiveSession() { saveActiveSession(null); }
function allKps() { return [...new Set(bank.map(q => q.kp))]; }
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function fmtTime(t) {
  const d = new Date(t);
  const p = n => (n < 10 ? "0" + n : "" + n);
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
}
function fmtLeft(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const p = n => (n < 10 ? "0" + n : "" + n);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  return (h ? h + ":" + p(m) : p(m)) + ":" + p(ss);
}

/* 答案比对（确定性纯函数）：
 * 选择题：选项下标集合完全一致才算对；
 * 填空：逐空比对，去除首尾空格后完全一致（不区分大小写），多空时全部一致才算对；
 * 简答/计算题：主观题走自评判分流程，不在此自动比对。 */
function checkAnswer(q, userAnswer) {
  if (q.type === "short" || q.type === "calc") return false;   // 自评计分，不走自动比对
  if (q.type === "blank") {
    if (!Array.isArray(userAnswer) || userAnswer.length !== q.answer.length) return false;
    /* 忽略空白与结尾分号、不区分大小写，兼容代码类填空的等价书写；答案含 "||" 时表示多个同义写法 */
    const norm = s => String(s || "").replace(/[;；]\s*$/, "").replace(/\s+/g, "").toLowerCase();
    return q.answer.every((ans, i) => {
      const u = norm(userAnswer[i]);
      return String(ans).split("||").some(a => norm(a) === u);
    });
  }
  const user = [...new Set((userAnswer || []).map(Number))].sort((a, b) => a - b);
  const right = [...q.answer].sort((a, b) => a - b);
  if (user.length !== right.length) return false;
  return user.every((v, i) => v === right[i]);
}

/* ================= 统计层（按学科隔离） =================
 * stats 结构：{ [学科名]: { sessions:[], byQ:{} }, _legacy: { sessions:[], byQ:{} } }
 * 旧版统计迁移：byQ 按题目所属学科拆分；旧考试记录未含学科信息，归入 _legacy 历史区。 */
const STATS_KEY = "quiz_site_stats_v2";
const LEGACY_STATS_KEY = "quiz_site_stats_v1";
function emptyStats() { return { sessions: [], byQ: {} }; }
function loadStats() {
  try {
    const s = JSON.parse(localStorage.getItem(STATS_KEY));
    if (s && typeof s === "object" && !Array.isArray(s)) return s;
  } catch (e) {}
  const migrated = { _legacy: { sessions: [], byQ: {} } };
  let old = null;
  try { old = JSON.parse(localStorage.getItem(LEGACY_STATS_KEY)); } catch (e) {}
  if (old && Array.isArray(old.sessions) && old.byQ) {
    migrated._legacy.sessions = old.sessions;
    Object.keys(old.byQ).forEach(qid => {
      const q = bank.find(x => x.id === qid);
      if (!q) return;
      const sub = subjectOf(q);
      const st = migrated[sub] = migrated[sub] || emptyStats();
      st.byQ[qid] = old.byQ[qid];
    });
    try { localStorage.removeItem(LEGACY_STATS_KEY); } catch (e) {}
  }
  return migrated;
}
function saveStats() {
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
}
let stats = loadStats();
/* 当前单元的统计空间，按「学科::标签」隔离 */
function subjectStats() {
  if (activeTag) migrateScoped(activeSubject);
  const key = scopeKey();
  if (!stats[key]) stats[key] = emptyStats();
  return stats[key];
}

/* 累计答题统计：每判定一次作答记一次（含练习、试卷、错题重做），只记入当前学科 */
function recordAnswer(qid, ok) {
  const st = subjectStats();
  const e = st.byQ[qid] = st.byQ[qid] || { attempts: 0, correct: 0 };
  e.attempts++; if (ok) e.correct++;
  saveStats();
}

/* 考试（试卷模式交卷）记录：只记入当前学科。score：整卷得分（满分 100） */
function recordSession(total, right, rate, score) {
  const s = { t: Date.now(), total, right, rate };
  if (score !== undefined) s.score = score;
  subjectStats().sessions.push(s);
  saveStats();
}

/* ================= 试卷赋分 =================
 * 按题型基础分（单选/判断 2 分、填空 3 分、多选 4 分、简答 8 分、计算题 10 分）用
 * 最大余数法把整卷精确缩放到 100 分，保证每题 ≥ 1 分。 */
function assignScores(questions) {
  const BASE = { single: 2, judge: 2, blank: 3, multiple: 4, short: 8, calc: 10 };
  const base = questions.map(q => BASE[q.type] || 2);
  const sum = base.reduce((a, b) => a + b, 0);
  const exact = base.map(b => 100 * b / sum);
  const scores = exact.map(Math.floor);
  let rest = 100 - scores.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < rest && k < order.length; k++) scores[order[k][1]]++;
  /* 每题至少 1 分：从当前最高分题借 1 分补给 0 分题（题数 ≤ 100 时必然可行） */
  let guard = 0;
  while (scores.some(v => v < 1) && guard++ < 1000) {
    const zi = scores.findIndex(v => v < 1);
    const mi = scores.indexOf(Math.max(...scores));
    if (mi === zi || scores[mi] <= 1) break;
    scores[mi]--; scores[zi]++;
  }
  return scores;
}

/* ================= 顶栏统计渲染（两页通用，元素缺失自动跳过） ================= */
function renderTopStats() {
  const pool = scopeBank();
  const elTotal = $("stat-total");
  if (elTotal) elTotal.textContent = pool.length;
  const rec = subjectRecords();
  const doneQs = pool.filter(q => rec[q.id]);
  const done = doneQs.length;
  const correct = doneQs.filter(q => rec[q.id].correct === true).length;
  const elDone = $("stat-done");
  if (elDone) elDone.textContent = done;
  const elAcc = $("stat-acc");
  if (elAcc) elAcc.textContent = done ? Math.round(correct / done * 100) + "%" : "--";
  const elWrong = $("wrong-count");
  if (elWrong) elWrong.textContent = pool.filter(q => rec[q.id] && rec[q.id].correct === false).length;
  const cur = $("cur-subject");
  if (cur) cur.textContent = "— " + scopeName();
}

/* ================= 返回顶部按钮（三页通用，自动注入） =================
 * 挂在共享层：任何加载 common.js 的页面（含后续新增学科/页面）都自动获得，
 * 无需改动各页 HTML。对精简 DOM 环境做能力检测，缺失则安全跳过。 */
(function initBackToTop() {
  if (typeof document === "undefined" || !document.body || !document.createElement) return;
  const btn = document.createElement("button");
  btn.id = "btn-back-top";
  btn.className = "back-to-top";
  btn.type = "button";
  btn.setAttribute("aria-label", "返回顶部");
  btn.title = "返回顶部";
  btn.textContent = "↑";
  const sync = () => {
    const y = (window.pageYOffset || (document.documentElement && document.documentElement.scrollTop) || 0);
    btn.classList.toggle("show", y > 240);
  };
  btn.onclick = () => {
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.body.appendChild(btn);
  if (typeof window.addEventListener === "function") window.addEventListener("scroll", sync, { passive: true });
  if (typeof document.addEventListener === "function") document.addEventListener("DOMContentLoaded", sync);
  sync();
})();

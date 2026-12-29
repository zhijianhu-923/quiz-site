/* 从 素材/dm_full.txt（集合论与图论期末复习提纲 docx 提取全文，含公式）
 * 生成「离散数学」学科的试卷（一）（二）共 38 道题，幂等写入 data/question_bank.js。
 * 题干/选项/参考答案均取自原文行，避免手工抄录误差。 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const L = fs.readFileSync(path.join(dir, "素材", "dm_full.txt"), "utf8").split("\n");
const at = i => L[i].trim();
const join = (...idx) => idx.map(at).join("\n");

/* 选项拆分："A. {1}  B. {2,3}  C. {1,4}  D. {4}" → ["{1}","{2,3}","{1,4}","{4}"] */
function splitOpts(line, line2) {
  const raw = (line2 ? at(line) + " " + at(line2) : at(line));
  const m = [...raw.matchAll(/(?:^|\s)([A-D])\.\s+/g)];
  return m.map((x, k) => {
    const start = x.index + x[0].length;
    const end = k + 1 < m.length ? m[k + 1].index : raw.length;
    return raw.slice(start, end).trim();
  });
}

const KP = {
  set: "DM·集合基本概念与运算",
  inc: "DM·容斥原理",
  rel: "DM·二元关系与偏序关系",
  fn: "DM·函数",
  graph: "DM·图的基本性质",
  tree: "DM·树的性质",
  euler: "DM·欧拉图与哈密顿图",
  plane: "DM·平面图与欧拉公式",
  mst: "DM·邻接矩阵与最小生成树"
};

const qs = [];
let seq = 0;
const add = (o) => { qs.push({ id: "dm-" + String(++seq).padStart(3, "0"), ...o }); };

/* ================= 试卷（一）· 单项选择题（原卷答案 1.A 2.C 3.C 4.B 5.A 6.B 7.B 8.B 9.B 10.B） ================= */
const s1 = [
  [136, 137, KP.set,  [0], "A-B 为集合差：属于 A 但不属于 B 的元素，A={1,2,3}、B={2,3,4}，故 A-B={1}。"],
  [138, 139, KP.rel,  [2], "R 含 <1,1><2,2><3,3> 故自反；含 <1,2> 但不含 <2,1>，故不对称（不具备对称性）。传递性成立（无<a,b>,<b,c> 可推出需补的 <a,c>）。"],
  [140, 141, KP.fn,   [2], "f(x)=x+2 是 Z→Z：不同 x 得不同函数值（单射）；任意 z∈Z 都有 x=z-2∈Z 使 f(x)=z（满射），故为双射。"],
  [142, 143, KP.set,  [1], "空集幂集 P(∅)={∅} 有 1 个元素；n 元集合幂集有 2ⁿ 个元素，单元素集为 2¹=2 个。"],
  [144, 145, KP.rel,  [0], "整除偏序下，4 的下界指能整除 4 的元素（按原卷答案取 2）。注：若下界含自身则 2、4 均为下界，本答案依原卷参考答案 A。"],
  [146, 147, KP.graph,[1], "n 阶无向简单图最多每对顶点间 1 条边，最大边数 = C(n,2)=n(n-1)/2。"],
  [148, 149, KP.euler,[1], "无向连通图存在欧拉回路 ⟺ 所有顶点度数为偶数。"],
  [150, 151, KP.tree, [1], "树的定义：连通且无回路（无环）的无向图；n 顶点树恰有 n-1 条边。"],
  [152, 153, KP.graph,[1], "n 阶完全图 Kₙ 中每个顶点与其余 n-1 个顶点各连 1 条边，K₅ 每点度数为 4。"],
  [154, 155, KP.tree, [1], "无向树边数 = 顶点数 - 1 = 10 - 1 = 9。"]
];
s1.forEach(([stem, opt, kp, ans, analysis], i) => {
  add({ kp, type: "single", stem: at(stem), options: splitOpts(opt), answer: ans, analysis, difficulty: i >= 7 ? 2 : 1 });
});

/* 试卷（一）· 填空题（原卷答案 1.A 2.2 3.2 4.n-1 5.n-m+f=2） */
const b1 = [
  [157, KP.set,   ["A"],      "吸收律：(A∩B)∪A=A。"],
  [158, KP.rel,   ["2"],      "A={1,2} 上的等价关系与集合的划分一一对应，2 元集合的划分数为 2（{{1},{2}} 与 {{1,2}}）。"],
  [159, KP.graph, ["2"],      "握手定理：无向图所有顶点度数之和等于边数的 2 倍。"],
  [160, KP.tree,  ["n-1"],    "n 个顶点的树恰有 n-1 条边。"],
  [161, KP.plane, ["n-m+f=2"], "连通无向平面图欧拉公式：n-m+f=2（n 顶点数、m 边数、f 面数）。"]
];
b1.forEach(([stem, kp, ans, analysis]) => {
  add({ kp, type: "blank", stem: at(stem), options: null, answer: ans, analysis, difficulty: 1 });
});

/* 试卷（一）· 综合大题（证明题=short 简答，建模计算题=calc 计算题） */
add({ kp: KP.set, type: "short", stem: at(163), options: null,
  answer: join(174, 175, 176, 177), analysis: "双向包含法证集合相等：证 A∪(A∩B)⊆A 与 A⊆A∪(A∩B)。", difficulty: 2 });
add({ kp: KP.inc, type: "calc", stem: at(164), options: null,
  answer: join(179, 180, 181), analysis: "容斥原理：|A∪B|=|A|+|B|-|A∩B|；未参加人数=总人数-|A∪B|。", difficulty: 2 });
add({ kp: KP.graph, type: "short", stem: at(165), options: null,
  answer: join(183, 184, 185), analysis: "握手定理 + 偶度顶点度数和为偶数，推得奇度顶点度数和及个数均为偶数。", difficulty: 2 });
add({ kp: KP.euler, type: "calc", stem: at(166), options: null,
  answer: join(187, 188, 189), analysis: "画图→各顶点度数均为偶数且连通故为欧拉图→4 顶点最小生成树需 3 条边，边权均为 1，总权值 3。", difficulty: 3 });

/* ================= 试卷（二）· 单项选择题（原卷答案 1.A 2.A 3.A 4.C 5.B 6.C 7.B 8.A 9.B 10.B） ================= */
const s2 = [
  [192, 193, KP.set,   [0], "全集 U={1,2,3,4,5}，A={1,3,5}，则补集 ∁A=U-A={2,4}。"],
  [194, 195, KP.rel,   [0], "自反关系：对任意 x∈A 都有 <x,x>∈R；B 为对称、C 为传递的定义。", 196],
  [197, 198, KP.fn,    [0], "f(x)=2x 在 R 上单射（2x₁=2x₂→x₁=x₂）且满射（任意 y 取 x=y/2），故为双射。"],
  [199, 200, KP.set,   [2], "A⊆B ⟺ A∩B=A（等价于 A∪B=B）。"],
  [201, 202, KP.rel,   [1], "等价关系须同时满足自反性、对称性、传递性。"],
  [203, 204, KP.tree,  [2], "树满足 m=n-1（边数比顶点数少 1）。"],
  [205, 206, KP.euler, [1], "连通无向图存在欧拉通路但非欧拉回路 ⟺ 恰有 2 个奇度顶点（为通路的两个端点）。"],
  [207, 208, KP.tree,  [0], "树是连通无回路的无向图，必然连通；离散图、空图等不一定连通。"],
  [209, 210, KP.graph, [1], "K₃ 边数 = 3×2/2 = 3。"],
  [211, 212, KP.plane, [1], "欧拉公式 n-m+f=2 仅适用于连通无向平面图。"]
];
s2.forEach(([stem, opt, kp, ans, analysis, opt2], i) => {
  add({ kp, type: "single", stem: at(stem), options: splitOpts(opt, opt2), answer: ans, analysis, difficulty: i >= 7 ? 2 : 1 });
});

/* 试卷（二）· 填空题（原卷答案 1.B∪A、B∩A 2.8 3.连通、无回路 4.10 5.n(n-1)/2） */
const b2 = [
  [214, KP.set,   ["B∪A", "B∩A"], "交换律：A∪B=B∪A，A∩B=B∩A（按先并后交顺序填写）。"],
  [215, KP.set,   ["8"],          "3 元集合幂集元素个数 = 2³ = 8。"],
  [216, KP.tree,  ["连通", "无回路"], "树是连通、无回路（无环）的无向图。"],
  [217, KP.tree,  ["10"],         "6 阶树边数 m=6-1=5，总度数 = 2m = 10（握手定理）。"],
  [218, KP.graph, ["n(n-1)/2"],   "n 阶无向完全图 Kₙ 的边数 = C(n,2)=n(n-1)/2。"]
];
b2.forEach(([stem, kp, ans, analysis]) => {
  add({ kp, type: "blank", stem: at(stem), options: null, answer: ans, analysis, difficulty: 1 });
});

/* 试卷（二）· 综合大题 */
add({ kp: KP.set, type: "short", stem: at(220), options: null,
  answer: join(231, 232), analysis: "双向包含法证德摩根律：∁(A∪B)=∁A∩∁B。", difficulty: 2 });
add({ kp: KP.inc, type: "calc", stem: at(221), options: null,
  answer: join(234, 235, 236), analysis: "至少擅长一项 = 总人数 - 两项都不擅长；两项都擅长用容斥原理 |A∩B|=|A|+|B|-|A∪B|。", difficulty: 2 });
add({ kp: KP.tree, type: "short", stem: at(222), options: null,
  answer: join(238, 239, 240), analysis: "反证法：设至多 1 个叶子，结合总度数 2(n-1) 与握手定理导出矛盾。", difficulty: 3 });
add({ kp: KP.mst, type: "calc", stem: at(223), options: null,
  answer: join(243, 244, 245), analysis: "统计各点度数→恰 2 个奇度顶点故有欧拉通路无回路→5 顶点最小生成树 4 条边，边权为 1，总权值 4。", difficulty: 3 });

/* ---------- 生成 JS 代码块 ---------- */
const startMark = "  /* ==== 离散数学 · 模拟试卷（一）（二）（dm-001~dm-" + String(seq).padStart(3, "0") + "） ==== */";
const endMark = "  /* ==== 离散数学题库结束 ==== */";
const block = [startMark, ...qs.map(q =>
  "  {\n" +
  "    id: " + JSON.stringify(q.id) + ", kp: " + JSON.stringify(q.kp) + ", type: " + JSON.stringify(q.type) + ",\n" +
  "    stem: " + JSON.stringify(q.stem) + ",\n" +
  "    options: " + JSON.stringify(q.options) + ",\n" +
  "    answer: " + JSON.stringify(q.answer) + ",\n" +
  "    analysis: " + JSON.stringify(q.analysis) + ",\n" +
  "    difficulty: " + q.difficulty + "\n" +
  "  }"
), endMark].join(",\n");

const subjBlock = `  {
    name: "离散数学",
    children: [
      {
        name: "集合论",
        children: [
          "${KP.set}",
          "${KP.inc}",
          "${KP.rel}",
          "${KP.fn}"
        ]
      },
      {
        name: "图论",
        children: [
          "${KP.graph}",
          "${KP.tree}",
          "${KP.euler}",
          "${KP.plane}",
          "${KP.mst}"
        ]
      }
    ]
  }`;

let src = fs.readFileSync(path.join(dir, "data", "question_bank.js"), "utf8");
/* 幂等：先删除旧块 */
src = src.replace(new RegExp("  /\\* ==== 离散数学 · 模拟试卷[\\s\\S]*?/\\* ==== 离散数学题库结束 ==== \\*/,?\\n?"), "");
src = src.replace(new RegExp("  \\{\\n    name: \"离散数学\",[\\s\\S]*?\\n  \\}(,\\n)?(?=\\n?\\];)"), "");
/* 插入题库块到 QUESTIONS 末尾 */
src = src.replace(/(\n\];\s*\n\/\* =+[\s\S]*?知识点树)/, "\n" + block + "$1");
/* 插入学科块到 SUBJECTS 末尾 */
src = src.replace(/(\n\];\s*)$/, ",\n" + subjBlock + "$1");
fs.writeFileSync(path.join(dir, "data", "question_bank.js"), src, "utf8");

/* 校验 */
const vm = require("vm");
const ctx = vm.createContext({});
vm.runInContext(src + "\nthis.Q=QUESTIONS;this.S=SUBJECTS;", ctx);
const dm = ctx.Q.filter(q => q.id.startsWith("dm-"));
const byT = {};
dm.forEach(q => byT[q.type] = (byT[q.type] || 0) + 1);
console.log("生成离散数学题目:", dm.length, JSON.stringify(byT));
console.log("学科列表:", ctx.S.map(s => s.name).join("、"));

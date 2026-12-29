/* 从 question_bank.js 提取「数据结构两套阶段测试」「Java 第1-6章基础练习」整合为知识点文档，
 * 追加到 data/knowledge_docs.js（新增 "数据结构" / "Java" 两个学科键）。
 * 文档格式与操作系统文档一致：单选/判断题→题干【X】+ 选项 bullet；填空题→题干 + 答案行；简答题→题干 + 参考答案行。
 * Java 文档按知识点分章（## 知识点名），题号整篇连续。 */
const fs = require("fs");
const vm = require("vm");

const bankCode = fs.readFileSync("data/question_bank.js", "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(bankCode + ";this.QUESTIONS=QUESTIONS;this.SUBJECTS=SUBJECTS;", ctx);
const Q = ctx.QUESTIONS;

/* 下标数组 → 字母（0→A, 1→B, 多选拼接） */
const ansLetter = ans => (ans || []).map(i => String.fromCharCode(65 + i)).join("");

/* 题干中第一个空括号（全角（　　）/ 半角() / 全角（）含空格）替换为【X】 */
const fillStem = (stem, letter) =>
  String(stem || "").replace(/（\s*　+\s*）|（\s+）|\(\s*\)/, "【" + letter + "】");

/* 选项 → bullet 行：- A、内容 */
const optLines = opts => (opts || [])
  .map((o, i) => "- " + String.fromCharCode(65 + i) + "、" + String(o).replace(/\n/g, " "))
  .join("\n");

/* 填空题答案：answer 为数组（每空一项，含||同义取首个）；多空用 ①②③ 前缀 */
const blankAns = ans => {
  const circ = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];
  const arr = Array.isArray(ans) ? ans : [ans];
  return arr
    .map((a, i) => (arr.length > 1 ? circ[i] + " " : "") + String(a).split("||")[0].trim().replace(/\n/g, " "))
    .join("  ");
};

/* 简答题答案：answer 为字符串，去掉前缀「参考答案：」 */
const shortAns = ans => String(ans || "").replace(/^参考答案[：:]\s*/, "").trim();

/* 构建一篇文档内容（md 格式）。withKpChapters=true 时按 q.kp 分 ## 章节标题 */
function buildDoc(questions, docTitle, withKpChapters) {
  const lines = [];
  lines.push("# " + docTitle);
  lines.push("");
  let qi = 0, lastKp = null;
  questions.forEach(q => {
    if (withKpChapters && q.kp && q.kp !== lastKp) {
      lines.push("");
      lines.push("## " + q.kp);
      lines.push("");
      lastKp = q.kp;
    }
    qi++;
    const t = q.type;
    if (t === "single" || t === "multi" || t === "judge") {
      const letter = ansLetter(q.answer);
      let stem = fillStem(q.stem, letter);
      /* 题干无空括号（如判断题直接陈述）时，末尾标点后补【X】答案标记 */
      if (!/【[A-Da-d]+】/.test(stem)) {
        stem = stem.replace(/(.*?)([。.！？!?]?\s*)$/, (m, body, punc) => body + punc + "【" + letter + "】");
      }
      lines.push(qi + "、" + stem);
      if (q.options && q.options.length) {
        lines.push("");
        lines.push(optLines(q.options));
      }
      if (q.analysis) { lines.push(""); lines.push("解析：" + String(q.analysis).replace(/\n/g, " ")); }
      lines.push("");
    } else if (t === "blank") {
      lines.push(qi + "、" + q.stem);
      lines.push("答案：" + blankAns(q.answer));
      if (q.analysis) { lines.push("解析：" + String(q.analysis).replace(/\n/g, " ")); }
      lines.push("");
    } else if (t === "short" || t === "calc") {
      lines.push(qi + "、" + q.stem);
      lines.push("参考答案：" + shortAns(q.answer));
      lines.push("");
    } else {
      lines.push(qi + "、" + q.stem);
      if (q.answer != null) lines.push("答案：" + String(q.answer).replace(/\n/g, " "));
      lines.push("");
    }
  });
  return lines.join("\n");
}

/* 三套题（按标签筛选） */
const ds1 = Q.filter(q => q.tag === "数据结构阶段测试一");
const ds2 = Q.filter(q => q.tag === "数据结构阶段测试二");
const ja  = Q.filter(q => q.tag === "java第1-6章基础练习");
/* Java 按知识点分组排序（保持首次出现顺序） */
const kpOrder = []; const jaByKp = {};
ja.forEach(q => { if (!(q.kp in jaByKp)) { kpOrder.push(q.kp); jaByKp[q.kp] = []; } jaByKp[q.kp].push(q); });
const jaSorted = kpOrder.flatMap(kp => jaByKp[kp]);

const docs = {
  "数据结构": [
    { title: "数据结构阶段测试一·题库（65 题）", type: "md", content: buildDoc(ds1, "数据结构阶段测试一·题库", true) },
    { title: "数据结构阶段测试二·题库（32 题）", type: "md", content: buildDoc(ds2, "数据结构阶段测试二·题库", true) },
  ],
  "Java": [
    { title: "Java 第1-6章基础练习·题库（105 题）", type: "md", content: buildDoc(jaSorted, "Java 第1-6章基础练习·题库", true) },
  ],
};

/* 生成 KP_ANCHORS：扫描每篇文档，把 `## 知识点名` 标题行登记为锚点（doc 序号 + 行号）。
 * 同一知识点多次出现时取首次（阶段测试一优先于二）。 */
function buildAnchors(docsArr, leafNames) {
  const anchors = {};
  docsArr.forEach((d, di) => {
    const ls = d.content.split("\n");
    ls.forEach((l, li) => {
      const m = l.match(/^##\s+(.+)$/);
      if (!m) return;
      const name = m[1].trim();
      /* 仅登记叶子知识点（避免误登记其他 ## 标题） */
      if (leafNames.includes(name) && !(name in anchors)) {
        anchors[name] = { doc: di, line: li };
      }
    });
  });
  return anchors;
}

/* 数据结构 / Java 的叶子知识点名（与 SUBJECTS 树一致） */
const dsLeaves = [
  "DS·数据结构基本概念","DS·逻辑结构与存储结构","DS·算法与时间复杂度",
  "DS·线性表的定义与性质","DS·顺序表","DS·链表（单链·双链·循环）","DS·顺序与链式存储比较",
  "DS·栈与出栈序列","DS·队列与循环队列","DS·栈的应用（表达式求值）",
  "DS·树形结构基本概念","DS·二叉树遍历","DS·二叉树性质","DS·哈夫曼树与带权路径长度",
  "DS·图的基本概念与连通性","DS·图的邻接矩阵","DS·最小生成树","DS·最短路径",
  "DS·AVL树与查找",
];
const jaLeaves = [
  "Java·源文件与程序结构","Java·数据类型与运算符","Java·流程控制",
  "Java·类与对象","Java·构造方法与重载","Java·final与抽象类","Java·继承与多态",
  "Java·接口","Java·异常处理","Java·输入输出流","Java·Swing与事件处理","Java·线程与同步",
];
const anchors = {
  "数据结构": buildAnchors(docs["数据结构"], dsLeaves),
  "Java": buildAnchors(docs["Java"], jaLeaves),
};
console.log("\nKP_ANCHORS: 数据结构", Object.keys(anchors["数据结构"]).length, "个 / Java", Object.keys(anchors["Java"]).length, "个");
const missDs = dsLeaves.filter(n => !(n in anchors["数据结构"]));
const missJa = jaLeaves.filter(n => !(n in anchors["Java"]));
if (missDs.length) console.log("  !! 数据结构未命中锚点:", missDs.join("、"));
if (missJa.length) console.log("  !! Java 未命中锚点:", missJa.join("、"));

/* 统计与样本 */
console.log("数据结构阶段测试一:", ds1.length, "题 → 文档", docs["数据结构"][0].content.split("\n").length, "行");
console.log("数据结构阶段测试二:", ds2.length, "题 → 文档", docs["数据结构"][1].content.split("\n").length, "行");
console.log("Java 第1-6章:", ja.length, "题 → 文档", docs["Java"][0].content.split("\n").length, "行（", kpOrder.length, "个知识点章节）");
console.log("\n=== 数据结构一·首 12 行 ===");
console.log(docs["数据结构"][0].content.split("\n").slice(0, 12).join("\n"));
console.log("\n=== Java·首 14 行 ===");
console.log(docs["Java"][0].content.split("\n").slice(0, 14).join("\n"));

/* 构造插入片段：在 KNOWLEDGE_DOCS 的离散数学数组 ] 后追加新学科键 */
function serializeDoc(d, indent) {
  return indent + JSON.stringify(d, null, 1).replace(/\n/g, "\n" + indent);
}
const frag =
  " \"数据结构\": [\n" +
  docs["数据结构"].map(d => serializeDoc(d, "  ")).join(",\n") + "\n" +
  " ],\n" +
  " \"Java\": [\n" +
  docs["Java"].map(d => serializeDoc(d, "  ")).join(",\n") + "\n" +
  " ]";

/* 读取 knowledge_docs.js，定位离散数学数组结束（] 后紧跟 };），插入新键（兼容 CRLF/LF） */
const src = fs.readFileSync("data/knowledge_docs.js", "utf8");
const m = src.match(/(\s*)\]\r?\n(\s*)\};\r?\n(?=const KP_ANCHORS)/);
if (!m) { console.error("\n!! 未找到 KNOWLEDGE_DOCS 结束边界（离散数学 ]\\n};\\nconst KP_ANCHORS）"); process.exit(1); }
/* 在 ] 后加逗号并换行插入新键（lookahead 不消耗 const KP_ANCHORS，after 从其开始） */
const before = src.slice(0, m.index);
const closeArr = m[1] + "]";
const after = src.slice(m.index + m[0].length);   // const KP_ANCHORS...
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const newSrc = before + closeArr + "," + eol + frag + eol + m[2] + "};" + eol + after;

/* 在 KP_ANCHORS 的离散数学对象结束 } 后追加 数据结构/Java 锚点键（定位文件末尾的 }\n};） */
function anchorFragOf(name, obj) {
  const body = JSON.stringify(obj, null, 1).replace(/\n/g, eol);
  return ' "' + name + '": ' + body;
}
const anchorFrag = anchorFragOf("数据结构", anchors["数据结构"]) + "," + eol + anchorFragOf("Java", anchors["Java"]);
/* newSrc 末尾形如：}\r\n}; —— 离散数学对象结束 } + KP_ANCHORS 结束 }; */
const m2 = newSrc.match(/(\s*)\}\r?\n\};\s*$/);
if (!m2) { console.error("\n!! 未找到 KP_ANCHORS 结束边界（}\\n};）"); process.exit(1); }
const finalSrc =
  newSrc.slice(0, m2.index) +          // 到离散数学对象结束 } 之前
  m2[1] + "}," + eol +                 // 原 } 改为 },
  anchorFrag + eol +
  "};" +                                // KP_ANCHORS 结束
  newSrc.slice(m2.index + m2[0].length).replace(/[\r\n]+$/, "");   // 末尾剩余（通常为空）

fs.writeFileSync("data/knowledge_docs.js", finalSrc);
console.log("\n已写入 data/knowledge_docs.js：新增「数据结构」2 篇、「Java」1 篇文档 + KP_ANCHORS 锚点。");

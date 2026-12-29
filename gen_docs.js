/* 生成 data/knowledge_docs.js：把素材文档清洗后打包为知识文档数据 */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const read = f => fs.readFileSync(path.join(dir, "素材", f), "utf8");

/* ---- Web 前端三份 txt（docx 导出的纯文本）---- */
/* 剔除文档开头的「目录」清单块：目录后连续的标题行（一、/（一）/1.），保留最后一次出现首条目（即正文真正的首个标题）之后的内容 */
function stripToc(lines) {
  const i0 = lines.findIndex(l => l.trim() === "目录");
  if (i0 < 0) return lines;
  const isHead = l => /^([一二三四五六七八九十]+、|（[一二三四五六七八九十]+）|\d{1,2}[\.、])/.test(l.trim());
  let j = i0 + 1;
  while (j < lines.length && !lines[j].trim()) j++;   // 跳过「目录」后的空行
  if (j >= lines.length || !isHead(lines[j])) return lines;
  /* 正文首个章标题 = 目录首条目在全文中的最后一次出现（目录固定在顶部，正文章标题在其后）。
   * 不再用"连续标题行"扫描划界：目录区与正文间常夹杂散字符（如转换残留的 |），会提前截断。 */
  const first = lines[j].trim();
  let lastIdx = j;
  for (let k = j + 1; k < lines.length; k++) if (lines[k].trim() === first) lastIdx = k;
  return lines.slice(0, i0).concat(lines.slice(lastIdx));
}

/* ---- Web 文档表格重建 ----
 * docx 导出把 Markdown 表格压扁成逐行碎片，每行结构为：
 *   「单元格1 | 」「单元格2 | 」…「末单元格（不带竖线）」「 | 」（行尾标记）。
 * 本函数按该结构重组为标准 Markdown 表格（首行表头 + 分隔行 + 数据行）。
 * 必须在 cleanTxt 之前调用（cleanTxt 会剔除纯竖线行尾标记）。 */
function rebuildTables(s) {
  const lines = s.replace(/\r/g, "")
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&")   // docx 转换残留的 HTML 实体
    .split("\n");
  const out = [];
  let cells = [];   // 当前正在收集的表格行
  let rows = [];    // 已完成的表格行
  const flushRows = () => {
    if (!rows.length) return;
    const n = Math.max(...rows.map(r => r.length));
    const grid = rows.map(r => { const c = r.slice(); while (c.length < n) c.push(""); return c; });
    out.push("");
    out.push("| " + grid[0].join(" | ") + " |");
    out.push("| " + Array(n).fill("---").join(" | ") + " |");
    for (let k = 1; k < grid.length; k++) out.push("| " + grid[k].join(" | ") + " |");
    out.push("");
    rows = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t === "|" || t === "｜") {                        // 行尾标记 → 完成一行
      if (cells.length) { rows.push(cells); cells = []; }
      continue;
    }
    if (t.length > 1 && /[|｜]\s*$/.test(t)) {            // 带尾竖线的单元格
      cells.push(t.replace(/[|｜]\s*$/, "").trim());
      continue;
    }
    /* 空行或普通内容行 */
    if (cells.length) {
      /* 已收集的行尚未完成：当前行可能就是最后一个单元格（末行行尾标记常被 docx 导出丢失）。
       * 向后看一行：若紧跟行尾标记则正常并入；否则视为最后一个单元格并落盘整表（已核验
       * 素材中不存在「单元格行直接跟标题」的歧义场景，此合并规则安全）。 */
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      const nx = j < lines.length ? lines[j].trim() : "";
      if (nx === "|" || nx === "｜") {
        cells.push(t);          // 本行最后一个单元格，交给后续行尾标记完成
        continue;
      }
      cells.push(t);            // 补上末行最后一个单元格
      rows.push(cells); cells = [];
      flushRows();
      continue;                 // t 已并入表格，不再作为正文输出
    }
    flushRows();
    out.push(lines[i]);
  }
  if (cells.length) { rows.push(cells); cells = []; }
  flushRows();
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

function cleanTxt(s) {
  return stripToc(
    s.replace(/\r/g, "")
     .replace(/\u00a0/g, " ")
     .replace(/[ \t]+\n/g, "\n")
     .replace(/\n{3,}/g, "\n\n")
     .split("\n")
  ).filter(l => { const t = l.trim(); return t === "" || !/^[|｜]+$/.test(t); })   // 剔除纯竖线杂散行
   .join("\n").trim();
}

/* ---- 集合论与图论（docx 提取全文，含公式）→ 结构化 md ----
 * 把「部分 / 模块 / 试卷」标题转为 #/## 供目录收录，正文原样保留。 */
function formatDm(raw) {
  const lines = raw.replace(/\r/g, "").replace(/\u00a0/g, " ").split("\n");
  const out = lines.map(l => {
    const t = l.trim();
    if (/^(第一部分|第二部分|集合论与图论模拟试卷|试卷（[一二]）(参考答案)?)$/.test(t)) return "# " + t;
    /* 模块一~五（核心知识部分）作为二级标题 */
    if (/^模块[一二三四五]\s/.test(t)) return "## " + t;
    return l;
  });
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/* ---- 字符级统一规范化（操作系统文档）----
 * 目标：全文标点/答案括号/选项分隔符风格统一，保证文档页字体排版整洁：
 *   ① 选项分隔符统一为全角顿号："A．xxx" "A. xxx" → "A、xxx"
 *      （边界约束：字母 A-D 前不能还是字母，避免误伤 /user/asD.h、PCB. 等缩写与路径）；
 *   ② 中文语境的 ASCII 逗号 → 全角逗号（已核验原文无千分位数字）；
 *   ③ 答案括号统一为全角紧凑样式：（B ）( A ) (对) → （B）（A）（对），空白括号 → （ ）；
 *   ④ 全角方括号答案统一：【 C】 / 【C 】 → 【C】，空白 → 【 】；
 *   ⑤ 半角句点结尾（"…（B). "）→ 全角句号；
 *   ⑥ 清理 PDF 换行残留空格（中文之间、紧贴标点处）。 */
function unifyOsChars(s) {
  return s
    /* ① 选项分隔符统一（[ \t]* 不跨行，避免吞掉换行把下一题粘上来） */
    .replace(/(^|[^A-Za-z])([A-D])[．.][ \t]*/g, (m, pre, letter) => pre + letter + "、")
    /* ② 中文语境 ASCII 逗号 → 全角；字母间逗号（"P,V"）→ 全角顿号 */
    .replace(/([\u4e00-\u9fff]),[ \t]*/g, "$1，")
    .replace(/,([\u4e00-\u9fff])/g, "，$1")
    .replace(/([A-Za-z])[ \t]*,[ \t]*(?=[A-Za-z])/g, "$1、")
    /* ⑥ PDF 残留空格清理（先于括号统一，避免互相干扰） */
    .replace(/([\u4e00-\u9fff])[ \t\u3000]+(?=[\u4e00-\u9fff])/g, "$1")
    .replace(/[ \t\u3000]+([，。；：？！、])/g, "$1")
    .replace(/[ \t\u3000]+([（【])/g, "$1")
    .replace(/([）】])[ \t\u3000]+(?=[\u4e00-\u9fff])/g, "$1")
    /* ③④ 答案括号统一（最后处理，保证空白括号保留一个空格；允许 B/D 这类多答案写法） */
    .replace(/\(\s*([A-D]{1,4}(?:\s*\/\s*[A-D]{1,4}){0,3}|对|错|√|×)\s*\)/g, "（$1）")
    .replace(/（\s*([A-D]{1,4}(?:\s*\/\s*[A-D]{1,4}){0,3}|对|错|√|×)\s*）/g, "（$1）")
    .replace(/\(\s*\)/g, "（ ）")
    .replace(/（\s*）/g, "（ ）")
    .replace(/【\s*([^\】]*?)\s*】/g, (m, g) => g ? "【" + g + "】" : "【 】")
    /* 括号统一后收尾：右括号后紧贴中文去掉空格、句尾半角句点统一为全角句号 */
    .replace(/([）】])[ \t]+(?=\S)/g, "$1")
    .replace(/([\u4e00-\u9fff])\.(?=\s|$)/gm, "$1。")
    /* ⑤ 括号统一之后再处理半角句点结尾（"…（B). " → "…（B）。"） */
    .replace(/）\.(?=\s|$)/gm, "）。");
}

/* ---- 操作系统 md（PDF 导出）→ 结构化重排 ----
 * 目标：① 套题标题（一、单选题 / 二, 判断题 / 综合分析题…）断行并统一为 "# 类型（第 N 套）"，
 *       供文档页目录收录；② 每道题独立成行；③ 选择题每个选项独立成行；
 *       ④ "###" 碎片标题（表格/示意图单元格）降级为普通文本。 */
function formatOs(raw) {
  const s = unifyOsChars(raw
    .replace(/<!-- Page \d+ -->/g, "")
    .replace(/第 \d+ 页 共 \d+ 页/g, "")
    .replace(/# 本学期布置的作业[^\n]*/, "")
    .replace(/．{3,}/g, "")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n"));

  const TYPE = "(单选题|判断题|多选题|选择题|填空题|综合分析题)";
  const titleCn = new RegExp("^\\s*([一二三四五六七八九十]+)\\s*[、，,]\\s*" + TYPE);   // 一、单选题 / 二, 判断题
  const titlePlain = new RegExp("^\\s*" + TYPE);                                        // 综合分析题 / 判断题
  const inlineCn = new RegExp("([^\\n])\\s+([一二三四五六七八九十]+)\\s*[、，,]\\s*" + TYPE, "g");
  const inlinePlain = new RegExp("([^\\n])\\s+" + TYPE, "g");

  const setCount = {};
  const out = [];
  let curChoice = false;   // 当前章节是否为选择类（需要把选项拆成独立行）

  function flushTitle(type) {
    setCount[type] = (setCount[type] || 0) + 1;
    curChoice = /单选题|多选题|选择题/.test(type);
    out.push("");
    out.push("# " + type + "（第 " + setCount[type] + " 套）");
  }

  /* 内容行：选项拆行（仅选择类章节，含行首选项）→ 题号拆行 → 逐行输出 */
  function emitContent(line) {
    if (curChoice) {
      line = line.replace(/([\s\u3000。；：）】])([A-D])\s*[、，,]\s*/g, "$1\n- $2、");
      line = line.replace(/(^|\n)([A-D])\s*[、，,]\s*/g, "$1- $2、");   // 行首首个选项
    }
    line = line
      .replace(/(^|\n)(\d{1,3})\.\s+/g, "$1$2、")                     // 行首 "5. " 编号统一为 "5、"
      .replace(/([^\n])[\s\u3000]+(\d{1,3})\s*、\s*/g, "$1\n$2、")     // 行中题号 "…。F 2、 …"
      .replace(/([^\n])[\s\u3000]+(\d{1,3})\.\s+/g, "$1\n$2、");      // 行中题号 "…。（对） 11. …"（要求句点后有空格，避免误拆小数）
    out.push(...line.split("\n"));
  }

  for (const rawLine of s.split("\n")) {
    let line = rawLine.trim();
    if (!line) { out.push(""); continue; }
    /* 行内粘住的套题标题先断行（如 "…创建 T 失败。 二, 判断题(在…"） */
    line = line.replace(inlineCn, "$1\n@@TITLE::$3").replace(inlinePlain, "$1\n@@TITLE::$2");
    for (const seg of line.split("\n")) {
      const t = seg.trim();
      if (!t) continue;
      if (t.startsWith("@@TITLE::")) {
        /* 行内断出的套题标题：类型名与其后内容分离，内容继续按正文处理 */
        const rest = t.slice("@@TITLE::".length);
        const mType = rest.match(new RegExp("^" + TYPE));
        flushTitle(mType ? mType[1] : rest);
        emitRest(mType ? rest.slice(mType[0].length) : "");
        continue;
      }
      const mCn = t.match(titleCn);
      if (mCn) { flushTitle(mCn[2]); emitRest(t.slice(mCn[0].length)); continue; }
      const mPlain = t.match(titlePlain);
      if (mPlain) { flushTitle(mPlain[1]); emitRest(t.slice(mPlain[0].length)); continue; }
      emitRest(t);
    }
  }
  /* emitRest：处理标题行/断行后的剩余内容（## 标题保留层级；###+ 为表格碎片，降级为普通文本） */
  function emitRest(seg) {
    seg = seg.trim();
    if (!seg) return;
    if (/^##\s+/.test(seg)) { out.push(seg); return; }              // "## 第三部分：内存管理" 保留
    seg = seg.replace(/^#{3,}\s+/, "");                             // "### 已用" 等碎片 → 普通文本
    emitContent(seg);
  }

  /* 逐行去掉拆行后残留的尾随空格，再压缩连续空行 */
  return out.map(l => l.replace(/[ \t]+$/, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const docs = {
  "Web 前端技术": [
    { title: "HTML 章节知识点小结", type: "text", content: cleanTxt(rebuildTables(read("html.txt"))) },
    { title: "CSS 章节知识点小结", type: "text", content: cleanTxt(rebuildTables(read("css.txt"))) },
    { title: "JS 基础与 BOM 知识点小结", type: "text", content: cleanTxt(rebuildTables(read("js.txt"))) }
  ],
  "操作系统": [
    { title: "操作系统复习材料（202612）", type: "md", content: formatOs(read("os_v2.md")) }
  ],
  "离散数学": [
    { title: "集合论与图论期末复习提纲", type: "md", content: formatDm(read("dm_full.txt")) }
  ]
};

/* ---- 知识点 → 文档锚点映射 ----
 * kp 名 → { doc 文档序号, text 匹配文本（数组时逐个尝试）, find 匹配方式 }
 *   find:"head"  → 整行精确匹配标题（取最后一次出现，规避目录残留）；
 *   find:"q"     → 首个以题号开头且包含特征词的行（适用于题库型文档）。
 * 解析结果以 { doc, line } 形式写入数据文件，notes.html 按行号定位并高亮。 */
const KP_ANCHOR_SPEC = {
  "Web 前端技术": {
    "HTML·文档结构与基本标签": { doc: 0, text: "一、HTML 文档结构", find: "head" },
    "HTML·行内标签与表单元素": { doc: 0, text: "二、行内标签与表单元素", find: "head" },
    "HTML·DOCTYPE与H5新特性": { doc: 0, text: "三、DOCTYPE：HTML4、XHTML 与 HTML5", find: "head" },
    "CSS·语法与引入方式": { doc: 1, text: "一、CSS 基本语法与引入方式", find: "head" },
    "CSS·选择器": { doc: 1, text: "二、选择器", find: "head" },
    "CSS·字体文本与列表": { doc: 1, text: "三、字体与文本属性", find: "head" },
    "CSS·背景渐变与盒子模型": { doc: 1, text: "五、背景与渐变", find: "head" },
    "CSS·浮动定位与居中": { doc: 1, text: "七、浮动与溢出处理", find: "head" },
    "JS·变量与数据类型": { doc: 2, text: "一、变量与数据类型", find: "head" },
    "JS·字符串与数组": { doc: 2, text: "二、字符串与数组", find: "head" },
    "JS·运算符与流程控制": { doc: 2, text: "三、运算符、流程控制与注释", find: "head" },
    "JS·事件基础与BOM": { doc: 2, text: "五、事件基础", find: "head" },
    "JS·Date与Math": { doc: 2, text: "九、内置对象 Date 与 Math", find: "head" },
    "JS·定时器": { doc: 2, text: "十、延时器与循环触发器", find: "head" }
  },
  "操作系统": {
    "OS·操作系统概述": { doc: 0, text: ["操作系统"], find: "q" },
    "OS·操作系统类型与特征": { doc: 0, text: ["分时系统", "实时", "操作系统类型"], find: "q" },
    "OS·进程概念与控制": { doc: 0, text: ["进程控制块", "进程的创建", "进程"], find: "q" },
    "OS·同步互斥与信号量": { doc: 0, text: ["信号量", "P、V 操作"], find: "q" },
    "OS·处理机调度": { doc: 0, text: ["作业调度", "调度算法", "调度"], find: "q" },
    "OS·死锁": { doc: 0, text: ["死锁"], find: "q" },
    "OS·内存分配与重定位": { doc: 0, text: ["重定位", "内存分配"], find: "q" },
    "OS·虚拟存储与页面置换": { doc: 0, text: ["页面置换", "虚拟存储"], find: "q" },
    "OS·文件与目录": { doc: 0, text: ["目录文件", "文件目录", "文件系统"], find: "q" },
    "OS·设备管理": { doc: 0, text: ["设备管理", "缓冲"], find: "q" },
    "OS·用户接口与Linux命令": { doc: 0, text: ["Linux", "命令"], find: "q" }
  },
  "离散数学": {
    "DM·集合基本概念与运算": { doc: 0, text: "## 模块一 集合基本概念与运算", find: "head" },
    "DM·容斥原理": { doc: 0, text: "## 模块二 容斥原理", find: "head" },
    "DM·二元关系与偏序关系": { doc: 0, text: "## 模块三 二元关系与偏序关系", find: "head" },
    "DM·函数": { doc: 0, text: "## 模块四 函数", find: "head" },
    "DM·图的基本性质": { doc: 0, text: "## 模块一 图的基本性质", find: "head" },
    "DM·树的性质": { doc: 0, text: "## 模块二 树的性质", find: "head" },
    "DM·欧拉图与哈密顿图": { doc: 0, text: "## 模块三 欧拉图与哈密顿图", find: "head" },
    "DM·平面图与欧拉公式": { doc: 0, text: "## 模块四 平面图与欧拉公式", find: "head" },
    "DM·邻接矩阵与最小生成树": { doc: 0, text: "## 模块五 邻接矩阵与最小生成树", find: "head" }
  }
};

function resolveAnchors(subject, docArr, spec) {
  const resolved = {};
  for (const [kp, a] of Object.entries(spec)) {
    const doc = docArr[a.doc];
    if (!doc) throw new Error("锚点文档不存在: " + subject + " / " + kp + " doc=" + a.doc);
    const lines = doc.content.split("\n");
    let line = -1;
    const texts = Array.isArray(a.text) ? a.text : [a.text];
    if (a.find === "head") {
      /* 整行精确匹配，取最后一次出现（正文标题在目录之后） */
      for (const t of texts) {
        for (let k = 0; k < lines.length; k++) if (lines[k].trim() === t) line = k;
        if (line >= 0) break;
      }
    } else {
      /* 首个以题号开头且包含特征词的行 */
      for (const t of texts) {
        for (let k = 0; k < lines.length; k++) {
          if (/^\d{1,3}、/.test(lines[k].trim()) && lines[k].includes(t)) { line = k; break; }
        }
        if (line >= 0) break;
      }
    }
    if (line < 0) throw new Error("锚点未命中: " + subject + " / " + kp + " ← " + JSON.stringify(texts));
    resolved[kp] = { doc: a.doc, line };
  }
  return resolved;
}

const kpAnchors = {};
for (const [sub, spec] of Object.entries(KP_ANCHOR_SPEC)) {
  kpAnchors[sub] = resolveAnchors(sub, docs[sub], spec);
}

/* 与题库知识点树核对：有文档的学科，其树上全部叶子都必须有锚点 */
try {
  const { SUBJECTS } = new Function(fs.readFileSync(path.join(dir, "data", "question_bank.js"), "utf8") + "; return { SUBJECTS };")();
  SUBJECTS.filter(s => kpAnchors[s.name]).forEach(s => {
    (s.children || []).forEach(ch => (ch.children || []).forEach(kp => {
      if (!kpAnchors[s.name][kp]) throw new Error("树叶子缺少文档锚点: " + s.name + " / " + kp);
    }));
    const extra = Object.keys(kpAnchors[s.name]).filter(kp =>
      !(s.children || []).some(ch => (ch.children || []).includes(kp)));
    if (extra.length) throw new Error("锚点映射存在树上不存在的知识点: " + extra.join("、"));
  });
  console.log("知识点锚点与题库树核对通过");
} catch (e) {
  if (/缺少文档锚点|树上不存在/.test(e.message)) throw e;
  console.warn("（题库树核对跳过：" + e.message + "）");
}

const out =
  "/* 知识点文档数据（KNOWLEDGE_DOCS）：学科名 → 该学科的知识点文档数组。\n" +
  " * 每篇文档：{ title 文档标题, type 内容类型（text 纯文本 | md 含 # 标题的 Markdown 文本）, content 全文 }。\n" +
  " * KP_ANCHORS：知识点 → 文档锚点（{ doc 文档序号, line 行号 }），供首页知识点树跳转文档对应位置。\n" +
  " * 学科名必须与 SUBJECTS 中的学科 name 完全一致；新增学科文档时在此追加即可。\n" +
  " * 由 素材/ 目录下的原始文档清洗生成（见 gen_docs.js）。 */\n" +
  "const KNOWLEDGE_DOCS = " + JSON.stringify(docs, null, 1) + ";\n" +
  "const KP_ANCHORS = " + JSON.stringify(kpAnchors, null, 1) + ";\n";

fs.writeFileSync(path.join(dir, "data", "knowledge_docs.js"), out, "utf8");

/* 校验输出 */
const env = new Function(out + "; return KNOWLEDGE_DOCS;")();
Object.entries(env).forEach(([sub, arr]) => {
  console.log("学科「" + sub + "」：" + arr.length + " 篇文档，" +
    arr.map(d => d.title + "(" + Math.round(d.content.length / 1000) + "K字)").join("、"));
});
console.log("data/knowledge_docs.js 生成完成");

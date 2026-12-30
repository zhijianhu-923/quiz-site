/* 把 db_payload.json 合并进 question_bank.js 与 knowledge_docs.js */
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("db_payload.json", "utf8"));

function toJsLine(q) {
  return "  " + JSON.stringify(q).replace(/"([A-Za-z_]\w*)":/g, "$1:");
}

/* ===== 1. question_bank.js ===== */
let qb = fs.readFileSync("data/question_bank.js", "utf8");

/* 1a. 追加 26 题到 QUESTIONS 末尾 */
const qLines = p.questions.map(toJsLine).join(",\n");
const mQ = qb.match(/(const QUESTIONS = \[[\s\S]*?)(\n\];)/);
if (!mQ) { console.error("!! 未找到 QUESTIONS 结束"); process.exit(1); }
qb = qb.slice(0, mQ.index) + mQ[1] + ",\n" + qLines + mQ[2] + qb.slice(mQ.index + mQ[0].length);

/* 1b. 追加「数据库原理」到 SUBJECTS 末尾 */
const subObj = "  " + JSON.stringify(p.subjectTree, null, 2).replace(/\n/g, "\n  ").replace(/"([A-Za-z_]\w*)":/g, "$1:");
const mS = qb.match(/(const SUBJECTS = \[[\s\S]*?)(\n\];)/);
if (!mS) { console.error("!! 未找到 SUBJECTS 结束"); process.exit(1); }
qb = qb.slice(0, mS.index) + mS[1] + ",\n" + subObj + mS[2] + qb.slice(mS.index + mS[0].length);
fs.writeFileSync("data/question_bank.js", qb);

/* ===== 2. knowledge_docs.js ===== */
let kd = fs.readFileSync("data/knowledge_docs.js", "utf8");

/* 2a. 追加「数据库原理」文档到 KNOWLEDGE_DOCS */
const docObj = { title: p.docTitle, type: "md", content: p.docContent.trimEnd() };
const docFrag = '  "数据库原理": [' + "\n    " +
  JSON.stringify(docObj).replace(/"([A-Za-z_]\w*)":/g, "$1:") +
  "\n  ]";
const mD = kd.match(/(const KNOWLEDGE_DOCS = \{[\s\S]*?)(\n\};\nconst KP_ANCHORS)/);
if (!mD) { console.error("!! 未找到 KNOWLEDGE_DOCS 结束"); process.exit(1); }
kd = kd.slice(0, mD.index) + mD[1] + ",\n" + docFrag + mD[2] + kd.slice(mD.index + mD[0].length);

/* 2b. 追加「数据库原理」锚点到 KP_ANCHORS */
const ancObj = {};
for (const [k, v] of Object.entries(p.anchors)) ancObj[k] = { doc: 0, line: v };
const ancLines = Object.entries(ancObj).map(([k, v]) =>
  '    ' + JSON.stringify(k) + ': { doc: 0, line: ' + v.line + ' }').join(",\n");
const ancFrag = '  "数据库原理": {\n' + ancLines + "\n  }";
const mA = kd.match(/(const KP_ANCHORS = \{[\s\S]*?)(\n\};[\s\S]*$)/);
if (!mA) { console.error("!! 未找到 KP_ANCHORS 结束"); process.exit(1); }
kd = kd.slice(0, mA.index) + mA[1] + ",\n" + ancFrag + mA[2] + kd.slice(mA.index + mA[0].length);

fs.writeFileSync("data/knowledge_docs.js", kd);
console.log("合并完成：QUESTION_BANK +26题 +1学科；KNOWLEDGE_DOCS +1篇 +13锚点");

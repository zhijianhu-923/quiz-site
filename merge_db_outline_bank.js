/* 将复习提纲提取的 99 题与配套文档合并进 question_bank.js / knowledge_docs.js（幂等） */
const fs = require("fs");
const path = require("path");
const BASE = __dirname;
const Q = JSON.parse(fs.readFileSync(path.join(BASE, "db_outline_bank.json"), "utf8"));
const DOC = JSON.parse(fs.readFileSync(path.join(BASE, "db_outline_doc.json"), "utf8"));

/* 1) 题库 */
const qbPath = path.join(BASE, "data/question_bank.js");
let qb = fs.readFileSync(qbPath, "utf8");
if (qb.includes('"数据库原理复习提纲"')) {
  console.log("题库已含复习提纲题目，跳过题库合并");
} else {
  const marker = "const SUBJECTS = [";
  const idx = qb.indexOf(marker);
  if (idx < 0) throw new Error("找不到 SUBJECTS 起始位置");
  /* 找到 QUESTIONS 数组结束的 "];"（SUBJECTS 之前最后一个 "];"） */
  const end = qb.lastIndexOf("];", idx);
  if (end < 0) throw new Error("找不到 QUESTIONS 数组结束位置");
  const addition = Q.map(q => "  " + JSON.stringify(q)).join(",\n") + ",\n";
  qb = qb.slice(0, end) + addition + qb.slice(end);
  fs.writeFileSync(qbPath, qb, "utf8");
  console.log("题库追加", Q.length, "题");
}

/* 2) 文档 */
const kdPath = path.join(BASE, "data/knowledge_docs.js");
let kd = fs.readFileSync(kdPath, "utf8");
if (kd.includes(DOC.title)) {
  console.log("文档已含复习提纲题库，跳过文档合并");
} else {
  const start = kd.indexOf('  "数据库原理": [');
  if (start < 0) throw new Error("找不到 KNOWLEDGE_DOCS 数据库原理块");
  /* 找到该数组结束的 "  ]" */
  const end = kd.indexOf("\n  ]", start);
  if (end < 0) throw new Error("找不到数据库原理文档数组结束位置");
  const addition = ",\n    " + JSON.stringify({
    title: DOC.title, type: DOC.type, content: DOC.content
  });
  kd = kd.slice(0, end) + addition + kd.slice(end);
  fs.writeFileSync(kdPath, kd, "utf8");
  console.log("文档追加：", DOC.title);
}

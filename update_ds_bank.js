/* 追加 110 题（ds110-*，tag=考纲基础题110题）到 question_bank.js 的 QUESTIONS 开头 */
const fs = require("fs");
const vm = require("vm");
const questions = JSON.parse(fs.readFileSync("ds110_questions.json", "utf8"));
let src = fs.readFileSync("data/question_bank.js", "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";

const toJsLine = q => "  " + JSON.stringify(q).replace(/"([A-Za-z_]\w*)":/g, "$1:") + ",";
const anchor = "const QUESTIONS = [" + eol;
if (!src.includes(anchor)) { console.error("!! 未找到 QUESTIONS 起始锚点"); process.exit(1); }
if (src.includes("ds110-001")) { console.error("!! 已存在 ds110 题目，避免重复追加"); process.exit(1); }
src = src.replace(anchor, anchor + questions.map(toJsLine).join(eol) + eol);
fs.writeFileSync("data/question_bank.js", src);

const ctx = {};
vm.createContext(ctx);
vm.runInContext(src + ";this.QUESTIONS=QUESTIONS;this.SUBJECTS=SUBJECTS;", ctx);
const tagStat = {};
ctx.QUESTIONS.forEach(q => { tagStat[q.tag || "(无)"] = (tagStat[q.tag || "(无)"] || 0) + 1; });
console.log("总题数=", ctx.QUESTIONS.length);
console.log("数据结构标签:", JSON.stringify({
  "数据结构阶段测试一": tagStat["数据结构阶段测试一"],
  "数据结构阶段测试二": tagStat["数据结构阶段测试二"],
  "考纲基础题110题": tagStat["考纲基础题110题"],
}));

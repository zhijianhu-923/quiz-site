/* 用题库中答案/解析完整的操作系统题，重建操作系统知识点文档
 * 统一格式：题干【X】徽章 + 选项列表（正确项自动高亮）+ 参考答案行 + 解析行高亮
 * 并按知识点分章，重建 11 个 KP_ANCHORS 行号。 */
const fs = require('fs');
const vm = require('vm');

const bankSrc = fs.readFileSync('data/question_bank.js', 'utf8');
const commonSrc = fs.readFileSync('common.js', 'utf8');
const docsPath = 'data/knowledge_docs.js';
let docsSrc = fs.readFileSync(docsPath, 'utf8');

const c = vm.createContext({ localStorage: { getItem: () => null, setItem: () => {} } });
vm.runInContext(bankSrc + '\n' + commonSrc +
  ';globalThis.__Q=bank;globalThis.__subjOf=subjectOf;globalThis.__S=SUBJECTS;', c);
const Q = c.__Q.filter(q => c.__subjOf(q) === '操作系统');
const subj = c.__S.find(s => s.name === '操作系统');
const kps = (subj.children || []).flatMap(ch => ch.children || []);
const byKp = {};
Q.forEach(q => (byKp[q.kp] = byKp[q.kp] || []).push(q));

const typeCount = {};
Q.forEach(q => typeCount[q.type] = (typeCount[q.type] || 0) + 1);

const lines = [];
lines.push('# 操作系统复习材料（202612）· 题库（' + Q.length + ' 题）');
lines.push('');
lines.push('依据内置题库整理 · 11 个知识点 · 共 ' + Q.length +
  ' 题（单选 ' + (typeCount.single || 0) + ' / 多选 ' + (typeCount.multiple || 0) +
  ' / 判断 ' + (typeCount.judge || 0) + ' / 填空 ' + (typeCount.blank || 0) +
  ' / 计算 ' + (typeCount.calc || 0) + ' / 简答 ' + (typeCount.short || 0) +
  '）· 题号 1..' + Q.length + ' 连续。');
lines.push('');

let no = 0;
kps.forEach(kp => {
  const qs = byKp[kp] || [];
  if (!qs.length) return;
  lines.push('## ' + kp);
  lines.push('');
  qs.forEach(q => {
    no++;
    const isOpt = ['single', 'multiple', 'judge'].includes(q.type);
    /* 所有题型：题干中的空括号占位统一替换为下划线，避免橙色「？」缺失提示，答案见徽章/参考答案行 */
    let stem = String(q.stem || '').trim()
      .replace(/【\s*】/g, '____').replace(/（\s*）/g, '____');
    if (isOpt) {
      const letters = q.answer.map(a => String.fromCharCode(65 + a)).join('');
      lines.push(no + '、' + stem + '【' + letters + '】');
      lines.push('');
      q.options.forEach((opt, idx) => {
        lines.push('- ' + String.fromCharCode(65 + idx) + '、' + String(opt).trim());
      });
      lines.push('');
      lines.push('解析：' + String(q.analysis || '').trim());
    } else {
      /* 填空/计算/简答：题干保留填空空位，附参考答案行 + 解析行 */
      lines.push(no + '、' + stem);
      lines.push('');
      const ans = Array.isArray(q.answer)
        ? q.answer.map(a => String(a).trim()).join('、')
        : String(q.answer || '').trim();
      lines.push('参考答案：' + ans);
      lines.push('解析：' + String(q.analysis || '').trim());
    }
    lines.push('');
  });
});

const newContent = lines.join('\n');
/* 生成最终文本后，按真实行号扫描各章节第一道题题号行作为锚点 */
const anchors = {};
const finalLines = newContent.split('\n');
kps.forEach(kp => {
  let first = -1;
  for (let j = 0; j < finalLines.length; j++) {
    if (finalLines[j] === '## ' + kp) {
      for (let k = j + 1; k < finalLines.length; k++) {
        if (/^## /.test(finalLines[k])) break;
        if (/^\d+、/.test(finalLines[k])) { first = k; break; }
      }
      break;
    }
  }
  if (first >= 0) anchors[kp] = { doc: 0, line: first };
});
console.log('生成题数', no, '行数', lines.length, '章节', Object.keys(anchors).length);
console.log('徽章数', (newContent.match(/【[A-D]+】/g) || []).length,
  '解析行', (newContent.match(/^解析：/gm) || []).length,
  '参考答案行', (newContent.match(/^参考答案：/gm) || []).length);

/* 替换文档 content 字符串字面量（原文是单行 JSON 字符串） */
const docHead = '"title": "操作系统复习材料（202612）",\n   "type": "md",\n   "content": ';
const hIdx = docsSrc.indexOf(docHead);
if (hIdx < 0) { console.error('未找到操作系统文档头'); process.exit(1); }
const strStart = hIdx + docHead.length;
if (docsSrc[strStart] !== '"') { console.error('content 非字符串'); process.exit(1); }
let p = strStart + 1;
while (p < docsSrc.length) {
  if (docsSrc[p] === '\\') { p += 2; continue; }
  if (docsSrc[p] === '"') break;
  p++;
}
docsSrc = docsSrc.slice(0, strStart) + JSON.stringify(newContent) + docsSrc.slice(p + 1);

/* 替换 KP_ANCHORS["操作系统"] 对象 */
const ancHead = ' "操作系统": {';
const aIdx = docsSrc.indexOf(ancHead);
if (aIdx < 0) { console.error('未找到操作系统锚点'); process.exit(1); }
const objStart = docsSrc.indexOf('{', aIdx);
let depth = 0, q = objStart, inStr = false;
for (; q < docsSrc.length; q++) {
  const ch = docsSrc[q];
  if (ch === '\\') { q++; continue; }
  if (ch === '"') { inStr = !inStr; continue; }
  if (inStr) continue;
  if (ch === '{') depth++;
  else if (ch === '}') { depth--; if (depth === 0) { q++; break; } }
}
const ancObj = {};
kps.forEach(kp => { if (anchors[kp]) ancObj[kp] = anchors[kp]; });
docsSrc = docsSrc.slice(0, objStart) + JSON.stringify(ancObj, null, 1).replace(/\n/g, '\n ') + docsSrc.slice(q);

fs.writeFileSync(docsPath, docsSrc, 'utf8');
console.log('已重建操作系统文档与 11 个锚点');

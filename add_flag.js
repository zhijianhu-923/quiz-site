const fs = require('fs');
const path = 'data/question_bank.js';
let src = fs.readFileSync(path, 'utf8');
const targets = {
  'ds2-003': '疑似有误：答案或题干可能有误，请核对原卷',
  'ds2-006': '疑似有误：答案或题干可能有误，请核对原卷',
  'ds2-019': '疑似有误：答案或题干可能有误，请核对原卷',
  'ds2-021': '疑似有误：答案或题干可能有误，请核对原卷',
  'ds-022':  '疑似有误：答案或题干可能有误，请核对原卷',
};
for (const [id, note] of Object.entries(targets)) {
  const re = new RegExp('(\\{id: "' + id + '"[\\s\\S]*?)(, tag: "[^"]*"\\},)');
  if (!re.test(src)) { console.error('未匹配 ' + id); process.exit(1); }
  src = src.replace(re, (m, a, b) => a + ', flag: "' + note + '"' + b);
}
fs.writeFileSync(path, src, 'utf8');
console.log('已为 5 道题注入 flag 字段');

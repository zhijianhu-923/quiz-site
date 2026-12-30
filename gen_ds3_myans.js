/* 重建「数据结构阶段测试三·题库（6 题）」文档内容：6 道题全部填入用户作答（我的答案），
 * 第 2 题代码严格按截图原样（围栏代码块保留缩进），参考答案保持不变。 */
const fs = require("fs");
const vm = require("vm");

const lines = [];
const add = (...ls) => ls.forEach(l => lines.push(l));

add("# 数据结构阶段测试三·题库", "", "", "## DS·最小生成树", "");
add("1、V＝{0，1，2，3，4，5}；E＝{(0,1)6，(0,2)1，(0,3)5，(1,2)6，(1,4)3，(2,3)5，(2,4)4，(3,5)3，(4,5)6，(2,5)4}。",
  "（1）用 PRIM 算法生成最小生成树，需要给出每个状态；",
  "（2）用 KRUSKAL 算法生成最小生成树，需要给出每个状态；",
  "（3）画出该图的最小生成树及最小生成树的权。");
add("我的答案：",
  "(1)",
  "最小生成树：(0,2)，(1,4)，(3,5)，(2,4)，(2,5)",
  "状态：",
  "初始:{0}",
  "1:选择(0,2)→{0,2}",
  "2:选择(2,4)→{0,2,4}",
  "3:选择(1,4)→{0,1,2,4}",
  "4:选择(2,5)→{0,1,2,4,5}",
  "5:选择(3,5)→{0,1,2,3,4,5}",
  "最小生成树：(0,2)，(1,4)，(3,5)，(2,4)，(2,5)",
  "(2)",
  "状态：",
  "1:选择(0,2)→{0,2}",
  "2:选择(1,4)→{0,2},{1,4}",
  "3:选择(3,5)→{0,2},{1,4},{3,5}",
  "4:选择(2,4)→{0,2},{1,4},{3,5},{2,4}",
  "5:选择(2,5)→{0,2},{1,4},{3,5},{2,4},{2,5}",
  "(3)",
  "最小生成树的权=15",
  "（附手绘最小生成树：0↓2，2↙4，2↘5）");
add("参考答案：Prim（从顶点 0 出发）：初始 {0}；选 (0,2)→{0,2}；选 (2,4)→{0,2,4}；选 (1,4)→{0,1,2,4}；选 (2,5)→{0,1,2,4,5}；选 (3,5)→{0,1,2,3,4,5}。",
  "Kruskal（按权值升序）：(0,2)1 → (1,4)3 → (3,5)3 → (2,4)4 → (2,5)4。",
  "最小生成树边集：(0,2)、(1,4)、(3,5)、(2,4)、(2,5)，总权值 = 1+3+3+4+4 = 15（注：原卷平台判为 16，按题给边权求和应为 15，练习以逐步推导为准）。",
  "", "");

add("## DS·二叉树遍历", "");
add("2、给你两棵二叉树的根节点 p 和 q，编写一个函数 isSameTree 检验这两棵树是否相同。",
  "```",
  "# Definition for a binary tree node.",
  "# class TreeNode:",
  "#     def __init__(self, val=0, left=None, right=None):",
  "#         self.val = val",
  "#         self.left = left",
  "#         self.right = right",
  "class Solution:",
  "    def isSameTree(self, p: TreeNode | None, q: TreeNode | None) -> bool:",
  "        if p == None and q == None:",
  "            return True",
  "        elif p == None:",
  "            return False",
  "        elif q == None:",
  "            return False",
  "        else:",
  "            if p.val != q.val:",
  "                return False",
  "            else:",
  "                return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)",
  "```",
  "（1）给图中代码加注释；",
  "（2）图中采用前序、中序还是后序遍历？",
  "（3）最后一行调用 isSameTree 函数的方式叫什么？",
  "（4）本题的时间复杂度为？");
add("我的答案：",
  "(1)",
  "函数内部",
  "if语句用于判断根节点是否为空，如果都为空，说明树到最底部",
  "第一个elif表示p为空，q不为空",
  "第二个elif表示q为空，p不为空",
  "else结构表示两者都不为空",
  "在else内部判断值是否相等",
  "如果值不相等返回False",
  "如果值相等调用递归比较根节点p，q的左子树和右子树是否相同",
  "(2)前序遍历",
  "(3)递归",
  "(4)O(n)");
add("参考答案：（1）注释：if p is None and q is None: return True（两节点均为空，两树相同）；elif p is None or q is None: return False（仅一棵为空，不同）；elif p.val != q.val: return False（根节点值不等，不同）；else: return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)（根值相等，递归比较左右子树是否都相同）。",
  "（2）前序遍历（先访问根结点，再递归左右子树）。",
  "（3）递归调用（函数自身调用自身）。",
  "（4）O(n)，n 为二叉树结点数。",
  "");

add("3、实现二叉树的中序遍历递归版与中序遍历非递归版，用 print 函数打印出结点的值",
  "class TreeNode:",
  "    def __init__(self, val=0, left=None, right=None):",
  "        self.val = val",
  "        self.left = left",
  "        self.right = right",
  "def inorderTraversal(root):  # 实现递归版本和非递归版本");
add("我的答案：",
  "1.递归版",
  "```",
  "def recursive(node):",
  "    if node is None:",
  "        return",
  "    recursive(node.left)",
  "    print(node.val, end=' ')",
  "    recursive(node.right)",
  "recursive(root)",
  "```",
  "2.非递归版",
  "```",
  "stack = []",
  "cur = root",
  "while cur or stack:",
  "    while cur:",
  "        stack.append(cur)",
  "        cur = cur.left",
  "    cur = stack.pop()",
  "    print(cur.val, end=' ')",
  "    cur = cur.right",
  "```");
add("参考答案：非递归版（栈）：answer_list = list()；inorderTraversalStack = list()；while inorderTraversalStack or root:",
  "    while root: inorderTraversalStack.append(root); root = root.left  # 往左儿子方向走到底",
  "    root = inorderTraversalStack.pop()  # 弹出结点并加入答案",
  "    answer_list.append(root.val)",
  "    root = root.right  # 往右儿子方向走",
  "return answer_list（再用 print 打印各结点值）。",
  "递归版：def inorderTraversalRecursion(answer_list, root):",
  "    if root:",
  "        inorderTraversalRecursion(answer_list, root.left)",
  "        answer_list.append(root.val)",
  "        inorderTraversalRecursion(answer_list, root.right)。",
  "", "");

add("## DS·栈与出栈序列", "");
add("4、实现顺序栈的功能（语言不限）",
  "class Stack:",
  "    def __init__(self):",
  "        self.stack_array = list()  # 初始化数组，不需要考生填写",
  "    （1）def isEmpty(self):  # 判断栈是否为空",
  "    （2）def push(self, element):  # 入栈操作",
  "    （3）def pop(self):  # 出栈操作",
  "    （4）def getTop(self):  # 取栈顶操作");
add("我的答案：",
  "（1）",
  "```",
  "def isEmpty(self):",
  "   return len(self.stack_array) == 0",
  "```",
  "（2）",
  "```",
  "def push(self, element):",
  "   self.stack_array.append(element)",
  "```",
  "（3）",
  "```",
  "def pop(self):",
  "    if self.isEmpty():",
  "        return None",
  "return self.stack_array.pop()",
  "```",
  "（4）",
  "```",
  "def getTop(self):",
  "   if self.isEmpty():",
  "        return None",
  "return self.stack_array.pop()",
  "```");
add("参考答案：（1）isEmpty：return len(self.stack_array) == 0（或 if len(self.stack_array) == 0: return True；else: return False）。",
  "（2）push：self.stack_array.append(element)。",
  "（3）pop：if self.isEmpty(): return None；return self.stack_array.pop()。",
  "（4）getTop：if self.isEmpty(): return None；return self.stack_array[-1]（只取栈顶值，不能弹出元素）。",
  "", "");

add("## DS·顺序表", "");
add("5、实现顺序表的功能（需要考虑扩容）（语言不限）",
  "class SequenceList:",
  "    def __init__(self):  # 初始化数组，init 函数不需要考生填写",
  "        self.MAX_CAPACITY = 8  # 顺序表最大容量",
  "        self.used_capacity = 0  # 已经使用的容量",
  "        self.integer_array = [0] * self.MAX_CAPACITY  # 初始化数组",
  "    （1）def expandCapacity(self):  # 扩容操作",
  "    （2）def insert(self, index, integer):  # 在 index 位置前插 integer",
  "    （3）def delete(self, index):  # 在 index 位置进行删除操作");
add("我的答案：",
  "(1)",
  "```",
  "def expandCapacity(self):",
  "   self.integer_array += [0] * self.MAX_CAPACITY",
  "    self.MAX_CAPACITY *= 2",
  "```",
  "(2)",
  "```",
  "def insert(self,index,integer):",
  "```",
  "(3)",
  "```",
  "def delete(self,index):",
  "   for i in range(index, self.used_capacity - 1):",
  "        self.integer_array[i] = self.integer_array[i + 1]",
  "    self.used_capacity -= 1",
  "```");
add("参考答案：（1）expandCapacity：new_integer_array = [0] * (self.MAX_CAPACITY * 2)；for i, v in enumerate(self.integer_array): new_integer_array[i] = v；self.integer_array = new_integer_array；self.MAX_CAPACITY *= 2；print('发生了扩容操作')。",
  "（2）insert：先校验 index 合法（0 <= index <= used_capacity），若 used_capacity == MAX_CAPACITY 先扩容；for i in range(self.used_capacity, index, -1): self.integer_array[i] = self.integer_array[i-1]；self.integer_array[index] = integer；self.used_capacity += 1。",
  "（3）delete：先校验 index 合法（0 <= index < used_capacity）；for i in range(index, self.used_capacity - 1): self.integer_array[i] = self.integer_array[i+1]；self.used_capacity -= 1。",
  "", "");

add("## DS·图的邻接矩阵", "");
add("6、（有向图 G：顶点 A、B、C、D，有向边为 A→B、A→C、C→D、D→A）",
  "（1）给出对应图的邻接矩阵。",
  "（2）给出对应图的邻接表。",
  "（3）每个点的入度和出度是多少？");
add("我的答案：",
  "（1）邻接矩阵（行、列顺序 A、B、C、D）：",
  "```",
  "0 1 1 0",
  "0 0 0 0",
  "0 0 0 1",
  "1 0 0 0",
  "```",
  "（2）",
  "A：B，C",
  "B：",
  "C：D",
  "D：A",
  "（3）",
  "A的入度：1",
  "A的出度：2",
  "B的入度：1",
  "B的出度：0",
  "C的入度：1",
  "C的出度：1",
  "D的入度：1",
  "D的出度：1");
add("参考答案：（1）邻接矩阵（行、列顺序均为 A、B、C、D）：",
  "| A | B | C | D |",
  "| --- | --- | --- | --- |",
  "| 0 | 1 | 1 | 0 |",
  "| 0 | 0 | 0 | 0 |",
  "| 0 | 0 | 0 | 1 |",
  "| 1 | 0 | 0 | 0 |",
  "（2）邻接表：A：B，C；B：∅；C：D；D：A。",
  "（3）入度/出度：A 入度 1、出度 2；B 入度 1、出度 0；C 入度 1、出度 1；D 入度 1、出度 1。");

const newContent = lines.join("\n") + "\n";

/* 替换 knowledge_docs.js 中第 4 篇文档的 content 字符串（JSON 转义） */
const src = fs.readFileSync("data/knowledge_docs.js", "utf8");
const title = "数据结构阶段测试三·题库（6 题）";
const tIdx = src.indexOf('"title": "' + title + '"');
if (tIdx < 0) { console.error("!! 未找到文档标题"); process.exit(1); }
const cKey = '"content": ', cIdx = src.indexOf(cKey, tIdx);
if (cIdx < 0) { console.error("!! 未找到 content 字段"); process.exit(1); }
const strStart = cIdx + cKey.length;
if (src[strStart] !== '"') { console.error("!! content 非字符串"); process.exit(1); }
/* 扫描到结束双引号（考虑转义） */
let p = strStart + 1, strEnd = -1;
while (p < src.length) {
  if (src[p] === "\\") { p += 2; continue; }
  if (src[p] === '"') { strEnd = p; break; }
  p++;
}
if (strEnd < 0) { console.error("!! 未找到 content 结束引号"); process.exit(1); }
const out = src.slice(0, strStart) + JSON.stringify(newContent) + src.slice(strEnd + 1);
fs.writeFileSync("data/knowledge_docs.js", out, "utf8");

/* 校验语法与内容 */
const c = vm.createContext({});
vm.runInContext(fs.readFileSync("data/knowledge_docs.js", "utf8") + ";globalThis.__D=KNOWLEDGE_DOCS;", c);
const d = c.__D["数据结构"][3];
console.log("OK doc:", d.title, "lines:", d.content.split("\n").length,
  "我的答案:", (d.content.match(/^我的答案：/gm) || []).length,
  "参考答案:", (d.content.match(/^参考答案：/gm) || []).length,
  "代码围栏:", (d.content.match(/^```/gm) || []).length);

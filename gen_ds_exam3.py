# -*- coding: utf-8 -*-
"""从《数据结构-考试三.pdf》（6 道简答题，含正确答案与教师批语）生成 6 道结构化题目。
输出：ds_exam3_questions.json（供 Node 写入 question_bank.js）
"""
import json

TAG = "数据结构阶段测试三"

QUESTIONS = [
  {
    "id": "ds3-001",
    "kp": "DS·最小生成树",
    "tag": TAG,
    "type": "short",
    "stem": (
      "V＝{0，1，2，3，4，5}；E＝{(0,1)6，(0,2)1，(0,3)5，(1,2)6，(1,4)3，(2,3)5，"
      "(2,4)4，(3,5)3，(4,5)6，(2,5)4}。\n"
      "（1）用 PRIM 算法生成最小生成树，需要给出每个状态；\n"
      "（2）用 KRUSKAL 算法生成最小生成树，需要给出每个状态；\n"
      "（3）画出该图的最小生成树及最小生成树的权。"
    ),
    "options": None,
    "answer": (
      "Prim（从顶点 0 出发）：初始 {0}；选 (0,2)→{0,2}；选 (2,4)→{0,2,4}；"
      "选 (1,4)→{0,1,2,4}；选 (2,5)→{0,1,2,4,5}；选 (3,5)→{0,1,2,3,4,5}。\n"
      "Kruskal（按权值升序）：(0,2)1 → (1,4)3 → (3,5)3 → (2,4)4 → (2,5)4。\n"
      "最小生成树边集：(0,2)、(1,4)、(3,5)、(2,4)、(2,5)，总权值 = 1+3+3+4+4 = 15"
      "（注：原卷平台判为 16，按题给边权求和应为 15，练习以逐步推导为准）。"
    ),
    "analysis": (
      "Prim 从 0 出发每次选连接已选点集与未选点集的最小边；Kruskal 将所有边按权值升序"
      "依次选取且不成环，两者得到同一棵最小生成树：(0,2)、(1,4)、(3,5)、(2,4)、(2,5)，"
      "权值为各边权之和。原卷平台参考答案记 16，但依题面边权计算应为 15。"
    ),
    "difficulty": 3,
  },
  {
    "id": "ds3-002",
    "kp": "DS·二叉树遍历",
    "tag": TAG,
    "type": "short",
    "stem": (
      "给你两棵二叉树的根节点 p 和 q，编写一个函数 isSameTree 检验这两棵树是否相同"
      "（代码逻辑：p、q 均为空返回 True；仅一为空返回 False；p.val != q.val 返回 False；"
      "否则递归比较 p.left 与 q.left、p.right 与 q.right）。\n"
      "（1）给图中代码加注释；\n"
      "（2）图中采用前序、中序还是后序遍历？\n"
      "（3）最后一行调用 isSameTree 函数的方式叫什么？\n"
      "（4）本题的时间复杂度为？"
    ),
    "options": None,
    "answer": (
      "（1）注释：if p is None and q is None: return True（两节点均为空，两树相同）；"
      "elif p is None or q is None: return False（仅一棵为空，不同）；"
      "elif p.val != q.val: return False（根节点值不等，不同）；"
      "else: return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)"
      "（根值相等，递归比较左右子树是否都相同）。\n"
      "（2）前序遍历（先访问根结点，再递归左右子树）。\n"
      "（3）递归调用（函数自身调用自身）。\n"
      "（4）O(n)，n 为二叉树结点数。"
    ),
    "analysis": (
      "代码先判根结点（是否为空、值是否相等），再递归左右子树，属前序遍历；"
      "函数调用自身即递归；每个结点最多访问一次，时间复杂度 O(n)。"
    ),
    "difficulty": 2,
  },
  {
    "id": "ds3-003",
    "kp": "DS·栈与出栈序列",
    "tag": TAG,
    "type": "short",
    "stem": (
      "实现顺序栈的功能（语言不限）\n"
      "class Stack:\n"
      "    def __init__(self):\n"
      "        self.stack_array = list()  # 初始化数组，不需要考生填写\n"
      "    （1）def isEmpty(self):  # 判断栈是否为空\n"
      "    （2）def push(self, element):  # 入栈操作\n"
      "    （3）def pop(self):  # 出栈操作\n"
      "    （4）def getTop(self):  # 取栈顶操作"
    ),
    "options": None,
    "answer": (
      "（1）isEmpty：return len(self.stack_array) == 0"
      "（或 if len(self.stack_array) == 0: return True；else: return False）。\n"
      "（2）push：self.stack_array.append(element)。\n"
      "（3）pop：if self.isEmpty(): return None；return self.stack_array.pop()。\n"
      "（4）getTop：if self.isEmpty(): return None；return self.stack_array[-1]"
      "（只取栈顶值，不能弹出元素）。"
    ),
    "analysis": (
      "顺序栈用列表模拟：isEmpty 判长度是否为 0；push 用 append 入栈；pop 先判空再弹出；"
      "getTop 只读取栈顶 self.stack_array[-1]，切忌调用 pop()（会删除栈顶，为常见失分点）。"
    ),
    "difficulty": 2,
  },
  {
    "id": "ds3-004",
    "kp": "DS·顺序表",
    "tag": TAG,
    "type": "short",
    "stem": (
      "实现顺序表的功能（需要考虑扩容）（语言不限）\n"
      "class SequenceList:\n"
      "    def __init__(self):  # 初始化数组，init 函数不需要考生填写\n"
      "        self.MAX_CAPACITY = 8  # 顺序表最大容量\n"
      "        self.used_capacity = 0  # 已经使用的容量\n"
      "        self.integer_array = [0] * self.MAX_CAPACITY  # 初始化数组\n"
      "    （1）def expandCapacity(self):  # 扩容操作\n"
      "    （2）def insert(self, index, integer):  # 在 index 位置前插 integer\n"
      "    （3）def delete(self, index):  # 在 index 位置进行删除操作"
    ),
    "options": None,
    "answer": (
      "（1）expandCapacity：new_integer_array = [0] * (self.MAX_CAPACITY * 2)；"
      "for i, v in enumerate(self.integer_array): new_integer_array[i] = v；"
      "self.integer_array = new_integer_array；self.MAX_CAPACITY *= 2；"
      "print('发生了扩容操作')。\n"
      "（2）insert：先校验 index 合法（0 <= index <= used_capacity），"
      "若 used_capacity == MAX_CAPACITY 先扩容；"
      "for i in range(self.used_capacity, index, -1): self.integer_array[i] = self.integer_array[i-1]；"
      "self.integer_array[index] = integer；self.used_capacity += 1。\n"
      "（3）delete：先校验 index 合法（0 <= index < used_capacity）；"
      "for i in range(index, self.used_capacity - 1): self.integer_array[i] = self.integer_array[i+1]；"
      "self.used_capacity -= 1。"
    ),
    "analysis": (
      "扩容需开辟更大的新数组并复制原元素，再将容量翻倍（原卷参考写法："
      "new_integer_array = [0] * self.MAX_CAPACITY；for i, v in enumerate(self.integer_array): "
      "new_integer_array[i] = v；self.integer_array = new_integer_array；print('发生了扩容操作')）；"
      "insert 先判满扩容、再把 index 及之后元素后移一位；delete 需做 index 合法性校验，"
      "再将后继元素前移、used_capacity 减 1。"
    ),
    "difficulty": 3,
  },
  {
    "id": "ds3-005",
    "kp": "DS·二叉树遍历",
    "tag": TAG,
    "type": "short",
    "stem": (
      "实现二叉树的中序遍历递归版与中序遍历非递归版，用 print 函数打印出结点的值\n"
      "class TreeNode:\n"
      "    def __init__(self, val=0, left=None, right=None):\n"
      "        self.val = val\n"
      "        self.left = left\n"
      "        self.right = right\n"
      "\n"
      "def inorderTraversal(root):  # 实现递归版本和非递归版本"
    ),
    "options": None,
    "answer": (
      "非递归版（栈）：answer_list = list()；inorderTraversalStack = list()；"
      "while inorderTraversalStack or root:\n"
      "    while root: inorderTraversalStack.append(root); root = root.left  # 往左儿子方向走到底\n"
      "    root = inorderTraversalStack.pop()  # 弹出结点并加入答案\n"
      "    answer_list.append(root.val)\n"
      "    root = root.right  # 往右儿子方向走\n"
      "return answer_list（再用 print 打印各结点值）。\n"
      "递归版：def inorderTraversalRecursion(answer_list, root):\n"
      "    if root:\n"
      "        inorderTraversalRecursion(answer_list, root.left)\n"
      "        answer_list.append(root.val)\n"
      "        inorderTraversalRecursion(answer_list, root.right)。"
    ),
    "analysis": (
      "中序遍历顺序为「左-根-右」。递归版先递归左子树、访问根、再递归右子树；"
      "非递归版用栈模拟：沿左链一路入栈，弹出访问后转向右子树。"
      "需封装在题目给定的 inorderTraversal 与 TreeNode 框架中（原卷失分点：未封装到给定框架）。"
    ),
    "difficulty": 3,
  },
  {
    "id": "ds3-006",
    "kp": "DS·图的邻接矩阵",
    "tag": TAG,
    "type": "short",
    "stem": (
      "（有向图 G：顶点 A、B、C、D，有向边为 A→B、A→C、C→D、D→A）\n"
      "（1）给出对应图的邻接矩阵。\n"
      "（2）给出对应图的邻接表。\n"
      "（3）每个点的入度和出度是多少？"
    ),
    "options": None,
    "answer": (
      "（1）邻接矩阵（行、列顺序均为 A、B、C、D）：\n"
      "| A | B | C | D |\n"
      "| --- | --- | --- | --- |\n"
      "| 0 | 1 | 1 | 0 |\n"
      "| 0 | 0 | 0 | 0 |\n"
      "| 0 | 0 | 0 | 1 |\n"
      "| 1 | 0 | 0 | 0 |\n"
      "（2）邻接表：A：B，C；B：∅；C：D；D：A。\n"
      "（3）入度/出度：A 入度 1、出度 2；B 入度 1、出度 0；"
      "C 入度 1、出度 1；D 入度 1、出度 1。"
    ),
    "analysis": (
      "由有向边 A→B、A→C、C→D、D→A 得邻接矩阵：行表示起点、列表示终点，有边为 1；"
      "邻接表列出各顶点的出边邻接点；入度为指向该点的边数、出度为从该点发出的边数。"
      "（教师批语判定三小问全部正确。）"
    ),
    "difficulty": 2,
  },
]

with open("ds_exam3_questions.json", "w", encoding="utf-8") as f:
    json.dump(QUESTIONS, f, ensure_ascii=False, indent=1)
print("生成", len(QUESTIONS), "题，tag =", TAG)
for q in QUESTIONS:
    print(" ", q["id"], q["kp"], q["type"], "stem", len(q["stem"]), "ans", len(q["answer"]))

/* ============================================================
 * 题库数据文件（question_bank.js）
 * ------------------------------------------------------------
 * 学科：Web 前端技术（HTML / CSS / JS 基础与 BOM）
 * 来源：根据用户提供的三份知识点小结文档出题
 *   1HTML章节知识点小结.docx
 *   2CSS章节知识点小结.docx
 *   3JS基础与BOM知识点小结.docx
 *
 * 后续追加其他学科题目时，直接向 QUESTIONS 数组追加即可，
 * 站点自动识别知识点（kp）并生成筛选项，无需修改 index.html。
 *
 * 题目字段说明：
 *   id         题目唯一编号（字符串，不可重复）
 *   kp         知识点 / 章节名称（站点按此自动归类筛选）
 *   type       题型："single" 单选 | "multiple" 多选 | "judge" 判断 | "blank" 填空 | "short" 简答
 *   stem       题干
 *   options    选项数组（single/multiple/judge 必填；judge 固定 ["正确","错误"]）
 *   answer     正确答案：
 *                单选/判断 → [选项下标]，如 [2]
 *                多选 → [选项下标数组]，如 [0,2]
 *                填空 → [答案字符串]，如 ["TCP"]
 *                简答 → 参考答案文本字符串（做题时查看后自评判对/错）
 *   analysis   答案解析
 *   difficulty 难度：1 简单 | 2 中等 | 3 困难
 * ============================================================ */

const QUESTIONS = [
  {id:"ds3-001",kp:"DS·最小生成树",tag:"数据结构阶段测试三",type:"short",stem:"V＝{0，1，2，3，4，5}；E＝{(0,1)6，(0,2)1，(0,3)5，(1,2)6，(1,4)3，(2,3)5，(2,4)4，(3,5)3，(4,5)6，(2,5)4}。\n（1）用 PRIM 算法生成最小生成树，需要给出每个状态；\n（2）用 KRUSKAL 算法生成最小生成树，需要给出每个状态；\n（3）画出该图的最小生成树及最小生成树的权。",options:null,answer:"Prim（从顶点 0 出发）：初始 {0}；选 (0,2)→{0,2}；选 (2,4)→{0,2,4}；选 (1,4)→{0,1,2,4}；选 (2,5)→{0,1,2,4,5}；选 (3,5)→{0,1,2,3,4,5}。\nKruskal（按权值升序）：(0,2)1 → (1,4)3 → (3,5)3 → (2,4)4 → (2,5)4。\n最小生成树边集：(0,2)、(1,4)、(3,5)、(2,4)、(2,5)，总权值 = 1+3+3+4+4 = 15（注：原卷平台判为 16，按题给边权求和应为 15，练习以逐步推导为准）。",analysis:"Prim 从 0 出发每次选连接已选点集与未选点集的最小边；Kruskal 将所有边按权值升序依次选取且不成环，两者得到同一棵最小生成树：(0,2)、(1,4)、(3,5)、(2,4)、(2,5)，权值为各边权之和。原卷平台参考答案记 16，但依题面边权计算应为 15。",difficulty:3},
  {id:"ds3-002",kp:"DS·二叉树遍历",tag:"数据结构阶段测试三",type:"short",stem:"给你两棵二叉树的根节点 p 和 q，编写一个函数 isSameTree 检验这两棵树是否相同（代码逻辑：p、q 均为空返回 True；仅一为空返回 False；p.val != q.val 返回 False；否则递归比较 p.left 与 q.left、p.right 与 q.right）。\n（1）给图中代码加注释；\n（2）图中采用前序、中序还是后序遍历？\n（3）最后一行调用 isSameTree 函数的方式叫什么？\n（4）本题的时间复杂度为？",options:null,answer:"（1）注释：if p is None and q is None: return True（两节点均为空，两树相同）；elif p is None or q is None: return False（仅一棵为空，不同）；elif p.val != q.val: return False（根节点值不等，不同）；else: return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)（根值相等，递归比较左右子树是否都相同）。\n（2）前序遍历（先访问根结点，再递归左右子树）。\n（3）递归调用（函数自身调用自身）。\n（4）O(n)，n 为二叉树结点数。",analysis:"代码先判根结点（是否为空、值是否相等），再递归左右子树，属前序遍历；函数调用自身即递归；每个结点最多访问一次，时间复杂度 O(n)。",difficulty:2},
  {id:"ds3-003",kp:"DS·栈与出栈序列",tag:"数据结构阶段测试三",type:"short",stem:"实现顺序栈的功能（语言不限）\nclass Stack:\n    def __init__(self):\n        self.stack_array = list()  # 初始化数组，不需要考生填写\n    （1）def isEmpty(self):  # 判断栈是否为空\n    （2）def push(self, element):  # 入栈操作\n    （3）def pop(self):  # 出栈操作\n    （4）def getTop(self):  # 取栈顶操作",options:null,answer:"（1）isEmpty：return len(self.stack_array) == 0（或 if len(self.stack_array) == 0: return True；else: return False）。\n（2）push：self.stack_array.append(element)。\n（3）pop：if self.isEmpty(): return None；return self.stack_array.pop()。\n（4）getTop：if self.isEmpty(): return None；return self.stack_array[-1]（只取栈顶值，不能弹出元素）。",analysis:"顺序栈用列表模拟：isEmpty 判长度是否为 0；push 用 append 入栈；pop 先判空再弹出；getTop 只读取栈顶 self.stack_array[-1]，切忌调用 pop()（会删除栈顶，为常见失分点）。",difficulty:2},
  {id:"ds3-004",kp:"DS·顺序表",tag:"数据结构阶段测试三",type:"short",stem:"实现顺序表的功能（需要考虑扩容）（语言不限）\nclass SequenceList:\n    def __init__(self):  # 初始化数组，init 函数不需要考生填写\n        self.MAX_CAPACITY = 8  # 顺序表最大容量\n        self.used_capacity = 0  # 已经使用的容量\n        self.integer_array = [0] * self.MAX_CAPACITY  # 初始化数组\n    （1）def expandCapacity(self):  # 扩容操作\n    （2）def insert(self, index, integer):  # 在 index 位置前插 integer\n    （3）def delete(self, index):  # 在 index 位置进行删除操作",options:null,answer:"（1）expandCapacity：new_integer_array = [0] * (self.MAX_CAPACITY * 2)；for i, v in enumerate(self.integer_array): new_integer_array[i] = v；self.integer_array = new_integer_array；self.MAX_CAPACITY *= 2；print('发生了扩容操作')。\n（2）insert：先校验 index 合法（0 <= index <= used_capacity），若 used_capacity == MAX_CAPACITY 先扩容；for i in range(self.used_capacity, index, -1): self.integer_array[i] = self.integer_array[i-1]；self.integer_array[index] = integer；self.used_capacity += 1。\n（3）delete：先校验 index 合法（0 <= index < used_capacity）；for i in range(index, self.used_capacity - 1): self.integer_array[i] = self.integer_array[i+1]；self.used_capacity -= 1。",analysis:"扩容需开辟更大的新数组并复制原元素，再将容量翻倍（原卷参考写法：new_integer_array = [0] * self.MAX_CAPACITY；for i, v in enumerate(self.integer_array): new_integer_array[i] = v；self.integer_array = new_integer_array；print('发生了扩容操作')）；insert 先判满扩容、再把 index 及之后元素后移一位；delete 需做 index 合法性校验，再将后继元素前移、used_capacity 减 1。",difficulty:3},
  {id:"ds3-005",kp:"DS·二叉树遍历",tag:"数据结构阶段测试三",type:"short",stem:"实现二叉树的中序遍历递归版与中序遍历非递归版，用 print 函数打印出结点的值\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef inorderTraversal(root):  # 实现递归版本和非递归版本",options:null,answer:"非递归版（栈）：answer_list = list()；inorderTraversalStack = list()；while inorderTraversalStack or root:\n    while root: inorderTraversalStack.append(root); root = root.left  # 往左儿子方向走到底\n    root = inorderTraversalStack.pop()  # 弹出结点并加入答案\n    answer_list.append(root.val)\n    root = root.right  # 往右儿子方向走\nreturn answer_list（再用 print 打印各结点值）。\n递归版：def inorderTraversalRecursion(answer_list, root):\n    if root:\n        inorderTraversalRecursion(answer_list, root.left)\n        answer_list.append(root.val)\n        inorderTraversalRecursion(answer_list, root.right)。",analysis:"中序遍历顺序为「左-根-右」。递归版先递归左子树、访问根、再递归右子树；非递归版用栈模拟：沿左链一路入栈，弹出访问后转向右子树。需封装在题目给定的 inorderTraversal 与 TreeNode 框架中（原卷失分点：未封装到给定框架）。",difficulty:3},
  {id:"ds3-006",kp:"DS·图的邻接矩阵",tag:"数据结构阶段测试三",type:"short",stem:"（有向图 G：顶点 A、B、C、D，有向边为 A→B、A→C、C→D、D→A）\n（1）给出对应图的邻接矩阵。\n（2）给出对应图的邻接表。\n（3）每个点的入度和出度是多少？",options:null,answer:"（1）邻接矩阵（行、列顺序均为 A、B、C、D）：\n| A | B | C | D |\n| --- | --- | --- | --- |\n| 0 | 1 | 1 | 0 |\n| 0 | 0 | 0 | 0 |\n| 0 | 0 | 0 | 1 |\n| 1 | 0 | 0 | 0 |\n（2）邻接表：A：B，C；B：∅；C：D；D：A。\n（3）入度/出度：A 入度 1、出度 2；B 入度 1、出度 0；C 入度 1、出度 1；D 入度 1、出度 1。",analysis:"由有向边 A→B、A→C、C→D、D→A 得邻接矩阵：行表示起点、列表示终点，有边为 1；邻接表列出各顶点的出边邻接点；入度为指向该点的边数、出度为从该点发出的边数。（教师批语判定三小问全部正确。）",difficulty:2},
  {id:"javach16-001",kp:"Java·源文件与程序结构",type:"judge",stem:"一个 Java 源文件中必须要有 public 类。（　）",options:["正确","错误"],answer:[1],analysis:"Java 源文件可以不包含 public 类；若有 public 类，最多一个且文件名必须与类名一致。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-002",kp:"Java·源文件与程序结构",type:"single",stem:"Java 源文件的扩展名是（　　）。",options:[".java",".class",".txt",".exe"],answer:[0],analysis:"源代码保存为 .java 文件，编译后生成 .class 字节码文件。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-003",kp:"Java·源文件与程序结构",type:"blank",stem:"一个源文件最多只能有 ___ 个 public 类，且源文件名必须与 ___ 类的类名一致。",options:null,answer:["1","public"],analysis:"一个源文件最多一个 public 类，且源文件名须与该 public 类名一致。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-004",kp:"Java·源文件与程序结构",type:"judge",stem:"main 是 Java 语言规定的关键字。（　）",options:["正确","错误"],answer:[1],analysis:"main 只是入口方法的名字，不是 Java 关键字。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-005",kp:"Java·源文件与程序结构",type:"single",stem:"public static void main(String args[]) 中 args 的类型是（　　）。",options:["int[]","String[]","char[]","String"],answer:[1],analysis:"main 的参数 args 是字符串数组 String[]，用于接收命令行参数。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-006",kp:"Java·源文件与程序结构",type:"short",stem:"执行 java E a b c 时，E 类 main 方法中的 args.length 和 args[0] 分别是什么？",options:null,answer:"参考答案：args.length 为 3；args[0] 为 \"a\"。\n解析：命令行 java E a b c 传入 3 个字符串，依次存入 args[0]、args[1]、args[2]。",analysis:"命令行 java E a b c 传入 3 个字符串，依次存入 args[0]、args[1]、args[2]。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-007",kp:"Java·数据类型与运算符",type:"judge",stem:"boolean 型变量的值只能是 true 或 false。（　）",options:["正确","错误"],answer:[0],analysis:"boolean 只有 true、false 两个值，不能用 0 或 1 代替。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-008",kp:"Java·数据类型与运算符",type:"single",stem:"下列常量中属于 double 型的是（　　）。",options:["1e2","'a'","10","true"],answer:[0],analysis:"1e2 是科学计数法浮点常量，默认 double；'a' 为 char，10 为 int，true 为 boolean。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-009",kp:"Java·数据类型与运算符",type:"blank",stem:"Java 的整型常量默认为 ___ 型，浮点型常量默认为 ___ 型。",options:null,answer:["int","double"],analysis:"Java 整型字面量默认 int 型，浮点字面量默认 double 型。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-010",kp:"Java·数据类型与运算符",type:"single",stem:"下列变量声明或赋值能正确通过编译的是（　　）。",options:["float f = 3.14;","byte b = 128;","char c = 65535;","boolean yes = 1;"],answer:[2],analysis:"char 范围 0~65535 故 65535 合法；byte 最大 127；double 不能直接赋给 float；boolean 不能赋 1。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-011",kp:"Java·数据类型与运算符",type:"judge",stem:"float f = 3.14; 是正确的 float 变量声明。（　）",options:["正确","错误"],answer:[1],analysis:"3.14 是 double 常量，直接赋给 float 会损失精度，编译不通过。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-012",kp:"Java·数据类型与运算符",type:"blank",stem:"要使 float f = 3.14; 通过编译，可把 3.14 写成 ___（写出一种即可）。",options:null,answer:["3.14f||(float)3.14"],analysis:"加 f/F 后缀或强制类型转换后才能赋给 float 变量。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-013",kp:"Java·数据类型与运算符",type:"single",stem:"表达式 5.0/2+10 的结果类型是（　　）。",options:["int","float","double","short"],answer:[2],analysis:"5.0/2 先得 double 型 2.5，再与 int 10 相加仍为 double（12.5）。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-014",kp:"Java·数据类型与运算符",type:"single",stem:"表达式 (short)10+'a' 的结果类型是（　　）。",options:["short","char","int","long"],answer:[2],analysis:"short 与 char 参与算术运算时均自动提升为 int，结果为 int。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-015",kp:"Java·数据类型与运算符",type:"judge",stem:"'苹'+'果' 的结果是 char 型数据。（　）",options:["正确","错误"],answer:[1],analysis:"两个 char 相加按其 Unicode 编码值做整数加法，结果是 int。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-016",kp:"Java·数据类型与运算符",type:"judge",stem:"float a[20]; 是合法的一维数组声明。（　）",options:["正确","错误"],answer:[1],analysis:"Java 声明数组时方括号内不能写长度，长度在创建数组时指定。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-017",kp:"Java·数据类型与运算符",type:"single",stem:"int [] a,b[]; 声明的是（　　）。",options:["两个一维数组","一个一维数组 a 和一个二维数组 b","两个二维数组","编译错误"],answer:[1],analysis:"int [] a,b[]; 中 a 是一维数组，b 是二维数组。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-018",kp:"Java·数据类型与运算符",type:"blank",stem:"数组的长度通过 ___ 获取，数组下标从 ___ 开始。",options:null,answer:["数组名.length||length||.length","0"],analysis:"用 length 属性获取数组长度，下标范围为 0 到 length-1。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-019",kp:"Java·流程控制",type:"judge",stem:"if-else 语句中，else 总是与离它最近且尚未匹配的 if 配对。（　）",options:["正确","错误"],answer:[0],analysis:"else 总是与离它最近且尚未匹配的 if 配对，与缩进无关。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-020",kp:"Java·流程控制",type:"single",stem:"if 后括号内的条件表达式结果必须是（　　）型。",options:["int","boolean","char","double"],answer:[1],analysis:"if 后的条件表达式必须是 boolean 型，不能是 int、char 等。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-021",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint x = 5;\nchar y = 'a', z = 'b';\nif (x > 10) {\n    y = 'A'; z = 'B';\n} else\n    y = 'a';\nz = 'c';\nSystem.out.println(\"\" + y + z);",options:null,answer:"参考答案：ac。\n解析：x=5 不满足 x>10，执行 else 使 y='a'；z='c'; 在 if-else 之外，总会执行。",analysis:"x=5 不满足 x>10，执行 else 使 y='a'；z='c'; 在 if-else 之外，总会执行。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-022",kp:"Java·流程控制",type:"judge",stem:"switch 语句中某个 case 后没有 break，会继续执行后面 case 中的语句。（　）",options:["正确","错误"],answer:[0],analysis:"case 后没有 break 时会继续落入下一个 case，直到遇到 break 或 switch 结束。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-023",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint n = 2;\nswitch (n) {\n    case 1: System.out.print(\"A\");\n    case 2: System.out.print(\"B\"); break;\n    case 3: System.out.print(\"C\");\n}",options:null,answer:"参考答案：B。\n解析：n=2 直接进入 case 2 输出 B，随后 break 跳出 switch。",analysis:"n=2 直接进入 case 2 输出 B，随后 break 跳出 switch。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-024",kp:"Java·流程控制",type:"blank",stem:"switch 后括号中的表达式不能是 ___ 型（写出一种即可）。",options:null,answer:["float||double||long"],analysis:"switch 表达式支持 byte、short、char、int、String、枚举等，不支持 float/double/long。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-025",kp:"Java·流程控制",type:"judge",stem:"while(表达式) 中的表达式的值必须是 boolean 型数据。（　）",options:["正确","错误"],answer:[0],analysis:"while 的循环条件必须是 boolean 型数据。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-026",kp:"Java·流程控制",type:"single",stem:"至少会执行一次循环体的循环语句是（　　）。",options:["while","for","do-while","以上都不是"],answer:[2],analysis:"do-while 先执行循环体再判断条件，至少执行一次；while、for 可能一次都不执行。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-027",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint s = 0;\nfor (int i = 1; i <= 4; i++) {\n    s += i;\n}\nSystem.out.println(s);",options:null,answer:"参考答案：10。\n解析：for 循环累加 1+2+3+4=10。",analysis:"for 循环累加 1+2+3+4=10。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-028",kp:"Java·流程控制",type:"judge",stem:"continue 语句用于立刻结束整个循环。（　）",options:["正确","错误"],answer:[1],analysis:"continue 只跳过本次循环剩余语句；结束整个循环应使用 break。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-029",kp:"Java·流程控制",type:"single",stem:"想立刻跳出当前 for 循环，应使用（　　）。",options:["continue","break","this","new"],answer:[1],analysis:"break 立刻跳出当前循环或 switch 语句。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-030",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint s = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    s += i;\n}\nSystem.out.println(s);",options:null,answer:"参考答案：12。\n解析：i=3 时被 continue 跳过，实际累加 1+2+4+5=12。",analysis:"i=3 时被 continue 跳过，实际累加 1+2+4+5=12。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-031",kp:"Java·流程控制",type:"blank",stem:"遍历 int[] a 时，for 循环条件通常写作 i < ___。",options:null,answer:["a.length||length"],analysis:"for (int i=0; i<a.length; i++) 可安全遍历数组全部元素。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-032",kp:"Java·流程控制",type:"judge",stem:"数组的最大合法下标等于数组的长度。（　）",options:["正确","错误"],answer:[1],analysis:"最大合法下标是 length-1，下标等于 length 会数组越界。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-033",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint[] a = {2, 4, 6};\nint s = 0;\nfor (int i = 0; i < a.length; i++) {\n    s += a[i];\n}\nSystem.out.println(s);",options:null,answer:"参考答案：12。\n解析：依次累加数组元素 2+4+6=12。",analysis:"依次累加数组元素 2+4+6=12。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-034",kp:"Java·类与对象",type:"judge",stem:"类是最重要的\"数据类型\"，类声明的变量被称为对象变量，简称对象。（　）",options:["正确","错误"],answer:[0],analysis:"教材基本概念：类是重要的数据类型，类声明的变量称为对象变量，简称对象。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-035",kp:"Java·类与对象",type:"blank",stem:"定义类使用关键字 ___，创建对象使用运算符 ___。",options:null,answer:["class","new"],analysis:"class 定义类；new 分配对象实体并调用构造方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-036",kp:"Java·类与对象",type:"single",stem:"下列属于对象变量声明的是（　　）。",options:["int x;","Cat cat;","void f(){}","class Cat{}"],answer:[1],analysis:"Cat cat; 是对象变量声明；int x; 是基本类型变量。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-037",kp:"Java·类与对象",type:"judge",stem:"成员变量有默认值，局部变量也有默认值。（　）",options:["正确","错误"],answer:[1],analysis:"成员变量有默认值；局部变量没有默认值，使用前须显式赋值。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-038",kp:"Java·类与对象",type:"single",stem:"int 型成员变量的默认值是（　　）。",options:["-1","0","null","没有默认值"],answer:[1],analysis:"int 型成员变量默认值为 0；boolean 默认 false；引用类型默认 null。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-039",kp:"Java·类与对象",type:"judge",stem:"局部变量可以用 public、private 等访问修饰符修饰。（　）",options:["正确","错误"],answer:[1],analysis:"访问修饰符只能修饰类成员，局部变量不能用 public、private 修饰。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-040",kp:"Java·构造方法与重载",type:"judge",stem:"构造方法必须显式写出 void 作为返回类型。（　）",options:["正确","错误"],answer:[1],analysis:"构造方法名与类名相同且不能有返回类型，连 void 都不能写。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-041",kp:"Java·构造方法与重载",type:"single",stem:"对于 class Cat { void Cat(){} Cat(int m){} }，执行 new Cat(); 的结果是（　　）。",options:["输出内容","编译错误","正常创建对象","运行时异常"],answer:[1],analysis:"void Cat() 是普通方法；已有 Cat(int m) 后系统不提供默认无参构造，new Cat() 编译错。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-042",kp:"Java·构造方法与重载",type:"blank",stem:"构造方法的名字必须与 ___ 相同，并且 ___ 返回类型。",options:null,answer:["类名","没有||不能有"],analysis:"构造方法名必须与类名相同，并且不能有返回类型声明。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-043",kp:"Java·类与对象",type:"judge",stem:"this 可以出现在 static 方法中。（　）",options:["正确","错误"],answer:[1],analysis:"static 方法属于类，没有当前对象，不能使用 this。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-044",kp:"Java·类与对象",type:"single",stem:"this 关键字代表（　　）。",options:["当前对象","父类对象","任意对象","类本身"],answer:[0],analysis:"this 代表当前对象，常用于区分同名的成员变量与局部变量。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-045",kp:"Java·类与对象",type:"short",stem:"写出下列程序的输出结果。\nclass P {\n    int x = 5;\n    void show() {\n        int x = 10;\n        System.out.println(this.x);\n    }\n}\npublic class E {\n    public static void main(String args[]) {\n        new P().show();\n    }\n}",options:null,answer:"参考答案：5。\n解析：this.x 明确访问成员变量 5，而不是 show 方法内的局部变量 x=10。",analysis:"this.x 明确访问成员变量 5，而不是 show 方法内的局部变量 x=10。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-046",kp:"Java·类与对象",type:"judge",stem:"基本数据类型参数传递时，方法中修改形参会影响实参变量的值。（　）",options:["正确","错误"],answer:[1],analysis:"基本类型参数传值，形参是实参的副本，修改形参不影响实参。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-047",kp:"Java·类与对象",type:"short",stem:"写出下列程序的输出结果。\nclass T {\n    void change(int x) { x = 99; }\n}\npublic class E {\n    public static void main(String args[]) {\n        int a = 1;\n        new T().change(a);\n        System.out.println(a);\n    }\n}",options:null,answer:"参考答案：1。\n解析：a 的值 1 传给形参 x，方法内 x=99 只改副本，实参 a 仍为 1。",analysis:"a 的值 1 传给形参 x，方法内 x=99 只改副本，实参 a 仍为 1。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-048",kp:"Java·类与对象",type:"single",stem:"引用类型参数传值时，方法内可以直接改变的是（　　）。",options:["实参变量保存的引用","形参所引用对象的内容","两者都可以","两者都不可以"],answer:[1],analysis:"引用类型传引用：不能改变实参保存的引用，但可修改所引用对象的内容。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-049",kp:"Java·类与对象",type:"judge",stem:"类中的实例方法可以用类名直接调用。（　）",options:["正确","错误"],answer:[1],analysis:"实例方法依赖具体对象，须用对象调用，不能用类名直接调用。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-050",kp:"Java·类与对象",type:"single",stem:"对于 class A { static void f(){} }，调用 f() 的正确写法是（　　）。",options:["A.f();","new A().f();","A 和 B 都可以","A 和 B 都不可以"],answer:[2],analysis:"类方法（static）既可用类名调用，也可通过对象调用，推荐用类名。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-051",kp:"Java·类与对象",type:"blank",stem:"用 ___ 修饰的成员变量称为类变量（静态变量）。",options:null,answer:["static"],analysis:"static 修饰的成员变量属于类，称为类变量（静态变量）。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-052",kp:"Java·构造方法与重载",type:"judge",stem:"在同一类中，只要方法名相同、返回值类型不同，就构成方法重载。（　）",options:["正确","错误"],answer:[1],analysis:"方法重载看参数列表（个数、类型、顺序），与返回值类型无关。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-053",kp:"Java·构造方法与重载",type:"single",stem:"与 void f(int a) 构成方法重载的是（　　）。",options:["int f(int a)","void f(double a)","void f(int x)","int g(int a)"],answer:[1],analysis:"void f(double a) 与原方法参数类型不同，构成重载；仅返回类型或形参名不同不算。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-054",kp:"Java·构造方法与重载",type:"short",stem:"写出下列程序的输出结果。\nclass A {\n    int f(int x) { return x * 2; }\n    double f(double x) { return x / 2; }\n}\npublic class E {\n    public static void main(String args[]) {\n        A a = new A();\n        System.out.println(a.f(3));\n        System.out.println(a.f(3.0));\n    }\n}",options:null,answer:"参考答案：6；1.5。\n解析：f(3) 匹配 int f(int) 得 3*2=6；f(3.0) 匹配 double f(double) 得 3.0/2=1.5。",analysis:"f(3) 匹配 int f(int) 得 3*2=6；f(3.0) 匹配 double f(double) 得 3.0/2=1.5。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-055",kp:"Java·类与对象",type:"judge",stem:"局部变量可以用 public 修饰。（　）",options:["正确","错误"],answer:[1],analysis:"局部变量不接受 public、protected、private 等访问修饰符。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-056",kp:"Java·类与对象",type:"single",stem:"只允许在本类内访问的成员变量应使用的修饰符是（　　）。",options:["public","protected","private","友好（无修饰符）"],answer:[2],analysis:"private 修饰的成员只允许在本类内访问。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-057",kp:"Java·类与对象",type:"blank",stem:"引入 java.util 包中所有类的语句是 ___ java.util.*;。",options:null,answer:["import"],analysis:"import java.util.*; 用于引入 java.util 包中的类。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-058",kp:"Java·类与对象",type:"judge",stem:"执行 Cat[] cats = new Cat[3]; 后，数组中的 3 个元素都已经是创建好的 Cat 对象。（　）",options:["正确","错误"],answer:[1],analysis:"new Cat[3] 只创建数组，元素默认值为 null，需逐个创建对象。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-059",kp:"Java·类与对象",type:"blank",stem:"var x = 10; 中变量 x 的实际类型是 ___。",options:null,answer:["int"],analysis:"var 用于局部变量类型推断，右侧 10 为 int 字面量，故 x 为 int。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-060",kp:"Java·继承与多态",type:"blank",stem:"子类声明继承父类时使用关键字 ___。",options:null,answer:["extends"],analysis:"子类声明 class B extends A 表示继承父类 A。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-061",kp:"Java·继承与多态",type:"judge",stem:"Java 中一个类可以同时继承多个父类。（　）",options:["正确","错误"],answer:[1],analysis:"Java 只支持单继承，一个类只能直接继承一个父类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-062",kp:"Java·继承与多态",type:"single",stem:"protected 修饰的成员变量可以被（　　）访问。",options:["仅本类","本类、同一包中的类以及子类","所有类","仅子类"],answer:[1],analysis:"protected 成员对本类、同包中的类以及所有子类可见。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-063",kp:"Java·继承与多态",type:"judge",stem:"dog instanceof Animal 的运算结果是 boolean 型数据。（　）",options:["正确","错误"],answer:[0],analysis:"instanceof 是关系运算符，运算结果为 boolean 型。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-064",kp:"Java·继承与多态",type:"single",stem:"C 是 B 的子类、B 是 A 的子类，若 B b = new B();，则 b instanceof C 的值为（　　）。",options:["true","false","编译错误","运行异常"],answer:[1],analysis:"b 是 B 的对象，不是其子类 C 的实例，故结果为 false。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-065",kp:"Java·继承与多态",type:"blank",stem:"若 A a = new B();（B 是 A 的子类），则 a instanceof A 的值为 ___。",options:null,answer:["true||对"],analysis:"父类引用指向子类对象时，该对象仍是 A 的实例。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-066",kp:"Java·继承与多态",type:"judge",stem:"子类重写父类方法时，可以任意改变方法的返回值类型。（　）",options:["正确","错误"],answer:[1],analysis:"重写要求方法名与参数列表相同，返回类型须兼容（相同或子类型）。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-067",kp:"Java·继承与多态",type:"single",stem:"父类中有 public float getNum()，子类中放入哪个方法会导致编译错误？（　　）",options:["public float getNum()","public void getNum()","public float getNum(int x)","public double getNum(float x)"],answer:[1],analysis:"同名同参方法返回类型由 float 改为 void 不兼容，编译错；其余为重载或正确重写。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-068",kp:"Java·继承与多态",type:"short",stem:"写出下列程序的输出结果。\nclass A { int f(int x) { return x + 1; } }\nclass B extends A { int f(int x) { return x * 2; } }\npublic class E {\n    public static void main(String args[]) {\n        System.out.println(new B().f(3));\n    }\n}",options:null,answer:"参考答案：6。\n解析：new B().f(3) 调用子类重写的方法，返回 3*2=6。",analysis:"new B().f(3) 调用子类重写的方法，返回 3*2=6。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-069",kp:"Java·继承与多态",type:"judge",stem:"子类可以使用 super 调用父类的构造方法。（　）",options:["正确","错误"],answer:[0],analysis:"super(参数) 可调用父类构造方法，且须写在子类构造方法第一条语句。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-070",kp:"Java·继承与多态",type:"blank",stem:"在子类构造方法的第一条语句中，调用父类无参构造方法可写 ___();。",options:null,answer:["super"],analysis:"super(); 用于调用父类无参构造方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-071",kp:"Java·继承与多态",type:"single",stem:"对象的上转型是指（　　）。",options:["父类引用指向子类对象","子类引用指向父类对象","父类对象转换成子类对象","基本类型之间的转换"],answer:[0],analysis:"上转型对象指父类引用指向子类对象，是实现多态的基础。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-072",kp:"Java·final与抽象类",type:"judge",stem:"final 类可以有子类。（　）",options:["正确","错误"],answer:[1],analysis:"final 类不能被继承，因此不能有子类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-073",kp:"Java·final与抽象类",type:"judge",stem:"final 方法不能被子类重写。（　）",options:["正确","错误"],answer:[0],analysis:"final 方法不能被子类重写。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-074",kp:"Java·final与抽象类",type:"single",stem:"下列修饰符组合中，可以同时修饰同一个方法的是（　　）。",options:["final 和 abstract","static 和 abstract","final 和 static","private 和 abstract"],answer:[2],analysis:"final 与 static 可同时修饰同一方法；abstract 不能与 final、static、private 共存。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-075",kp:"Java·final与抽象类",type:"judge",stem:"abstract 类中只可以有 abstract 方法。（　）",options:["正确","错误"],answer:[1],analysis:"abstract 类中既可以有 abstract 方法，也可以有非 abstract 方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-076",kp:"Java·final与抽象类",type:"judge",stem:"可以同时用 final 和 abstract 修饰同一个方法。（　）",options:["正确","错误"],answer:[1],analysis:"final 要求不可重写，abstract 要求必须重写，二者相互矛盾。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-077",kp:"Java·final与抽象类",type:"blank",stem:"含有 abstract 方法的类必须声明为 ___ 类。",options:null,answer:["abstract"],analysis:"含有 abstract 方法的类必须声明为 abstract 类。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-078",kp:"Java·继承与多态",type:"judge",stem:"通过上转型对象调用被子类重写的方法时，实际执行的是子类重写后的方法。（　）",options:["正确","错误"],answer:[0],analysis:"上转型对象调用被重写的方法时实际执行子类实现，体现多态。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-079",kp:"Java·继承与多态",type:"single",stem:"abstract class A { abstract void f(); }，若 B 继承 A 且 B 是非抽象类，则 B 必须（　　）。",options:["重写 f() 方法","也声明为 abstract","不能定义构造方法","实现某个接口"],answer:[0],analysis:"非抽象子类继承抽象类时，必须重写其全部抽象方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-080",kp:"Java·继承与多态",type:"blank",stem:"一个类最多能直接继承 ___ 个 abstract 类，但可以实现 ___ 个接口。",options:null,answer:["1","多"],analysis:"一个类最多直接继承 1 个类，但可以实现多个接口。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-081",kp:"Java·接口",type:"judge",stem:"接口中的常量可以不指定初值。（　）",options:["正确","错误"],answer:[1],analysis:"接口常量隐含 public static final，必须显式指定初值。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-082",kp:"Java·接口",type:"single",stem:"接口中的抽象方法默认隐含的修饰符是（　　）。",options:["private static","public abstract","protected final","static final"],answer:[1],analysis:"接口中的方法默认隐含 public abstract 修饰符。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-083",kp:"Java·接口",type:"judge",stem:"接口中可以声明 public abstract static void cry();。（　）",options:["正确","错误"],answer:[1],analysis:"abstract 与 static 不能同时修饰方法，接口方法不能是 static 抽象方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-084",kp:"Java·接口",type:"judge",stem:"非抽象类实现某个接口时，必须重写接口中的全部抽象方法。（　）",options:["正确","错误"],answer:[0],analysis:"非抽象类实现接口必须重写全部抽象方法，且方法访问权限为 public。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-085",kp:"Java·接口",type:"single",stem:"interface Com { int M = 200; int f(); }，class ImpCom implements Com 中哪个方法替换【代码】不会导致编译错误？（　　）",options:["int f(){return 100;}","public int f(){return 100+M;}","public double f(){return 2.6;}","public abstract int f();"],answer:[1],analysis:"A 缺 public 降低权限；C 返回 double 不兼容；D 非抽象类不能有 abstract 方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-086",kp:"Java·接口",type:"blank",stem:"类实现接口使用关键字 ___，一个类最多可以实现 ___ 个接口。",options:null,answer:["implements","多"],analysis:"class X implements I1, I2 表示一个类实现多个接口。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-087",kp:"Java·接口",type:"judge",stem:"如果一个抽象类实现某个接口，那么它必须重写接口中的全部方法。（　）",options:["正确","错误"],answer:[1],analysis:"抽象类实现接口可以不重写全部方法，留待具体子类完成。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-088",kp:"Java·接口",type:"single",stem:"抽象类 A 实现接口 Com 但未实现其中的方法，则继承 A 的非抽象子类应该（　　）。",options:["实现剩余抽象方法","不必实现任何方法","一定产生编译错误","只能再实现新接口"],answer:[0],analysis:"继承该抽象类的非抽象子类须补齐尚未实现的接口方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-089",kp:"Java·接口",type:"judge",stem:"接口变量可以引用实现了该接口的类的对象。（　）",options:["正确","错误"],answer:[0],analysis:"接口变量可引用任何实现了该接口的类的对象，属于接口回调。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-090",kp:"Java·接口",type:"short",stem:"写出下列程序的输出结果。\ninterface I { void f(); }\nclass C implements I {\n    public void f() { System.out.println(\"ok\"); }\n}\npublic class E {\n    public static void main(String args[]) {\n        I x = new C();\n        x.f();\n    }\n}",options:null,answer:"参考答案：ok。\n解析：x 是接口 I 的引用并指向 C 的对象，x.f() 调用 C 重写的 f()。",analysis:"x 是接口 I 的引用并指向 C 的对象，x.f() 调用 C 重写的 f()。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach16-091",kp:"Java·接口",type:"judge",stem:"一个类可以实现多个接口。（　）",options:["正确","错误"],answer:[0],analysis:"一个类可以实现多个接口，以此弥补单继承的限制。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-092",kp:"Java·接口",type:"blank",stem:"接口中的常量隐含的三个修饰符是 ___、___、___。",options:null,answer:["public","static","final"],analysis:"接口常量隐含这三个修饰符，且声明时必须赋初值。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-093",kp:"Java·接口",type:"single",stem:"关于函数接口，正确的叙述是（　　）。",options:["函数接口是没有方法的接口","函数接口是只有一个抽象方法的接口","接口都不能用 Lambda 表达式","以上都不对"],answer:[1],analysis:"函数接口指只有一个抽象方法的接口，可用 Lambda 表达式实现。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-094",kp:"Java·异常处理",type:"judge",stem:"一个方法使用 throw 关键字声明要产生的若干个异常。（　）",options:["正确","错误"],answer:[1],analysis:"throws 在方法声明处声明异常，throw 用于抛出具体的异常对象。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-095",kp:"Java·异常处理",type:"blank",stem:"自定义异常类一般继承 ___ 类。",options:null,answer:["Exception"],analysis:"自定义异常类通常继承 Exception 或其子类。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-096",kp:"Java·异常处理",type:"judge",stem:"匿名类属于内部类。（　）",options:["正确","错误"],answer:[0],analysis:"匿名类是没有名字的内部类，属于内部类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-097",kp:"Java·线程与同步",type:"judge",stem:"线程新建后，不调用 start 方法也有机会获得 CPU 资源。（　）",options:["正确","错误"],answer:[1],analysis:"新建线程须调用 start() 才进入就绪状态、有机会获得 CPU 资源。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-098",kp:"Java·线程与同步",type:"blank",stem:"实现 Runnable 接口的类需要重写 ___ 方法，启动线程要调用 Thread 对象的 ___ 方法。",options:null,answer:["run","start"],analysis:"Runnable 目标类重写 run() 定义任务，Thread 对象调用 start() 启动线程。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-099",kp:"Java·线程与同步",type:"single",stem:"默认情况下，所有线程的优先级都是（　　）级。",options:["1","5","10","0"],answer:[1],analysis:"Java 线程默认优先级为 5，取值范围 1~10。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-100",kp:"Java·输入输出流",type:"judge",stem:"FileInputStream 按字符读取文件。（　）",options:["正确","错误"],answer:[1],analysis:"FileInputStream 按字节读取文件；按字符读取用 FileReader。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-101",kp:"Java·输入输出流",type:"single",stem:"为了向文件 hello.txt 尾部追加数据，正确的创建语句是（　　）。",options:["new FileOutputStream(\"hello.txt\")","new FileOutputStream(\"hello.txt\", true)","new FileOutputStream(\"hello.txt\", false)","new OutputStream(\"hello.txt\", true)"],answer:[1],analysis:"new FileOutputStream(\"hello.txt\", true) 中 true 表示追加写入，默认 false 会覆盖。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-102",kp:"Java·输入输出流",type:"judge",stem:"FileReader 按字符读取文件。（　）",options:["正确","错误"],answer:[0],analysis:"FileReader 按字符读取文件，适合处理文本文件。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-103",kp:"Java·Swing与事件处理",type:"judge",stem:"JFrame 创建的窗口默认是可见的。（　）",options:["正确","错误"],answer:[1],analysis:"JFrame 窗口默认不可见，需调用 setVisible(true) 显示。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach16-104",kp:"Java·Swing与事件处理",type:"blank",stem:"调用窗口的 ___ 方法可以设置窗口标题。",options:null,answer:["setTitle(String s)||setTitle"],analysis:"JFrame 的 setTitle 方法用于设置窗口标题。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach16-105",kp:"Java·Swing与事件处理",type:"judge",stem:"监视 KeyEvent 事件的监视器必须实现 KeyListener 接口。（　）",options:["正确","错误"],answer:[0],analysis:"监视 KeyEvent 的监视器必须实现 KeyListener 接口并注册到组件上。",difficulty:1,tag:"1-10章基础练习"},
  {id:"ds110-001",kp:"DS·数据结构基本概念",tag:"考纲基础题110题",type:"single",stem:"数据结构主要研究的三方面内容是（　　）",options:["数据元素的逻辑结构、存储结构和数据运算","数据的输入、处理和输出","程序的控制结构、数据结构和函数","数据的采集、传输和存储"],answer:[0],analysis:"数据结构 = 逻辑结构 + 存储结构 + 数据运算，三者缺一不可。",difficulty:1},
  {id:"ds110-002",kp:"DS·逻辑结构与存储结构",tag:"考纲基础题110题",type:"single",stem:"下列逻辑结构中，属于线性结构的是（　　）",options:["家谱","地铁线路图","队列","一篮水果（只有集合关系）"],answer:[2],analysis:"线性结构是一对一的关系，队列属于线性结构；家谱是树形结构，地铁线路图是图形结构，只有集合关系的是集合结构。",difficulty:1},
  {id:"ds110-003",kp:"DS·逻辑结构与存储结构",tag:"考纲基础题110题",type:"single",stem:"下列各项中，不属于数据存储结构（物理结构）的是（　　）",options:["顺序存储","链式存储","散列存储","树形存储"],answer:[3],analysis:"存储结构有顺序、链式、索引、散列四种；树形属于逻辑结构，不是存储结构。",difficulty:2},
  {id:"ds110-004",kp:"DS·数据结构基本概念",tag:"考纲基础题110题",type:"single",stem:"关于抽象数据类型（ADT），下列说法正确的是（　　）",options:["ADT 包含数据对象、数据关系和基本操作，与具体存储结构无关","ADT 就是程序中的结构体定义","ADT 必须先规定用哪种存储方式","ADT 只包含数据的存储方式"],answer:[0],analysis:"ADT 从逻辑层面描述数据对象、数据关系与基本操作，不涉及具体存储实现。",difficulty:1},
  {id:"ds110-005",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"下列各项中，不是算法必须具备的特性的是（　　）",options:["有穷性","确定性","可行性","可移植性"],answer:[3],analysis:"算法五个特性是有穷性、确定性、可行性、输入、输出；可移植性不是算法特性。",difficulty:1},
  {id:"ds110-006",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"某算法的时间复杂度为 T(n) = 3n^2 + 2n + 100，则其时间复杂度表示为（　　）",options:["O(3n^2)","O(n^2)","O(2n)","O(100)"],answer:[1],analysis:"取最高次项 3n^2，再去掉系数 3，得 O(n^2)。",difficulty:2},
  {id:"ds110-007",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"下列程序段的时间复杂度为（　　）\ni = 1;\nwhile (i <= n) i = i * 2;",options:["O(n)","O(n^2)","O(log2 n)","O(2^n)"],answer:[2],analysis:"i 按 1、2、4、8……翻倍增长，执行约 log2 n 次，故为 O(log2 n)。",difficulty:1},
  {id:"ds110-008",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"若算法只使用几个临时变量，不需要额外数组，则其空间复杂度为（　　）",options:["O(n)","O(log2 n)","O(1)","O(n^2)"],answer:[2],analysis:"只使用常数个辅助变量时，辅助空间不随 n 增长，记为 O(1)，也称原地工作。",difficulty:1},
  {id:"ds110-009",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"blank",stem:"下面的程序段用来统计循环的执行次数，从而分析时间复杂度。请把 ①～③ 处补充完整。\nint i = 1, count = 0;\nwhile (i <= n) {\ncount++;\ni = ①______;          // i 每轮翻倍\n}\n// 循环结束时 count 约为 ②______（用 n 表示）\n// 该程序段的时间复杂度为 ③______",options:null,answer:["i * 2","log2 n","O(log2 n)"],analysis:"i 从 1 开始每轮乘 2，依次为 1、2、4、8……，当 i>n 时结束。2 的多少次方超过 n，循环就大约执行多少次，因此 count 约为 log2 n，时间复杂度为 O(log2 n)。",difficulty:3},
  {id:"ds110-010",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"blank",stem:"下面的函数计算 1+2+…+n，请把 ①～③ 处补充完整。\nint sum(int n) {\nint s = 0, i;\nfor (i = 1; ①______; i++)\ns = ②______;\nreturn s;\n}\n// 该函数的时间复杂度为 ③______",options:null,answer:["i <= n","s + i","O(n)"],analysis:"for 循环让 i 从 1 取到 n，共执行 n 次；每次把 i 累加到 s 中，所以填 s + i。循环次数与 n 成正比，时间复杂度为 O(n)。",difficulty:3},
  {id:"ds110-011",kp:"DS·线性表的定义与性质",tag:"考纲基础题110题",type:"single",stem:"线性表是（　　）",options:["由 n 个相同类型数据元素组成的有限序列","由 n 个不同类型数据元素组成的有限序列","由 n 个相同类型数据元素组成的无限序列","由 n 个数据项组成的无序集合"],answer:[0],analysis:"线性表是由 n（n≥0）个相同类型数据元素组成的有限序列。",difficulty:1},
  {id:"ds110-012",kp:"DS·顺序表",tag:"考纲基础题110题",type:"single",stem:"顺序表的特点是（　　）",options:["可以通过下标直接访问任一元素，时间复杂度为 O(1)","插入、删除不需要移动元素","必须通过指针逐个访问","存储空间可以不连续"],answer:[0],analysis:"顺序表用连续存储单元依次存放元素，逻辑相邻即物理相邻，因此支持随机存取。",difficulty:2},
  {id:"ds110-013",kp:"DS·顺序表",tag:"考纲基础题110题",type:"single",stem:"在长度为 n 的顺序表的第 i 个位置（1 ≤ i ≤ n+1）插入一个元素，需要向后移动的元素个数是（　　）",options:["n-i","n-i+1","i","i-1"],answer:[1],analysis:"第 i 个到第 n 个元素都要后移一位，共 n-i+1 个。",difficulty:1},
  {id:"ds110-014",kp:"DS·链表（单链·双链·循环）",tag:"考纲基础题110题",type:"single",stem:"与顺序表相比，单链表的主要优点是（　　）",options:["可以随机存取","插入、删除元素时不需要移动其他元素","占用存储空间更少","查找效率更高"],answer:[1],analysis:"链表通过修改指针完成插入和删除，不需要移动元素；但不能随机存取。",difficulty:1},
  {id:"ds110-015",kp:"DS·链表（单链·双链·循环）",tag:"考纲基础题110题",type:"single",stem:"在单链表中设置头结点的主要目的是（　　）",options:["节省存储空间","使首元结点与其他结点的插入、删除操作统一，简化边界处理","加快查找速度","便于实现随机存取"],answer:[1],analysis:"头结点不存有效数据，它的存在使首元结点不再特殊，插入和删除的代码可以统一处理。",difficulty:2},
  {id:"ds110-016",kp:"DS·链表（单链·双链·循环）",tag:"考纲基础题110题",type:"single",stem:"与单链表相比，双链表的主要优点是（　　）",options:["可以从任一结点方便地找到它的直接前驱","可以随机存取","插入、删除不需要修改指针","不需要头结点"],answer:[0],analysis:"双链表每个结点有 prior 和 next 两个指针，既能找后继也能找前驱，删除当前结点时不必先找前驱。",difficulty:1},
  {id:"ds110-017",kp:"DS·链表（单链·双链·循环）",tag:"考纲基础题110题",type:"single",stem:"用头插法建立单链表，得到的结点顺序与输入顺序（　　）",options:["相同","相反","部分相同","不确定"],answer:[1],analysis:"头插法每次把新结点插在头结点之后，先输入的结点被推到后面，因此结果与输入顺序相反。",difficulty:1},
  {id:"ds110-018",kp:"DS·线性表的定义与性质",tag:"考纲基础题110题",type:"single",stem:"广义表 A = (a, (b, c)) 的长度和深度分别为（　　）",options:["2 和 2","3 和 2","2 和 3","4 和 2"],answer:[0],analysis:"最外层有 a 和 (b, c) 两个元素，长度 2；括号最多套 2 层，深度 2。",difficulty:2},
  {id:"ds110-019",kp:"DS·顺序表",tag:"考纲基础题110题",type:"blank",stem:"下面的函数在顺序表 L 的第 i 个位置插入元素 x（位置从 1 开始计数，1≤i≤L->length+1）。请把 ①～③ 处补充完整。\n#define MaxSize 100\ntypedef struct {\nint data[MaxSize];\nint length;\n} SqList;\nint list_insert(SqList *L, int i, int x) {\nint j;\nif (L->length >= MaxSize) return 0;        // 表满\nif (i < 1 || i > ①______) return 0;        // 位置不合法\nfor (j = L->length; j >= i; j--)           // 从后往前挪\nL->data[j] = L->data[j - 1];\nL->data[i - 1] = ②______;\n③______;\nreturn 1;\n}",options:null,answer:["L->length + 1","x","L->length++"],analysis:"合法插入位置是 1 到 length+1。插入前先把第 i 到第 length 个元素依次后移一位（循环从 length 到 i），再在 data[i-1] 中放入 x，最后表长加 1。",difficulty:3},
  {id:"ds110-020",kp:"DS·链表（单链·双链·循环）",tag:"考纲基础题110题",type:"blank",stem:"下面的函数在单链表中 p 结点之后插入一个值为 x 的新结点。请把 ①～③ 处补充完整（注意两步指针操作的先后顺序）。\ntypedef struct Node {\nint data;\nstruct Node *next;\n} Node;\nvoid insert_after(Node *p, int x) {\nNode *s = (Node *)malloc(sizeof(Node));   // 申请新结点\nif (s == NULL) return;\ns->data = ①______;\ns->next = ②______;                        // 先接上 p 原来的后继\n③______ = s;                              // 再让 p 指向 s\n}",options:null,answer:["x","p->next","p->next"],analysis:"必须先把 p 原来的后继保存到 s->next 中，再令 p->next=s；若先写 p->next=s，就会丢失原来 p 后面的整条链。因此 ②、③ 都填 p->next。",difficulty:3},
  {id:"ds110-021",kp:"DS·栈与出栈序列",tag:"考纲基础题110题",type:"single",stem:"栈的操作特点是（　　）",options:["先进先出","后进先出","可在任意位置插入和删除","只能读取不能修改"],answer:[1],analysis:"栈是只能在表的一端（栈顶）进行插入和删除的线性表，后进先出（LIFO）。",difficulty:2},
  {id:"ds110-022",kp:"DS·栈与出栈序列",tag:"考纲基础题110题",type:"single",stem:"顺序栈（top 初值为 -1）的进栈操作，正确的语句是（　　）",options:["S[top++] = x;","S[++top] = x;","S[top] = x; top++;","S[--top] = x;"],answer:[1],analysis:"先让 top 加 1 指向新的栈顶，再放入元素 x，写作 S[++top] = x;",difficulty:1},
  {id:"ds110-023",kp:"DS·栈与出栈序列",tag:"考纲基础题110题",type:"single",stem:"若入栈序列为 1、2、3，则下列序列中不可能出现的出栈序列是（　　）",options:["1，2，3","1，3，2","2，3，1","3，1，2"],answer:[3],analysis:"若 3 先出栈，说明 1、2、3 已全部进栈，此时栈顶下面是 2，下一个出栈的只能是 2，不可能是 1。",difficulty:1},
  {id:"ds110-024",kp:"DS·栈与出栈序列",tag:"考纲基础题110题",type:"single",stem:"3 个不同元素依次进栈，可能的出栈序列共有（　　）种",options:["3","4","5","6"],answer:[2],analysis:"n 个不同元素出栈序列数为 C(2n,n)/(n+1)，n=3 时为 20/4 = 5 种。",difficulty:2},
  {id:"ds110-025",kp:"DS·栈的应用（表达式求值）",tag:"考纲基础题110题",type:"single",stem:"下列应用中，不需要用到栈的是（　　）",options:["括号匹配","表达式求值","递归调用","图的广度优先搜索"],answer:[3],analysis:"图的广度优先搜索使用队列；括号匹配、表达式求值、递归调用都要使用栈。",difficulty:1},
  {id:"ds110-026",kp:"DS·队列与循环队列",tag:"考纲基础题110题",type:"single",stem:"循环队列判断队空的条件是（　　）",options:["front == rear","(rear + 1) % MaxSize == front","rear == 0","front == 0"],answer:[0],analysis:"循环队列中 front == rear 表示队空；为了区分队满，通常多留一个空位。",difficulty:1},
  {id:"ds110-027",kp:"DS·队列与循环队列",tag:"考纲基础题110题",type:"single",stem:"循环队列判断队满的条件是（多留一个空位）（　　）",options:["front == rear","(rear + 1) % MaxSize == front","rear == MaxSize - 1","front == rear + 1"],answer:[1],analysis:"队尾 rear 再走一步就到队头 front 时，认为队满，即 (rear + 1) % MaxSize == front。",difficulty:2},
  {id:"ds110-028",kp:"DS·队列与循环队列",tag:"考纲基础题110题",type:"single",stem:"循环队列中元素个数（队长）的计算公式是（　　）",options:["rear - front","(rear - front + MaxSize) % MaxSize","(front - rear + MaxSize) % MaxSize","rear + front"],answer:[1],analysis:"队长 = (rear - front + MaxSize) % MaxSize；加 MaxSize 是为了防止 rear < front 时出现负数。",difficulty:1},
  {id:"ds110-029",kp:"DS·栈与出栈序列",tag:"考纲基础题110题",type:"blank",stem:"下面是顺序栈的进栈和出栈函数（top 初值为 -1，空栈条件为 top==-1）。请把 ①～③ 处补充完整。\n#define MaxSize 100\ntypedef struct {\nint data[MaxSize];\nint top;\n} SqStack;\nint push(SqStack *S, int x) {\nif (S->top == ①______) return 0;          // 栈满\nS->data[②______] = x;                     // 先移动栈顶，再放元素\nreturn 1;\n}\nint pop(SqStack *S, int *x) {\nif (S->top == -1) return 0;               // 栈空\n*x = S->data[③______];                    // 先取元素，再移动栈顶\nreturn 1;\n}",options:null,answer:["MaxSize - 1","++S->top","S->top--"],analysis:"顺序栈下标范围是 0～MaxSize-1，top==MaxSize-1 时栈满。进栈要 top 先加 1 再放元素，即 S[++top]=x；出栈要先取 S[top] 再让 top 减 1，即 x=S[top--]。",difficulty:3},
  {id:"ds110-030",kp:"DS·队列与循环队列",tag:"考纲基础题110题",type:"blank",stem:"下面是循环队列的入队、出队和求队长函数（采用“多留一个空位”判断队满）。请把 ①～③ 处补充完整。\n#define MaxSize 10\ntypedef struct {\nint data[MaxSize];\nint front, rear;\n} SqQueue;\nint enqueue(SqQueue *Q, int x) {\nif ((Q->rear + 1) % MaxSize == ①______) return 0;   // 队满\nQ->data[Q->rear] = x;\nQ->rear = (Q->rear + 1) % MaxSize;\nreturn 1;\n}\nint dequeue(SqQueue *Q, int *x) {\nif (Q->front == ②______) return 0;                  // 队空\n*x = Q->data[Q->front];\nQ->front = (Q->front + 1) % MaxSize;\nreturn 1;\n}\nint queue_length(SqQueue *Q) {\nreturn (Q->rear - Q->front + ③______) % MaxSize;    // 队长\n}",options:null,answer:["Q->front","Q->rear","MaxSize"],analysis:"循环队列少用一个单元来区分队空、队满：front==rear 时队空；(rear+1)%MaxSize==front 时队满。入队放在 rear 处再让 rear 后移，出队取 front 处再让 front 后移；队长=(rear-front+MaxSize)%MaxSize。",difficulty:3},
  {id:"ds110-031",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"散列表（哈希表）的基本思想是（　　）",options:["通过关键字与存储位置之间的函数关系直接计算地址","把关键字按大小排列后折半查找","把关键字逐个比较查找","用链表把关键字按顺序连接"],answer:[0],analysis:"散列表通过散列函数 H(key) 由关键字直接算出存储地址，理想情况下查找时间复杂度为 O(1)。",difficulty:1},
  {id:"ds110-032",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"采用除留余数法 H(k) = k mod p 时，p 一般取（　　）",options:["任意正整数","不大于表长的最大质数","表长的 2 倍","大于表长的最小奇数"],answer:[1],analysis:"p 通常取不大于表长的最大质数，这样散列结果分布较均匀、冲突较少。",difficulty:1},
  {id:"ds110-033",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"在散列表中，若两个不同的关键字经过散列函数计算得到相同的地址，则称它们（　　）",options:["同义词","同构体","等价类","同余数"],answer:[0],analysis:"不同关键字得到同一散列地址的现象称为冲突，这些关键字互称为同义词。",difficulty:2},
  {id:"ds110-034",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"线性探测法解决冲突时，探测增量 di 通常取（　　）",options:["1，2，3，4，……","1，-1，4，-4，……","1，2，4，8，……","0，1，2，3，……"],answer:[0],analysis:"线性探测法依次探测 H+1、H+2、H+3……直到找到空位，简单但容易产生堆积。",difficulty:1},
  {id:"ds110-035",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"二次探测法解决冲突时，探测增量 di 通常取（　　）",options:["1，2，3，4，……","1，-1，4，-4，9，-9，……","1，2，4，8，……","0，1，2，3，……"],answer:[1],analysis:"二次探测法的探测序列是 1^2，-1^2，2^2，-2^2，……，即 1，-1，4，-4，9，-9，……，可以减轻堆积。",difficulty:1},
  {id:"ds110-036",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"链地址法（拉链法）处理冲突的基本做法是（　　）",options:["将所有同义词结点链接在同一个单链表中","把冲突的关键字直接丢弃","把关键字重新排序","把散列表改成顺序表"],answer:[0],analysis:"链地址法把散列地址相同的所有关键字放在一个单链表里，散列表中存各链表的头指针。",difficulty:2},
  {id:"ds110-037",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"散列表的装填因子 α 定义为（　　）",options:["表长与元素个数之比","表中已装元素个数与表长之比","冲突次数与查找次数之比","散列函数与表长之比"],answer:[1],analysis:"α = n / m，其中 n 为表中已装入的元素个数，m 为散列表的表长。",difficulty:1},
  {id:"ds110-038",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"散列表的平均查找长度 ASL 是指（　　）",options:["查找成功时平均需要比较的关键字次数","散列表的长度","冲突关键字的个数","散列函数的计算结果"],answer:[0],analysis:"ASL 是把每个元素的查找比较次数相加再除以元素个数，反映平均查找代价。",difficulty:1},
  {id:"ds110-039",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"blank",stem:"下面的程序用除留余数法和线性探测法实现散列表的插入、查找，并计算装填因子（表长为 M，0 表示空位）。请把 ①～③ 处补充完整。\n#define M 11\nint table[M];                          // 初值全为 0，0 表示空位\nvoid insert(int key) {\nint pos = ①______;                 // 散列函数 H(key)\nwhile (table[pos] != 0)            // 位置被占用，发生冲突\npos = (②______) % M;           // 线性探测\ntable[pos] = key;\n}\nint search(int key) {\nint pos = key % M;\nwhile (table[pos] != 0) {\nif (table[pos] == key) return 1;\npos = (pos + 1) % M;\n}\nreturn 0;                          // 遇到空位：查找失败\n}\ndouble load_factor(int n) {\nreturn ③______;                    // 装填因子 = n / M\n}",options:null,answer:["key % M","pos + 1","(double)n / M"],analysis:"除留余数法 H(key)=key%M；发生冲突时线性探测依次检查 (pos+1)%M、(pos+2)%M……直到找到空位。装填因子 α=已装元素个数 n / 表长 M，计算时先把 n 转成 double，避免整数除法。",difficulty:3},
  {id:"ds110-040",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"blank",stem:"下面的程序用链地址法（拉链法）处理冲突。请把 ①～③ 处补充完整。\n#define M 11\ntypedef struct Node {\nint key;\nstruct Node *next;\n} Node;\nNode *bucket[M];                       // M 条单链表的表头\nvoid insert(int key) {\nint h = key % M;\nNode *s = (Node *)malloc(sizeof(Node));\ns->key = key;\ns->next = ①______;                 // 头插到第 h 号桶\n②______ = s;\n}\nint search(int key) {\nint h = key % M;\nfor (Node *p = bucket[h]; p != NULL; p = ③______)\nif (p->key == key) return 1;\nreturn 0;\n}",options:null,answer:["bucket[h]","bucket[h]","p->next"],analysis:"第 h 号桶是一条单链表的表头，所有散列地址为 h 的同义词都插到这条链上。插入用头插法：s->next=bucket[h]; bucket[h]=s；查找时沿 next 逐个比较。",difficulty:3},
  {id:"ds110-041",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"single",stem:"树中一个结点的度是指（　　）",options:["该结点拥有的子树（孩子）个数","该结点所在的层次","该结点到根的路径长度","该结点的祖先个数"],answer:[0],analysis:"结点的度是它拥有的孩子（子树）个数，度为 0 的结点称为叶子。",difficulty:1},
  {id:"ds110-042",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"single",stem:"一棵二叉树中有 5 个度为 2 的结点，则它的叶子结点数为（　　）",options:["4","5","6","7"],answer:[2],analysis:"叶子结点数 n0 = n2 + 1 = 5 + 1 = 6。",difficulty:2},
  {id:"ds110-043",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"single",stem:"一棵完全二叉树共有 20 个结点，则它的深度为（　　）",options:["4","5","6","20"],answer:[1],analysis:"深度 = floor(log2 n) + 1 = floor(log2 20) + 1 = 4 + 1 = 5。",difficulty:1},
  {id:"ds110-044",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"single",stem:"完全二叉树按层编号（根为 1），编号为 5 的结点的双亲、左孩子、右孩子编号分别是（　　）",options:["2，10，11","2，9，10","3，10，11","2，10，12"],answer:[0],analysis:"结点 i 的双亲为 floor(i/2)，左孩子为 2i，右孩子为 2i+1；i=5 得 2、10、11。",difficulty:1},
  {id:"ds110-045",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"single",stem:"在一棵有 n 个结点的二叉链表中，空指针域的个数为（　　）",options:["n-1","n","n+1","2n"],answer:[2],analysis:"共有 2n 个指针域，其中 n-1 个指向孩子，空指针数 = 2n - (n-1) = n+1。",difficulty:2},
  {id:"ds110-046",kp:"DS·二叉树遍历",tag:"考纲基础题110题",type:"single",stem:"同一棵二叉树（A 为根，B 为左孩子，C 为右孩子），其后序遍历序列是（　　）",options:["ABC","BAC","BCA","CBA"],answer:[2],analysis:"后序遍历顺序为“左—右—根”，即 B、C、A。",difficulty:1},
  {id:"ds110-047",kp:"DS·二叉树遍历",tag:"考纲基础题110题",type:"single",stem:"已知一棵二叉树的先序序列为 ABDECF，中序序列为 DBEAFC，则它的后序序列为（　　）",options:["DEBFCA","DEBCFA","DBEFCA","FCDEBA"],answer:[0],analysis:"先序第一个 A 是根；中序中 A 左边 D、B、E 为左子树，右边 F、C 为右子树；递归得后序 D、E、B、F、C、A。",difficulty:1},
  {id:"ds110-048",kp:"DS·树形结构基本概念",tag:"考纲基础题110题",type:"single",stem:"将树转换为二叉树通常采用的方法是（　　）",options:["左孩子右兄弟表示法","先序加中序法","按层编号法","二叉链表法"],answer:[0],analysis:"“左孩子右兄弟”：左指针指向第一个孩子，右指针指向下一个兄弟。",difficulty:2},
  {id:"ds110-049",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"blank",stem:"下面的函数统计二叉树中叶子结点的个数。请把 ①～③ 处补充完整。\ntypedef struct BTNode {\nchar data;\nstruct BTNode *lchild, *rchild;\n} BTNode;\nint count_leaf(BTNode *T) {\nif (T == ①______) return 0;                          // 空树\nif (T->lchild == NULL && ②______ == NULL) return 1; // 左右都空：叶子\nreturn count_leaf(T->lchild) + ③______;\n}",options:null,answer:["NULL","T->rchild","count_leaf(T->rchild)"],analysis:"空树返回 0；左、右孩子都为空时是叶子，返回 1；否则叶子数等于左子树的叶子数加右子树的叶子数，所以递归调用 count_leaf(T->rchild)。",difficulty:3},
  {id:"ds110-050",kp:"DS·二叉树性质",tag:"考纲基础题110题",type:"blank",stem:"下面的函数求二叉树的深度（空树深度记为 0）。请把 ①～③ 处补充完整。\nint depth(BTNode *T) {\nif (T == NULL) return 0;\nint L = depth(T->lchild);          // 左子树深度\nint R = depth(①______);            // 右子树深度\nreturn (L > R ? ②______ : R) + ③______;\n}",options:null,answer:["T->rchild","L","1"],analysis:"二叉树的深度等于左、右子树深度的较大值加 1；空树深度为 0。因此先递归求右子树深度 depth(T->rchild)，较大值取 L 或 R，最后加 1。",difficulty:3},
  {id:"ds110-051",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"在二叉检索树中，若左子树非空，则左子树上所有结点的关键字都（　　）根结点的关键字",options:["小于","大于","等于","无限制"],answer:[0],analysis:"二叉检索树（二叉排序树）规定：左子树所有关键字小于根，右子树所有关键字大于根。",difficulty:2},
  {id:"ds110-052",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"对二叉检索树进行（　　）遍历，可以得到按关键字递增的有序序列",options:["先序","中序","后序","层序"],answer:[1],analysis:"中序遍历按“左—根—右”访问，恰好是从小到大的顺序。",difficulty:1},
  {id:"ds110-053",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"向二叉检索树中插入新结点时，新结点总是（　　）",options:["作为叶子结点插入","作为根结点插入","替换某个已有结点","插入到任意位置"],answer:[0],analysis:"按查找路径一直走到空指针处，把新结点作为该位置的叶子插入。",difficulty:1},
  {id:"ds110-054",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"删除二叉检索树中的叶子结点时，应（　　）",options:["直接删除，并把其双亲的相应指针置空","用中序前驱代替它的值","用中序后继代替它的值","不能删除"],answer:[0],analysis:"叶子结点没有孩子，直接删除并把双亲的相关指针置空即可。",difficulty:2},
  {id:"ds110-055",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"删除的结点只有一个孩子时，正确的处理方法是（　　）",options:["用其孩子结点顶替它的位置","直接删除，不管孩子","把它变成叶子结点","用根结点顶替"],answer:[0],analysis:"让该结点的孩子直接接替它原来的位置，即用孩子顶替。",difficulty:1},
  {id:"ds110-056",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"删除的结点有两个孩子时，可以（　　）来替换它的值",options:["用中序前驱（左子树中最大结点）或中序后继（右子树中最小结点）","用根结点","用左孩子","用右孩子"],answer:[0],analysis:"用中序前驱或中序后继的关键字替换该结点的值，再删除那个前驱或后继结点。",difficulty:1},
  {id:"ds110-057",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"二叉检索树的查找效率主要取决于（　　）",options:["树的形态（高度）","结点个数","关键字的大小","遍历方式"],answer:[0],analysis:"比较次数与树高有关：形态均匀时约为 O(log2 n)，退化成单支树时为 O(n)。",difficulty:2},
  {id:"ds110-058",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"single",stem:"含有 n 个结点的二叉检索树，最坏情况下的查找时间复杂度为（　　）",options:["O(log2 n)","O(n)","O(n log2 n)","O(1)"],answer:[1],analysis:"当二叉检索树退化为单支树时，树高为 n，查找最坏需要比较 n 次，为 O(n)。",difficulty:1},
  {id:"ds110-059",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"blank",stem:"下面的函数在二叉检索树 T 中查找关键字 k，找到返回结点指针，找不到返回 NULL。请把 ①～③ 处补充完整。\ntypedef struct BSTNode {\nint key;\nstruct BSTNode *lchild, *rchild;\n} BSTNode;\nBSTNode *search(BSTNode *T, int k) {\nwhile (T != NULL && T->key != k) {\nif (k < T->key)\nT = ①______;              // 小往左\nelse\nT = ②______;              // 大往右\n}\nreturn ③______;                  // 找到或走到空\n}",options:null,answer:["T->lchild","T->rchild","T"],analysis:"二叉检索树左子树的关键字都小于根，右子树的关键字都大于根。k 小于当前结点关键字就往左孩子找，大于就往右孩子找；循环结束时 T 要么指向找到的结点，要么为 NULL（查找失败），直接返回 T。",difficulty:3},
  {id:"ds110-060",kp:"DS·AVL树与查找",tag:"考纲基础题110题",type:"blank",stem:"下面的函数向二叉检索树 T 中插入关键字 k（假设树中无重复关键字）。请把 ①～③ 处补充完整。\nBSTNode *insert(BSTNode *T, int k) {\nif (T == NULL) {\nBSTNode *s = (BSTNode *)malloc(sizeof(BSTNode));\ns->key = k;\ns->lchild = s->rchild = ①______;\nreturn s;\n}\nif (k < T->key)\nT->lchild = ②______;          // 插到左子树\nelse if (k > T->key)\nT->rchild = insert(T->rchild, k);\nreturn ③______;                  // 返回子树根\n}",options:null,answer:["NULL","insert(T->lchild, k)","T"],analysis:"新结点一定插在空位置上，所以新结点的左右指针先置 NULL；k 小于当前结点就递归插入左子树，并把结果接回 T->lchild；最后返回当前子树的根 T。",difficulty:3},
  {id:"ds110-061",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"一棵树的带权路径长度 WPL 是指（　　）",options:["树中所有叶子结点的权值与其到根结点的路径长度乘积之和","所有结点的权值之和","叶子结点的权值之和","所有边权之和"],answer:[0],analysis:"WPL = Σ（叶子结点的权值 × 该叶子到根的路径长度）。",difficulty:1},
  {id:"ds110-062",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"Huffman 树（最优二叉树）是（　　）的二叉树",options:["带权路径长度 WPL 最小","深度最小","结点数最少","路径长度最大"],answer:[0],analysis:"在给定叶子权值的所有二叉树中，WPL 最小的二叉树称为 Huffman 树或最优二叉树。",difficulty:1},
  {id:"ds110-063",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"构造 Huffman 树时，每次从森林中选取（　　）合并",options:["权值最小的两棵树","权值最大的两棵树","深度最大的两棵树","任意两棵树"],answer:[0],analysis:"每次选权值最小的两棵树合并，新树根的权值为两者之和，重复 n-1 次。",difficulty:2},
  {id:"ds110-064",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"n 个叶子结点的 Huffman 树共有（　　）个结点",options:["2n-1","2n","2n+1","n"],answer:[0],analysis:"每次合并两棵树得到一个新结点，共合并 n-1 次，总结点数 = n + (n-1) = 2n-1。",difficulty:1},
  {id:"ds110-065",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"Huffman 编码中，从根到叶子的路径上约定左分支为 0、右分支为 1，则每个字符的编码是（　　）",options:["该路径上分支标号组成的 0/1 序列","该叶子的权值","该叶子到根的路径长度","从叶子到根反序排列的 0/1 序列"],answer:[0],analysis:"从根出发走到该字符对应的叶子，依次记下左 0 右 1，就得到它的 Huffman 编码。",difficulty:1},
  {id:"ds110-066",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"Huffman 编码中，出现频率越高的字符，其编码（　　）",options:["越短","越长","不变","与其他字符相同"],answer:[0],analysis:"出现频率高的字符权值大，在 Huffman 树中离根更近，路径短，编码也就更短。",difficulty:2},
  {id:"ds110-067",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"任意一个字符的编码都不是另一个字符编码的前缀，这种编码称为（　　）",options:["前缀编码","等长编码","顺序编码","二进制编码"],answer:[0],analysis:"Huffman 编码就是前缀编码，解码时不会产生歧义，不需要分隔符。",difficulty:1},
  {id:"ds110-068",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"single",stem:"权值集合为 {2, 3, 4}，构造 Huffman 树，其 WPL 为（　　）",options:["12","14","16","24"],answer:[1],analysis:"WPL = 4×1 + 2×2 + 3×2 = 4 + 4 + 6 = 14（合并过程 2+3=5，5+4=9）。",difficulty:1},
  {id:"ds110-069",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"blank",stem:"下面的函数求二叉树的带权路径长度 WPL（叶子结点带权 weight）。请把 ①～③ 处补充完整。\ntypedef struct HTNode {\nchar data;\nint weight;\nstruct HTNode *lchild, *rchild;\n} HTNode;\nint WPL(HTNode *T, int depth) {\nif (T == NULL) return 0;\nif (T->lchild == NULL && T->rchild == NULL)      // 叶子\nreturn T->weight * ①______;\nreturn WPL(T->lchild, depth + 1) + WPL(②______, ③______);\n}",options:null,answer:["depth","T->rchild","depth + 1"],analysis:"WPL 等于每个叶子的权乘以其到根的路径长度（这里 depth 是从根到该结点的边数）。到叶子时返回 weight*depth；非叶子则递归求左、右子树，每往下一层 depth 加 1。",difficulty:3},
  {id:"ds110-070",kp:"DS·哈夫曼树与带权路径长度",tag:"考纲基础题110题",type:"blank",stem:"下面的函数从 Huffman 树根出发，按“左 0 右 1”得到各字符的编码（code 数组存路径上的 0/1，len 为当前编码长度）。请把 ①～③ 处补充完整。\nvoid get_code(HTNode *T, char code[], int len) {\nif (T == NULL) return;\nif (T->lchild == NULL && T->rchild == NULL) {   // 叶子\ncode[len] = '\\0';\nprintf(\"%c: %s\\n\", T->data, code);\nreturn;\n}\ncode[len] = '0';\nget_code(T->lchild, code, ①______);            // 往左走\ncode[len] = '1';\nget_code(②______, code, ③______);              // 往右走\n}",options:null,answer:["len + 1","T->rchild","len + 1"],analysis:"向左子树走时路径位是 0，向右子树走时路径位是 1；每走一步编码长度加 1，所以递归调用时传 len+1。到达叶子时在 code[len] 处补结束符并输出，得到该字符的 Huffman 编码。",difficulty:3},
  {id:"ds110-071",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"含有 4 个顶点的无向完全图的边数为（　　）",options:["4","6","8","12"],answer:[1],analysis:"n 个顶点的无向完全图有 n(n-1)/2 条边，4×3/2 = 6。",difficulty:1},
  {id:"ds110-072",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"无向图中所有顶点的度数之和等于（　　）",options:["边数 e","2e","e/2","n+e"],answer:[1],analysis:"每条无向边对两个端点的度数各贡献 1，因此所有顶点的度数之和等于边数的 2 倍。",difficulty:2},
  {id:"ds110-073",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"包含图中全部顶点的一个极小连通子图称为（　　）",options:["生成树","连通分量","子图","路径"],answer:[0],analysis:"连通图的生成树是包含全部顶点、边数为 n-1 的极小连通子图。",difficulty:1},
  {id:"ds110-074",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"n 个顶点的连通图的生成树含有（　　）条边",options:["n-1","n","n+1","2n"],answer:[0],analysis:"生成树包含 n 个顶点且连通无回路，边数必为 n-1。",difficulty:1},
  {id:"ds110-075",kp:"DS·图的邻接矩阵",tag:"考纲基础题110题",type:"single",stem:"无向图的邻接矩阵一定是（　　）",options:["对称矩阵","对角矩阵","稀疏矩阵","单位矩阵"],answer:[0],analysis:"无向图中边 (i, j) 与 (j, i) 相同，因此邻接矩阵关于主对角线对称。",difficulty:2},
  {id:"ds110-076",kp:"DS·图的邻接矩阵",tag:"考纲基础题110题",type:"single",stem:"下列图的存储方式中，适合存储稀疏图的是（　　）",options:["邻接矩阵","邻接表","顺序表","散列表"],answer:[1],analysis:"邻接表只存储实际存在的边，空间为 O(n+e)，适合边数远少于 n^2 的稀疏图。",difficulty:1},
  {id:"ds110-077",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"图的深度优先搜索通常借助（　　）实现",options:["栈（或递归）","队列","散列表","数组"],answer:[0],analysis:"DFS 一条路走到黑，走不通就回溯，正好符合栈的后进先出特性（可用递归实现）。",difficulty:1},
  {id:"ds110-078",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"图的广度优先搜索通常借助（　　）实现",options:["栈（或递归）","队列","散列表","数组"],answer:[1],analysis:"BFS 按层访问，先访问的先扩展，符合队列先进先出的特性。",difficulty:2},
  {id:"ds110-079",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"blank",stem:"下面的函数在邻接矩阵 G 上从顶点 u 出发做深度优先遍历（DFS）。请把 ①～③ 处补充完整。\n#define N 100\nvoid DFS(int G[][N], int n, int u, int visited[]) {\nvisited[u] = ①______;             // 给 u 打勾\nprintf(\"%d \", u);\nfor (int v = 0; v < n; v++)\nif (G[u][v] != 0 && ②______)  // 有边且未访问\nDFS(G, n, ③______, visited);\n}",options:null,answer:["1","!visited[v]","v"],analysis:"访问一个顶点后立刻把 visited[u] 置 1，避免重复访问；沿邻接矩阵第 u 行找所有有边的顶点 v，若 v 未访问就递归从 v 继续深搜。",difficulty:3},
  {id:"ds110-080",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"blank",stem:"下面的函数在邻接矩阵 G 上从顶点 s 出发做广度优先遍历（BFS），用数组 q 充当队列。请把 ①～③ 处补充完整。\n#define N 100\nvoid BFS(int G[][N], int n, int s, int visited[]) {\nint q[N], front = 0, rear = 0;\nvisited[s] = 1;\nq[rear++] = s;\nwhile (front < ①______) {\nint u = q[front++];            // 出队\nprintf(\"%d \", u);\nfor (int v = 0; v < n; v++)\nif (G[u][v] != 0 && ②______) {  // 有边且未访问\n③______;                    // 给 v 打勾\nq[rear++] = v;              // v 入队\n}\n}\n}",options:null,answer:["rear","!visited[v]","visited[v] = 1"],analysis:"队列非空（front < rear）时循环：出队一个顶点 u 并访问，再把它所有相邻且未访问的顶点 v 的 visited 置 1 后入队。每个顶点最多入队一次；邻接矩阵上 BFS 的时间复杂度为 O(n^2)。",difficulty:3},
  {id:"ds110-081",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"single",stem:"连通网的最小生成树是指（　　）",options:["边权值之和最小的生成树","边数最少的生成树","顶点数最少的生成树","深度最小的树"],answer:[0],analysis:"在连通网的所有生成树中，各边权值之和最小的那棵生成树称为最小生成树。",difficulty:2},
  {id:"ds110-082",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"single",stem:"Kruskal 算法每次从剩余边中选取（　　）的边",options:["权值最小","权值最大","任意","与已选边相连"],answer:[0],analysis:"Kruskal 先把所有边按权值从小到大排序，再依次挑选权值最小且不构成回路的边。",difficulty:1},
  {id:"ds110-083",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"single",stem:"Prim 算法每次选择的是（　　）的边",options:["连接已选顶点集合 U 与未选顶点集合 V-U 中权值最小","整个图中权值最小","连接两个未选顶点","连接两个已选顶点"],answer:[0],analysis:"Prim 从某个顶点出发，每次选择连接 U 与 V-U 的权值最小的边，把新顶点并入 U。",difficulty:1},
  {id:"ds110-084",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"single",stem:"Prim 算法的时间复杂度为（　　）",options:["O(n^2)","O(e log2 e)","O(n+e)","O(e)"],answer:[0],analysis:"Prim 算法以顶点为单位扩展，时间复杂度为 O(n^2)，适合稠密图。",difficulty:2},
  {id:"ds110-085",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"single",stem:"Kruskal 算法的时间复杂度为（　　）",options:["O(n^2)","O(e log2 e)","O(n)","O(e)"],answer:[1],analysis:"Kruskal 的主要开销在于对 e 条边排序，时间复杂度为 O(e log2 e)，适合稀疏图。",difficulty:1},
  {id:"ds110-086",kp:"DS·最短路径",tag:"考纲基础题110题",type:"single",stem:"Dijkstra 算法用于求（　　）",options:["单源最短路径","所有顶点对之间的最短路径","最小生成树","拓扑序列"],answer:[0],analysis:"Dijkstra 算法求的是从某一源点到其余各顶点的最短路径（单源最短路径）。",difficulty:1},
  {id:"ds110-087",kp:"DS·最短路径",tag:"考纲基础题110题",type:"single",stem:"Dijkstra 算法要求图中的边权（　　）",options:["不能为负数","必须为 0","必须相等","必须为整数"],answer:[0],analysis:"Dijkstra 基于贪心策略，若存在负权边，已确定的最短距离可能被推翻，因此要求边权非负。",difficulty:2},
  {id:"ds110-088",kp:"DS·最短路径",tag:"考纲基础题110题",type:"single",stem:"Dijkstra 算法每一轮从未确定的顶点中选取（　　）的顶点加入集合 S",options:["dist 值最小","dist 值最大","编号最小","入度最小"],answer:[0],analysis:"每轮选当前距离值 dist 最小的未确定顶点加入 S，然后用它去松弛（更新）其他顶点的距离。",difficulty:1},
  {id:"ds110-089",kp:"DS·最小生成树",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用 Prim 算法求连通网的最小生成树边权之和（邻接矩阵 G 存放各边权值，从顶点 0 开始）。请把 ①～③ 处补充完整。\n#define N 100\n#define INF 32767\nint prim(int G[][N], int n) {\nint lowcost[N], visited[N] = {0};\nint total = 0;\nfor (int i = 0; i < n; i++) lowcost[i] = G[0][i];\nvisited[0] = 1;\nfor (int k = 1; k < n; k++) {            // 选 n-1 条边\nint min = INF, u = -1;\nfor (int i = 0; i < n; i++)\nif (!visited[i] && lowcost[i] < min) {\nmin = lowcost[i];\n①______ = i;                 // 记下选中的顶点\n}\nvisited[u] = 1;\ntotal += ②______;                  // 累加选中的边权\nfor (int i = 0; i < n; i++)         // 更新 U 到 U 外的距离\nif (!visited[i] && G[u][i] < lowcost[i])\nlowcost[i] = ③______;\n}\nreturn total;\n}",options:null,answer:["u","min","G[u][i]"],analysis:"Prim 算法每轮在未选顶点中挑 lowcost 最小者 u（对应从已选集合到 U 外的最短边），把 u 加入已选集合，边权和累加 min；再用 u 到各未选顶点的边权 G[u][i] 更新 lowcost。共做 n-1 轮。",difficulty:3},
  {id:"ds110-090",kp:"DS·最短路径",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用 Dijkstra 算法求源点 s 到其余各点的最短路径长度（邻接矩阵 G，INF 表示不连通）。请把 ①～③ 处补充完整。\n#define N 100\n#define INF 32767\nvoid dijkstra(int G[][N], int n, int s, int dist[]) {\nint done[N] = {0};\nfor (int i = 0; i < n; i++) dist[i] = G[s][i];\ndist[s] = 0;\ndone[s] = 1;\nfor (int k = 1; k < ①______; k++) {         // 再做 n-1 轮\nint u = -1;\nfor (int i = 0; i < n; i++)             // 未确定中 dist 最小者\nif (!done[i] && (u == -1 || dist[i] < dist[u]))\nu = i;\ndone[u] = 1;\nfor (int v = 0; v < n; v++)             // 松弛\nif (!done[v] && ②______)\ndist[v] = ③______;\n}\n}",options:null,answer:["n","dist[u] + G[u][v] < dist[v]","dist[u] + G[u][v]"],analysis:"源点 s 已确定，其余 n-1 个顶点逐轮确定。每轮从未确定的顶点中选 dist 最小的 u；再对每个未确定的顶点 v 检查经过 u 是否更短（dist[u]+G[u][v]<dist[v]），是则更新 dist[v]。",difficulty:3},
  {id:"ds110-091",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"有向无回路图（DAG）是指（　　）",options:["不含回路的有向图","不含边的图","无向图","含环的有向图"],answer:[0],analysis:"DAG 是 Directed Acyclic Graph 的缩写，指不含回路的有向图。",difficulty:1},
  {id:"ds110-092",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"在 AOV 网中，顶点表示（　　）",options:["活动","活动之间的先后关系","权值","路径"],answer:[0],analysis:"AOV 网是用顶点表示活动、用有向弧表示活动之间先后关系的有向无回路图。",difficulty:1},
  {id:"ds110-093",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"在 AOV 网中，有向弧 <u, v> 表示（　　）",options:["活动 u 必须先于活动 v 进行","活动 u 和 v 同时进行","u 是 v 的权值","活动 v 必须先于活动 u 进行"],answer:[0],analysis:"弧 <u, v> 表示活动 u 是活动 v 的前提，即 u 必须先于 v 完成。",difficulty:2},
  {id:"ds110-094",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"拓扑排序中，每次被选中输出的顶点是（　　）",options:["入度为 0 的顶点","出度为 0 的顶点","度最大的顶点","入度为 1 的顶点"],answer:[0],analysis:"入度为 0 表示没有顶点指向它，即它没有必须排在它前面的活动，可以优先输出。",difficulty:1},
  {id:"ds110-095",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"拓扑排序输出一个顶点后，需要做的操作是（　　）",options:["删除该顶点及其所有出边，并把相关顶点的入度减 1","删除该顶点的所有入边","把相关顶点入度加 1","什么都不用做"],answer:[0],analysis:"输出顶点后，删去它发出的所有弧，并将弧头的入度减 1，使新的入度 0 顶点暴露出来。",difficulty:1},
  {id:"ds110-096",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"对有向图进行拓扑排序，若输出的顶点数少于 n，则说明（　　）",options:["图中存在回路","图是连通图","图是 DAG","图没有顶点"],answer:[0],analysis:"如果输出完所有入度为 0 的顶点后仍有顶点剩余，说明剩余顶点相互制约，图中存在回路。",difficulty:2},
  {id:"ds110-097",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"关于拓扑序列，下列说法正确的是（　　）",options:["同一时刻有多个入度为 0 的顶点时，拓扑序列可能不唯一","任何有向图的拓扑序列都唯一","拓扑序列只能用深度优先搜索求","DAG 的拓扑序列一定唯一"],answer:[0],analysis:"当某一步存在多个入度为 0 的顶点时，选择不同的顶点会得到不同的拓扑序列。",difficulty:1},
  {id:"ds110-098",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"single",stem:"拓扑排序算法的时间复杂度为（　　）",options:["O(n)","O(n+e)","O(n^2)","O(e log2 e)"],answer:[1],analysis:"每个顶点和每条弧各被处理一次，时间复杂度为 O(n+e)。",difficulty:1},
  {id:"ds110-099",kp:"DS·图的基本概念与连通性",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用邻接矩阵实现拓扑排序（indeg 为各顶点入度数组），返回输出的顶点个数。请把 ①～③ 处补充完整。\n#define N 100\nint topo(int G[][N], int n, int indeg[]) {\nint q[N], front = 0, rear = 0, count = 0;\nfor (int i = 0; i < n; i++)\nif (①______) q[rear++] = i;         // 入度为 0 的入队\nwhile (front < rear) {\nint u = q[front++];\nprintf(\"%d \", u);\ncount++;\nfor (int v = 0; v < n; v++)\nif (G[u][v] != 0) {              // 存在弧 u→v\nindeg[v]--;\nif (②______) q[rear++] = v;  // v 入度变为 0\n}\n}\nreturn ③______;                         // 若等于 n 则无环\n}",options:null,answer:["indeg[i] == 0","indeg[v] == 0","count"],analysis:"先把所有入度为 0 的顶点入队；每次出队一个顶点 u 输出，并删掉 u 的所有出边（邻点 v 的入度减 1）；当 v 的入度变成 0 时入队。最后返回输出顶点数 count，若 count 等于 n 说明图无环，否则有环。",difficulty:3},
  {id:"ds110-100",kp:"DS·图的邻接矩阵",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用邻接表实现拓扑排序（indeg 为各顶点入度，已事先统计好；stack 用作栈）。请把 ①～③ 处补充完整。\n#define N 100\ntypedef struct ArcNode {\nint adjvex;\nstruct ArcNode *nextarc;\n} ArcNode;\ntypedef struct VNode {\nint data;\nArcNode *firstarc;\n} VNode;\nint topo_list(VNode G[], int n, int indeg[]) {\nint stack[N], top = 0, count = 0;\nfor (int i = 0; i < n; i++)\nif (indeg[i] == 0) stack[top++] = i;\nwhile (top > 0) {\nint u = stack[--top];\ncount++;\nfor (ArcNode *p = G[u].firstarc; p != NULL; p = p->nextarc) {\nint v = p->adjvex;\nindeg[v] = ①______;            // 删掉弧 u→v\nif (②______) stack[top++] = v;  // v 入度变为 0\n}\n}\nreturn ③______;                        // 等于 n 说明排序成功\n}",options:null,answer:["indeg[v] - 1","indeg[v] == 0","count"],analysis:"邻接表存的是每个顶点的出边。输出 u 后，沿 G[u].firstarc 遍历它发出的每条弧 u→v，把 v 的入度减 1；减到 0 就把 v 入栈。最后返回输出顶点数 count，用来判断是否还有顶点未输出。",difficulty:3},
  {id:"ds110-101",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"排序的稳定性是指（　　）",options:["关键字相等的元素排序前后相对次序不变","排序算法的时间复杂度不变","排序后关键字一定递增","排序算法不会改变原数组"],answer:[0],analysis:"若两个关键字相等的元素在排序前后的相对位置不变，则该排序方法是稳定的。",difficulty:1},
  {id:"ds110-102",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"直接插入排序在最坏情况下的时间复杂度为（　　）",options:["O(n)","O(n log2 n)","O(n^2)","O(2^n)"],answer:[2],analysis:"初始逆序时，第 i 个元素要比较并移动 i-1 次，总次数约为 n^2/2，时间复杂度 O(n^2)。",difficulty:2},
  {id:"ds110-103",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"快速排序的平均时间复杂度为（　　）",options:["O(n)","O(n log2 n)","O(n^2)","O(log2 n)"],answer:[1],analysis:"快速排序通过一趟划分把序列分成两部分并递归，平均情况下每次比较均衡，时间复杂度为 O(n log2 n)。",difficulty:1},
  {id:"ds110-104",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"快速排序的最坏情况发生在（　　）",options:["初始序列已按关键字有序（正序或逆序）","序列随机排列","数据量很小","存在较多相等元素"],answer:[0],analysis:"当初始序列有序时，取第一个元素为基准，每趟划分只能分出一个元素，递归深度为 n，时间复杂度退化为 O(n^2)。",difficulty:1},
  {id:"ds110-105",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"简单选择排序的关键字比较次数与初始序列无关，其比较次数为（　　）",options:["n","n(n-1)/2","n log2 n","n^2"],answer:[1],analysis:"第 i 趟要在剩余 n-i 个元素中选出最小者，需比较 n-i 次，总比较次数 = n(n-1)/2，与初始排列无关。",difficulty:2},
  {id:"ds110-106",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"堆排序的时间复杂度和空间复杂度分别为（　　）",options:["O(n log2 n)、O(1)","O(n^2)、O(1)","O(n log2 n)、O(n)","O(n)、O(log2 n)"],answer:[0],analysis:"堆排序的时间复杂度为 O(n log2 n)，只需要常数个辅助变量，空间复杂度为 O(1)。",difficulty:1},
  {id:"ds110-107",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"归并排序的时间复杂度和空间复杂度分别为（　　）",options:["O(n log2 n)、O(n)","O(n log2 n)、O(1)","O(n^2)、O(n)","O(n)、O(log2 n)"],answer:[0],analysis:"归并排序的时间复杂度为 O(n log2 n)，合并时需要与原数组同样大小的辅助数组，空间复杂度为 O(n)。",difficulty:1},
  {id:"ds110-108",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"single",stem:"基数排序的基本思想是（　　）",options:["按关键字的各位进行分配和收集，从最低位开始（LSD）","通过比较相邻元素交换排序","以基准元素划分序列后递归排序","每次选择最小元素放到前面"],answer:[0],analysis:"基数排序不比较关键字大小，而是按个位、十位、百位……依次把元素分配到各桶中再收集，从最低位开始。",difficulty:2},
  {id:"ds110-109",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用冒泡排序把数组 a[0..n-1] 按升序排列，并在一趟没有交换时提前结束。请把 ①～④ 处补充完整。\nvoid bubble_sort(int a[], int n) {\nint i, j, flag;\nfor (i = 0; i < n - 1; i++) {\nflag = 0;\nfor (j = 0; j < ①______; j++) {\nif (a[j] > a[j + 1]) {\nint t = a[j];\na[j] = ②______;\na[j + 1] = ③______;\nflag = 1;\n}\n}\nif (④______) break;                   // 一次都没换：已有序\n}\n}",options:null,answer:["n - 1 - i","a[j + 1]","t","flag == 0"],analysis:"第 i 趟（i 从 0 起）结束后，最后 i 个元素已经排好，所以本趟只需比较到下标 n-1-i。交换时用临时变量 t 保存 a[j]，然后 a[j]=a[j+1]，a[j+1]=t。如果一趟下来没有任何交换（flag==0），说明序列已有序，可提前结束。",difficulty:3},
  {id:"ds110-110",kp:"DS·算法与时间复杂度",tag:"考纲基础题110题",type:"blank",stem:"下面的函数用直接插入排序把数组 a[0..n-1] 按升序排列。请把 ①～③ 处补充完整。\nvoid insertion_sort(int a[], int n) {\nint i, j, t;\nfor (i = 1; i < ①______; i++) {\nt = a[i];                     // 待插入的元素\nj = i - 1;\nwhile (j >= 0 && ②______) {    // 前面比 t 大的右移\na[j + 1] = a[j];\nj--;\n}\na[③______] = t;                // 放进空位\n}\n}",options:null,answer:["n","a[j] > t","j + 1"],analysis:"从下标 1 开始，依次把 a[i] 插入前面已排好的有序区。while 的条件是 j>=0 且 a[j]>t：只要前一个元素比 t 大，就把它后移一位并让 j 减 1；循环停下时 j+1 就是空位，把 t 放进去。",difficulty:3},
  {id:"javach110-001",kp:"Java·源文件与程序结构",type:"single",stem:"下列关于 Java 的叙述中，正确的是（    ）",options:["Java 源程序不需要编译，可以直接在操作系统上运行","Java 具有面向对象、多线程、与平台无关等特点","Java 只适合开发单机桌面程序，不适合网络应用","Java 的“简单”特点是指编写程序时不需要声明变量"],answer:[1],analysis:"Java 主要面向网络应用，具有面向对象、多线程、与平台无关等特点；源程序要先编译成字节码，由 JVM 运行；使用变量仍然需要声明类型。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-002",kp:"Java·源文件与程序结构",type:"single",stem:"开发 Java 程序时，通常需要安装并配置的是（    ）",options:["JDK","MySQL","HTML","Photoshop"],answer:[0],analysis:"JDK 包含 javac 编译器、java 运行工具等。安装 JDK 后通常还要设置环境变量，才能在命令行中方便地使用这些工具。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-003",kp:"Java·源文件与程序结构",type:"single",stem:"Java 程序从编写到运行的正确顺序是（    ）",options:["编译 → 编写源文件 → 运行","编写源文件 → 编译 → 运行","运行 → 编写源文件 → 编译","编写源文件 → 运行 → 编译"],answer:[1],analysis:"先编写并保存源文件，再用 javac 编译成字节码文件，最后用 java 命令运行主类。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-004",kp:"Java·源文件与程序结构",type:"single",stem:"下列关于 Java 源文件和 public 类的叙述，正确的是（    ）",options:["一个 .java 文件中只能有一个类","一个 .java 文件中最多只有一个 public 类，public 类名必须与文件名相同","Java 源文件的扩展名是 .class","public 类可以保存成任意文件名"],answer:[1],analysis:"一个 .java 文件可以写多个类，但最多只能有一个 public 类，也可以没有 public 类；public 类名必须和文件名一致；源文件扩展名是 .java。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-005",kp:"Java·源文件与程序结构",type:"single",stem:"编译 Hello.java 并运行其主类的正确命令是（    ）",options:["javac Hello.java；java Hello","java Hello.java；javac Hello","javac Hello；java Hello.class","java Hello；javac Hello"],answer:[0],analysis:"javac 命令编译源文件，后面写文件名和 .java 扩展名；java 命令运行主类，后面只写类名，不写 .class。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-006",kp:"Java·源文件与程序结构",type:"single",stem:"下列关于 Java 工具、编程风格和人物的叙述，正确的是（    ）",options:["Java 之父是 James Gosling","反编译是把 .java 源文件转换成 .class 字节码","注释会被编译器当成语句执行","Allman 风格要求左大括号放在上一行行末"],answer:[0],analysis:"反编译通常是把 .class 还原成 .java；注释不参与编译执行；Allman 风格把左大括号另起一行，Kernighan 风格才把左大括号放在行末。James Gosling 被称为 Java 之父。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-007",kp:"Java·源文件与程序结构",type:"judge",stem:"Java 源文件中必须有 public 类。",options:["正确","错误"],answer:[1],analysis:"源文件中可以没有 public 类；如果有 public 类，则最多只能有一个，并且类名必须与文件名一致。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-008",kp:"Java·源文件与程序结构",type:"judge",stem:"Java 源文件经 javac 编译后生成 .class 字节码文件，运行时使用 java 命令。",options:["正确","错误"],answer:[0],analysis:"javac 把 .java 源文件编译为 .class 字节码文件；java 命令启动 JVM 运行主类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-009",kp:"Java·源文件与程序结构",type:"blank",stem:"补全程序入口方法，并写出命令行参数的值：public static ______ main(String[] args) { }；执行 java Test I love Java 后，args[0] 的值是______。",options:null,answer:["void","I"],analysis:"main 方法没有返回值，返回类型是 void；args 是字符串数组，下标从 0 开始，所以 args[0] 是第一个参数 I。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-010",kp:"Java·源文件与程序结构",type:"short",stem:"阅读程序，写出运行结果；若该程序保存为源文件，文件名应该是什么？\npublic class Test {\n    public static void main(String[] args) {\n        System.out.println(\"Hello Java\");\n    }\n}",options:null,answer:"参考答案：运行结果：Hello Java；文件名：Test.java。\n解析：public 类名是 Test，源文件必须保存为 Test.java；main 方法中的 System.out.println 输出 Hello Java。",analysis:"public 类名是 Test，源文件必须保存为 Test.java；main 方法中的 System.out.println 输出 Hello Java。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-011",kp:"Java·数据类型与运算符",type:"single",stem:"下列标识符中，合法的是（    ）",options:["2num","_num","class","a-b"],answer:[1],analysis:"标识符不能以数字开头，不能是关键字，也不能包含减号；可以由字母、数字、下划线、$ 以及 Unicode 字符组成。class 是关键字。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-012",kp:"Java·数据类型与运算符",type:"single",stem:"下列关于基本数据类型的叙述，正确的是（    ）",options:["String 是 Java 的基本数据类型","char 使用 Unicode 编码，占 2 个字节","boolean 类型的值可以是 0 或 1","byte 的取值范围是 0～255"],answer:[1],analysis:"Java 的 8 种基本类型是 byte、short、int、long、float、double、char、boolean；String 是类。boolean 只能取 true 或 false；byte 的范围是 -128～127；char 采用 Unicode 编码，占 2 个字节。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-013",kp:"Java·数据类型与运算符",type:"single",stem:"语句 float f = 3.14; 编译出错，原因是（    ）",options:["3.14 默认是 double，不能自动转换为 float","float 只能存放整数","f 不能作为变量名","语句缺少 static"],answer:[0],analysis:"小数常量 3.14 默认是 double 类型，double 不能自动转换为 float；可写成 float f = 3.14f; 或 float f = (float)3.14;。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-014",kp:"Java·数据类型与运算符",type:"single",stem:"从键盘读入一个整数，正确的写法是（    ）",options:["Scanner sc = new Scanner(System.in); int x = sc.nextInt();","Scanner sc = new Scanner(System.out); int x = sc.nextInt();","Scanner sc = new Scanner(System.in); int x = sc.nextDouble();","Scanner sc = new Scanner(); int x = sc.nextInt();"],answer:[0],analysis:"Scanner 通常用 System.in 构造，表示从键盘输入；读取整数使用 nextInt() 方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-015",kp:"Java·数据类型与运算符",type:"single",stem:"下列关于数组声明和创建的语句，正确的是（    ）",options:["int a[5];","int[] a = new int[5];","int[5] a;","a = new int[5];"],answer:[1],analysis:"Java 声明数组时方括号中不能写长度；创建数组使用 new 类型[长度]；D 中的 a 没有先声明类型。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-016",kp:"Java·数据类型与运算符",type:"single",stem:"执行 int[] a = new int[3]; 后，下列操作正确的是（    ）",options:["a[3] = 10;","a[2] = 10;","a.length = 5;","a[0] = 3.5;"],answer:[1],analysis:"长度为 3 的数组，下标范围是 0、1、2，a[2] 合法；a[3] 越界，length 不能修改，a[0] 不能直接存入 double 值。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-017",kp:"Java·数据类型与运算符",type:"judge",stem:"Java 中数组是引用类型，数组名保存的是对数组对象的引用。",options:["正确","错误"],answer:[0],analysis:"数组变量中保存的是数组对象的引用，因此可以把一个数组引用赋给另一个同类型数组变量。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-018",kp:"Java·数据类型与运算符",type:"judge",stem:"数组一旦创建，它的长度 length 可以修改。",options:["正确","错误"],answer:[1],analysis:"数组创建后长度就固定了；length 是数组的一个属性，不能通过赋值修改。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-019",kp:"Java·数据类型与运算符",type:"blank",stem:"执行 int[] a = new int[4]; 后，a.length 的值是______，最后一个元素的下标是______。",options:null,answer:["4","3"],analysis:"new int[4] 创建长度为 4 的数组，a.length 为 4；下标从 0 开始，最后一个元素下标是 4 - 1 = 3。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-020",kp:"Java·数据类型与运算符",type:"short",stem:"写出下列程序的输出结果。\nint[] a = {10, 20, 30};\nSystem.out.println(a.length);\nSystem.out.println(a[1] + a[a.length - 1]);",options:null,answer:"参考答案：第一行输出 3；第二行输出 50。\n解析：数组 a 有 3 个元素，所以 a.length 为 3；a[1] 是 20，a[a.length - 1] 即 a[2] 是 30，相加得 50。",analysis:"数组 a 有 3 个元素，所以 a.length 为 3；a[1] 是 20，a[a.length - 1] 即 a[2] 是 30，相加得 50。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-021",kp:"Java·流程控制",type:"single",stem:"执行 int x = 5; int y = x++ + 2; 后，x 和 y 的值分别是（    ）",options:["x = 5，y = 7","x = 6，y = 7","x = 6，y = 8","x = 5，y = 8"],answer:[1],analysis:"x++ 是后缀自增，先取 x 的原值 5 参与运算，y = 5 + 2 = 7，然后 x 自增为 6。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-022",kp:"Java·流程控制",type:"single",stem:"下列表达式的结果类型为 double 的是（    ）",options:["5 / 2","'a' + 1","5.0 / 2 + 10","(short)10 + 'a'"],answer:[2],analysis:"5 / 2 是两个 int 相除，结果为 int；'a' + 1 和 (short)10 + 'a' 的结果类型为 int；表达式中出现 double 常量 5.0，整个算术表达式按 double 运算。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-023",kp:"Java·流程控制",type:"single",stem:"执行 int a = 5; boolean b = (a++ > 5) && (a++ > 6); 后，b 和 a 的值分别是（    ）",options:["false，6","false，7","true，6","true，7"],answer:[0],analysis:"a++ > 5 先拿 5 与 5 比较，结果为 false，a 变为 6；&& 左边为 false 时发生短路，右边 a++ > 6 不再计算，因此 b 为 false，a 为 6。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-024",kp:"Java·流程控制",type:"single",stem:"表达式 5 & 3 的结果是（    ）",options:["1","2","7","8"],answer:[0],analysis:"5 的二进制是 101，3 的二进制是 011；按位与 & 对应位都为 1 时结果才为 1，得到 001，即十进制的 1。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-025",kp:"Java·流程控制",type:"single",stem:"已知 String s = \"abc\";，下列表达式结果为 true 的是（    ）",options:["s instanceof String","s instanceof Integer","5 > 6","!(5 > 3)"],answer:[0],analysis:"s 是 String 对象，所以 s instanceof String 为 true；s 不是 Integer；5 > 6 为 false；5 > 3 为 true，取反后为 false。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-026",kp:"Java·流程控制",type:"single",stem:"下列关于 switch 语句的说法，正确的是（    ）",options:["case 后面必须是常量表达式","case 后面可以是任意变量","每个 case 都不需要写 break","switch 括号内可以使用 double 类型"],answer:[0],analysis:"switch 的 case 后必须是常量表达式；如果某个 case 后没有 break，程序会继续执行后面的 case；switch 可接受 byte、short、int、char、String、枚举等，不能使用 double。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-027",kp:"Java·流程控制",type:"judge",stem:"if 和 while 的条件表达式必须是 boolean 类型；if-else if-else 可以处理多个分支。",options:["正确","错误"],answer:[0],analysis:"Java 中 if、while 的条件必须是 boolean 类型，不能用数字 0 或 1 代替；if-else if-else 可以根据多个条件依次判断。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-028",kp:"Java·流程控制",type:"judge",stem:"while 先判断条件再执行循环体；do-while 先执行一次循环体再判断条件。",options:["正确","错误"],answer:[0],analysis:"while 可能一次都不执行；do-while 的循环体至少执行一次。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-029",kp:"Java·流程控制",type:"blank",stem:"for (int i = 1; i <= 5; i++) 的循环体执行______次；在循环中，______语句用于跳过本次循环、继续下一次判断。",options:null,answer:["5","continue"],analysis:"i 的取值为 1、2、3、4、5，共执行 5 次；continue 跳过本次循环剩余语句，进入下一次循环判断。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-030",kp:"Java·流程控制",type:"short",stem:"写出下列程序的输出结果。\nint[] a = {3, 6, 9, 12};\nint s = 0;\nfor (int x : a) {\n    if (x == 6) continue;\n    if (x > 10) break;\n    s += x;\n}\nSystem.out.println(s);",options:null,answer:"参考答案：12\n解析：x = 3 时 s = 3；x = 6 时 continue，跳过；x = 9 时 s = 3 + 9 = 12；x = 12 时大于 10，执行 break 结束循环，最后输出 12。",analysis:"x = 3 时 s = 3；x = 6 时 continue，跳过；x = 9 时 s = 3 + 9 = 12；x = 12 时大于 10，执行 break 结束循环，最后输出 12。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-031",kp:"Java·类与对象",type:"single",stem:"下列关于编程语言发展阶段和 Java 的说法，正确的是（    ）",options:["机器语言、汇编语言属于面向对象语言","Java 属于面向对象编程语言","面向过程语言以类和对象为核心","Java 只能采用面向过程方式编程"],answer:[1],analysis:"机器语言和汇编语言面向机器，面向过程语言以过程或函数为中心；Java 属于面向对象编程语言，以类和对象为核心。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-032",kp:"Java·类与对象",type:"single",stem:"下列关于类、对象和对象组合的叙述，正确的是（    ）",options:["对象是模板，类是对象创建的实例","一个类中可以把另一个类的对象作为成员变量，这种复用方式称为对象的组合","一个类只能创建一个对象","类的 UML 图用圆形表示"],answer:[1],analysis:"类是模板，对象是类创建出来的实例，一个类可以创建多个对象；类的 UML 图通常用矩形表示；在一个类中把另一个类的对象作为成员变量，就是对象的组合。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-033",kp:"Java·构造方法与重载",type:"single",stem:"下列关于构造方法和对象创建的叙述，正确的是（    ）",options:["构造方法必须写返回值类型 void","构造方法名必须与类名相同，用 new 创建对象时自动调用","一个类只能有一个构造方法","对象的引用和对象实体是同一个东西"],answer:[1],analysis:"构造方法名与类名相同，没有返回值类型，void 也不能写；构造方法可以重载；对象引用是保存对象地址的变量，对象实体是真正创建在内存中的对象。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-034",kp:"Java·类与对象",type:"single",stem:"关于方法参数，下列说法正确的是（    ）",options:["基本类型参数传递的是地址，方法内修改形参会改变实参","引用类型参数传递的是对象引用，可以通过形参修改对象的成员变量","void f(int... a) 只能接收一个 int 参数","Java 中参数只能传值，所以引用类型参数不能修改对象内容"],answer:[1],analysis:"Java 的参数都是传值：基本类型复制数据值，引用类型复制的是对象引用。通过引用形参可以修改对象成员；int... 是可变参数，可以接收 0 个或多个 int 参数。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-035",kp:"Java·构造方法与重载",type:"single",stem:"下列关于方法重载和 this 的说法，正确的是（    ）",options:["只有返回值类型不同的两个方法可以构成重载","this 表示当前对象，可用于区分同名的成员变量和局部变量","this 可以直接在 static 方法中使用","重载方法的参数列表必须完全相同"],answer:[1],analysis:"方法重载要求方法名相同、参数列表不同，与返回值类型无关；this 表示当前对象，可以在构造方法和实例方法中使用，但 static 方法中不能直接使用 this。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-036",kp:"Java·类与对象",type:"single",stem:"下列关于包、import 和访问权限的说法，正确的是（    ）",options:["private 成员可以被同一包中的其他类访问","import 语句可以引入类库中的类或自定义包中的类","protected 成员只能在本类中访问","同一个包中的类必须写 import 才能互相使用"],answer:[1],analysis:"private 只能在本类中访问；protected 可以被同一包中的类和不同包中的子类访问；同一个包中的类可以直接访问，不需要 import。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-037",kp:"Java·类与对象",type:"judge",stem:"static 成员属于类，可以用类名访问；static 方法不能直接访问实例变量，也不能直接使用 this。",options:["正确","错误"],answer:[0],analysis:"类变量和类方法属于类，可以通过类名调用；实例成员属于对象，static 方法中没有具体的当前对象，因此不能直接访问实例变量或 this。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-038",kp:"Java·类与对象",type:"judge",stem:"执行 Student[] s = new Student[3]; 后，数组中的每个元素默认都是 null，需要再分别用 new 创建对象后才能访问其成员。",options:["正确","错误"],answer:[0],analysis:"new Student[3] 只创建了长度为 3 的数组，数组元素是 Student 引用，默认值为 null；要访问每个学生的成员，需要先创建对应的 Student 对象。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-039",kp:"Java·类与对象",type:"blank",stem:"int 对应的包装类是______；Java 10 起可用关键字______声明局部变量并由编译器推断类型；用______命令把类文件打包成 jar 文件；用______命令根据文档注释生成 API 文档。",options:null,answer:["Integer","var","jar","javadoc"],analysis:"基本类型 int 对应包装类 Integer；var 只能用于局部变量类型推断；jar 命令用于打包；javadoc 根据源码中的文档注释生成 API 文档。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-040",kp:"Java·类与对象",type:"short",stem:"写出下列程序的输出结果。\nclass Data { int x; }\n\npublic class E {\n    static void change(int m, Data d) {\n        m = 100;\n        d.x = 100;\n    }\n\n    public static void main(String[] args) {\n        int a = 1;\n        Data data = new Data();\n        data.x = 1;\n        change(a, data);\n        System.out.println(a + \",\" + data.x);\n    }\n}",options:null,answer:"参考答案：1,100\n解析：基本类型 a 传给形参 m 时复制了值，方法内把 m 改为 100 不影响 a；引用类型 data 传给形参 d 时复制了对象引用，d.x = 100 会修改同一个 Data 对象，因此输出 1,100。",analysis:"基本类型 a 传给形参 m 时复制了值，方法内把 m 改为 100 不影响 a；引用类型 data 传给形参 d 时复制了对象引用，d.x = 100 会修改同一个 Data 对象，因此输出 1,100。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-041",kp:"Java·继承与多态",type:"single",stem:"下列关于 Java 继承的叙述，正确的是（    ）",options:["Java 的类只能有一个直接父类","子类可以继承父类的构造方法","子类可以继承父类的 private 成员","一个类不能继承 Object 类"],answer:[0],analysis:"Java 的类只支持单继承，一个类最多有一个直接父类；构造方法不能被继承；private 成员不能被直接继承访问；Object 是所有类的根类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-042",kp:"Java·继承与多态",type:"single",stem:"父类中的 protected 成员，可以被下列哪一项访问（    ）",options:["同一包中的类和不同包中的子类","任何包中的任意类","只有父类本身","不同包中的非子类"],answer:[0],analysis:"protected 成员可以被同一包中的类访问，也可以被不同包中的子类访问；不同包中的非子类不能访问。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-043",kp:"Java·继承与多态",type:"single",stem:"子类中定义了与父类同名的成员变量时，下列说法正确的是（    ）",options:["父类的同名变量会被删除","子类对象默认访问子类中定义的变量，可用 super 访问父类被隐藏的变量","程序一定编译错误","子类和父类的同名变量是同一个变量"],answer:[1],analysis:"子类定义与父类同名的成员变量会隐藏父类成员变量，而不是删除；子类对象默认访问子类变量，使用 super.变量名 可以访问父类被隐藏的变量。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-044",kp:"Java·继承与多态",type:"single",stem:"关于方法重写，下列说法正确的是（    ）",options:["方法名可以不同","参数列表必须相同，访问权限不能比父类更严格","返回值类型必须完全一样，且只能是 void","重写方法可以比父类方法访问权限更小"],answer:[1],analysis:"重写要求方法名和参数列表相同，返回值类型兼容，访问权限不能比父类更严格；返回值类型不必只能是 void。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-045",kp:"Java·继承与多态",type:"single",stem:"父类只有构造方法 Animal(int age)，子类构造方法的第一条语句应写（    ）",options:["this()","super()","super(age)","不写任何调用"],answer:[2],analysis:"子类构造方法必须先调用父类构造方法；父类没有无参构造方法时，必须用 super(参数) 调用父类带参构造方法。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-046",kp:"Java·final与抽象类",type:"single",stem:"下列关于 final 和 abstract 的叙述，正确的是（    ）",options:["final 类可以被继承","abstract 类不能实例化，但可以包含非抽象方法","final 方法可以被子类重写","abstract 方法必须有方法体"],answer:[1],analysis:"final 类不能被继承，final 方法不能被重写；abstract 类不能实例化，但可以有成员变量、构造方法和非抽象方法；abstract 方法没有方法体。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-047",kp:"Java·继承与多态",type:"judge",stem:"子类对象也是父类类型，因此 d instanceof Animal 的结果为 true；上转型对象不能直接调用子类新增的方法。",options:["正确","错误"],answer:[0],analysis:"子类对象同时具有父类类型，所以 instanceof 父类为 true；用父类引用指向子类对象后，只能调用父类中声明的方法，不能直接调用子类新增的方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-048",kp:"Java·继承与多态",type:"judge",stem:"面向抽象编程和开闭原则都提倡通过抽象类型编程，使程序对扩展开放、对修改关闭。",options:["正确","错误"],answer:[0],analysis:"面向抽象编程通过抽象类或接口来编程，降低对具体类的依赖；开闭原则要求功能扩展时尽量不修改原有代码，只增加新的子类或实现类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-049",kp:"Java·继承与多态",type:"blank",stem:"class Dog ______ Animal 表示 Dog 继承 Animal；判断对象是否属于某类及其子类应使用______运算符；Animal a = new Dog(); 中的 a 称为______对象。",options:null,answer:["extends","instanceof","上转型"],analysis:"类继承使用 extends；instanceof 用于判断对象与类的关系；父类引用指向子类对象称为上转型对象。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-050",kp:"Java·继承与多态",type:"short",stem:"写出程序的输出结果；若在 main 方法中再写 a.onlyB(); 会怎样？\nclass A {\n    void show() { System.out.println(\"A\"); }\n}\nclass B extends A {\n    void show() { System.out.println(\"B\"); }\n    void onlyB() { System.out.println(\"only B\"); }\n}\npublic class Test {\n    public static void main(String[] args) {\n        A a = new B();\n        a.show();\n    }\n}",options:null,answer:"参考答案：输出 B；a.onlyB() 会编译错误，因为上转型对象不能直接调用子类新增的方法。\n解析：A a = new B(); 是上转型对象，调用被 B 重写的 show() 方法，执行 B 中的 show，输出 B；onlyB() 是 B 新增的方法，父类引用 a 看不到。",analysis:"A a = new B(); 是上转型对象，调用被 B 重写的 show() 方法，执行 B 中的 show，输出 B；onlyB() 是 B 新增的方法，父类引用 a 看不到。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-051",kp:"Java·接口",type:"single",stem:"下列关于接口的叙述，正确的是（    ）",options:["接口中的成员变量默认是 public static final，必须赋初值","接口可以直接用 new 创建对象","接口中的抽象方法可以有方法体","一个接口只能被一个类实现"],answer:[0],analysis:"接口中的成员变量默认是 public static final 常量，必须初始化；接口不能直接实例化；接口中的抽象方法没有方法体；一个接口可以被多个类实现。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-052",kp:"Java·接口",type:"single",stem:"关于类实现接口，下列说法正确的是（    ）",options:["非抽象类必须实现接口中的所有抽象方法","实现接口方法时可以省略 public","一个类只能实现一个接口","接口中的常量可以在实现类中重新赋值"],answer:[0],analysis:"非抽象类实现接口时必须实现全部抽象方法；接口方法默认是 public abstract，实现时不能用更小的访问权限；一个类可以实现多个接口；接口常量不能重新赋值。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-053",kp:"Java·接口",type:"single",stem:"下列关于接口继承和实现的叙述，错误的是（    ）",options:["接口之间可以用 extends 继承多个接口","一个类可以实现多个接口","接口可以继承多个类","接口的 UML 图中通常在接口名上方标有 <<interface>>"],answer:[2],analysis:"接口之间可以多继承，一个类也可以实现多个接口；接口只能继承接口，不能继承类；UML 图中接口通常用带 <<interface>> 标记的矩形表示。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-054",kp:"Java·接口",type:"single",stem:"若 interface I { void f(); }，class A implements I { public void f() { System.out.println(\"A\"); } }，执行 I x = new A(); x.f(); 输出（    ）",options:["A","I","编译错误","null"],answer:[0],analysis:"接口引用 x 指向实现类 A 的对象，调用 x.f() 时执行 A 中实现的 f() 方法，输出 A，这就是接口回调与接口多态。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-055",kp:"Java·接口",type:"single",stem:"下列 Lambda 表达式书写正确的是（    ）",options:["(int a, int b) -> a + b","a, b -> a + b","(a, b) => a + b","-> a + b"],answer:[0],analysis:"Lambda 的基本格式是“(参数列表) -> 表达式或语句块”；参数类型要么都写，要么都省略；B 缺少括号，C 使用了错误的 =>，D 缺少参数列表。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-056",kp:"Java·接口",type:"single",stem:"方法 void show(Animal a) 中的参数 a 可以接收（    ）",options:["任何实现 Animal 接口的类的对象","只能 Animal 接口本身","只能 String 对象","任何与 Animal 无关的类的对象"],answer:[0],analysis:"接口类型可以作为方法参数，实际传入的可以是任何实现该接口的类的对象，方法内部通过接口调用其方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-057",kp:"Java·接口",type:"judge",stem:"接口不能直接实例化；接口引用可以指向实现该接口的类的对象。",options:["正确","错误"],answer:[0],analysis:"接口没有构造方法，不能 new 接口本身；但可以声明接口引用，让它指向实现类的对象，从而调用实现类中的方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-058",kp:"Java·接口",type:"judge",stem:"抽象类可以有构造方法、成员变量和普通方法；接口中的变量默认是 public static final 常量。",options:["正确","错误"],answer:[0],analysis:"抽象类可以有构造方法、成员变量、普通方法和抽象方法；接口中的变量默认是 public static final 常量。面向接口编程可以降低耦合，符合开闭原则。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-059",kp:"Java·接口",type:"blank",stem:"定义接口使用关键字______；类实现接口使用关键字______；实现接口方法时必须使用______访问权限。",options:null,answer:["interface","implements","public"],analysis:"interface 用于定义接口，implements 用于类实现接口；接口中的方法默认是 public abstract，实现类中必须用 public 修饰。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-060",kp:"Java·接口",type:"short",stem:"写出下列程序的输出结果。\ninterface Animal { void run(); }\nclass Bird implements Animal {\n    public void run() { System.out.println(\"飞\"); }\n}\nclass Fish implements Animal {\n    public void run() { System.out.println(\"游\"); }\n}\npublic class E {\n    public static void main(String[] args) {\n        Animal a = new Bird();\n        Animal b = new Fish();\n        a.run();\n        b.run();\n    }\n}",options:null,answer:"参考答案：第一行输出“飞”，第二行输出“游”。\n解析：接口引用 a 和 b 分别指向 Bird 和 Fish 对象，调用 run() 时执行各自实现的方法，体现接口多态。",analysis:"接口引用 a 和 b 分别指向 Bird 和 Fish 对象，调用 run() 时执行各自实现的方法，体现接口多态。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-061",kp:"Java·异常处理",type:"single",stem:"下列关于内部类的叙述，正确的是（    ）",options:["内部类是定义在另一个类中的类","匿名类不属于内部类","内部类不能访问外部类的成员","内部类必须用 static 修饰"],answer:[0],analysis:"内部类是定义在另一个类中的类；匿名类是一种特殊的内部类；内部类可以访问外部类的成员；内部类不一定要用 static 修饰。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-062",kp:"Java·异常处理",type:"single",stem:"关于匿名类，下列说法正确的是（    ）",options:["匿名类可以在创建对象的同时继承一个类或实现一个接口","匿名类必须写类名","匿名类不能重写父类或接口中的方法","匿名类只能继承具体类，不能实现接口"],answer:[0],analysis:"匿名类没有类名，常在 new 的同时写出类体，可以继承一个类或实现一个接口，并重写其中的方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-063",kp:"Java·异常处理",type:"single",stem:"下列可以用 Lambda 表达式简化的是（    ）",options:["只含一个抽象方法的接口的匿名类实现","含多个抽象方法的接口的匿名类","所有普通类","只有成员变量的类"],answer:[0],analysis:"只有一个抽象方法的接口称为函数接口，可以用 Lambda 表达式代替它的匿名类实现；含多个抽象方法的接口不能直接用 Lambda 实现。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-064",kp:"Java·异常处理",type:"single",stem:"Throwable 的两个直接子类是（    ）",options:["Error 和 Exception","IOException 和 RuntimeException","Exception 和 Thread","Error 和 Thread"],answer:[0],analysis:"Throwable 下面主要分为 Error（错误）和 Exception（异常）两类；IOException、RuntimeException 都是 Exception 的子类。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-065",kp:"Java·final与抽象类",type:"single",stem:"finally 块的特点是（    ）",options:["只有没有异常时才执行","只有发生异常时才执行","通常一定会执行","永远不执行"],answer:[2],analysis:"无论 try 中是否发生异常，finally 块通常都会执行，常用于关闭文件、释放资源等收尾操作。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-066",kp:"Java·异常处理",type:"single",stem:"自定义异常类通常应继承（    ）",options:["Object","Exception","Thread","String"],answer:[1],analysis:"自定义异常类通常继承 Exception（或 RuntimeException），再在构造方法中保存异常信息。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-067",kp:"Java·异常处理",type:"judge",stem:"throw 用于在方法体内抛出一个异常对象；throws 写在方法声明处，用来声明该方法可能抛出的异常。",options:["正确","错误"],answer:[0],analysis:"throw 后面跟异常对象，表示真正抛出异常；throws 后面跟异常类名，表示把异常交给调用者处理。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-068",kp:"Java·异常处理",type:"judge",stem:"assert 是 Java 的断言关键字，常用于程序调试；断言失败会抛出 AssertionError。",options:["正确","错误"],answer:[0],analysis:"assert 用于检查程序中的断言条件，常用于调试；条件不成立时会抛出 AssertionError。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-069",kp:"Java·异常处理",type:"blank",stem:"补全代码：class BankException ______ Exception { }；捕获异常使用 try { ... } ______ (BankException e) { ... }。",options:null,answer:["extends","catch"],analysis:"自定义异常类用 extends 继承 Exception；catch 块用于捕获并处理指定类型的异常。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-070",kp:"Java·final与抽象类",type:"short",stem:"写出下列程序的输出结果。\npublic class E {\n    public static void main(String[] args) {\n        try {\n            int[] a = new int[2];\n            a[2] = 5;\n            System.out.println(\"A\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"B\");\n        } finally {\n            System.out.println(\"C\");\n        }\n    }\n}",options:null,answer:"参考答案：先输出 B，再输出 C。\n解析：数组长度为 2，访问 a[2] 发生 ArrayIndexOutOfBoundsException，try 中后面的输出 A 被跳过；catch 捕获异常并输出 B；finally 最后执行，输出 C。",analysis:"数组长度为 2，访问 a[2] 发生 ArrayIndexOutOfBoundsException，try 中后面的输出 A 被跳过；catch 捕获异常并输出 B；finally 最后执行，输出 C。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-071",kp:"Java·Swing与事件处理",type:"single",stem:"下列 Swing 类中，常用来创建窗口的是（    ）",options:["JFrame","JButton","JLabel","JTextField"],answer:[0],analysis:"JFrame 是窗口类；JButton 是按钮，JLabel 是标签，JTextField 是文本框。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-072",kp:"Java·Swing与事件处理",type:"single",stem:"Swing 中菜单条、菜单、菜单项对应的组件依次是（    ）",options:["JMenuBar、JMenu、JMenuItem","JMenu、JMenuBar、JMenuItem","JMenuItem、JMenu、JMenuBar","JTabbedPane、JMenu、JButton"],answer:[0],analysis:"菜单条是 JMenuBar，菜单是 JMenu，菜单项是 JMenuItem；菜单条中可以放菜单，菜单中可以放菜单项。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-073",kp:"Java·Swing与事件处理",type:"single",stem:"下列 Swing 组件中，属于常用容器的是（    ）",options:["JButton","JLabel","JPanel","JTextField"],answer:[2],analysis:"JPanel 是常用容器，可以在其中添加其他组件，并使用布局管理器排列组件；JButton、JLabel、JTextField 是常用组件。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-074",kp:"Java·Swing与事件处理",type:"single",stem:"要响应 JButton 的点击动作，通常应注册的监听器是（    ）",options:["ActionListener","KeyListener","WindowListener","MouseListener"],answer:[0],analysis:"按钮点击产生 ActionEvent，通常实现 ActionListener 接口并调用 addActionListener 注册监听器。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-075",kp:"Java·Swing与事件处理",type:"single",stem:"当文本框中的内容发生改变时，会触发的事件是（    ）",options:["DocumentEvent","ActionEvent","ItemEvent","WindowEvent"],answer:[0],analysis:"文本框内容改变会触发 DocumentEvent，由 DocumentListener 处理；ActionEvent 是动作事件，ItemEvent 是选择项事件，WindowEvent 是窗口事件。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-076",kp:"Java·Swing与事件处理",type:"single",stem:"下列事件与监听器接口对应错误的是（    ）",options:["KeyEvent—KeyListener","WindowEvent—WindowListener","ItemEvent—ItemListener","MouseEvent—ActionListener"],answer:[3],analysis:"MouseEvent 应使用 MouseListener 或 MouseMotionListener，ActionListener 用来处理 ActionEvent；KeyEvent、WindowEvent、ItemEvent 分别对应 KeyListener、WindowListener、ItemListener。FocusEvent 对应 FocusListener。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-077",kp:"Java·Swing与事件处理",type:"judge",stem:"JFrame 创建的窗口默认不可见，通常需要调用 setVisible(true) 才能显示；一个程序可以创建多个窗口。",options:["正确","错误"],answer:[0],analysis:"JFrame 默认不可见；setTitle 设置标题，setSize 设置大小，setVisible(true) 显示窗口；一个 Java 程序可以创建多个窗口。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-078",kp:"Java·Swing与事件处理",type:"judge",stem:"可以用匿名类或 Lambda 表达式实现只含一个抽象方法的事件监听器接口，从而简化事件处理代码。",options:["正确","错误"],answer:[0],analysis:"事件监听器接口通常只有一个抽象方法，如 ActionListener 的 actionPerformed，因此可以用匿名类或 Lambda 表达式实现。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-079",kp:"Java·Swing与事件处理",type:"blank",stem:"Swing 中常用的消息对话框类是______；MVC 中的 C 表示______；显示树形结构和表格的组件分别是 JTree 和______；给按钮设置键盘助记键可用______方法。",options:null,answer:["JOptionPane","控制器（Controller）","JTable","setMnemonic"],analysis:"JOptionPane 提供消息、输入、确认等标准对话框；MVC 表示模型、视图、控制器；JTree 和 JTable 分别显示树形结构和表格；setMnemonic 可以给按钮设置键盘助记键。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-080",kp:"Java·Swing与事件处理",type:"short",stem:"写出下列程序运行后输出什么。\nimport javax.swing.*;\nimport java.awt.event.*;\n\npublic class E {\n    public static void main(String[] args) {\n        JButton btn = new JButton(\"确定\");\n        btn.addActionListener(new ActionListener() {\n            public void actionPerformed(ActionEvent e) {\n                System.out.println(\"clicked\");\n            }\n        });\n        btn.doClick();\n    }\n}",options:null,answer:"参考答案：clicked\n解析：代码用匿名类实现 ActionListener，并注册到按钮上；doClick() 模拟点击按钮，触发 actionPerformed，输出 clicked。",analysis:"代码用匿名类实现 ActionListener，并注册到按钮上；doClick() 模拟点击按钮，触发 actionPerformed，输出 clicked。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-081",kp:"Java·输入输出流",type:"single",stem:"语句 File f = new File(\"a.txt\"); 的作用是（    ）",options:["立即在磁盘上创建 a.txt","只创建 File 对象表示路径，不一定会创建文件","删除 a.txt","打开文件输入流"],answer:[1],analysis:"new File(...) 只是在程序中创建 File 对象，表示一个文件或目录路径；真正创建文件需要调用 createNewFile() 或使用输出流。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-082",kp:"Java·输入输出流",type:"single",stem:"读取文件时，按字节读取应使用（    ）",options:["FileReader","FileInputStream","BufferedReader","Scanner"],answer:[1],analysis:"FileInputStream 是文件字节输入流，按字节读取；FileReader 和 BufferedReader 是字符流，Scanner 用于文本解析。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-083",kp:"Java·输入输出流",type:"single",stem:"要以追加方式打开文件输出流，正确的写法是（    ）",options:["new FileOutputStream(\"a.txt\")","new FileOutputStream(\"a.txt\", true)","new FileInputStream(\"a.txt\")","new FileWriter(\"a.txt\")"],answer:[1],analysis:"FileOutputStream 的第二个参数为 true 时表示追加写入，不会清空原有内容；不写或写 false 会覆盖原文件。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-084",kp:"Java·输入输出流",type:"single",stem:"读取文本文件时，按字符读取应使用（    ）",options:["FileInputStream","FileReader","FileOutputStream","RandomAccessFile"],answer:[1],analysis:"FileReader 是字符输入流，适合按字符读取文本文件；FileInputStream 按字节读取。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-085",kp:"Java·输入输出流",type:"single",stem:"BufferedWriter 通常可以包装下列哪一个流（    ）",options:["FileWriter","FileReader","FileInputStream","FileOutputStream"],answer:[0],analysis:"BufferedWriter 是缓冲字符输出流，通常包装 FileWriter 等字符输出流；BufferedReader 则包装 Reader 类的字符输入流。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-086",kp:"Java·输入输出流",type:"single",stem:"既能读又能写，并且可以在文件任意位置定位的流类是（    ）",options:["RandomAccessFile","FileReader","BufferedWriter","Scanner"],answer:[0],analysis:"RandomAccessFile 可以同时对文件读写，并通过 seek() 方法定位到文件中的任意位置。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-087",kp:"Java·输入输出流",type:"judge",stem:"数组流可以把数组作为数据源或目的地；数据流可以按基本数据类型读写数据；对象流可以读写对象。",options:["正确","错误"],answer:[0],analysis:"ByteArrayInputStream/ByteArrayOutputStream 等是数组流；DataInputStream/DataOutputStream 可按基本类型读写；ObjectInputStream/ObjectOutputStream 用于读写对象。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-088",kp:"Java·输入输出流",type:"judge",stem:"对象序列化要求类实现 Serializable 接口；使用 Scanner 可以解析文件中的数据；使用 ImageIO 可以读写图像文件。",options:["正确","错误"],answer:[0],analysis:"对象序列化要求类实现 Serializable 接口；Scanner 可以从文件读取并解析数据；ImageIO 提供读写图像的方法。对象克隆通常使用 Cloneable 接口和 clone() 方法。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-089",kp:"Java·输入输出流",type:"blank",stem:"文件锁可以用 FileChannel 的______方法获得；带进度条的输入流可以显示读取进度；Swing 中常用______类弹出文件选择对话框。",options:null,answer:["lock()（或 tryLock()）","JFileChooser"],analysis:"FileChannel 的 lock() 或 tryLock() 可以对文件加锁；ProgressMonitorInputStream 是带进度条的输入流；JFileChooser 是常用的文件选择对话框组件。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-090",kp:"Java·输入输出流",type:"short",stem:"若 a.txt 原内容为 Hello，阅读程序，写出运行后 a.txt 中的内容。\nimport java.io.*;\n\npublic class E {\n    public static void main(String[] args) throws IOException {\n        FileWriter out = new FileWriter(\"a.txt\", true);\n        out.write(\"Java\");\n        out.close();\n    }\n}",options:null,answer:"参考答案：HelloJava\n解析：FileWriter 的第二个参数为 true，表示以追加方式打开文件，不清空原有内容；原内容 Hello 后面写入 Java，所以文件中是 HelloJava。",analysis:"FileWriter 的第二个参数为 true，表示以追加方式打开文件，不清空原有内容；原内容 Hello 后面写入 Java，所以文件中是 HelloJava。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-091",kp:"Java·线程与同步",type:"single",stem:"下列关于线程的叙述中，正确的是（    ）",options:["一个进程只能有一个线程","main 方法运行在主线程中","线程对象一 new 就立即运行","线程结束后可以再次调用 start() 重新运行"],answer:[1],analysis:"一个进程可以包含多个线程；Java 程序启动时，main 方法在主线程中执行；新建的线程要调用 start() 才进入就绪状态，获得 CPU 后才运行；线程结束后不能再次 start()。线程生命周期中通常包含新建、就绪、运行、阻塞、死亡等状态。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-092",kp:"Java·线程与同步",type:"single",stem:"Java 中创建线程的两种基本方式是（    ）",options:["继承 Thread 类，或实现 Runnable 接口","继承 Runnable 接口，或实现 Thread 类","只能继承 Thread 类","只能实现 Runnable 接口"],answer:[0],analysis:"一种方式是继承 Thread 类并重写 run()；另一种方式是实现 Runnable 接口并重写 run()，再交给 Thread 启动。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-093",kp:"Java·线程与同步",type:"single",stem:"已知 Thread t = new Thread(target);，要让线程开始执行，应调用（    ）",options:["t.run()","t.start()","t.sleep()","target.start()"],answer:[1],analysis:"t.start() 才会启动新线程，由 JVM 安排执行 run()；t.run() 只是普通方法调用，不会创建新线程。",difficulty:2,tag:"1-10章基础练习"},
  {id:"javach110-094",kp:"Java·线程与同步",type:"single",stem:"下列关于线程优先级和线程同步的说法，正确的是（    ）",options:["线程默认优先级是 1","线程优先级范围是 0～10","线程默认优先级是 5","两个线程可以同时进入同一个 synchronized 方法"],answer:[2],analysis:"线程优先级范围是 1～10，默认是 5；synchronized 方法使用对象锁，同一对象的同步方法同一时间只能有一个线程进入，其他线程需要等待。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-095",kp:"Java·线程与同步",type:"judge",stem:"新建的线程对象如果不调用 start() 方法，就不会获得 CPU 资源开始运行。",options:["正确","错误"],answer:[0],analysis:"线程对象创建后处于新建状态，不调用 start() 不会进入就绪状态，也就不会获得 CPU 运行。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-096",kp:"Java·线程与同步",type:"judge",stem:"两个线程调用同一个对象的同一个 synchronized 方法时，一个线程进入后，另一个线程必须等待。",options:["正确","错误"],answer:[0],analysis:"同一个对象的 synchronized 方法使用同一个对象锁，一个线程持有锁时，另一个线程必须等待锁释放。",difficulty:1,tag:"1-10章基础练习"},
  {id:"javach110-097",kp:"Java·线程与同步",type:"short",stem:"补全代码，使子线程 speakElephant 输出 30 句“大象”，主线程输出 15 句“主人”。\npublic class App2 {\n    public static void main(String[] args) {\n        Thread speakElephant;\n        ElephantTarget elephant;\n        elephant = new ElephantTarget();\n        speakElephant = ____________;   // 创建线程，目标对象是 elephant\n        ____________;                   // 启动线程\n        for (int i = 1; i <= 15; i++) {\n            System.out.print(\"主人\" + i + \"  \");\n        }\n    }\n}\nclass ____________ {                  // 实现 Runnable 接口\n    ____________ {                    // 线程要执行的方法\n        for (int i = 1; i <= 30; i++) {\n            System.out.print(\"大象\" + i + \"  \");\n        }\n    }\n}",options:null,answer:"参考答案：new Thread(elephant)；speakElephant.start()；ElephantTarget implements Runnable；public void run()\n解析：把实现 Runnable 接口的 elephant 作为目标对象传给 Thread 构造方法，得到线程对象；调用 start() 启动新线程；ElephantTarget 类实现 Runnable 接口，并重写 public void run()。",analysis:"把实现 Runnable 接口的 elephant 作为目标对象传给 Thread 构造方法，得到线程对象；调用 start() 启动新线程；ElephantTarget 类实现 Runnable 接口，并重写 public void run()。",difficulty:3,tag:"1-10章基础练习"},
  {id:"javach110-098",kp:"Java·线程与同步",type:"short",stem:"程序输出什么？真正执行代码的线程共有几个？\npublic class E {\n    public static void main(String[] args) {\n        Target target = new Target();\n        Thread thread = new Thread(target);\n        target.run();\n    }\n}\nclass Target implements Runnable {\n    public void run() {\n        System.out.println(\"ok\");\n    }\n}",options:null,answer:"参考答案：输出 ok；只有主线程 1 个线程。\n解析：代码只创建了 Thread 对象 thread，没有调用 thread.start()，所以没有启动新线程；target.run() 只是主线程中一次普通方法调用，因此程序只有主线程，输出 ok。",analysis:"代码只创建了 Thread 对象 thread，没有调用 thread.start()，所以没有启动新线程；target.run() 只是主线程中一次普通方法调用，因此程序只有主线程，输出 ok。",difficulty:3,tag:"1-10章基础练习"},
  /* ==== Java 第1~6章分知识点基础练习（105 题）开始 ==== */
  /* ==== Java 第1~6章分知识点基础练习 结束 ==== */
  /* ==== 数据结构 · 阶段测试二（32 题）开始 ==== */
  {id: "ds2-001", kp: "DS·图的基本概念与连通性", type: "single", stem: "n 个顶点的强连通图中至少含有（　　）。", options: ["n 条有向边", "n(n-1)/2 条有向边", "n(n-1) 条有向边", "n-1 条有向边"], answer: [0], analysis: "强连通图中任意两顶点间互相可达，最少构成一条包含全部 n 个顶点的有向环，故至少 n 条有向边。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-002", kp: "DS·哈夫曼树与带权路径长度", type: "single", stem: "权值为 3，8，6，2，5 的叶子结点生成一棵哈夫曼树，它的带权路径长度为（　　）。", options: ["24", "53", "48", "72"], answer: [1], analysis: "哈夫曼合并：2+3=5，5+5=10，6+8=14，10+14=24；WPL=5+10+14+24=53。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-003", kp: "DS·二叉树性质", type: "single", stem: "若一棵二叉树具有 10 个度为 2 的结点，5 个度为 1 的结点，则度为 0 的结点个数是（　　）。", options: ["11", "15", "不确定", "9"], answer: [0], analysis: "任意二叉树恒有 n0 = n2 + 1，与度为 1 的结点数无关，故 n0 = 10 + 1 = 11。（注：考试平台标注答案为 C「不确定」，但按二叉树基本性质应为 A，此处按学科原理录入。）", difficulty: 2, flag: "疑似有误：答案或题干可能有误，请核对原卷", tag: "数据结构阶段测试二"},
  {id: "ds2-004", kp: "DS·二叉树遍历", type: "single", stem: "在一棵二叉树的前序周游、后序周游、中序周游所产生的序列中，所有叶结点的先后顺序（　　）。", options: ["后序与对称序相同", "前序和对称序相同", "都不相同", "完全相同"], answer: [3], analysis: "三种遍历都是先左子树后右子树，叶结点没有子树，故其相对先后顺序在三种遍历中完全相同。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-005", kp: "DS·数据结构基本概念", type: "single", stem: "一个算法应该是（　　）。", options: ["问题求解步骤的描述", "A 和 C", "要满足五个基本特性", "程序"], answer: [0], analysis: "算法是对特定问题求解步骤的一种描述，是指令的有限序列。（平台标注答案为 A；算法还需满足五个特性，但本题按平台给定答案录入。）", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-006", kp: "DS·二叉树遍历", type: "single", stem: "二叉树后序为 f,d,b,e,c,a，则其先序是（　　）。", options: ["acebdf", "cabefd", "aedfbc", "dfebac"], answer: [0], analysis: "后序末位 a 为根，先序首位 a；由后序 f d b e c 与前序匹配可还原出树：a 的右孩子 c，c 的左孩子 e，e 的左孩子 b，b 的左孩子 d，d 的左孩子 f，先序为 a c e b d f。", difficulty: 2, flag: "疑似有误：答案或题干可能有误，请核对原卷", tag: "数据结构阶段测试二"},
  {id: "ds2-007", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "在双向循环链表中，在 p 指针所指向的结点前插入一个指针 q 所指向的新结点，其修改指针的操作是（　　）。注：双向链表的结点结构为 (llink, data, rlink)。", options: ["p.llink:=q; p.llink.rlink:=q; q.rlink:=p; q.llink:=p.llink;", "q.llink:=p.llink; q.rlink:=p; p.llink:=q; p.llink:=q;", "p.llink:=q; q.rlink:=p; p.llink.rlink:=q; q.llink:=q;", "q.rlink:=p; q.llink:=p.llink; p.llink.rlink:=q; p.llink:=q;"], answer: [3], analysis: "在 p 前插 q：先令 q.rlink=p、q.llink=p.llink，再令原前驱的 rlink 指向 q（p.llink.rlink:=q），最后 p.llink:=q，顺序不能颠倒，故选 D。", difficulty: 3, tag: "数据结构阶段测试二"},
  {id: "ds2-008", kp: "DS·队列与循环队列", type: "single", stem: "最大容量为 n 的循环队列，队尾是 rear，队头是 front，则队空的条件是（　　）。", options: ["(rear+1) MOD n = front", "(rear-1) MOD n = front", "rear = front", "rear+1 = front"], answer: [2], analysis: "循环队列以牺牲一个存储单元区分队空队满，队空条件为 rear = front，队满为 (rear+1) MOD n = front。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-009", kp: "DS·栈与出栈序列", type: "single", stem: "有六个元素 6，5，4，3，2，1 的顺序进栈，问下列哪一个不是合法的出栈序列？（　　）", options: ["5 4 3 6 1 2", "2 3 4 1 5 6", "3 4 6 5 2 1", "4 5 3 1 2 6"], answer: [2], analysis: "若先出 3、4，则栈内自顶向下为 6、5，下一个只能先出 5，不可能直接出 6，故 C 不合法。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-010", kp: "DS·栈的应用（表达式求值）", type: "single", stem: "若算术表达式的中缀形式为 A+B*C-D/E，后缀形式为 ABC*+DE/-，其前缀形式为（　　）。", options: ["-A+B*C/DE", "-+*ABC/DE", "-+A*BC/DE", "-A+B*CD/E"], answer: [2], analysis: "中缀转前缀：先算 + 的左部 A 与右部 *BC 得 +A*BC，再算 - 的右部 /DE，最终为 -+A*BC/DE。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-011", kp: "DS·哈夫曼树与带权路径长度", type: "single", stem: "权值为 3，8，6，1，5 的叶子结点生成一棵哈夫曼树，它的带权路径长度为（　　）。", options: ["72", "48", "50", "24"], answer: [2], analysis: "哈夫曼合并：1+3=4，4+5=9，6+8=14，9+14=23；WPL=4+9+14+23=50。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-012", kp: "DS·图的邻接矩阵", type: "single", stem: "下列哪一种图的邻接矩阵是对称矩阵？（　　）", options: ["AOE 网", "有向图", "AOV 网", "无向图"], answer: [3], analysis: "无向图的边 (vi,vj) 与 (vj,vi) 等价，故邻接矩阵满足 a[i][j]=a[j][i]，必为对称矩阵。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-013", kp: "DS·AVL树与查找", type: "single", stem: "从一棵 AVL 树中查找一个元素时，其时间复杂度大致为（　　）。", options: ["O(1)", "O(n2)", "O(n)", "O(log2n)"], answer: [3], analysis: "AVL 树是高度平衡的二叉排序树，树高为 O(log2 n)，查找时间复杂度为 O(log2 n)。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-014", kp: "DS·二叉树遍历", type: "single", stem: "二叉树的先序遍历和中序遍历如下：先序遍历 EFHIGJK；中序遍历 HFIEJKG。该二叉树根的右子树的根是（　　）。", options: ["G", "E", "H", "F"], answer: [0], analysis: "先序首元素 E 为整树根；中序中 E 左侧 HFI 为左子树、右侧 JKG 为右子树。先序中对应右子树的三个结点为 G、J、K，其首元素 G 即右子树的根。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-015", kp: "DS·算法与时间复杂度", type: "single", stem: "程序段（伪代码）FOR i:=n-1 DOWNTO 1 DO FOR j:=1 TO i DO IF A[j]>A[j+1] THEN A[j] 与 A[j+1] 对换；其中 n 为正整数，则最后一行的语句频度在最坏情况下是（　　）。", options: ["O(n3)", "O(n)", "O(nlogn)", "O(n2)"], answer: [3], analysis: "外层 i 从 n-1 到 1，内层执行 i 次，总频度约 (n-1)n/2，最坏情况下为 O(n²)。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-016", kp: "DS·最小生成树", type: "single", stem: "关于最小生成树说法正确的是（　　）。", options: ["可以有环", "一定唯一", "连通分量大于 1", "总权值最小"], answer: [3], analysis: "最小生成树是连通带权图中总权值最小的生成树，无环且连通全部顶点；当边权有重复时最小生成树不一定唯一。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-017", kp: "DS·数据结构基本概念", type: "single", stem: "下面关于算法说法错误的是（　　）。", options: ["算法的可行性是指指令不能有二义性", "算法最终必须由计算机程序实现", "为解决某问题的算法同为该问题编写的程序含义是相同的", "以上几个都是错误的"], answer: [3], analysis: "A 混淆了「可行性」与「确定性」（无二义性是确定性）；B 算法可用自然语言等描述，不必由程序实现；C 算法与程序含义不同（程序不一定满足有穷性）。故 A/B/C 均错，选 D。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-018", kp: "DS·栈与出栈序列", type: "single", stem: "栈底至栈顶依次存放元素 a、b、c。在第四个元素 d 入栈前，栈中元素可以出栈，则出栈序列可能是（　　）。", options: ["dabc", "abcd", "cdab", "cbda"], answer: [3], analysis: "先出 c、b（栈内剩 a），再让 d 入栈，随后出 d、a，得 c b d a，即 cbda。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-019", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "在一个单链表 HL 中，若要在指针 q 所指结点的后面插入一个由指针 p 所指向的结点，则执行（　　）。", options: ["p.link:=q.link; q.link:=p;", "q.link:=p.link; p.link:=q;", "p.link:=q.link; q:=p;", "q.link:=p; p.link:=q.link;"], answer: [0], analysis: "在 q 后插入 p 须先令 p.link 指向 q 的原后继（p.link:=q.link），再令 q.link 指向 p（q.link:=p），顺序不能颠倒，否则丢失后继链。故选 A。（注：原 PDF 导出时 A、D 选项文本重复失真，此处按学科原理还原为 4 个不同操作，正确答案与平台标答 A 一致。）", difficulty: 3, flag: "疑似有误：答案或题干可能有误，请核对原卷", tag: "数据结构阶段测试二"},
  {id: "ds2-020", kp: "DS·二叉树性质", type: "single", stem: "在下述结论中，正确的是（　　）。①只有一个结点的二叉树的度为 0；②二叉树的度为 2；③二叉树的左右子树可任意交换；④深度为 K 的完全二叉树的结点个数小于或等于深度相同的满二叉树。", options: ["②④", "②③④", "①④", "①②③"], answer: [2], analysis: "①正确（单结点树无孩子，度为 0）；④正确（完全二叉树最多即同深度满二叉树）。②错误（二叉树度可为 0/1/2，不是恒为 2）；③错误（左右子树有序，不可任意交换）。故选①④。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-021", kp: "DS·二叉树性质", type: "blank", stem: "深度为 k 的完全二叉树至少有____个结点，至多有____个结点。", options: null, answer: ["2^(k-1)||2^（k-1）", "2^k-1||2^k－1||2^（k）-1"], analysis: "深度为 k 的完全二叉树最少时前 k-1 层满、第 k 层仅 1 个结点，共 2^(k-1) 个；最多即满二叉树，共 2^k-1 个。（注：考试平台标注答案为 (1) k (2) k^2-1，与完全二叉树性质不符，此处按学科原理录入。）", difficulty: 2, flag: "疑似有误：答案或题干可能有误，请核对原卷", tag: "数据结构阶段测试二"},
  {id: "ds2-022", kp: "DS·二叉树遍历", type: "blank", stem: "已知含有 8 个结点的一棵二叉树，按先序、中序、后序遍历后，部分结点序号待填（结合题图）：先根序遍历 2 3 5 6 7 8；中根序遍历 3 4 1 7 8 6；后根序遍历 4 2 8 6 5 1。按图中 6 个空位依次填入的结点序号为____、____、____、____、____、____。", options: null, answer: ["1", "4", "2", "5", "3", "7"], analysis: "结合先序/中序/后序序列与题图空缺位置，6 个空依次填 1、4、2、5、3、7（与平台正确答案一致）。", difficulty: 3, tag: "数据结构阶段测试二"},
  {id: "ds2-023", kp: "DS·算法与时间复杂度", type: "blank", stem: "下面程序段的时间复杂度为____。（n>1）sum=1; for (i=0; sum<n; i++) sum+=1;", options: null, answer: ["O(n)||O（n）"], analysis: "循环每执行一次 sum 增加 1，从 1 增长到 n 需约 n 次，故时间复杂度为 O(n)。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-024", kp: "DS·数据结构基本概念", type: "blank", stem: "算法的 5 个特性分为____、____、____、____、____。", options: null, answer: ["有穷性", "确定性", "可行性", "零个或多个输入||零个或多个输出", "一个或多个输出||一个或多个输入"], analysis: "算法的五个特性：有穷性、确定性、可行性、有（零个或多个）输入、有（一个或多个）输出。（注：考试平台把第 4、5 空写成「零个或多个输出」「一个或多个输入」，与教材标准表述相反，此处按标准表述录入并兼容平台写法。）", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-025", kp: "DS·栈与出栈序列", type: "blank", stem: "____是限定仅在表尾进行插入或删除操作的线性表。", options: null, answer: ["栈"], analysis: "栈是限定只在表尾（栈顶）进行插入和删除的线性表，遵循后进先出（LIFO）。", difficulty: 1, tag: "数据结构阶段测试二"},
  {id: "ds2-026", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "数据结构是研讨数据的（1）____和（2）____，以及它们之间的相互关系，并对与这种结构定义相应的（3）____，设计出相应的（4）____。", options: null, answer: ["逻辑结构", "物理结构||存储结构", "操作||操作（运算）||运算", "算法"], analysis: "数据结构研究数据的逻辑结构与物理（存储）结构及其相互关系，并定义相应的操作（运算）、设计相应算法。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-027", kp: "DS·二叉树性质", type: "blank", stem: "假定一棵二叉树的结点数为 20，则它的最小深度为____，最大深度为____。", options: null, answer: ["5", "20"], analysis: "最小深度：2^(k-1) ≤ 20 ≤ 2^k-1，得 k=5；最大深度：退化为单支树，深度为 20。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-028", kp: "DS·最短路径", type: "short", stem: "求出图 G=(V,E) 中 v0 到其它顶点的最短路径。其中 V={v0,v1,v2,v3,v4,v5,v6}，E={v0v2, v0v3, v1v0, v2v1, v2v3, v3v4, v3v5, v6v3}（各边权值为 1）。", options: null, answer: "v0→v1：v0→v2→v1（长度 2）；v0→v2：v0→v2（长度 1）；v0→v3：v0→v3（长度 1）；v0→v4：v0→v3→v4（长度 2）；v0→v5：v0→v3→v5（长度 2）；v0→v6：不可达（∞）。", analysis: "按广度优先/单源最短路从 v0 出发逐层扩展：v0 可直达 v2、v3；经 v2 到 v1；经 v3 到 v4、v5；v6 只有指向 v3 的边，v0 无法到达 v6。", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-029", kp: "DS·最小生成树", type: "short", stem: "已知带权无向图 V={0,1,2,3,4,5,6}，E={(0,1)8, (0,2)5, (0,3)2, (1,5)6, (2,3)25, (2,4)13, (3,5)9, (4,5)10, (2,6)13, (4,6)9}，求该图的最小生成树及最小生成树的权。", options: null, answer: "最小生成树边集：{(0,3)2, (0,2)5, (1,5)6, (0,1)8, (4,6)9, (4,5)10}；最小生成树的权 = 2+5+6+8+9+10 = 40。", analysis: "用 Kruskal 算法按权值升序选边并避开环：选 (0,3)2、(0,2)5、(1,5)6、(0,1)8、(4,6)9、(4,5)10，共 6 条边连通 7 个顶点，总权值 40。（等价的最小生成树边集顺序可不同。）", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-030", kp: "DS·二叉树遍历", type: "short", stem: "假定一棵用表达式表示的二叉树如下（根为 /，左子树为 -×ABC，右子树为 +－DE×FG），分别写出对它进行先序、中序和后序遍历的结果。", options: null, answer: "先序：/－×ABC+－DE×FG；中序：A×B－C/D－E+F×G；后序：AB×C－DE－FG×+/。", analysis: "其中 × 表示乘号 *、－ 表示减号 -：先序为 /-*ABC+-DE*FG，中序为 A*B-C/D-E+F*G，后序为 AB*C-DE-FG*+/。（与平台正确答案一致。）", difficulty: 2, tag: "数据结构阶段测试二"},
  {id: "ds2-031", kp: "DS·栈的应用（表达式求值）", type: "short", stem: "已知一个后缀算术表达式为：24 9 + 3 * 6 10 7 - * /。（1）请写出对应的中缀算术表达式；（2）画出后缀表达式求值过程中数值栈的变化。", options: null, answer: "（1）中缀表达式：(24+9)*3/(6*(10-7))，求值结果为 99/18 = 5.5。\n（2）数值栈变化（左侧为栈顶）：读 24→[24]；读 9→[9,24]；遇 + 弹 9、24 得 33→[33]；读 3→[3,33]；遇 * 弹 3、33 得 99→[99]；读 6→[6,99]；读 10→[10,6,99]；读 7→[7,10,6,99]；遇 - 弹 7、10 得 3→[3,6,99]；遇 * 弹 3、6 得 18→[18,99]；遇 / 弹 18、99 得 99/18=5.5→[5.5]。", analysis: "后缀求值规则：数值栈只存操作数，遇运算符弹出栈顶两个数（先弹为右操作数、后弹为左操作数）计算后将结果压回栈。教师批语指出本题第（2）问常见错误是把运算符也压入数值栈。", difficulty: 3, tag: "数据结构阶段测试二"},
  {id: "ds2-032", kp: "DS·二叉树遍历", type: "short", stem: "（1）二叉树的前序、中序、后序遍历算法通常采用什么数据结构？层次遍历算法采用什么数据结构？（2）给定二叉树（结合题图），判断它是否为完全二叉树、是否为满二叉树。", options: null, answer: "（1）前序、中序、后序遍历通常采用栈（递归实质也是利用系统栈），层次遍历采用队列。（2）该二叉树既不是完全二叉树，也不是满二叉树（否，否）。", analysis: "三种深度优先遍历用栈保存待访问结点，层次遍历按层用队列；按题图结点排布判断，不满足完全二叉树「除最后一层外各层满且最后一层结点靠左连续」及满二叉树「每层都满」的条件。", difficulty: 2, tag: "数据结构阶段测试二"},
  /* ==== 数据结构 · 阶段测试二（32 题）结束 ==== */
  /* ==== 数据结构 · 阶段测试一（65 题）开始 ==== */
  {id: "ds-001", kp: "DS·顺序表", type: "single", stem: "若某线性表最常用的操作是查找序号 i 的元素和在末尾插入元素，则选择（　　）存储结构最节省时间。", options: ["带尾结点的循环单链表", "顺序表", "带头结点的循环双链表", "单链表"], answer: [1], analysis: "顺序表支持随机存取，查找第 i 个元素为 O(1)；在末尾插入无需移动元素，也是 O(1)，故最省时。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-002", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构的研究内容不涉及（　　）。", options: ["算法用什么语言来描述", "数据运算如何实现", "数据如何组织", "数据如何存储"], answer: [0], analysis: "数据结构研究数据的逻辑结构、存储结构及数据运算的实现，不涉及用何种程序设计语言描述算法。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-003", kp: "DS·逻辑结构与存储结构", type: "single", stem: "在数据结构中，与所使用的计算机无关的是数据的（　　）结构。", options: ["逻辑", "存储", "逻辑和存储", "物理"], answer: [0], analysis: "逻辑结构描述数据元素之间的抽象关系，与具体计算机无关；存储（物理）结构依赖计算机实现。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-004", kp: "DS·顺序表", type: "single", stem: "以下关于顺序表的叙述中正确的是（　　）。", options: ["顺序表的优点是具有随机存取特性", "顺序表的优点是存储密度大且插入、删除运算效率高", "顺序表中所有元素可以连续也可以不连续存放", "在含 n 个元素的顺序表中查找序号为 i 的元素的时间复杂度为 O(n)"], answer: [0], analysis: "顺序表元素连续存放，支持随机存取（O(1)）；但插入删除需移动元素（O(n)），故只有 A 正确。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-005", kp: "DS·数据结构基本概念", type: "single", stem: "通常要求同一逻辑结构中的所有数据元素具有相同的特性，这意味着（　　）。", options: ["数据元素具有同一特点", "每个数据元素值都相同", "不仅数据元素所包含的数据项个数相同，而且对应数据项的类型要一致", "数据元素所包含的数据项的个数要相等"], answer: [2], analysis: "只有同一类型的数据元素才能归入同一种结构；存储时需为它们定义相同的数据类型，即数据项个数与对应类型均一致。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-006", kp: "DS·队列与循环队列", type: "single", stem: "一个队列的入列序列为 1234，则出队序列是（　　）。", options: ["1234", "3241", "4321", "1432"], answer: [0], analysis: "队列遵循先进先出（FIFO），入队 1、2、3、4，出队顺序仍为 1234。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-007", kp: "DS·栈与出栈序列", type: "single", stem: "一个栈的输入序列为 1、2、3、4、5，则下列序列中不可能是栈的输出序列的是（　　）。", options: ["2、3、1、4、5", "5、4、1、3、2", "1、5、4、3、2", "2、3、4、1、5"], answer: [1], analysis: "若先出 5、4，则栈内自顶向下为 3、2、1，下一个只能出 3，不可能直接出 1，故 B 不可能。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-008", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "在长度为 n（n≥1）的双链表中插入一个结点 p（非尾结点）要修改（　　）个指针成员。", options: ["1", "2", "3", "4"], answer: [3], analysis: "需修改 p 的前驱指针与后继指针、前驱结点的 next、后继结点的 prior，共 4 个指针。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-009", kp: "DS·队列与循环队列", type: "single", stem: "在数据处理过程中常需要保存一些中间数据，如果先保存的数据先处理，则使用（　　）来保存这些数据。", options: ["单链表", "栈", "线性表", "队列"], answer: [3], analysis: "先保存先处理即先进先出（FIFO），正是队列的特点；栈为后进先出。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-010", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "已知一个长度为 n 的单链表是递增有序的，所有结点值不相同，以下叙述中正确的是（　　）。", options: ["删除最大值结点使之有序的算法的时间复杂度为 O(1)", "以上都不对", "找最小值结点的算法的时间复杂度为 O(1)", "插入一个结点使之有序的算法的时间复杂度为 O(1)"], answer: [2], analysis: "递增有序单链表的最小值结点即首元结点，直接取头结点的 next 即可，为 O(1)；其余操作均需遍历。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-011", kp: "DS·数据结构基本概念", type: "single", stem: "在数据结构中，以下说法中不正确的是（　　）。", options: ["数据可由若干个数据元素构成", "数据元素是数据的基本单位", "数据项是不可分割的最小可标识单位", "数据项可由若干个数据元素构成"], answer: [3], analysis: "数据元素可由若干个数据项构成，而数据项是不可分割的最小标识单位，不能再由数据元素构成，故 D 错误。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-012", kp: "DS·数据结构基本概念", type: "single", stem: "在含有 n（n>2）个数据结点的数据结构中，终端结点是指（　　）的结点。", options: ["没有前趋结点", "没有后继结点", "含有一个或多个前趋结点", "含有一个或多个后继结点"], answer: [1], analysis: "终端（叶子）结点即没有后继结点的结点；没有前趋结点的是开始结点。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-013", kp: "DS·栈的应用（表达式求值）", type: "single", stem: "将算术表达式“1+6/(8-5)*3”转换成后缀表达式，在求后缀表达式的过程中，当遇到 '*' 时，运算数栈（从栈顶到栈底次序）为（　　）。", options: ["3 2 1", "3 6 1", "8 6 1", "5 8 1"], answer: [0], analysis: "后缀式为 1 6 8 5 - / 3 * +；求值时遇 '*' 前栈内为 3、2、1（栈顶到栈底），弹出 3 和 2 相乘。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-014", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "与单链表相比，双链表的优点之一是（　　）。", options: ["访问前后相邻结点更方便", "可以进行随机访问", "插入、删除操作更简单", "可以省略表头指针或表尾指针"], answer: [0], analysis: "双链表结点含 prior 与 next 两个指针，可方便地向前、向后访问相邻结点；但仍不能随机访问，插删反而多改指针。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-015", kp: "DS·栈与出栈序列", type: "single", stem: "由两个栈共享一个数组空间的好处是（　　）。", options: ["减少存取时间，降低下溢出发生的机率", "节省存储空间，降低下溢出发生的机率", "节省存储空间，降低上溢出发生的机率", "减少存取时间，降低上溢出发生的机率"], answer: [2], analysis: "两栈从数组两端向中间增长，可互补余缺、节省空间，并降低一端先满（上溢出）的概率。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-016", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "有一个长度为 n（n>1）的带头结点的单链表 h，另设有尾指针 r（指向尾结点），执行（　　）操作与链表的长度有关。", options: ["删除单链表中的尾结点", "在单链表尾结点之后插入一个新结点", "删除单链表中的首结点", "在单链表首结点前插入一个新结点"], answer: [0], analysis: "删除尾结点需找到尾结点的前驱结点，单链表只能从头遍历，时间复杂度 O(n)，与表长有关；其余操作有尾指针或头结点均可 O(1)。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-017", kp: "DS·顺序表", type: "single", stem: "设一个顺序表 L（最多可存放 100 个元素）目前有 3 个元素，第 i（1≤i≤3）个元素存放在 L.data[i-1] 中，若把一个新元素存入 L.data[5]，则（　　）。", options: ["顺序表的长度大于顺序表元素个数，会降低存储空间的利用率", "L.data[0]~L.data[5] 不构成一个顺序表", "以上都不对", "会产生运行错误"], answer: [1], analysis: "顺序表元素必须连续紧靠存放，在 L.data[3]、L.data[4] 空置时直接存 L.data[5] 不满足线性表定义，故不构成合法顺序表。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-018", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构通常采用二元组表示：B=(D,R)，其中 R 用于表示数据元素关系的集合，每个关系又是（　　）的集合。", options: ["数据类型", "序偶", "数据结构", "序列"], answer: [1], analysis: "二元组 B=(D,R) 中 D 是数据元素集合，R 是 D 上关系的集合，每个关系由若干序偶（有序对）组成。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-019", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "已知两个长度分别为 m 和 n 的递增单链表，若将它们合并为一个长度为 m+n 的递减单链表，则最好情况下的时间复杂度是（　　）。", options: ["O(m)", "O(m×n)", "O(n)", "O(m+n)"], answer: [3], analysis: "两有序链表归并需遍历全部 m+n 个结点，最好情况下仍需 O(m+n)。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-020", kp: "DS·队列与循环队列", type: "single", stem: "已知循环队列存储在一维数组 A[0..n-1] 中，且队列非空时 front 和 rear 分别指向队头元素和队尾元素。若初始时队列空，且要求第一个进入队列的元素存储在 A[0] 处，则初始时 front 和 rear 的值分别是（　　）。", options: ["n-1,n-1", "n-1,0", "0,0", "0,n-1"], answer: [3], analysis: "入队时先令 rear=(rear+1)%n 再存入，要使首个元素落在 A[0]，须初始 rear=n-1；front 指向队头故初始为 0。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-021", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "链表不具备的特点是（　　）。", options: ["可随机访问任一结点", "插入删除不需要移动结点", "不必事先估计存储空间", "所需空间与其长度成正比"], answer: [0], analysis: "链表只能通过指针顺序访问，不能随机存取第 i 个结点（需 O(n)）；其余均为链表特点。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-022", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "有两个长度为 n（n>1）的不带头结点的单链表，结点类型相同，A 是非循环的，B 是循环的，则以下正确的是（　　）。", options: ["循环单链表 B 比非循环单链表 A 占用更多的内存空间", "以上都不对", "对于这两个链表来说，删除尾结点的时间复杂度都是 O(n)", "对于这两个链表来说，删除首结点的时间复杂度都是 O(1)"], answer: [2], analysis: "删除尾结点都要找到尾结点的前驱：非循环表需遍历至倒数第二个结点，循环表需绕一圈找到尾结点前驱，均为 O(n)；两者结点数相同、空间相同；不带头结点删首结点需改头指针，这里 D 不如 C 普适。", difficulty: 2, flag: "疑似有误：答案或题干可能有误，请核对原卷", tag: "数据结构阶段测试一"},
  {id: "ds-023", kp: "DS·逻辑结构与存储结构", type: "single", stem: "数据结构在计算机中的表示称为数据的（　　）。", options: ["存储结构", "顺序结构", "逻辑结构", "抽象数据类型"], answer: [0], analysis: "数据在计算机中的表示（实现）称为存储结构，又称物理结构。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-024", kp: "DS·算法与时间复杂度", type: "single", stem: "算法的时间复杂度与（　　）有关。", options: ["程序设计语言", "编译程序质量", "问题规模", "计算机硬件性能"], answer: [2], analysis: "时间复杂度衡量算法执行时间随问题规模 n 的增长趋势，只与问题规模（及算法本身）有关，与语言、编译、硬件无关。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-025", kp: "DS·算法与时间复杂度", type: "single", stem: "某算法的时间复杂度为 O(n²)，表明该算法的（　　）。", options: ["执行时间等于 n²", "问题规模是 n²", "问题规模与 n² 成正比", "执行时间与 n² 成正比"], answer: [3], analysis: "O(n²) 表示当问题规模为 n 时，算法执行时间（基本操作次数）与 n² 成正比。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-026", kp: "DS·队列与循环队列", type: "single", stem: "若某循环队列有队首指针 front 和队尾指针 rear，在队不空时出队操作仅会改变（　　）。", options: ["front 和 rear", "front", "以上都不对", "rear"], answer: [1], analysis: "出队只移动队头指针 front（front=(front+1)%n），不改变 rear。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-027", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构是指数据元素的集合以及它们之间的（　　）。", options: ["关系", "算法", "结构", "运算"], answer: [0], analysis: "数据结构 = 数据元素的集合 + 元素之间的关系；数据元素之间存在某种（相邻）关系。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-028", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构是指（　　）的集合以及它们之间的关系。", options: ["逻辑存储", "数据元素", "数据映像", "计算方法"], answer: [1], analysis: "数据结构由数据元素集合及其关系构成，故填数据元素。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-029", kp: "DS·线性表的定义与性质", type: "single", stem: "线性表是包含 n（n≥0）个（　　）的有限序列。", options: ["关系", "数据项", "数据元素", "字符"], answer: [2], analysis: "线性表是 n（n≥0）个相同类型数据元素构成的有限序列。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-030", kp: "DS·队列与循环队列", type: "single", stem: "设固定容量的循环队列的存储空间为 a[0..20]，且当前队头指针和队尾指针的值分别为 8 和 3，则该队列中元素个数为（　　）。", options: ["6", "5", "17", "16"], answer: [3], analysis: "容量为 21，元素个数 =(rear-front+21)%21=(3-8+21)%21=16。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-031", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构通常采用二元组表示：B=(D,R)，其中 R 表示（　　）的集合。", options: ["数据元素关系", "数据元素", "数据类型", "数据项"], answer: [0], analysis: "B=(D,R) 中 D 为数据元素集合，R 为数据元素之间关系的集合。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-032", kp: "DS·顺序表", type: "single", stem: "将两个各有 n 个元素的递增有序顺序表归并成一个有序顺序表，其最少的比较次数是（　　）。", options: ["n", "2n", "2n-1", "n-1"], answer: [0], analysis: "最好情况下一个表的所有元素均小于另一个表，只需比较 n 次即可将第一个表全部归并。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-033", kp: "DS·线性表的定义与性质", type: "single", stem: "线性表是（　　）。", options: ["一个无限序列，可以为空", "一个无限序列，不可以为空", "一个有限序列，不可以为空", "一个有限序列，可以为空"], answer: [3], analysis: "线性表元素个数有限（有限序列），且 n 可为 0（空表）；还要求元素类型相同、呈线性关系。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-034", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "数据采用链式存储结构时，要求（　　）。", options: ["每个结点有多少个后继就设多少个指针域", "结点的最后一个数据域是指针类型", "所有结点占用一片连续的存储区域", "每个结点占用一片连续的存储区域"], answer: [3], analysis: "链式存储中每个结点由数据域和指针域组成，结点内部占用连续空间，但各结点之间可以不连续；指针域个数取决于具体链表类型而非后继个数。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-035", kp: "DS·链表（单链·双链·循环）", type: "single", stem: "以下关于链表的叙述中，不正确的是（　　）。", options: ["结点中除元素值外还包括指针成员，因此存储密度小于顺序存储结构", "逻辑上相邻的元素物理上不必相邻", "插入、删除运算操作方便，不必移动结点", "可以根据头结点地址直接计算出第 i 个结点的地址"], answer: [3], analysis: "链表结点地址不连续，无法由头结点地址直接计算第 i 个结点地址，须顺链查找，故 D 错误。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-036", kp: "DS·逻辑结构与存储结构", type: "single", stem: "在计算机的存储器中表示时，逻辑上相邻的两个元素对应的物理地址也是相邻的，这种存储结构称之为（　　）。", options: ["顺序存储结构", "逻辑结构", "以上都正确", "链式存储结构"], answer: [0], analysis: "顺序存储结构用物理地址的相邻来表示逻辑上的相邻关系。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-037", kp: "DS·栈与出栈序列", type: "single", stem: "已知一个栈的进栈序列是 1,2,3,…,n，其输出序列的第一个元素是 i（1≤i≤n），则第 j（1≤j≤n）个出栈元素是（　　）。", options: ["i", "j-i+1", "n-i", "不确定"], answer: [3], analysis: "第一个出栈元素为 i，说明 1..i 已依次进栈又出栈 i，此后进栈与出栈可交叉进行，第 j 个出栈元素无法唯一确定。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-038", kp: "DS·数据结构基本概念", type: "single", stem: "数据结构中处理的数据一般具备某种内在联系，这是指（　　）。", options: ["元素和元素之间存在某种关系", "数据和数据之间存在某种关系", "元素内部具有某种结构", "数据项和数据项之间存在某种关系"], answer: [0], analysis: "数据元素之间存在某种关系（通常讨论相邻关系），这正是数据结构所强调的内在联系。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-039", kp: "DS·队列与循环队列", type: "single", stem: "若某循环队列有队头指针 front 和队尾指针 rear，在队不满时进队操作仅会改变（　　）。", options: ["以上都不对", "front 和 rear", "rear", "front"], answer: [2], analysis: "进队只移动队尾指针 rear（rear=(rear+1)%n），不改变 front。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-040", kp: "DS·栈的应用（表达式求值）", type: "single", stem: "算术表达式 (a+a*b)*a+c*b/a 的后缀表达式是（　　）。", options: ["a a b * + a c b * a / + *", "* + a * a b a + c * b / a", "a a b * a * c b * + a / +", "a a b * + a * c b a / * +"], answer: [3], analysis: "按运算符优先级转换：(a+a*b)→a a b * +，再 *a→a a b * + a *，c*b/a→c b a / *，最后相加得 a a b * + a * c b a / * +。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-041", kp: "DS·线性表的定义与性质", type: "blank", stem: "结点按逻辑关系依次排列形成一条“锁链”的数据结构是____。", options: null, answer: ["线性结构||线形结构"], analysis: "结点按逻辑关系依次排成一条链，即线性结构（试卷标准答案亦作“线形结构”，二者同义）。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-042", kp: "DS·队列与循环队列", type: "blank", stem: "在队列中新插入的元素只能插入到____。", options: null, answer: ["队尾"], analysis: "队列遵循先进先出，入队（插入）在队尾，出队（删除）在队头。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-043", kp: "DS·数据结构基本概念", type: "blank", stem: "数据的不可分割的最小标识单位是____，它通常不具有完整确定的实际意义，或不被当作一个整体对待。", options: null, answer: ["数据项"], analysis: "数据项是数据元素中不可分割的最小标识单位；数据元素由若干数据项组成。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-044", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "数据的存储结构包括____的表示和____的表示。", options: null, answer: ["数据元素", "数据元素之间关系"], analysis: "存储结构既要表示数据元素本身，也要表示数据元素之间的逻辑关系。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-045", kp: "DS·二叉树遍历", type: "blank", stem: "已知一棵二叉树的先序遍历序列为 A B D C E G F H，中序遍历序列为 B D A E G C F H，则其后序遍历序列为____。", options: null, answer: ["D B G E H F C A"], analysis: "由先序定根、中序分左右：根 A，左子树 B(D 为 B 的右孩子)，右子树根 C（左 E-G、右 F-H），后序为 D B G E H F C A。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-046", kp: "DS·线性表的定义与性质", type: "blank", stem: "在线性结构中，开始结点____前趋结点，其余每个结点有且只有____个前趋结点；终端结点____后继结点，其余每个结点有且只有____个后继结点。", options: null, answer: ["没有", "1", "没有", "1"], analysis: "线性结构中开始结点无前趋、终端结点无后继，其余每个结点各有且仅有 1 个前趋和 1 个后继。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-047", kp: "DS·算法与时间复杂度", type: "blank", stem: "队列的主要运算是进队和出队，一种好的队列存储结构应尽可能保证其进队和出队运算的时间为____（用大“O”表示）。", options: null, answer: ["O(1)"], analysis: "采用循环队列等结构可使入队、出队均为 O(1)。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-048", kp: "DS·栈与出栈序列", type: "blank", stem: "若栈空间大小为 n，则最多的连续进栈操作的次数____。", options: null, answer: ["n"], analysis: "栈容量为 n，栈空时最多可连续进栈 n 次即栈满。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-049", kp: "DS·顺序与链式存储比较", type: "blank", stem: "在线性表的顺序存储结构中，元素之间的逻辑关系是通过元素的____决定的；在线性表的链式存储结构中，元素之间的逻辑关系是通过结点的____决定的。", options: null, answer: ["物理存储位置", "指针域"], analysis: "顺序表靠元素物理存储位置的相邻体现逻辑关系；链表靠结点中的指针域（指针）体现逻辑关系。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-050", kp: "DS·栈与出栈序列", type: "blank", stem: "一个初始输入序列 1、2、…、n，出栈序列是 p1、p2、…、pn，若 p1=1，则 p2 的可能取值个数为____。", options: null, answer: ["n-1"], analysis: "p1=1 表示 1 进栈后立即出栈，之后 2..n 中任意一个都可先出栈（可先压入若干个再出栈顶），故 p2 可为 2..n 共 n-1 种。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-051", kp: "DS·树形结构基本概念", type: "blank", stem: "在树形结构中，树根结点没有____结点，其余每个结点有且只有____个前趋结点；叶子结点没有____结点，其余每个结点的后继结点可以有____。", options: null, answer: ["前趋", "1", "后继", "任意多个"], analysis: "树根无前趋，其余结点恰有 1 个前趋（双亲）；叶子无后继，其余结点的后继（孩子）可有多个。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-052", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "在数据结构中，____与数据元素本身的内容和形式无关。", options: null, answer: ["数据逻辑结构"], analysis: "逻辑结构只抽象描述元素间的关系，与元素具体内容、形式及存储实现无关。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-053", kp: "DS·顺序表", type: "blank", stem: "要想在 O(1) 的时间内存取第 i 个表元素，线性表采用____存储结构。", options: null, answer: ["顺序表"], analysis: "顺序表具有随机存取特性，按下标存取第 i 个元素为 O(1)；单链表需遍历为 O(n)。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-054", kp: "DS·顺序表", type: "blank", stem: "线性表的____存储结构是一种随机存储结构。", options: null, answer: ["顺序"], analysis: "顺序存储结构支持随机存取，故又称随机存储结构。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-055", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "数据的存储结构分为顺序、____、索引和哈希表 4 种基本类型。", options: null, answer: ["链式"], analysis: "四种基本存储结构为：顺序存储、链式存储、索引存储、散列（哈希）存储。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-056", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "在数据结构中，各个结点按逻辑关系互相缠绕，任意两个结点可以邻接的结构称为____。", options: null, answer: ["图形结构"], analysis: "图（图形结构）中任意两个结点之间都可能存在邻接关系，是多对多的网状结构。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-057", kp: "DS·顺序与链式存储比较", type: "blank", stem: "线性表有顺序表和链表两种存储结构。若有 n 个线性表同时并存，且各表长度在处理中动态变化、表的总数也自动改变，应选用____存储结构；若线性表总数基本稳定，很少插入删除，但要求最快速度存取元素，应采用____存储结构。", options: null, answer: ["链式", "顺序"], analysis: "长度动态变化宜用链式存储（可动态申请空间、插删方便）；以随机存取为主宜用顺序存储（按序号访问 O(1)）。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-058", kp: "DS·顺序表", type: "blank", stem: "顺序表是线性表的一种顺序存储结构，采用____存放线性表中的元素及其关系。", options: null, answer: ["一维数组"], analysis: "顺序表通常用一维数组连续存放元素，元素间逻辑关系由数组下标的相邻体现。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-059", kp: "DS·线性表的定义与性质", type: "blank", stem: "在线性表中，除了开始元素外，每个元素____。", options: null, answer: ["只有唯一的前趋元素"], analysis: "线性表中除第一个（开始）元素无前趋外，其余每个元素有且仅有一个直接前趋。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-060", kp: "DS·顺序与链式存储比较", type: "blank", stem: "所有存储结点存放在一个连续的存储区里，利用结点在存储器中的相对位置来表示数据元素之间的逻辑关系，这种存储方式是____。", options: null, answer: ["顺序存储"], analysis: "以连续存储区中位置的相邻表示逻辑相邻，即顺序存储方式。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-061", kp: "DS·栈与出栈序列", type: "blank", stem: "在栈结构中，允许插入和删除的一端称为____。", options: null, answer: ["栈顶"], analysis: "栈只允许在一端进行插入（进栈）和删除（出栈），该端称栈顶，另一端称栈底。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-062", kp: "DS·栈与出栈序列", type: "blank", stem: "一个初始输入序列 1、2、…、n，出栈序列是 p1、p2、…、pn，若 p1=2，则 p2 的可能取值个数为____。", options: null, answer: ["n-1"], analysis: "p1=2 时 2 出栈后，栈内含 1，后续 3..n 尚未进栈，p2 可为 1 或 3..n 中任意一个，共 n-1 种可能。", difficulty: 2, tag: "数据结构阶段测试一"},
  {id: "ds-063", kp: "DS·逻辑结构与存储结构", type: "blank", stem: "数据的逻辑结构分为集合、线性结构、____和图形结构 4 种基本类型。", options: null, answer: ["树形结构"], analysis: "四种基本逻辑结构：集合、线性结构、树形结构、图形结构。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-064", kp: "DS·线性表的定义与性质", type: "blank", stem: "有 10 个学生排成一列，这些学生的信息构成的逻辑结构是一种____。", options: null, answer: ["线性表"], analysis: "排成一列的学生是一对一的线性关系，构成线性表（线性结构）。", difficulty: 1, tag: "数据结构阶段测试一"},
  {id: "ds-065", kp: "DS·栈与出栈序列", type: "blank", stem: "一个初始输入序列 1、2、…、n，出栈序列是 p1、p2、…、pn，若 p1=n，则 p2 的可能取值个数为____。", options: null, answer: ["1"], analysis: "p1=n 意味着 1..n 全部进栈后再出 n，此时栈内自顶向下为 n-1..1，p2 只能为 n-1，仅 1 种可能。", difficulty: 2, tag: "数据结构阶段测试一"},
  /* ==== 数据结构 · 阶段测试一（65 题）结束 ==== */
  /* ==== Java · 期末试卷 B（45 题）开始 ==== */
  {id: "java-001", kp: "Java·源文件与程序结构", type: "judge", stem: "一个 Java 源文件中必须要有 public 类。（　）", options: ["正确", "错误"], answer: [1], analysis: "错误。源文件中可以没有 public 类；若含有 public 类，则最多只能有一个，且该类名必须与文件名一致。", difficulty: 1, tag: "试卷b"},
  {id: "java-002", kp: "Java·源文件与程序结构", type: "judge", stem: "main 是 Java 语言规定的关键字。（　）", options: ["正确", "错误"], answer: [1], analysis: "错误。main 不是关键字，只是 JVM 启动程序时约定的入口方法名，可作为普通标识符使用。", difficulty: 1, tag: "试卷b"},
  {id: "java-003", kp: "Java·流程控制", type: "judge", stem: "while(表达式)...语句中的“表达式”的值必须是 boolean 型数据。（　）", options: ["正确", "错误"], answer: [0], analysis: "正确。Java 的 while 条件表达式必须是 boolean 类型，不能用整数 0/非 0 表示真假（与 C 语言不同）。", difficulty: 1, tag: "试卷b"},
  {id: "java-004", kp: "Java·类与对象", type: "judge", stem: "类是最重要的“数据类型”，类声明的变量被称为对象变量，简称对象。（　）", options: ["正确", "错误"], answer: [0], analysis: "正确。类是 Java 中重要的引用数据类型，用类声明的变量称为对象变量（引用变量），习惯上简称对象。", difficulty: 1, tag: "试卷b"},
  {id: "java-005", kp: "Java·final与抽象类", type: "judge", stem: "可以同时用 final 和 abstract 修饰同一个方法。（　）", options: ["正确", "错误"], answer: [1], analysis: "错误。abstract 方法要求子类重写，final 方法禁止子类重写，二者语义冲突，不能同时修饰同一方法。", difficulty: 1, tag: "试卷b"},
  {id: "java-006", kp: "Java·继承与多态", type: "judge", stem: "子类继承的方法所操作的成员变量一定是被子类继承或隐藏的成员变量。（　）", options: ["正确", "错误"], answer: [0], analysis: "正确。子类继承的方法只能操作子类继承来的或被子类隐藏的成员变量，不可能操作子类新声明的成员变量。", difficulty: 2, tag: "试卷b"},
  {id: "java-007", kp: "Java·接口", type: "judge", stem: "接口中的常量可以不指定初值。（　）", options: ["正确", "错误"], answer: [1], analysis: "错误。接口中的成员变量默认都是 public static final 常量，声明时必须显式赋初值。", difficulty: 1, tag: "试卷b"},
  {id: "java-008", kp: "Java·异常处理", type: "judge", stem: "一个方法使用 throw 关键字声明要产生的若干个异常。（　）", options: ["正确", "错误"], answer: [1], analysis: "错误。在方法声明处声明可能抛出的多个异常用 throws；throw 用于在方法体内抛出一个具体的异常对象。", difficulty: 1, tag: "试卷b"},
  {id: "java-009", kp: "Java·类与对象", type: "judge", stem: "匿名类属于内部类。（　）", options: ["正确", "错误"], answer: [0], analysis: "正确。匿名类是没有名称的局部内部类，属于内部类的一种，常用于直接创建接口或抽象类的实现对象。", difficulty: 1, tag: "试卷b"},
  {id: "java-010", kp: "Java·输入输出流", type: "judge", stem: "FileInputStream 按字节读取文件，FileReader 按字符读取文件。（　）", options: ["正确", "错误"], answer: [0], analysis: "正确。FileInputStream 是字节输入流，按字节读取；FileReader 是字符输入流，按字符（Unicode）读取。", difficulty: 1, tag: "试卷b"},
  {id: "java-011", kp: "Java·源文件与程序结构", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. Java 源文件是由若干个书写形式互相独立的类组成。\nB. Java 源文件中只能有一个类。\nC. 如果源文件中有多个类，那么至少有一个类必须是 public 类。\nD. Java 源文件的扩展名是 .txt。", options: ["Java 源文件是由若干个书写形式互相独立的类组成", "Java 源文件中只能有一个类", "如果源文件中有多个类，那么至少有一个类必须是 public 类", "Java 源文件的扩展名是 .txt"], answer: [0], analysis: "A 正确：一个源文件可包含多个类，这些类书写形式互相独立；最多只有一个 public 类，且可以没有 public 类；扩展名为 .java。", difficulty: 1, tag: "试卷b"},
  {id: "java-012", kp: "Java·数据类型与运算符", type: "single", stem: "下列哪个叙述是错误的？（　）\nA. int [] a,b[]; 声明了 1 个 int 型一维数组 a 和 1 个 int 型二维数组 b。\nB. float a[20]; 是正确的数组声明。\nC. boolean yes = false; 是正确的 boolean 变量声明。\nD. 1e2 和 2.05E2 都是 double 型常量。", options: ["int [] a,b[]; 声明了一维数组 a 和二维数组 b", "float a[20]; 是正确的数组声明", "boolean yes = false; 是正确的 boolean 变量声明", "1e2 和 2.05E2 都是 double 型常量"], answer: [1], analysis: "B 错误：Java 声明数组时不能在方括号中指定长度，应写 float a[] = new float[20];。A、C、D 均正确。", difficulty: 2, tag: "试卷b"},
  {id: "java-013", kp: "Java·数据类型与运算符", type: "single", stem: "下列程序中哪行【代码】有错误？（　）\npublic class Test1 {\n    public static void main(String args[]) {\n        char c = 65535;     //A\n        byte b = 127;       //B\n        int height = 100;   //C\n        float f = 3.14;     //D\n    }\n}", options: ["A（char c = 65535;）", "B（byte b = 127;）", "C（int height = 100;）", "D（float f = 3.14;）"], answer: [3], analysis: "D 错误：3.14 是 double 型直接量，不能自动赋值给 float，需写 3.14f 或 (float)3.14。char 范围 0~65535、byte 范围 -128~127，A、B、C 均合法。", difficulty: 2, tag: "试卷b"},
  {id: "java-014", kp: "Java·构造方法与重载", type: "single", stem: "对于下列 Cat 类，哪个叙述是正确的？（　）\npublic class Test {\n    public static void main(String args[]) { Cat cat = new Cat(); }\n}\nclass Cat {\n     void Cat() { System.out.println(\"ok\"); }\n     Cat(int m) { System.out.println(\"你好\"); }\n}", options: ["程序运行时输出：ok", "没有构造方法", "有编译错误，因为创建对象 cat 使用的不是构造方法，java 编译器已经不提供默认的构造方法了", "程序运行时无任何输出"], answer: [2], analysis: "C 正确：void Cat() 带返回类型，是普通方法而非构造方法；Cat 类中已有构造方法 Cat(int m)，编译器不再提供默认无参构造方法，故 new Cat() 编译错误。", difficulty: 2, tag: "试卷b"},
  {id: "java-015", kp: "Java·类与对象", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. 成员变量有默认值。\nB. this 可以出现在 static 方法中。\nC. 类中的实例方法可以用类名调用。\nD. 局部变量也可以用 public、protected、private 修饰。", options: ["成员变量有默认值", "this 可以出现在 static 方法中", "类中的实例方法可以用类名调用", "局部变量也可以用 public、protected、private 修饰"], answer: [0], analysis: "A 正确：成员变量有默认值（数值型 0、boolean 为 false、引用型 null）。static 方法中没有 this；实例方法须通过对象调用；局部变量不能用访问修饰符修饰。", difficulty: 1, tag: "试卷b"},
  {id: "java-016", kp: "Java·构造方法与重载", type: "single", stem: "对于下列 Dog 类，哪个叙述是错误的？（　）\nclass Dog {\n     Dog(int m) {}\n     Dog(double m) {}\n     int Dog(int m) { return 23; }\n     void Dog(double m) {}\n}", options: ["Dog(int m) 与 Dog(double m) 是互为重载的构造方法", "int Dog(int m) 与 void Dog(double m) 是互为重载的非构造方法", "Dog 类有三个构造方法", "Dog 类只有两个构造方法，而且没有无参数的构造方法"], answer: [2], analysis: "C 错误：构造方法没有返回类型，故只有 Dog(int m) 和 Dog(double m) 两个构造方法；带返回类型的 int Dog(int m)、void Dog(double m) 是普通方法（二者参数不同可构成重载）。", difficulty: 2, tag: "试卷b"},
  {id: "java-017", kp: "Java·final与抽象类", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. final 类可以有子类。\nB. 不可以同时用 final 和 abstract 修饰同一个方法。\nC. abstract 类中可以有非 abstract 方法，但该方法不可以用 final 修饰。\nD. abstract 类中只可以有 abstract 方法。", options: ["final 类可以有子类", "不可以同时用 final 和 abstract 修饰同一个方法", "abstract 类中可以有非 abstract 方法，但该方法不可以用 final 修饰", "abstract 类中只可以有 abstract 方法"], answer: [1], analysis: "B 正确：final 与 abstract 互斥。final 类不能被继承；抽象类中可以有非抽象方法，且该方法可以用 final 修饰。", difficulty: 2, tag: "试卷b"},
  {id: "java-018", kp: "Java·继承与多态", type: "single", stem: "假设 C 是 B 的子类，B 是 A 的子类，fish 是 C 类的一个对象，bird 是 B 类的一个对象，下列哪个叙述是错误的？（　）\nA. fish instanceof B 的值是 true\nB. bird instanceof A 的值是 true\nC. fish instanceof A 的值是 true\nD. bird instanceof C 的值是 true", options: ["fish instanceof B 的值是 true", "bird instanceof A 的值是 true", "fish instanceof A 的值是 true", "bird instanceof C 的值是 true"], answer: [3], analysis: "D 错误：bird 是 B 类对象，不是 C 类或其子类的实例，故 bird instanceof C 为 false。向上转型的子类的实例同时属于所有祖先类。", difficulty: 2, tag: "试卷b"},
  {id: "java-019", kp: "Java·继承与多态", type: "single", stem: "将下列哪个代码放入【代码】处将导致编译错误？（　）\nclass A { public float getNum() { return 3.0f; } }\npublic class B extends A {\n      【代码】\n}", options: ["public float getNum(){return 4.0f;}", "public double getNum(float d){return 4.0d;}", "public void getNum(double d){ }", "public void getNum(){ }"], answer: [3], analysis: "D 会导致编译错误：void getNum() 与父类 public float getNum() 方法名和参数完全相同但返回类型不同，不是合法重写；A 是重写，B、C 是重载。", difficulty: 2, tag: "试卷b"},
  {id: "java-020", kp: "Java·接口", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. 一个类最多可以实现两个接口。\nB. 允许接口中只有一个抽象方法。\nC. 如果一个抽象类实现某个接口，那么它必须重写接口中的全部方法。\nD. 如果一个非抽象类实现某个接口，那么它可以只重写接口中的部分方法。", options: ["一个类最多可以实现两个接口", "允许接口中只有一个抽象方法", "如果一个抽象类实现某个接口，那么它必须重写接口中的全部方法", "如果一个非抽象类实现某个接口，那么它可以只重写接口中的部分方法"], answer: [1], analysis: "B 正确：接口中可以有任意个（包括 0 个或 1 个）抽象方法。一个类可实现多个接口；抽象类实现接口可不重写全部方法；非抽象类必须重写接口中全部抽象方法。", difficulty: 2, tag: "试卷b"},
  {id: "java-021", kp: "Java·接口", type: "single", stem: "下列接口中标注的（A、B、C、D）中，哪一个是错误的？（　）\ninterface Takecare {\n    public void speakHello();         //A\n    public abstract static void cry(); //B\n    int f();                          //C\n    abstract float g();               //D\n}", options: ["A", "B", "C", "D"], answer: [1], analysis: "B 错误：abstract 与 static 不能同时修饰一个方法（static 方法体必须存在，abstract 方法不能有实现体）。接口方法默认 public abstract，A、C、D 均合法。", difficulty: 2, tag: "试卷b"},
  {id: "java-022", kp: "Java·接口", type: "single", stem: "将下列（A、B、C、D）哪个代码替换【代码】不会导致编译错误？（　）\ninterface Com { int M = 200; int f(); }\nclass ImpCom implements Com { 【代码】 }", options: ["int f(){return 100;}", "public int f(){return 100+M;}", "public double f(){return 2.6;}", "public abstract int f();"], answer: [1], analysis: "B 正确：接口方法默认 public，实现类重写时必须显式写出 public，且返回类型、参数须一致。A 缺少 public；C 返回类型不符；D 非抽象类不能含 abstract 方法。", difficulty: 2, tag: "试卷b"},
  {id: "java-023", kp: "Java·源文件与程序结构", type: "single", stem: "对于如下代码，下列哪个叙述是正确的？（　）\npublic class E {\n   public static void main (String args[]) {\n     String s1 = args[1]; String s2 = args[2]; String s3 = args[3];\n     System.out.println(s3);\n   }\n}", options: ["程序出现编译错误", "无编译错误，在命令行执行“java E I love this game”，程序输出 this", "无编译错误，在命令行执行“java E let us go”，程序无运行异常", "无编译错误，在命令行执行“java E 0 1 2 3 4 5 6 7 8 9”，程序输出 3"], answer: [3], analysis: "D 正确：args[3] 是第 4 个参数，“java E 0 1 2 3 ...” 时输出 3。B 中 args[3] 为 game；C 只有 3 个参数，访问 args[3] 会数组越界异常。", difficulty: 2, tag: "试卷b"},
  {id: "java-024", kp: "Java·Swing与事件处理", type: "single", stem: "下列哪个叙述是不正确的？（　）\nA. 监视 KeyEvent 事件的监视器必须实现 KeyListener 接口。\nB. 对于有监视器的 JTextField，处于活动状态时即使不输入文本，只要按回车键也可以触发 ActionEvent 事件。\nC. JButton 对象可以使用 addActionLister(ActionListener l) 方法将没有实现 ActionListener 接口的类的实例注册为自己的监视器。\nD. 监视 WindowEvent 事件的监视器必须实现 WindowListener 接口。", options: ["监视 KeyEvent 事件的监视器必须实现 KeyListener 接口", "JTextField 处于活动状态时按回车键也可以触发 ActionEvent 事件", "JButton 可用 addActionLister 将没有实现 ActionListener 接口的类的实例注册为监视器", "监视 WindowEvent 事件的监视器必须实现 WindowListener 接口"], answer: [2], analysis: "C 不正确：注册 ActionEvent 监视器须调用 addActionListener（拼写也有误），且实参必须是实现了 ActionListener 接口的对象。A、B、D 正确。", difficulty: 2, tag: "试卷b"},
  {id: "java-025", kp: "Java·输入输出流", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. BufferedWriter 流可以指向 FileWriter 流。\nB. BufferedReader 流可以指向 FileInputStream 流。\nC. 创建 File 对象可能发生异常。\nD. RandomAccessFile 流一旦指向文件，就会刷新该文件。", options: ["BufferedWriter 流可以指向 FileWriter 流", "BufferedReader 流可以指向 FileInputStream 流", "创建 File 对象可能发生异常", "RandomAccessFile 流一旦指向文件，就会刷新该文件"], answer: [0], analysis: "A 正确（教材原题答案）：BufferedWriter 是字符缓冲流，可包装 FileWriter 字符流。创建 File 对象本身不抛 IOException（创建文件才会）；BufferedReader 只能包装 Reader 字符流，不能直接指向字节流 FileInputStream；RandomAccessFile 指向文件不会刷新（清空）文件。", difficulty: 2, tag: "试卷b"},
  {id: "java-026", kp: "Java·Swing与事件处理", type: "single", stem: "下列哪个叙述是不正确的？（　）\nA. 一个应用程序中最多只能有一个窗口。\nB. JFrame 创建的窗口默认是不可见的。\nC. 不可以向 JFrame 窗口中添加 JFrame 窗口。\nD. 窗口可以调用 setTitle(String s) 方法设置窗口的标题。", options: ["一个应用程序中最多只能有一个窗口", "JFrame 创建的窗口默认是不可见的", "不可以向 JFrame 窗口中添加 JFrame 窗口", "窗口可以调用 setTitle(String s) 方法设置窗口的标题"], answer: [0], analysis: "A 不正确：一个应用程序可以创建多个窗口（多个 JFrame 对象）。JFrame 默认不可见需 setVisible(true)；顶层容器不能嵌套添加；setTitle 设置标题，B、C、D 均正确。", difficulty: 1, tag: "试卷b"},
  {id: "java-027", kp: "Java·输入输出流", type: "single", stem: "为了向文件 hello.txt 尾加数据，下列哪个是正确创建指向 hello.txt 的流？（　）\nA. OutputStream out = new FileOutputStream(\"hello.txt\");\nB. OutputStream out = new FileOutputStream(\"hello.txt\", true);\nC. OutputStream out = new FileOutputStream(\"hello.txt\", false);\nD. OutputStream out = new OutputStream(\"hello.txt\", true);", options: ["new FileOutputStream(\"hello.txt\")", "new FileOutputStream(\"hello.txt\", true)", "new FileOutputStream(\"hello.txt\", false)", "new OutputStream(\"hello.txt\", true)"], answer: [1], analysis: "B 正确：FileOutputStream(String, true) 的第二个参数 append 为 true 时以追加方式写入，不清空原文件；默认或 false 会覆盖刷新文件；OutputStream 是抽象类不能实例化。", difficulty: 2, tag: "试卷b"},
  {id: "java-028", kp: "Java·线程与同步", type: "single", stem: "下列哪个叙述是错误的？（　）\nA. 线程新建后，不调用 start 方法也有机会获得 CPU 资源。\nB. 如果两个线程需要调用同一个同步方法，那么一个线程调用该同步方法时，另一线程必须等待。\nC. 目标对象中的 run 方法不可能启动多次。\nD. 默认情况下，所有线程的优先级都是 5 级。", options: ["线程新建后，不调用 start 方法也有机会获得 CPU 资源", "两个线程调用同一个同步方法时，一个调用时另一线程必须等待", "目标对象中的 run 方法不可能启动多次", "默认情况下，所有线程的优先级都是 5 级"], answer: [0], analysis: "A 错误：新建线程必须调用 start() 才进入可运行状态、才有机会获得 CPU；直接调用 run() 只是普通方法调用，不会启动新线程。B、C、D 均正确（NORM_PRIORITY=5）。", difficulty: 2, tag: "试卷b"},
  {id: "java-029", kp: "Java·线程与同步", type: "single", stem: "对于下列程序，哪个叙述是正确的？（　）\npublic class E {\n   public static void main(String args[]) {\n       Target target = new Target();\n       Thread thread = new Thread(target);\n       target.run();\n   }\n}\nclass Target implements Runnable {\n    public void run() { System.out.println(\"ok\"); }\n}", options: ["JVM 认为这个应用程序共有两个线程", "程序有编译错误，无法运行", "JVM 认为这个应用程序只有一个 thread 线程", "JVM 认为这个应用程序只有一个主线程"], answer: [3], analysis: "D 正确：程序只创建了 Thread 对象但未调用 thread.start()，而是直接调用 target.run()（普通方法调用），并未启动新线程，故只有 main 主线程。", difficulty: 2, tag: "试卷b"},
  {id: "java-030", kp: "Java·数据类型与运算符", type: "single", stem: "下列哪个叙述是正确的？（　）\nA. 5.0/2+10 的结果是 double 型数据。\nB. (int)5.8+1.0 的结果是 int 型数据。\nC. '苹' + '果' 的结果是 char 型数据。\nD. (short)10 + 'a' 的结果是 short 型数据。", options: ["5.0/2+10 的结果是 double 型数据", "(int)5.8+1.0 的结果是 int 型数据", "'苹' + '果' 的结果是 char 型数据", "(short)10 + 'a' 的结果是 short 型数据"], answer: [0], analysis: "A 正确：含 double 的运算结果为 double。B 中 (int)5.8 与 1.0 相加提升为 double；C 中两个 char 相加提升为 int；D 中 short 与 char 相加提升为 int。", difficulty: 2, tag: "试卷b"},
  {id: "java-031", kp: "Java·流程控制", type: "short", stem: "【阅读程序】下列程序的输出结果是什么？\npublic class E {\n  public static void main(String args[]) {\n     char x='你', y='e', z='吃';\n     if(x>'A') {\n         y='苹'; z='果';\n     }\n     else\n         y='酸';\n     z='甜';\n     System.out.println(x+\",\"+y+\",\"+z);\n  }\n}", options: null, answer: "你,苹,甜", analysis: "'你' 的 Unicode 码远大于 'A'，if 条件成立：y='苹'、z='果'。注意 else 只关联最近的一条语句 y='酸'，而 z='甜'; 在 if-else 之后无条件执行，最终 z 被覆盖为 '甜'。故输出：你,苹,甜。", difficulty: 3, tag: "试卷b"},
  {id: "java-032", kp: "Java·构造方法与重载", type: "short", stem: "【阅读程序】请说出 E 类中【代码1】和【代码2】的输出结果。\nclass A {\n   double f(int x, double y) { return x+y; }\n   int f(int x, int y) { return x*y; }\n}\npublic class E {\n   public static void main(String args[]) {\n      A a = new A();\n      System.out.println(a.f(10,10));    //【代码1】\n      System.out.println(a.f(10,10.0));  //【代码2】\n   }\n}", options: null, answer: "【代码1】100\n【代码2】20.0", analysis: "方法重载按实参类型匹配：【代码1】a.f(10,10) 两参均为 int，匹配 int f(int,int)，输出 10*10=100；【代码2】a.f(10,10.0) 第二参为 double，匹配 double f(int,double)，输出 10+10.0=20.0。", difficulty: 3, tag: "试卷b"},
  {id: "java-033", kp: "Java·继承与多态", type: "short", stem: "【阅读程序】请说出 E 类中【代码1】和【代码2】的输出结果。\nclass A {\n   double f(double x, double y) { return x+y; }\n}\nclass B extends A {\n   double f(int x, int y) { return x*y; }\n}\npublic class E {\n   public static void main(String args[]) {\n      B b = new B();\n      System.out.println(b.f(3,5));      //【代码1】\n      System.out.println(b.f(3.0,5.0));  //【代码2】\n   }\n}", options: null, answer: "【代码1】15.0\n【代码2】8.0", analysis: "【代码1】b.f(3,5) 实参为 int，匹配 B 类新增的 double f(int,int)，输出 3*5=15.0；【代码2】b.f(3.0,5.0) 实参为 double，匹配从 A 继承的 double f(double,double)，输出 3.0+5.0=8.0。", difficulty: 3, tag: "试卷b"},
  {id: "java-034", kp: "Java·输入输出流", type: "short", stem: "【阅读程序】请说出以下程序实现什么功能？\nimport java.io.*;\npublic class Main {\n   public static void main(String args[]) {\n      File sourceFile = new File(\"b.txt\");  //读取的文件\n      File targetFile = new File(\"a.txt\");  //写入的文件\n      char c[] = new char[19];\n      try {\n         Writer out = new FileWriter(targetFile, true); //指向目的地的输出流\n         Reader in  = new FileReader(sourceFile);       //指向源的输入流\n         int n = -1;\n         while((n=in.read(c)) != -1) { out.write(c,0,n); }\n         out.flush(); out.close();\n      }\n      catch(IOException e) { System.out.println(\"Error \"+e); }\n   }\n}", options: null, answer: "把文件 b.txt 的内容以字符流方式追加写入文件 a.txt 的末尾（不清空 a.txt 原有内容）。", analysis: "FileReader 按字符读取 b.txt，每次最多读 19 个字符到 char 数组；FileWriter(targetFile, true) 的 append 参数为 true，以追加模式写入 a.txt；循环直到 read 返回 -1，再 flush/close。功能即把 b.txt 内容追加到 a.txt 末尾。", difficulty: 3, tag: "试卷b"},
  {id: "java-035", kp: "Java·异常处理", type: "blank", stem: "【程序填空(1)】自定义异常类 BankException 需继承 Exception 类：class BankException ______ {", options: null, answer: ["extends Exception"], analysis: "自定义受检异常类需继承 Exception，故填 extends Exception。", difficulty: 2, tag: "试卷b"},
  {id: "java-036", kp: "Java·异常处理", type: "blank", stem: "【程序填空(2)】BankException 类中 public String warnMess() 方法需要返回 message 成员变量：______ ;", options: null, answer: ["return message"], analysis: "warnMess 返回 String 类型的 message 成员变量，故填 return message;（忽略分号与空白）。", difficulty: 1, tag: "试卷b"},
  {id: "java-037", kp: "Java·异常处理", type: "blank", stem: "【程序填空(3)】Bank.income(int in,int out) 要求 in>0、out<0 且 in+out>0，否则抛异常：if( ______ ) { throw new BankException(in,out); }", options: null, answer: ["in<=0||out>=0||in+out<=0"], analysis: "条件为“in 小于等于 0、out 大于等于 0、in+out 小于等于 0 三者之一成立”，即 in<=0 || out>=0 || in+out<=0。", difficulty: 3, tag: "试卷b"},
  {id: "java-038", kp: "Java·异常处理", type: "blank", stem: "【程序填空(4)】main 中 bank.income(200,-100) 后输出当前余额：System.out.printf(\"银行目前有%d元\\n\", ______ );", options: null, answer: ["bank.getMoney()"], analysis: "Bank 类用 getMoney() 返回 money 余额，故填 bank.getMoney()。", difficulty: 1, tag: "试卷b"},
  {id: "java-039", kp: "Java·异常处理", type: "blank", stem: "【程序填空(5)】catch(BankException e) 中输出警告信息：System.out.println( ______ );", options: null, answer: ["e.warnMess()"], analysis: "异常对象 e 调用 warnMess() 返回警告信息，故填 e.warnMess()。", difficulty: 1, tag: "试卷b"},
  {id: "java-040", kp: "Java·线程与同步", type: "blank", stem: "【程序填空(6)】使用 Thread 类创建 speakElephant 线程，目标对象为 elephant：______ ;", options: null, answer: ["speakElephant=new Thread(elephant)"], analysis: "Thread(Runnable target) 构造方法以目标对象创建线程，故填 speakElephant = new Thread(elephant);。", difficulty: 2, tag: "试卷b"},
  {id: "java-041", kp: "Java·线程与同步", type: "blank", stem: "【程序填空(7)】创建线程后启动 speakElephant 线程：______ ;", options: null, answer: ["speakElephant.start()"], analysis: "调用 start() 启动线程使其进入可运行状态，故填 speakElephant.start();（不能直接调用 run()）。", difficulty: 1, tag: "试卷b"},
  {id: "java-042", kp: "Java·线程与同步", type: "blank", stem: "【程序填空(8)】定义实现 Runnable 接口的目标类：class ______ {", options: null, answer: ["ElephantTarget implements Runnable"], analysis: "由前文 elephant = new ElephantTarget(); 可知类名为 ElephantTarget，且需实现 Runnable 接口，故填 ElephantTarget implements Runnable。", difficulty: 2, tag: "试卷b"},
  {id: "java-043", kp: "Java·线程与同步", type: "blank", stem: "【程序填空(9)】在 ElephantTarget 类中重写 Runnable 接口的 run 方法：______ {", options: null, answer: ["public void run()"], analysis: "Runnable 接口中唯一的方法是 public void run()，实现时必须写 public void run()。", difficulty: 1, tag: "试卷b"},
  {id: "java-044", kp: "Java·final与抽象类", type: "short", stem: "【编程题】请用抽象类和类的相关知识编写 Java 程序实现以下要求：\n(1) 定义一个 GirlFriend 抽象类，抽象类中声明 speak() 方法；\n(2) 定义 ChinaGirlFriend 类和 AmericanGirlFriend 类继承自 GirlFriend 抽象类，给出不同女朋友的语言；\n(3) 编写 Test 类，对 ChinaGirlFriend 类和 AmericanGirlFriend 类进行测试。", options: null, answer: "abstract class GirlFriend {\n    abstract void speak();\n}\nclass ChinaGirlFriend extends GirlFriend {\n    public void speak() {\n        System.out.println(\"中文：我愿意陪你一起看电影\");\n    }\n}\nclass AmericanGirlFriend extends GirlFriend {\n    public void speak() {\n        System.out.println(\"English: I'd like to go to the movies with you\");\n    }\n}\npublic class Test {\n    public static void main(String args[]) {\n        GirlFriend gf;\n        gf = new ChinaGirlFriend();\n        gf.speak();\n        gf = new AmericanGirlFriend();\n        gf.speak();\n    }\n}", analysis: "要点：GirlFriend 用 abstract class 声明并定义 abstract void speak();；两个子类用 extends 继承并各自重写 speak() 输出不同语言；Test 中可用上转型对象 GirlFriend gf 分别指向两个子类对象并调用 speak()，体现多态。语言内容可自定，结构正确即可。", difficulty: 3, tag: "试卷b"},
  {id: "java-045", kp: "Java·接口", type: "short", stem: "【编程题】请用接口和类的相关知识实现以下要求：\n(1) 定义一个 Animal 接口，接口中声明 run() 方法；\n(2) 定义 Bird 类和 Fish 类实现 Animal 接口，给出动物的提示；\n(3) 编写 Test 类，对 Bird 类和 Fish 类进行测试。", options: null, answer: "interface Animal {\n    void run();\n}\nclass Bird implements Animal {\n    public void run() {\n        System.out.println(\"鸟在天空飞翔\");\n    }\n}\nclass Fish implements Animal {\n    public void run() {\n        System.out.println(\"鱼在水里游\");\n    }\n}\npublic class Test {\n    public static void main(String args[]) {\n        Animal animal;\n        animal = new Bird();\n        animal.run();\n        animal = new Fish();\n        animal.run();\n    }\n}", analysis: "要点：Animal 用 interface 声明 void run();（默认 public abstract）；Bird、Fish 用 implements Animal 实现接口并重写 public void run() 输出各自提示；Test 中可用接口变量 Animal animal 分别指向 Bird、Fish 对象调用 run()，体现接口多态。提示内容可自定，结构正确即可。", difficulty: 3, tag: "试卷b"},
  /* ==== Java · 期末试卷 B 结束 ==== */
  /* ==== Web 前端技术 · 模拟考 1（42 题）开始 ==== */
  {id: "webm1-001", kp: "HTML·文档结构与基本标签", type: "blank", stem: "浏览器标签页上显示的网页标题，由 ________ 标签定义。", options: null, answer: ["title"], analysis: "<title> 标签位于 <head> 中，用于定义浏览器标签页上显示的网页标题。", difficulty: 1},
  {id: "webm1-002", kp: "HTML·文档结构与基本标签", type: "blank", stem: "定义列表 <dl> 中，<dt> 表示标题，用于描述详情的标签是 ________。", options: null, answer: ["<dd>"], analysis: "定义列表 dl 中，dt 表示标题（term），dd 表示详情（description），故填 <dd>（填 dd 亦正确）。", difficulty: 1},
  {id: "webm1-003", kp: "HTML·行内标签与表单元素", type: "blank", stem: "在页面中插入图片时，图片文件的路径写在 img 标签的 ________ 属性中。", options: null, answer: ["src"], analysis: "img 标签通过 src 属性指定图片文件路径，alt 属性提供替代文本。", difficulty: 1},
  {id: "webm1-004", kp: "HTML·行内标签与表单元素", type: "blank", stem: "form 表单中，用于规定提交时调用方法的属性是 ________。", options: null, answer: ["method"], analysis: "form 的 method 属性规定表单提交方式，常用取值为 get 或 post。", difficulty: 1},
  {id: "webm1-005", kp: "JS·变量与数据类型", type: "blank", stem: "把字符串 \"36\" 转换成整数 36，应调用的系统函数是 ________。", options: null, answer: ["parseInt"], analysis: "JavaScript 中用 parseInt(\"36\")（也可用 Number(\"36\")）把字符串转换为整数；JS 并无 int 函数。", difficulty: 2},
  {id: "webm1-006", kp: "CSS·背景渐变与盒子模型", type: "blank", stem: "CSS 中，要让背景图像只显示一次、不平铺，应设置 background-repeat: ________。", options: null, answer: ["none"], analysis: "background-repeat: none 表示背景图像只显示一次、不重复平铺。", difficulty: 1},
  {id: "webm1-007", kp: "JS·变量与数据类型", type: "blank", stem: "在 JavaScript 中执行 typeof null，得到的返回值是 ________。", options: null, answer: ["object"], analysis: "typeof null 返回字符串 \"object\"，这是 JavaScript 语言的历史遗留特性。", difficulty: 2},
  {id: "webm1-008", kp: "CSS·浮动定位与居中", type: "blank", stem: "CSS 中，使元素既能定义宽高又能与其他元素排列在同一行的 display 取值是 ________。", options: null, answer: ["inline-block"], analysis: "display: inline-block 使元素既保留块级元素可设宽高的特性，又能像行内元素一样排列在同一行。", difficulty: 2},
  {id: "webm1-009", kp: "JS·Date与Math", type: "blank", stem: "Math.floor(Math.random()*7) 生成的随机整数范围是 0 到 ________。", options: null, answer: ["6"], analysis: "Math.random() 取值 [0,1)，乘 7 后为 [0,7)，Math.floor 向下取整得 0~6 的整数。", difficulty: 2},
  {id: "webm1-010", kp: "JS·事件基础与BOM", type: "blank", stem: "BOM 中，document 对象的 ________ 属性返回来源页面的 URL。", options: null, answer: ["referrer"], analysis: "document.referrer 返回链接到当前页面的来源页面 URL。", difficulty: 2},
  {id: "webm1-011", kp: "HTML·文档结构与基本标签", type: "single", stem: "下列元素中，默认独占一行、属于块级元素的是（　）", options: ["span", "div", "img", "input"], answer: [1], analysis: "div 是块级元素，默认独占一行；span、img、input 为行内元素。", difficulty: 1},
  {id: "webm1-012", kp: "HTML·DOCTYPE与H5新特性", type: "single", stem: "下列 input 类型中，属于 HTML5 新增的是（　）", options: ["text", "password", "range", "hidden"], answer: [2], analysis: "<input type=\"range\"> 是 HTML5 新增；text、password、hidden 均为 HTML4 已有类型。", difficulty: 2},
  {id: "webm1-013", kp: "HTML·文档结构与基本标签", type: "single", stem: "表格中用于定义“表脚”（如总计行）的标签是（　）", options: ["thead", "tbody", "tfoot", "caption"], answer: [2], analysis: "tfoot 定义表格的表脚（如总计行）；thead 为表头、tbody 为表体、caption 为表格标题。", difficulty: 1},
  {id: "webm1-014", kp: "HTML·行内标签与表单元素", type: "single", stem: "在表单中，select 与 option 配合用于创建（　）", options: ["单选框", "列表框", "文件域", "多行文本框"], answer: [1], analysis: "select 与 option 配合用于创建下拉列表框；单选框用 radio，文件域用 file，多行文本框用 textarea。", difficulty: 1},
  {id: "webm1-015", kp: "HTML·行内标签与表单元素", type: "single", stem: "某页面位于 course/index.html，需引用同目录下 images/logo.png，下列写法正确的是（　）", options: ["../images/logo.png", "./images/logo.png", "/images/logo.png", "d:/images/logo.png"], answer: [1], analysis: "页面位于 course/index.html，引用同目录 images/logo.png 应使用相对路径 ./images/logo.png。", difficulty: 2},
  {id: "webm1-016", kp: "CSS·语法与引入方式", type: "single", stem: "CSS 三种引入方式中，按“就近原则”优先级最高的是（　）", options: ["外部", "内部", "行内", "@import"], answer: [2], analysis: "CSS 按“就近原则”，行内样式优先级最高，其次内部样式、外部样式。", difficulty: 1},
  {id: "webm1-017", kp: "CSS·选择器", type: "single", stem: "选择器 div > p 中的 > 表示（　）", options: ["后代选择器", "子选择器", "相邻兄弟", "通用兄弟"], answer: [1], analysis: "div > p 中的 > 表示子选择器，只匹配 div 的直接子元素 p；空格表示后代选择器。", difficulty: 1},
  {id: "webm1-018", kp: "CSS·选择器", type: "single", stem: "CSS 中，以 # 号开头的选择器（如 #main）属于（　）", options: ["类选择器 class", "标签选择器 tag", "id 选择器 id", "全局选择器 *"], answer: [2], analysis: "以 # 开头的是 id 选择器；. 开头为类选择器，标签名直接写为标签选择器，* 为全局选择器。", difficulty: 1},
  {id: "webm1-019", kp: "CSS·字体文本与列表", type: "single", stem: "CSS 中 font-weight: bold 的效果与下列哪个 HTML 标签一致（　）", options: ["em", "strong", "i", "small"], answer: [1], analysis: "font-weight: bold 为加粗，与 <strong> 标签效果一致；em、i 通常为斜体。", difficulty: 1},
  {id: "webm1-020", kp: "CSS·浮动定位与居中", type: "single", stem: "当元素的 height 与 line-height 取值相等时，通常可以实现（　）", options: ["水平居中", "垂直居中", "首行缩进", "两端对齐"], answer: [1], analysis: "当元素 height 与 line-height 取值相等时，单行文本可实现垂直居中。", difficulty: 2},
  {id: "webm1-021", kp: "CSS·选择器", type: "single", stem: "a 标签伪类的规范书写顺序是（　）", options: ["hover→link→active→visited", "link→visited→hover→active", "active→hover→link→visited", "visited→hover→active→link"], answer: [1], analysis: "a 标签伪类规范书写顺序为 link→visited→hover→active（LVHA）。", difficulty: 2},
  {id: "webm1-022", kp: "CSS·背景渐变与盒子模型", type: "single", stem: "CSS 中 background-attachment: fixed 表示（　）", options: ["背景图随内容滚动", "背景图固定", "背景图不平铺", "背景色透明"], answer: [1], analysis: "background-attachment: fixed 表示背景图固定，不随页面内容滚动；scroll 为默认值。", difficulty: 1},
  {id: "webm1-023", kp: "CSS·背景渐变与盒子模型", type: "single", stem: "background-image: radial-gradient(ellipse, red, yellow); 定义的是（　）", options: ["线性渐变", "径向（放射）渐变", "纯色背景", "重复渐变"], answer: [1], analysis: "radial-gradient 定义径向（放射）渐变；linear-gradient 为线性渐变。", difficulty: 1},
  {id: "webm1-024", kp: "CSS·背景渐变与盒子模型", type: "single", stem: "border-radius: 20px 10px 50px 30px; 中 50px 作用于（　）", options: ["左上", "右上", "右下", "左下"], answer: [2], analysis: "border-radius 四值顺序为左上、右上、右下、左下，故 50px 作用于右下角。", difficulty: 2},
  {id: "webm1-025", kp: "CSS·背景渐变与盒子模型", type: "single", stem: "关于 box-shadow，下列说法错误的是（　）", options: ["可同时定义多个阴影效果，用逗号隔开", "参数包含 x/y 轴偏移与模糊范围", "inset 表示外阴影", "none 表示无阴影"], answer: [2], analysis: "inset 表示内阴影而非外阴影，故 C 说法错误；box-shadow 支持逗号分隔多个阴影，none 表示无阴影。", difficulty: 2},
  {id: "webm1-026", kp: "CSS·浮动定位与居中", type: "single", stem: "CSS 中 overflow: visible 的含义是（　）", options: ["内容超出时裁剪", "自动出现滚动条", "不裁剪，内容溢出显示", "隐藏元素"], answer: [2], analysis: "overflow: visible 为默认值，不裁剪、内容溢出显示；auto 才会自动出现滚动条，hidden 为裁剪隐藏。", difficulty: 2},
  {id: "webm1-027", kp: "CSS·浮动定位与居中", type: "single", stem: "position: relative 的特点是（　）", options: ["脱离文档流且不保留原位置", "相对自己原位置偏移且保留原位置", "相对浏览器窗口固定", "相对最近的已定位父元素"], answer: [1], analysis: "position: relative 相对自身原位置偏移且保留原位置；相对浏览器窗口固定是 fixed 的特点。", difficulty: 2},
  {id: "webm1-028", kp: "CSS·浮动定位与居中", type: "single", stem: "z-index: -1 表示元素位于（　）", options: ["最顶层", "默认层", "最底层", "不参与堆叠"], answer: [2], analysis: "z-index 为负数时元素位于普通内容之下，z-index: -1 表示位于最底层。", difficulty: 1},
  {id: "webm1-029", kp: "JS·字符串与数组", type: "single", stem: "关于 substring(a,b) 与 substr(a,b)，下列说法正确的是（　）", options: ["前者按位置截取、后者按个数截取", "两者完全相同", "前者按个数、后者按位置", "两者都只能用于数组"], answer: [0], analysis: "substring(start, end) 按起止位置截取，substr(start, length) 按起始位置与个数截取。", difficulty: 2},
  {id: "webm1-030", kp: "JS·Date与Math", type: "single", stem: "Math.round(3.6) 的结果是（　）", options: ["3", "4", "3.6", "0"], answer: [1], analysis: "Math.round(3.6) 四舍五入得 4。", difficulty: 1},
  {id: "webm1-031", kp: "JS·变量与数据类型", type: "judge", stem: "JavaScript 里，声明变量后未赋值得到的 undefined，与主动赋的空值 null 是同一个值。（　）", options: ["正确", "错误"], answer: [1], analysis: "undefined 与 null 不是同一个值：undefined == null 为 true，但 undefined === null 为 false。", difficulty: 2},
  {id: "webm1-032", kp: "HTML·行内标签与表单元素", type: "judge", stem: "", options: ["正确", "错误"], answer: [0], analysis: "checkbox 添加 required 后，提交表单时必须勾选该复选框。", difficulty: "在 checkbox 上添加 required 后，提交表单时必须选中该复选框。（　）"},
  {id: "webm1-033", kp: "HTML·行内标签与表单元素", type: "judge", stem: "pattern=\"\\d{9}\" 要求输入内容必须是 9 个数字。（　）", options: ["正确", "错误"], answer: [0], analysis: "HTML5 的 pattern 正则默认整体匹配，pattern=\"\\d{9}\" 要求输入恰好 9 个数字，说法正确。", difficulty: 2},
  {id: "webm1-034", kp: "JS·事件基础与BOM", type: "judge", stem: "", options: ["正确", "错误"], answer: [0], analysis: "document.write() 用于向文档中写入内容。", difficulty: "document.write() 的作用是向页面中写入内容。（　）"},
  {id: "webm1-035", kp: "CSS·选择器", type: "judge", stem: "", options: ["正确", "错误"], answer: [1], analysis: "全局选择器 * 优先级最低，id 选择器优先级远高于它。", difficulty: "全局选择器 * 的优先级高于 id 选择器。（　）"},
  {id: "webm1-036", kp: "CSS·字体文本与列表", type: "judge", stem: "同时设置 list-style-image 与 list-style-type 时，以图片优先。（　）", options: ["正确", "错误"], answer: [0], analysis: "同时设置 list-style-image 与 list-style-type 时，以图片（list-style-image）优先。", difficulty: 2},
  {id: "webm1-037", kp: "CSS·背景渐变与盒子模型", type: "judge", stem: "margin: 10px 20px 30px; 中，左外边距为 30px。（　）", options: ["正确", "错误"], answer: [1], analysis: "margin: 10px 20px 30px 表示上 10px、左右 20px、下 30px，故左外边距为 20px 而非 30px。", difficulty: 2},
  {id: "webm1-038", kp: "CSS·背景渐变与盒子模型", type: "judge", stem: "filter: blur(3px) 用于把元素设置为半透明。（　）", options: ["正确", "错误"], answer: [1], analysis: "filter: blur(3px) 是模糊效果，设置半透明应用 opacity。", difficulty: 2},
  {id: "webm1-039", kp: "JS·定时器", type: "judge", stem: "setInterval() 的第二个参数是触发间隔的毫秒数，传入函数作为参数时函数名后不带括号。（　）", options: ["正确", "错误"], answer: [0], analysis: "setInterval() 第二个参数确为毫秒间隔，传入函数名时不带括号，说法正确。", difficulty: 2},
  {id: "webm1-040", kp: "JS·事件基础与BOM", type: "judge", stem: "", options: ["正确", "错误"], answer: [0], analysis: "document.getElementsByClassName() 确实按 class 获取元素集合（HTMLCollection）。", difficulty: "document.getElementsByClassName() 根据 class 获取元素集合。（　）"},
  {id: "webm1-041", kp: "HTML·行内标签与表单元素", type: "short", stem: "【编程题】根据以下需求，将 HTML5 注册表单代码补充完整。\n要求：① 用户名为文本框，显示提示文字“请输入用户名”且必填；② 邮箱为 HTML5 邮箱类型且必填；③ 年龄为数字类型，取值 18~60、步长 1；④ 性别用 select + option 提供“男/女”两个选项；⑤ 简介用 textarea，可见行数 4；⑥ 提交按钮文字为“注册”，类名为 sub。\n<form action=\"reg.html\" method=\"post\">\n用户名：<input 1.______________________ /> <br/>\n邮箱：<input 2.______________________ /> <br/>\n年龄：<input 3.______________________ /> <br/>\n性别：<select name=\"gender\"> 4.______________________ </select> <br/>\n简介：<textarea 5.______________________ ></textarea> <br/>\n<input 6.______________________ />\n</form>", options: null, answer: "<form action=\"reg.html\" method=\"post\">\n用户名：<input type=\"text\" name=\"username\" placeholder=\"请输入用户名\" required /> <br/>\n邮箱：<input type=\"email\" name=\"email\" required /> <br/>\n年龄：<input type=\"number\" name=\"age\" min=\"18\" max=\"60\" step=\"1\" /> <br/>\n性别：<select name=\"gender\">\n    <option value=\"男\">男</option>\n    <option value=\"女\">女</option>\n</select> <br/>\n简介：<textarea name=\"intro\" rows=\"4\"></textarea> <br/>\n<input type=\"submit\" value=\"注册\" class=\"sub\" />\n</form>", analysis: "要点：文本框 placeholder + required；邮箱 type=\"email\" + required；数字 type=\"number\" + min=\"18\" + max=\"60\" + step=\"1\"；性别用 select + option；简介 textarea rows=\"4\"；提交按钮 value=\"注册\"、class=\"sub\"。对应 6 处填空：1.type=\"text\" name=\"username\" placeholder=\"请输入用户名\" required；2.type=\"email\" name=\"email\" required；3.type=\"number\" name=\"age\" min=\"18\" max=\"60\" step=\"1\"；4.<option value=\"男\">男</option><option value=\"女\">女</option>；5.name=\"intro\" rows=\"4\"；6.type=\"submit\" value=\"注册\" class=\"sub\"。", difficulty: 3},
  {id: "webm1-042", kp: "JS·字符串与数组", type: "short", stem: "【编程题】编写 JavaScript 程序，完成字符串与数组处理。\n要求：给定字符串 \"HTML,CSS,JavaScript,BOM\"，先用 split(\",\") 拆分，再把每个元素转为大写后存入新数组，最后用 join(\" | \") 连接并用 document.write() 输出；再用 indexOf 判断新数组是否包含 \"CSS\"，包含则用 alert() 提示“包含 CSS”。", options: null, answer: "var str = \"HTML,CSS,JavaScript,BOM\";\nvar arr = str.split(\",\");\nvar upperArr = [];\nfor (var i = 0; i < arr.length; i++) {\n    upperArr.push(arr[i].toUpperCase());\n}\ndocument.write(upperArr.join(\" | \"));\nif (upperArr.indexOf(\"CSS\") !== -1) {\n    alert(\"包含 CSS\");\n}", analysis: "要点：split(\",\") 拆分；逐项 toUpperCase() 存入新数组；join(\" | \") 连接并用 document.write() 输出；用 indexOf(\"CSS\") !== -1 判断并 alert(\"包含 CSS\")。", difficulty: 3},
  /* ==== Web 前端技术 · 模拟考 1 结束 ==== */

  /* ==================== HTML · 文档结构与基本标签 ==================== */
  {
    id: "html-001", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "一个 HTML 文档由哪两大部分组成？",
    options: ["<head> 和 <body>", "<title> 和 <meta>", "<html> 和 <css>", "<form> 和 <table>"],
    answer: [0],
    analysis: "HTML 文档由 head 与 body 两大部分组成；head 中包含 title（文档标题）与 meta（元数据）等。",
    difficulty: 1
  },
  {
    id: "html-002", kp: "HTML·文档结构与基本标签", type: "judge",
    stem: "<meta> 标签位于 <head> 中，可以包含 charset、keywords、description 等属性。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "meta 是元数据标签，位于 head 中，包含 content、charset、keywords、description 等属性。",
    difficulty: 1
  },
  {
    id: "html-003", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "下列属于\u201c块标签\u201d（不论内容多少都占一行）的是？",
    options: ["<span>", "<p>", "<img>", "<input>"],
    answer: [1],
    analysis: "p（段落）是块标签，占一行；span、img、input 属于行内标签，可以排在一行内。",
    difficulty: 1
  },
  {
    id: "html-004", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "水平线标签的正确写法是？",
    options: ["<hr/>", "<line/>", "<hrz/>", "<h1/>"],
    answer: [0],
    analysis: "水平线标签写法为 <hr/>，注意不是 <line>。",
    difficulty: 1
  },
  {
    id: "html-005", kp: "HTML·文档结构与基本标签", type: "multiple",
    stem: "下列常用于页面布局的标签有（多选）？",
    options: ["<ul> 无序列表", "<dl> 定义列表", "<table> 表格", "<title> 文档标题"],
    answer: [0, 1, 2],
    analysis: "有序列表 ol/li、无序列表 ul/li、定义列表 dl/dt/dd、表格 table、div 等常用于布局；title 位于 head 中，用于定义文档标题。",
    difficulty: 2
  },
  {
    id: "html-006", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "定义列表 <dl> 中，表示\u201c标题\u201d的标签是？",
    options: ["<dd>", "<dt>", "<dl>", "<div>"],
    answer: [1],
    analysis: "dl 表示列表，dt 表示 title（标题），dd 表示 detail（详情）。",
    difficulty: 2
  },
  {
    id: "html-007", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "表格中表头单元格应使用哪个标签？",
    options: ["<td>", "<th>", "<tr>", "<caption>"],
    answer: [1],
    analysis: "表格中 tr 表示行、td 表示列、th 表示表头单元格。",
    difficulty: 1
  },
  {
    id: "html-008", kp: "HTML·文档结构与基本标签", type: "judge",
    stem: "表格的 colspan（跨列）与 rowspan（跨行）属性都必须指定在 <td> 中。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "表格高级属性 border、width 以及 colspan、rowspan 都要指定在 td 中。",
    difficulty: 2
  },
  {
    id: "html-009", kp: "HTML·文档结构与基本标签", type: "multiple",
    stem: "下列属于表格分组标签（常用于统计报表）的有（多选）？",
    options: ["<caption> 表格标题", "<thead> 表头", "<tbody> 表格体", "<tfoot> 表脚"],
    answer: [0, 1, 2, 3],
    analysis: "表格分组标签：caption 标题（如年终统计报表）、thead + th 表头（如月份、收入）、tbody 表格体、tfoot 表脚（如总计）。",
    difficulty: 2
  },
  {
    id: "html-010", kp: "HTML·文档结构与基本标签", type: "single",
    stem: "<form> 表单的 action 属性的作用是？",
    options: ["表单名字", "提交时调用的方法", "提交时跳转的地址", "表单边框样式"],
    answer: [2],
    analysis: "form：name 表单名字；method 表单提交时调用的方法；action 表单提交时跳转的地址。",
    difficulty: 2
  },

  /* ==================== HTML · 行内标签与表单元素 ==================== */
  {
    id: "html-011", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "<img> 图像标签的 title 属性的作用是？",
    options: ["指定图片地址", "显示提示信息", "设置图片宽度", "设置图片替代文本"],
    answer: [1],
    analysis: "img 的 title 属性用于显示提示信息；图片地址由 src 指定。",
    difficulty: 1
  },
  {
    id: "html-012", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "相对路径中以\u201c../\u201d开头表示？",
    options: ["当前目录", "上一级目录", "根目录", "下一级目录"],
    answer: [1],
    analysis: "直接写子目录表示当前目录下（如 img1/computer1.png）；./ 开头表示当前目录；../ 开头表示上一级目录。",
    difficulty: 2
  },
  {
    id: "html-013", kp: "HTML·行内标签与表单元素", type: "judge",
    stem: "一组 radio 单选框要实现\u201c只能选一个\u201d，多个 radio 的 name 必须定义为相同。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "radio 单选框：多个 radio 的 name 必须定义同名，才能形成一组单选。",
    difficulty: 1
  },
  {
    id: "html-014", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "<textarea> 多行文本域中，规定文本区内可见行数的属性是？",
    options: ["cols", "rows", "size", "maxlength"],
    answer: [1],
    analysis: "textarea：rows 规定文本区内的可见行数，cols 规定可见宽度（字符个数）。",
    difficulty: 2
  },
  {
    id: "html-015", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "网页中的列表框（下拉列表）应使用哪组标签？",
    options: ["<select> 和 <option>", "<input type=\"list\">", "<ul> 和 <li>", "<list> 和 <item>"],
    answer: [0],
    analysis: "列表框由 select + option 构成，size 为初始显示的选项个数。",
    difficulty: 2
  },
  {
    id: "html-016", kp: "HTML·行内标签与表单元素", type: "blank",
    stem: "<input type=\"____\"> 表示密码框。（填写 type 的取值）",
    options: null,
    answer: ["password"],
    analysis: "type=\"password\" 为密码框；text 为文本框；file 为文件域；hidden 为隐藏域。",
    difficulty: 1
  },
  {
    id: "html-017", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "使输入框变为只读（不可修改）状态，应使用哪个属性？",
    options: ["readOnly", "disabled", "hidden", "required"],
    answer: [0],
    analysis: "input 的两个常用状态属性：readOnly 只读、disabled 失效（禁用）。",
    difficulty: 2
  },
  {
    id: "html-018", kp: "HTML·行内标签与表单元素", type: "single",
    stem: "<input type=\"file\"> 表示的是？",
    options: ["文件域", "隐藏域", "按钮", "复选框"],
    answer: [0],
    analysis: "type=\"file\" 是文件域，默认会有是否选中文件的文本提示。",
    difficulty: 1
  },

  /* ==================== HTML · DOCTYPE 与 H5 新特性 ==================== */
  {
    id: "html-019", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "HTML5 的 DOCTYPE 声明写法是？",
    options: ["<!DOCTYPE html>", "<!DOCTYPE HTML PUBLIC \"-//W3C//DTD HTML 4.01//EN\">", "<doctype html5>", "<!HTML5>"],
    answer: [0],
    analysis: "HTML5 的文档类型声明写法为 <!DOCTYPE html>。",
    difficulty: 1
  },
  {
    id: "html-020", kp: "HTML·DOCTYPE与H5新特性", type: "judge",
    stem: "HTML4.01 的 Strict（严格型）允许使用框架集（Framesets）。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "HTML4.01 的三种类型中只有 Frameset 型允许框架集；Strict 与 Transitional 都不允许框架集。",
    difficulty: 2
  },
  {
    id: "html-021", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "HTML4.01 的 Transitional（过渡型）的特点是？",
    options: [
      "包括展示性的和弃用的元素（如 font），但不允许框架集",
      "不包括展示性元素，允许框架集",
      "不允许使用任何元素",
      "允许框架集且支持 XML"
    ],
    answer: [0],
    analysis: "HTML4.01 Strict 不包括展示性/弃用元素且不允许框架集；Transitional 包括展示性/弃用元素（如 font）但不允许框架集；Frameset 都支持并允许框架集。",
    difficulty: 2
  },
  {
    id: "html-022", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "XHTML 与 HTML 相比，其显著特点是？",
    options: ["以格式正确的 XML 来编写标记", "不支持表格", "不能定义样式", "不允许使用超链接"],
    answer: [0],
    analysis: "XHTML 的 Strict/Transitional/Frameset 三种类型均要求以格式正确的 XML 来编写标记。",
    difficulty: 2
  },
  {
    id: "html-023", kp: "HTML·DOCTYPE与H5新特性", type: "multiple",
    stem: "下列属于 HTML5 新增结构元素的有（多选）？",
    options: ["<header>", "<footer>", "<article>", "<font>"],
    answer: [0, 1, 2],
    analysis: "H5 结构元素：header、section / article、footer；font 是 HTML4 的弃用展示性元素。",
    difficulty: 2
  },
  {
    id: "html-024", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "用于在网页中嵌入视频和音频的 H5 标签组是？",
    options: ["<video> 和 <audio>", "<movie> 和 <sound>", "<media> 和 <play>", "<embed> 和 <flash>"],
    answer: [0],
    analysis: "H5 新增 <video> 视频与 <audio> 音频标签；另有 <strong> 加粗、<em>/<i> 斜体。",
    difficulty: 2
  },
  {
    id: "html-025", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "H5 表单属性 required 的作用是？",
    options: [
      "规定输入项不能为空",
      "设置输入项只读",
      "隐藏该元素",
      "设置默认值"
    ],
    answer: [0],
    analysis: "required 规定不能为空：checkbox 加上 required 就必须选中；同一个 name 的多个 radio 只需选中一个。",
    difficulty: 2
  },
  {
    id: "html-026", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "pattern 正则校验规则中 \\w 的含义是？",
    options: ["字母、数字、下划线", "只能是数字", "只能是字母", "任意字符"],
    answer: [0],
    analysis: "\\d 必须是数字；\\w 是字母、数字、下划线；\\. 表示此位置必须输入点号。",
    difficulty: 2
  },
  {
    id: "html-027", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "正则区间 {1,9} 表示？",
    options: ["必须 9 个", "1 个到 9 个之间", "至少 10 个", "最多 1 个"],
    answer: [1],
    analysis: "{} 定义区间个数：{9} 必须 9 个；{1,9} 用逗号定义区间，表示 1 个到 9 个之间。",
    difficulty: 2
  },
  {
    id: "html-028", kp: "HTML·DOCTYPE与H5新特性", type: "judge",
    stem: "正则数量限制中，+ 代表至少 1 个、无上限。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "+ 至少 1 个无上限；* 至少 0 个无上限；? 代表 0 或 1 个；. 代表任意字符（除换行）。",
    difficulty: 2
  },
  {
    id: "html-029", kp: "HTML·DOCTYPE与H5新特性", type: "single",
    stem: "pattern 正则中\u201c^1\u201d表示？",
    options: ["以 1 开头", "以 1 结尾", "只能输入 1", "匹配任意数字"],
    answer: [0],
    analysis: "^ 用于开始位置的内容定义（如 ^1 以 1 开头），$ 用于结束位置的定义。",
    difficulty: 2
  },

  /* ==================== CSS · 语法与引入方式 ==================== */
  {
    id: "css-001", kp: "CSS·语法与引入方式", type: "single",
    stem: "CSS 三种引入方式中，优先级最高的是？",
    options: ["行内样式（标签上的 style 属性）", "内部样式表（<style> 标签）", "外部样式表（link / @import）", "与引入方式无关"],
    answer: [0],
    analysis: "优先级遵循就近原则：行内最优先，内部次之，外部再次。",
    difficulty: 2
  },
  {
    id: "css-002", kp: "CSS·语法与引入方式", type: "multiple",
    stem: "引入外部 CSS 样式表的写法有（多选）？",
    options: ["<link href=\"\" rel=\"stylesheet\" type=\"text/css\"/>", "@import", "<style> 标签", "标签上的 style 属性"],
    answer: [0, 1],
    analysis: "外部引入有两种写法：<link> 与 @import；<style> 属于内部样式，style 属性属于行内样式。",
    difficulty: 2
  },
  {
    id: "css-003", kp: "CSS·语法与引入方式", type: "single",
    stem: "CSS 声明块内部各条声明之间用什么符号分隔？",
    options: ["分号 ;", "逗号 ,", "冒号 :", "空格"],
    answer: [0],
    analysis: "选择器名字后用 {} 包裹声明块，声明块内部用 ; 分隔各条声明。",
    difficulty: 1
  },

  /* ==================== CSS · 选择器 ==================== */
  {
    id: "css-004", kp: "CSS·选择器", type: "single",
    stem: "基本选择器的优先级从高到低是？",
    options: ["id → 类 → 标签", "标签 → 类 → id", "类 → id → 标签", "标签 → id → 类"],
    answer: [0],
    analysis: "优先级：id → 类 → 标签，遵循范围越小优先级越高的原则；可用 !important 调整优先级；全局选择器为 *。",
    difficulty: 2
  },
  {
    id: "css-005", kp: "CSS·选择器", type: "single",
    stem: "属性选择器 [class^=\"top\"] 的含义是？",
    options: ["class 以 top 开头的所有标签", "class 以 top 结尾的所有标签", "class 包含 top 的所有标签", "class 等于 top 的所有标签"],
    answer: [0],
    analysis: "^ 开头匹配、$ 结尾匹配、* 包含匹配；这三类匹配均区分大小写。",
    difficulty: 2
  },
  {
    id: "css-006", kp: "CSS·选择器", type: "single",
    stem: "属性选择器 [title~=flower] 的含义是？",
    options: ["title 属性包含 flower 这个单词的所有元素", "title 属性等于 flower 的所有元素", "title 属性以 flower 开头的所有元素", "没有 title 属性的元素"],
    answer: [0],
    analysis: "~ 是单词匹配：title 属性包含\u201cflower\u201d单词的所有元素；与 * 的字符包含匹配不同。",
    difficulty: 3
  },
  {
    id: "css-007", kp: "CSS·选择器", type: "single",
    stem: "CSS 子选择器（只针对儿子元素生效）的间隔符是？",
    options: [">", "空格", "+", "~"],
    answer: [0],
    analysis: "子选择器用 > ，只对儿子元素生效、对孙子元素无效；后代选择器用空格，可作用到无限层次后代。",
    difficulty: 1
  },
  {
    id: "css-008", kp: "CSS·选择器", type: "single",
    stem: "通用兄弟选择器（~）的作用是？",
    options: ["选择第一个元素之后的所有同级元素（向下）", "只选中紧邻的第一个兄弟元素", "选中父元素", "选中所有后代元素"],
    answer: [0],
    analysis: "+ 是相邻兄弟（第一个相邻的元素），~ 是通用兄弟（之后所有同级元素），均向下作用。",
    difficulty: 2
  },
  {
    id: "css-009", kp: "CSS·选择器", type: "judge",
    stem: "后代选择器用空格间隔，可作用到无限间隔层次的后代。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "后代选择器以空格间隔，可作用于无限间隔层次的后代元素。",
    difficulty: 1
  },
  {
    id: "css-010", kp: "CSS·选择器", type: "single",
    stem: "结构伪类 li:nth-child(odd) 选择的是？",
    options: ["li 中的奇数项", "li 中的偶数项", "class 为 odd 的 li", "最后一个 li"],
    answer: [0],
    analysis: "nth-child(odd) 按位置选择奇数项、nth-child(even) 选择偶数项；注意与 jQuery 过滤选择器的 even/odd 用法相反。",
    difficulty: 3
  },
  {
    id: "css-011", kp: "CSS·选择器", type: "single",
    stem: "要同时匹配多个选择器（选择器组合），应用什么符号分隔？",
    options: ["英文逗号 ,", "空格", "分号 ;", "加号 +"],
    answer: [0],
    analysis: "用英文逗号分隔多个选择器，可同时匹配多个选择器。",
    difficulty: 1
  },
  {
    id: "css-012", kp: "CSS·选择器", type: "single",
    stem: "父级元素下选中\u201c同为 p 标签\u201d的第一个元素，应使用？",
    options: ["p:first-of-type", "p:first-child", "p:only-child", "p:last-child"],
    answer: [0],
    analysis: "p:first-child 要求父级下第一个子元素必须是 p；当选中的标签必须也是 p 标签时，用 p:first-of-type / p:last-of-type / p:nth-of-type(2)。",
    difficulty: 3
  },

  /* ==================== CSS · 字体文本与列表 ==================== */
  {
    id: "css-013", kp: "CSS·字体文本与列表", type: "single",
    stem: "设置文字为斜体应使用？",
    options: ["font-style: italic", "font-weight: italic", "text-style: italic", "font-family: italic"],
    answer: [0],
    analysis: "font-style: italic 表示斜体；font-weight 控制加粗（bold 等价于 strong）。",
    difficulty: 1
  },
  {
    id: "css-014", kp: "CSS·字体文本与列表", type: "single",
    stem: "让单行文本在固定高度的盒子中垂直居中的方法是？",
    options: ["height 与 line-height 设为相等", "text-align: middle", "margin: auto 0", "float: middle"],
    answer: [0],
    analysis: "line-height 与 font-size、height 配合：height 与 line-height 相等时可实现垂直居中。",
    difficulty: 2
  },
  {
    id: "css-015", kp: "CSS·字体文本与列表", type: "single",
    stem: "设置\u201c首行文本缩进\u201d的属性是？",
    options: ["text-indent", "text-align", "text-decoration", "padding-left"],
    answer: [0],
    analysis: "text-indent 用于首行文本缩进；text-align 水平对齐；text-decoration 下划线/删除线。",
    difficulty: 1
  },
  {
    id: "css-016", kp: "CSS·字体文本与列表", type: "single",
    stem: "a 标签伪类的设置顺序应为？",
    options: ["link → visited → hover → active", "hover → link → visited → active", "active → hover → visited → link", "visited → link → hover → active"],
    answer: [0],
    analysis: "设置顺序：link → visited → hover → active（开始、结束、中间过程）；作用顺序为 link → hover → active → visited。",
    difficulty: 3
  },
  {
    id: "css-017", kp: "CSS·字体文本与列表", type: "judge",
    stem: "列表同时设置 list-style-image（图片）和 list-style-type（样式）时，以图片优先。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "list-style 集合写法对顺序没有要求；若列表同时设置图片和样式，以图片优先。",
    difficulty: 2
  },
  {
    id: "css-018", kp: "CSS·字体文本与列表", type: "single",
    stem: "去掉列表项目符号常用的写法是？",
    options: ["list-style-type: none", "list-style: auto", "list-type: hidden", "list-decoration: none"],
    answer: [0],
    analysis: "list-style-type 常用 none 表示无样式；list-style-image 可用图片代替列表符号。",
    difficulty: 1
  },

  /* ==================== CSS · 背景渐变与盒子模型 ==================== */
  {
    id: "css-019", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "background: linear-gradient(to bottom, orange, blue) 的效果是？",
    options: ["向下由橙色渐变到蓝色", "向右由蓝色渐变到橙色", "椭圆径向渐变", "无效写法"],
    answer: [0],
    analysis: "linear-gradient(to bottom, orange, blue) 表示向下由橙色渐变到蓝色；to bottom right 表示向下向右渐变。",
    difficulty: 2
  },
  {
    id: "css-020", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "background-image: radial-gradient(ellipse, red, yellow, green) 表示？",
    options: ["以椭圆方式由内向外渐变", "线性渐变", "重复渐变", "从上到下的线性渐变"],
    answer: [0],
    analysis: "径向渐变 radial-gradient 以椭圆方式由内向外渐变，也可使用百分比控制各色位置。",
    difficulty: 2
  },
  {
    id: "css-021", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "border-width、border-color 集合定义的顺序是？",
    options: ["上 → 右 → 下 → 左", "上 → 下 → 左 → 右", "左 → 上 → 右 → 下", "下 → 左 → 上 → 右"],
    answer: [0],
    analysis: "集合定义顺序为上 → 右 → 下 → 左；也可单独定义，如 border-top-color: red。",
    difficulty: 2
  },
  {
    id: "css-022", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "border-radius: 20px 10px 50px 30px; 四个值对应的角依次是？",
    options: ["左上 → 右上 → 右下 → 左下", "左下 → 右下 → 右上 → 左上", "右上 → 左上 → 左下 → 右下", "上 → 右 → 下 → 左"],
    answer: [0],
    analysis: "border-radius 四值顺序：左上 → 右上 → 右下 → 左下。",
    difficulty: 3
  },
  {
    id: "css-023", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "用 border-radius 把元素设置为圆形的条件是？",
    options: ["宽度 = 高度，且 border-radius 为 50%", "宽度为高度的 2 倍", "border-radius 为 100%", "只需写 border-radius: circle"],
    answer: [0],
    analysis: "圆形：宽度 = 高度，并设置 border-radius 为 50%；椭圆形：宽度 ≠ 高度，设置为 50%。",
    difficulty: 2
  },
  {
    id: "css-024", kp: "CSS·背景渐变与盒子模型", type: "multiple",
    stem: "box-shadow 阴影的参数包括（多选）？",
    options: ["x 轴偏移", "y 轴偏移", "阴影颜色", "字体颜色"],
    answer: [0, 1, 2],
    analysis: "box-shadow 参数：x 轴偏移、y 轴偏移、模糊拓展范围、模糊拓展增强范围、阴影颜色、阴影类型（inset 内阴影）；可同时定义多个阴影，用逗号隔开。",
    difficulty: 2
  },
  {
    id: "css-025", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "固定宽度的块元素实现左右水平居中的写法是？",
    options: ["margin: 0 auto;", "margin: auto 0;", "text-align: middle;", "float: center;"],
    answer: [0],
    analysis: "margin: 0 auto 实现左右居中（块元素、固定宽度）；margin: auto 0 无效。",
    difficulty: 2
  },
  {
    id: "css-026", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "盒子总宽度的计算公式是？",
    options: ["content + padding + border + margin", "content + margin", "content + padding", "width 属性值即总宽度"],
    answer: [0],
    analysis: "总宽度 = 内容 + 内边距 + 边框 + 外边距，即 content + padding + border + margin。",
    difficulty: 2
  },
  {
    id: "css-027", kp: "CSS·背景渐变与盒子模型", type: "single",
    stem: "box-sizing 取值 border-box 的含义是？",
    options: ["设定的宽度和高度包含内边距和边框", "设定的宽度和高度不包含内边距和边框", "只包含边框不包含内边距", "只包含内容"],
    answer: [0],
    analysis: "content-box（默认）：宽高不含 padding 和 border；border-box：宽高包含 padding 和 border；与图片结合时 border-box 会使图片变小。",
    difficulty: 2
  },
  {
    id: "css-028", kp: "CSS·背景渐变与盒子模型", type: "judge",
    stem: "margin: auto 0; 可以实现块元素的左右居中。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "左右居中应写 margin: 0 auto；margin: auto 0 无效。",
    difficulty: 2
  },

  /* ==================== CSS · 浮动定位与居中 ==================== */
  {
    id: "css-029", kp: "CSS·浮动定位与居中", type: "single",
    stem: "display: inline-block 的特点是？",
    options: ["既可以定义宽和高，又可以在一行中排列", "只能定义宽高，不能与其他元素同行", "只能同行排列，不能定义宽高", "在文档流中消失"],
    answer: [0],
    analysis: "inline-block 既能定义宽高又能一行排列；display: none 使元素在文档流中消失。",
    difficulty: 1
  },
  {
    id: "css-030", kp: "CSS·浮动定位与居中", type: "multiple",
    stem: "清除 inline-block 元素之间空隙（空白折叠现象）的方法有（多选）？",
    options: ["去除回车，将标签写在一行", "给父元素添加 word-spacing", "给父元素设置 font-size: 0px;", "给父元素添加 border"],
    answer: [0, 1, 2],
    analysis: "清除空隙的方法：去除回车将标签写在一行；给父元素添加 word-spacing；给父元素设置 font-size: 0px。",
    difficulty: 2
  },
  {
    id: "css-031", kp: "CSS·浮动定位与居中", type: "single",
    stem: "clear: both 的含义是？",
    options: ["左右两侧都不允许浮动元素", "只允许左侧有浮动元素", "只允许右侧有浮动元素", "清除元素的所有样式"],
    answer: [0],
    analysis: "clear：left 左侧不允许浮动元素、right 右侧不允许、both 左右都不允许、none 允许（默认）。",
    difficulty: 1
  },
  {
    id: "css-032", kp: "CSS·浮动定位与居中", type: "single",
    stem: "overflow: auto 的效果是？",
    options: ["根据内容大小自动增加滚动条", "始终显示滚动条", "裁剪内容且不显示滚动条", "不裁剪内容"],
    answer: [0],
    analysis: "overflow：auto 根据内容自动增加滚动条；hidden 裁剪内容保证页面效果；visible 不裁剪。",
    difficulty: 1
  },
  {
    id: "css-033", kp: "CSS·浮动定位与居中", type: "single",
    stem: "position: fixed 固定定位的参照物是？",
    options: ["浏览器（窗口）位置", "元素原来的位置", "最近的父级元素", "文档顶部"],
    answer: [0],
    analysis: "fixed 相对浏览器位置定位，不保留原来的位置，脱离文档流。",
    difficulty: 2
  },
  {
    id: "css-034", kp: "CSS·浮动定位与居中", type: "single",
    stem: "position: relative 相对定位的特点是？",
    options: ["相对自己原来的位置偏移，且保留原来的位置", "脱离文档流", "相对浏览器窗口定位", "不能与 float 配合使用"],
    answer: [0],
    analysis: "relative 相对自己原来的位置，可用 right/left/bottom/top 指定偏移（可取负值），保留原位置，可结合 float 使用。",
    difficulty: 2
  },
  {
    id: "css-035", kp: "CSS·浮动定位与居中", type: "single",
    stem: "position: absolute 绝对定位的参照是？",
    options: ["离本元素最近的父级元素；未定义父级元素时相对 body", "总是相对浏览器窗口", "总是相对自身原位置", "相对兄弟元素"],
    answer: [0],
    analysis: "absolute 相对离本元素最近的父级元素定位（注意父级本身有 padding），未定义父级元素时相对 body；可脱离文档流与父级宽高限制。",
    difficulty: 2
  },
  {
    id: "css-036", kp: "CSS·浮动定位与居中", type: "single",
    stem: "关于 z-index，下列说法正确的是？",
    options: ["值越大越在上面，默认值为 0", "值越小越在上面", "默认值为 1", "不需要任何条件即可生效"],
    answer: [0],
    analysis: "z-index 调整堆叠顺序：值越大越在上面，默认值 0，-1 在最底层；需结合 position 定位使用。",
    difficulty: 2
  },
  {
    id: "css-037", kp: "CSS·浮动定位与居中", type: "single",
    stem: "opacity: 0.5 的效果是？",
    options: ["元素透明度 50%，文字和背景色都透明", "元素宽度变为 50%", "只有背景色透明", "无效写法"],
    answer: [0],
    analysis: "opacity 取值 0 到 1，样式中的文字、背景色都会进行透明处理；filter: opacity(0.5) 与 blur(3px) 分别是透明和模糊滤镜。",
    difficulty: 2
  },

  /* ==================== JS · 变量与数据类型 ==================== */
  {
    id: "js-001", kp: "JS·变量与数据类型", type: "single",
    stem: "使用 var 声明变量但未赋值时，变量的值是？",
    options: ["undefined", "null", "0", "空字符串"],
    answer: [0],
    analysis: "只声明不赋值时，变量的值为 undefined。",
    difficulty: 1
  },
  {
    id: "js-002", kp: "JS·变量与数据类型", type: "single",
    stem: "typeof null 的返回值是？",
    options: ["\"object\"", "\"null\"", "\"undefined\"", "\"boolean\""],
    answer: [0],
    analysis: "typeof null 返回 object 是历史遗留行为，不能用 typeof 区分 null 与对象。",
    difficulty: 2
  },
  {
    id: "js-003", kp: "JS·变量与数据类型", type: "judge",
    stem: "null == undefined 宽松比较结果为 true，但 null === undefined 严格比较结果为 false。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "null 与 undefined 都表示\u201c没有值\u201d，宽松比较相等，但含义不同，严格比较不相等。",
    difficulty: 2
  },
  {
    id: "js-004", kp: "JS·变量与数据类型", type: "single",
    stem: "JavaScript 中判断数据类型使用的运算符是？",
    options: ["typeof", "instanceof", "typeofdata", "typecheck"],
    answer: [0],
    analysis: "使用 typeof 判断数据类型，如 typeof(width)、typeof(width1)。",
    difficulty: 1
  },

  /* ==================== JS · 字符串与数组 ==================== */
  {
    id: "js-005", kp: "JS·字符串与数组", type: "single",
    stem: "字符串 \"abcdef\" 执行 substring(1,3) 的结果是？",
    options: ["\"bc\"", "\"bcd\"", "\"b\"", "\"abc\""],
    answer: [0],
    analysis: "substring(a,b) 按位置截取，返回从 a 到 b 之间的字符串（不含 b），下标从 0 开始。",
    difficulty: 2
  },
  {
    id: "js-006", kp: "JS·字符串与数组", type: "single",
    stem: "substr(a,b) 的截取规则是？",
    options: ["从位置 a 开始截取 b 个字符", "从位置 a 截取到位置 b", "截取最后 b 个字符", "从位置 b 开始截取 a 个字符"],
    answer: [0],
    analysis: "substr 按个数截取：从位置 a 开始截取 b 个字符；注意与 substring（按位置，不含 b）区分。",
    difficulty: 2
  },
  {
    id: "js-007", kp: "JS·字符串与数组", type: "single",
    stem: "用分隔符把字符串切分成数组的方法是？",
    options: ["split()", "join()", "substring()", "search()"],
    answer: [0],
    analysis: "split('a') 用 a 作为分隔符把字符串切分成数组；join 是把数组元素转成字符串。",
    difficulty: 1
  },
  {
    id: "js-008", kp: "JS·字符串与数组", type: "single",
    stem: "关于 search(exp) 方法，下列说法正确的是？",
    options: [
      "参数可以是子串或正则表达式，正则加 i 可忽略大小写",
      "只能传入子串，不能传正则",
      "返回匹配到的子串内容",
      "从字符串末尾向前查找"
    ],
    answer: [0],
    analysis: "search(exp) 查找字符串位置，参数可以是子串或正则表达式，正则加 i 可忽略大小写。",
    difficulty: 2
  },
  {
    id: "js-009", kp: "JS·字符串与数组", type: "single",
    stem: "数组 join() 方法不传分隔符时，等同于？",
    options: ["toString()", "concat()", "push()", "slice()"],
    answer: [0],
    analysis: "join 把数组元素转换成字符串，中间可加分隔符；没有分隔符时等同于 toString()。",
    difficulty: 2
  },
  {
    id: "js-010", kp: "JS·字符串与数组", type: "judge",
    stem: "push 方法向数组增加元素时，不受数组初始大小的限制。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "push 增加数组元素，不受初始大小限制。",
    difficulty: 1
  },
  {
    id: "js-011", kp: "JS·字符串与数组", type: "single",
    stem: "下列声明数组并赋初始值的写法中，合法的是？",
    options: [
      "var fruit1 = [\"apple\",\"orange\"];",
      "var fruit1 = array(\"apple\",\"orange\");",
      "var fruit1 = list{\"apple\",\"orange\"};",
      "fruit1[] = {\"apple\",\"orange\"};"
    ],
    answer: [0],
    analysis: "两种合法方式：new Array(\"apple\",\"orange\") 或 [\"apple\",\"orange\"]；与 Java 不同，JS 使用 var 即可，元素类型不固定。",
    difficulty: 2
  },

  /* ==================== JS · 运算符、流程控制与函数 ==================== */
  {
    id: "js-012", kp: "JS·运算符与流程控制", type: "single",
    stem: "运算符 % 的作用是？",
    options: ["取余（求模）", "取百分比格式", "幂运算", "除法运算"],
    answer: [0],
    analysis: "% 为取余（求模）运算符。",
    difficulty: 1
  },
  {
    id: "js-013", kp: "JS·运算符与流程控制", type: "single",
    stem: "与 Java 相比，JavaScript 中 switch 语句的特点是？",
    options: ["支持 string 类型", "不支持 default 分支", "只能匹配数字", "不需要 break 也能跳出"],
    answer: [0],
    analysis: "JS 的 switch 比 Java 中的更强，支持 string 类型。",
    difficulty: 2
  },
  {
    id: "js-014", kp: "JS·运算符与流程控制", type: "single",
    stem: "isNaN(x) 返回 true 表示？",
    options: ["x 不能转换为数字（是\u201c非数字\u201d）", "x 是一个数字", "x 为空值", "x 是布尔类型"],
    answer: [0],
    analysis: "isNaN 即 is Not a Number，true 表示\u201c不能转换为数字\u201d；通常 !isNaN(...) 为 true 表示是数字。数字形式字符串（如 \"123\"）判断结果为\u201c可转为数字\u201d。",
    difficulty: 2
  },
  {
    id: "js-015", kp: "JS·运算符与流程控制", type: "single",
    stem: "浏览器端弹出输入框并接收用户输入的函数是？",
    options: ["prompt()", "alert()", "confirm()", "write()"],
    answer: [0],
    analysis: "输入：prompt(提示信息, 输入框的默认值)；alert 为弹窗输出。",
    difficulty: 1
  },
  {
    id: "js-016", kp: "JS·运算符与流程控制", type: "single",
    stem: "把字符串分别解析为整数和浮点数的系统函数是？",
    options: ["parseInt 和 parseFloat", "int() 和 float()", "toInteger 和 toFloat", "Number 和 String"],
    answer: [0],
    analysis: "parseInt 把字符串解析为整数，parseFloat 把字符串解析为浮点数，常与 isNaN 结合校验。",
    difficulty: 1
  },
  {
    id: "js-017", kp: "JS·运算符与流程控制", type: "judge",
    stem: "在函数内部声明的变量属于局部作用域，只在该函数内有效。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "全局作用域：函数外声明，整个脚本可访问；局部作用域：函数内声明，只在该函数内有效。",
    difficulty: 1
  },
  {
    id: "js-018", kp: "JS·运算符与流程控制", type: "single",
    stem: "JavaScript 自定义函数以哪个关键字开头？",
    options: ["function", "def", "var", "func"],
    answer: [0],
    analysis: "自定义函数以 function 开头定义；return 非必须，需要返回结果时再写。",
    difficulty: 1
  },

  /* ==================== JS · 事件基础与 BOM ==================== */
  {
    id: "js-019", kp: "JS·事件基础与BOM", type: "single",
    stem: "页面内容加载完毕之后再执行的事件是？",
    options: ["onload", "onclick", "onscroll", "onchange"],
    answer: [0],
    analysis: "onload：页面内容加载完毕之后再执行；onclick 鼠标点击；onscroll 鼠标滚动触发。",
    difficulty: 1
  },
  {
    id: "js-020", kp: "JS·事件基础与BOM", type: "single",
    stem: "通过 location 实现页面跳转（获取或设置完整 URL）的写法是？",
    options: ["location.href = \"./flower.html\";", "window.url = \"./flower.html\";", "document.link = \"./flower.html\";", "history.href = \"./flower.html\";"],
    answer: [0],
    analysis: "location.href 可获取或设置完整 URL，实现跳转；a 标签也可调用 location 中的属性实现跳转。",
    difficulty: 2
  },
  {
    id: "js-021", kp: "JS·事件基础与BOM", type: "single",
    stem: "重新加载当前页面的方法是？",
    options: ["location.reload()", "location.refresh()", "history.reload()", "window.reload()"],
    answer: [0],
    analysis: "location 对象方法：reload() 重新加载当前页面；replace() 用新页面替换当前页面。",
    difficulty: 1
  },
  {
    id: "js-022", kp: "JS·事件基础与BOM", type: "single",
    stem: "history 对象中实现\u201c后退一步\u201d的写法是？",
    options: ["history.back() 或 history.go(-1)", "history.forward()", "history.go(1)", "location.back()"],
    answer: [0],
    analysis: "history：back() 后退、forward() 前进；go(-1) 后退一步、go(1) 前进一步。",
    difficulty: 2
  },
  {
    id: "js-023", kp: "JS·事件基础与BOM", type: "multiple",
    stem: "下列属于 window 对象常用方法的有（多选）？",
    options: ["alert()", "confirm()", "close()", "push()"],
    answer: [0, 1, 2],
    analysis: "window 常用方法：alert、prompt、confirm、close、open，以及 setTimeout、setInterval；push 是数组方法。",
    difficulty: 1
  },
  {
    id: "js-024", kp: "JS·事件基础与BOM", type: "single",
    stem: "关于 location 对象的属性，下列说法正确的是？",
    options: [
      "host 返回主机和端口，hostname 返回 IP / 主机名",
      "host 与 hostname 完全相同",
      "href 只能获取不能设置",
      "reload 是属性不是方法"
    ],
    answer: [0],
    analysis: "location：host 返回主机和端口；hostname 返回 IP/主机名；href 获取或设置完整 URL；reload() 与 replace() 是方法。",
    difficulty: 2
  },
  {
    id: "js-025", kp: "JS·事件基础与BOM", type: "single",
    stem: "document 对象中返回\u201c来源页面 URL\u201d的属性是？",
    options: ["referrer", "URL", "host", "title"],
    answer: [0],
    analysis: "referrer 返回来源页面的 URL（启动的首页面返回空字符串）；URL 返回当前页面完整地址（注意大写 U），只能获取不能设置。",
    difficulty: 2
  },
  {
    id: "js-026", kp: "JS·事件基础与BOM", type: "single",
    stem: "通过 id 获取标签元素的方法是？",
    options: ["getElementById()", "getElementsByName()", "getElementsByTagName()", "getElementsByClassName()"],
    answer: [0],
    analysis: "getElementById 通过 id 获取；getElementsByName 获取相同 name 的所有标签；getElementsByTagName 按标签类型获取；getElementsByClassName 按 class 获取。",
    difficulty: 1
  },
  {
    id: "js-027", kp: "JS·事件基础与BOM", type: "single",
    stem: "获取或修改标签元素文本内容的属性是？",
    options: ["innerHTML", "value", "textContentOnly", "content"],
    answer: [0],
    analysis: "innerHTML 属性：获取或修改标签元素的文本内容。",
    difficulty: 1
  },
  {
    id: "js-028", kp: "JS·事件基础与BOM", type: "single",
    stem: "document.write() 的作用是？",
    options: ["把内容写入到 body 中", "把内容写入控制台", "把内容写入 cookie", "修改当前页面 URL"],
    answer: [0],
    analysis: "write() 把内容写入到 body 中；参数为空时不写入可见内容。",
    difficulty: 1
  },

  /* ==================== JS · Date 与 Math ==================== */
  {
    id: "js-029", kp: "JS·Date与Math", type: "judge",
    stem: "Date 对象的 getMonth() 返回的月份从 1 开始，与实际月份一致。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "getMonth() 获取月份，从 0 开始，比实际月份少 1。",
    difficulty: 2
  },
  {
    id: "js-030", kp: "JS·Date与Math", type: "single",
    stem: "Date 对象的 getDay() 返回 0 时表示？",
    options: ["星期日", "星期一", "星期六", "无效值"],
    answer: [0],
    analysis: "getDay() 获取星期，取值 0–6，周日为 0；getDate() 获取号数（几号）。",
    difficulty: 2
  },
  {
    id: "js-031", kp: "JS·Date与Math", type: "single",
    stem: "生成 1~100 范围内随机整数的正确写法是？",
    options: [
      "Math.floor(Math.random()*100+1)",
      "Math.random(1,100)",
      "Math.round(Math.random())*100",
      "Math.floor(Math.random()*99)"
    ],
    answer: [0],
    analysis: "公式：Math.floor(Math.random() * (高位数 - 低位数 + 1) + 低位数)；1~100 即 Math.floor(Math.random()*100+1)；0~6 为 Math.floor(Math.random()*7)。",
    difficulty: 3
  },
  {
    id: "js-032", kp: "JS·Date与Math", type: "single",
    stem: "Math.round(x) 的作用是？",
    options: ["四舍五入取整", "向下取整", "返回 0–1 之间的随机数", "取绝对值"],
    answer: [0],
    analysis: "round(x) 四舍五入取整；random() 返回 0–1 之间的随机数。",
    difficulty: 1
  },

  /* ==================== JS · 定时器 ==================== */
  {
    id: "js-033", kp: "JS·定时器", type: "judge",
    stem: "setTimeout 是一次性延时器，setInterval 是按间隔循环触发的定时器。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "setTimeout() 延时器只执行一次（第一参数为执行动作，第二参数为延时毫秒数）；setInterval() 按第二参数的间隔毫秒数循环触发。",
    difficulty: 2
  },
  {
    id: "js-034", kp: "JS·定时器", type: "single",
    stem: "清除 setInterval 循环触发器的方法是？",
    options: ["clearInterval()", "clearTimeout()", "stopInterval()", "removeInterval()"],
    answer: [0],
    analysis: "clearInterval(动作) 清除触发器停止动作；clearTimeout(动作) 用于删除 setTimeout 定时器。",
    difficulty: 2
  },

  /* ==================== Web 前端 · 简答题（web-s01~s10） ==================== */
  {
    id: "web-s01", kp: "HTML·文档结构与基本标签", type: "short",
    stem: "简述一个完整 HTML 文档的基本结构，并说明 DOCTYPE、<head>、<body> 各自的作用。",
    options: null,
    answer: "HTML 文档由文档声明和一对 <html> 根标签组成，<html> 内分为 <head> 与 <body> 两部分。\n① DOCTYPE（文档类型声明）位于文档最前面，用于告诉浏览器以哪个 HTML 版本规范解析页面，HTML5 写法为 <!DOCTYPE html>，不写可能导致浏览器按混杂模式渲染；\n② <head> 是文档的头部，存放页面的元信息，如 <title> 页面标题、<meta> 字符集与视口设置、<style> 内部样式、<script> 外部脚本等，头部内容不会显示在页面正文中；\n③ <body> 是文档的主体，网页所有可见内容（标题、段落、图片、超链接、表格、表单等）都写在其中。",
    analysis: "答题要点：文档骨架 html>head+body；DOCTYPE 声明版本规范；head 放元信息不显示；body 放可见内容。",
    difficulty: 1
  },
  {
    id: "web-s02", kp: "HTML·行内标签与表单元素", type: "short",
    stem: "简述块级元素与行内元素的区别，并各举两个例子；说明行内块元素 display:inline-block 的用途。",
    options: null,
    answer: "① 块级元素：独占一行，默认宽度为父元素 100%，可设置宽、高、内外边距，可容纳块级和行内元素。例：<div>、<p>、<h1>~<h6>、<ul>/<li>。\n② 行内元素：不独占一行，随内容排列在同一行，设置宽高无效（水平 padding/margin 有效），一般只容纳文本或其他行内元素。例：<span>、<a>、<strong>、<b>。\n③ display:inline-block 使元素兼具两者优点：不独占一行可与相邻元素同行排列，同时又能设置宽高（常用于导航项、分页按钮等的排列）。",
    analysis: "答题要点：是否独占一行、能否设宽高是核心区别；举例如 div/p 与 span/a；inline-block 用于同行排列且可设宽高。",
    difficulty: 2
  },
  {
    id: "web-s03", kp: "HTML·DOCTYPE与H5新特性", type: "short",
    stem: "简述 <!DOCTYPE html> 声明的作用，并列举至少三个 HTML5 新增的特性或标签。",
    options: null,
    answer: "作用：<!DOCTYPE html> 是 HTML5 的文档类型声明，必须位于文档第一行，作用是告知浏览器按照 HTML5 标准规范解析渲染页面；若无声明，浏览器会以混杂（怪异）模式解析，不同浏览器的表现可能不一致。\nHTML5 新增特性（举例三个以上即可）：\n① 语义化标签：<header>、<nav>、<section>、<article>、<footer> 等；\n② 表单增强：新增 input 类型（email、number、date、range 等）与 placeholder、required 等属性；\n③ 多媒体标签：<audio>、<video>，无需插件即可播放音视频；\n④ 图形绘制：<canvas> 画布、SVG；\n⑤ 本地存储：localStorage、sessionStorage；\n⑥ 其他：地理定位、Web Worker、拖放 API 等。",
    analysis: "答题要点：DOCTYPE 使浏览器以标准模式解析；H5 新特性可从语义化标签、表单增强、音视频、canvas、本地存储中任举三项。",
    difficulty: 1
  },
  {
    id: "web-s04", kp: "CSS·语法与引入方式", type: "short",
    stem: "简述 CSS 的三种引入方式，并说明它们的优先级关系。",
    options: null,
    answer: "三种引入方式：\n① 行内样式：通过标签的 style 属性直接写在元素上，如 <p style=\"color:red\">；\n② 内部样式表：写在 <head> 内的 <style> 标签中，只对当前页面有效；\n③ 外部样式表：单独写成 .css 文件，通过 <link rel=\"stylesheet\" href=\"xx.css\"> 引入，可被多个页面复用。\n优先级关系：行内样式 > 内部样式表 ≈ 外部样式表。内部与外部样式表两者级别相同，按在文档中出现的先后顺序决定——后引入（后声明）的规则覆盖先前的规则。三者中同等权重下行内样式优先级最高。",
    analysis: "答题要点：style 属性、<style> 标签、<link> 外链三种方式；行内最高；内部与外部同级别、后写者覆盖。",
    difficulty: 1
  },
  {
    id: "web-s05", kp: "CSS·选择器", type: "short",
    stem: "简述 id 选择器、class（类）选择器、标签选择器的写法与区别，并说明它们之间的优先级顺序。",
    options: null,
    answer: "写法与区别：\n① 标签选择器：直接用标签名，如 p { }，选中页面所有同类标签，作用面最广、针对性和灵活性最低；\n② class 选择器：以 . 开头，如 .box { }，元素通过 class=\"box\" 关联；同一 class 可被多个元素共用，一个元素也可有多个 class，是使用最广泛的选择器；\n③ id 选择器：以 # 开头，如 #top { }，元素通过 id=\"top\" 关联；id 在同一页面中必须唯一，只能作用于一个元素，针对性强。\n优先级顺序：id 选择器（100）> class 选择器（10）> 标签选择器（1）；行内样式优先级高于以上三者，加 !important 的声明优先级最高。",
    analysis: "答题要点：标签名 / .class / #id 三种写法；class 可复用、id 唯一；优先级 id > class > 标签。",
    difficulty: 2
  },
  {
    id: "web-s06", kp: "CSS·背景渐变与盒子模型", type: "short",
    stem: "简述 CSS 盒子模型的组成部分，并说明 box-sizing 属性取 content-box 与 border-box 两种值时宽度计算的区别。",
    options: null,
    answer: "盒子模型组成：一个元素盒子由内到外分为四层——content（内容区）、padding（内边距）、border（边框）、margin（外边距）。\nbox-sizing 的区别：\n① content-box（默认，标准盒模型）：width/height 只表示内容区大小，元素实际总宽度 = width + padding + border（左右各部分都要加上）；\n② border-box（IE/怪异盒模型）：width/height 表示的是「内容区 + padding + border」的总和，设置 width 后再改 padding 或 border，元素总宽度不变，内容区自动被压缩。\n因此 border-box 更便于布局计算，常通过 * { box-sizing: border-box } 全局设置。",
    analysis: "答题要点：四层结构 content/padding/border/margin；content-box 的 width 不含 padding 和 border，border-box 的 width 含二者。",
    difficulty: 2
  },
  {
    id: "web-s07", kp: "CSS·浮动定位与居中", type: "short",
    stem: "简述浮动（float）的作用及其带来的影响，并列举至少两种清除浮动的方法。",
    options: null,
    answer: "浮动的作用：float:left/right 使元素脱离标准文档流向左或向右浮动，原本用于实现文字环绕图片，现在常用于让块元素同行排列、搭建网页整体布局。\n带来的影响：浮动元素脱离文档流，不再占据原来的位置，会导致父元素高度塌陷（父元素无法被撑开），进而影响后续元素的排版。\n清除浮动的常用方法（任举两种）：\n① 父元素末尾添加空标签并设置 clear:both；\n② 给父元素设置 overflow:hidden（触发 BFC）；\n③ 使用伪元素清除法：.clearfix::after { content:\"\"; display:block; clear:both; }（最常用）；\n④ 给父元素设置固定高度（仅适用于高度确定的场景）。",
    analysis: "答题要点：浮动脱离文档流→父元素高度塌陷；清除方法答出空标签 clear、overflow:hidden、::after 伪元素中任意两种即可。",
    difficulty: 2
  },
  {
    id: "web-s08", kp: "JS·变量与数据类型", type: "short",
    stem: "列举 JavaScript 的基本（简单）数据类型，并说明 typeof 运算符的用途；变量声明使用 var 与 let 有什么主要区别？",
    options: null,
    answer: "基本数据类型（5 种）：Number（数值）、String（字符串）、Boolean（布尔）、Undefined（已声明未赋值）、Null（空值）。此外复杂数据类型为 Object（对象）。\ntypeof 用途：检测变量的数据类型，返回类型名字符串，如 typeof 123 返回 \"number\"、typeof \"abc\" 返回 \"string\"（typeof null 返回 \"object\" 是历史遗留的特殊情况）。\nvar 与 let 的主要区别：\n① var 存在变量提升，let 不存在（先声明后使用）；\n② var 同一作用域可重复声明，let 不允许重复声明；\n③ var 只有全局作用域和函数作用域，let 还有块级作用域（{} 内有效），循环中 let 每轮形成独立绑定。",
    analysis: "答题要点：五种基本类型；typeof 检测类型；let 与 var 的提升、重复声明、块级作用域三点区别。",
    difficulty: 2
  },
  {
    id: "web-s09", kp: "JS·字符串与数组", type: "short",
    stem: "简述数组常用方法 push、pop、unshift、shift 的功能，并说明 indexOf 与 splice 的用途。",
    options: null,
    answer: "四个栈式/队列式增删方法（都直接修改原数组）：\n① push(元素)：在数组末尾添加一个或多个元素，返回新长度；\n② pop()：删除数组最后一个元素，返回被删元素；\n③ unshift(元素)：在数组开头添加一个或多个元素，返回新长度；\n④ shift()：删除数组第一个元素，返回被删元素。\nindexOf(值)：查找元素在数组中首次出现的位置（下标），找不到返回 -1，用于判断元素是否存在。\nsplice(起始下标, 删除个数, 要插入的元素...)：功能最强的增删改方法，可删除指定位置的元素、也可在下标处插入新元素，直接修改原数组并返回被删除元素组成的数组。",
    analysis: "答题要点：push/pop 尾部、unshift/shift 头部的增删；indexOf 查位置、找不到返回 -1；splice 可删可插。",
    difficulty: 2
  },
  {
    id: "web-s10", kp: "JS·事件基础与BOM", type: "short",
    stem: "简述 JavaScript 中给元素绑定事件的两种常用方式的写法，并说明传统注册方式与 addEventListener 方式的主要区别。",
    options: null,
    answer: "两种常用绑定方式：\n① 传统注册方式（DOM0 级）：直接用 on事件名 属性，如 btn.onclick = function () { ... }；也可写在标签内 onclick=\"...\"。\n② 事件监听方式（DOM2 级）：btn.addEventListener('click', 处理函数)，事件名不带 on。\n主要区别：传统方式同一个元素的同一事件只能绑定一个处理函数，后绑定的会覆盖先绑定的；addEventListener 方式可以给同一元素的同一事件注册多个处理函数，触发时按注册顺序依次执行，且支持第三个参数控制捕获/冒泡阶段。删除监听时传统方式置 null，监听方式用 removeEventListener 传入相同的函数引用。",
    analysis: "答题要点：onclick 赋值与 addEventListener 两种写法；核心区别是后者可绑定多个同类型监听器且不被覆盖。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 概述与类型 ==================== */
  {
    id: "os-001", kp: "OS·操作系统概述", type: "single",
    stem: "操作系统中采用多道程序设计技术，是为了提高 CPU 和外部设备的？",
    options: ["利用率", "可靠性", "稳定性", "兼容性"],
    answer: [0],
    analysis: "多道程序设计使多个作业共享系统资源，宏观并行、微观串行，提高 CPU 与外部设备的利用率。",
    difficulty: 1
  },
  {
    id: "os-002", kp: "OS·操作系统概述", type: "single",
    stem: "\u201c将一个以上的作业放入内存并同时处于运行状态，这些作业共享计算机系统的所有资源\u201d是指？",
    options: ["多重处理", "并行执行", "实时处理", "多道程序设计"],
    answer: [3],
    analysis: "这正是多道程序设计的定义：多个作业同时进入内存处于运行状态并共享系统资源。",
    difficulty: 1
  },
  {
    id: "os-003", kp: "OS·操作系统类型与特征", type: "single",
    stem: "分时操作系统中时间片一定时，【　】，则响应时间越长。",
    options: ["内存越少", "内存越多", "用户数越少", "用户数越多"],
    answer: [3],
    analysis: "时间片一定时，用户数越多，轮转一遍所需时间越长，响应时间越长；反之用户数越少响应越短。",
    difficulty: 1
  },
  {
    id: "os-004", kp: "OS·操作系统概述", type: "single",
    stem: "若把操作系统看作资源管理者，下列不属于操作系统所管理的资源的是？",
    options: ["CPU", "内存", "中断", "程序"],
    answer: [2],
    analysis: "操作系统管理处理机、存储器、设备、文件（信息）等资源；中断是系统响应事件的机制，不属于被管理的资源。",
    difficulty: 2
  },
  {
    id: "os-005", kp: "OS·进程概念与控制", type: "single",
    stem: "操作系统是通过【　】感知进程存在的。",
    options: ["程序名", "进程的状态", "中断", "进程控制块"],
    answer: [3],
    analysis: "进程控制块（PCB）是进程存在的唯一标志，操作系统通过 PCB 感知和管理进程。",
    difficulty: 1
  },
  {
    id: "os-006", kp: "OS·操作系统概述", type: "judge",
    stem: "中断机构是多道操作系统不可缺少的硬件支持。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多道程序并发运行需要中断机构支持（如时间片到、I/O 完成等事件的中断响应）。",
    difficulty: 2
  },
  {
    id: "os-007", kp: "OS·操作系统概述", type: "single",
    stem: "特权指令可以在【　】中执行。",
    options: ["目态", "浏览器中", "管态", "进程调度中"],
    answer: [2],
    analysis: "特权指令只允许在管态（系统态）下执行；目态（用户态）只能执行非特权指令。",
    difficulty: 1
  },
  {
    id: "os-008", kp: "OS·操作系统概述", type: "single",
    stem: "处理机的所有指令都可以在【　】中执行。",
    options: ["目态", "浏览器中", "任意时间", "系统态"],
    answer: [3],
    analysis: "系统态（管态）下可以执行全部指令（含特权指令）；目态下只能执行非特权指令。",
    difficulty: 2
  },
  {
    id: "os-009", kp: "OS·操作系统概述", type: "single",
    stem: "下列功能中，不是操作系统直接完成的功能是？",
    options: ["管理计算机硬盘", "对程序进行编译", "实现虚拟存储器", "删除文件"],
    answer: [1],
    analysis: "对程序进行编译由编译程序（语言处理系统）完成；硬盘管理、虚拟存储、删除文件都是操作系统的功能。",
    difficulty: 2
  },
  {
    id: "os-010", kp: "OS·操作系统类型与特征", type: "single",
    stem: "要求在规定的时间内对外界的请求必须给予及时响应的操作系统是？",
    options: ["多用户分时系统", "实时系统", "批处理系统", "网络操作系统"],
    answer: [1],
    analysis: "实时系统要求在规定的时间内对外界请求及时响应并完成处理。",
    difficulty: 1
  },
  {
    id: "os-011", kp: "OS·操作系统概述", type: "single",
    stem: "操作系统是对【　】进行管理的软件。",
    options: ["硬件", "软件", "计算机资源", "应用程序"],
    answer: [2],
    analysis: "操作系统是管理计算机系统全部软硬件资源、控制程序执行、方便用户使用的系统软件。",
    difficulty: 1
  },
  {
    id: "os-012", kp: "OS·操作系统概述", type: "multiple",
    stem: "操作系统的主要功能包括（多选）？",
    options: ["处理机管理", "存储器管理", "设备管理", "高级语言编译"],
    answer: [0, 1, 2],
    analysis: "操作系统的主要功能：处理机管理、存储器管理、设备管理、文件系统；高级语言编译由编译程序完成。",
    difficulty: 1
  },
  {
    id: "os-013", kp: "OS·操作系统类型与特征", type: "single",
    stem: "对多用户分时系统最重要的是？",
    options: ["实时性", "交互性", "共享性", "运行效率"],
    answer: [1],
    analysis: "分时系统的主要特征是交互性、多路性、独占性；其中对分时系统最重要的是交互性。",
    difficulty: 1
  },
  {
    id: "os-014", kp: "OS·操作系统类型与特征", type: "single",
    stem: "对多道批处理系统最重要的是？",
    options: ["实时性", "交互性", "共享性", "运行效率"],
    answer: [3],
    analysis: "多道批处理系统追求系统效率与吞吐量，交互性差。",
    difficulty: 1
  },
  {
    id: "os-015", kp: "OS·操作系统类型与特征", type: "single",
    stem: "对实时系统最重要的是？",
    options: ["及时性", "交互性", "共享性", "运行效率"],
    answer: [0],
    analysis: "实时系统追求的目标是快速（及时）响应。",
    difficulty: 1
  },
  {
    id: "os-016", kp: "OS·操作系统类型与特征", type: "single",
    stem: "Windows 98 是【　】操作系统。",
    options: ["多用户分时", "批处理系统", "单用户多任务", "单用户单任务"],
    answer: [2],
    analysis: "Windows 98 是单用户多任务操作系统；它具有多道功能但不是多用户系统。",
    difficulty: 1
  },
  {
    id: "os-017", kp: "OS·操作系统类型与特征", type: "single",
    stem: "【　】操作系统允许在一台主机上同时连接多台终端，多个用户可以通过各自的终端同时交互地使用计算机。",
    options: ["网络", "分布式", "分时", "实时"],
    answer: [2],
    analysis: "分时操作系统允许多个用户通过各自终端同时交互使用计算机。",
    difficulty: 1
  },
  {
    id: "os-018", kp: "OS·操作系统类型与特征", type: "judge",
    stem: "单用户单任务系统不是多道程序系统。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多道批处理、单用户多任务、多用户分时系统都具有多道程序设计的特点；单用户单任务（如 DOS）没有。",
    difficulty: 1
  },
  {
    id: "os-019", kp: "OS·操作系统类型与特征", type: "single",
    stem: "下面六个系统中，必须是实时操作系统的有（　）个：(1)航空订票系统 (2)过程控制系统 (3)机器口语翻译系统 (4)计算机辅助系统 (5)办公自动化系统 (6)计算机激光照排系统",
    options: ["1", "2", "3", "4"],
    answer: [2],
    analysis: "航空订票系统、过程控制系统、激光照排系统必须在限定时间内响应处理，是实时系统；机器翻译、CAD、办公自动化不要求实时响应。",
    difficulty: 3
  },
  {
    id: "os-020", kp: "OS·操作系统类型与特征", type: "single",
    stem: "并发性是指若干事件【　】发生。",
    options: ["在同一时刻", "在不同时刻", "在同一时间间隔", "在不同时间间隔"],
    answer: [2],
    analysis: "并发性指多个事件在同一时间间隔内发生；并行性才是指同一时刻发生。",
    difficulty: 1
  },
  {
    id: "os-021", kp: "OS·操作系统概述", type: "single",
    stem: "为了实现多道程序设计，计算机最需要？",
    options: ["更大的内存", "更多的外设", "更快的 CPU", "更先进的终端"],
    answer: [0],
    analysis: "多道程序设计要求多个作业同时驻留内存，因此最需要更大的内存来容纳多道程序。",
    difficulty: 2
  },
  {
    id: "os-022", kp: "OS·操作系统概述", type: "single",
    stem: "CPU 状态分为系统态和用户态，从用户态转换到系统态的唯一途径是？",
    options: ["运行进程修改程序状态字", "中断屏蔽", "系统调用", "进程调度程序"],
    answer: [2],
    analysis: "用户程序通过系统调用（访管中断）使用户态转换到系统态，这是唯一途径。",
    difficulty: 2
  },
  {
    id: "os-023", kp: "OS·操作系统类型与特征", type: "single",
    stem: "分布式系统和网络系统的主要区别是？",
    options: ["并行性", "透明性", "共享性", "复杂性"],
    answer: [1],
    analysis: "分布式系统对用户是透明的（用户不知道任务在哪台机器上执行、资源分布情况），这是它与网络系统的主要区别。",
    difficulty: 2
  },
  {
    id: "os-024", kp: "OS·操作系统类型与特征", type: "single",
    stem: "下列关于操作系统的描述中，不正确的是？",
    options: [
      "OS 是系统资源管理程序",
      "OS 是为用户提供服务的程序",
      "OS 是其他软件的支撑程序",
      "OS 是系统态程序的集合"
    ],
    answer: [3],
    analysis: "OS 不仅包含系统态程序，也包含为用户服务、管理资源、支撑其他软件的功能，\u201c系统态程序的集合\u201d描述不完整不正确。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 进程概念与控制 ==================== */
  {
    id: "os-025", kp: "OS·进程概念与控制", type: "single",
    stem: "进程和程序的一个本质区别是？",
    options: [
      "前者为动态的，后者为静态的",
      "前者存储在内存，后者存储在外存",
      "前者在一个文件中，后者在多个文件中",
      "前者分时使用 CPU，后者独占 CPU"
    ],
    answer: [0],
    analysis: "程序是静态概念（指令集合），进程是程序的一次动态执行过程，有生命周期，这是二者的本质区别。",
    difficulty: 1
  },
  {
    id: "os-026", kp: "OS·进程概念与控制", type: "single",
    stem: "进程在系统中是否存在的唯一标志是？",
    options: ["数据集合", "目标程序", "源程序", "进程控制块"],
    answer: [3],
    analysis: "进程控制块（PCB）是进程存在的唯一标志。",
    difficulty: 1
  },
  {
    id: "os-027", kp: "OS·进程概念与控制", type: "single",
    stem: "当【　】时，进程从执行状态变为就绪状态。",
    options: ["进程被进程调度程序选中", "时间片用完", "等待某一事件", "等待的事件发生"],
    answer: [1],
    analysis: "时间片用完使运行进程让出处理机，转为就绪状态；被调度选中是就绪变执行，等待事件是执行变阻塞，事件发生是阻塞变就绪。",
    difficulty: 1
  },
  {
    id: "os-028", kp: "OS·进程概念与控制", type: "single",
    stem: "以下的进程状态变化中，不可能发生的变化是？",
    options: ["执行状态到就绪状态", "等待状态到就绪状态", "执行状态到等待状态", "等待状态到执行状态"],
    answer: [3],
    analysis: "阻塞（等待）进程必须先转变为就绪状态，再由进程调度程序调度后才能进入执行状态，等待状态不能直接转为执行状态。",
    difficulty: 2
  },
  {
    id: "os-029", kp: "OS·进程概念与控制", type: "single",
    stem: "一个进程被唤醒意味着？",
    options: ["进程变为就绪状态", "该进程重新占有 CPU", "其 PCB 移至等待队列队首", "它的优先权变为最大"],
    answer: [0],
    analysis: "唤醒是把阻塞进程转变为就绪状态、插入就绪队列，并不意味着立即占有 CPU。",
    difficulty: 2
  },
  {
    id: "os-030", kp: "OS·进程概念与控制", type: "single",
    stem: "下列事件中，有可能导致一进程从运行变为就绪的是？",
    options: ["一次 I/O 操作结束", "运行进程需作 I/O 操作", "运行进程结束", "出现了比现运行进程优先权更高的进程"],
    answer: [3],
    analysis: "可抢占系统中，更高优先权进程到来会剥夺现运行进程的 CPU，使其转为就绪；I/O 结束使阻塞进程变就绪，需 I/O 使其变阻塞。",
    difficulty: 2
  },
  {
    id: "os-031", kp: "OS·进程概念与控制", type: "single",
    stem: "一个进程释放一种资源，将有可能导致一个或几个进程？",
    options: ["由就绪变运行", "由运行变就绪", "由阻塞变运行", "由阻塞变就绪"],
    answer: [3],
    analysis: "等待该资源的阻塞进程在资源释放后得到满足被唤醒，由阻塞转变为就绪。",
    difficulty: 2
  },
  {
    id: "os-032", kp: "OS·进程概念与控制", type: "single",
    stem: "一次 I/O 操作的结束，有可能导致？",
    options: ["一个进程由睡眠变就绪", "几个进程由睡眠变就绪", "一个进程由睡眠变运行", "几个进程由睡眠变运行"],
    answer: [0],
    analysis: "I/O 结束唤醒等待该 I/O 结果的进程，使其由阻塞（睡眠）变为就绪；是否立即运行还须经过调度。",
    difficulty: 2
  },
  {
    id: "os-033", kp: "OS·进程概念与控制", type: "single",
    stem: "一个进程是？",
    options: [
      "由协处理机执行的一个程序",
      "一个独立的程序+数据集",
      "PCB 结构与程序和数据的组合",
      "一个独立的程序"
    ],
    answer: [2],
    analysis: "进程由进程控制块（PCB）、程序和数据三部分组成。",
    difficulty: 2
  },
  {
    id: "os-034", kp: "OS·进程概念与控制", type: "judge",
    stem: "引入线程可提高程序并发执行的程度，可进一步提高系统效率。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "线程作为调度分派的基本单位，切换开销小，能提高并发程度和系统效率。",
    difficulty: 1
  },
  {
    id: "os-035", kp: "OS·进程概念与控制", type: "single",
    stem: "下面关于线程的叙述中，正确的是？",
    options: [
      "不论是系统支持线程还是用户级线程，其切换都需要内核的支持",
      "线程是资源的分配单位，进程是调度和分配的单位",
      "不管系统中是否有线程，进程都是拥有资源的独立单位",
      "在引入线程的系统中，进程仍是资源分配和调度分派的基本单位"
    ],
    answer: [2],
    analysis: "用户级线程的切换不需要内核支持；引入线程后线程是调度分派单位、进程仍是资源分配单位；故 C 正确。",
    difficulty: 2
  },
  {
    id: "os-036", kp: "OS·进程概念与控制", type: "single",
    stem: "在下面的叙述中，正确的是？",
    options: [
      "引入线程后，处理机只在线程间切换",
      "引入线程后，处理机仍在进程间切换",
      "线程的切换，不会引起进程的切换",
      "线程的切换，可能引起进程的切换"
    ],
    answer: [3],
    analysis: "同进程内线程切换不引起进程切换，但切换到不同进程的线程时会引起进程切换。",
    difficulty: 3
  },
  {
    id: "os-037", kp: "OS·进程概念与控制", type: "single",
    stem: "进程的控制信息和描述信息存放在？",
    options: ["JCB", "PCB", "AFT", "SFT"],
    answer: [1],
    analysis: "PCB（进程控制块）存放进程的控制信息和描述信息；JCB 是作业控制块。",
    difficulty: 1
  },
  {
    id: "os-038", kp: "OS·进程概念与控制", type: "single",
    stem: "进程依靠【　】从阻塞状态过渡到就绪状态。",
    options: ["程序员的命令", "系统服务", "等待下一个时间片到来", "\u201c合作\u201d进程的唤醒"],
    answer: [3],
    analysis: "阻塞进程只能由其他合作进程唤醒（事件发生），不能自己唤醒自己。",
    difficulty: 2
  },
  {
    id: "os-039", kp: "OS·进程概念与控制", type: "single",
    stem: "从执行状态挂起的进程，解除挂起时进入【　】状态。",
    options: ["就绪", "执行", "阻塞", "挂起"],
    answer: [0],
    analysis: "执行状态挂起的进程解除挂起后不能立即执行，须进入就绪状态等待调度。",
    difficulty: 2
  },
  {
    id: "os-040", kp: "OS·进程概念与控制", type: "single",
    stem: "一个进程执行过程中不可能对应？",
    options: ["一个 PCB", "一个 JCB", "多个 PCB", "一个程序"],
    answer: [2],
    analysis: "每个进程只能有唯一的 PCB；一个进程可以对应一个程序，也可对应多个程序段。",
    difficulty: 2
  },
  {
    id: "os-041", kp: "OS·进程概念与控制", type: "single",
    stem: "从资源管理的角度看，进程调度属于？",
    options: ["I/O 管理", "文件管理", "处理机管理", "存储器管理"],
    answer: [2],
    analysis: "进程调度是对处理机这一资源的分配，属于处理机管理。",
    difficulty: 1
  },
  {
    id: "os-042", kp: "OS·进程概念与控制", type: "single",
    stem: "在操作系统中引入\u201c进程\u201d概念的主要目的是？",
    options: [
      "改善用户编程环境",
      "描述程序动态执行过程的性质",
      "使程序与计算过程一一对应",
      "提高程序的运行速度"
    ],
    answer: [1],
    analysis: "引入进程是为了描述和刻画程序动态并发执行的过程。",
    difficulty: 2
  },
  {
    id: "os-043", kp: "OS·进程概念与控制", type: "single",
    stem: "计算机系统中判别是否有中断事件发生，应是在？",
    options: ["进程切换时", "执行完一条指令后", "执行 P 操作后", "由用户态转入核心态时"],
    answer: [1],
    analysis: "CPU 每执行完一条指令后，都会检查是否有中断事件发生。",
    difficulty: 2
  },
  {
    id: "os-044", kp: "OS·进程概念与控制", type: "single",
    stem: "Linux 系统中，用于创建新进程的系统调用命令是？",
    options: ["fork", "pipe", "exit", "read"],
    answer: [0],
    analysis: "fork() 用于创建新进程；pipe 用于管道通信，exit 结束进程，read 用于读数据。",
    difficulty: 2
  },
  {
    id: "os-045", kp: "OS·进程概念与控制", type: "single",
    stem: "Linux 中 fork() 调用成功后，父进程得到子进程的编号，子进程得到？",
    options: ["-1", "1", "父进程编号", "0"],
    answer: [3],
    analysis: "fork() 成功时向父进程返回子进程 PID，向子进程返回 0；返回 -1 表示创建失败。",
    difficulty: 2
  },
  {
    id: "os-046", kp: "OS·进程概念与控制", type: "judge",
    stem: "进程在运行中，可以自行修改自己的进程控制块。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "PCB 是系统管理进程的数据结构，只能由操作系统统一修改，进程自己不能修改。",
    difficulty: 2
  },
  {
    id: "os-047", kp: "OS·进程概念与控制", type: "judge",
    stem: "进程被切出 CPU 后，系统仍可通过它的 PCB 获取该进程的状态信息。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "PCB 保存了进程的全部状态与控制信息，进程切出后系统依靠 PCB 恢复和了解进程情况。",
    difficulty: 1
  },
  {
    id: "os-048", kp: "OS·进程概念与控制", type: "single",
    stem: "播放器进程正在运行，发现下一帧尚未读入，主动等待读入完成。它随后进入？",
    options: ["就绪态", "新建态", "终止态", "阻塞态"],
    answer: [3],
    analysis: "进程因等待 I/O 数据而主动放弃 CPU 等待事件完成，进入阻塞态。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 同步互斥与信号量 ==================== */
  {
    id: "os-049", kp: "OS·同步互斥与信号量", type: "single",
    stem: "用 P、V 操作管理临界区时，信号量的初值一般应定义为？",
    options: ["-1", "0", "1", "任意值"],
    answer: [2],
    analysis: "互斥信号量初值一般定义为 1，表示临界资源空闲、允许一个进程进入。",
    difficulty: 1
  },
  {
    id: "os-050", kp: "OS·同步互斥与信号量", type: "single",
    stem: "有 m 个进程共享同一临界资源，若使用信号量机制实现对一临界资源的互斥访问，则信号量的变化范围是？",
    options: ["1 至 -(m-1)", "1 至 m-1", "1 至 -m", "1 至 m"],
    answer: [0],
    analysis: "最多 1 个进程进入临界区，其余最多 m-1 个进程阻塞在信号量上，故最小值为 -(m-1)。",
    difficulty: 3
  },
  {
    id: "os-051", kp: "OS·同步互斥与信号量", type: "single",
    stem: "在下面的叙述中正确的是？",
    options: [
      "临界资源是非共享资源",
      "临界资源是任意共享资源",
      "临界资源是互斥共享资源",
      "临界资源是同时共享资源"
    ],
    answer: [2],
    analysis: "临界资源是在一段时间内只允许一个进程访问的资源，属于互斥共享资源。",
    difficulty: 1
  },
  {
    id: "os-052", kp: "OS·同步互斥与信号量", type: "single",
    stem: "设两个进程共用一个临界资源的互斥信号量 mutex，当 mutex=1 时表示？",
    options: [
      "一个进程进入了临界区，另一个进程等待",
      "没有一个进程进入临界区",
      "两个进程都进入临界区",
      "两个进程都在等待"
    ],
    answer: [1],
    analysis: "mutex=1 表示临界资源空闲，没有进程进入临界区。",
    difficulty: 2
  },
  {
    id: "os-053", kp: "OS·同步互斥与信号量", type: "single",
    stem: "设两个进程共用一个临界资源的互斥信号量 mutex，当 mutex=-1 时表示？",
    options: [
      "一个进程进入了临界区，另一个进程等待",
      "没有一个进程进入临界区",
      "两个进程都进入临界区",
      "两个进程都在等待"
    ],
    answer: [0],
    analysis: "mutex=-1 表示已有一个进程进入临界区，另一个进程执行 P 操作失败而等待。",
    difficulty: 2
  },
  {
    id: "os-054", kp: "OS·同步互斥与信号量", type: "single",
    stem: "当一进程因在记录型信号量 S 上执行 P(S) 操作而被阻塞后，S 的值为？",
    options: [">0", "<0", "≥0", "≤0"],
    answer: [1],
    analysis: "记录型信号量 P 操作先减 1，减 1 后 S<0 说明无资源可用，进程被阻塞；|S| 为等待进程数。",
    difficulty: 2
  },
  {
    id: "os-055", kp: "OS·同步互斥与信号量", type: "single",
    stem: "P、V 操作是？",
    options: [
      "两条低级进程通信原语",
      "两条高级进程通信原语",
      "两条系统调用命令",
      "两组不同的机器指令"
    ],
    answer: [0],
    analysis: "P、V 操作是两条低级进程通信原语，用于实现同步与互斥。",
    difficulty: 1
  },
  {
    id: "os-056", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "P 操作和 V 操作都是原语操作。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "P、V 操作执行时不可中断，都是原语操作。",
    difficulty: 1
  },
  {
    id: "os-057", kp: "OS·同步互斥与信号量", type: "single",
    stem: "若 P、V 操作的信号量 S 初值为 2，当前值为 -3，则表示有【　】个等待进程。",
    options: ["0", "1", "2", "3"],
    answer: [3],
    analysis: "S<0 时，其绝对值表示等待该信号量的进程数，|−3|=3。",
    difficulty: 2
  },
  {
    id: "os-058", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "临界区是进程中访问临界资源的那段代码。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "临界区是每个进程中访问临界资源的那段程序代码。",
    difficulty: 1
  },
  {
    id: "os-059", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "同步反映了进程间的合作关系，互斥反映了进程间的竞争关系。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "同步是相互合作等待传递信息，互斥是对临界资源的竞争使用。",
    difficulty: 1
  },
  {
    id: "os-060", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "在消息通信机制中，发送进程和接收进程都必须互斥地访问消息队列。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "消息队列是共享数据结构，发送与接收进程必须互斥访问以保证一致性。",
    difficulty: 2
  },
  {
    id: "os-061", kp: "OS·同步互斥与信号量", type: "single",
    stem: "在 9 个生产者、6 个消费者共享容量为 8 的缓冲区的生产者-消费者问题中，互斥使用缓冲区的信号量 S 的初始值为？",
    options: ["8", "1", "9", "6"],
    answer: [1],
    analysis: "缓冲区是临界资源，一次只允许一个进程存取，互斥信号量初值与生产者、消费者个数及缓冲区容量无关，恒为 1。",
    difficulty: 2
  },
  {
    id: "os-062", kp: "OS·同步互斥与信号量", type: "single",
    stem: "生产者-消费者问题中，表示\u201c缓冲区内是否有数据可取\u201d的同步信号量 full 的初值应为？",
    options: ["缓冲区容量", "1", "0", "生产者个数"],
    answer: [2],
    analysis: "初始缓冲区为空、无数据可取，full 初值为 0；表示空缓冲区数目的 empty 初值为缓冲区容量。",
    difficulty: 2
  },
  {
    id: "os-063", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "一个正在运行的进程可以阻塞其他进程；但一个被阻塞的进程不能唤醒自己，它只能等待别的进程唤醒它。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "正在运行的进程只能阻塞自己，不能阻塞别的进程；被阻塞的进程确实不能唤醒自己，题中前半句错误。",
    difficulty: 2
  },
  {
    id: "os-064", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "P、V 操作使用得当，能够防止系统进入死锁状态。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "P、V 操作是实现同步互斥的有效工具，但使用不当反而会使系统进入死锁状态，不能保证防止死锁。",
    difficulty: 2
  },
  {
    id: "os-065", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "用信号量和 P、V 原语操作可解决互斥问题，互斥信号量的初值一定为 1。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "互斥信号量初值通常为 1，但不一定为 1（视资源数目与信号量用途而定）。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 处理机调度 ==================== */
  {
    id: "os-066", kp: "OS·处理机调度", type: "single",
    stem: "一种既有利于短小作业又兼顾到长作业的作业调度算法是？",
    options: ["先来先服务", "轮转调度", "最高响应比优先", "均衡调度"],
    answer: [2],
    analysis: "响应比 =（等待时间+运行时间）/运行时间，短作业等待后响应比升高、长作业也有机会，兼顾两者。",
    difficulty: 2
  },
  {
    id: "os-067", kp: "OS·处理机调度", type: "single",
    stem: "从后备队列选出作业装入内存并建立进程，属于？",
    options: ["高级调度", "中级调度", "低级调度", "设备调度"],
    answer: [0],
    analysis: "高级（作业）调度按一定算法从后备队列中选择作业调入内存并建立进程。",
    difficulty: 2
  },
  {
    id: "os-068", kp: "OS·处理机调度", type: "single",
    stem: "运行时间最短的作业被优先调度，这种调度算法是？",
    options: ["优先级调度", "响应比高者优先", "短作业优先", "先来先服务"],
    answer: [2],
    analysis: "短作业优先（SJF）算法优先调度运行时间最短的作业。",
    difficulty: 1
  },
  {
    id: "os-069", kp: "OS·处理机调度", type: "single",
    stem: "CPU 的调度分为高级、中级和低级三种，其中低级调度是指【　】调度。",
    options: ["作业", "交换", "进程", "线程"],
    answer: [2],
    analysis: "低级调度即进程调度，决定就绪队列中哪个进程获得处理机。",
    difficulty: 1
  },
  {
    id: "os-070", kp: "OS·处理机调度", type: "single",
    stem: "用户在一次计算过程中，或者一次事务处理中，要求计算机完成所做的工作的集合，这是指？",
    options: ["进程", "程序", "作业", "系统调用"],
    answer: [2],
    analysis: "这是作业的定义：用户要求计算机完成的一次计算过程或事务处理的全部工作集合。",
    difficulty: 1
  },
  {
    id: "os-071", kp: "OS·处理机调度", type: "single",
    stem: "时间片轮转法进行进程调度是为了？",
    options: [
      "多个终端都能得到系统的及时响应",
      "先来先服务",
      "优先级较高的进程得到及时响应",
      "需要 CPU 最短的进程先做"
    ],
    answer: [0],
    analysis: "时间片轮转保证就绪队列中的进程轮流获得 CPU，使多个终端用户得到及时响应。",
    difficulty: 1
  },
  {
    id: "os-072", kp: "OS·处理机调度", type: "single",
    stem: "一个作业从提交给系统到该作业完成的时间间隔称为？",
    options: ["周转时间", "响应时间", "等待时间", "运行时间"],
    answer: [0],
    analysis: "周转时间 = 作业完成时刻 − 作业提交时刻。",
    difficulty: 1
  },
  {
    id: "os-073", kp: "OS·处理机调度", type: "single",
    stem: "一作业 8:00 到达系统，估计运行时间为 1 小时，若 10:00 开始执行该作业，其响应比是？",
    options: ["2", "1", "3", "0.5"],
    answer: [2],
    analysis: "响应比 =（等待时间+运行时间）/ 运行时间 =（2+1）/1 = 3。",
    difficulty: 3
  },
  {
    id: "os-074", kp: "OS·处理机调度", type: "single",
    stem: "作业调度是从输入井中处于【　】状态的作业中选取作业调入主存运行。",
    options: ["运行", "收容", "输入", "就绪"],
    answer: [1],
    analysis: "作业状态流转为提交→收容（后备）→执行→完成；作业调度从收容（后备）状态中选取。",
    difficulty: 2
  },
  {
    id: "os-075", kp: "OS·处理机调度", type: "single",
    stem: "在一般操作系统中必不可少的调度是？",
    options: ["高级调度", "中级调度", "作业调度", "进程调度"],
    answer: [3],
    analysis: "进程（低级）调度在多道程序系统中必不可少；批处理系统才有作业（高级）调度。",
    difficulty: 1
  },
  {
    id: "os-076", kp: "OS·处理机调度", type: "single",
    stem: "若当前进程因时间片用完而让出处理机时，该进程应转变为【　】状态。",
    options: ["就绪", "等待", "运行", "完成"],
    answer: [0],
    analysis: "时间片用完的进程尚未运行完毕，仍具备运行条件，转入就绪队列等待下一次调度。",
    difficulty: 1
  },

  /* ==================== 操作系统 · 死锁 ==================== */
  {
    id: "os-077", kp: "OS·死锁", type: "single",
    stem: "产生系统死锁的原因可能是由于？",
    options: [
      "进程释放资源",
      "一个进程进入死循环",
      "多个进程竞争，资源出现了循环等待",
      "多个进程竞争共享型设备"
    ],
    answer: [2],
    analysis: "死锁产生的典型原因是多个进程竞争资源且推进顺序不当，形成循环等待。",
    difficulty: 1
  },
  {
    id: "os-078", kp: "OS·死锁", type: "judge",
    stem: "产生死锁的原因可归结为竞争资源和进程推进顺序不当。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "死锁的根本原因：系统资源不足（竞争资源）与进程推进顺序不当。",
    difficulty: 1
  },
  {
    id: "os-079", kp: "OS·死锁", type: "single",
    stem: "资源的有序分配策略破坏【　】条件，是一种死锁预防策略。",
    options: ["互斥条件", "保持和请求条件", "不剥夺条件", "环路等待条件"],
    answer: [3],
    analysis: "资源有序分配使系统不会出现资源请求的环路，破坏了环路等待条件。",
    difficulty: 2
  },
  {
    id: "os-080", kp: "OS·死锁", type: "single",
    stem: "银行家算法是一种【　】算法。",
    options: ["死锁预防", "死锁避免", "死锁检测", "死锁解除"],
    answer: [1],
    analysis: "银行家算法在资源分配前判断系统是否处于安全状态，属于死锁避免。",
    difficulty: 1
  },
  {
    id: "os-081", kp: "OS·死锁", type: "single",
    stem: "可以通过破坏四个必要条件的一个或多个来预防死锁，但破坏【　】是不现实的。",
    options: ["互斥", "循环等待", "请求和保持", "不剥夺"],
    answer: [0],
    analysis: "许多资源（如打印机）天生必须互斥使用，破坏互斥条件通常不现实；常用的预防手段是破坏请求和保持、不剥夺、循环等待。",
    difficulty: 3
  },
  {
    id: "os-082", kp: "OS·死锁", type: "single",
    stem: "某系统中有同类资源 10 个，每个进程的资源需求量为 3 个，则不会发生死锁的最大并发进程数为？",
    options: ["2", "3", "4", "5"],
    answer: [2],
    analysis: "最坏情况下每个进程都已持有 k-1=2 个资源再申请 1 个：n×2+1≤10，得 n≤4，故最多 4 个进程。",
    difficulty: 3
  },
  {
    id: "os-083", kp: "OS·死锁", type: "single",
    stem: "某系统中有 3 个并发进程，都需要同类资源 5 个，请问该系统不会发生死锁的最少资源数是？",
    options: ["10", "12", "13", "15"],
    answer: [2],
    analysis: "不发生死锁条件：n(k-1)+1 ≤ m，即 3×4+1=13。",
    difficulty: 3
  },
  {
    id: "os-084", kp: "OS·死锁", type: "judge",
    stem: "系统发生死锁时，其资源分配图中必然存在环路；因此，如果资源分配图中存在环路，则系统一定出现死锁。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "死锁时资源分配图必有环路，但存在环路只是死锁的必要条件，不一定发生死锁。",
    difficulty: 2
  },
  {
    id: "os-085", kp: "OS·死锁", type: "single",
    stem: "当系统中可共享的资源不足时，可能出现死锁；不适当的【　】也可能产生死锁。",
    options: ["进程推进顺序", "进程优先权", "资源有序分配", "分配队列优先权"],
    answer: [0],
    analysis: "不适当的进程推进顺序可能导致循环等待，从而产生死锁。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 内存分配与重定位 ==================== */
  {
    id: "os-086", kp: "OS·内存分配与重定位", type: "single",
    stem: "很好地解决了内存碎片问题的存储管理方案是？",
    options: ["固定分区管理", "可变分区管理", "页式存储管理", "段式存储管理"],
    answer: [2],
    analysis: "分页存储管理将内存划分成等长块，作业分散装入，只存在少量页内碎片，很好地解决了内存碎片问题。",
    difficulty: 1
  },
  {
    id: "os-087", kp: "OS·内存分配与重定位", type: "judge",
    stem: "碎片现象的存在使得内存空间利用率降低。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "碎片是无法利用的小空闲区，其存在降低了内存空间利用率。",
    difficulty: 1
  },
  {
    id: "os-088", kp: "OS·内存分配与重定位", type: "single",
    stem: "【　】存储管理支持多道程序设计，算法简单，但存储碎片多。",
    options: ["段式", "页式", "固定分区", "段页式"],
    answer: [2],
    analysis: "固定分区管理按预先划好的分区分配，算法简单、支持多道，但内部碎片多。",
    difficulty: 2
  },
  {
    id: "os-089", kp: "OS·内存分配与重定位", type: "single",
    stem: "分区管理中采用首次适应分配算法时，应把空闲区按【　】次序进行管理。",
    options: ["大小递增", "大小递减", "地址递增", "地址递减"],
    answer: [2],
    analysis: "首次适应算法要求空闲区按地址递增次序登记，分配时从低地址开始顺序查找。",
    difficulty: 2
  },
  {
    id: "os-090", kp: "OS·内存分配与重定位", type: "single",
    stem: "在动态分区式内存管理中，倾向于优先使用低地址部分空闲区的算法是？",
    options: ["首次适应算法", "最坏适应算法", "最佳适应算法", "循环适应算法"],
    answer: [0],
    analysis: "首次适应算法从低地址开始查找，倾向于优先使用低地址部分空闲区。",
    difficulty: 2
  },
  {
    id: "os-091", kp: "OS·内存分配与重定位", type: "single",
    stem: "在动态分区分配中，能使内存空间中空闲区分布较均匀的算法是？",
    options: ["首次适应算法", "最坏适应算法", "最佳适应算法", "循环适应算法"],
    answer: [3],
    analysis: "循环首次适应算法从上次分配位置继续查找，使空闲区分布更均匀。",
    difficulty: 2
  },
  {
    id: "os-092", kp: "OS·内存分配与重定位", type: "single",
    stem: "每次分配时把既能满足要求、又是最小的空闲区分配给进程的算法是？",
    options: ["首次适应算法", "最坏适应算法", "最佳适应算法", "循环适应算法"],
    answer: [2],
    analysis: "最佳适应算法总是选择满足要求的最小空闲区进行分配。",
    difficulty: 1
  },
  {
    id: "os-093", kp: "OS·内存分配与重定位", type: "single",
    stem: "在动态分区分配中，某一作业完成后系统收回其主存空间并与相邻空闲区合并，会造成空闲区数减 1 的情况是？",
    options: [
      "无上邻空闲区，也无下邻空闲区",
      "有上邻空闲区，但无下邻空闲区",
      "有下邻空闲区，但无上邻空闲区",
      "有上邻空闲区，也有下邻空闲区"
    ],
    answer: [3],
    analysis: "回收区与上、下邻空闲区都相邻时，三者合并为一个分区，空闲区数减 1；其他情况不变或加 1。",
    difficulty: 3
  },
  {
    id: "os-094", kp: "OS·内存分配与重定位", type: "single",
    stem: "在可变分区存储管理中，最优（最佳）适应分配算法要求对空闲区表项按【　】进行排列。",
    options: ["地址从大到小", "地址从小到大", "尺寸从大到小", "尺寸从小到大"],
    answer: [3],
    analysis: "最佳适应算法按空闲区尺寸递增排列，便于快速找到满足要求的最小空闲区。",
    difficulty: 2
  },
  {
    id: "os-095", kp: "OS·内存分配与重定位", type: "single",
    stem: "在循环首次适应算法中，要求空闲分区按【　】顺序链接成空闲分区链。",
    options: ["空闲区首址递增", "空闲区首址递减", "空闲区大小递增", "空闲区大小递减"],
    answer: [0],
    analysis: "循环首次适应按空闲区首址递增顺序链接，从上次结束位置循环查找。",
    difficulty: 2
  },
  {
    id: "os-096", kp: "OS·内存分配与重定位", type: "single",
    stem: "在最佳适应算法中，是按【　】顺序形成空闲分区链。",
    options: ["空闲区首址递增", "空闲区首址递减", "空闲区大小递增", "空闲区大小递减"],
    answer: [2],
    analysis: "最佳适应算法按空闲区大小递增顺序组织空闲分区链。",
    difficulty: 2
  },
  {
    id: "os-097", kp: "OS·内存分配与重定位", type: "single",
    stem: "静态重定位是在作业的【　】中进行的，动态重定位是在作业的执行过程中进行的。",
    options: ["编译过程", "装入过程", "修改过程", "链接过程"],
    answer: [1],
    analysis: "静态重定位在程序装入内存时一次性完成地址变换；动态重定位在程序执行过程中借助硬件地址变换机构进行。",
    difficulty: 2
  },
  {
    id: "os-098", kp: "OS·内存分配与重定位", type: "single",
    stem: "把逻辑地址转变为内存的物理地址的过程称作？",
    options: ["编译", "连接", "运行", "重定位"],
    answer: [3],
    analysis: "逻辑地址到物理地址的转换称为重定位（地址映射），分静态重定位与动态重定位。",
    difficulty: 1
  },
  {
    id: "os-099", kp: "OS·内存分配与重定位", type: "single",
    stem: "逻辑地址就是？",
    options: ["用户地址", "相对地址", "物理地址", "绝对地址"],
    answer: [1],
    analysis: "逻辑地址是相对于进程起始地址（0）编址的地址，即相对地址；物理地址即绝对地址。",
    difficulty: 1
  },
  {
    id: "os-100", kp: "OS·内存分配与重定位", type: "single",
    stem: "分页式存储管理中，地址转换工作是由【　】完成的。",
    options: ["硬件", "地址转换程序", "用户程序", "装入程序"],
    answer: [0],
    analysis: "分页系统的地址变换（页表查找）由硬件地址变换机构自动完成，速度要求高。",
    difficulty: 1
  },
  {
    id: "os-101", kp: "OS·内存分配与重定位", type: "single",
    stem: "采用动态重定位方式装入的作业，在执行中允许【　】将其移动。",
    options: ["用户有条件地", "用户无条件地", "操作系统有条件地", "操作系统无条件地"],
    answer: [2],
    analysis: "动态重定位由硬件在执行时变换地址，因此允许操作系统在执行中有条件地移动作业（如紧凑）。",
    difficulty: 3
  },
  {
    id: "os-102", kp: "OS·内存分配与重定位", type: "single",
    stem: "紧凑（拼接）后，进程的装入位置改变。要让原逻辑地址继续正确映射，应使用？",
    options: ["先进先出置换", "增大时间片", "动态重定位", "磁盘缓冲"],
    answer: [2],
    analysis: "动态重定位在执行时实时进行地址变换，移动进程后只需修改基地址寄存器即可正确映射。",
    difficulty: 2
  },
  {
    id: "os-103", kp: "OS·内存分配与重定位", type: "single",
    stem: "通常，采用紧缩（拼接）法消除内存碎片的存储管理技术是？",
    options: ["固定分区法", "动态分区法", "可重定位分区法", "对换技术"],
    answer: [2],
    analysis: "可重定位分区分配通过移动（紧凑）作业合并碎片，需动态重定位支持。",
    difficulty: 2
  },
  {
    id: "os-104", kp: "OS·内存分配与重定位", type: "judge",
    stem: "可重定位分区管理可以对作业分配不连续的内存单元。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "可重定位分区管理仍属于连续分配方式，作业必须占用连续内存，只是可以通过紧凑移动作业来合并空闲区。",
    difficulty: 2
  },
  {
    id: "os-105", kp: "OS·内存分配与重定位", type: "judge",
    stem: "分页存储管理中，由于地址由页号 p 和页内地址 d 两部分组成，所以作业的逻辑地址空间是二维的。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "分页存储管理中逻辑地址仍是一个线性的一维地址，由硬件自动划分为页号和页内位移，用户不可见；分段管理的逻辑地址才是二维的。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 虚拟存储与页面置换 ==================== */
  {
    id: "os-106", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "虚拟存储管理系统的基础是程序的【　】理论。",
    options: ["虚拟性", "动态性", "局部性", "全局性"],
    answer: [2],
    analysis: "程序局部性原理（时间局部性与空间局部性）是虚拟存储管理得以实现的理论基础。",
    difficulty: 1
  },
  {
    id: "os-107", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在请求分页存储管理系统中，若采用 FIFO 页面淘汰算法，则当分配的页面数增加时，缺页中断的次数？",
    options: ["减少", "增加", "无影响", "可能增加也可能减少"],
    answer: [3],
    analysis: "FIFO 算法存在 Belady 异常：分配页面数增加时缺页次数可能不降反升，因此可能增加也可能减少。",
    difficulty: 3
  },
  {
    id: "os-108", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "虚拟存储器的最大容量是由【　】决定的。",
    options: ["计算机系统的地址结构和外存空间", "页表长度", "内存空间", "逻辑空间"],
    answer: [0],
    analysis: "虚拟存储器最大容量由地址结构（位数）决定的理论上限与外存（对换区）实际容量共同决定。",
    difficulty: 2
  },
  {
    id: "os-109", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "分段管理提供【　】维的地址结构。",
    options: ["1", "2", "3", "4"],
    answer: [1],
    analysis: "分段管理逻辑地址由段号和段内位移两部分组成，是二维地址结构。",
    difficulty: 2
  },
  {
    id: "os-110", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "【　】实现了段式、页式两种存储方式的优势互补。",
    options: ["请求分页管理", "可变式分区管理", "段式管理", "段页式管理"],
    answer: [3],
    analysis: "段页式管理先用分段方法划分用户地址空间，再按页划分并装入物理空间，兼具两者优点。",
    difficulty: 1
  },
  {
    id: "os-111", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "存储管理的目的是？",
    options: ["方便用户", "提高内存利用率", "方便用户和提高内存利用率", "增加内存实际容量"],
    answer: [2],
    analysis: "存储管理的目的既包括方便用户使用内存，也包括提高内存利用率；它不能增加内存的物理容量。",
    difficulty: 1
  },
  {
    id: "os-112", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在请求页式存储管理中，若所需页面不在内存中，则会引起？",
    options: ["输入输出中断", "时钟中断", "越界中断", "缺页中断"],
    answer: [3],
    analysis: "访问的页面不在内存时产生缺页中断，由操作系统将所需页面调入内存。",
    difficulty: 1
  },
  {
    id: "os-113", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "虚拟存储技术是【　】的技术。",
    options: [
      "补充内存物理空间",
      "补充相对地址空间",
      "扩充外存空间",
      "扩充输入输出缓冲区"
    ],
    answer: [1],
    analysis: "虚拟存储器以对换方式在逻辑上扩充了进程的相对地址空间（逻辑空间），物理内存容量并未增加。",
    difficulty: 2
  },
  {
    id: "os-114", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "段页式存储管理的实现原理是？",
    options: [
      "用分段方法来分配和管理物理存储空间，用分页方法来管理用户地址空间",
      "用分段方法来分配和管理用户地址空间，用分页方法来管理物理存储空间",
      "用分段方法来分配和管理主存空间，用分页方法来管理辅存空间",
      "用分段方法来分配和管理辅存空间，用分页方法来管理主存空间"
    ],
    answer: [1],
    analysis: "段页式管理：用户地址空间按段划分（面向用户），每段再按页划分并装入物理（主存）空间。",
    difficulty: 2
  },
  {
    id: "os-115", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "以下支持虚拟存储器的存储管理技术是？",
    options: ["动态分区法", "可重定位分区法", "请求分页技术", "对换技术"],
    answer: [2],
    analysis: "请求分页（请求分段）技术在基本分页基础上增加请求调页与页面置换，支持虚拟存储器。",
    difficulty: 1
  },
  {
    id: "os-116", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在请求分页系统中，LRU 算法是指？",
    options: [
      "最早进入内存的页先淘汰",
      "近期最长时间以来没被访问的页先淘汰",
      "近期被访问次数最少的页先淘汰",
      "以后再也不用的页先淘汰"
    ],
    answer: [1],
    analysis: "LRU（最近最久未使用）淘汰近期最长时间未被访问的页面；最早进入内存先淘汰是 FIFO。",
    difficulty: 1
  },
  {
    id: "os-117", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在下述存储管理技术中，处理不当会产生抖动（颠簸）的是？",
    options: ["固定分区", "可变分区", "简单分页", "请求分页"],
    answer: [3],
    analysis: "请求分页系统中若页面频繁调入调出（如分配页框过少或置换算法不当），会产生抖动。",
    difficulty: 2
  },
  {
    id: "os-118", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "若一个系统内存有 64MB，处理器是 32 位地址，则它的虚拟地址空间为【　】字节。",
    options: ["2GB", "4GB", "100KB", "64MB"],
    answer: [1],
    analysis: "虚拟地址空间由地址位数决定：2 的 32 次方 = 4GB，与实际内存大小无关。",
    difficulty: 2
  },
  {
    id: "os-119", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在请求分页存储管理方案中，页长 1KB，页表为：0→1、1→5、2→3、3→7、4→2。则逻辑地址 0A1F(H) 所对应的物理地址为？",
    options: ["0E1F(H)", "031F(H)", "0A1F(H)", "021F(H)"],
    answer: [0],
    analysis: "0A1F(H)=2591，页号=2591/1024=2，页内位移=543（0x21F）；页 2 对应块 3，物理地址=3×1024+543=3615=0E1F(H)。",
    difficulty: 3
  },
  {
    id: "os-120", kp: "OS·虚拟存储与页面置换", type: "single",
    stem: "在段式存储管理中，一个段是一个【　】区域。",
    options: ["定长的连续", "不定长的连续", "定长的不连续", "不定长的不连续"],
    answer: [1],
    analysis: "段按逻辑意义划分、长度不定，但每段必须占用内存中一段连续区域。",
    difficulty: 1
  },
  {
    id: "os-121", kp: "OS·虚拟存储与页面置换", type: "judge",
    stem: "可变分区管理方式不支持虚拟存储管理方案。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "可变分区是连续分配方式，作业必须一次性整体装入且占用连续空间，不支持基于缺页调度的虚拟存储。",
    difficulty: 3
  },
  {
    id: "os-122", kp: "OS·虚拟存储与页面置换", type: "judge",
    stem: "缺页中断处理后，从产生缺页中断的指令的下一条指令继续执行。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "缺页中断处理后，应返回到产生缺页中断的那条指令重新执行（该指令尚未执行完），而不是下一条。",
    difficulty: 2
  },
  {
    id: "os-123", kp: "OS·虚拟存储与页面置换", type: "judge",
    stem: "最佳置换算法的性能最好，所以现代操作系统中多采用该算法。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "最佳置换（OPT）需要预知未来页面走向，无法实现，只用作评价其他算法的基准；现代操作系统多采用 LRU 及其近似算法。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 文件与目录 ==================== */
  {
    id: "os-124", kp: "OS·文件与目录", type: "single",
    stem: "如果允许不同用户的文件可以具有相同的文件名，通常采用【　】来保证按名存取的安全。",
    options: ["重名翻译机构", "建立索引表", "建立指针", "多级目录结构"],
    answer: [3],
    analysis: "多级（树形）目录结构下不同目录中允许同名文件，文件的唯一性由路径名保证。",
    difficulty: 1
  },
  {
    id: "os-125", kp: "OS·文件与目录", type: "single",
    stem: "对记录式文件，操作系统为用户存取文件信息的最小单位是？",
    options: ["字符", "数据项", "记录", "文件"],
    answer: [2],
    analysis: "记录式文件以记录为存取的基本单位；流式文件以字符（字节）为单位。",
    difficulty: 2
  },
  {
    id: "os-126", kp: "OS·文件与目录", type: "single",
    stem: "为了对文件系统中的文件进行安全管理，任何一个用户在进入系统时都必须进行注册，这一级管理是【　】安全管理。",
    options: ["系统级", "用户级", "目录级", "文件级"],
    answer: [0],
    analysis: "进入系统的注册登录属于系统级安全管理；用户级是对用户对文件访问权限的管理。",
    difficulty: 2
  },
  {
    id: "os-127", kp: "OS·文件与目录", type: "single",
    stem: "使用绝对路径名访问文件是从【　】开始按目录结构访问某个文件。",
    options: ["当前目录", "用户主目录", "根目录", "父目录"],
    answer: [2],
    analysis: "绝对路径名从根目录出发；从当前目录出发的路径称为相对路径名。",
    difficulty: 1
  },
  {
    id: "os-128", kp: "OS·文件与目录", type: "single",
    stem: "目录文件所存放的信息是？",
    options: [
      "某一文件存放的数据信息",
      "某一文件的文件目录",
      "该目录中所有数据文件目录",
      "该目录中所有子目录文件和数据文件的目录"
    ],
    answer: [3],
    analysis: "目录文件存放该目录下所有子目录文件和数据文件的控制信息（文件目录）。",
    difficulty: 2
  },
  {
    id: "os-129", kp: "OS·文件与目录", type: "single",
    stem: "由字符序列组成，文件内的信息不再划分结构，这是指？",
    options: ["流式文件", "记录式文件", "顺序文件", "有序文件"],
    answer: [0],
    analysis: "流式文件（无结构文件）由字符序列组成，内部不再划分结构。",
    difficulty: 1
  },
  {
    id: "os-130", kp: "OS·文件与目录", type: "single",
    stem: "数据库文件的逻辑结构形式是？",
    options: ["字符流式文件", "档案文件", "记录式文件", "只读文件"],
    answer: [2],
    analysis: "数据库文件按记录组织，其逻辑结构属于记录式文件。",
    difficulty: 1
  },
  {
    id: "os-131", kp: "OS·文件与目录", type: "single",
    stem: "逻辑文件是【　】的文件组织形式。",
    options: ["在外部设备上", "从用户观点看", "虚拟存储", "目录"],
    answer: [1],
    analysis: "逻辑结构是从用户观点看到的文件组织形式；物理结构才是文件在存储介质上的实际存放形式。",
    difficulty: 1
  },
  {
    id: "os-132", kp: "OS·文件与目录", type: "single",
    stem: "对于一个文件的访问，常由【　】共同限制。",
    options: [
      "用户访问权限和文件属性",
      "用户访问权限和文件优先级",
      "优先级和文件属性",
      "文件属性和口令"
    ],
    answer: [0],
    analysis: "文件的访问控制通常由用户的访问权限与文件自身的属性（读/写/执行许可）共同限制。",
    difficulty: 2
  },
  {
    id: "os-133", kp: "OS·文件与目录", type: "single",
    stem: "在树型目录结构中，文件被打开后，对文件的访问采用？",
    options: [
      "文件符号名",
      "从根目录开始的路径名",
      "从当前目录开始的路径名",
      "用户文件描述符"
    ],
    answer: [3],
    analysis: "首次访问采用路径名检索目录（打开文件），打开后系统返回用户文件描述符，之后直接用描述符访问以省去目录检索。",
    difficulty: 3
  },
  {
    id: "os-134", kp: "OS·文件与目录", type: "single",
    stem: "使用文件之前必须先【　】文件。",
    options: ["命名", "打开", "建立", "备份"],
    answer: [1],
    analysis: "open 打开文件操作把文件的目录信息（FCB）调入内存，之后才能读写。",
    difficulty: 1
  },
  {
    id: "os-135", kp: "OS·文件与目录", type: "single",
    stem: "文件系统最基本的目标是【　】，它主要是通过目录管理功能实现的。",
    options: ["按名存取", "文件共享", "文件保护", "提高对文件的存取速度"],
    answer: [0],
    analysis: "文件系统最基本的目标是实现\u201c按名存取\u201d，用户只需给出文件名即可存取文件，主要靠目录管理实现。",
    difficulty: 1
  },
  {
    id: "os-136", kp: "OS·文件与目录", type: "single",
    stem: "如果文件系统中有两个文件重名（同一目录下同名），不应采用？",
    options: ["一级目录结构", "树型目录结构", "二级目录结构", "A 和 C"],
    answer: [0],
    analysis: "一级（单级）目录要求全部文件名唯一，不允许重名；二级和树型目录允许不同目录下重名。",
    difficulty: 2
  },
  {
    id: "os-137", kp: "OS·文件与目录", type: "single",
    stem: "磁带适用于存放【　】文件。",
    options: ["随机", "索引", "串联", "顺序"],
    answer: [3],
    analysis: "磁带是顺序存取设备，只适合存放顺序（连续）存取的文件。",
    difficulty: 2
  },
  {
    id: "os-138", kp: "OS·文件与目录", type: "single",
    stem: "磁盘属于【　】设备。",
    options: ["顺序存取", "直接存取", "链接存取", "只能顺序"],
    answer: [1],
    analysis: "磁盘可以直接定位到任意磁道/扇区存取数据，属于直接存取（随机存取）设备。",
    difficulty: 1
  },
  {
    id: "os-139", kp: "OS·文件与目录", type: "single",
    stem: "在 Linux 中，通常把设备作为【　】来处理。",
    options: ["特殊文件", "普通文件", "目录文件", "设备文件"],
    answer: [0],
    analysis: "Linux 把设备当作特殊文件（如 /dev/sda）统一处理，用户可以用文件接口（open/read/write）访问设备。",
    difficulty: 1
  },
  {
    id: "os-140", kp: "OS·文件与目录", type: "single",
    stem: "Linux 系统中，文件存储空间的管理采用的是？",
    options: ["位图法", "空闲块表法", "成组连接法", "单块连接法"],
    answer: [0],
    analysis: "Linux 文件系统（如 ext2/ext3）采用位示图（位图）法管理文件存储空间的分配与回收。",
    difficulty: 2
  },
  {
    id: "os-141", kp: "OS·文件与目录", type: "single",
    stem: "文件的保密是指防止文件被【　】。",
    options: ["篡改", "破坏", "窃取", "删除"],
    answer: [2],
    analysis: "保密是防止文件信息被未授权者窃取；篡改与破坏属于文件安全（保护）范畴。",
    difficulty: 2
  },
  {
    id: "os-142", kp: "OS·文件与目录", type: "single",
    stem: "Linux 文件系统中采用的目录结构是？",
    options: [
      "单级目录结构",
      "二级目录结构",
      "纯树型目录结构",
      "带链接的树型目录结构"
    ],
    answer: [3],
    analysis: "Linux 采用带链接的树型目录结构，通过链接（符号链接、硬链接）实现文件共享。",
    difficulty: 2
  },
  {
    id: "os-143", kp: "OS·文件与目录", type: "single",
    stem: "用 ls 命令以长格式列出文件信息：drwxrw-r-- 2 user gk 3564 Oct 28 10:30 /user/asD.h，则同组人的访问权限是？",
    options: ["读和执行", "读或执行", "写和执行", "读和写"],
    answer: [3],
    analysis: "权限位 drwxrw-r-- 分为三组：所有者 rwx、同组人 rw-、其他人 r--；同组人为读和写。",
    difficulty: 3
  },
  {
    id: "os-144", kp: "OS·文件与目录", type: "single",
    stem: "在文件系统中，用户通过【　】来访问文件。",
    options: ["文件类型", "文件结构", "文件名", "文件属性"],
    answer: [2],
    analysis: "文件系统按名存取，用户通过文件名访问文件。",
    difficulty: 1
  },
  {
    id: "os-145", kp: "OS·文件与目录", type: "single",
    stem: "文件目录的主要作用是？",
    options: ["按名存取", "提高文件查找速度", "节省空间", "提高外存利用率"],
    answer: [0],
    analysis: "文件目录实现文件的按名存取（符号名到物理地址的映射）。",
    difficulty: 1
  },
  {
    id: "os-146", kp: "OS·文件与目录", type: "judge",
    stem: "多级目录的作用之一是解决了用户的文件名重名问题。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多级（树形）目录结构允许不同目录下使用相同文件名，解决了重名问题。",
    difficulty: 1
  },
  {
    id: "os-147", kp: "OS·文件与目录", type: "judge",
    stem: "文件的逻辑结构是面向用户的，定义了用户视角下文件的组织形式；而物理结构是面向操作系统的，定义了文件在存储介质上的实际存放方式。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "逻辑结构（记录式、流式）面向用户，物理结构（连续、链接、索引）面向操作系统，是两个不同的概念。",
    difficulty: 1
  },
  {
    id: "os-148", kp: "OS·文件与目录", type: "judge",
    stem: "在树形目录结构中，允许在不同的子目录下创建同名文件，因为它们具有不同的绝对路径名。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "文件的唯一性由从根目录开始的全路径名决定，不同子目录下可以同名。",
    difficulty: 1
  },
  {
    id: "os-149", kp: "OS·文件与目录", type: "judge",
    stem: "在连续分配（顺序存储）的文件物理结构中，文件存放在磁盘的一组连续物理块中，这种结构不会产生外部碎片。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "连续分配支持直接（随机）访问，但磁盘上会散布难以利用的小空闲块，产生外部碎片。",
    difficulty: 2
  },
  {
    id: "os-150", kp: "OS·文件与目录", type: "judge",
    stem: "采用隐式链接分配（如 FAT 文件系统）的文件物理结构，可以高效地实现文件的随机访问。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "隐式链接分配的主要缺点正是随机访问效率低：访问第 n 个逻辑块必须从头沿链接指针依次查找。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 设备管理 ==================== */
  {
    id: "os-151", kp: "OS·设备管理", type: "single",
    stem: "为了提高设备分配的灵活性，用户申请设备时应指定【　】号。",
    options: ["设备类相对", "设备类绝对", "相对", "绝对"],
    answer: [0],
    analysis: "用户使用逻辑（相对）设备号申请设备类，由系统分配实际物理设备，提高分配灵活性。",
    difficulty: 2
  },
  {
    id: "os-152", kp: "OS·设备管理", type: "single",
    stem: "在操作系统中，用户在使用 I/O 设备时，通常采用？",
    options: ["物理设备名", "逻辑设备名", "虚拟设备名", "设备牌号"],
    answer: [1],
    analysis: "用户以逻辑设备名请求 I/O，系统负责映射到实际物理设备，实现设备独立性。",
    difficulty: 1
  },
  {
    id: "os-153", kp: "OS·设备管理", type: "single",
    stem: "通常把通道程序的执行情况记录在【　】中。",
    options: ["程序状态字", "进程控制块", "通道地址字", "通道状态字"],
    answer: [3],
    analysis: "通道状态字（CSW）记录通道程序的执行情况（通道状态、I/O 完成信息等）。",
    difficulty: 2
  },
  {
    id: "os-154", kp: "OS·设备管理", type: "single",
    stem: "启动外设前必须组织好通道程序，通道程序是由若干【　】组成。",
    options: ["通道控制字", "通道状态字", "通道地址字", "程序状态字"],
    answer: [0],
    analysis: "通道程序由一条条通道命令（通道控制字，CCW）组成。",
    difficulty: 2
  },
  {
    id: "os-155", kp: "OS·设备管理", type: "single",
    stem: "用户程序中的输入、输出操作实际上是由【　】完成的。",
    options: ["程序设计语言", "编译系统", "操作系统", "标准库程序"],
    answer: [2],
    analysis: "用户程序中的 I/O 语句最终由操作系统（通过系统调用与 I/O 系统）完成。",
    difficulty: 1
  },
  {
    id: "os-156", kp: "OS·设备管理", type: "single",
    stem: "对磁盘进行移臂调度的目的是为了缩短【　】时间。",
    options: ["寻找", "延迟", "传送", "启动"],
    answer: [0],
    analysis: "移臂调度通过优化磁头移动顺序缩短寻找（寻道）时间；旋转延迟由旋转调度处理。",
    difficulty: 1
  },
  {
    id: "os-157", kp: "OS·设备管理", type: "single",
    stem: "SPOOLing 技术可以实现设备的【　】分配。",
    options: ["独占", "共享", "虚拟", "物理"],
    answer: [2],
    analysis: "SPOOLing 把独占设备改造为可共享使用的虚拟设备，实现设备的虚拟分配。",
    difficulty: 1
  },
  {
    id: "os-158", kp: "OS·设备管理", type: "single",
    stem: "设备的打开、关闭、读、写等操作是由【　】完成的。",
    options: ["用户程序", "编译程序", "设备驱动程序", "设备分配程序"],
    answer: [2],
    analysis: "设备驱动程序负责设备的打开、关闭、读写等具体操作。",
    difficulty: 1
  },
  {
    id: "os-159", kp: "OS·设备管理", type: "single",
    stem: "CPU 输出数据的速度远远高于打印机的打印速度，为了解决这一矛盾，可采用？",
    options: ["并行技术", "通道技术", "缓冲技术", "虚存技术"],
    answer: [2],
    analysis: "缓冲技术在 CPU 与慢速设备之间暂存数据，缓解速度不匹配的矛盾。",
    difficulty: 1
  },
  {
    id: "os-160", kp: "OS·设备管理", type: "single",
    stem: "使用 SPOOLing 系统的目的是为了提高【　】的使用效率。",
    options: ["操作系统", "内存", "CPU", "I/O 设备"],
    answer: [3],
    analysis: "SPOOLing（假脱机）把独占设备改造为共享虚拟设备，提高 I/O 设备（尤其是独占设备）的利用率。",
    difficulty: 1
  },
  {
    id: "os-161", kp: "OS·设备管理", type: "single",
    stem: "使用 SPOOLing 时，打印机暂时忙，应用仍能提交打印作业。等待打印的数据暂存于？",
    options: ["用户栈", "磁盘输出井", "进程状态表", "设备状态寄存器"],
    answer: [1],
    analysis: "SPOOLing 系统在磁盘上设置输出井，打印作业先排队存入输出井，打印机空闲时依次取出打印。",
    difficulty: 2
  },
  {
    id: "os-162", kp: "OS·设备管理", type: "single",
    stem: "在现代操作系统中采用缓冲技术的主要目的是？",
    options: [
      "改善用户编程环境",
      "提高 CPU 的处理速度",
      "提高 CPU 和设备之间的并行程度",
      "实现与设备无关性"
    ],
    answer: [2],
    analysis: "缓冲技术使 CPU 与 I/O 设备可以并行工作，提高二者之间的并行程度。",
    difficulty: 1
  },
  {
    id: "os-163", kp: "OS·设备管理", type: "single",
    stem: "操作系统采用缓冲技术，能够减少对 CPU 的【　】次数，从而提高资源的利用率。",
    options: ["中断", "访问", "控制", "依赖"],
    answer: [0],
    analysis: "缓冲区可以批量传输数据，减少 I/O 中断 CPU 的次数。",
    difficulty: 1
  },
  {
    id: "os-164", kp: "OS·设备管理", type: "single",
    stem: "在几种常见的数据传递方式中，CPU 和外围设备只能串行工作的是？",
    options: ["程序直接控制方式", "中断方式", "DMA 方式", "通道控制方式"],
    answer: [0],
    analysis: "程序直接控制（查询）方式下 CPU 不断循环查询设备状态，与外设只能串行工作。",
    difficulty: 1
  },
  {
    id: "os-165", kp: "OS·设备管理", type: "single",
    stem: "I/O 设备与存储设备进行数据交换不经过 CPU 的 I/O 控制方式是？",
    options: ["程序查询", "中断方式", "DMA 方式", "不可能"],
    answer: [2],
    analysis: "DMA 方式在设备与内存之间开辟直接数据通路，数据传送不经过 CPU，只在传送结束时才中断 CPU。",
    difficulty: 1
  },
  {
    id: "os-166", kp: "OS·设备管理", type: "single",
    stem: "对打印机进行 I/O 控制时通常采用【　】方式；对硬盘的 I/O 控制采用【　】方式。",
    options: [
      "程序直接控制；中断驱动",
      "中断驱动；DMA",
      "DMA；中断驱动",
      "通道；程序直接控制"
    ],
    answer: [1],
    analysis: "低速设备（打印机）常用中断驱动方式；高速块设备（硬盘）常用 DMA 方式成块传送。",
    difficulty: 2
  },
  {
    id: "os-167", kp: "OS·设备管理", type: "single",
    stem: "通道是一种？",
    options: ["I/O 端口", "数据通道", "I/O 专用处理机", "软件工具"],
    answer: [2],
    analysis: "通道是一种专门负责 I/O 的专用处理机（特殊的处理机），具有执行 I/O 指令集的能力。",
    difficulty: 1
  },
  {
    id: "os-168", kp: "OS·设备管理", type: "single",
    stem: "通道能够完成【　】之间数据的传输。",
    options: ["CPU 与外设", "内存与外设", "I/O 设备与主存", "外设与外设"],
    answer: [2],
    analysis: "通道独立于 CPU，负责 I/O 设备与主存之间的数据传输。",
    difficulty: 1
  },
  {
    id: "os-169", kp: "OS·设备管理", type: "single",
    stem: "如果进程需要读取磁盘上的多个连续的数据块，【　】数据传送方式的效率最高。",
    options: ["程序直接控制方式", "中断控制方式", "DMA 方式", "通道方式"],
    answer: [2],
    analysis: "DMA 方式适合磁盘等高速块设备成块连续传送，数据直达内存且开销低于中断方式。",
    difficulty: 2
  },
  {
    id: "os-170", kp: "OS·设备管理", type: "single",
    stem: "系统交替执行两个程序。程序甲等待磁盘时，程序乙此时继续运行。这种安排提高了？",
    options: ["文件检索速度", "设备的物理容量", "CPU 利用率", "磁盘的转速"],
    answer: [2],
    analysis: "多道程序交替运行使 CPU 在一个程序等待 I/O 时执行另一程序，提高了 CPU 利用率。",
    difficulty: 1
  },
  {
    id: "os-171", kp: "OS·设备管理", type: "judge",
    stem: "磁盘是典型的独占型设备，分配不当有可能引起进程死锁。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "磁盘是可以被多个进程同时直接存取的共享设备，不是独占型设备。",
    difficulty: 1
  },
  {
    id: "os-172", kp: "OS·设备管理", type: "judge",
    stem: "SPOOLING 技术是一种假脱机技术，利用它可以提高独占设备的利用率。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "SPOOLing（假脱机）通过输入井/输出井把独占设备改造为共享虚拟设备，提高其利用率。",
    difficulty: 1
  },
  {
    id: "os-173", kp: "OS·设备管理", type: "judge",
    stem: "缓冲池技术中，缓冲区通常由系统统一管理，供多个进程共享使用。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "缓冲池是操作系统管理的公用缓冲区，其中的缓冲区可供多个进程动态共享使用。",
    difficulty: 2
  },
  {
    id: "os-174", kp: "OS·设备管理", type: "judge",
    stem: "设备独立性是指应用程序使用逻辑设备名而不是物理设备名请求 I/O，从而不依赖于某个特定的物理设备。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "设备独立性（设备无关性）使用户程序与具体物理设备解耦，更换同类设备时程序无须修改。",
    difficulty: 1
  },

  /* ==================== 操作系统 · 用户接口与 Linux 命令 ==================== */
  {
    id: "os-175", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "Linux 命令的一般格式是？",
    options: [
      "命令名 [选项] [参数]",
      "[选项] [参数] 命令名",
      "[参数] [选项] 命令名",
      "[命令名] [选项] [参数]"
    ],
    answer: [0],
    analysis: "Linux 命令的一般格式为：命令名 [选项] [参数]，如 ls -l /home。",
    difficulty: 1
  },
  {
    id: "os-176", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "系统调用的目的是？",
    options: ["请求系统服务", "终止系统服务", "申请系统资源", "释放系统资源"],
    answer: [0],
    analysis: "系统调用是程序请求操作系统提供服务（如文件读写、进程控制）的接口。",
    difficulty: 1
  },
  {
    id: "os-177", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "系统调用是？",
    options: [
      "一条机器指令",
      "提供编程人员访问操作系统的接口",
      "中断子程序",
      "用户子程序"
    ],
    answer: [1],
    analysis: "系统调用是操作系统提供给编程人员的程序级接口。",
    difficulty: 1
  },
  {
    id: "os-178", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "系统调用是由操作系统提供的内部调用，它？",
    options: [
      "直接通过键盘交互方式使用",
      "只能通过用户程序间接使用",
      "是命令接口中的命令使用",
      "与系统的命令一样"
    ],
    answer: [1],
    analysis: "系统调用是程序级接口，只能在用户程序中通过调用语句（间接）使用，不能像命令一样直接敲入。",
    difficulty: 2
  },
  {
    id: "os-179", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "内核与用户程序、应用程序之间的接口是？",
    options: ["shell 命令", "图形界面", "系统调用", "C 语言函数"],
    answer: [2],
    analysis: "系统调用是内核与用户程序之间的接口；shell 命令是命令级接口。",
    difficulty: 1
  },
  {
    id: "os-180", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "Linux 系统的键盘命令中，显示当前工作目录的命令是？",
    options: ["ls 命令", "cd 命令", "pwd 命令", "cat 命令"],
    answer: [2],
    analysis: "pwd 显示当前工作目录；ls 列目录内容，cd 切换目录，cat 显示文件内容。",
    difficulty: 1
  },
  {
    id: "os-181", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "在 Linux 系统中获取帮助信息的命令为？",
    options: ["help", "man", "cat", "type"],
    answer: [1],
    analysis: "man 是 Linux 中查看命令/函数手册的命令，如 man ls。",
    difficulty: 1
  },
  {
    id: "os-182", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "在 Linux 系统中的 mv 命令表示？",
    options: ["删除文件", "移动文件或对文件换名", "复制文件", "撤销文件"],
    answer: [1],
    analysis: "mv 用于移动文件或对文件改名；删除文件用 rm，复制用 cp。",
    difficulty: 1
  },
  {
    id: "os-183", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "在 UNIX 系统中，复制文件采用的命令为？",
    options: ["cp", "mv", "rm", "copy"],
    answer: [0],
    analysis: "cp 用于复制文件；mv 是移动/改名；rm 是删除；copy 是 DOS/Windows 命令。",
    difficulty: 1
  },
  {
    id: "os-184", kp: "OS·用户接口与Linux命令", type: "judge",
    stem: "关于 Linux 的用户标识：SUID 比 UID 更能反映用户的真实身份。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "UID 是实际用户标识，反映用户真实身份；SUID 表示临时具有执行某个程序的权力，是有效标识。",
    difficulty: 3
  },

  /* ==================== 操作系统 · 综合分析题（计算题，综合大题） ==================== */
  {
    id: "os-s01", kp: "OS·处理机调度", type: "calc",
    stem: "【综合分析】四个作业的单道系统，提交与运行时间如下（时间单位：小时，十进制计算）。采用基于优先权的非抢占式调度算法（优先数高者优先权低）：\n作业号 到达时间 运行时间 优先数\nA  8.0  2.0  4\nB  8.5  0.5  6\nC  9.0  0.2  2\nD  9.5  1.0  5\n（1）作业应以怎样的顺序调度？给出分析过程。\n（2）计算平均带权周转时间。",
    options: null,
    answer: "（1）调度顺序为 A→C→D→B：8.0 时只有 A 到达，调度运行，10.0 完成，此时 B、C、D 均已到达；C 优先权最高（优先数最小），调度运行，10.2 完成；D 的优先权较 B 高，调度 D 运行，11.2 完成；11.2 时调度 B 运行，11.7 完成。\n（2）各作业带权周转时间 = 周转时间/运行时间：A：(10.0-8.0)/2.0=1.0；B：(11.7-8.5)/0.5=6.4；C：(10.2-9.0)/0.2=6.0；D：(11.2-9.5)/1.0=1.7。平均带权周转时间 = (1.0+6.4+6.0+1.7)/4 = 3.775。（注：原卷答案 5.275 疑为笔误，按表中数据计算为 3.775）",
    analysis: "非抢占式优先权调度：CPU 空闲时在已到达作业中选优先权最高者（本题优先数越小优先权越高）；带权周转时间 = 周转时间 ÷ 实际运行时间。",
    difficulty: 3
  },
  {
    id: "os-s02", kp: "OS·死锁", type: "calc",
    stem: "【综合分析】监控程序根据下表填写了两份安全性报告（进程 Allocation/Max 已给）。\nP0：Allocation(1,1,1) Max(3,2,3)；P1：Allocation(0,2,1) Max(1,2,3)；P2：Allocation(2,0,0) Max(2,2,1)；P3：Allocation(0,0,2) Max(1,3,2)。\n（1）甲：Available=(1,0,2)，报告称 P2 可先完成，系统安全。\n（2）乙：Available=(0,2,1)，报告称 P2 完成后 P0 可继续，系统安全。\n逐份复核，写出实际可完成的进程、Work 的变化和安全性结论。",
    options: null,
    answer: "先求 Need = Max - Allocation：P0=(2,1,2)、P1=(1,0,2)、P2=(0,2,1)、P3=(1,3,0)。\n（1）Available=(1,0,2) 时 P2 起初缺 B，应先完成 P1；实际安全次序可为 P1→P2→P0→P3，Work 变化：(1,0,2)→(1,2,3)→(3,2,3)→(4,3,4)→(4,3,6)。系统安全。\n（2）Available=(0,2,1) 时仅 P2 可完成，Work：(0,2,1)→(2,2,1)；此后 P0、P1 缺 C，P3 缺 B，无法继续。系统不安全。",
    analysis: "安全性检测算法：每轮在未完成进程中找 Need ≤ Work 的进程，令其完成后释放 Allocation 加入 Work；找不到则停止。能找完全序列则安全。",
    difficulty: 3
  },
  {
    id: "os-s03", kp: "OS·内存分配与重定位", type: "calc",
    stem: "【综合分析】请求分页存储系统，页面大小为 1024K。进程页表如下（状态位 1 表示在内存）：\n页号 块号 状态位\n0  3  1\n1  2  1\n2  4  1\n3  —  0\n4  —  0\n（1）逻辑地址 2148 的物理地址是多少？\n（2）逻辑地址 5000，给出其物理地址的计算过程。",
    options: null,
    answer: "（1）LA=2148：逻辑页号 P=INT(2148/1024)=2，页内位移 W=2148 mod 1024=100。查页表该页在内存，块号为 4，物理地址 PA=1024×4+100=4196。\n（2）LA=5000：P=INT(5000/1024)=4，查页表该页状态位为 0，不在内存，发生缺页中断，需先调页再形成物理地址。",
    analysis: "分页地址变换：页号 = 逻辑地址 ÷ 页面大小 取整；页内位移 = 逻辑地址 mod 页面大小；物理地址 = 块号×页面大小 + 页内位移；页不在内存则先产生缺页中断。",
    difficulty: 2
  },
  {
    id: "os-s04", kp: "OS·同步互斥与信号量", type: "calc",
    stem: "【综合分析】阅览室最多容纳 100 人，读者进入和离开时都必须在门口登记表上登记（进入时登记，离开时去掉登记项），每次只允许一人登记或去掉登记。问：\n（1）用 P、V 操作管理并发进程时，应如何定义信号量？写出信号量初值并说明含义；\n（2）写出 Enter 与 Leave 两个过程中应执行的 P、V 操作。",
    options: null,
    answer: "（1）设置资源信号量 Empty=100，表示阅览室中最初有 100 个空位；设置互斥信号量 Mutex=1，表示登记表初始可用（每次只允许一人登记）。\n（2）Enter 过程：P(Empty)→P(Mutex)→登记→V(Mutex)→进入阅览室；Leave 过程：P(Mutex)→去掉登记项→V(Mutex)→V(Empty)。",
    analysis: "资源信号量控制同时进入的人数（容量 100），互斥信号量保护登记表的互斥访问；P(Empty) 申请空位、V(Empty) 释放空位，登记/注销在 P(Mutex)、V(Mutex) 之间完成。",
    difficulty: 2
  },
  {
    id: "os-s05", kp: "OS·内存分配与重定位", type: "calc",
    stem: "【综合分析】分段存储管理系统，段表如下：\n段号 内存始址 段长\n0  200  500\n1  2500  85\n2  300  90\n4  100  600\n5  500  120\n计算与给定逻辑地址 LA 对应的物理地址 PA，给出计算过程：\n（1）LA=(1, 50)；（2）LA=(5, 350)。",
    options: null,
    answer: "（1）LA=(1,50)：查段表段 1 内存始址 2500、段长 85，50 < 85 未越界，PA=2500+50=2550。\n（2）LA=(5,350)：段 5 段长 120，350 > 120，发生地址越界（越界中断）。",
    analysis: "分段地址变换：PA = 段始址 + 段内位移；先检查段内位移是否小于段长，超过则产生越界中断。",
    difficulty: 2
  },
  {
    id: "os-s06", kp: "OS·内存分配与重定位", type: "calc",
    stem: "【综合分析】动态分区系统依次处理 A、B、C 的申请。首次适应按低址到高址查找，两种算法均从选定空闲区的低址端分配，期间无回收。\n进程请求：A 32KB、B 32KB、C 52KB。空闲分区表：\n分区号 大小 起始地址\n1  84KB  64KB\n2  36KB  180KB\n3  52KB  240KB\n4  16KB  340KB\n5  100KB  400KB\n（1）日志记载 A、B 的分配起址为 64KB、96KB，判断系统采用的分区分配算法。\n（2）延续该算法处理 C，列出最终空闲分区表。",
    options: null,
    answer: "（1）首次适应算法。第一次选低址的 1 号分区（64KB 起），分配 A 后从同一 1 号分区低址端 96KB 分配 B；若是最佳适应，A 会先从 2 号区（36KB）分配，与日志不符。\n（2）处理 C（52KB）：1 号区剩 20KB 不够，2 号区 36KB 不够，3 号区 52KB 恰好分配完被取消。最终空闲分区表：\n分区1 20KB 起始 128KB；分区2 36KB 起始 180KB；分区4 16KB 起始 340KB；分区5 100KB 起始 400KB。",
    analysis: "首次适应按地址递增找第一个满足者；最佳适应找满足需求的最小空闲区。分配后剩余部分作为新空闲区保留在原分区位置。",
    difficulty: 3
  },
  {
    id: "os-s07", kp: "OS·内存分配与重定位", type: "calc",
    stem: "【综合分析】某系统采用可变分区存储管理，进程请求：A 96K、B 20K、C 200K。问：\n（1）若采用首次适应算法和最佳适应算法来处理这些进程序列，哪一种算法可以满足该进程序列的请求？\n（2）给出按照能满足进程序列请求的算法进行分区分配后的空闲分区表。",
    options: null,
    answer: "（1）最佳适应算法可以满足所有进程的资源请求；首次适应按本题空闲区分布会留下过多零碎小分区而无法满足后续大请求。\n（2）按最佳适应分配后的空闲分区表：\n分区1 12K 起始 120K；分区2 10K 起始 150K；分区3 5K 起始 200K；分区4 18K 起始 420K。",
    analysis: "最佳适应每次选能满足请求的最小空闲区，尽量保留大分区给大请求；本题只有最佳适应能同时满足 A、B、C 三个请求。",
    difficulty: 3
  },
  {
    id: "os-s08", kp: "OS·处理机调度", type: "calc",
    stem: "【综合分析】具有两道作业的批处理系统，作业调度采用短作业优先，进程调度采用以优先数为基础的非抢占式调度（优先数越小优先级越高）。\n作业名 到达时间 估计运行时间 优先数\nA  10:00  30 分  5\nB  10:20  20 分  4\nC  10:30  40 分  3\nD  10:50  10 分  6\n（1）列出所有作业进入内存时间及结束时间；\n（2）计算平均周转时间。",
    options: null,
    answer: "（1）A：10:00 进入内存，10:30 结束；B：10:20 进入内存，11:30 结束；C：10:30 进入内存，11:10 结束；D：11:10 进入内存，11:40 结束。\n（2）周转时间：A=30 分、B=70 分、C=40 分、D=50 分；平均周转时间 = (30+70+40+50)/4 = 47.5 分。",
    analysis: "两道批处理系统内存中同时容纳两道作业：A、B 先进入内存；A 运行完（10:30）后 C 进入内存并因优先数最小先运行；C 结束后 D 进入内存，B（优先数 4）比 D（6）先运行。",
    difficulty: 3
  },
  {
    id: "os-s09", kp: "OS·内存分配与重定位", type: "calc",
    stem: "【综合分析】进程 A（30K）、B（70K）和 C（50K）依次请求内存分配，内存采用可变分区管理。现有两个空闲分区 F1（120K）和 F2（80K）。若采用首次适应算法，画出内存分配情况示意图（写出各分区放置情况与剩余空间）。",
    options: null,
    answer: "首次适应按低址到高址查找：\nA（30K）→ 放入 F1，F1 剩余 90K；\nB（70K）→ 仍从 F1 剩余区分配（90K ≥ 70K），F1 剩余 20K；\nC（50K）→ F1 剩余 20K 不够，放入 F2，F2 剩余 30K。\n最终内存布局：[A(30K) | B(70K) | F1(20K)] [C(50K) | F2(30K)]。",
    analysis: "首次适应从低址空闲区开始顺序查找第一个满足请求的分区，从其低址端分配；本题 A、B 都能放进 F1，C 只能放入 F2。",
    difficulty: 2
  },
  {
    id: "os-s10", kp: "OS·死锁", type: "calc",
    stem: "【综合分析】银行家算法安全性判定：\n（1）某时刻各进程已占资源数与最大需求数如下（还剩资源 1,5,2,0）：P1 占(0,0,1,2) 需(0,0,0,0)；P2 占(1,0,0,0) 需(0,7,5,0)；P3 占(1,3,5,4) 需(1,0,0,2)；P4 占(0,6,3,2) 需(0,0,2,0)；P5 占(0,0,1,4) 需(0,6,4,2)。判断系统是否处于安全状态，给出安全序列。\n（2）此时 P2 提出请求 (0,4,2,0)，试分配后 Work 从 (1,1,0,0) 起步：P1 需求 (0,0,0,0) 可完成、P3 需求 (1,0,0,2) 可完成、P4 需求 (0,0,2,0) 可完成、P2 需求 (0,3,3,0) 可完成、P5 需求 (0,6,4,2) 可完成。说明该申请是否安全。",
    options: null,
    answer: "（1）安全序列 P1→P3→P4→P2→P5，对应 Work 演进 (1,5,3,2)、(2,8,8,6)、(2,14,11,8)、(3,14,11,8)、(3,14,12,12)，全部进程可完成，系统处于安全状态。\n（2）试分配 P2 (0,4,2,0) 后，按 P1→P3→P4→P2→P5 仍可找到安全序列，Work 演进 P1(1,1,1,2)、P3(2,4,6,6)、P4(2,10,9,8)、P2(3,14,11,8)、P5(3,14,12,12)，说明该申请是安全的，可以实施分配。",
    analysis: "银行家算法：先试探性分配，再做安全性检测；存在安全序列则分配可执行，否则回滚并让进程等待。",
    difficulty: 3
  },
  {
    id: "os-s11", kp: "OS·同步互斥与信号量", type: "calc",
    stem: "【综合分析】采集进程向单格寄存器写入读数，核验进程取出并确认，上一条读数确认前不得覆盖，开始时寄存器为空。\n（1）canWrite 表示允许写入，canCheck 表示有读数待核验，写出两信号量初值。\n（2）下面的同步程序有误，请改正①～④处的 P、V 操作：\nReview：Repeat ① P(canWrite)；取出并确认读数；② V(canCheck)；Until False\nCapture：Repeat ③ P(canCheck)；写入一条新读数；④ V(canWrite)；Until False",
    options: null,
    answer: "（1）canWrite=1（开始时寄存器为空，允许写入），canCheck=0（开始时无读数待核验）。\n（2）改正后：\nReview：① P(canCheck)；取出并确认读数；② V(canWrite)；\nCapture：③ P(canWrite)；写入一条新读数；④ V(canCheck)。",
    analysis: "同步关系：核验必须先于下一次写入（寄存器单格），写入使 canCheck 增 1，确认使 canWrite 增 1；原程序把两个 P 操作写反了。",
    difficulty: 2
  },
  {
    id: "os-s12", kp: "OS·虚拟存储与页面置换", type: "calc",
    stem: "【综合分析】某系统按字节编址，页面大小为 256B，页号和页框号均从 0 开始。\n（1）某作业尚缺一页，按规定须等全部页装入才能启动，该存储管理方式称为什么？\n（2）某进程共有 4 页，每页 256B，逻辑地址从 0 开始。判断逻辑地址 595、1050 是否越界（填“越界”或“不越界”）。\n（3）某进程获两个页框，已装入页 1、4。按 3、1、3、4、1、2、1、2、6、2 顺序访问。按 OPT（最佳置换）重跑，记录缺页页号顺序与缺页率。",
    options: null,
    answer: "（1）基本分页存储管理（或称纯分页）。\n（2）逻辑地址空间共 4×256=1024B：595 < 1024，不越界；1050 > 1024，越界。\n（3）OPT 缺页页号顺序：3、4、2、6，共缺页 4 次，缺页率 = 4/10 = 40%。过程：访问 3 缺页（首次缺页换出页 1 之外，OPT 选择淘汰下次使用最远的页），访问 1、3 命中；访问 4 缺页淘汰页 3；访问 1 命中；访问 2 缺页淘汰页 4；1、2 命中；访问 6 缺页淘汰页 1；访问 2 命中。",
    analysis: "纯分页要求作业全部页装入后才能运行；越界判断：逻辑地址 ≥ 最大逻辑空间即越界；OPT 每次淘汰以后不再使用或最长时间后才使用的页。",
    difficulty: 3
  },
  {
    id: "os-s13", kp: "OS·设备管理", type: "calc",
    stem: "【综合分析】磁道编号 0～199，两轮测试都从 96 号磁道开始，请求按到达顺序为 61、150、34、113、199、70。用 FCFS 和 SCAN 分别填写访问次序和每次移动的磁道数，全部请求完成即停止，以 6 个请求为分母求平均寻道长度（保留两位小数）。SCAN 先服务 113 号磁道，到边界才折返。",
    options: null,
    answer: "FCFS：61(35)→150(89)→34(116)→113(79)→199(86)→70(129)，移动总数 534，平均寻道长度 534/6=89.00。\nSCAN：113(17)→150(37)→199(49)→70(129)→61(9)→34(27)，移动总数 268，平均寻道长度 268/6=44.67。SCAN 首站是 113，说明磁头先向编号增大方向扫描，到 199 边界后折返。",
    analysis: "FCFS 按到达顺序服务；SCAN（电梯调度）沿一个方向扫描服务到边界再折返，能显著减少平均寻道长度。",
    difficulty: 2
  },
  {
    id: "os-s14", kp: "OS·处理机调度", type: "calc",
    stem: "【综合分析】单道批处理系统从第 0 分钟开始运行，作业信息如下（时间单位为分钟）：\n作业 提交时间 运行时间\n1  2  3\n2  7  6\n3  8  2\n4  9  1\n有人把作业直接按运行时间排成 4→3→1→2。请按非抢占式短作业优先纠正次序并填表，标出 CPU 空闲时段，计算平均周转时间。",
    options: null,
    answer: "非抢占式 SJF 必须在作业已到达的范围内选择：调度次序 1→2→4→3。\n作业1：提交 2，开始 2，完成 5，周转 3；作业2：提交 7，开始 7，完成 13，周转 6；作业4：提交 9，开始 13，完成 14，周转 5；作业3：提交 8，开始 14，完成 16，周转 8。\nCPU 空闲时段：0～2、5～7。平均周转时间 = (3+6+5+8)/4 = 5.50 分钟。",
    analysis: "非抢占式短作业优先每次只能从已到达（且尚未完成）的作业中选运行时间最短者；作业 4 提交时 CPU 正忙，须等作业 2 完成后才轮到它，不能凭空抢跑到最前面。",
    difficulty: 3
  },
  {
    id: "os-s15", kp: "OS·同步互斥与信号量", type: "calc",
    stem: "【综合分析】输入进程不断从磁盘读入记录存入缓冲区（缓冲区大小正好等于两条磁盘记录），计算进程不断从缓冲区取数据进行计算，要求同步：输入进程不能向满缓冲区存记录，计算进程不能从空缓冲区取数据。用 P、V 原语描述 Input 与 Calculate 的合作：\n（1）信号量 empty（缓冲区是否有空间）与 full（缓冲区是否放入数据）的初值各为多少？\n（2）将适当的 P、V 原语填入：Input：读磁盘记录；①；存入缓冲区；②。Calculate：③；取出记录；④；进行计算。",
    options: null,
    answer: "（1）资源信号量 empty=2（缓冲区初始有 2 个空位），同步信号量 full=0（初始缓冲区无数据）。\n（2）Input：① P(empty)；② V(full)。Calculate：③ P(full)；④ V(empty)。",
    analysis: "生产者-消费者问题（缓冲区容量 2）：P(empty) 申请空位、V(full) 通知有数据、P(full) 申请数据、V(empty) 通知有空位。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 补充题（PDF 全量扫描补齐，os-185~os-271） ==================== */
  {
    id: "os-185", kp: "OS·操作系统类型与特征", type: "single",
    stem: "一般用户更喜欢使用的系统是？",
    options: ["手工操作", "单道批处理", "多道批处理", "多用户分时系统"],
    answer: [3],
    analysis: "多用户分时系统支持交互操作、响应及时，是一般用户最喜欢使用的系统。",
    difficulty: 1
  },
  {
    id: "os-186", kp: "OS·操作系统概述", type: "single",
    stem: "与计算机硬件关系最密切的软件是？",
    options: ["编译程序", "数据库管理程序", "游戏程序", "操作系统"],
    answer: [3],
    analysis: "操作系统是紧贴硬件的第一层软件，直接控制和管理计算机硬件资源。",
    difficulty: 1
  },
  {
    id: "os-187", kp: "OS·操作系统概述", type: "single",
    stem: "现代 OS 具有并发性和共享性，是由（　）的引入而导致的。",
    options: ["单道程序", "磁盘", "对象", "多道程序"],
    answer: [3],
    analysis: "多道程序设计使多个程序并发执行、共享系统资源，由此带来并发性与共享性两个基本特征。",
    difficulty: 1
  },
  {
    id: "os-188", kp: "OS·操作系统概述", type: "single",
    stem: "早期的 OS 主要追求的是？",
    options: ["系统的效率", "用户的方便性", "可移植", "可扩充性"],
    answer: [0],
    analysis: "早期 OS 以提高资源利用率和系统处理效率为主要目标；随着发展才逐步重视用户使用的方便性。",
    difficulty: 1
  },
  {
    id: "os-189", kp: "OS·操作系统概述", type: "single",
    stem: "没有了（　），计算机系统就启动不起来了。",
    options: ["编译器", "DBMS（数据库管理系统）", "OS（操作系统）", "浏览器"],
    answer: [2],
    analysis: "操作系统是计算机系统启动运行的基础软件，没有 OS 计算机无法工作。",
    difficulty: 1
  },
  {
    id: "os-190", kp: "OS·操作系统概述", type: "single",
    stem: "单处理机计算机系统中，（　）是并行操作的。",
    options: ["处理机操作和通道操作", "程序与程序", "主程序与子程序", "用户程序与操作系统程序"],
    answer: [0],
    analysis: "单处理机中程序之间只能并发（宏观并行、微观串行）；处理机与通道分别执行计算与 I/O 操作，可以真正并行。",
    difficulty: 2
  },
  {
    id: "os-191", kp: "OS·操作系统概述", type: "single",
    stem: "OS 的不确定性是指？",
    options: ["程序的运行结果不确定", "程序的运行次序不确定", "程序多次运行的时间不确定", "以上三项都是"],
    answer: [3],
    analysis: "不确定性（异步性）：并发进程的运行次序、执行时间等受系统环境影响而不可预知，原卷答案含运行结果、次序、时间三方面。",
    difficulty: 2
  },
  {
    id: "os-192", kp: "OS·操作系统概述", type: "single",
    stem: "下面哪一个不是程序并发系统内执行的特点？",
    options: ["程序执行的间断性", "相互通信的可能性", "产生死锁的必然性", "资源分配的动态性"],
    answer: [2],
    analysis: "并发执行的特点包括间断性、相互通信、资源动态分配等；死锁只是可能发生，并非并发的必然结果。",
    difficulty: 2
  },
  {
    id: "os-193", kp: "OS·进程概念与控制", type: "single",
    stem: "Unix 操作系统的进程控制块中常驻内存的是？",
    options: ["proc 结构", "proc 结构和核心栈", "ppda 区", "proc 结构和 user 结构"],
    answer: [0],
    analysis: "UNIX 系统中 proc 结构常驻内存，user 结构（含 ppda 区）可以换出到外存，以节省内存。",
    difficulty: 3
  },
  {
    id: "os-194", kp: "OS·进程概念与控制", type: "single",
    stem: "为使进程由活动就绪变为静止就绪，应利用（　）原语？",
    options: ["Suspend", "Active", "Block", "Wakeup"],
    answer: [0],
    analysis: "Suspend（挂起）原语将活动就绪转为静止就绪；Active（激活）原语作用相反；Block 使运行转为阻塞；Wakeup 唤醒阻塞进程。",
    difficulty: 2
  },
  {
    id: "os-195", kp: "OS·操作系统类型与特征", type: "single",
    stem: "（　）不是分时系统的基本特征。",
    options: ["同时性", "独立性", "实时性", "交互性"],
    answer: [2],
    analysis: "分时系统的基本特征：同时性（多路性）、独立性、交互性、及时性；实时性是实时系统的特征。",
    difficulty: 1
  },
  {
    id: "os-196", kp: "OS·操作系统类型与特征", type: "single",
    stem: "世界上第一个操作系统是？",
    options: ["分时系统", "单道批处理系统", "多道批处理系统", "实时系统"],
    answer: [1],
    analysis: "最早的操作系统是单道批处理系统，之后才发展出多道批处理、分时、实时等系统。",
    difficulty: 1
  },
  {
    id: "os-197", kp: "OS·操作系统类型与特征", type: "single",
    stem: "批处理操作系统提高了计算机的工作效率，但？",
    options: ["系统吞吐量小", "在作业执行时用户不能直接干预", "系统资源利用率不高", "不具备并行性"],
    answer: [1],
    analysis: "批处理系统作业一旦提交即由系统自动执行，用户不能交互干预，这是它失去交互性的主要缺点。",
    difficulty: 1
  },
  {
    id: "os-198", kp: "OS·操作系统概述", type: "single",
    stem: "现代操作系统的两个基本特征是（　）和资源共享。",
    options: ["多道程序设计", "中断处理", "程序的并发执行", "实现分时与实时处理"],
    answer: [2],
    analysis: "现代操作系统的两个基本特征：程序的并发执行与资源共享。",
    difficulty: 1
  },
  {
    id: "os-199", kp: "OS·操作系统概述", type: "single",
    stem: "从总体上说，采用多道程序设计技术可以（　）单位时间的算题量，但对每一个算题，从算题开始到全部完成所需的时间比单道执行所需的时间可能要？",
    options: ["增加，减少", "增加，延长", "减少，延长", "减少，减少"],
    answer: [1],
    analysis: "多道程序并行工作提高了系统吞吐量（单位时间算题量增加），但单个算题因与其他程序共享 CPU 等资源，完成时间可能延长。",
    difficulty: 2
  },
  {
    id: "os-200", kp: "OS·操作系统类型与特征", type: "single",
    stem: "下列四个操作系统中，是分时系统的为？",
    options: ["MS-DOS", "WINDOWS 98", "UNIX", "OS/2 系统"],
    answer: [2],
    analysis: "UNIX 是典型的分时操作系统；MS-DOS、WINDOWS 98 属于个人机（微机）操作系统。",
    difficulty: 1
  },
  {
    id: "os-201", kp: "OS·操作系统类型与特征", type: "single",
    stem: "批处理系统的主要缺点是？",
    options: ["CPU 的利用率不高", "失去了交互性", "不具备并行性", "以上都不是"],
    answer: [1],
    analysis: "批处理系统作业自动成批处理，用户不能与作业交互，主要缺点是失去了交互性。",
    difficulty: 1
  },
  {
    id: "os-202", kp: "OS·操作系统类型与特征", type: "single",
    stem: "（　）操作系统是工作站上的主流系统。",
    options: ["DOS", "UNIX", "VMS", "WINDOWS"],
    answer: [3],
    analysis: "原卷答案为 WINDOWS：工作站（PC 类）上的主流操作系统是 WINDOWS（本题依原卷标注）。",
    difficulty: 1
  },
  {
    id: "os-203", kp: "OS·操作系统类型与特征", type: "single",
    stem: "下列哪项不是分时操作系统的特点？",
    options: ["交互性", "多路性", "独占性", "自治性"],
    answer: [3],
    analysis: "分时操作系统的特点：交互性、多路性（同时性）、独占性、及时性；自治性不属于其特点。",
    difficulty: 1
  },
  {
    id: "os-204", kp: "OS·进程概念与控制", type: "single",
    stem: "进程所请求的一次打印输出结束后，将使进程状态从？",
    options: ["运行态变为就绪态", "运行态变为等待态", "就绪态变为运行态", "等待态变为就绪态"],
    answer: [3],
    analysis: "等待（阻塞）的进程，其等待的 I/O 事件完成后被唤醒，由等待态变为就绪态，重新参与调度。",
    difficulty: 1
  },
  {
    id: "os-205", kp: "OS·同步互斥与信号量", type: "single",
    stem: "共享变量是指（　）访问的变量。",
    options: ["只能被系统进程", "只能被多个进程互斥", "只能被用户进程", "可被多个进程"],
    answer: [3],
    analysis: "共享变量可被多个进程访问，正因如此才需要以互斥方式访问其临界区。",
    difficulty: 1
  },
  {
    id: "os-206", kp: "OS·处理机调度", type: "single",
    stem: "在单处理器的多进程系统中，进程什么时候占用处理器和能占用多长时间，取决于？",
    options: ["进程相应的程序段的长度", "进程总共需要运行时间多少", "进程调度策略和进程自身", "进程完成什么功能"],
    answer: [2],
    analysis: "进程占用处理器的时间与时长由系统调度策略和进程自身情况（如运行时间、优先级）共同决定。",
    difficulty: 2
  },
  {
    id: "os-207", kp: "OS·同步互斥与信号量", type: "single",
    stem: "若系统中有五个并发进程涉及某个相同的变量 A，则变量 A 的相关临界区是由（　）临界区构成。",
    options: ["2 个", "3 个", "4 个", "5 个"],
    answer: [3],
    analysis: "每个访问共享变量 A 的进程中访问该变量的程序段都是相关临界区，五个进程共有 5 个相关临界区。",
    difficulty: 2
  },
  {
    id: "os-208", kp: "OS·死锁", type: "single",
    stem: "在多进程的并发系统中，肯定不会因竞争（　）而产生死锁。",
    options: ["打印机", "磁带机", "磁盘", "CPU"],
    answer: [2],
    analysis: "CPU 是可剥夺资源，进程可被抢占 CPU 后重新调度，不会因竞争 CPU 而死锁；打印机、磁带机等不可剥夺资源竞争可能引发死锁。",
    difficulty: 2
  },
  {
    id: "os-209", kp: "OS·死锁", type: "single",
    stem: "通常不采用（　）方法来解除死锁。",
    options: ["终止一个死锁进程", "终止所有死锁进程", "从死锁进程处抢夺资源", "从非死锁进程处抢夺资源"],
    answer: [3],
    analysis: "解除死锁常采用撤销（终止）死锁进程或从死锁进程处强制剥夺资源；非死锁进程并未参与死锁，从其处抢夺资源无助于解除死锁。",
    difficulty: 2
  },
  {
    id: "os-210", kp: "OS·进程概念与控制", type: "single",
    stem: "当操作系统退出执行，让用户执行时，系统会？",
    options: ["继续保持管态", "继续保持目态", "从管态变为目态", "从目态变为管态"],
    answer: [2],
    analysis: "系统程序运行在管态（系统态），用户程序运行在目态（用户态）；OS 退出、用户程序接管 CPU 时，处理机由管态转向目态。",
    difficulty: 2
  },
  {
    id: "os-211", kp: "OS·操作系统概述", type: "single",
    stem: "下述（　）不属于多道程序运行的特征。",
    options: ["多道", "运行速度快", "宏观上并行", "实际上多道程序是穿插运行的"],
    answer: [1],
    analysis: "多道程序运行的特征：多道、宏观上并行、微观上串行（穿插运行）；运行速度快不是其特征，整体吞吐量提高但单个程序速度未必更快。",
    difficulty: 1
  },
  {
    id: "os-212", kp: "OS·操作系统概述", type: "single",
    stem: "引入多道程序的目的在于？",
    options: ["充分利用 CPU，减少 CPU 等待时间", "提高实时响应速度", "有利于代码共享，减少主、辅存信息交换量", "充分利用存储器"],
    answer: [0],
    analysis: "引入多道程序设计的根本目的：让 CPU 与 I/O 设备并行工作，充分利用 CPU、减少 CPU 空闲等待时间，提高系统效率。",
    difficulty: 1
  },
  {
    id: "os-213", kp: "OS·处理机调度", type: "single",
    stem: "为了对紧急进程或重要进程进行调度，调度算法应采用？",
    options: ["先进先出调度算法", "优先数法", "最短作业优先调度", "定时轮转法"],
    answer: [1],
    analysis: "优先数（优先级）调度算法按进程紧急程度赋予优先级，可保证紧急/重要进程优先获得处理机。",
    difficulty: 1
  },
  {
    id: "os-214", kp: "OS·进程概念与控制", type: "single",
    stem: "原语是？",
    options: ["一条机器指令", "若干条机器指令组成", "一条特定指令", "中途能打断的指令"],
    answer: [1],
    analysis: "原语由若干条机器指令组成，执行过程不可中断，是完成特定功能的原子操作。",
    difficulty: 1
  },
  {
    id: "os-215", kp: "OS·进程概念与控制", type: "single",
    stem: "竞争计算机系统资源的基本单位是？",
    options: ["进程", "作业", "程序", "过程"],
    answer: [0],
    analysis: "进程是资源分配（竞争资源）的基本单位；引入线程后，线程是调度分派的基本单位，但资源仍以进程为单位分配。",
    difficulty: 1
  },
  {
    id: "os-216", kp: "OS·进程概念与控制", type: "single",
    stem: "在操作系统中，可以并行工作的基本单位是？",
    options: ["作业", "程序", "进程", "过程"],
    answer: [2],
    analysis: "进程是可以并行工作（并发执行）的基本单位；静态的程序本身不能并行执行。",
    difficulty: 1
  },
  {
    id: "os-217", kp: "OS·进程概念与控制", type: "single",
    stem: "“线程”的概念是由（　）引入的。",
    options: ["虚拟机", "微内核方法", "进程的概念", "多处理机环境"],
    answer: [1],
    analysis: "线程的概念是随着微内核方法的提出与发展而引入的，用于降低进程切换开销、提高并发性。",
    difficulty: 2
  },
  {
    id: "os-218", kp: "OS·处理机调度", type: "single",
    stem: "作业甲需运行 3 分钟，已等待 6 分钟；作业乙需运行 4 分钟。若乙的响应比要严格大于甲，乙至少要等待（　）个整分钟。",
    options: ["7", "8", "9", "10"],
    answer: [2],
    analysis: "响应比 =（等待时间＋运行时间）/ 运行时间。甲的响应比 =（6＋3）/3 = 3；乙需（t＋4）/4 > 3，即 t > 8，故乙至少等待 9 分钟。",
    difficulty: 3
  },
  {
    id: "os-219", kp: "OS·进程概念与控制", type: "single",
    stem: "某进程在运行过程中需要等待从磁盘上读入数据，此时该进程的状态将？",
    options: ["从就绪变为运行", "从运行变为就绪", "从运行变为阻塞", "从阻塞变为就绪"],
    answer: [2],
    analysis: "进程请求 I/O（读磁盘）后须等待事件完成，状态由运行变为阻塞（等待）。",
    difficulty: 1
  },
  {
    id: "os-220", kp: "OS·内存分配与重定位", type: "single",
    stem: "外存上存放的数据？",
    options: ["CPU 可直接访问", "CPU 不可访问", "是高速缓冲器中的信息", "必须在访问前先装入内存"],
    answer: [3],
    analysis: "CPU 只能直接访问内存，外存上的数据必须先装入内存才能被 CPU 访问。",
    difficulty: 1
  },
  {
    id: "os-221", kp: "OS·内存分配与重定位", type: "single",
    stem: "支持程序浮动的地址转换机制是？",
    options: ["页式地址转换", "段式地址转换", "静态重定位", "动态重定位"],
    answer: [3],
    analysis: "动态重定位在程序执行过程中随时进行地址转换，程序可在内存中移动（浮动）而不影响运行正确性。",
    difficulty: 2
  },
  {
    id: "os-222", kp: "OS·内存分配与重定位", type: "single",
    stem: "可重定位内存的分区分配目的为？",
    options: ["解决碎片问题", "便于多作业共享内存", "回收空白区方便", "便于用户干预"],
    answer: [0],
    analysis: "可重定位分区分配通过拼接（紧凑）技术移动已分配分区，把分散的空闲区合并成大分区，目的是解决碎片（零头）问题。",
    difficulty: 1
  },
  {
    id: "os-223", kp: "OS·文件与目录", type: "single",
    stem: "树型目录结构的第一级称为目录树的？",
    options: ["分支节点", "根节点", "叶节点", "终节点"],
    answer: [1],
    analysis: "树型目录结构的第一级是根节点（根目录），向下分支形成各级子目录，文件位于叶节点位置。",
    difficulty: 1
  },
  {
    id: "os-224", kp: "OS·文件与目录", type: "single",
    stem: "索引式文件组织的一个主要优点是？",
    options: ["不需要链接指针", "能实现物理块的动态分配", "回收实现比较简单", "用户存取方便"],
    answer: [3],
    analysis: "索引式文件组织通过索引表按记录键快速定位记录的物理地址，用户存取方便是其主要优点。",
    difficulty: 2
  },
  {
    id: "os-225", kp: "OS·文件与目录", type: "single",
    stem: "通过存取控制机制来防止由（　）所造成的文件不安全性。",
    options: ["人为因素", "自然因素", "系统因素", "以上三者"],
    answer: [0],
    analysis: "存取控制机制（访问权限管理）用于防止人为因素造成的文件不安全；自然因素和系统因素靠备份、容错等手段防范。",
    difficulty: 2
  },
  {
    id: "os-226", kp: "OS·设备管理", type: "single",
    stem: "在设备分配方式中，动态分配？",
    options: ["在用户作业开始执行之前进行", "设备的使用效率低", "不符合设备分配的总原则", "有可能造成进程死锁"],
    answer: [3],
    analysis: "动态分配在进程执行过程中随时申请设备，使用效率高，但多个进程相互等待对方占用的设备时可能造成死锁。",
    difficulty: 2
  },
  {
    id: "os-227", kp: "OS·设备管理", type: "single",
    stem: "在设备管理中为了提高 I/O 速度和设备利用率，是通过（　）功能实现的。",
    options: ["设备分配", "缓冲管理", "设备独立性", "虚拟设备"],
    answer: [1],
    analysis: "缓冲管理通过设置 I/O 缓冲，缓和 CPU 与设备速度矛盾，提高 I/O 速度和设备利用率。",
    difficulty: 1
  },
  {
    id: "os-228", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "用户要在程序一级获得系统帮助，必须通过？",
    options: ["进程调度", "作业调度", "系统调用", "键盘命令"],
    answer: [2],
    analysis: "系统调用是操作系统提供给应用程序的编程接口，用户程序在程序一级只能通过系统调用请求系统服务。",
    difficulty: 1
  },
  {
    id: "os-229", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "键盘上 F1 的功能是？",
    options: ["显示当前程序或者 Windows 的帮助内容", "刷新显示器屏幕", "查找文件", "激活当前程序的菜单栏"],
    answer: [0],
    analysis: "F1 键的标准功能是显示当前程序或 Windows 的帮助内容（帮助键）。",
    difficulty: 1
  },
  {
    id: "os-230", kp: "OS·用户接口与Linux命令", type: "single",
    stem: "联机命令接口是？",
    options: ["分时系统中的接口", "批处理系统中的接口", "实时操作系统中的接口", "其他系统中的接口"],
    answer: [0],
    analysis: "联机（交互式）命令接口供用户逐条输入命令、系统即时响应，是分时系统的接口；脱机命令接口用于批处理系统。",
    difficulty: 1
  },
  {
    id: "os-231", kp: "OS·操作系统概述", type: "single",
    stem: "操作系统中用得最多的数据结构是？",
    options: ["堆栈", "队列", "表格", "树"],
    answer: [1],
    analysis: "操作系统中大量使用队列结构管理处于各种状态的进程、I/O 请求等（如就绪队列、等待队列），是使用最多的数据结构。",
    difficulty: 1
  },
  {
    id: "os-232", kp: "OS·内存分配与重定位", type: "blank",
    stem: "动态分区回收内存时可能出现下述情况，处理方法从下列方法中选择：\nA：为回收区建立一分区表项，填上分区的大小和始址；\nB：以 F1 分区的表项作为新表项且不做任何改变；\nC：以 F1 分区的表项作为新表项，修改新表项的大小；\nD：以 F2 分区的表项作为新表项，同时修改新表项的大小和始址；\nE：以 F2 分区的表项作为新表项，同时修改新表项的始址。\n（1）释放区与插入点前一分区 F1 相邻接，此时应【　】；（2）释放区与插入点的后一分区 F2 相邻接，此时应【　】；（3）释放区不与 F1 和 F2 相邻接，此时应【　】。（按顺序填写字母，用逗号分隔，如：C, D, A）",
    options: null,
    answer: ["C", "D", "A"],
    analysis: "前邻接：并入前一分区，只改 F1 表项大小（C）；后邻接：并入后一分区，用 F2 表项并修改大小和始址（D）；都不邻接：为回收区新建表项（A）。",
    difficulty: 3
  },
  {
    id: "os-233", kp: "OS·文件与目录", type: "blank",
    stem: "按逻辑结构可把文件分为【　】和【　】两类。（可选：A 读/写文件；B 只读文件；C 索引文件；D 链式文件；E 记录式文件；F 流式文件。按顺序填写名称）",
    options: null,
    answer: ["记录式文件", "流式文件"],
    analysis: "按逻辑结构文件分为记录式文件（由相关记录组成）和流式文件（无结构字符流）两类；只读/读写是按存取控制属性分类，索引/链式是物理结构。",
    difficulty: 1
  },
  {
    id: "os-234", kp: "OS·文件与目录", type: "blank",
    stem: "利用基本文件目录法实现文件共享，文件系统必须设置一个（1）【　】，每个用户都应具有一个（2）【　】。\n（1）可选：A 系统文件目录；B 主目录；C 基本文件目录；D 根目录。\n（2）可选：A 用户文件目录；B 符号目录；C 基本文件目录；D 当前目录。（按顺序填写字母，用逗号分隔）",
    options: null,
    answer: ["C", "A"],
    analysis: "基本文件目录（BFD）法：系统设置一个基本文件目录存放所有文件的物理结构等信息，每个用户各有一个用户文件目录（UFD）登记自己文件的符号名与 BFD 索引，实现文件共享。",
    difficulty: 2
  },
  {
    id: "os-235", kp: "OS·文件与目录", type: "blank",
    stem: "在存取文件时，如果是利用给定的记录键值对链表或线性表进行检索，以找到指定记录的物理地址，则上述文件分别称为（1）【　】或（2）【　】；如果可根据给定的记录键值直接获得指定记录的物理地址，则把这种文件称为（3）【　】。\n可选：A 顺序文件；B 串联文件；C 索引文件；D 直接文件。（按顺序填写字母，用逗号分隔）",
    options: null,
    answer: ["B", "C", "D"],
    analysis: "串联文件（链接文件）沿链接指针检索；索引文件通过索引表检索记录键；直接文件（散列文件）可由记录键直接计算得到物理地址。",
    difficulty: 3
  },
  {
    id: "os-236", kp: "OS·进程概念与控制", type: "judge",
    stem: "随着进程的撤消，程序也随之消亡。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "程序是静态的指令序列，没有生命周期；进程撤销后程序依然存在，还可再次被执行而创建新的进程。",
    difficulty: 1
  },
  {
    id: "os-237", kp: "OS·死锁", type: "judge",
    stem: "若系统的 RAG（资源分配图）不可完全化简，则可判定系统发生了死锁。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "死锁定理：系统处于死锁状态的充分条件是资源分配图不可完全化简，因此不可完全化简即可判定死锁存在。",
    difficulty: 2
  },
  {
    id: "os-238", kp: "OS·死锁", type: "judge",
    stem: "破坏“互斥条件”是预防死锁的手段之一。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "互斥条件由资源固有特性决定（如打印机天然互斥），一般无法破坏，死锁预防通常针对请求和保持、不剥夺、循环等待三个条件（SPOOLing 把独占设备改造成共享属于特例）。",
    difficulty: 2
  },
  {
    id: "os-239", kp: "OS·设备管理", type: "judge",
    stem: "采用双缓冲时，CPU 可处理一个缓冲区的数据，设备同时向另一个缓冲区写入数据。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "双缓冲使设备向一个缓冲区写入与 CPU 从另一个缓冲区取出处理并行进行，提高了 CPU 与设备的工作并行程度。",
    difficulty: 1
  },
  {
    id: "os-240", kp: "OS·内存分配与重定位", type: "judge",
    stem: "采用动态重定位技术的系统，目标程序可以不经任何改动，而装入物理内存。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "动态重定位由硬件地址变换机构在执行时完成逻辑地址到物理地址的转换，目标程序可原样装入内存任意位置，便于程序浮动。",
    difficulty: 1
  },
  {
    id: "os-241", kp: "OS·处理机调度", type: "judge",
    stem: "一个可执行文件仅存放在磁盘上，尚未启动，系统也必须给该文件分配 CPU 时间片。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "CPU 只分配给已装入内存、处于就绪状态的进程；仅在磁盘上的可执行文件尚未成为进程，不参与调度。",
    difficulty: 1
  },
  {
    id: "os-242", kp: "OS·设备管理", type: "judge",
    stem: "双缓冲技术可以完全解决设备之间的速度差异问题，实现数据的连续处理。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "双缓冲只能减少等待时间、提高并行程度，若生产者与消费者速度差异过大，仍可能出现等待，不能完全解决速度差异问题。",
    difficulty: 1
  },
  {
    id: "os-243", kp: "OS·操作系统类型与特征", type: "judge",
    stem: "多用户操作系统一定是具有多道功能的操作系统。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多用户系统须同时为多个用户作业服务，必然具备多道程序并行处理的功能。",
    difficulty: 1
  },
  {
    id: "os-244", kp: "OS·文件与目录", type: "judge",
    stem: "文件访问控制中，采用“口令”保护方式能够提供非常精细的权限管理，例如可以为不同用户分别设置读、写、执行等不同权限。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "口令保护通常只提供一个全局口令，知道口令的用户拥有相同（通常是全部）权限，无法按用户身份精细控制；精细权限控制需要访问控制表（ACL）等机制。",
    difficulty: 2
  },
  {
    id: "os-245", kp: "OS·进程概念与控制", type: "judge",
    stem: "程序在运行时需要很多系统资源，如内存、文件、设备等，因此操作系统以程序为单位分配系统资源。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "操作系统以进程（而非程序）为单位分配系统资源和执行处理机调度；程序是静态的，只有加载成进程才能获得资源运行。",
    difficulty: 1
  },
  {
    id: "os-246", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "进程的互斥和同步总是因相互制约而同时引起。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "互斥与同步不总是同时引起，有时进程间只有同步关系或只有互斥关系。",
    difficulty: 1
  },
  {
    id: "os-247", kp: "OS·死锁", type: "judge",
    stem: "死锁是指因相互竞争资源使得系统中有多个阻塞进程的情况。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "死锁指多个进程因竞争资源且推进顺序不当而互相等待、都无法推进的状态，仅有多个阻塞进程不等于死锁，关键在于相互等待且无外力无法推进。",
    difficulty: 2
  },
  {
    id: "os-248", kp: "OS·进程概念与控制", type: "judge",
    stem: "进程的相对速度不能由自己来控制。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "并发进程的相对推进速度受系统调度和其他进程的制约，进程自身无法预知和控制（异步性）。",
    difficulty: 1
  },
  {
    id: "os-249", kp: "OS·进程概念与控制", type: "judge",
    stem: "一般地，进程由 PCB 和其执行的程序、数据所组成。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "进程实体由进程控制块（PCB）、程序段和数据段三部分组成。",
    difficulty: 1
  },
  {
    id: "os-250", kp: "OS·设备管理", type: "judge",
    stem: "在缓冲池管理中，空白缓冲区仅用于输入操作，已装满数据的缓冲区仅用于输出操作。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "缓冲池中的缓冲区由系统统一管理，可动态地用于输入或输出操作，并非固定用途。",
    difficulty: 2
  },
  {
    id: "os-251", kp: "OS·死锁", type: "judge",
    stem: "若系统中并发运行的进程和资源之间满足互斥使用、保持和等待、非剥夺性和循环等待，则可判定系统中发生了死锁。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "四个必要条件同时满足只能说明系统可能发生死锁，并非必然发生；判定死锁还需要资源分配图不可完全化简等进一步检测。",
    difficulty: 2
  },
  {
    id: "os-252", kp: "OS·设备管理", type: "judge",
    stem: "缓冲区的作用仅仅是匹配 CPU 与 I/O 设备的速度差异。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "缓冲区除匹配速度差异外，还能减少中断频率、提高 CPU 与设备间的并行性、减少对 CPU 的打扰等。",
    difficulty: 1
  },
  {
    id: "os-253", kp: "OS·内存分配与重定位", type: "judge",
    stem: "利用交换技术扩充内存时，设计时必须考虑的问题是：如何减少信息交换量，降低交换所用的时间。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "交换（对换）技术以内外存之间的信息交换扩充内存，交换信息量越大、时间越长，系统开销越大，因此必须设法减少交换量、降低交换时间。",
    difficulty: 1
  },
  {
    id: "os-254", kp: "OS·用户接口与Linux命令", type: "judge",
    stem: "rmdir 命令用于删除指定的子目录文件，但不能删除普通文件；可用于删除当前目录，但不能删除根目录；它可同时删除多个目录。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "rmdir 用于删除指定的子目录文件，但不能删除普通文件，且一次只能删除一个空目录（其中仅含 . 与 .. 两个目录项），不能删除根目录和当前目录。",
    difficulty: 2
  },
  {
    id: "os-255", kp: "OS·操作系统类型与特征", type: "judge",
    stem: "多用户操作系统离开了多终端硬件支持无法使用。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多用户操作系统需要多个终端供多个用户同时交互使用，离开多终端硬件支持便无法发挥多用户功能。",
    difficulty: 1
  },
  {
    id: "os-256", kp: "OS·用户接口与Linux命令", type: "judge",
    stem: "PC 机一个逻辑驱动器号能管理两个以上物理硬盘。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "通过卷管理（如磁盘阵列/卷集）技术，一个逻辑驱动器号可以跨越并管理两个以上物理硬盘。",
    difficulty: 2
  },
  {
    id: "os-257", kp: "OS·文件与目录", type: "judge",
    stem: "在同一目录下，只要内容不同，就可以建立两个名称完全相同的普通文件。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "同一目录下文件名必须唯一，不允许建立同名文件（无论内容是否相同）；不同的目录下可以有同名文件。",
    difficulty: 1
  },
  {
    id: "os-258", kp: "OS·文件与目录", type: "judge",
    stem: "通过让不同用户的目录项指向同一个文件控制块（FCB）或索引节点（inode），可以实现文件的硬链接共享。此时，只有当所有链接都被删除时，文件的物理空间才会被回收。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "硬链接共享的是同一个 inode，inode 中维护链接计数，每删除一个链接计数减 1，仅当计数为 0 时文件数据块才被真正释放。",
    difficulty: 2
  },
  {
    id: "os-259", kp: "OS·设备管理", type: "judge",
    stem: "设备独立性（或无关性）是指能独立实现设备共享的一种特性。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "设备独立性指应用程序独立于具体使用的物理设备：用户以逻辑设备名申请设备，系统分配任意一台空闲的同类物理设备，更换设备无需修改程序。",
    difficulty: 2
  },
  {
    id: "os-260", kp: "OS·虚拟存储与页面置换", type: "judge",
    stem: "两种页面置换方案的缺页次数相同，外存读写次数也一定相同。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "缺页次数相同不等于被置换的页面相同，不同置换方案淘汰的页面可能不同，被淘汰页是否需要写回外存也不同，因此外存读写次数不一定相同。",
    difficulty: 2
  },
  {
    id: "os-261", kp: "OS·操作系统概述", type: "judge",
    stem: "操作系统“生成”是可以按用户要求任意装配成各种应用核心。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "操作系统生成是在统一的系统核心基础上，按用户需要装配相应的功能模块和应用程序，而不是任意装配成各种应用核心。",
    difficulty: 2
  },
  {
    id: "os-262", kp: "OS·处理机调度", type: "judge",
    stem: "等待事件尚未发生时，调度程序可以直接从阻塞队列选出该进程继续执行。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "阻塞进程必须等待事件发生后由唤醒原语转入就绪队列，才能参与处理机调度，不能直接从阻塞队列中调度执行。",
    difficulty: 1
  },
  {
    id: "os-263", kp: "OS·文件与目录", type: "judge",
    stem: "特殊文件是指其用途由用户特殊规定的文件。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "特殊文件（设备文件）指其用途由系统特殊规定的文件，例如把 I/O 设备当作文件来处理。",
    difficulty: 1
  },
  {
    id: "os-264", kp: "OS·操作系统类型与特征", type: "judge",
    stem: "一般的分时操作系统无法作实时控制用。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "分时系统的响应时间以人能接受的秒级为标准，无法满足实时控制对严格时限的要求，因此一般不能用作实时控制。",
    difficulty: 1
  },
  {
    id: "os-265", kp: "OS·死锁", type: "judge",
    stem: "产生死锁的根本原因是供使用的资源数少于需求资源的进程数。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "原卷答案为“对”：可供使用的资源数少于需求资源的进程数是产生死锁的根本原因，通常与进程推进顺序不当共同起作用。",
    difficulty: 2
  },
  {
    id: "os-266", kp: "OS·操作系统类型与特征", type: "judge",
    stem: "分布式系统具有高可靠性和健壮性，就是因为采用了冗余技术。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "分布式系统通过节点、数据、功能等冗余配置，使部分节点故障时系统仍能继续工作，从而获得高可靠性和健壮性。",
    difficulty: 1
  },
  {
    id: "os-267", kp: "OS·设备管理", type: "judge",
    stem: "循环缓冲区的读写指针相遇时，一定表示缓冲区已满或已空。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "循环缓冲通过读写指针的相对位置判断空满状态：两指针相遇时要么缓冲区已空（读追上写）要么已满（写追上读）。",
    difficulty: 2
  },
  {
    id: "os-268", kp: "OS·设备管理", type: "judge",
    stem: "采用设备独立性后，更换同类物理设备必须让所有应用程序改用新的物理设备编号。",
    options: ["正确", "错误"],
    answer: [1],
    analysis: "设备独立性的意义正在于此：应用程序使用逻辑设备名，更换同类物理设备时只需由系统改变逻辑设备与物理设备的映射，应用程序无需修改。",
    difficulty: 2
  },
  {
    id: "os-269", kp: "OS·设备管理", type: "judge",
    stem: "缓冲区的引入必然会导致数据的一致性问题，因此需要额外的同步机制。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "多个进程通过共享缓冲区交换数据，读写时序不一致会破坏数据一致性，需要信号量等同步机制保证正确访问。",
    difficulty: 2
  },
  {
    id: "os-270", kp: "OS·设备管理", type: "judge",
    stem: "固态硬盘（SSD）由于没有机械寻道时间，且其内部磨损均衡算法会自动管理数据位置，因此基于 SSD 的文件系统完全不需要考虑“磁盘碎片整理”问题。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "传统碎片整理主要为减少机械寻道时间；SSD 随机访问极快且有磨损均衡算法主动搬移数据，碎片对性能影响微乎其微，碎片整理反而增加写入损耗寿命。",
    difficulty: 2
  },
  {
    id: "os-271", kp: "OS·同步互斥与信号量", type: "judge",
    stem: "作业同步面向用户，而进程同步面向计算机内部资源管理控制。",
    options: ["正确", "错误"],
    answer: [0],
    analysis: "原卷答案为“对”：作业同步面向用户作业的推进配合，进程同步面向计算机内部资源管理与控制层面的进程协调。",
    difficulty: 2
  },

  /* ==================== 操作系统 · 题型扩充（多选 / 填空，os-272~os-287） ==================== */
  {
    id: "os-272", kp: "OS·操作系统概述", type: "multiple",
    stem: "操作系统的基本特征包括下列哪些？",
    options: ["并发性", "共享性", "确定性", "异步性"],
    answer: [0, 1, 3],
    analysis: "操作系统具有并发、共享、虚拟、异步四大基本特征；程序在单道系统中运行才具有确定性，并发执行下结果不可再现，故“确定性”不是基本特征。",
    difficulty: 1
  },
  {
    id: "os-273", kp: "OS·进程概念与控制", type: "multiple",
    stem: "进程的三种基本状态包括下列哪些？",
    options: ["就绪状态", "执行状态", "阻塞状态", "静止状态"],
    answer: [0, 1, 2],
    analysis: "进程的三种基本状态是就绪、执行（运行）、阻塞（等待）；“静止”不是进程的基本状态（挂起属于引入挂起原语后的扩展状态）。",
    difficulty: 1
  },
  {
    id: "os-274", kp: "OS·进程概念与控制", type: "multiple",
    stem: "关于进程与程序的关系，下列说法正确的有哪些？",
    options: ["进程是动态的，程序是静态的", "进程有生命周期，程序可以长期保存", "程序是进程的静态文本，是进程运行的依据", "一个程序只能对应一个进程"],
    answer: [0, 1, 2],
    analysis: "进程是程序的一次执行过程，具有动态性、生命周期；程序是静态文本。一个程序可以对应多个进程（如多个用户同时运行同一编辑器），故 D 错误。",
    difficulty: 2
  },
  {
    id: "os-275", kp: "OS·死锁", type: "multiple",
    stem: "产生死锁的四个必要条件包括下列哪些？",
    options: ["互斥条件", "请求和保持条件", "不剥夺条件", "环路等待条件"],
    answer: [0, 1, 2, 3],
    analysis: "死锁的四个必要条件：互斥、请求和保持、不剥夺、环路等待。破坏其中任意一个即可预防死锁（如有序资源分配法破坏环路等待条件）。",
    difficulty: 1
  },

  /* ==================== 操作系统 · 简答题（os-j01~j10） ==================== */
  {
    id: "os-j01", kp: "OS·操作系统类型与特征", type: "short",
    stem: "简述操作系统的四个基本特征，并分别作简要解释。",
    options: null,
    answer: "① 并发性：宏观上同一时间多个进程（事件）同时推进，微观上 CPU 轮换执行，并发与共享互为存在条件；\n② 共享性：系统中的资源可供内存中多个并发执行的进程共同使用，分为互斥共享（如打印机）和同时访问（如磁盘）两种方式；\n③ 虚拟性：通过某种技术把一个物理实体变为若干逻辑对应物，如虚拟处理器（分时复用）、虚拟存储器（请求调入与置换）、虚拟设备（SPOOLing）；\n④ 异步性：进程以不可预知的速度向前推进，走走停停，但只要运行环境相同，结果应可再现。",
    analysis: "答题要点：并发、共享、虚拟、异步四特征，各配一句解释；并发与共享是相互依存的最基本特征。",
    difficulty: 1
  },
  {
    id: "os-j02", kp: "OS·进程概念与控制", type: "short",
    stem: "简述进程与程序的区别，并说明进程的三种基本状态及状态之间的转换方向。",
    options: null,
    answer: "区别：\n① 程序是静态的指令集合（存于磁盘的文件），进程是程序的一次动态执行过程，有生命周期；\n② 一个程序可对应多个进程（多次并发执行），一个进程也可执行多个程序；\n③ 进程是资源分配和调度的独立单位，具有并发性、动态性、独立性、异步性。\n三种基本状态及转换：\n① 就绪态：已具备运行条件，等待获得 CPU；就绪→运行（被调度选中）；\n② 运行态：正在 CPU 上执行；运行→就绪（时间片用完或被更高优先级抢占）；运行→阻塞（等待 I/O 或资源）；\n③ 阻塞态（等待态）：因等待某事件而暂停执行，即使 CPU 空闲也不能运行；阻塞→就绪（等待的事件发生）。阻塞态不能直接转换为运行态。",
    analysis: "答题要点：静态与动态、一对一与一对多、是否调度单位；三状态转换中「阻塞不能直接到运行」是常见考点。",
    difficulty: 2
  },
  {
    id: "os-j03", kp: "OS·同步互斥与信号量", type: "short",
    stem: "什么是临界资源与临界区？简述进程同步与互斥的含义及两者之间的关系。",
    options: null,
    answer: "临界资源：一次仅允许一个进程使用的资源，如打印机、共享变量等。\n临界区：每个进程中访问临界资源的那段代码。进入临界区必须遵循空闲让进、忙则等待、有限等待、让权等待四条准则。\n互斥：多个进程因争夺临界资源而互相排斥地执行各自的临界区，各进程之间没有逻辑依赖，只是竞争关系；\n同步：多个协作进程因合作完成同一任务而按一定的先后次序推进（如 A 进程的输出是 B 进程的输入，必须先 A 后 B）。\n关系：两者都涉及多进程的相互制约，互斥可看作一种特殊的同步（对资源使用次序的同步），实现上通常都用 P、V 信号量机制。",
    analysis: "答题要点：临界资源一次一个进程使用；临界区是访问它的代码段；互斥是竞争、同步是协作，互斥是特殊的同步。",
    difficulty: 2
  },
  {
    id: "os-j04", kp: "OS·处理机调度", type: "short",
    stem: "简述高级调度、中级调度、低级调度的含义，并比较先来先服务（FCFS）与短作业优先（SJF）调度算法的优缺点。",
    options: null,
    answer: "三级调度：\n① 高级调度（作业调度）：从外存后备队列中选作业调入内存、创建进程；\n② 中级调度（内存调度）：在内存与外存间交换挂起进程，提高内存利用率；\n③ 低级调度（进程调度）：从就绪队列中选进程分配 CPU，是最基本的调度。\nFCFS：先到达者先服务。优点：公平、实现简单、不会饥饿；缺点：不利于短作业，短作业排队时间相对过长，平均周转时间大。\nSJF：优先调度运行时间最短的作业。优点：平均等待时间和平均周转时间最优；缺点：对长作业不利，可能产生「饥饿」（长作业长期得不到调度）；运行时间依赖估计，难以准确。",
    analysis: "答题要点：作业调度/内存调度/进程调度的对象层次；FCFS 公平但利长抑短，SJF 周转最优但会饥饿。",
    difficulty: 2
  },
  {
    id: "os-j05", kp: "OS·死锁", type: "short",
    stem: "什么是死锁？简述产生死锁的四个必要条件，以及死锁预防与死锁避免的区别。",
    options: null,
    answer: "死锁：多个进程因竞争资源而互相等待，若无外力干预这些进程都无法再向前推进的状态。\n四个必要条件：\n① 互斥：资源一次只能被一个进程占用；\n② 请求和保持：进程已占有资源又提出新的资源请求而被阻塞；\n③ 不剥夺：进程已获得的资源在未使用完前不能被强行剥夺；\n④ 环路等待：存在进程—资源的环形等待链。\n区别：死锁预防是通过静态设计破坏四个必要条件之一（如一次性申请全部资源破坏请求和保持、有序资源分配破坏环路等待），从根源上防止死锁发生，但资源利用率低；死锁避免（如银行家算法）不破坏必要条件，而是在进程动态申请资源时计算系统状态，仅当确认分配后系统仍处于安全状态才分配，策略更灵活。",
    analysis: "答题要点：互相等待无法推进；四条件缺一不可；预防是静态破坏条件、避免是动态判断安全状态（银行家算法）。",
    difficulty: 2
  },
  {
    id: "os-j06", kp: "OS·内存分配与重定位", type: "short",
    stem: "简述静态重定位与动态重定位的区别，并说明分页存储管理与分段存储管理的主要不同。",
    options: null,
    answer: "重定位：把逻辑地址变换为物理地址的过程。\n① 静态重定位：作业装入内存时一次性完成地址变换，之后不能移动；要求分配连续内存，不便于共享，现已少用；\n② 动态重定位：装入时不变换，运行过程中借助重定位寄存器（基址寄存器）随时完成变换，允许作业在内存中移动（紧凑）、便于分配和共享。\n分页与分段的区别：\n① 分页是信息的物理划分，按固定大小（由硬件决定）把地址空间分成页，页是机械划分、无逻辑意义；分段是信息的逻辑划分，按程序内在逻辑把地址空间分成段（代码段、数据段等），段大小不固定；\n② 分页的地址空间是一维线性（一个地址即可定位），分段的地址空间是二维（段号＋段内位移）；\n③ 分页不利于共享与保护，分段更便于实现段的共享与保护；\n④ 分页会产生内部碎片，分段产生外部碎片。",
    analysis: "答题要点：装入时一次变换 vs 运行时借基址寄存器变换；分页物理划分一维地址、分段逻辑划分二维地址，碎片类型不同。",
    difficulty: 2
  },
  {
    id: "os-j07", kp: "OS·虚拟存储与页面置换", type: "short",
    stem: "什么是虚拟存储器？它依据什么原理实现？简述缺页中断的处理过程。",
    options: null,
    answer: "虚拟存储器：基于局部性原理，采用请求调入功能和置换功能，把作业的一部分调入内存即可运行，从逻辑上对内存容量进行扩充的一种存储系统，其容量由外存与内存之和决定，使小内存能运行大作业。\n依据原理：程序的局部性原理——时间局部性（刚被访问过的内容不久后会再次被访问）与空间局部性（被访问单元附近的内容很快会被访问），因此只需装入部分页面即可开始运行。\n缺页中断处理过程：① 执行指令时发现所访问页面不在内存（页表状态位为 0），产生缺页中断；② 由缺页中断处理程序从外存找到该页；③ 内存有空闲块则直接装入并修改页表；④ 若无空闲块，按置换算法（如 OPT、FIFO、LRU）淘汰一页——被淘汰页若被修改过则先写回外存——再装入缺页；⑤ 修改页表状态位后重新执行被中断的指令。",
    analysis: "答题要点：局部性原理+请求调入/置换实现逻辑扩充；缺页中断→查外存→有空块装入/无空块先置换→改页表→重执行指令。",
    difficulty: 2
  },
  {
    id: "os-j08", kp: "OS·文件与目录", type: "short",
    stem: "简述文件的逻辑结构与物理结构的概念及常见形式，并说明目录在文件管理中的作用。",
    options: null,
    answer: "逻辑结构：用户看到的文件组织形式，与存储介质无关，常见形式有两种——① 流式文件（无结构文件）：文件为字符/字节序列，按字节访问，UNIX 类系统多用；② 记录式文件（有结构文件）：文件由若干定长或不定长记录组成，按记录访问。\n物理结构：文件在存储介质上的存放方式，常见形式有——① 连续（顺序）分配：占用连续盘块，支持随机存取但难扩展、易产生外部碎片；② 链接分配：盘块用链接指针串联，易扩展但只适合顺序存取；③ 索引分配：为每个文件建索引表，既支持随机访问又易扩展。\n目录的作用：实现「按名存取」——目录项中记录文件名与文件控制块（FCB，含文件物理位置、大小、属性等）的对应关系；通过目录检索把文件名转换为物理地址；目录还提供创建、删除、重命名、按名查找等管理功能，多级（树形）目录可解决文件重名问题并便于分类管理。",
    analysis: "答题要点：逻辑结构面向用户（流式/记录式），物理结构面向存储（连续/链接/索引）；目录实现按名存取与重名管理。",
    difficulty: 2
  },
  {
    id: "os-j09", kp: "OS·设备管理", type: "short",
    stem: "按设备的共享属性可将设备分为哪几类？简述 SPOOLing 技术的组成与作用。",
    options: null,
    answer: "按共享属性分类：\n① 独占设备：一段时间内只允许一个进程独占使用，如打印机；\n② 共享设备：可同时（交替）供多个进程使用，如磁盘；\n③ 虚拟设备：通过虚拟技术把独占设备改造为可共享的逻辑设备。\nSPOOLing（假脱机）技术：用软件方式把一台独占的慢速设备改造成共享的虚拟设备。组成包括：输入井/输出井（磁盘上的缓冲区域）、输入/输出缓冲区、输入/输出进程、井管理程序。\n作用：以打印机为例，用户进程的打印请求先排入输出井排队，由输出进程逐个驱动打印机输出；进程不必等待打印完成即可继续运行，使一台打印机表面上看能同时为多个用户服务，提高了设备与 CPU 的利用率。",
    analysis: "答题要点：独占/共享/虚拟三类；SPOOLing 核心是井（磁盘缓冲）+外围控制进程，把独占设备虚拟化为共享设备。",
    difficulty: 2
  },
  {
    id: "os-j10", kp: "OS·用户接口与Linux命令", type: "short",
    stem: "操作系统为用户提供了哪几种类型的接口？各适用于什么场合？",
    options: null,
    answer: "四类接口：\n① 命令接口（字符命令行，如 Shell）：用户通过键盘输入命令与系统交互，分为联机命令接口（交互式，一条命令一个结果）与脱机命令接口（批处理命令脚本），适合系统管理与自动化操作；\n② 图形用户接口（GUI）：以窗口、图标、菜单、按钮等图形元素呈现，用户通过点击操作计算机，直观易学，适合普通用户；\n③ 程序接口（系统调用）：由一组系统调用组成，供程序员在程序中请求操作系统服务（如进程控制、文件读写、内存申请），是程序与操作系统的唯一接口；\n④ 此外 UNIX/Linux 还提供命令行与图形界面并存的环境；API 库函数在系统调用之上为编程提供更方便的封装。",
    analysis: "答题要点：命令接口（联机/脱机）、图形接口、程序接口（系统调用）三类，各自适用对象为管理员/普通用户/程序员。",
    difficulty: 1
  },
  {
    id: "os-276", kp: "OS·处理机调度", type: "multiple",
    stem: "下列算法中，属于作业（高级）调度算法的有哪些？",
    options: ["先来先服务调度算法", "短作业优先调度算法", "高响应比优先调度算法", "时间片轮转调度算法"],
    answer: [0, 1, 2],
    analysis: "作业调度常用先来先服务、短作业优先、高响应比优先等算法；时间片轮转是进程（低级）调度算法，按时间片轮流执行就绪进程。",
    difficulty: 2
  },
  {
    id: "os-277", kp: "OS·虚拟存储与页面置换", type: "multiple",
    stem: "下列哪些属于常见的页面置换算法？",
    options: ["最佳置换算法（OPT）", "先进先出置换算法（FIFO）", "最近最久未使用置换算法（LRU）", "Clock 置换算法"],
    answer: [0, 1, 2, 3],
    analysis: "常见页面置换算法包括 OPT（理论最优、无法实现）、FIFO（可能出现 Belady 异常）、LRU（基于局部性原理）以及 Clock/NRU 等近似 LRU 算法。",
    difficulty: 1
  },
  {
    id: "os-278", kp: "OS·文件与目录", type: "multiple",
    stem: "文件的物理结构（物理组织形式）包括下列哪些？",
    options: ["连续（顺序）结构", "链接结构", "索引结构", "只读结构"],
    answer: [0, 1, 2],
    analysis: "文件物理结构分为连续（顺序）、链接、索引三类；“只读”是文件的存取控制属性，与物理组织形式无关。",
    difficulty: 1
  },
  {
    id: "os-279", kp: "OS·设备管理", type: "multiple",
    stem: "设备管理中用于设备分配的数据结构包括下列哪些？",
    options: ["设备控制表 DCT", "控制器控制表 COCT", "通道控制表 CHCT", "系统设备表 SDT"],
    answer: [0, 1, 2, 3],
    analysis: "设备分配依赖四张表：系统设备表 SDT（系统唯一）、设备控制表 DCT、控制器控制表 COCT、通道控制表 CHCT，逐级体现设备的从属关系。",
    difficulty: 2
  },
  {
    id: "os-280", kp: "OS·进程概念与控制", type: "blank",
    stem: "进程的三种基本状态是【　】、【　】和【　】。（按“就绪、运行、阻塞”的顺序作答）",
    options: null,
    answer: ["就绪", "运行", "阻塞"],
    analysis: "进程三基本状态：就绪（万事俱备只差 CPU）、运行（正占有 CPU 执行）、阻塞（等待某事件而暂停，即使 CPU 空闲也不能运行）。",
    difficulty: 1
  },
  {
    id: "os-281", kp: "OS·死锁", type: "blank",
    stem: "产生死锁的四个必要条件是【　】、【　】、【　】和【　】。（按“互斥、请求和保持、不剥夺、环路等待”的顺序作答）",
    options: null,
    answer: ["互斥", "请求和保持", "不剥夺", "环路等待"],
    analysis: "四个必要条件缺一不可：互斥（资源一次仅被一个进程使用）、请求和保持（占有并等待）、不剥夺（资源不能被强行抢占）、环路等待（形成进程—资源循环等待链）。",
    difficulty: 1
  },
  {
    id: "os-282", kp: "OS·操作系统类型与特征", type: "blank",
    stem: "分时系统的四个基本特征是【　】、【　】、【　】和【　】。（按“多路性、独立性、及时性、交互性”的顺序作答）",
    options: null,
    answer: ["多路性", "独立性", "及时性", "交互性"],
    analysis: "分时系统：多路性（多个用户共享一台主机）、独立性（各用户彼此独立操作互不干扰）、及时性（短时间内的响应）、交互性（人机对话式工作方式）。",
    difficulty: 1
  },
  {
    id: "os-283", kp: "OS·用户接口与Linux命令", type: "blank",
    stem: "在 Linux 终端中，查看当前目录下文件列表的命令是【　】（只写命令名）。",
    options: null,
    answer: ["ls"],
    analysis: "ls 用于列出目录内容（ls -l 长格式、ls -a 含隐藏文件）；命令区分大小写，须为小写。",
    difficulty: 1
  },
  {
    id: "os-284", kp: "OS·虚拟存储与页面置换", type: "blank",
    stem: "请求分页存储管理中，刚被置换出去的页面很快又要访问、系统频繁进行页面调换的现象称为【　】（又称“颠簸”）。",
    options: null,
    answer: ["抖动"],
    analysis: "抖动（Thrashing，又称颠簸）：页面置换过于频繁，CPU 大部分时间用于页面调度而非计算，主要原因通常是分配给进程的物理块太少或多道程序度过高。",
    difficulty: 2
  },
  {
    id: "os-285", kp: "OS·死锁", type: "blank",
    stem: "银行家算法中，进程尚需的资源量 Need = 【　】−【　】。（用英文缩写 Max、Allocation 表示）",
    options: null,
    answer: ["max", "allocation"],
    analysis: "Need = Max − Allocation，即最大需求量减去已分配量；安全性检测时用 Need 与 Work 比较，判断进程能否安全完成。",
    difficulty: 1
  },
  {
    id: "os-286", kp: "OS·虚拟存储与页面置换", type: "blank",
    stem: "请求分页系统中，进程要访问的页面不在内存时将产生【　】中断，由系统将所需页面调入内存。",
    options: null,
    answer: ["缺页"],
    analysis: "缺页中断：访问的页面不在内存（页表状态位为 0）时产生，由缺页中断处理程序负责调页，必要时先按置换算法淘汰一页。",
    difficulty: 1
  },
  {
    id: "os-287", kp: "OS·设备管理", type: "blank",
    stem: "磁盘访问时间由【　】时间、【　】时间和【　】时间三部分组成。（按“寻道、旋转延迟、传输”的顺序作答）",
    options: null,
    answer: ["寻道", "旋转延迟", "传输"],
    analysis: "磁盘访问时间 = 寻道时间（磁头移动到目标磁道）+ 旋转延迟（目标扇区转到磁头下）+ 传输时间（读写数据）；其中寻道时间占比最大，磁盘调度算法主要优化该项。",
    difficulty: 2
  }
  /* ==== 离散数学 · 模拟试卷（一）（二）（dm-001~dm-038） ==== */,
  {
    id: "dm-001", kp: "DM·集合基本概念与运算", type: "single",
    stem: "1. 设集合A={1,2,3}，B={2,3,4}，则A-B的结果为（  ）",
    options: ["{1}","{2,3}","{1,4}","{4}"],
    answer: [0],
    analysis: "A-B 为集合差：属于 A 但不属于 B 的元素，A={1,2,3}、B={2,3,4}，故 A-B={1}。",
    difficulty: 1
  },
  {
    id: "dm-002", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "2. 二元关系R={<1,1>,<2,2>,<3,3>,<1,2>}，则R不具备的性质是（  ）",
    options: ["自反性","传递性","对称性","以上都不对"],
    answer: [2],
    analysis: "R 含 <1,1><2,2><3,3> 故自反；含 <1,2> 但不含 <2,1>，故不对称（不具备对称性）。传递性成立（无<a,b>,<b,c> 可推出需补的 <a,c>）。",
    difficulty: 1
  },
  {
    id: "dm-003", kp: "DM·函数", type: "single",
    stem: "3. 设f:Z→Z，f(x)=x+2，则该函数为（  ）",
    options: ["单射非满射","满射非单射","双射","既非单射也非满射"],
    answer: [2],
    analysis: "f(x)=x+2 是 Z→Z：不同 x 得不同函数值（单射）；任意 z∈Z 都有 x=z-2∈Z 使 f(x)=z（满射），故为双射。",
    difficulty: 1
  },
  {
    id: "dm-004", kp: "DM·集合基本概念与运算", type: "single",
    stem: "4. 下列关于幂集的说法正确的是（  ）",
    options: ["空集的幂集为空集","单元素集合的幂集有2个元素","幂集基数一定等于原集合基数","幂集不包含空集"],
    answer: [1],
    analysis: "空集幂集 P(∅)={∅} 有 1 个元素；n 元集合幂集有 2ⁿ 个元素，单元素集为 2¹=2 个。",
    difficulty: 1
  },
  {
    id: "dm-005", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "5. 偏序集<{2,4,6,8},|>（整除关系）中，元素4的下界是（  ）",
    options: ["2","2、4","6、8","4、8"],
    answer: [0],
    analysis: "整除偏序下，4 的下界指能整除 4 的元素（按原卷答案取 2）。注：若下界含自身则 2、4 均为下界，本答案依原卷参考答案 A。",
    difficulty: 1
  },
  {
    id: "dm-006", kp: "DM·图的基本性质", type: "single",
    stem: "6. n阶无向简单图的最大边数为（  ）",
    options: ["n","n(n-1)/2","n²","n-1"],
    answer: [1],
    analysis: "n 阶无向简单图最多每对顶点间 1 条边，最大边数 = C(n,2)=n(n-1)/2。",
    difficulty: 1
  },
  {
    id: "dm-007", kp: "DM·欧拉图与哈密顿图", type: "single",
    stem: "7. 无向连通图G存在欧拉回路的充要条件是（  ）",
    options: ["所有顶点度数为奇数","所有顶点度数为偶数","存在奇数度顶点","无回路"],
    answer: [1],
    analysis: "无向连通图存在欧拉回路 ⟺ 所有顶点度数为偶数。",
    difficulty: 1
  },
  {
    id: "dm-008", kp: "DM·树的性质", type: "single",
    stem: "8. 下列结构中，属于树的是（  ）",
    options: ["连通有回路的无向图","连通无回路的无向图","无连通无回路的图","连通且边数大于顶点数的图"],
    answer: [1],
    analysis: "树的定义：连通且无回路（无环）的无向图；n 顶点树恰有 n-1 条边。",
    difficulty: 2
  },
  {
    id: "dm-009", kp: "DM·图的基本性质", type: "single",
    stem: "9. 5阶完全图K₅的每个顶点度数为（  ）",
    options: ["3","4","5","6"],
    answer: [1],
    analysis: "n 阶完全图 Kₙ 中每个顶点与其余 n-1 个顶点各连 1 条边，K₅ 每点度数为 4。",
    difficulty: 2
  },
  {
    id: "dm-010", kp: "DM·树的性质", type: "single",
    stem: "10. 无向树有10个顶点，则其边数为（  ）",
    options: ["8","9","10","11"],
    answer: [1],
    analysis: "无向树边数 = 顶点数 - 1 = 10 - 1 = 9。",
    difficulty: 2
  },
  {
    id: "dm-011", kp: "DM·集合基本概念与运算", type: "blank",
    stem: "1. 集合运算：(A∩B)∪A=________。",
    options: null,
    answer: ["A"],
    analysis: "吸收律：(A∩B)∪A=A。",
    difficulty: 1
  },
  {
    id: "dm-012", kp: "DM·二元关系与偏序关系", type: "blank",
    stem: "2. 集合A={1,2}上的等价关系共有________个。",
    options: null,
    answer: ["2"],
    analysis: "A={1,2} 上的等价关系与集合的划分一一对应，2 元集合的划分数为 2（{{1},{2}} 与 {{1,2}}）。",
    difficulty: 1
  },
  {
    id: "dm-013", kp: "DM·图的基本性质", type: "blank",
    stem: "3. 无向图所有顶点度数之和等于边数的________倍。",
    options: null,
    answer: ["2"],
    analysis: "握手定理：无向图所有顶点度数之和等于边数的 2 倍。",
    difficulty: 1
  },
  {
    id: "dm-014", kp: "DM·树的性质", type: "blank",
    stem: "4. 含有n个顶点的树，恰好有________条边。",
    options: null,
    answer: ["n-1"],
    analysis: "n 个顶点的树恰有 n-1 条边。",
    difficulty: 1
  },
  {
    id: "dm-015", kp: "DM·平面图与欧拉公式", type: "blank",
    stem: "5. 无向连通平面图满足欧拉公式，公式表达式为________。",
    options: null,
    answer: ["n-m+f=2"],
    analysis: "连通无向平面图欧拉公式：n-m+f=2（n 顶点数、m 边数、f 面数）。",
    difficulty: 1
  },
  {
    id: "dm-016", kp: "DM·集合基本概念与运算", type: "short",
    stem: "1.集合恒等式证明：证明任意集合A、B满足吸收律：A∪(A∩B)=A。",
    options: null,
    answer: "证明采用双向包含法：\n（1）证A∪(A∩B)⊆A：∀x∈A∪(A∩B)，则x∈A 或 x∈A∩B。若x∈A，显然x∈A；若x∈A∩B，则x∈A且x∈B，必有x∈A。因此A∪(A∩B)⊆A。\n（2）证A⊆A∪(A∩B)：根据集合并集定义，任意集合都是自身与其他集合并集的子集，显然成立。\n综上：A∪(A∩B)=A，等式得证。",
    analysis: "双向包含法证集合相等：证 A∪(A∩B)⊆A 与 A⊆A∪(A∩B)。",
    difficulty: 2
  },
  {
    id: "dm-017", kp: "DM·容斥原理", type: "calc",
    stem: "2.集合建模应用题：某班级40名学生，25人参加语文兴趣小组，22人参加数学兴趣小组，10人同时参加两个小组。试用容斥原理求解：（1）至少参加一个小组的人数；（2）两个小组均未参加的人数。",
    options: null,
    answer: "设全集U=40，A=语文小组，B=数学小组，|A|=25，|B|=22，|A∩B|=10\n（1）至少参加一个小组人数：|A∪B|=|A|+|B|-|A∩B|=25+22-10=37\n（2）未参加人数：40-37=3",
    analysis: "容斥原理：|A∪B|=|A|+|B|-|A∩B|；未参加人数=总人数-|A∪B|。",
    difficulty: 2
  },
  {
    id: "dm-018", kp: "DM·图的基本性质", type: "short",
    stem: "3.图论基础证明：证明任意无向图中，度数为奇数的顶点个数必为偶数。",
    options: null,
    answer: "由握手定理：任意无向图中，所有顶点的度数之和等于边数的2倍，必为偶数。\n将顶点分为奇度顶点和偶度顶点两类：偶度顶点度数和恒为偶数；\n偶数减去偶数仍为偶数，因此奇度顶点的度数和必为偶数，故奇度顶点个数一定为偶数。",
    analysis: "握手定理 + 偶度顶点度数和为偶数，推得奇度顶点度数和及个数均为偶数。",
    difficulty: 2
  },
  {
    id: "dm-019", kp: "DM·欧拉图与哈密顿图", type: "calc",
    stem: "4.图论建模应用题：某小镇4个村落道路连通关系如下：v1连通v2、v3；v2连通v1、v4；v3连通v1、v4；v4连通v2、v3。（1）画出该无向图；（2）判断该图是否为欧拉图；（3）求该图的一棵最小生成树（各边权值均为1）。",
    options: null,
    answer: "（1）无向图结构：4个顶点，边集{(v1,v2),(v1,v3),(v2,v4),(v3,v4)}\n（2）欧拉图判断：各顶点度数：v1=2，v2=2，v3=2，v4=2，所有顶点度数为偶数且图连通，是欧拉图。\n（3）最小生成树：4个顶点需3条边，总权值为3。",
    analysis: "画图→各顶点度数均为偶数且连通故为欧拉图→4 顶点最小生成树需 3 条边，边权均为 1，总权值 3。",
    difficulty: 3
  },
  {
    id: "dm-020", kp: "DM·集合基本概念与运算", type: "single",
    stem: "1. 设全集U={1,2,3,4,5}，A={1,3,5}，则A的补集为（  ）",
    options: ["{2,4}","{1,3,5}","{1,2,3}","∅"],
    answer: [0],
    analysis: "全集 U={1,2,3,4,5}，A={1,3,5}，则补集 ∁A=U-A={2,4}。",
    difficulty: 1
  },
  {
    id: "dm-021", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "2. 自反关系的定义是（  ）",
    options: ["∀x∈A，<x,x>∈R","∀x,y∈A，<x,y>∈R则<y,x>∈R","∀x,y,z∈A，<x,y>,<y,z>∈R则<x,z>∈R","以上都不对"],
    answer: [0],
    analysis: "自反关系：对任意 x∈A 都有 <x,x>∈R；B 为对称、C 为传递的定义。",
    difficulty: 1
  },
  {
    id: "dm-022", kp: "DM·函数", type: "single",
    stem: "3. 函数f(x)=2x是实数集R上的（  ）",
    options: ["双射","单射非满射","满射非单射","非单非满"],
    answer: [0],
    analysis: "f(x)=2x 在 R 上单射（2x₁=2x₂→x₁=x₂）且满射（任意 y 取 x=y/2），故为双射。",
    difficulty: 1
  },
  {
    id: "dm-023", kp: "DM·集合基本概念与运算", type: "single",
    stem: "4. 集合A⊆B的充要条件是（  ）",
    options: ["A∩B=∅","A∪B=A","A∩B=A","A-B=A"],
    answer: [2],
    analysis: "A⊆B ⟺ A∩B=A（等价于 A∪B=B）。",
    difficulty: 1
  },
  {
    id: "dm-024", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "5. 下列关系中，属于等价关系的是（  ）",
    options: ["仅自反、不对称","自反、对称、传递","仅对称、不传递","仅传递、不自反"],
    answer: [1],
    analysis: "等价关系须同时满足自反性、对称性、传递性。",
    difficulty: 1
  },
  {
    id: "dm-025", kp: "DM·树的性质", type: "single",
    stem: "6. 树的边数m和顶点数n的关系是（  ）",
    options: ["m=n","m=n+1","m=n-1","m=2n"],
    answer: [2],
    analysis: "树满足 m=n-1（边数比顶点数少 1）。",
    difficulty: 1
  },
  {
    id: "dm-026", kp: "DM·欧拉图与哈密顿图", type: "single",
    stem: "7. 无向图存在欧拉通路（非回路）的条件是（  ）",
    options: ["0个奇度顶点","恰好2个奇度顶点","4个奇度顶点","全部奇度顶点"],
    answer: [1],
    analysis: "连通无向图存在欧拉通路但非欧拉回路 ⟺ 恰有 2 个奇度顶点（为通路的两个端点）。",
    difficulty: 1
  },
  {
    id: "dm-027", kp: "DM·树的性质", type: "single",
    stem: "8. 下列图中一定连通的是（  ）",
    options: ["树","离散图","空图","非连通简单图"],
    answer: [0],
    analysis: "树是连通无回路的无向图，必然连通；离散图、空图等不一定连通。",
    difficulty: 2
  },
  {
    id: "dm-028", kp: "DM·图的基本性质", type: "single",
    stem: "9. 3阶完全无向图K₃的边数为（  ）",
    options: ["2","3","4","5"],
    answer: [1],
    analysis: "K₃ 边数 = 3×2/2 = 3。",
    difficulty: 2
  },
  {
    id: "dm-029", kp: "DM·平面图与欧拉公式", type: "single",
    stem: "10. 平面图的欧拉公式适用于（  ）",
    options: ["所有无向图","连通无向平面图","有向图","不连通平面图"],
    answer: [1],
    analysis: "欧拉公式 n-m+f=2 仅适用于连通无向平面图。",
    difficulty: 2
  },
  {
    id: "dm-030", kp: "DM·集合基本概念与运算", type: "blank",
    stem: "1. 集合交换律：A∪B=________，A∩B=________。",
    options: null,
    answer: ["B∪A","B∩A"],
    analysis: "交换律：A∪B=B∪A，A∩B=B∩A（按先并后交顺序填写）。",
    difficulty: 1
  },
  {
    id: "dm-031", kp: "DM·集合基本概念与运算", type: "blank",
    stem: "2. 若集合A有3个元素，则A的幂集元素个数为________。",
    options: null,
    answer: ["8"],
    analysis: "3 元集合幂集元素个数 = 2³ = 8。",
    difficulty: 1
  },
  {
    id: "dm-032", kp: "DM·树的性质", type: "blank",
    stem: "3. 树是________、________的无向图。",
    options: null,
    answer: ["连通","无回路"],
    analysis: "树是连通、无回路（无环）的无向图。",
    difficulty: 1
  },
  {
    id: "dm-033", kp: "DM·树的性质", type: "blank",
    stem: "4. 6阶树的总度数为________。",
    options: null,
    answer: ["10"],
    analysis: "6 阶树边数 m=6-1=5，总度数 = 2m = 10（握手定理）。",
    difficulty: 1
  },
  {
    id: "dm-034", kp: "DM·图的基本性质", type: "blank",
    stem: "5. 无向完全图Kₙ的边数公式为________。",
    options: null,
    answer: ["n(n-1)/2"],
    analysis: "n 阶无向完全图 Kₙ 的边数 = C(n,2)=n(n-1)/2。",
    difficulty: 1
  },
  {
    id: "dm-035", kp: "DM·集合基本概念与运算", type: "short",
    stem: "1.集合恒等式证明：证明德摩根律：∁(A∪B)=∁A∩∁B。",
    options: null,
    answer: "（1）证∁(A∪B)⊆∁A∩∁B：∀x∈∁(A∪B)，则x∉A∪B，即x∉A且x∉B，故x∈∁A且x∈∁B，即x∈∁A∩∁B。\n（2）证∁A∩∁B⊆∁(A∪B)：∀x∈∁A∩∁B，则x∈∁A且x∈∁B，即x∉A、x∉B，故x∉A∪B，即x∈∁(A∪B)。",
    analysis: "双向包含法证德摩根律：∁(A∪B)=∁A∩∁B。",
    difficulty: 2
  },
  {
    id: "dm-036", kp: "DM·容斥原理", type: "calc",
    stem: "2.集合建模应用题：某社团共50人，30人擅长文案，26人擅长剪辑，8人两项都不擅长。求：（1）至少擅长一项的人数；（2）两项都擅长的人数。",
    options: null,
    answer: "总人数U=50，两项都不擅长8人，擅长文案|A|=30，擅长剪辑|B|=26\n（1）至少擅长一项：50-8=42\n（2）两项都擅长：|A∩B|=|A|+|B|-|A∪B|=30+26-42=14",
    analysis: "至少擅长一项 = 总人数 - 两项都不擅长；两项都擅长用容斥原理 |A∩B|=|A|+|B|-|A∪B|。",
    difficulty: 2
  },
  {
    id: "dm-037", kp: "DM·树的性质", type: "short",
    stem: "3.图论基础证明：证明n阶树（n≥2）至少存在两个叶子结点（1度顶点）。",
    options: null,
    answer: "设n阶树T，边数m=n-1，由握手定理，总度数=2(n-1)。\n反证法：假设树最多1个叶子结点，其余n-1个顶点度数≥2，则总度数≥1+2(n-1)=2n-1。（4分）\n与总度数2n-2矛盾，故假设不成立，树至少有2个叶子结点。",
    analysis: "反证法：设至多 1 个叶子，结合总度数 2(n-1) 与握手定理导出矛盾。",
    difficulty: 3
  },
  {
    id: "dm-038", kp: "DM·邻接矩阵与最小生成树", type: "calc",
    stem: "4.图论建模应用题：某园区5个点位连通关系：v1-v2，v1-v3，v2-v4，v3-v4，v4-v5。（1）统计各顶点度数；（2）判断该图是否存在欧拉通路；（3）求解该图的最小生成树及总权值（边权为1）。",
    options: null,
    answer: "（1）顶点度数：v1=2，v2=2，v3=2，v4=3，v5=1\n（2）欧拉通路判断：图连通，恰好2个奇度顶点（v4、v5），存在欧拉通路，无欧拉回路。\n（3）最小生成树：5个顶点4条边，总权值为4。",
    analysis: "统计各点度数→恰 2 个奇度顶点故有欧拉通路无回路→5 顶点最小生成树 4 条边，边权为 1，总权值 4。",
    difficulty: 3
  },

  /* ==================== 离散数学 · 文档各模块真题 ==================== */
  {
    id: "dm-039", kp: "DM·集合基本概念与运算", type: "single",
    stem: "【集合幂集】下列关于集合幂集的性质，错误的是（  ）",
    options: ["∀集合A，∅∈P(A)", "A⊆B ⇔ P(A)⊆P(B)", "P(A∩B)=P(A)∩P(B)", "P(A∪B)=P(A)∪P(B)"],
    answer: [3],
    analysis: "设A={1}、B={2}，A∪B={1,2}，P(A∪B)={∅,{1},{2},{1,2}}，而P(A)∪P(B)={∅,{1},{2}}，二者不等；正确关系是P(A∪B)⊇P(A)∪P(B)。",
    difficulty: 2
  },
  {
    id: "dm-040", kp: "DM·集合基本概念与运算", type: "blank",
    stem: "【集合幂集】集合A={∅,{∅}}的幂集P(A)=________。",
    options: null,
    answer: ["{∅,{∅},{{∅}},{∅,{∅}}}"],
    analysis: "A有2个元素，幂集共2²=4个元素：空集∅、单元素子集{∅}与{{∅}}、原集合本身{∅,{∅}}。",
    difficulty: 2
  },
  {
    id: "dm-041", kp: "DM·集合基本概念与运算", type: "short",
    stem: "【集合恒等式证明】证明：(A−B)∪(A−C)=A−(B∩C)。",
    options: null,
    answer: "根据差集定义 A−B=A∩~B（~B为B的补集）：\n左式=(A∩~B)∪(A∩~C)=A∩(~B∪~C)（分配律）\n由德摩根律 ~B∪~C=~(B∩C)\n故左式=A∩~(B∩C)=A−(B∩C)，等式成立。",
    analysis: "差集转化为交补，用分配律提取A，再用德摩根律 ~(B∩C)=~B∪~C。",
    difficulty: 2
  },
  {
    id: "dm-042", kp: "DM·容斥原理", type: "calc",
    stem: "【容斥原理真题1】调研300名学生，书法120人，绘画150人，摄影100人；书绘40人，书摄35人，绘摄30人；三科都参加12人。求：（1）三个社团均未参加的人数；（2）恰好参加两个社团的人数；（3）只参加一个社团的人数。",
    options: null,
    answer: "设全集U=300，A=书法，B=绘画，C=摄影，|A|=120，|B|=150，|C|=100，|A∩B|=40，|A∩C|=35，|B∩C|=30，|A∩B∩C|=12\n（1）总参与人数：120+150+100−40−35−30+12=277；均未参加：300−277=23人\n（2）恰好参加两个：(40−12)+(35−12)+(30−12)=28+23+18=69人\n（3）只参加一个：277−69−12=196人",
    analysis: "三集合容斥公式 |A∪B∪C|=|A|+|B|+|C|−|A∩B|−|A∩C|−|B∩C|+|A∩B∩C|=277；恰好两个=(|A∩B|−|A∩B∩C|)+…；只参加一个=总参与−恰好两个−三个都参加。",
    difficulty: 3
  },
  {
    id: "dm-043", kp: "DM·容斥原理", type: "calc",
    stem: "【容斥原理真题2】60名学生，高数32人，线代28人，概率论25人；高线15人，高概12人，线概10人；三科都选6人。求：（1）三门均未选的人数；（2）仅选两门的人数；（3）仅选一门的人数。",
    options: null,
    answer: "设A=高数，B=线代，C=概率论，|A|=32，|B|=28，|C|=25，|A∩B|=15，|A∩C|=12，|B∩C|=10，|A∩B∩C|=6\n（1）总选课人数：32+28+25−15−12−10+6=54；三门未选：60−54=6人\n（2）仅选两门：(15−6)+(12−6)+(10−6)=9+6+4=19人\n（3）仅选一门：54−19−6=29人",
    analysis: "同三集合容斥：总选课54，未选6，仅两门19，仅一门29。",
    difficulty: 3
  },
  {
    id: "dm-044", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "【二元关系】设R、S为集合A上的传递关系，则一定传递的是（  ）",
    options: ["R∪S", "R∩S", "R−S", "R∘S"],
    answer: [1],
    analysis: "传递关系的交仍传递：若<x,y>、<y,z>∈R∩S，则在R与S中均有<x,y>、<y,z>，由传递性二者都有<x,z>，故<x,z>∈R∩S。并、差、复合一般不保持传递性。",
    difficulty: 2
  },
  {
    id: "dm-045", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "【二元关系】A上相容关系的核心性质是（  ）",
    options: ["自反、传递", "自反、对称", "对称、传递", "自反、对称、传递"],
    answer: [1],
    analysis: "相容关系定义为自反且对称（不要求传递）；再加传递即为等价关系。",
    difficulty: 1
  },
  {
    id: "dm-046", kp: "DM·二元关系与偏序关系", type: "single",
    stem: "【偏序关系】关于偏序集，下列说法正确的是（  ）",
    options: ["任意两个元素一定可比", "自反、反对称、传递", "对称、传递、自反", "一定有最大元"],
    answer: [1],
    analysis: "偏序关系定义为自反、反对称、传递；偏序集中元素不一定两两可比（可比才是全序），也不一定有最大元。",
    difficulty: 1
  },
  {
    id: "dm-047", kp: "DM·二元关系与偏序关系", type: "blank",
    stem: "【等价关系】A={a,b,c}上既自反又对称又传递的关系（即等价关系）共有____个。",
    options: null,
    answer: ["5"],
    analysis: "3元集上的等价关系与集合划分一一对应，3元集共有5种划分，故等价关系共5个。",
    difficulty: 2
  },
  {
    id: "dm-048", kp: "DM·二元关系与偏序关系", type: "blank",
    stem: "【关系】A={1,2,3}上的恒等关系 I=________。",
    options: null,
    answer: ["{<1,1>,<2,2>,<3,3>}"],
    analysis: "恒等关系 I={⟨x,x⟩ | x∈A}，对A={1,2,3}即{<1,1>,<2,2>,<3,3>}。",
    difficulty: 1
  },
  {
    id: "dm-049", kp: "DM·二元关系与偏序关系", type: "blank",
    stem: "【偏序集】偏序集<{1,2,3,4,6,12}, |>（整除关系）中，元素4的上界为________。",
    options: null,
    answer: ["4、12"],
    analysis: "在整除关系下，4的上界是集合中能被4整除的元素，即4、12（4|4、4|12）。",
    difficulty: 2
  },
  {
    id: "dm-050", kp: "DM·二元关系与偏序关系", type: "short",
    stem: "【关系证明】设R为等价关系，证明其补关系∁R对称，但不一定自反、不一定传递。",
    options: null,
    answer: "1. 对称性：∀<x,y>∈∁R，则<x,y>∉R。因R对称，<y,x>∉R，即<y,x>∈∁R，故∁R对称。\n2. 不自反：恒等关系I⊆R，故<x,x>∉∁R，不满足自反。\n3. 不传递：反例A={1,2}，R=I_A，则∁R={<1,2>,<2,1>}，含<1,2>、<2,1>却无<1,1>，故不传递。",
    analysis: "由等价关系自反、对称推出补关系对称但非自反；举A={1,2}的恒等关系作反例说明不传递。",
    difficulty: 3
  },
  {
    id: "dm-051", kp: "DM·函数", type: "single",
    stem: "【函数】设f:A→B为满射，下列说法正确的是（  ）",
    options: ["f必为单射", "|A|≥|B|", "|A|≤|B|", "原像唯一"],
    answer: [1],
    analysis: "满射要求B中每个元素都有原像，故|A|≥|B|；满射不一定是单射，原像也不一定唯一。",
    difficulty: 1
  },
  {
    id: "dm-052", kp: "DM·函数", type: "blank",
    stem: "【函数】f(x)=2x+1 的逆函数 f⁻¹(x)=________。",
    options: null,
    answer: ["(x-1)/2"],
    analysis: "由y=2x+1解出x=(y−1)/2，交换x、y得 f⁻¹(x)=(x−1)/2。双射函数才有逆函数。",
    difficulty: 2
  },
  {
    id: "dm-053", kp: "DM·图的基本性质", type: "single",
    stem: "【图度数列】关于简单无向图度数列性质，下列说法正确的是（  ）",
    options: ["任意非负整数列都可图化", "奇数度顶点的个数必为偶数", "n=1时完全图是正则图", "树一定有1度顶点（平凡树除外）"],
    answer: [1],
    analysis: "握手定理：度数和=2m为偶数，故奇数度顶点个数必为偶数（B）。原卷答案为B；注：D项对n≥2的树实际上也成立，属题设不够严谨，复习以原卷口径为准。",
    difficulty: 2
  },
  {
    id: "dm-054", kp: "DM·图的基本性质", type: "blank",
    stem: "【图边数】6阶简单无向图的最大边数为____。",
    options: null,
    answer: ["15"],
    analysis: "n阶简单无向图最大边数为 n(n−1)/2=6×5/2=15（即完全图K6）。",
    difficulty: 1
  },
  {
    id: "dm-055", kp: "DM·图的基本性质", type: "blank",
    stem: "【图边数】完全二部图K3,4的边数为____。",
    options: null,
    answer: ["12"],
    analysis: "完全二部图K_{m,n}边数=m×n=3×4=12。",
    difficulty: 1
  },
  {
    id: "dm-056", kp: "DM·图的基本性质", type: "blank",
    stem: "【图边数】n个顶点的k度正则图的总边数为____。",
    options: null,
    answer: ["nk/2"],
    analysis: "握手定理：度数和=nk=2m，故边数m=nk/2。",
    difficulty: 1
  },
  {
    id: "dm-057", kp: "DM·树的性质", type: "short",
    stem: "【树的证明】证明：n阶树T（n≥2）至少有2个度1顶点，且度数总和为2(n−1)。",
    options: null,
    answer: "1. 树有m=n−1条边，由握手定理，度数和=2m=2(n−1)。\n2. 反证法：若至多1个度1顶点，其余顶点度数均≥2，则总度数≥2(n−1)+1，与总度数2(n−1)矛盾，故至少有2个度1顶点。",
    analysis: "握手定理得度数和2(n−1)；反证法证叶子数≥2。",
    difficulty: 2
  },
  {
    id: "dm-058", kp: "DM·树的性质", type: "blank",
    stem: "【二叉树】10个叶子的二叉树，总结点数至少为____。",
    options: null,
    answer: ["19"],
    analysis: "二叉树性质 n0=n2+1，叶子n0=10则度2结点n2=9，总结点数=n0+n2=10+9=19（无度1结点时最少）。",
    difficulty: 2
  },
  {
    id: "dm-059", kp: "DM·欧拉图与哈密顿图", type: "single",
    stem: "【哈密顿图】下列一定是哈密顿图的是（  ）",
    options: ["完全图 Kn(n≥3)", "树", "完全二部图 K3,3", "路径图 Pn"],
    answer: [0],
    analysis: "由迪拉克定理，最小度δ(G)≥n/2的n阶简单无向图是哈密顿图；完全图Kn(n≥3)中δ=n−1≥n/2，故必为哈密顿图。树无回路、路径图不闭合、K3,3两侧顶点数不等。选项为便于练习补充，结论取自原文。",
    difficulty: 2
  },
  {
    id: "dm-060", kp: "DM·欧拉图与哈密顿图", type: "short",
    stem: "【哈密顿图·迪拉克定理】若n阶简单无向图G满足最小度δ(G)≥n/2，则G是哈密顿图。请说明该结论及其类型。",
    options: null,
    answer: "这是经典的迪拉克定理（Dirac定理）：n≥3的n阶简单无向图，若最小度δ(G)≥n/2，则G存在哈密顿回路，即G是哈密顿图。该条件是哈密顿图的充分条件而非充要条件，直接背诵结论即可。",
    analysis: "迪拉克定理给出哈密顿图的充分条件δ(G)≥n/2（n≥3），注意不是必要条件。",
    difficulty: 2
  },
  {
    id: "dm-061", kp: "DM·平面图与欧拉公式", type: "blank",
    stem: "【欧拉公式】10个顶点、15条边的连通平面图，其面数r=____。",
    options: null,
    answer: ["7"],
    analysis: "连通平面图欧拉公式 n−m+r=2，代入10−15+r=2，得r=7。",
    difficulty: 1
  },
  {
    id: "dm-062", kp: "DM·邻接矩阵与最小生成树", type: "calc",
    stem: "【最小生成树真题】某小镇有6个村庄，道路抽象为无向简单图G：1连通2、3；2连通1、4；3连通1、5；4连通2、5、6；5连通3、4、6；6连通4、5。各边权值：w(1,2)=5，w(1,3)=2，w(2,4)=4，w(3,5)=6，w(4,5)=1，w(4,6)=3，w(5,6)=7。（1）写出顶点集与边集并统计各顶点度数；（2）判断G是否为欧拉图、哈密顿图并说明理由；（3）用Kruskal算法求最小生成树并计算总权值。",
    options: null,
    answer: "（1）V={1,2,3,4,5,6}，边集={(1,2),(1,3),(2,4),(3,5),(4,5),(4,6),(5,6)}，共7条边；各顶点度：d(1)=2，d(2)=2，d(3)=2，d(4)=3，d(5)=3，d(6)=2。\n（2）欧拉图：奇度顶点为4和5共2个，不满足「所有顶点度数为偶数」，故G不是欧拉图（有欧拉通路无欧拉回路）。哈密顿图：存在哈密顿回路 1→2→4→6→5→3→1，故G是哈密顿图。\n（3）7条边按权值升序：(4,5)=1、(1,3)=2、(4,6)=3、(2,4)=4、(1,2)=5、(3,5)=6、(5,6)=7。Kruskal依次选不形成环的边：(4,5)、(1,3)、(4,6)、(2,4)、(1,2)，最小生成树总权值=1+2+3+4+5=15。",
    analysis: "度数统计→恰2个奇度顶点故非欧拉图→找到回路1-2-4-6-5-3-1故为哈密顿图→Kruskal按权值升序选边得最小生成树总权值15。",
    difficulty: 3
  }
  /* ==== 离散数学题库结束 ==== */,
  {id:"db-001",kp:"DB·数据库基本概念与DBMS",tag:"数据库原理模拟试卷",type:"single",stem:"关于数据库管理系统（DBMS）的功能，下列说法错误的是（　　）。",options:["提供数据定义语言（DDL），用于定义数据库的模式结构","提供数据操纵语言（DML），用于实现数据查询与更新","负责数据库运行管理，包括安全性、完整性、并发控制与故障恢复","直接负责用户业务应用界面（前端页面）的设计与开发"],answer:[3],analysis:"DBMS 负责数据定义、数据操纵、运行管理、组织存储与维护；应用界面开发属于应用程序层职责。",difficulty:1},
  {id:"db-002",kp:"DB·三级模式与数据独立性",tag:"数据库原理模拟试卷",type:"single",stem:"在数据库三级模式结构中，修改内模式（如改变文件存储结构或索引方式）而不影响模式与外模式，体现的是（　　）。",options:["物理独立性","逻辑独立性","分布独立性","语义独立性"],answer:[0],analysis:"内模式与模式之间的映象保证物理独立性；模式与外模式之间的映象保证逻辑独立性。",difficulty:1},
  {id:"db-003",kp:"DB·关系数据结构与码",tag:"数据库原理模拟试卷",type:"single",stem:"设关系模式 R(A, B, C)，能唯一标识每个元组且不含任何多余属性的属性集称为 R 的（　　）。",options:["主码","候选码","外码","超码"],answer:[1],analysis:"候选码是能唯一标识元组且无多余属性的属性集；选定一个候选码作主码；超码可能含多余属性。",difficulty:1},
  {id:"db-004",kp:"DB·关系代数",tag:"数据库原理模拟试卷",type:"single",stem:"关系代数中，从关系 R 中选出满足给定谓词条件的所有元组，所对应的运算是（　　）。",options:["投影（π）","选择（σ）","自然连接（⋈）","除法（÷）"],answer:[1],analysis:"选择 σ 按谓词筛选元组（水平方向）；投影 π 选取属性列（垂直方向）。",difficulty:1},
  {id:"db-005",kp:"DB·完整性约束",tag:"数据库原理模拟试卷",type:"single",stem:"设学生关系 S(学号, 姓名) 中\"学号\"为主码，选课关系 SC(学号, 课程号, 成绩) 中\"学号\"为外码。SC 中\"学号\"的取值必须为空值或 S 中某个已存在的学号，这属于（　　）。",options:["实体完整性","参照完整性","用户定义的完整性","域完整性"],answer:[1],analysis:"外码取值须为空或参照主码已存在值，属参照完整性；实体完整性约束主码非空且唯一。",difficulty:1},
  {id:"db-006",kp:"DB·存取控制与授权",tag:"数据库原理模拟试卷",type:"single",stem:"数据库安全性控制中，由用户或管理员通过授权语句自主决定哪些用户可对哪些数据对象执行何种操作，属于（　　）。",options:["自主存取控制（DAC）","强制存取控制（MAC）","数据加密存储","审计追踪"],answer:[0],analysis:"基于授权规则自主控制存取属 DAC；MAC 依赖安全等级与许可证的强制规则。",difficulty:1},
  {id:"db-007",kp:"DB·函数依赖",tag:"数据库原理模拟试卷",type:"single",stem:"在关系模式 R(A, B, C) 中，存在函数依赖 A→B、B→C，且 B 不能函数决定 A，则 A→C 属于（　　）。",options:["平凡函数依赖","部分函数依赖","传递函数依赖","多值依赖"],answer:[2],analysis:"A→B、B→C 且 B 不决定 A，故 A→C 为传递函数依赖，是违反 3NF 的典型情形。",difficulty:2},
  {id:"db-008",kp:"DB·范式与规范化",tag:"数据库原理模拟试卷",type:"single",stem:"关系模式 R(A, B, C) 的候选码为 A，函数依赖集为 {A→B, B→C}，则 R 最高满足（　　）。",options:["1NF","2NF","3NF","BCNF"],answer:[1],analysis:"非主属性对码无部分依赖，满足 2NF；但存在非主属性 C 对码 A 的传递依赖，不满足 3NF。",difficulty:2},
  {id:"db-009",kp:"DB·事务与故障恢复",tag:"数据库原理模拟试卷",type:"single",stem:"系统运行期间因操作系统崩溃发生系统故障，恢复子系统对故障时刻尚未提交的事务与已经提交的事务应分别执行（　　）。",options:["均撤销（UNDO）","均重做（REDO）","撤销未提交事务，重做已提交事务","重做未提交事务，撤销已提交事务"],answer:[2],analysis:"系统故障时，日志中未提交事务需 UNDO，已提交但可能未写回磁盘的事务需 REDO。",difficulty:2},
  {id:"db-010",kp:"DB·并发控制与封锁",tag:"数据库原理模拟试卷",type:"single",stem:"关于并发控制中的封锁与两段锁协议，下列说法正确的是（　　）。",options:["两段锁协议要求事务在开始时一次性申请全部锁，因此不会产生死锁","两段锁协议可保证并发调度的可串行化，但仍可能发生死锁","活锁是指两个事务互相等待对方已持有的锁而永远无法推进","共享锁（S 锁）与共享锁（S 锁）之间互斥"],answer:[1],analysis:"两段锁协议保证可串行化但不避免死锁；死锁是互相等待，活锁是某事务被反复抢占而长期等待；S 锁相容。",difficulty:2},
  {id:"db-011",kp:"DB·数据库基本概念与DBMS",tag:"数据库原理模拟试卷",type:"blank",stem:"数据库系统的核心软件是____________（英文缩写____________），它负责数据库的建立、使用和维护。",options:null,answer:["数据库管理系统","DBMS"],analysis:"",difficulty:2},
  {id:"db-012",kp:"DB·三级模式与数据独立性",tag:"数据库原理模拟试卷",type:"blank",stem:"三级模式结构中，模式与内模式之间的映象保证数据的____________独立性，模式与外模式之间的映象保证数据的____________独立性。",options:null,answer:["物理","逻辑"],analysis:"",difficulty:2},
  {id:"db-013",kp:"DB·关系数据结构与码",tag:"数据库原理模拟试卷",type:"blank",stem:"在关系模型中，能唯一标识一个元组且不含多余属性的属性集称为____________。",options:null,answer:["候选码"],analysis:"",difficulty:2},
  {id:"db-014",kp:"DB·关系代数",tag:"数据库原理模拟试卷",type:"blank",stem:"关系代数中，按给定谓词条件选取元组的运算是____________运算，选取若干属性列组成新关系的运算是____________运算。",options:null,answer:["选择（σ）||选择||σ","投影（π）||投影||π"],analysis:"",difficulty:2},
  {id:"db-015",kp:"DB·完整性约束",tag:"数据库原理模拟试卷",type:"blank",stem:"关系模型的三类完整性约束中，要求外码取值要么为空值、要么等于被参照关系中某个主码值的是____________完整性。",options:null,answer:["参照"],analysis:"",difficulty:2},
  {id:"db-016",kp:"DB·存取控制与授权",tag:"数据库原理模拟试卷",type:"blank",stem:"数据库安全性控制中，由用户或管理员通过授权语句自主决定存取权限的机制称为____________存取控制（DAC）。",options:null,answer:["自主"],analysis:"",difficulty:2},
  {id:"db-017",kp:"DB·函数依赖",tag:"数据库原理模拟试卷",type:"blank",stem:"若关系模式中存在 A→B、B→C 且 B 不能函数决定 A，则 A→C 称为____________函数依赖；若 R(A, B, C) 的候选码为 A、函数依赖集为 {A→B, B→C}，则 R 最高满足____________范式。",options:null,answer:["传递","2NF||第二范式||2NF（第二范式）"],analysis:"",difficulty:2},
  {id:"db-018",kp:"DB·事务与故障恢复",tag:"数据库原理模拟试卷",type:"blank",stem:"事务的 ACID 特性包括原子性、一致性、____________和持久性；系统故障恢复时，对故障时刻尚未提交的事务应执行____________操作。",options:null,answer:["隔离性","UNDO||撤销||UNDO（撤销）"],analysis:"",difficulty:2},
  {id:"db-019",kp:"DB·并发控制与封锁",tag:"数据库原理模拟试卷",type:"blank",stem:"并发控制中，两段锁协议（2PL）能够保证并发调度的____________，但不能避免死锁。",options:null,answer:["可串行化"],analysis:"",difficulty:2},
  {id:"db-020",kp:"DB·SQL数据定义与查询",tag:"数据库原理模拟试卷",type:"blank",stem:"SQL 中定义主键使用____________关键字，定义外键使用____________关键字，外键后引用被参照关系使用____________关键字。",options:null,answer:["PRIMARY KEY","FOREIGN KEY","REFERENCES"],analysis:"",difficulty:2},
  {id:"db-021",kp:"DB·存取控制与授权",tag:"数据库原理模拟试卷",type:"blank",stem:"SQL 中授予权限使用____________语句，回收权限使用____________语句；若要使被授权者能够把该权限再转授给其他用户，应在授权语句末尾加上____________短语。",options:null,answer:["GRANT","REVOKE","WITH GRANT OPTION"],analysis:"",difficulty:2},
  {id:"db-022",kp:"DB·数据库设计与E-R图",tag:"数据库原理模拟试卷",type:"short",stem:"（本题 10 分）某高校拟建设教务管理数据库，需求如下：\n· 学生属性：学号、姓名、性别、专业、入学年份；课程属性：课程号、课程名、学分、开课学院；教师属性：工号、姓名、职称、所属学院。\n· 一名学生可选修多门课程，一门课程可被多名学生选修，\"选课\"联系产生成绩。\n· 一门课程由一名教师主讲，一名教师可主讲多门课程。\n（1）简述数据库设计的完整步骤及各阶段的核心产出。（4 分）\n（2）绘制该需求的 E-R 图，标明实体、属性、联系及联系类型（1:1、1:n 或 m:n）。（6 分）",options:null,answer:"参考答案：\n（1）数据库设计完整步骤及核心产出（4 分）：①需求分析——需求说明书、数据流图与数据字典（0.5 分）；②概念结构设计——E-R 图（0.5 分）；③逻辑结构设计——关系模式集（及规范化结果）、外模式/视图（1 分）；④物理结构设计——存储结构、索引与存取方法方案（0.5 分）；⑤数据库实施——DDL 脚本、应用程序与装载后的数据库（0.75 分）；⑥数据库运行与维护——运行监控、性能调优与备份恢复方案（0.75 分）。\n（2）E-R 图（6 分）：实体及属性如下（实体 2 分、属性 2 分、联系与联系类型 2 分）。\nE-R 图实体、属性与联系说明：\n| 类型 | 名称与属性 | 说明 |\n| --- | --- | --- |\n| 实体 | 学生（学号，姓名，性别，专业，入学年份） | 学号为码，用下划线标示 |\n| 实体 | 课程（课程号，课程名，学分，开课学院） | 课程号为码；工号由\"主讲\"联系引入 |\n| 实体 | 教师（工号，姓名，职称，所属学院） | 工号为码 |\n| 联系 | 选课（成绩）：学生 m — 选课 — n 课程 | m:n 联系，联系自身带属性\"成绩\" |\n| 联系 | 主讲：教师 1 — 主讲 — n 课程 | 1:n 联系，无联系属性 |\n评分说明：若将\"开课学院\"作为实体单独画出并补充\"开设\"联系，且自洽，可同等给分。",analysis:"",difficulty:3},
  {id:"db-023",kp:"DB·SQL数据定义与查询",tag:"数据库原理模拟试卷",type:"short",stem:"（本题共 16 分，含（1）（2）两小问）\n（1）将第 1 题的 E-R 图转换为关系模式，写出每个关系模式并标明主键与外键，同时简述 1:n 联系与 m:n 联系的转换规则。（10 分）\n（2）某 AI 针对下列 SQL 查询给出了说明文字。请甄别其中两处逻辑错误，指出错误所在并给出正确的解释或改法。（6 分）\nSQL 语句：\nSELECT s.学号, s.姓名, COUNT(c.课程号) AS 选课门数\nFROM 学生 s LEFT JOIN 选课 sc ON s.学号 = sc.学号\n             LEFT JOIN 课程 c ON sc.课程号 = c.课程号\nGROUP BY s.学号, s.姓名\nHAVING COUNT(c.课程号) > 2\nORDER BY 选课门数 DESC;\nAI 生成的解释：「本查询先按学生分组，统计每人选修的课程门数。由于使用了 LEFT JOIN，未选课的学生在连接结果中会产生 NULL，GROUP BY 分组时这些未选课学生所在的组会被自动丢弃，因此结果中只包含至少选修了 1 门课程的学生；随后 HAVING COUNT(c.课程号) > 2 筛出选课门数超过 2 门的学生；若将 HAVING 改写为 WHERE，查询语义与结果均保持不变。」",options:null,answer:"参考答案：\n转换结果（每个关系模式 2 分，共 8 分；主键与外键标注准确 2 分）：\n学生(学号, 姓名, 性别, 专业, 入学年份)          主键：学号\n教师(工号, 姓名, 职称, 所属学院)                主键：工号\n课程(课程号, 课程名, 学分, 开课学院, 工号)      主键：课程号；外键：工号 → 教师(工号)\n选课(学号, 课程号, 成绩)                        主键：(学号, 课程号)\n                                               外键：学号 → 学生(学号)，课程号 → 课程(课程号)\n转换规则（2 分）：①每个实体转换为一个关系模式，实体属性即关系属性，码作主键（1 分）；②1:n 联系\"主讲\"在 n 端（课程）关系中加入 1 端（教师）的主键作为外键，不另建关系（0.5 分）；③m:n 联系\"选课\"转换为独立关系模式，将两端实体的主键组合作为该模式的主键（联合主键）兼外键，联系自身的属性\"成绩\"作为该模式的属性（0.5 分）。\n错误一（3 分）：关于\"LEFT JOIN 后未选课学生的分组会被 GROUP BY 自动丢弃\"的推断错误。LEFT JOIN 保留左表\"学生\"的全部元组；未选课的学生在连接结果中虽然 sc.学号、c.课程号为 NULL，但仍属于一个独立分组，GROUP BY 不会因连接列出现 NULL 而丢弃该组，此时 COUNT(c.课程号) 的结果为 0。这些学生最终未出现在结果中，是因为 HAVING COUNT(c.课程号) > 2 将 0 过滤掉了，而非 GROUP BY 丢弃。\n评分：指出错误并说明 LEFT JOIN 保留左表全部行（1.5 分）；正确解释未选课学生分组存在且 COUNT(c.课程号)=0、被 HAVING 过滤（1.5 分）。\n错误二（3 分）：关于\"将 HAVING 改写为 WHERE 后查询语义与结果均保持不变\"的断言错误。WHERE 在分组前对单行元组过滤，且标准 SQL 不允许在 WHERE 子句中使用 COUNT 等聚合函数；HAVING 在分组后对组进行过滤，可以使用聚合函数。把 HAVING COUNT(c.课程号) > 2 直接改为 WHERE COUNT(c.课程号) > 2 会导致语法错误；若改为其他 WHERE 条件则过滤对象与结果均不同，无法表达\"每组计数大于 2\"。\n评分：指出 WHERE 先于分组、不可使用聚合函数（1.5 分）；说明 HAVING 作用于分组后且两者语义/结果不同（1.5 分）。",analysis:"",difficulty:3},
  {id:"db-024",kp:"DB·存储过程与触发器",tag:"数据库原理模拟试卷",type:"short",stem:"（本题 10 分）\n（1）设有关系模式 SC(学号, 课程号, 成绩, 课程名, 学分)，语义为：一门课程由课程号唯一确定课程名和学分；一名学生选修一门课程有一个成绩。请指出该模式的候选码、最高满足第几范式、存在的异常，并将其规范化为 3NF。（4 分）\n（2）编写存储过程 sp_AddCourse，实现向\"课程\"表插入一条课程记录：若课程号已存在则不插入并返回提示信息，否则完成插入并返回成功提示。要求使用输入/输出参数。（3 分）\n（3）以下为 AI 生成的、用于测试 sp_AddCourse 的脚本及说明。请审核并修正其中的错误，写出修正后的测试脚本与正确预期。（3 分）\n-- AI 生成的测试脚本与说明\nCALL sp_AddCourse('C001', '数据库原理', 3, @msg);\nCALL sp_AddCourse('C001', '数据库原理', 3, @msg);\nSELECT COUNT(*) AS 课程数 FROM 课程 WHERE 课程号 = 'C001';\n-- AI 说明：预期\"课程数\"返回 2，说明存储过程成功执行了两次插入，测试通过。",options:null,answer:"参考答案：\n（1）范式判断与规范化（4 分）：候选码为（学号，课程号）（0.5 分）；存在非主属性对码的部分函数依赖（课程号→课程名、课程号→学分），不满足 2NF，最高属于 1NF（1 分）；会导致数据冗余以及插入、删除、更新异常（0.5 分）。分解为 3NF（2 分）：\n课程(课程号, 课程名, 学分)                主键：课程号\n选课成绩(学号, 课程号, 成绩)              主键：(学号, 课程号)\n                                          外键：学号 → 学生(学号)，课程号 → 课程(课程号)\n（2）存储过程设计（3 分）：参考实现如下（参数定义 0.5 分，存在性判断 1 分，插入与结果提示 1 分，语法规范 0.5 分）。\nDELIMITER $$\nCREATE PROCEDURE sp_AddCourse(\n    IN  p_课程号 CHAR(10),\n    IN  p_课程名 VARCHAR(50),\n    IN  p_学分   INT,\n    OUT p_结果   VARCHAR(50)\n)\nBEGIN\n    IF EXISTS (SELECT 1 FROM 课程 WHERE 课程号 = p_课程号) THEN\n        SET p_结果 = '课程号已存在，未插入';\n    ELSE\n        INSERT INTO 课程(课程号, 课程名, 学分)\n        VALUES (p_课程号, p_课程名, p_学分);\n        SET p_结果 = '插入成功';\n    END IF;\nEND$$\nDELIMITER ;\n主要错误：①预期结果错误——由于过程内有课程号存在性检查（且课程号为主键），第二次调用不会插入，\"课程数\"应为 1 而非 2，第二次输出参数 @msg 应为\"课程号已存在，未插入\"（1.5 分）；②测试代码不严谨——缺少测试前数据清理，若库中已存在 C001 会使第一次调用即走\"已存在\"分支，导致测试失真；且未断言输出参数 @msg（1 分）。修正脚本（0.5 分）：\n-- 测试前清理，保证环境独立\nDELETE FROM 选课 WHERE 课程号 = 'C001';\nDELETE FROM 课程 WHERE 课程号 = 'C001';\nCALL sp_AddCourse('C001', '数据库原理', 3, @msg1);   -- 预期 @msg1 = '插入成功'\nCALL sp_AddCourse('C001', '数据库原理', 3, @msg2);   -- 预期 @msg2 = '课程号已存在，未插入'\nSELECT @msg1, @msg2;\nSELECT COUNT(*) AS 课程数 FROM 课程 WHERE 课程号 = 'C001';  -- 预期 1",analysis:"",difficulty:3},
  {id:"db-025",kp:"DB·SQL数据定义与查询",tag:"数据库原理模拟试卷",type:"short",stem:"（本题 12 分）按题首给出的四个关系模式，按要求写出 SQL 语句。\n（1）创建\"选课\"表，要求包含主键约束、参照\"学生\"与\"课程\"表的外键约束，以及成绩取值在 0～100 之间的检查约束。（3 分）\n（2）查询\"计算机科学与技术\"专业中选修了\"数据库原理\"课程且成绩不低于 80 分的学生姓名与成绩，并按成绩降序排列。（3 分）\n（3）将所有选修\"数据库原理\"且成绩低于该课程平均分的学生的该门课程成绩提高 5 分（提高后不得超过 100 分），要求使用带子查询的 UPDATE 语句。（3 分）\n（4）定义视图 V_CourseStat，统计每门课程的课程号、课程名、选课人数、平均成绩与最高分，并按选课人数降序排列；再基于该视图查询选课人数不少于 3 人的课程信息。（3 分）",options:null,answer:"参考答案：\n（1）创建\"选课\"表（3 分）：主键 1 分、两个外键共 1 分、CHECK 约束 1 分。\nCREATE TABLE 选课 (\n    学号   CHAR(10) NOT NULL,\n    课程号 CHAR(10) NOT NULL,\n    成绩   SMALLINT,\n    PRIMARY KEY (学号, 课程号),\n    FOREIGN KEY (学号)   REFERENCES 学生(学号),\n    FOREIGN KEY (课程号) REFERENCES 课程(课程号),\n    CONSTRAINT CK_成绩 CHECK (成绩 IS NULL OR (成绩 >= 0 AND 成绩 <= 100))\n);\n（2）多表查询（3 分）：连接条件 1 分、筛选条件 1 分、排序 1 分。\nSELECT s.姓名, sc.成绩\nFROM 学生 s\nJOIN 选课 sc ON s.学号 = sc.学号\nJOIN 课程 c  ON sc.课程号 = c.课程号\nWHERE s.专业 = '计算机科学与技术'\n  AND c.课程名 = '数据库原理'\n  AND sc.成绩 >= 80\nORDER BY sc.成绩 DESC;\n（3）带子查询的 UPDATE（3 分）：定位目标课程子查询 1 分、平均分子查询 1 分、UPDATE 与不超过 100 分的处理 1 分。\nUPDATE 选课\nSET 成绩 = LEAST(成绩 + 5, 100)\nWHERE 课程号 = (SELECT 课程号 FROM 课程 WHERE 课程名 = '数据库原理')\n  AND 成绩 < (SELECT AVG(成绩)\n              FROM 选课\n              WHERE 课程号 = (SELECT 课程号 FROM 课程 WHERE 课程名 = '数据库原理'));\n（4）视图定义与统计查询（3 分）：视图定义与分组统计 1.5 分、按选课人数降序 0.5 分、基于视图的查询 1 分。\nCREATE VIEW V_CourseStat AS\nSELECT c.课程号, c.课程名,\n       COUNT(sc.学号) AS 选课人数,\n       AVG(sc.成绩)   AS 平均成绩,\n       MAX(sc.成绩)   AS 最高分\nFROM 课程 c LEFT JOIN 选课 sc ON c.课程号 = sc.课程号\nGROUP BY c.课程号, c.课程名\nORDER BY 选课人数 DESC;\n\nSELECT 课程号, 课程名, 选课人数, 平均成绩, 最高分\nFROM V_CourseStat\nWHERE 选课人数 >= 3;\n说明：视图中使用 LEFT JOIN 可保留无人选修的课程（其选课人数为 0）；若仅要求统计已有选课记录，改用 INNER JOIN 亦可酌情给分。",analysis:"",difficulty:3},
  {id:"db-026",kp:"DB·存储过程与触发器",tag:"数据库原理模拟试卷",type:"short",stem:"（本题 12 分）数据库安全性、完整性与触发器综合应用。\n（1）安全性控制：写出授权语句，授予用户 U1 对\"学生\"表的 SELECT 权限并允许其转授；授予用户 U2 对\"选课\"表中\"成绩\"列的 UPDATE 权限但不允许转授；再写出回收 U1 权限的语句，并说明 CASCADE 与 RESTRICT 在回收转授权限时的区别。（4 分）\n（2）完整性约束：说明\"选课\"表中成绩列的 CHECK 约束与学号、课程号列的外键约束分别实现哪一类完整性，并写出为成绩列添加 0～100 检查约束的 SQL 语句。（4 分）\n（3）触发器：由于 CHECK 约束无法比较数据修改前后的值，请创建一个行级触发器，在\"学生\"表执行 UPDATE 时禁止修改\"学号\"（若新学号与原学号不同则拒绝修改并给出错误信息）；并说明该触发器的触发时机、触发事件、触发条件以及何种操作不会激活它。（4 分）",options:null,answer:"参考答案：\n（1）安全性控制（4 分）：三条授权/回收语句各 1 分（共 3 分），CASCADE 与 RESTRICT 区别 1 分。\nGRANT SELECT ON 学生 TO U1 WITH GRANT OPTION;\nGRANT UPDATE(成绩) ON 选课 TO U2;\nREVOKE SELECT ON 学生 FROM U1 CASCADE;\nCASCADE：回收 U1 权限时，连带回收由 U1 转授给其他用户（如 U3）的该权限；RESTRICT：若该权限已被 U1 转授给其他用户，则拒绝执行回收，直到先回收所有转授出去的权限为止。未写 GRANT OPTION 的 U2 不能转授 UPDATE(成绩) 权限。\n（2）完整性约束（4 分）：CHECK 约束实现用户定义的完整性（域/取值约束）（1 分），外键约束实现参照完整性（1 分），添加约束语句 2 分。\nALTER TABLE 选课\nADD CONSTRAINT CK_成绩范围 CHECK (成绩 IS NULL OR (成绩 >= 0 AND 成绩 <= 100));\n（3）触发器创建与触发逻辑校验（4 分）：触发器创建语句 2 分，触发时机/事件/条件与不激活情形说明 2 分。\nDELIMITER $$\nCREATE TRIGGER trg_学号不可修改\nBEFORE UPDATE ON 学生\nFOR EACH ROW\nBEGIN\n    IF NEW.学号 <> OLD.学号 THEN\n        SIGNAL SQLSTATE '45000'\n            SET MESSAGE_TEXT = '不允许修改学生学号';\n    END IF;\nEND$$\nDELIMITER ;\n触发时机：BEFORE UPDATE（在更新写入前触发，便于拦截）；触发事件：学生表上的 UPDATE 操作；触发条件：NEW.学号 <> OLD.学号；拒绝机制：用 SIGNAL SQLSTATE '45000' 抛出错误，中止本次更新并回滚该语句。该触发器为行级触发器，每行更新检查一次；INSERT、DELETE 操作以及对其他表（如课程、选课）的 UPDATE 均不会激活它；若 UPDATE 未改变学号，则条件不成立，正常放行。",analysis:"",difficulty:3},
  {"id":"dbo-001","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"single","stem":"下列不属于数据库管理系统（DBMS）主要功能的是（　　）。","options":["数据定义","数据操纵","数据库运行管理（安全性、完整性、并发控制与恢复）","编写用户业务应用程序界面"],"answer":[3],"analysis":"DBMS 提供数据定义、数据操纵、事务管理与运行管理、数据组织存储与维护等功能；用户业务应用界面属于应用程序层职责。","difficulty":2},
  {"id":"dbo-002","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"single","stem":"数据库系统（DBS）中负责数据库的建立、使用和维护的专业人员是（　　）。","options":["最终用户","数据库管理员（DBA）","应用程序员","系统分析员"],"answer":[1],"analysis":"数据库系统由数据库、DBMS、应用程序、DBA 等组成；DBA 负责数据库的规划、建立、维护与监控。","difficulty":2},
  {"id":"dbo-003","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"single","stem":"与文件系统阶段相比，数据库系统阶段数据的特点不包括（　　）。","options":["数据结构化","共享性高、冗余度低","数据独立性高","各程序各自维护独立的数据副本、无统一管理"],"answer":[3],"analysis":"数据库系统阶段数据整体结构化、共享性高冗余低、独立性高，并由 DBMS 统一管理和控制；各自维护副本是文件系统的特点。","difficulty":2},
  {"id":"dbo-004","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"single","stem":"数据模型的三要素是（　　）。","options":["数据结构、数据操作、数据的完整性约束条件","实体、属性、联系","外模式、模式、内模式","选择、投影、连接"],"answer":[0],"analysis":"数据模型由数据结构（静态特征）、数据操作（动态特征）和数据的完整性约束条件三要素组成。","difficulty":2},
  {"id":"dbo-005","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"single","stem":"数据库三级模式结构中，描述数据库全体数据的全局逻辑结构和特征的是（　　）。","options":["外模式","模式","内模式","子模式"],"answer":[1],"analysis":"模式（逻辑模式/概念模式）描述全体数据的全局逻辑结构；外模式（子模式）描述局部数据的逻辑结构；内模式描述物理存储结构。","difficulty":2},
  {"id":"dbo-006","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"single","stem":"数据库三级模式中的外模式描述的是（　　）。","options":["数据在存储介质上的物理结构","某个用户所看到的局部数据的逻辑结构","数据库全体数据的全局逻辑结构","数据的完整性约束条件"],"answer":[1],"analysis":"外模式也称子模式或用户模式，是数据库用户能够看见和使用的局部数据的逻辑结构，一个数据库可有多个外模式。","difficulty":2},
  {"id":"dbo-007","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"single","stem":"数据库三级模式中的内模式描述的是（　　）。","options":["用户视图","全体数据的全局逻辑结构","数据在数据库内部的组织方式与存储结构","概念模型"],"answer":[2],"analysis":"内模式又称存储模式，描述数据在存储介质上的组织方式、存储结构与存取方法，一个数据库只有一个内模式。","difficulty":2},
  {"id":"dbo-008","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"single","stem":"外模式/模式映像保证数据的（　　）。","options":["物理独立性","逻辑独立性","位置独立性","分布独立性"],"answer":[1],"analysis":"外模式/模式映像定义局部逻辑结构与全局逻辑结构的对应，模式改变时只需调整映像而不改外模式，保证逻辑独立性。","difficulty":2},
  {"id":"dbo-009","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"single","stem":"模式/内模式映像保证数据的（　　）。","options":["物理独立性","逻辑独立性","语义独立性","视图独立性"],"answer":[0],"analysis":"模式/内模式映像定义全局逻辑结构与物理存储结构的对应，内模式（存储结构）改变时只需调整映像，保证物理独立性。","difficulty":2},
  {"id":"dbo-010","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"single","stem":"关系模型中，二维表的“行”称为（　　）。","options":["属性","元组","域","关系模式"],"answer":[1],"analysis":"关系是二维表：行是元组，列是属性，属性的取值范围是域；关系模式是对关系的描述。","difficulty":2},
  {"id":"dbo-011","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"single","stem":"关系模型中，一个属性的取值范围称为该属性的（　　）。","options":["域","码","元数","基数"],"answer":[0],"analysis":"域是一组具有相同数据类型的值的集合，即属性的取值范围。","difficulty":2},
  {"id":"dbo-012","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"single","stem":"从关系的候选码中选定一个用来唯一标识元组，称为（　　）。","options":["主码","外码","超码","主属性"],"answer":[0],"analysis":"能唯一标识元组且不含多余属性的属性组是候选码；选定一个候选码作主码；候选码中的属性为主属性。","difficulty":2},
  {"id":"dbo-013","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"single","stem":"设关系模式 R(A,B,C,D,E)，函数依赖集 F={B→A, C→B, A→D, B→E, B→C}，则 R 的全部候选码是（　　）。","options":["B","C","B 和 C","(B, C)"],"answer":[2],"analysis":"B⁺={B,A,E,C,D}=全部属性，C⁺={C,B,A,E,D}=全部属性，故 B、C 各自都是候选码；A⁺={A,D} 不能决定全部，故候选码为 B 和 C，主属性为 B、C。","difficulty":2},
  {"id":"dbo-014","kp":"DB·关系代数","tag":"数据库原理复习提纲","type":"single","stem":"下列关系操作中，属于数据“更新”类操作的是（　　）。","options":["选择","投影","插入","连接"],"answer":[2],"analysis":"关系操作分为查询（选择、投影、连接、除、并、交、差）与更新（插入、删除、修改）；选择、投影、连接属查询。","difficulty":2},
  {"id":"dbo-015","kp":"DB·关系代数","tag":"数据库原理复习提纲","type":"single","stem":"下列运算中属于传统集合运算的是（　　）。","options":["选择、投影","并、交、差","连接、除","投影、连接"],"answer":[1],"analysis":"并、交、差是传统集合运算（要求关系相容）；选择、投影、连接、除是专门的关系运算。","difficulty":2},
  {"id":"dbo-016","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"single","stem":"SQL 查询语句中，专门用于对分组后的结果进行条件筛选的子句是（　　）。","options":["WHERE","HAVING","ORDER BY","GROUP BY"],"answer":[1],"analysis":"WHERE 在分组前筛选原始元组，不能出现聚集函数；GROUP BY 分组；HAVING 在分组后对每组结果筛选，可使用聚集函数。","difficulty":2},
  {"id":"dbo-017","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"single","stem":"关于 SQL 聚集函数 COUNT，下列说法正确的是（　　）。","options":["COUNT(列) 统计包括 NULL 在内的所有行","COUNT(*) 统计行数，COUNT(列) 忽略 NULL","COUNT(列) 只能用于数值型列","COUNT(*) 忽略 NULL 值"],"answer":[1],"analysis":"COUNT(*) 统计满足条件的行数（含 NULL 行）；COUNT(列名) 忽略该列为 NULL 的行；COUNT(DISTINCT 列) 统计不同值个数。","difficulty":2},
  {"id":"dbo-018","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"single","stem":"多表连接查询中，为避免产生笛卡尔积，必须（　　）。","options":["使用 GROUP BY","写出正确的连接条件","使用 ORDER BY","使用 DISTINCT"],"answer":[1],"analysis":"多表连接时若省略连接条件，将产生各表元组的笛卡尔积；必须在 WHERE 或 ON 中给出连接条件。","difficulty":2},
  {"id":"dbo-019","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"single","stem":"关于 SQL 视图，下列说法正确的是（　　）。","options":["视图是独立存储数据的实表","视图是虚表，不单独存储数据","视图定义后不能被查询","视图一定能任意更新"],"answer":[1],"analysis":"视图由 CREATE VIEW 视图名 AS 查询语句定义，是虚表，其数据仍来自基本表，不单独存储；视图更新受限制。","difficulty":2},
  {"id":"dbo-020","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"single","stem":"下列不属于视图作用的是（　　）。","options":["简化用户的查询书写","提供一定程度的逻辑独立性","对机密数据提供安全保护","直接提高数据的物理存储与 I/O 效率"],"answer":[3],"analysis":"视图可简化查询、提供逻辑独立性与安全保护；视图不存储数据，不能直接提高物理存储效率，且视图中的统计结果不能用 UPDATE 直接修改。","difficulty":2},
  {"id":"dbo-021","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"single","stem":"SQL 中用于回收已授予用户权限的语句是（　　）。","options":["GRANT","REVOKE","DROP","DELETE"],"answer":[1],"analysis":"GRANT 授权、REVOKE 收权；回收列级权限时必须同样指定列名，如 REVOKE UPDATE(Bdate) ON Borrow FROM U_reader。","difficulty":2},
  {"id":"dbo-022","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"single","stem":"GRANT 语句中加入 WITH GRANT OPTION 子句的含义是（　　）。","options":["允许被授权用户将该权限再转授给其他用户","允许被授权用户删除该表","回收时级联回收所有权限","禁止被授权用户转授权限"],"answer":[0],"analysis":"WITH GRANT OPTION 允许转授；未写该子句则不能转授。回收时 CASCADE 会连带回收转授出去的权限，RESTRICT 则在存在转授时拒绝回收。","difficulty":2},
  {"id":"dbo-023","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"single","stem":"仅允许用户 U_teacher 修改 SC 表的 Grade 列，正确的授权语句是（　　）。","options":["GRANT UPDATE ON SC TO U_teacher","GRANT UPDATE(Grade) ON SC TO U_teacher","GRANT ALTER(Grade) ON SC TO U_teacher","GRANT UPDATE ON SC(Grade) TO U_teacher"],"answer":[1],"analysis":"列级授权语法为 GRANT UPDATE(列名) ON 表名 TO 用户；回收时也必须带列名。","difficulty":2},
  {"id":"dbo-024","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"single","stem":"关系模型的实体完整性要求主码（　　）。","options":["可以取空值","唯一且非空","必须是自增整数","只能由单个属性构成"],"answer":[1],"analysis":"实体完整性要求主码唯一且非空，用 PRIMARY KEY 定义；参照完整性要求外码为空或等于被参照关系已存在的主码值。","difficulty":2},
  {"id":"dbo-025","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"single","stem":"为“成绩”列添加 0～100 的取值范围约束，属于（　　）。","options":["实体完整性","参照完整性","用户定义的完整性","数据加密"],"answer":[2],"analysis":"用户定义完整性是针对具体业务语义的约束，包括非空（NOT NULL）、唯一（UNIQUE）、CHECK、域约束、元组约束等；成绩范围用 CHECK 实现。","difficulty":2},
  {"id":"dbo-026","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"single","stem":"MySQL 中创建触发器使用的语句是（　　）。","options":["CREATE PROCEDURE","CREATE TRIGGER","CREATE VIEW","CREATE INDEX"],"answer":[1],"analysis":"触发器语法：CREATE TRIGGER 名 BEFORE/AFTER INSERT/UPDATE/DELETE ON 表 FOR EACH ROW；可用 SIGNAL SQLSTATE '45000' 抛出错误阻止非法数据。","difficulty":2},
  {"id":"dbo-027","kp":"DB·范式与规范化","tag":"数据库原理复习提纲","type":"single","stem":"若关系模式只存在非主属性对候选码的部分函数依赖（而不存在传递依赖），则其最高范式为（　　）。","options":["1NF","2NF","3NF","BCNF"],"answer":[0],"analysis":"2NF 要求在 1NF 基础上消除非主属性对码的部分依赖；存在部分依赖时最高仅达 1NF，不能误答 2NF。","difficulty":2},
  {"id":"dbo-028","kp":"DB·范式与规范化","tag":"数据库原理复习提纲","type":"single","stem":"在 2NF 基础上进一步消除非主属性对候选码的传递函数依赖，关系模式即达到（　　）。","options":["1NF","2NF","3NF","BCNF"],"answer":[2],"analysis":"若存在 A→B、B→C 且 A 为码、B 不为码，则非主属性 C 传递依赖码，最高为 2NF；消除传递依赖后达 3NF。","difficulty":2},
  {"id":"dbo-029","kp":"DB·范式与规范化","tag":"数据库原理复习提纲","type":"single","stem":"判断一个已满足 3NF 的关系模式是否达到 BCNF，应检查（　　）。","options":["是否还存在部分依赖","每个函数依赖的左部（决定因素）是否都包含候选码","是否存在多值依赖","是否所有属性都是主属性"],"answer":[1],"analysis":"BCNF 在 3NF 基础上要求所有决定因素都包含候选码，即每个非平凡函数依赖 X→Y 的 X 必为超码。","difficulty":2},
  {"id":"dbo-030","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"single","stem":"数据库设计的正确阶段顺序是（　　）。","options":["需求分析→概念结构设计→逻辑结构设计→物理结构设计→数据库实施→运行与维护","概念结构设计→需求分析→逻辑结构设计→物理结构设计→运行与维护","需求分析→逻辑结构设计→概念结构设计→物理结构设计→数据库实施","物理结构设计→逻辑结构设计→概念结构设计→需求分析"],"answer":[0],"analysis":"数据库设计依次经历需求分析、概念结构设计、逻辑结构设计、物理结构设计、数据库实施、运行与维护六个阶段。","difficulty":2},
  {"id":"dbo-031","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"single","stem":"数据库概念结构设计阶段的主要产出是（　　）。","options":["数据字典与数据流图","E-R 图","关系模式与外模式","存储结构与存取方法"],"answer":[1],"analysis":"需求分析产出数据字典、数据流图；概念设计产出 E-R 图；逻辑设计产出关系模式与外模式；物理设计确定存储结构与存取方法。","difficulty":2},
  {"id":"dbo-032","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"single","stem":"E-R 图转换为关系模式时，m:n 联系应（　　）。","options":["合并到 n 端实体关系中","合并到 1 端实体关系中","单独建立一个关系，主键为两端实体主键的组合","直接舍弃不转换"],"answer":[2],"analysis":"每个实体转一个关系；1:n 联系可在 n 端加入 1 端主键作外键；m:n 联系必须单独建关系，主键为两端主键组合，联系属性（如借出日期）放入该关系。","difficulty":2},
  {"id":"dbo-033","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"single","stem":"存储过程中用于接收调用者传入值的参数模式是（　　）。","options":["IN","OUT","INOUT","RETURN"],"answer":[0],"analysis":"存储过程参数模式有 IN（传入）、OUT（返回）、INOUT（既可传入又可返回）；例如 IN p_sno 传入学号，OUT p_avg 返回平均分。","difficulty":2},
  {"id":"dbo-034","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"single","stem":"MySQL 中调用已定义存储过程 sp_score('S01', @avg, @cnt) 使用的语句是（　　）。","options":["EXEC","CALL","RUN","DO"],"answer":[1],"analysis":"MySQL 用 CALL 过程名(参数) 调用存储过程，用户变量以 @ 开头，如 CALL sp_cust('C01', @total, @cnt)。","difficulty":2},
  {"id":"dbo-035","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"single","stem":"事务 ACID 特性中，“并发执行的各个事务互不干扰”指的是（　　）。","options":["原子性","一致性","隔离性","持久性"],"answer":[2],"analysis":"原子性指要么全做要么全不做；一致性指从一个一致状态到另一个一致状态；隔离性指并发事务互不干扰；持久性指提交后改变永久有效。","difficulty":2},
  {"id":"dbo-036","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"single","stem":"因磁盘损坏导致数据库文件丢失，属于（　　）。","options":["事务故障","系统故障","介质故障","死锁"],"answer":[2],"analysis":"故障分为事务故障（单个事务异常终止）、系统故障（如 OS 崩溃、断电）、介质故障（磁盘损坏等外存故障）；介质故障需先用后备副本恢复再用日志重做。","difficulty":2},
  {"id":"dbo-037","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"single","stem":"系统故障恢复时，对故障时刻已提交但可能尚未写回磁盘的事务应执行（　　）。","options":["UNDO（撤销）","REDO（重做）","无需处理","重启应用程序重跑"],"answer":[1],"analysis":"系统故障恢复：撤销（UNDO）所有未提交事务，重做（REDO）所有已提交事务；事务故障只需撤销未提交事务。","difficulty":2},
  {"id":"dbo-038","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"single","stem":"多个事务相互等待对方已持有的锁而都无法继续推进，这种现象称为（　　）。","options":["活锁","死锁","饥饿","可串行化"],"answer":[1],"analysis":"死锁是多个事务循环等待对方释放锁；活锁是某事务因被反复抢占而长期等待资源却无其他事务阻塞；死锁预防常用一次封锁法、顺序封锁法。","difficulty":2},
  {"id":"dbo-039","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"single","stem":"两段锁协议（2PL）能够保证并发调度的（　　）。","options":["可串行化","绝对不会发生死锁","吞吐量最大","不会产生活锁"],"answer":[0],"analysis":"两段锁协议保证并发调度的可串行化，但不避免死锁（因事务仍可能互相等待加锁）；共享锁（S）相容，排他锁（X）互斥。","difficulty":2},
  {"id":"dbo-040","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"multiple","stem":"数据库系统（DBS）的组成包括（多选）？","options":["数据库（DB）","数据库管理系统（DBMS）","应用程序","数据库管理员（DBA）"],"answer":[0,1,2,3],"analysis":"数据库系统由数据库、DBMS、应用程序和 DBA 等组成；DBMS 是核心软件。","difficulty":2},
  {"id":"dbo-041","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"multiple","stem":"数据库系统阶段数据的特点包括（多选）？","options":["数据结构化","共享性高、冗余度低","数据独立性高","由 DBMS 统一管理和控制"],"answer":[0,1,2,3],"analysis":"这是数据库系统阶段区别于文件系统阶段的四个典型特点。","difficulty":2},
  {"id":"dbo-042","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"multiple","stem":"关于数据库三级模式结构，下列说法正确的有（多选）？","options":["模式描述数据库全体数据的全局逻辑结构","外模式是局部数据的逻辑结构（用户视图）","内模式是数据在数据库内部的组织方式","一个数据库可以有多个模式"],"answer":[0,1,2],"analysis":"一个数据库只有一个模式、一个内模式，但可有多个外模式；故“多个模式”错误。","difficulty":2},
  {"id":"dbo-043","kp":"DB·关系代数","tag":"数据库原理复习提纲","type":"multiple","stem":"关系模型的查询操作包括（多选）？","options":["选择","投影","连接","除"],"answer":[0,1,2,3],"analysis":"关系查询运算包括选择、投影、连接、除以及传统集合运算并、交、差；更新操作为插入、删除、修改。","difficulty":2},
  {"id":"dbo-044","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"multiple","stem":"SQL 数据查询的基本结构中包含的子句有（多选）？","options":["SELECT—FROM","WHERE","GROUP BY—HAVING","ORDER BY"],"answer":[0,1,2,3],"analysis":"基本结构为 SELECT—FROM—WHERE—GROUP BY—HAVING—ORDER BY；WHERE 分组前筛选，HAVING 分组后筛选。","difficulty":2},
  {"id":"dbo-045","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"multiple","stem":"下列属于 SQL 聚集函数的有（多选）？","options":["COUNT","SUM","AVG","MAX、MIN"],"answer":[0,1,2,3],"analysis":"五大聚集函数为 COUNT、SUM、AVG、MAX、MIN；COUNT(列) 忽略 NULL，COUNT(*) 统计行数。","difficulty":2},
  {"id":"dbo-046","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"multiple","stem":"视图的作用包括（多选）？","options":["简化查询","提供一定程度的逻辑独立性","对机密数据提供安全保护","视图更新不受任何限制"],"answer":[0,1,2],"analysis":"视图是虚表，可简化查询、提供逻辑独立性与安全保护，但视图更新受限制，统计结果不能直接用 UPDATE 修改。","difficulty":2},
  {"id":"dbo-047","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"multiple","stem":"关系模型的三类完整性约束包括（多选）？","options":["实体完整性","参照完整性","用户定义的完整性","自主存取控制"],"answer":[0,1,2],"analysis":"三类完整性为实体完整性、参照完整性、用户定义完整性；自主存取控制属安全性控制范畴，不是完整性约束。","difficulty":2},
  {"id":"dbo-048","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"multiple","stem":"实现用户定义完整性可使用哪些约束（多选）？","options":["NOT NULL（非空）","UNIQUE（唯一）","CHECK（取值检查）","域约束与元组约束"],"answer":[0,1,2,3],"analysis":"用户定义完整性用于满足具体业务语义，包括非空、唯一、CHECK 约束、域约束和元组约束等。","difficulty":2},
  {"id":"dbo-049","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"multiple","stem":"数据库设计的完整阶段包括（多选）？","options":["需求分析、概念结构设计","逻辑结构设计、物理结构设计","数据库实施","运行与维护"],"answer":[0,1,2,3],"analysis":"数据库设计六个阶段依次为需求分析、概念结构设计、逻辑结构设计、物理结构设计、数据库实施、运行与维护。","difficulty":2},
  {"id":"dbo-050","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"multiple","stem":"事务的 ACID 特性包括（多选）？","options":["原子性、一致性","隔离性","持久性","可串行性（隔离性实现的目标，非 ACID 之一）"],"answer":[0,1,2],"analysis":"ACID 为原子性（Atomicity）、一致性（Consistency）、隔离性（Isolation）、持久性（Durability）；可串行化是并发调度正确性的判据。","difficulty":2},
  {"id":"dbo-051","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"multiple","stem":"预防死锁的常用方法有（多选）？","options":["一次封锁法","顺序封锁法","破坏死锁产生的必要条件","两段锁协议（只保证可串行化，不防死锁）"],"answer":[0,1,2],"analysis":"一次封锁法与顺序封锁法通过破坏死锁必要条件预防死锁；两段锁协议保证可串行化但不能避免死锁。","difficulty":2},
  {"id":"dbo-052","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"judge","stem":"数据库系统阶段，各应用程序仍各自维护独立的数据副本，由文件系统直接管理数据。（　）","options":["正确","错误"],"answer":[1],"analysis":"这是文件系统阶段的特点；数据库系统阶段数据结构化、共享性高冗余低，由 DBMS 统一管理控制。","difficulty":1},
  {"id":"dbo-053","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"judge","stem":"数据模型的三要素是数据结构、数据操作和数据的完整性约束条件。（　）","options":["正确","错误"],"answer":[0],"analysis":"数据结构描述静态特征，数据操作描述动态特征，完整性约束条件保证数据正确有效。","difficulty":1},
  {"id":"dbo-054","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"judge","stem":"外模式/模式映像保证数据的物理独立性。（　）","options":["正确","错误"],"answer":[1],"analysis":"外模式/模式映像保证逻辑独立性；模式/内模式映像保证物理独立性。","difficulty":1},
  {"id":"dbo-055","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"judge","stem":"模式/内模式映像定义全局逻辑结构与物理存储结构的对应，保证物理独立性。（　）","options":["正确","错误"],"answer":[0],"analysis":"内模式（存储结构）改变时，只需调整模式/内模式映像，模式与外模式不变，即物理独立性。","difficulty":1},
  {"id":"dbo-056","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"judge","stem":"候选码中的属性称为主属性，不包含在任何候选码中的属性称为非主属性。（　）","options":["正确","错误"],"answer":[0],"analysis":"候选码中的属性为主属性，其余为非主属性。","difficulty":1},
  {"id":"dbo-057","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"judge","stem":"关系模型中，二维表的列称为元组，属性的取值范围称为域。（　）","options":["正确","错误"],"answer":[1],"analysis":"二维表的行称为元组，列称为属性；属性的取值范围才称为域。","difficulty":1},
  {"id":"dbo-058","kp":"DB·关系代数","tag":"数据库原理复习提纲","type":"judge","stem":"关系代数中的选择运算是沿垂直方向选取若干属性列组成新关系。（　）","options":["正确","错误"],"answer":[1],"analysis":"选择 σ 按谓词筛选元组，是水平方向运算；投影 π 选取属性列，才是垂直方向运算。","difficulty":1},
  {"id":"dbo-059","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"judge","stem":"SQL 中 WHERE 子句在分组前筛选元组，HAVING 子句在分组后筛选分组结果。（　）","options":["正确","错误"],"answer":[0],"analysis":"WHERE 不能出现聚集函数，分组后的条件（如 AVG(Score)>80）必须写在 HAVING 中。","difficulty":1},
  {"id":"dbo-060","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"judge","stem":"COUNT(列) 忽略 NULL 值，COUNT(*) 统计满足条件的行数。（　）","options":["正确","错误"],"answer":[0],"analysis":"若要求统计选课记录数应使用 COUNT(*)，统计有成绩人数用 COUNT(成绩)，两者含义不同。","difficulty":1},
  {"id":"dbo-061","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"judge","stem":"视图是虚表，其数据并不单独存储，仍来自基本表。（　）","options":["正确","错误"],"answer":[0],"analysis":"CREATE VIEW 视图名 AS 查询语句只保存定义，不单独存储数据。","difficulty":1},
  {"id":"dbo-062","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"judge","stem":"视图中由聚集函数得到的统计结果可以直接用 UPDATE 修改。（　）","options":["正确","错误"],"answer":[1],"analysis":"视图更新受限制，含 GROUP BY、聚集函数或 DISTINCT 等统计结果的视图不能直接 UPDATE。","difficulty":1},
  {"id":"dbo-063","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"judge","stem":"GRANT 授权时未写 WITH GRANT OPTION，被授权用户不能把该权限转授给其他用户。（　）","options":["正确","错误"],"answer":[0],"analysis":"WITH GRANT OPTION 才允许转授；回收转授权限时 CASCADE 会连带回收，RESTRICT 会拒绝回收。","difficulty":1},
  {"id":"dbo-064","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"judge","stem":"收回列级修改权限时，REVOKE 语句只需指定表名，不必指定列名。（　）","options":["正确","错误"],"answer":[1],"analysis":"列级授权与收回都须指定列名，如 REVOKE UPDATE(Bdate) ON Borrow FROM U_reader。","difficulty":1},
  {"id":"dbo-065","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"judge","stem":"实体完整性要求关系的主码取值唯一且不能为空值。（　）","options":["正确","错误"],"answer":[0],"analysis":"主码用 PRIMARY KEY 定义，DBMS 自动保证唯一且非空。","difficulty":1},
  {"id":"dbo-066","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"judge","stem":"触发器由 INSERT、UPDATE、DELETE 等事件驱动，可实现复杂的完整性检查；MySQL 中常用 SIGNAL SQLSTATE 报错阻止非法数据。（　）","options":["正确","错误"],"answer":[0],"analysis":"触发器是事件驱动的特殊过程，可检查数据修改前后的值（CHECK 无法做到），非法时以 SIGNAL SQLSTATE '45000' 抛出错误。","difficulty":1},
  {"id":"dbo-067","kp":"DB·范式与规范化","tag":"数据库原理复习提纲","type":"judge","stem":"第一范式（1NF）要求消除非主属性对候选码的部分函数依赖。（　）","options":["正确","错误"],"answer":[1],"analysis":"1NF 只要求属性不可再分、每个分量为原子值；消除部分依赖是 2NF 的要求。","difficulty":1},
  {"id":"dbo-068","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"judge","stem":"E-R 图转换为关系模式时，m:n 联系必须单独建立一个关系，主键为两端实体主键的组合。（　）","options":["正确","错误"],"answer":[0],"analysis":"m:n 联系不能合并到任一实体端，必须单独建关系；联系属性（如借出日期、参与日期）放入该关系。","difficulty":1},
  {"id":"dbo-069","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"judge","stem":"介质故障的恢复策略是先用后备副本（数据转储）把数据库恢复到最近某个一致状态，再用日志文件重做已提交事务。（　）","options":["正确","错误"],"answer":[0],"analysis":"建立冗余数据最常用数据转储与登记日志；介质故障损坏外存，需后备副本 + 日志重做配合恢复。","difficulty":1},
  {"id":"dbo-070","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"judge","stem":"活锁是指两个或多个事务相互等待对方释放锁而永远无法推进。（　）","options":["正确","错误"],"answer":[1],"analysis":"相互等待对方释放锁是死锁；活锁是某事务长期等待资源却始终得不到调度（可能被反复抢占）。","difficulty":1},
  {"id":"dbo-071","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"judge","stem":"两段锁协议可以保证并发调度的可串行化，但不能避免死锁。（　）","options":["正确","错误"],"answer":[0],"analysis":"2PL 将加锁与解锁分为增长与收缩两阶段，保证可串行化；死锁仍可能发生，需另用一次封锁法、顺序封锁法等预防。","difficulty":1},
  {"id":"dbo-072","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"blank","stem":"数据模型的三要素是____________、____________和____________。","options":null,"answer":["数据结构","数据操作","数据的完整性约束条件||完整性约束条件"],"analysis":"数据结构描述系统的静态特征，数据操作描述动态特征，完整性约束条件保证数据的正确、有效与相容。","difficulty":2},
  {"id":"dbo-073","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"blank","stem":"数据库系统的三级模式结构由____________、____________和____________组成。","options":null,"answer":["外模式","模式","内模式"],"analysis":"外模式（子模式/用户模式）是局部逻辑结构，模式是全局逻辑结构，内模式（存储模式）是物理存储结构。","difficulty":2},
  {"id":"dbo-074","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"blank","stem":"____________/模式映像保证数据的逻辑独立性，模式/____________映像保证数据的物理独立性。","options":null,"answer":["外模式","内模式"],"analysis":"两级映像把三级模式联系起来，分别实现逻辑独立性与物理独立性。","difficulty":2},
  {"id":"dbo-075","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"blank","stem":"关系模型中，二维表的行称为____________，列称为____________，属性的取值范围称为____________。","options":null,"answer":["元组","属性","域"],"analysis":"关系是二维表：元组（行）、属性（列）、域（取值范围），关系模式是对关系的描述。","difficulty":2},
  {"id":"dbo-076","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"blank","stem":"能唯一标识元组且不含多余属性的属性组称为____________，从中选定一个作为____________。","options":null,"answer":["候选码","主码"],"analysis":"候选码是最小的超码；选定一个候选码为主码，候选码中的属性为主属性。","difficulty":2},
  {"id":"dbo-077","kp":"DB·关系代数","tag":"数据库原理复习提纲","type":"blank","stem":"关系模型的查询操作包括选择、投影、____________、除、并、交、差；更新操作包括插入、删除、____________。","options":null,"answer":["连接","修改||更新"],"analysis":"并、交、差属传统集合运算，选择、投影、连接、除属专门的关系运算；更新含插入、删除、修改。","difficulty":2},
  {"id":"dbo-078","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"blank","stem":"SQL 数据查询的基本结构为 SELECT—FROM—____________—GROUP BY—____________—ORDER BY。","options":null,"answer":["WHERE","HAVING"],"analysis":"WHERE 在分组前筛选，GROUP BY 分组，HAVING 在分组后筛选，ORDER BY 排序。","difficulty":2},
  {"id":"dbo-079","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"blank","stem":"SQL 的聚集函数包括 COUNT、____________、AVG、MAX 和____________。","options":null,"answer":["SUM","MIN"],"analysis":"五大聚集函数为 COUNT、SUM、AVG、MAX、MIN；COUNT(列) 忽略 NULL，COUNT(*) 统计行数。","difficulty":2},
  {"id":"dbo-080","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"blank","stem":"定义视图的语句为 CREATE ____________ 视图名 AS 查询语句；视图是____________，不单独存储数据。","options":null,"answer":["VIEW","虚表"],"analysis":"视图只保存查询定义，数据来自基本表；可简化查询、提供逻辑独立性与安全保护，但更新受限制。","difficulty":2},
  {"id":"dbo-081","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"blank","stem":"SQL 中授权使用____________语句，回收权限使用____________语句；加上____________短语允许被授权者转授权限。","options":null,"answer":["GRANT","REVOKE","WITH GRANT OPTION"],"analysis":"自主存取控制通过 GRANT/REVOKE 实现对表、列或视图的权限管理；WITH GRANT OPTION 决定能否转授。","difficulty":2},
  {"id":"dbo-082","kp":"DB·完整性约束","tag":"数据库原理复习提纲","type":"blank","stem":"关系模型的三类完整性约束是____________完整性、____________完整性和用户定义的完整性。","options":null,"answer":["实体","参照"],"analysis":"实体完整性约束主码唯一非空，参照完整性约束外码取值，用户定义完整性满足具体业务语义。","difficulty":2},
  {"id":"dbo-083","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"blank","stem":"触发器语法为 CREATE TRIGGER 名 BEFORE/AFTER ____________ ON 表 FOR EACH ROW；非法数据可用____________报错阻止写入。","options":null,"answer":["INSERT/UPDATE/DELETE||INSERT、UPDATE、DELETE","SIGNAL SQLSTATE"],"analysis":"触发器由 Insert/Update/Delete 事件驱动，MySQL 用 SIGNAL SQLSTATE '45000' 抛出错误中止操作。","difficulty":2},
  {"id":"dbo-084","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"blank","stem":"存储过程的参数模式有____________、____________和 INOUT；MySQL 中调用存储过程使用____________语句。","options":null,"answer":["IN","OUT","CALL"],"analysis":"IN 传入、OUT 返回、INOUT 双向；调用形如 CALL sp_cust('C01', @total, @cnt)，用户变量以 @ 开头。","difficulty":2},
  {"id":"dbo-085","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"blank","stem":"数据库设计的六个阶段依次为需求分析、概念结构设计、____________、物理结构设计、数据库实施和____________。","options":null,"answer":["逻辑结构设计","运行与维护"],"analysis":"需求分析产出数据字典/数据流图，概念设计产出 E-R 图，逻辑设计产出关系模式/外模式，物理设计确定存储结构与存取方法。","difficulty":2},
  {"id":"dbo-086","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"blank","stem":"事务的 ACID 特性包括原子性、一致性、____________和____________。","options":null,"answer":["隔离性","持久性"],"analysis":"隔离性指并发事务互不干扰；持久性指事务一旦提交，其对数据库的改变永久有效。","difficulty":2},
  {"id":"dbo-087","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"blank","stem":"数据库恢复中建立冗余数据最常用的两项技术是____________和____________。","options":null,"answer":["数据转储||数据备份","登记日志文件||日志文件"],"analysis":"数据转储（后备副本）与日志文件配合，用于事务故障、系统故障、介质故障的恢复。","difficulty":2},
  {"id":"dbo-088","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"blank","stem":"事务故障恢复时____________未提交事务；系统故障恢复时____________已提交事务、____________未提交事务。","options":null,"answer":["撤销||UNDO","重做||REDO","撤销||UNDO"],"analysis":"事务故障 UNDO 未提交事务；系统故障 REDO 已提交、UNDO 未提交；介质故障先后备副本恢复再 REDO。","difficulty":2},
  {"id":"dbo-089","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"blank","stem":"死锁预防的两种常用方法是____________法和____________法；两段锁协议用于保证并发调度的____________。","options":null,"answer":["一次封锁","顺序封锁","可串行化"],"analysis":"一次封锁法与顺序封锁法通过破坏死锁必要条件预防死锁；2PL 保证可串行化但不避免死锁。","difficulty":2},
  {"id":"dbo-090","kp":"DB·数据库基本概念与DBMS","tag":"数据库原理复习提纲","type":"short","stem":"简述数据库管理系统（DBMS）的主要功能，以及数据库系统阶段数据的主要特点。","options":null,"answer":"DBMS 主要功能：\n（1）数据定义功能（DDL）：定义数据库的模式、表、视图、索引等；\n（2）数据操纵功能（DML）：实现数据查询与插入、删除、修改；\n（3）数据库运行管理：提供安全性控制、完整性检查、并发控制与事务管理/故障恢复，保证数据正确与一致；\n（4）数据组织、存储与管理，以及数据库的建立、维护、转储与恢复。\n\n数据库系统阶段数据的特点：\n①数据结构化（整体结构化，数据之间有联系）；\n②数据共享性高、冗余度低、易扩充；\n③数据独立性高（逻辑独立性与物理独立性）；\n④由 DBMS 统一管理和控制（安全、完整、并发、恢复）。","analysis":"DBMS 是数据库系统的核心软件，负责数据定义、操纵与运行管理；与文件系统相比，数据库系统实现整体结构化、共享高冗余低、独立性高与统一管理。","difficulty":2},
  {"id":"dbo-091","kp":"DB·三级模式与数据独立性","tag":"数据库原理复习提纲","type":"short","stem":"简述数据库的三级模式结构与两级映像，并说明它们如何保证数据独立性。","options":null,"answer":"三级模式结构：\n（1）外模式（子模式/用户模式）：某个用户或应用程序所看到的局部数据的逻辑结构，一个数据库可有多个外模式；\n（2）模式（逻辑模式）：数据库全体数据的全局逻辑结构与特征，一个数据库只有一个模式；\n（3）内模式（存储模式）：数据在数据库内部的组织方式、存储结构与存取方法，一个数据库只有一个内模式。\n\n两级映像与数据独立性：\n①外模式/模式映像：定义各外模式与全局模式的对应。当模式改变（如增加新的关系/属性）时，只需修改相应映像而外模式不变，应用程序不必修改，保证数据的逻辑独立性；\n②模式/内模式映像：定义全局逻辑结构与物理存储结构的对应。当内模式改变（如改变存储结构或索引方式）时，只需修改该映像而模式与外模式不变，保证数据的物理独立性。","analysis":"外模式/模式映像 → 逻辑独立性；模式/内模式映像 → 物理独立性。三级模式把用户视图、全局逻辑与物理存储分离，是数据独立性的结构基础。","difficulty":2},
  {"id":"dbo-092","kp":"DB·关系数据结构与码","tag":"数据库原理复习提纲","type":"short","stem":"设关系模式 R(A,B,C,D,E)，函数依赖集 F={B→A, C→B, A→D, B→E, B→C}。求 R 的全部候选码、主属性与非主属性，并写出推导过程。","options":null,"answer":"求属性闭包（所有属性均出现在 F 的右侧，需逐一考察左侧属性）：\nB⁺：由 B→A、B→E、B→C，再由 A→D、C→B，得 {A,B,C,D,E}=全部属性，故 B 是候选码；\nC⁺：由 C→B，再由 B→A、B→E、B→C、A→D，得 {A,B,C,D,E}=全部属性，故 C 是候选码；\nA⁺={A,D}，不能决定全部属性，A 不是候选码；D、E 不出现在任何依赖左部，更不是候选码；且 B、C 均为单属性，已是最小的。\n\n结论：\n全部候选码：B 和 C（两个单属性候选码）；\n主属性：B、C；\n非主属性：A、D、E。","analysis":"候选码是能唯一标识元组且不含多余属性的属性组，即其闭包包含全部属性且自身最小。注意本题有 B、C 两个候选码，须全部写出。","difficulty":2},
  {"id":"dbo-093","kp":"DB·SQL数据定义与查询","tag":"数据库原理复习提纲","type":"short","stem":"教师—课程—授课数据库：T(Tno,Tname,Dept)、C(Cno,Cname)、TC(Tno,Cno,Hours,Score)。按要求写出 SQL 语句：\n（1）查询计算机系教师授课的课程名、课时和成绩；\n（2）按教师统计平均成绩大于 80 且授课门数不多于 3 的教师号、平均成绩，并按平均分升序排列；\n（3）将上“数据库”课程的教师的上课时长统一加 2 小时，要求使用带子查询的 UPDATE。","options":null,"answer":"（1）三表连接查询：\nSELECT C.Cname, TC.Hours, TC.Score\nFROM T, C, TC\nWHERE T.Tno = TC.Tno AND C.Cno = TC.Cno AND T.Dept = '计算机系';\n\n（2）分组统计：\nSELECT Tno, AVG(Score) AS avg_score\nFROM TC\nGROUP BY Tno\nHAVING AVG(Score) > 80 AND COUNT(*) <= 3\nORDER BY avg_score ASC;\n（说明：分组后条件必须写在 HAVING，WHERE 不能筛选聚集结果；COUNT(*) 统计授课记录数，COUNT(Score) 不统计 NULL。）\n\n（3）带子查询的 UPDATE：\nUPDATE TC\nSET Hours = Hours + 2\nWHERE Cno IN (SELECT Cno FROM C WHERE Cname = '数据库');","analysis":"多表连接必须先写连接条件 T.Tno=TC.Tno、C.Cno=TC.Cno；分组条件用 HAVING、排序用 ORDER BY AVG(Score) ASC；更新题先用子查询由 Cname 求 Cno 再限定更新范围。","difficulty":2},
  {"id":"dbo-094","kp":"DB·存取控制与授权","tag":"数据库原理复习提纲","type":"short","stem":"图书借阅库：Reader(Rno,Rname,Dept)、Book(Bno,Bname)、Borrow(Rno,Bno,Bdate,Rdate)。完成：\n（1）创建按系统计借阅册数的视图；\n（2）授予 U_reader 查询 Borrow 表及修改 Bdate 列的权限，再收回 Bdate 列修改权；\n（3）创建 INSERT 触发器，若归还日期早于借出日期或借阅日期为空，则报错并阻止插入。","options":null,"answer":"（1）创建视图：\nCREATE VIEW v_Dept_BorrowCount(Dept, borrow_total)\nAS\nSELECT Dept, COUNT(Borrow.Rno)\nFROM Reader, Borrow\nWHERE Reader.Rno = Borrow.Rno\nGROUP BY Dept;\n\n（2）表级与列级授权、回收列级权限：\nGRANT SELECT ON Borrow TO U_reader;\nGRANT UPDATE(Bdate) ON Borrow TO U_reader;\nREVOKE UPDATE(Bdate) ON Borrow FROM U_reader;\n（回收列级权限必须带列名；视图中的统计结果不能直接用 UPDATE 修改。）\n\n（3）INSERT 触发器：\nDELIMITER //\nCREATE TRIGGER tri_borrow_check_insert\nBEFORE INSERT ON Borrow\nFOR EACH ROW\nBEGIN\n    IF (NEW.Bdate IS NULL) OR (NEW.Rdate < NEW.Bdate) THEN\n        SIGNAL SQLSTATE '45000'\n        SET MESSAGE_TEXT = '错误：借阅日期不能为空，归还日期不能早于借出日期！';\n    END IF;\nEND //\nDELIMITER ;\n（用 BEFORE INSERT、FOR EACH ROW、NEW.列名判断，MySQL 用 SIGNAL SQLSTATE '45000' 抛错而非普通 SELECT。）","analysis":"视图按 Dept 分组并用 COUNT(*) 统计借阅册数；表级权限与列级权限分开写，回收列权限要带列名；触发器用 BEFORE INSERT + NEW.列名 + SIGNAL SQLSTATE 拦截非法插入。","difficulty":2},
  {"id":"dbo-095","kp":"DB·范式与规范化","tag":"数据库原理复习提纲","type":"short","stem":"简述 1NF、2NF、3NF、BCNF 的定义与逐级消除的依赖类型。并分析：关系“参与(工号,项目号,角色,开始日期,结束日期)”中存在函数依赖 项目号→角色、(工号,项目号)→开始日期、(工号,项目号)→结束日期，求其最高范式并给出分解方案。","options":null,"answer":"各级范式：\n（1）1NF：每个分量都是不可再分的原子值；\n（2）2NF：在 1NF 基础上消除非主属性对候选码的部分函数依赖；\n（3）3NF：在 2NF 基础上消除非主属性对候选码的传递函数依赖；\n（4）BCNF：在 3NF 基础上，所有函数依赖的决定因素（左部）都包含候选码。\n\n参与关系分析：\n①候选码：(工号,项目号)；主属性：工号、项目号；非主属性：角色、开始日期、结束日期。\n②项目号→角色：非主属性“角色”只依赖候选码的一部分（项目号），存在部分函数依赖，故原“参与”最高为 1NF，不满足 2NF。\n\n分解方案：\n· 项目（项目号，项目名，角色）：函数依赖 项目号→项目名、项目号→角色，候选码为项目号，非主属性完全依赖码且无传递依赖，决定因素含码，满足 BCNF；\n· 参与（工号，项目号，开始日期，结束日期）：函数依赖 (工号,项目号)→开始日期、(工号,项目号)→结束日期，候选码为 (工号,项目号)，满足 BCNF。\n注意：存在部分依赖应判为 1NF，不能误答 2NF；联系属性是否依赖整个主键要依据业务语义判断。","analysis":"逐级规范化：1NF 原子性 → 2NF 消部分依赖 → 3NF 消传递依赖 → BCNF 决定因素含码。角色只依赖项目号构成对复合码的部分依赖，故原参与仅 1NF，需按项目与参与拆分至 BCNF。","difficulty":2},
  {"id":"dbo-096","kp":"DB·数据库设计与E-R图","tag":"数据库原理复习提纲","type":"short","stem":"简述数据库设计的六个阶段及各阶段的主要产出，并说明 E-R 图转换为关系模式时 1:n 联系与 m:n 联系的处理规则及联系属性的归属。","options":null,"answer":"六个阶段及主要产出：\n（1）需求分析：产出数据字典、数据流图等；\n（2）概念结构设计：产出 E-R 图（实体、属性、联系及 1:1、1:n、m:n，联系本身的属性画在联系上）；\n（3）逻辑结构设计：将 E-R 图转换为关系模式、外模式；\n（4）物理结构设计：确定数据的存储结构与存取方法（索引等）；\n（5）数据库实施：建立数据库、装载数据、编制与调试应用程序；\n（6）数据库运行与维护：运行、监控、转储恢复与调整优化。\n\nE-R 图转关系模式规则：\n· 每个实体转换为一个关系模式，实体属性即关系属性，实体主键即关系主键；\n· 1:n 联系：通常在 n 端关系中加入 1 端实体的主键作为外键（如将出版社号放入图书关系）；\n· m:n 联系：必须单独建立一个关系，其主键为两端实体主键的组合，同时标注两端外键及引用关系；\n· 联系自身属性（如“加入日期”“借出日期”“归还日期”“参与日期”）应放入 m:n 联系生成的关系中，不能遗漏也不能错放到某一实体中。","analysis":"设计流程六阶段各有明确产出；转换核心是“实体转关系、1:n 在 n 端加外键、m:n 单独建关系且主键为两端主键组合”，联系属性随联系走。","difficulty":2},
  {"id":"dbo-097","kp":"DB·存储过程与触发器","tag":"数据库原理复习提纲","type":"short","stem":"某电商数据库有订单表 Sale(Ono, Cno, Amount)（Ono 订单号、Cno 客户号、Amount 金额）。\n（1）Cno 为客户号列，p_cno 为输入客户号。创建存储过程 sp_cust，求该客户的订单总金额和订单笔数，补全【1】～【7】：\nCREATE PROCEDURE sp_cust(【1】______ p_cno VARCHAR(10),\n    【2】______ p_total DECIMAL(10,2), 【3】______ p_cnt INT)\nBEGIN\n    SELECT 【4】______(Amount), 【5】______(Amount) 【6】______ p_total, p_cnt\n    FROM Sale WHERE Sale.Cno = 【7】______;\nEND;\n（2）补全测试代码【8】～【10】：客户 'C01' 三笔订单金额为 120、80 和 NULL，统计正确时返回 1。\n【8】______ sp_cust('C01', @total, @cnt);\nSELECT (@total = 【9】______ AND @cnt = 【10】______) AS passed;","options":null,"answer":"参考答案：\n【1】IN　【2】OUT　【3】OUT　【4】SUM　【5】COUNT　【6】INTO　【7】p_cno　【8】CALL　【9】200　【10】2\n\n完整语句：\nCREATE PROCEDURE sp_cust(IN p_cno VARCHAR(10),\n    OUT p_total DECIMAL(10,2), OUT p_cnt INT)\nBEGIN\n    SELECT SUM(Amount), COUNT(Amount) INTO p_total, p_cnt\n    FROM Sale WHERE Sale.Cno = p_cno;\nEND;\nCALL sp_cust('C01', @total, @cnt);\nSELECT (@total = 200 AND @cnt = 2) AS passed;\n\n说明：SUM 忽略 NULL，故总金额为 120+80=200；COUNT(Amount) 也忽略 NULL，故订单笔数为 2；OUT 参数通过 SELECT ... INTO 赋值，调用时用 CALL 与 @ 用户变量接收。","analysis":"IN 传入客户号，OUT 返回总金额与笔数；SELECT 聚集结果用 INTO 赋给 OUT 参数；SUM 与 COUNT(列) 均忽略 NULL，故 120+80=200、笔数为 2；用 CALL 调用。","difficulty":2},
  {"id":"dbo-098","kp":"DB·事务与故障恢复","tag":"数据库原理复习提纲","type":"short","stem":"简述事务的定义与 ACID 特性，以及事务故障、系统故障、介质故障三类故障各自的恢复策略。","options":null,"answer":"事务定义：事务是用户定义的一个数据库操作序列，这些操作要么全做、要么全不做，是一个不可分割的工作单位；定义语句为 BEGIN TRANSACTION、COMMIT（提交）、ROLLBACK（回滚）。\n\nACID 特性：\n①原子性（Atomicity）：事务中的操作要么全部完成，要么全部不做；\n②一致性（Consistency）：事务执行结果必须使数据库从一个一致性状态变到另一个一致性状态；\n③隔离性（Isolation）：并发执行的事务之间互不干扰；\n④持久性（Durability）：事务一旦提交，其对数据库的改变是永久的。\n\n三类故障与恢复策略（冗余数据最常用数据转储与登记日志文件）：\n①事务故障：事务运行至某点异常终止，恢复子系统撤销（UNDO）该未提交事务已做的修改；\n②系统故障（如 OS 崩溃、断电）：撤销（UNDO）故障时刻所有未提交事务，重做（REDO）所有已提交但可能尚未写回磁盘的事务；\n③介质故障（磁盘损坏）：装入最近的后备副本（数据转储）恢复到一致状态，再借助日志文件重做（REDO）副本建立之后已提交的事务。","analysis":"事务“要么全做要么全不做”，ACID 为原子、一致、隔离、持久；恢复核心是 UNDO 未提交、REDO 已提交，介质故障还需后备副本配合。","difficulty":2},
  {"id":"dbo-099","kp":"DB·并发控制与封锁","tag":"数据库原理复习提纲","type":"short","stem":"简述活锁与死锁的区别、死锁的预防方法，以及共享锁/排他锁与两段锁协议在并发控制中的作用。","options":null,"answer":"活锁与死锁：\n· 活锁：某个事务因长期等待资源（或被反复抢占）而无法继续推进，但并无其他事务被它阻塞，系统整体仍在运行；\n· 死锁：两个或多个事务各自持有部分锁并相互等待对方释放锁，形成循环等待，若无外力干预谁也无法继续。\n\n死锁预防：通过破坏死锁产生的必要条件降低发生概率，常用一次封锁法（事务开始时一次性申请全部所需锁）与顺序封锁法（按预定顺序加锁），此外还有超时法、等待图法等死锁检测与解除手段。\n\n封锁与两段锁协议：\n· 共享锁（S 锁）：用于读，S 与 S 相容；排他锁（X 锁）：用于写，与 S、X 均互斥；不同级别的封锁协议保证读脏数据、不可重复读等并发问题得到控制；\n· 两段锁协议（2PL）：事务分加锁阶段（只加锁不释放）与解锁阶段（只释放不加锁），可保证并发调度的可串行化，但 2PL 不能避免死锁。","analysis":"活锁是单方长期等待、死锁是循环互等；一次封锁法与顺序封锁法预防死锁；S 锁相容、X 锁互斥，两段锁协议保证可串行化但不防死锁。","difficulty":2},
];

/* ============================================================
 * 知识点树（SUBJECTS）：学科 → 章节 → 知识点（叶子）
 * ------------------------------------------------------------
 * 站点按此结构展示树形知识点导航。约定：
 *   1. 叶子名称必须与题目（QUESTIONS）的 kp 字段完全一致；
 *   2. 题库中出现但未挂到树上的知识点，站点自动归入"未归类"分支；
 *   3. 新增学科 / 章节 / 知识点时，向 SUBJECTS 对应层级追加即可。
 * ============================================================ */

const SUBJECTS = [




  {
    name: "Web 前端技术",
    children: [
      {
        name: "HTML",
        children: [
          "HTML·文档结构与基本标签",
          "HTML·行内标签与表单元素",
          "HTML·DOCTYPE与H5新特性"
        ]
      },
      {
        name: "CSS",
        children: [
          "CSS·语法与引入方式",
          "CSS·选择器",
          "CSS·字体文本与列表",
          "CSS·背景渐变与盒子模型",
          "CSS·浮动定位与居中"
        ]
      },
      {
        name: "JS 基础与 BOM",
        children: [
          "JS·变量与数据类型",
          "JS·字符串与数组",
          "JS·运算符与流程控制",
          "JS·事件基础与BOM",
          "JS·Date与Math",
          "JS·定时器"
        ]
      }
    ]
  },
  {
    name: "操作系统",
    children: [
      {
        name: "概述与类型",
        children: [
          "OS·操作系统概述",
          "OS·操作系统类型与特征"
        ]
      },
      {
        name: "进程管理",
        children: [
          "OS·进程概念与控制",
          "OS·同步互斥与信号量"
        ]
      },
      {
        name: "处理机调度与死锁",
        children: [
          "OS·处理机调度",
          "OS·死锁"
        ]
      },
      {
        name: "存储管理",
        children: [
          "OS·内存分配与重定位",
          "OS·虚拟存储与页面置换"
        ]
      },
      {
        name: "文件管理",
        children: [
          "OS·文件与目录"
        ]
      },
      {
        name: "设备管理与接口",
        children: [
          "OS·设备管理",
          "OS·用户接口与Linux命令"
        ]
      }
    ]
  },
  {
    name: "离散数学",
    children: [
      {
        name: "集合论",
        children: [
          "DM·集合基本概念与运算",
          "DM·容斥原理",
          "DM·二元关系与偏序关系",
          "DM·函数"
        ]
      },
      {
        name: "图论",
        children: [
          "DM·图的基本性质",
          "DM·树的性质",
          "DM·欧拉图与哈密顿图",
          "DM·平面图与欧拉公式",
          "DM·邻接矩阵与最小生成树"
        ]
      }
    ]
  },
  {
    name: "Java",
    children: [
      {
        name: "Java 基础语法",
        children: [
          "Java·源文件与程序结构",
          "Java·数据类型与运算符",
          "Java·流程控制"
        ]
      },
      {
        name: "类与对象",
        children: [
          "Java·类与对象",
          "Java·构造方法与重载",
          "Java·final与抽象类"
        ]
      },
      {
        name: "继承与接口",
        children: [
          "Java·继承与多态",
          "Java·接口"
        ]
      },
      {
        name: "异常、IO 与图形界面",
        children: [
          "Java·异常处理",
          "Java·输入输出流",
          "Java·Swing与事件处理"
        ]
      },
      {
        name: "多线程",
        children: [
          "Java·线程与同步"
        ]
      }
    ]
  },
  {
    name: "数据结构",
    children: [
      {
        name: "绪论",
        children: [
          "DS·数据结构基本概念",
          "DS·逻辑结构与存储结构",
          "DS·算法与时间复杂度"
        ]
      },
      {
        name: "线性表",
        children: [
          "DS·线性表的定义与性质",
          "DS·顺序表",
          "DS·链表（单链·双链·循环）",
          "DS·顺序与链式存储比较"
        ]
      },
      {
        name: "栈和队列",
        children: [
          "DS·栈与出栈序列",
          "DS·队列与循环队列",
          "DS·栈的应用（表达式求值）"
        ]
      },
      {
        name: "树与二叉树",
        children: [
          "DS·树形结构基本概念",
          "DS·二叉树遍历",
          "DS·二叉树性质",
          "DS·哈夫曼树与带权路径长度"
        ]
      },
      {
        name: "图",
        children: [
          "DS·图的基本概念与连通性",
          "DS·图的邻接矩阵",
          "DS·最小生成树",
          "DS·最短路径"
        ]
      },
      {
        name: "查找",
        children: [
          "DS·AVL树与查找"
        ]
      }
    ]
  },
  {
    name: "数据库原理",
    children: [
      {
        name: "数据库基础",
        children: [
          "DB·数据库基本概念与DBMS",
          "DB·三级模式与数据独立性"
        ]
      },
      {
        name: "关系模型与完整性",
        children: [
          "DB·关系数据结构与码",
          "DB·关系代数",
          "DB·完整性约束"
        ]
      },
      {
        name: "数据库安全与授权",
        children: [
          "DB·存取控制与授权"
        ]
      },
      {
        name: "规范化理论",
        children: [
          "DB·函数依赖",
          "DB·范式与规范化"
        ]
      },
      {
        name: "事务与并发控制",
        children: [
          "DB·事务与故障恢复",
          "DB·并发控制与封锁"
        ]
      },
      {
        name: "数据库设计与SQL应用",
        children: [
          "DB·数据库设计与E-R图",
          "DB·SQL数据定义与查询",
          "DB·存储过程与触发器"
        ]
      }
    ]
  }
];

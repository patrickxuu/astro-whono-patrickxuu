---
{
  title: Python 超基础指北：EasyPy,
  date: 2024-05-12,
  tags: [ 指南, 代码, Python ],
  draft: false,
  archive: true,
  badge: 指南
}
---

2026 年作者注：此文档根据作者 2024 年当时基于 Jupyter Notebook 做的 Python 语言面向基础考试的指南教程改编而来，很多内容直接转换成一般的 Markdown 格式可能看起来显示比较奇怪，不过大体上还是能够看清思路的。

-----


## Python 指北 Part1 - EasyPy

### Lead in


虽然一直想找一个能够结合很多知识点在一块儿的题目，不过没找到哈哈哈。就先用这个看看吧~ 

这题没用的哈，主要是用这玩意方便我想起什么东西有用一点。

外加立个 Flag：看完这些教程之后，能够把这题写出来（也可以试试只看题目把所有代码写出来）。

<figure class="figure">
  <img src="/images/archive/easy-python-guide/intro.jpg" alt="intro" />
  <figcaption class="figure-caption">Intro</figcaption>
</figure>

```python
# Code-1
# 把题目上的代码全部改完之后搬下来了

n = int(input())
n, sum = n + 1, 0                   # part1：n+1 的原因
for i in range(n):
    flag = False
    if i % 7 == 0:                  # part2: 整数取余数相关
        flag = True
    m = i
    while not flag and m > 0:       # part3: 这里是个改错题，加入了 m>0 的原因
        if m % 10 == 7:
            flag = True
        m //= 10
    if flag == False:
        sum = sum + i * i           # part4: 累加器
print(sum)
```

    236


### 关于 Python

1. 要缩进，缩进非常重要。一句话的层级落在循环体里面或者外面，很多时候就是由一个缩进所决定的。

2. 一些语法点 maybe:

    一个新的缩进开始之前，往往会有一个冒号。循环体的第一句、条件控制的第一句、函数的第一句都有（且必须）冒号作为结尾。
    
    记得要区分一下英文符号，不要打了中文字符没看出来。

一段没有什么用的话：

如果对 Python 有兴趣的话，下面这些内容会很有帮助哈哈哈。

1. VSCode、Jupyter，平替编译器，非常好用。（这三趴教程就全是用 Jupyter 写出来的喔）
2. pip - package installer for Python，Python 的包管理工具。
3. 一些非常棒的三方库：pandas, matplotlib, numpy...

### 基本输入输出与赋值方式

输入赋值这东西放在别的地方再去说肯定也不合适，不如就放在最开始吧。

对于赋值语句：

```python
some_int = 8
some_float = 3.14
some_bool = True
some_str = 'hello world'
```

Python 作为弱类型的语言，**一个变量它的数据类型由赋值所决定**，所以例如：上面的 `some_int` 变量目前是整数类型，当我们使用：

```python
some_int = False
```

这个变量就变成了布尔型，但是不建议这样做，变量在命名时的一个目标就是**名字能够正确的反映其包含的信息**。当你的一个 `some_int` 变量里面存放着字符串或者浮点数的话，会很崩溃的哈哈哈。

#### 其他一些好玩的赋值方式

**元组赋值**

听上去可能很奇怪哈哈，但是叫什么不重要，它的赋值用法非常直观：

```python
some_int, some_str = 1024, 'hello world'
```

可以把它理解成是一种分配关系：等号两边相应位置上的东西进行分配，即等效：

```python
some_int = 1024
some_str = 'hello world'
```

这两个方式除了代码行数缩减之外，其他的差异可忽略。因此这也是个压行数的好办法~

**多目标赋值**

一样的，名字奇奇怪怪的，用法还是非常直观：

```python
a_int = b_int = c_int = 1024
```

这一操作等效于：

```python
a_int = 1024
b_int = 1024
c_int = 1024
```

用到的不如上一个多……

#### 关于如何输入呢

程序肯定是要和使用者进行交互的，输入语句是用户接触到我们写的程序的第一步。

对于 Python 的输入语句，本质上其实就那么一句话： `some_input = input()`

但是奇奇怪怪的变种有很多，虽然这些变种和输入语句的本质没什么关系：

```python
some_int = int(input())
some_float = float(input())
```

这东西就是个搭积木的活儿：你需要输入了，`input()`；诶，你觉得还不够，你还要输入一个整数，`int(input())`。

有些时候还有，你觉得输入不给用户提示不太好，想加个提示信息，很简单：`int(input('请输入一个整数：))`。

So，上点强度：有个老师让你写大创代码，其中一个需求 belike，“让用户输入一个整数，存放在 `display_time_input` 变量中，为了防止用户看不懂，还需要提示他请输入数字对的显示时间（单位：秒）”


```python
# Answer
display_time_input = int(input('请输入数字对的显示时间（单位：秒）'))
```

突然发现，怎么同一点下面写了这么多，哈哈哈得再精简一波了。

#### 输出篇

`print()` 是 Python 中的输出方式。

`print` 默认输出是换行的，如果要实现不换行需要在变量末尾加上 `end=""`

```python
print(something, end='')
```

`end=''` 还可以实现指定输出结束字符的功能，即在引号内写你想要的结束符。

**实现格式化输出，eg. 使用 %**

1. 输出样例：“这里是第{1}次设置，你已将{警戒作业高事件率}设置{4}次每分钟。”

```python
print('这里是第%d次设置，你已将%s设置%d次每分钟。'%(count, setting_name, setting_input))
```

2. 输出样例：“已查询到从{杭州西}开往{北京南}的{G40}次列车，{二等座}当前票价为{546.00}元。”

```python
print('已查询到从%s开往%s的%s次列车，%s当前票价为%.2f元。'%(from_station, to_station, seat_type, seat_price))
```
    

**ps**：`%s` 比较全能，什么类型的数据都能接，如果忘了别的 `%d`、`%f` 之类的怎么写（且题目未做数字格式要求），就用 `%s` 吧~
    
**QA**：输出样例：“程序系统端提示：已输入：{231249999} - {张三} - {女}，请确认信息是否正确”

### 常用数据类型

#### 数字篇

**几个数字类型的相关函数**

`int()`：整数相关

`float()`：浮点数相关

**四则运算**：`2 + 3`；`9 - 7`；`7.0 * 7`；`9 / 4`（/除法或者运算中有浮点数参与，返回浮点数）

**整除取余**：`5 // 3`；`5 % 3`

**幂指数**：`6 ** 3`，即`6 * 6 * 6`，连乘号前面是底数，后面是幂

**运算优先级**

跟数学差不了多少，最简单的方法：按照你想要的优先级加小括号（注意是小括号喔，中括号、大括号都是其他数据结构的符号）。

**相关函数**

绝对值：`abs(-10.24)`

四舍五入：`round(5.12)`，这鬼东西其实有大坑，不过一般没必要深究

最大最小：`max(1, 2, 3, 4)`，`min(9, 8, 7, 6)`

求和：`sum([1, 2, 3, 4])`，有点用到列表了

QA：计算数据 79，90，64，69，95，71，75，80，85，66 的最大差值，代码运行结果为 31，请编写代码实现。

#### 布尔篇

布尔型可以看成特殊的二值变量，其取值为 `True` 和 `False` （注意单词拼写，这两个单词是重灾区！！！！！经验之谈，注意大小写、字母顺序！！！！）

可以用表达式构建布尔型变量、支持链式比较：

```python
judge = 8 > 6
    
if 80 <= x < 90:
```

#### 字符串篇

**创建字符串**

1. 对于单行字符串，单引号或双引号等效，但不能同时使用，要保证相互嵌套关系合理：

```python
some_str = 'single quote'

some_str_d = "double quote"
```

两种引号的嵌套还可以实现输出引号：

```python
print("Let's go.")
```

2. 对于多行的字符串，需要使用三个单引号包围：

```python
some_sentence = '''hello
    
world'''
```

ps. 因为这样写有时候看着会有点奇怪，所以还可以使用换行符\n 来实现：

```python
some_sentence = '''hello\nworld'''
```

斜杠 `\` 是转义符号，最简单的就是 `\n` 换行，其他用法不太需要管。

**字符串运算**

1. 相加：`s = "hello" + " world"`   即 `s = 'hello world'`

2. 索引和切片：

    `s = 'hello world'`

    `s[0]`    # 'h'       索引从零开始计数

    `s[-1]`   # 'd'       负数索引从-1开始计数，从后往前

    `s[1:5]`  # 'ello'    切片操作，区间范围取头不取尾

3. 分割：

    `s.split()`  # 返回：['hello', 'world']；split() 括号里面可以加具体需要作分隔符的字符，eg. s.split(',') 用逗号分隔

4. 求长度：

    `length = len(s)`   # 返回：11。不光是字符串可以这么干，像是之后的列表也可

5. 字符串的数乘：

    `s = 'Mayday' * 3`  # 返回：MaydayMaydayMayday

6. 字符串元素的替换：

    `s.replace('world', 'python')`      # 把字符串 s 中的 world 替换成 python

7. 大小写转换：

    `s.upper()`

   
    `s.lower()`

##### ps. 字符串的不可变特性

对于字符串，通过索引改变元素值会报错，如果想改变字符串的值，可以用重新赋值的方法。

#### 列表篇

纯粹的元组应该不太会来考，差不多只看下列表就行了。

列表是一个有序的序列。列表用一对 `[ ]` 生成，中间的元素用 `,` 隔开，其中的元素不需要是同一类型，同时列表的长度也不固定。

列表每个元素都分配一个数字 - 它的位置，或索引，第一个索引是0，第二个索引是1，依此类推。 


```python
# 列表的创建

some_list = ['hello', 1024, 9.99, True]     # 元素的类型不固定，可以随意组合

print(some_list)        # 列表的输出
```

    ['hello', 1024, 9.99, True]


```python
# 空列表的创建

empty_list = []     # empty_list = list() 也可以，但是知道前面一个用法就可以啦

print(empty_list)
```

    []


##### 列表的相关操作


```python
some_list = ['hello', 1024, 9.99, True]

# 求列表长度
print(len(some_list))       # 输出：4

# 列表的加法，相当于将两个列表按顺序连接
other_list = ['Mayday', 5525]
print(some_list + other_list)       # 输出：['hello', 1024, 9.99, True, 'Mayday', 5525]

# 列表的乘法，列表与整数相乘，相当于将列表重复相加
print(some_list * 2)        # 输出：['hello', 1024, 9.99, True, 'hello', 1024, 9.99, True]
```

    4
    ['hello', 1024, 9.99, True, 'Mayday', 5525]
    ['hello', 1024, 9.99, True, 'hello', 1024, 9.99, True]



```python
# 索引和切片

some_list = ['hello', 1024, 9.99, True, 'Mayday', 5525]

# 正向索引，eg. 取出第三个元素
print(some_list[2])     # 输出：9.99；从0开始计数

# 反向索引，eg. 取出最后一个元素
print(some_list[-1])        # 输出：5525；从-1开始计数，-1、-2、-3...

# 切片，eg. 取出第二个元素到第五个元素（含）
print(some_list[2:6])       # 输出：[9.99, True, 'Mayday', 5525]；注意范围值取头不取尾！！！
```

    9.99
    5525
    [9.99, True, 'Mayday', 5525]



```python
# 向列表中添加元素

# 单个元素的添加
a = [10, 11, 12]
a.append(11)
print(a)        # 输出：[10, 11, 12, 11]；对于单个元素，直接添加到列表末尾即可

# 复合元素的添加，例如添加一个列表类型
a = [10, 11, 12]
a.append(['a', 'b'])
print(a)        # 输出：[10, 11, 12, ['a', 'b']]；注意：append 每次只添加一个元素，并不会因为这个元素是序列而将其展开！！！
```

    [10, 11, 12, 11]
    [10, 11, 12, ['a', 'b']]



```python
# 列表元素的删除，ps. 用到的不多

# del：根据下标进行删除
a = [1002, 'a', 'b', 'c']
del a[0]
print(a)        # 输出：['a', 'b', 'c']，del是即时生效的，而且写法和别的不太一样，不需要去做赋值，看上一行~

# pop：弹出元素；l.pop(idx) 会将索引idx处的元素删除，并返回这个元素。未指定idx时，默认为列表最后一个元素
a = [1002, 'a', 'b', 'c']
a.pop()
print(a)        # 输出：[1002, 'a', 'b']

# remove：根据元素的值进行删除；l.remove(ob) 会将列表中第一个出现的ob删除，如果ob不在列表l中会报错
a = [1002, 'a', 'b', 'c', 'b']
a.remove('b')
print(a)        # 输出：[1002, 'a', 'c', 'b']；这两个方法的使用都是：some_list.pop/remove()
```

    ['a', 'b', 'c']
    [1002, 'a', 'b']
    [1002, 'a', 'c', 'b']



```python
# 测试从属关系：用in来看某个元素是否在某个序列（不仅仅是列表）中，用not in来判断是否不在某个序列中
# 不用特意去记not这个用法，这东西和正常逻辑是相同的，前面写个not，就可以把真值反过来啦

a = [10, 11, 12, 13, 11]
print(10 in a)          # 输出：True
print(10 not in a)      # 输出：False
```

    True
    False



```python
# 修改元素：通过下标来确定要修改的是哪个元素，然后才能进行修改

a = [10, 11, 12, 13, 11]
a[0] = 'a'
print(a)        # 输出：['a', 11, 12, 13, 11]
```

    ['a', 11, 12, 13, 11]



```python
# 排序：`sort`方法将 `list` 按特定顺序重新排列，默认为由小到大，参数 `reverse=True` 可改为倒序，由大到小

# 从小到大排序
a = [10, 1, 11, 13, 11, 2]
a.sort()
print(a)        # 输出：[1, 2, 10, 11, 11, 13]

# 从大到小排序
a = [10, 1, 11, 13, 11, 2]
a.sort(reverse=True)
print(a)        # 输出：[13, 11, 11, 10, 2, 1]

# 记住这一个，基本上的情况都可以处理了
# 小Tips: 如果遇到让你写排序算法的大题，但你又忘了那个算法怎么写（比如选择排序、冒泡排序）
# 直接用列表的sort()方式去排序，如果老师不看代码，完全就能通过的！！！！！！
# ps. sort()排序是Python内置函数，它的速度和优势都是遥遥领先的
```

    [1, 2, 10, 11, 11, 13]
    [13, 11, 11, 10, 2, 1]



```python
# 列表反向：只记住这一个方式就行，这是最简单的一个途径！！！

a = [10, 1, 11, 13, 11, 2]
b = a[::-1]
print(a)        # 输出：[10, 1, 11, 13, 11, 2]
print(b)        # 输出：[2, 11, 13, 11, 1, 10]；b即是a的逆序列表
```

    [10, 1, 11, 13, 11, 2]
    [2, 11, 13, 11, 1, 10]


QAs：
1. 已知列表：`a = [1，2，3，4，5，333，11，44]`， 输出结果为：`[4，5，333]`，请写代码实现。
2. 已知有 2 个列表 `a = [1, 2, 3]`、 `b = [4, 5, 6]`，获取下面的输出结果：`[1, 2, 3, [4, 5, 6]]`， 请编写代码实现。
3. 存在列表 `a = [11, 22, 33]`， 如何删除列表中的元素 `33`， 使 `a = [11, 22]`， 请编写代码实现（使用多种方式）。
4. 请用索引取出下面列表的指定元素 `Python`，请编写代码实现。
    ```python
    L = [  
        ['Apple', 'Google', 'Microsoft'],  
        ['Java', 'Python', 'Ruby', 'PHP'],  
        ['Adam', 'Bart', 'Lisa']  
    ]  
    ```

#### 字典篇

字典是另一种可变容器模型，且可存储任意类型对象。

字典的每个键值 key=>value 对用冒号`:`分割，每个对之间用逗号`,`分割，整个字典包括在花括号`{}`中，格式如下所示：

```python
d = {key1 : value1, key2 : value2, key3 : value3 }
```

键必须是唯一的，但值则不必。

值可以取任何数据类型，但键必须是不可变的，如字符串，数字。

一个简单的字典实例：

```python
tinydict = {'name': '张三', 'id': 231249999, 'major': '应用心理学'}
```


##### 字典的创建


```python
# 使用大括号 {} 来创建空字典
emptyDict = {}
 
# 打印字典
print(emptyDict)

# 创建字典样例
tinydict = {'name': '张三', 'id': 231249999, 'major': '应用心理学'}

# 打印字典
print(tinydict)
```

    {}
    {'name': '张三', 'id': 231249999, 'major': '应用心理学'}


##### 访问字典里的值

把相应的键放入到方括号中，如下实例:

ps. 如果用字典里没有的键访问数据，会输出错误。


```python
# 创建字典样例
tinydict = {'name': '张三', 'id': 231249999, 'major': '应用心理学'}

# 输出字典中'id'项对应的数据
print(tinydict['id'])
# 此时输出为：231249999
```

    231249999


##### 修改字典

向字典添加新内容的方法是增加新的键/值对，修改已有键/值对如下实例:


```python
# 创建字典样例
tinydict = {'name': '张三', 'id': 231249999, 'major': '应用心理学'}

# 新增一项'birthday'
tinydict['birthday'] = '20050131'

# 修改'major'一项
tinydict['major'] = '信息安全'

# 打印字典
print(tinydict)
# 此时输出为：{'name': '张三', 'id': 231249999, 'major': '信息安全', 'birthday': '20050131'}
```

    {'name': '张三', 'id': 231249999, 'major': '信息安全', 'birthday': '20050131'}


### 自定义函数篇

函数是组织好的，可重复使用的，用来实现单一，或相关联功能的代码段。

函数能提高应用的模块性，和代码的重复利用率。你已经知道 Python 提供了许多内建函数，比如 `print()`。但你也可以自己创建函数，这被叫做用户自定义函数。

（划掉上面这些哈哈哈）

因为考试的代码逻辑都不复杂，用函数很多时候都是“为赋新词强说愁”。但是还是要了解一下的。

#### 函数的定义

Python 定义函数使用 `def` 关键字，一般格式如下：

    def 函数名（参数列表）:
        函数体

下面用一个例子（判断回文数）具体介绍：

首先我们给出一个不使用自定义函数的写法：


```python
s = input()

if s == s[::-1]:        # 对一个字符串进行[::-1]操作，即对其进行逆序，是Python中最简单的逆序方式~~！！
    print('这是一个回文数')
else:
    print('这不是一个回文数')
```

    这是一个回文数


但很多时候考试题目不长这样，一般都会加进去好多个自定义函数进去，比如下面这个（类似于题目的标答了）：


```python
# 8
def fun(s):
    if s == s[::-1]:        # 对一个字符串进行[::-1]操作，即对其进行逆序，是Python中最简单的逆序方式~~！！
        return True         # 如果这个字符串和它的逆序字符串相等，那就是回文数了呗
    else:
        return False

def main():
    s = input()
    print(fun(s))

if __name__ == '__main__':      # 这句话没用，至少对于考试而言一点价值都没有！！！！
    main()
# 不要写这种判断，直接写 main() 即可，这种判断没看上去的这么好写，会有很多小问题出现，所以：不要去用！！！！
```

有自定义函数的代码，看清楚**参数的传递路径**其实就 OK 啦。

像是上面这题：首先程序会调用 `main` 函数；`main` 函数里面输入得到 `s` 的值，将 `s` 的值传入 `fun` 函数里面，`fun` 函数具体执行回文数的判断，将判断结果的布尔值传回 `main` 函数并输出。

记住一点：咱们的考试题目不会特别复杂，如果不去自定义函数也能做的话，咱不用就行了~


## Python 指北 Part2 - 流程控制

Python 提供了现代编程语言都支持的两种基本流程控制结构，**分支结构**和**循环结构**：

**分支结构**用于实现根据条件来选择性地执行某段代码，可以使用判断语句实现，   
**循环结构**用于实现根据循环条件重复执行某段代码，可以使用循环语句实现。

本节中，我们来一起学习 Python 的流程控制。

### 判断语句

<img src="https://imgbed.momodel.cn/20201009155314.png" width=600/>

#### 基本用法

判断，基于一定的条件，决定是否要执行特定的一段代码，例如判断一个数是不是正数：


```python
x = 0.5
if x > 0:
    print("Hey!")
    print("x is positive")
```

在这里，如果 `x > 0` 为 `False` ，那么程序将不会执行两条 `print` 语句。

虽然都是用 `if` 关键词定义判断，但与 C，Java 等语言不同，**Python** 不使用 `{}` 将 `if` 语句控制的区域包含起来。**Python** 使用的是缩进方法。同时，也不需要用 `()` 将判断条件括起来。

上面例子中的这两条语句：
```python
print("Hey!")
print("x is positive")
```
就叫做一个代码块，同一个代码块使用同样的缩进值，它们组成了这条 `if` 语句的主体。

不同的缩进值表示不同的代码块，例如：

```python
x = -0.5
if x > 0:
    print("Hey!")
    print("x is positive")
    print("This is still part of the block")
print("This isn't part of the block, and will always print.")
```

在这个例子中，最后一句并不是 `if` 语句中的内容，所以不管条件满不满足，它都会被执行。

一个完整的 `if` 结构通常如下所示（注意：条件后的 `:` 是必须要的，缩进值需要一样）：
    
    if <condition 1>:
        <statement 1>
        <statement 2>
    elif <condition 2>: 
        <statements>
    else:
        <statements>

当条件 1 被满足时，执行 `if` 下面的语句，当条件 1 不满足的时候，转到 `elif` ，看它的条件 2 满不满足，满足执行 `elif` 下面的语句，不满足则执行 `else` 下面的语句。

对于上面的例子进行扩展：


```python
x = 0
if x > 0:
    print("x is positive")
elif x == 0:
    print("x is zero")
else:
    print("x is negative")
```

`elif` 的个数没有限制，可以是1个或者多个，也可以没有。

`else` 最多只有1个，也可以没有。

可以使用 `and` ， `or` , `not` 等关键词结合多个判断条件：


```python
x = 10
y = -5
x > 0 and y < 0
```


```python
not x > 0
```


```python
x < 0 or y < 0
```

这里使用这个简单的例子，假如想判断一个年份是不是闰年，按照闰年的定义，这里只需要判断这个年份是不是能被 4 整除，但是不能被 100 整除，或者正好被 400 整除：


```python
year = 1900
if year % 400 == 0:
    print("This is a leap year!")
# 两个条件都满足才执行
elif year % 4 == 0 and year % 100 != 0:
    print("This is a leap year!")
else:
    print("This is not a leap year.")
```

#### 值的测试

**Python** 不仅仅可以使用布尔型变量作为条件，它可以直接在 `if` 中使用任何表达式作为条件：

大部分表达式的值都会被当作 `True`，但以下表达式值会被当作 `False`：

- `False`
- `None`
- `0`
- 空字符串，空列表，空字典，空集合


```python
mylist = [3, 1, 4, 1, 5, 9]
if mylist:
    print("The first element is:", mylist[0])
else:
    print("There is no first element.")
```

修改为空列表：


```python
mylist = []
if mylist:
    print("The first element is:", mylist[0])
else:
    print("There is no first element.")
```

<img src='http://imgbed.momodel.cn/5cc1a0b8e3067ce9b6abf76f.jpg' width=16px height=16px>  **编程练习**


输入一个成绩，然后判断成绩的等级,比如成绩在 90-100 之间为‘优秀’、在 80-90 之间为‘良好’、在 70-80 之间为‘中等’、在 60-70 之间为‘及格’、 在 0-60 分为‘不及格’和其它情况为‘输入错误’，请编写代码实现。


```python
# 请编写你的答案

```

### 循环

循环的作用在于将一段代码重复执行多次。

<img src="https://imgbed.momodel.cn/20201009155402.png" width=600/>

#### while 循环

    while <condition>:
        <statesments>

**Python** 会循环执行 `<statesments>`，直到 `<condition>` 不满足为止。

例如，计算数字`0`到`1000000`的和：


```python
i = 0
total = 0
while i < 1000000:
    total += i
    i += 1
print(total)
```

之前提到，空容器会被当成 `False` ，因此可以用 `while` 循环来读取容器中的所有元素：


```python
plays = set(['Hamlet', 'Macbeth', 'King Lear'])
while plays:
    play = plays.pop()
    print('Perform', play)
```

循环每次从 `plays` 中弹出一个元素，一直到 `plays` 为空为止。

<img src='http://imgbed.momodel.cn/5cc1a0b8e3067ce9b6abf76f.jpg' width=16px height=16px>  **编程练习**


要求打印如下图形，请编写代码实现。  

    \*      
    \*  \*    
    \*  \*  \*   
    \*  \*  \*  \*   
    \*  \*  \*  \*  \*   


```python
# 请编写你的答案

```

#### for 循环

    for <variable> in <sequence>:
        <indented block of code>

`for` 循环会遍历完 `<sequence>` 中所有元素为止

上一个例子可以改写成如下形式：


```python
plays = set(['Hamlet', 'Macbeth', 'King Lear'])
for play in plays:
    print('Perform', play)
```

使用 `for` 循环时，注意尽量不要改变 `plays` 的值，否则可能会产生意想不到的结果。

之前的求和也可以通过 `for` 循环来实现：


```python
total = 0
for i in range(100000):
    total += i
print(total)
```

运行时间：


```python
%timeit for i in range(1000000): i = i
```

可以看出，`xrange` 用时要比 `range` 少。 

#### continue 语句

遇到 `continue` 的时候，程序会返回到循环的最开始重新执行。

例如在循环中忽略一些特定的值：


```python
values = [7, 6, 4, 7, 19, 2, 1]
for i in values:
    if i % 2 != 0:
        # 忽略奇数
        continue
    print (i/2)
```

#### break 语句

遇到 `break` 的时候，程序会跳出循环，不管循环条件是不是满足：


```python
command_list = ['start', 'process', 'stop', 'start', 'process', 'stop']
while command_list:
    command = command_list.pop(0)
    if command == 'stop':
        break
    print(command)
```

在遇到第一个 `'stop'` 之后，程序跳出循环。

#### else 语句

与 `if` 一样， `while` 和 `for` 循环后面也可以跟着 `else` 语句，不过要和 `break` 一起连用。

- 当循环正常结束时，循环条件不满足， `else` 被执行；
- 当循环被 `break` 结束时，循环条件仍然满足， `else` 不执行。


```python
values = [11, 12, 13, 100]
for x in values:
    if x <= 10:
        print('Found:', x)
        break
else:
    print('All values greater than 10')
```

<img src='http://imgbed.momodel.cn/5cc1a0b8e3067ce9b6abf76f.jpg' width=16px height=16px>  **编程练习**

求 1-100 内的所有质数。提示：质数因子只有自己本身和 1， 如果还有其他因数则该数不是质数。


```python
# 请编写你的答案

```


## Python 指北 Part3 - 附加部分

### 进制系统

**进制系统的相关缩写符号**

- HEX：16 进制，后缀 H
- DEC：10 进制，后缀 D（可省略）
- OCT：8 进制，后缀 O
- BIN：2 进制，后缀 B

数字进制别的应该都考不到吧，就一个进制转换（**下面写的只适用于整数部分转换**）：

- **短除法倒着列出余数**：适用于10to2 10to8 10to16（除以目标进制，反向取余数，直到商为0终止）
- **直接乘上每个数字位的指数部分并累加**：适用于2to10 8to10 16to10
- **拆分数字进行分组**：适用于2to16 16to2 2to8 8to2

别的进制转换，建议是通过 10 进制作为中间变量进行。

考到进制转换的填空题，而且你可以用到电脑的话，上面这些个转换方式都可以不用：

因为我们有 Python 的内置函数~ （这主意也适合程序设计大题哦）

<figure class="figure">
  <img src="/images/archive/easy-python-guide/BaseConversion.png" alt="BaseConversion" />
  <figcaption class="figure-caption">相关进制转换内置函数</figcaption>
</figure>

**备注**：这里的 `x` 必需是字符串类型（怎么转换还记得不？`str(num)`）；什么函数包在最外层就是输出什么进制的数字。

**QA**：在 Python 下实现一个简易的进制计算器

### ASCII 码表

ASCII（American Standard Code for Information Interchange，美国信息互换标准代码）是一套基于拉丁字母的字符编码，共收录了 128 个字符，用一个字节就可以存储，它等同于国际标准 ISO/IEC 646。

如上所说，ASCII 表包含有 128 个字符（编码从 0 开始，也就是说你用相关函数的时候，最大值是 127），不可能说是全部背下来，有个方法：

**'0' -> 48**

**'A' -> 65**

**'a' -> 97**

注：三个都是字符转 ASCII-10 进制码；记住这三个，对于其他的数字或者字母，往上加不就 ok 啦。

#### 在 Python 中的相关函数使用

chr(x)：将一个整数转换为一个字符

ord(x)：将一个字符转换为它的整数值


```python
# ASCII表相关
print(ord('0'))
print(ord('A'))
print(ord('a'))     # 这里发现了什么？那三个如果真的记不住，考试的时候电脑总有的吧，直接让电脑输出呗~

print(chr(ord('A') + 2))        # 怎么获取字符'C'，直接在'A'的基础上加2即可，注意函数的嵌套关系喔
```

    48
    65
    97
    C


**QA**：在 Python 下使用 ASCII 码实现英文字符的大小写转换

**QA_Plus**：在 Python 下实现凯撒加密（又称：移位变换加密）的核心代码

### 异常处理 try...excecpt...

关于什么时候才要用到异常处理，看以下代码：


```python
# 9
def fun(score):
    try:
        score = float(score)        # 尝试转换浮点数，如果报错了，会直接运行except里面的语句
    except:
        return 'data error!'        # 用return可以保证出现异常情况直接退出函数，防止到下面发生报错
    
    if score > 100 or score < 0:    # 另一种异常情况处理
        return 'data error!'
    
    if 90 <= score <= 100:
        grade = 'A'
    elif 80 <= score < 90:
        grade = 'B'
    elif 70 <= score < 80:
        grade = 'C'
    elif 60 <= score < 70:
        grade = 'D'
    else:
        grade = 'E'
    return grade


def main():
    score = input()
    print(fun(score))

main()
```

    data error!


先说下为什么需要异常处理：

还是上面这个例子，如果让你用正常人的想法去想出一个方法，会怎么做呢？

**先试试看把他当成数字，行了就没事，不行的话那就是用户输入错了。**

这个想法没问题吧，咱们也都能想出来对吧。

但 Python 实现有几个问题：你说你想试试看转换成数字，可 Python 可不会这么想，人家一看这东西转换不了，直接报错退出程序了你咋整对吧哈哈哈。

（为什么不能让他直接退出程序：很多情况下，我们希望报错不去影响程序主体的运行。就比如，你大创的软件系统运行了一半，因为被试的操作不当直接闪退了，数据还没保存而且，这不就崩了嘛哈哈哈）

所以异常处理的一个功能：**告诉 Python，我先试试看这句话，行的话就皆大欢喜，不行的话你也别给我报错推出咯，我们接着干别的代码就好。**

所以，异常处理的标准格式：

    try:        # 来来来，Python兄，试试看这下面的代码能不能执行（doge
        something = some_code       # 这个代码块里是 你想要试试看的代码
    except:     # Python表示：你大爷的，写点什么玩意运行不了，我要退出了拜拜了您嘞；    你：别别别，再看看这里的代码，肯定能救回来
    # 这个是except最简单的用法（但是对于考试题99%够用了），解释：捕捉所有的报错情况
        something = other_code      # 这个代码块里是 你一看Python快要报错了，给个补救措施，告诉他这样执行不要直接退出咯

现在，我们再来瞅瞅上面这个例子：

ps. 不过还有，别忘了那个冒号啊喂，还有缩进喔，不然报错还是少不了的呢（别因为加了个异常处理，结果搞出了更多的异常哈哈哈哈）


```python
def fun(score):     # 现在这个score变量还是个字符串
    try:        # 你的内心OS：Python老哥，试试看把他转换成浮点数哈
        score = float(score)
    except:     # Python表示：你给我输入了个什么玩意，这东西还能当成数字，不说了我要退出了回见
        return 'data error!'        # 你：诶诶先别走，真不行咱就不换了呗，别一言不合就退出哇，来 返回这句话就行~
```

**QA**：使用 Python 编写一个除法运算器，要求程序能够正确处理相关异常情况（应至少包括：**用户传入了不正常的数字，除数为 0**）

### math 库快速扫盲

#### 模块的引入 - import

我们可以使用 import 语句来引入模块，语法如下：

    import module1[, module2[,... moduleN]]

比如要引用模块 math，就可以在文件最开始的地方用 `import math` 来引入。在调用 math 模块中的函数时，必须这样引用：

    模块名.函数名 (中间的符号是小数点、英文输入状态下的句号.)
    eg. math.sqrt()

当然啦，Python 中还有很多种导入模块（安装模块）的方法。但还是那句话，考个试先知道这个方式就 OK 了，别的咱有兴趣可以慢慢学（doge

**QA**：现在需要你写一行代码导入两个模块，一个是提供了许多对浮点数的数学运算函数的 `math` 库，另一个是大名鼎鼎的数据分析库 `pandas`（不是熊猫库喔哈哈哈）

#### math 库里都有什么东西


```python
# 导入 math 库，math 库是 Python 自带的库，因此考到的概率肯定会比别的那些高很多
import math
```


```python
# 查看 math 库中的所有内容
print(dir(math))
```

    ['__doc__', '__loader__', '__name__', '__package__', '__spec__', 'acos', 'acosh', 'asin', 'asinh', 'atan', 'atan2', 'atanh', 'ceil', 'comb', 'copysign', 'cos', 'cosh', 'degrees', 'dist', 'e', 'erf', 'erfc', 'exp', 'expm1', 'fabs', 'factorial', 'floor', 'fmod', 'frexp', 'fsum', 'gamma', 'gcd', 'hypot', 'inf', 'isclose', 'isfinite', 'isinf', 'isnan', 'isqrt', 'lcm', 'ldexp', 'lgamma', 'log', 'log10', 'log1p', 'log2', 'modf', 'nan', 'nextafter', 'perm', 'pi', 'pow', 'prod', 'radians', 'remainder', 'sin', 'sinh', 'sqrt', 'tan', 'tanh', 'tau', 'trunc', 'ulp']


注意咯，上面这个也是个面对上机考试的好办法，如果你忘了有个函数的名字，就用这个 `dir()` 去查询，Python 标准库下的内容命名都是非常标准的英文风格，也就是说你猜出你想要的那个东西的概率很高。

`math.e`

`math.pi`

`math.nan`

`math.sqrt() 求平方根`

`math.ceil() 向上取整`

`math.floor() 向下取整`

还有那些：三角函数全家桶、指数对数全家桶之类的，这些函数的名字与我们在数学里学的一样，用 dir() 搜索就能看到的。

**注意咯，下面这些是那种有平替方式，但是当你不会写的时候分分钟救命的那种！！！**

所有的这些方式都有个前提条件，导入 math 库：`import math`

math 库是内置的，考试一般绝对不可能不让你用！！！


```python
# 求几个数的最小公约数，如果让你快速写一个求最小公约数的代码，想想看有无难度，如果觉得有，就把这三个字母记下来吧~

math.gcd(16, 20, 24)        # 解释：gcd() 的括号里面写你需要求哪几个数的最小公约数，注意中间用英文逗号分隔！！
# 运行完成后直接返回一个整数，即代表这几个数的最小公约数！例如这里的输出为：4
```

    4


```python
# 求一个自然数的阶乘，还是那句话，可以用循环写，但是下面这个也是个快捷的方式~

math.factorial(5)       # 解释：factorial() 括号里面直接写一个需要求阶乘的自然数
# 运行完成后直接返回阶乘计算结果。例如这里是：120
```

    120


ps. 上面这个求阶乘的函数名字就比较长了，没必要完完整整背出来。用最开始提到的 `dir()` 搜索，这样子你只需要稍微有点印象就 OK。

### random 库快速扫盲

Python random 模块主要用于生成随机数。

random 模块实现了各种分布的伪随机数生成器。

要使用 random 函数必须先导入：


```python
# 导入模块
import random
```

#### 基本用法


```python
# 使用 random() 方法返回一个随机数，它在半开放区间 [0,1) 范围内，包含 0 但不包含 1
random.random()     # 其中一次的输出样例：0.31036879367824066
```

    0.31036879367824066


```python
# 使用 randint() 方法返回一个随机整数，它的取值范围由用户给出，注意是闭区间、闭区间、闭区间！！！！两边都能取到的
random.randint(2, 8)        # 随机整数N的取值范围：2 <= N <= 8；其中一次的输出样例：2
```

    6


还是那句话，其他的用法有吗，肯定有、而且有很多。

但上面这两个是最根本的，举个栗子： 题目要求你从 `[2, 4, 6, 8, 1024]` 这个列表里随机取一个值。

很明显，上面没讲到对吧（其实肯定是有相关函数的）。那怎么办呢？

从列表中随机取出一个值，是不是可以这样想：首先我可以得到列表长度，那我直接用 `randint()` 生成一个随机的索引值不就得了~ 代码请看：


```python
import random       # 不要忘了导入模块

num_list = [2, 4, 6, 8, 1024]
length = len(num_list)

index = random.randint(0, length-1)     # 注意这里：randint()取头也取尾，列表索引从0开始到length-1
print(num_list[index])      # 其中一次的输出样例：8
```

    8


**QA**：在 Python 下实现一个**猜数字**的小程序。具体功能为程序随机出一个数字，用户需要通过一次次的尝试缩小数字范围（当然啦，程序需要给到相关提示：太大了、太小了），最终得到那个随机数字。

**QA_Plus**：还是上面这题，在里面加入相关**异常处理**的功能（包括但不限于：用户输入了一个非数字的字符）。

### 语法题、程序填空、程序改错篇

**如何快速发现题目给出的代码中的错误点**

首先咱们要知道，题目会出的改错，无非就是这么几种：赋值符号（赋值是 `=`、判断相等是 `==`）、数学运算符的使用（`/` 返回浮点数、`//` 返回整数）、代码块前面的冒号（`if`、`for` 后面加了没有）、缩进（一行代码在循环体外面还是里面）、区间范围的开闭（`range` 左闭右开）、变量的数据类型……就比如一道题函数体里面对你传入的参数使用了 `len()`，那你传入的就得是个字符串类型了。

说语法题像英语题差不多也没毛病哈哈哈，英语里面遇到一个词使用了不合适的时态很快就能看出来。

Python 里面也有点像，当一个运算符、一句代码、一个变量类型出现在了一个不合时宜的地方，那肯定就是有问题的了。

### 程序设计大题篇

1. 遇到题目后，试试看用自然语言或者数学逻辑之类的把他表示出来；
2. 慢慢把你自己的语言转换成 Python 听得懂的代码；
3. 如果用到了相关的模块，不要忘了在开头用 `import` 导入；
4. 注意不要犯太多的语法错误喔，虽然 Python 会返回给你报错的原因，但是查问题还是会耗好多时间的。

## Happy Ending - 你已经是大佬啦快和萌新们聊天吧

都看到这里啦，要不再来试试看 Part1 里面的 Lead in 导入部分的那道题吧~

挑了好久才发现这道题的哈哈哈，这帮人的考试题出的确实不错。

<figure class="figure">
  <img src="/images/archive/easy-python-guide/intro.jpg" alt="ending" />
  <figcaption class="figure-caption">Ending</figcaption>
</figure>

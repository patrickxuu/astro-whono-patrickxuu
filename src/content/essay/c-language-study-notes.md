---
{
  title: Patrick 的 C 语言学习笔记,
  date: 2026-12-30,
  tags: [ C/C++, 代码, 学习笔记 ],
  draft: false,
  archive: true,
  badge: 学习
}
---

## C 标准库头文件 `<inttypes.h>` 中的格式化输出宏

### 基本概念

`<inttypes.h>` 是 C99 引入的标准库头文件，提供固定宽度整数类型的格式化输入、输出宏，用于保证程序在不同平台上的可移植性。

由于 `<stdint.h>` 中定义的 `int32_t`、`uint64_t` 等类型只规定整数位宽，不规定具体的底层数据类型，因此直接使用 `%d`、`%ld`、`%llu` 等格式说明符可能出现类型不匹配，导致未定义行为（Undefined Behavior）。

### PRI 系列宏

命名规则：`PRI + 输出格式 + 整数位宽`

| 格式化宏 | 输出形式 | 对应类型 |
|---|---|---|
| `PRId32` | 有符号十进制 | `int32_t` |
| `PRIi32` | 有符号十进制 | `int32_t` |
| `PRIu32` | 无符号十进制 | `uint32_t` |
| `PRIo32` | 无符号八进制 | `uint32_t` |
| `PRIx32` | 小写十六进制 | `uint32_t` |
| `PRIX32` | 大写十六进制 | `uint32_t` |

整数位宽后缀还可以是 `8`、`16`、`64`。

### 使用示例

```c
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int32_t a = -42;
    uint64_t b = 1000000000;
    uint32_t c = 255;

    printf("%" PRId32 "\n", a);
    printf("%" PRIu64 "\n", b);
    printf("0x%08" PRIX32 "\n", c);

    return 0;
}
```

输出结果：

```text
-42
1000000000
0x000000FF
```

### 实现原理

格式化输出宏本质上是字符串字面量，利用 C 语言的**预处理器宏替换**和**相邻字符串字面量自动拼接**机制，构成完整的格式说明符。

假设当前平台将 `PRIu64` 定义为 `"llu"`：

```c
"%" PRIu64
// 预处理器宏替换
"%" "llu"
// 相邻字符串字面量拼接
"%llu"
```

注意：格式化宏本身不包含 `%`，使用时需要手动添加，也可以结合输出宽度、补零、对齐等格式控制选项使用。

### SCN 系列宏

`<inttypes.h>` 还提供用于 `scanf()` 的格式化输入宏。

| printf 输出宏 | scanf 输入宏 | 对应类型 |
|---|---|---|
| `PRId32` | `SCNd32` | `int32_t` |
| `PRIu32` | `SCNu32` | `uint32_t` |
| `PRId64` | `SCNd64` | `int64_t` |
| `PRIu64` | `SCNu64` | `uint64_t` |

```c
uint64_t num;

if (scanf("%" SCNu64, &num) == 1) {
    printf("%" PRIu64 "\n", num);
}
```

### 核心记忆

- `<stdint.h>`：保证整数类型位宽的可移植性。
- `<inttypes.h>`：保证整数格式化输入、输出的可移植性。
- `PRI` 系列宏用于 `printf()`。
- `SCN` 系列宏用于 `scanf()`。
- 固定的整数位宽不代表固定的底层数据类型。
- 格式说明符与实际参数类型不匹配可能导致未定义行为。


## `#define`、`const`、`constexpr` 的简要区分

### 基本概念

- `#define`：预处理器宏定义，本质是在预处理阶段进行文本替换，不具有独立的数据类型。
- `const`：类型限定符，用于声明不可直接修改的对象，其初始值可以在编译期或运行期确定。
- `constexpr`：常量表达式关键字，修饰变量时要求其初始值满足编译期常量表达式的要求，且初始化后不可修改。

### 特性对比

| 对比项目 | `#define` | `const` | `constexpr` |
|---|---|---|---|
| 实现机制 | 文本替换 | 类型限定 | 常量表达式 |
| 具有数据类型 | 否 | 是 | 是 |
| 遵循语言作用域规则 | 否 | 是 | 是 |
| 允许运行期初始化 | 不涉及初始化 | 是 | 否 |
| 可用于常量表达式 | 取决于替换内容 | 视具体情况而定 | 是（如整数常量） |
| C 语言支持 | 支持 | 支持 | C23 起支持 |
| C++ 支持 | 支持 | 支持 | C++11 起支持 |

### 代码示例

```cpp
#define COUNT 5

const int count1 = 5;
constexpr int count2 = 5;

int n = 10;
const int a = n;      // 合法，运行期初始化
constexpr int b = n;  // 错误，n 不是常量表达式
```

### 补充说明

在 C++ 中，`constexpr` 还可以修饰函数，使函数具备编译期求值的能力，但并不要求每次调用都在编译期执行。

```cpp
constexpr int square(int x) {
    return x * x;
}

constexpr int result = square(5);  // 编译期求值
```

C23 仅支持使用 `constexpr` 声明对象，不支持 `constexpr` 函数。

### 核心记忆

- `#define` 强调文本替换。
- `const` 强调不可修改。
- `constexpr` 强调编译期常量（变量）或编译期求值能力（C++ 函数）。


## 常用位掩码操作

位掩码（Bit Mask）是指通过构造特定的二进制数，利用位运算对目标整数的指定二进制位进行设置、清除、翻转、提取和判断，而不影响其他无关位。常用于权限管理、状态标记、寄存器控制和底层数据处理。

### 常用操作

设 `x` 为目标整数，`mask` 为位掩码，`n` 为二进制位下标（最低位为第 0 位）。

| 操作 | 表达式 | 作用 |
|---|---|---|
| 构造位掩码 | `1u << n` | 生成仅第 n 位为 1 的掩码 |
| 设置指定位置 | `x \|= mask` | 将指定位置 1 |
| 清除指定位置 | `x &= ~mask` | 将指定位置 0 |
| 翻转指定位置 | `x ^= mask` | 将指定位取反 |
| 提取指定位置 | `x & mask` | 保留指定位置，其余位置清零 |
| 判断任意指定位为 1 | `(x & mask) != 0` | 判断是否至少有一个指定位为 1 |
| 判断全部指定位为 1 | `(x & mask) == mask` | 判断所有指定位是否均为 1 |
| 判断全部指定位为 0 | `(x & mask) == 0` | 判断所有指定位是否均为 0 |
| 读取第 n 位 | `(x >> n) & 1u` | 返回第 n 位的值（0 或 1） |

### 单个二进制位操作

```c
x |= (1u << n);           // 将第 n 位置 1
x &= ~(1u << n);          // 将第 n 位置 0
x ^= (1u << n);           // 翻转第 n 位
(x >> n) & 1u;            // 读取第 n 位
(x & (1u << n)) != 0;     // 判断第 n 位是否为 1
```

### 示例

假设 `x = 0b1010`，`mask = 0b0011`，以下操作分别基于原始值计算：

| 运算 | 二进制结果 | 十进制结果 |
|---|---|---|
| `x \| mask` | `1011` | 11 |
| `x & ~mask` | `1000` | 8 |
| `x ^ mask` | `1001` | 9 |
| `x & mask` | `0010` | 2 |

### 核心原理

- 按位或 `|`：与 1 运算必为 1，与 0 运算保持原值，用于设置和合并。
- 按位与 `&`：与 0 运算必为 0，与 1 运算保持原值，用于提取和检测。
- 按位异或 `^`：与 1 运算发生翻转，与 0 运算保持原值，用于翻转。
- 按位取反 `~`：所有二进制位取反，常结合按位与实现清除操作。
- 按位左移 `<<`：构造指定位的掩码。
- 按位右移 `>>`：将目标位移动至最低位，便于读取。

### 注意事项

- 位运算优先使用无符号整数类型。
- 移位数量必须非负，且小于提升后左操作数的位宽。
- 使用括号明确运算优先级，例如 `(x & mask) != 0`。
- 判断多个标志时，注意区分“至少存在一个”和“全部存在”。

**记忆：或置位，与提取，与反清零，异或翻转，左移构造，右移读取。**


## `switch` 与分支贯穿

```c
#include <stdio.h>

int main(void) {
    int status = 401;

    switch (status) {
        case 200:
        case 201:
            printf("Request succeeded\n");
            break;
        case 401:
            printf("Authentication required\n");
            [[fallthrough]];
        case 403:
            printf("Access denied\n");
            break;
        default:
            printf("Status: %d\n", status);
            break;
    }

    return 0;
}
```

通常在 `case` 末尾用 `break` 结束分支。没有 `break` 或其他跳转语句时，执行会继续进入下一个 `case`。

将空的 `case 200:` 与紧随其后的 `case 201:` 写在一起是常用写法。若执行某个分支的代码后有意贯穿至下一分支，可用 C23 属性 `[[fallthrough]]` 明示意图。


## `size_t`、`sizeof` 与数组长度计算

### `size_t`

`size_t` 是 C 标准库定义的无符号整数类型，主要用于表示对象大小、数组长度、内存容量及数组下标等非负数值，其具体位宽取决于平台。

- 常见 32 位平台上为 32 位，64 位平台上为 64 位。
- 取值范围为 `0 ~ SIZE_MAX`。
- `sizeof` 运算符的结果类型为 `size_t`。
- `printf()` 中对应的格式说明符为 `%zu`。
- 可以通过 `<stddef.h>`、`<stdio.h>` 等标准库头文件获得该类型。

### `sizeof`

`sizeof` 是 C 语言中的运算符（并非函数），用于获取对象或数据类型占用的字节数，结果类型为 `size_t`。

```c
sizeof(int);       // 获取 int 类型占用的字节数
sizeof(x);         // 获取对象 x 占用的字节数
sizeof(arr);       // 获取整个数组占用的字节数
sizeof(arr[0]);    // 获取单个数组元素占用的字节数
```

一般情况下，`sizeof` 的结果在编译期确定，且不对操作数求值；但涉及变长数组（VLA）时，可能需要在运行期计算。

### 数组长度计算

数组元素个数等于数组占用的总字节数除以单个元素占用的字节数。

```c
int arr[] = {12, -1, 18, 0, 25};
size_t count = sizeof(arr) / sizeof(arr[0]);
```

通用计算公式：

```c
sizeof(array) / sizeof(array[0])
```

注意：该方法要求能够获取完整的数组类型。当数组作为函数参数被调整为指针类型时，`sizeof` 获取的是指针的大小，而不是原数组的大小，因此无法通过该方法计算原数组长度。

### 无符号计数器的倒序遍历问题

使用 `size_t` 等无符号整数作为循环计数器时，应特别注意无符号整数的回绕问题。

错误写法：

```c
for (size_t i = n - 1; i >= 0; i--) {
    // ...
}
```

由于无符号整数始终大于或等于 0，因此条件 `i >= 0` 恒为真。当 `i` 从 0 递减时，会回绕至 `SIZE_MAX`，导致循环无法通过该条件正常结束。此外，当 `n == 0` 时，初始化表达式也会发生回绕。

推荐写法：

```c
for (size_t i = n; i-- > 0; ) {
    // 依次访问 n-1、n-2、...、0
}
```

也可以采用更加直观且不发生回绕的写法：

```c
for (size_t i = n; i > 0; ) {
    --i;
    // 依次访问 n-1、n-2、...、0
}
```

两种写法均能正确处理 `n == 0` 的情况。区别在于第一种写法在最后一次条件判断时仍会发生无符号回绕，但不会进入循环体；第二种则完全避免了回绕。


## 数组长度、边界与数组到指针的转换

```c
#include <stdio.h>

static int sum_array(const int *values, size_t count) {
    int total = 0;
    for (size_t i = 0; i < count; i++) {
        total += values[i];
    }
    return total;
}

int main(void) {
    constexpr size_t count = 5;
    int prices[count] = { 10, 20, 30, 40, 50 };
    size_t len = sizeof(prices) / sizeof(prices[0]);

    printf("count=%zu total=%d\n", len, sum_array(prices, len));
    return 0;
}
```

声明栈上的定长数组时，可用 C23 的 `constexpr`，或在 C17 中用 `#define`。

在多数表达式中，数组会转换为指向首元素的指针，这常称为“数组退化”。例如将 `prices` 传给函数时，传入的是 `&prices[0]`。指针不包含数组长度，因此需把长度一起传入。


## 字符串：处理与安全格式化

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *author = "Flavio";
    char greeting[22];

    int written = snprintf(greeting, sizeof(greeting), "Hello, %s!", author);
    if (written < 0 || (size_t)written >= sizeof(greeting)) {
        fprintf(stderr, "Greeting truncated\n");
        return 1;
    }

    printf("%s (len=%zu)\n", greeting, strlen(greeting));
    if (strcmp(author, "Flavio") == 0) {
        printf("Exact match\n");
    }
    return 0;
}
```

### 字符串指针与字符数组

```c
const char *author = "Flavio";
char greeting[22];
```

- `const char *author`：指向字符串常量的指针，不能通过该指针修改字符串内容，但可以改变指针指向。
- `char greeting[22]`：定义容量为 22 字节的字符数组，最多存储 21 个有效字符和一个 `\0`。
- C 语言字符串以 `\0` 作为结束标志。

### snprintf()：安全格式化字符串

```c
int written = snprintf(
    greeting,
    sizeof(greeting),
    "Hello, %s!",
    author
);
```

函数原型：

```c
int snprintf(char *s, size_t n, const char *format, ...);
```

参数含义：
- `s`：目标字符数组。
- `n`：目标缓冲区容量。
- `format`：格式化字符串。
- `...`：可变参数。

特点：
- 将格式化结果写入指定缓冲区。
- 最多写入 `n-1` 个有效字符，并保留 `\0` 结束符（当 `n > 0` 时）。
- 返回理论上需要生成的字符数，不包含 `\0`。
- 返回负数表示发生编码错误。
- 相比 `sprintf()`，可以限制缓冲区写入范围，避免缓冲区溢出。

### snprintf() 返回值检查

```c
if (written < 0 || (size_t)written >= sizeof(greeting)) {
    fprintf(stderr, "Greeting truncated\n");
    return 1;
}
```

判断条件：
- `written < 0`：格式化发生错误。
- `written >= sizeof(greeting)`：目标缓冲区不足，发生截断。

注意：
- `written` 类型为 `int`。
- `sizeof()` 返回类型为 `size_t`。
- `(size_t)written` 用于统一比较类型。
- `||` 具有短路求值特性，前面的条件成立时不会计算后面的表达式。

### sizeof() 与 strlen() 的区别

| 对比 | `sizeof()` | `strlen()` |
|---|---|---|
| 本质 | 运算符 | 库函数 |
| 计算内容 | 对象占用的字节数 | 字符串实际长度 |
| 是否计算 `\0` | 对字符数组而言会计算 | 不计算 |
| 返回类型 | `size_t` | `size_t` |
| 适用对象 | 对象或类型 | 以 `\0` 结尾的字符串 |

例如：

```c
char str[20] = "Hello";

sizeof(str);  // 20
strlen(str);  // 5
```

### strcmp()：比较字符串

```c
strcmp(author, "Flavio");
```

函数原型：

```c
int strcmp(const char *s1, const char *s2);
```

返回值：

| 返回结果 | 含义 |
|---|---|
| `< 0` | 第一个字符串小于第二个 |
| `== 0` | 两个字符串内容完全相同 |
| `> 0` | 第一个字符串大于第二个 |

注意：不能使用 `==` 直接比较两个字符串的内容，因为它比较的是指针地址，而不是字符串本身。

### printf() 与 fprintf()

| 函数 | 作用 |
|---|---|
| `printf()` | 向标准输出 `stdout` 输出内容 |
| `fprintf(stdout, ...)` | 向指定标准输出流输出内容 |
| `fprintf(stderr, ...)` | 向标准错误输出流输出内容 |

常见用途：
- `stdout`：正常程序输出。
- `stderr`：错误信息和诊断信息。

### 常见格式说明符

| 格式说明符 | 含义 |
|---|---|
| `%s` | 输出字符串 |
| `%c` | 输出单个字符 |
| `%d` | 输出有符号十进制整数 |
| `%zu` | 输出 `size_t` 类型 |
| `\n` | 换行 |
| `\0` | 字符串结束标志 |

### 核心记忆

- `snprintf()`：限制缓冲区容量的格式化字符串输出，重点检查返回值。
- `strlen()`：计算字符串实际长度，不包含 `\0`。
- `sizeof()`：计算对象占用的字节数。
- `strcmp()`：比较字符串内容，返回 0 表示相等。
- `==`：比较指针地址，不等于比较字符串内容。
- `stderr`：标准错误输出流。
- C 字符串必须以 `\0` 结束。

**重点：`snprintf()` 的截断判断、`sizeof()` 与 `strlen()` 的区别，以及 `strcmp()` 与 `==` 的区别。**
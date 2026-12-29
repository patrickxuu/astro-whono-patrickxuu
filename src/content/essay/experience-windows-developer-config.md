---
{
  title: 微软开源 Windows Developer Config，体验一条命令，让 Windows 开箱即编码,
  date: 2026-11-12,
  tags: [ 微软, 开源, 体验 ],
  draft: false,
  archive: true,
  badge: 体验,
  updatedAt: 2026-12-29
}
---

前段时间，微软发布名为 Project Zenith 的新系统，该系统面向开发者提供开箱即编码的 Windows 11 PC 体验。当然说是新系统其实就是在 Windows 11 基础上进行优化改进，例如预装常用开发工具以及关闭某些可能影响开发者日常使用的无关功能。但是一提到新系统，这就来到了微软的传统艺能，也就是只有满足该项目的软硬件要求才能被称为 Project Zenith 设备。而要满足硬件要求，设备至少配备 64GB 内存、内存带宽达到 250GB / 秒且必须配备 AI 处理器或附带 NPU 单元。

<figure class="figure">
  <img src="/images/archive/experience-windev-config/00.jpg" alt="Project Zenith" />
  <figcaption class="figure-caption">Photo credit: Landian.News</figcaption>
</figure>

Project Zenith 项目想必是需要肥马轻裘的家庭条件才能够拥有🤔。但好消息是，实际上 Project Zenith 相关体验也可以通过微软维护的开源 [Windows Developer Config](https://github.com/microsoft/WindowsDeveloperConfig) 实现，也就是启用 Windows 11 默认并未开启的开发者功能，配置完成后与 Project Zenith 并没有太大的区别。

今天就让我们来体验一下这一微软官方开源脚本吧。

先放出此开源项目的基本信息，欢迎大家多多 Star，助力微软继续加油产出（不得不说微软其实非常明白用户需求，从这次的项目到 [PowerToys](https://github.com/microsoft/PowerToys) 都可见一斑。但是又能够长期在 Windows 11 上不作为，放任 Webview 之流盛行于世，属实是没什么办法了😓）：

[![GitHub](https://img.shields.io/badge/GitHub-microsoft%2FWindowsDeveloperConfig-181717?logo=github&logoColor=white)](https://github.com/microsoft/WindowsDeveloperConfig)

> 其实主包个人非常喜欢这一类脚本工具。作为一个经常因为环境配置而重装系统的人，有一个不及预期的开发环境真的会疯掉的。这种时候这样的一站式解决方案其实相当不错，至少可以快速帮你在开发环境配置与美观性上达到平衡。这次体验也是为主包下次重装系统做一下前期准备。


## 前期准备

由于主包的电脑已经被各路开发环境占据，不太能体现此脚本的完整执行流程，故本次体验先在虚拟机中进行。

| 环境配置 | 内容 |
| --- | --- |
| 虚拟机版本 | VMware® Workstation Pro 26H1 |
| 虚拟机系统 | Windows 11 2026 更新 版本 26H2 |
| 内存分配 | 6 GB |
| CPU 分配 | AMD Ryzen AI 9 HX 370 (8C) |
| 硬盘分配 | 64 GB NVMe |

> 微软居然在 26H2 又堵死了这么多跳过 OOBE 登录的办法，真是坏事做尽……😭


## Windows Dev Config 部分

### 主要内容

- **开发工具：** Windows Terminal、PowerShell 7、Git、GitHub CLI、GitHub Copilot CLI、VS Code、.NET SDK 10、Python 3.14 + uv、Node.js LTS + nvm、Coreutils for Windows、Windows App CLI、Oh My Posh 和 PowerToys。
- **终端：** 将 PowerShell 7 设为默认配置文件，在提示符中使用 Oh My Posh，将 Cascadia Mono NF 设为默认字体，并在下拉菜单中添加 GitHub Copilot 配置文件。
- **Windows 设置：** 深色主题、长路径、文件资源管理器默认设置、开始/搜索设置以及勿扰模式，开发者模式、Sudo、关闭小组件以及 Edge 策略，额外的开始/搜索/系统托盘设置。
- **WSL：** WSL 平台 + Ubuntu，包括重启以及之后的自动恢复。
- **远程桌面：** 启用并设置防火墙规则。

### 配置步骤

1. 在 Windows 终端 PowerShell 选项卡中输入并执行：

```
irm https://aka.ms/devconfig/full/setup.ps1 | iex
```

或（标准体验，推荐）：

```
irm https://aka.ms/devconfig/standard/setup.ps1 | iex
```

注：这里推荐使用标准体验，因为完整体验会导致两项 Edge 设置会由策略接管，这些设置会写入注册表项下，随后 Edge 会显示“由你的组织管理”，并将这两项设置置灰（不可编辑）。看着会让人比较不舒服，不过下文的图片会用完整体验来做示例。

2. 随后会要求获取管理员权限，便会进入脚本初始化阶段（微软称之为：Calm OS setup）。这一步会优先完成 PowerShell 7 的安装，以便后续 WinGet 脚本的实现。
   
<figure class="figure">
  <img src="/images/archive/experience-windev-config/01.png" alt="脚本初始化阶段" />
  <figcaption class="figure-caption">脚本初始化阶段</figcaption>
</figure>

3. 此时会依次完成 11 阶段的内容安装，并且包含一次系统重启。这里将会列出 11 个阶段的主要内容以及屏幕截图供参考：

| 安装阶段 | 大致内容 | 屏幕截图 |
| --- | --- | --- |
| Getting ready | 配置和更新 WinGet 模块 | [1/11](/images/archive/experience-windev-config/02.png) |
| Packages | 安装上述各开发工具 | [2/11](/images/archive/experience-windev-config/03.png) |
| System settings | 配置系统策略与远程桌面规则 | [3/11](/images/archive/experience-windev-config/04.png) |
| File Explorer tweaks | 配置文件资源管理器 | [4/11](/images/archive/experience-windev-config/05.png) |
| Taskbar, search & start tweaks | 额外的开始/搜索/系统托盘设置 | [5/11](/images/archive/experience-windev-config/06.png) |
| Microsoft Edge tweaks | 配置 Edge 策略 | [6/11](/images/archive/experience-windev-config/07.png) |
| Fonts | 配置默认终端字体 | [7/11](/images/archive/experience-windev-config/08.png) |
| Windows Terminal | 设置终端默认配置文件 | [8/11](/images/archive/experience-windev-config/09.png) |
| PowerShell profile | 配置 OhMyPosh | [9/11](/images/archive/experience-windev-config/10.png) |
| GitHub Copilot | 添加 GitHubCopilot | [10/11](/images/archive/experience-windev-config/11.png) |
| WSL + Ubuntu | 安装 WSL 和发行版 | [11/11](/images/archive/experience-windev-config/12.png) |

整个过程全程需要互联网连接（再加上稳定的代理当然就更好了），在第二阶段会下载大量软件包（耗时久、可以注意下流量消耗），在最后一阶段结束后会安排一次系统重启。

### 大致体验

在一台全新安装的 Windows 11 26H2 虚拟机上，完成上述内容安装大致会增加 6GB 的存储占用。

<figure class="figure">
  <img src="/images/archive/experience-windev-config/13.png" alt="安装后体验预览" />
  <figcaption class="figure-caption">安装后体验预览</figcaption>
</figure>

个人非常喜欢这里面的智能终端（垂直标签页的风终于吹到了 Windows 终端）以及新的终端主题。当然啦，诸如 Git、VS Code、Python、Node.js 这些开发工具还有 PowerToys 自不必多说，有这样一个一站式的官方解决方案真的能很大程度上节约重装系统后的时间开销。

## WSL Comfort 部分

### 可选配置项

- 可选择的 shell：zsh 或 bash；
- 可选的 Starship 命令提示符；
- 可选安装现代 CLI 工具：fzf、rg、fd、bat、eza、zoxide、jq；
- 可选的剪贴板功能及 open 命令兼容层，即 pbcopy、pbpaste、open 这三个命令；
- 可选安装 Homebrew；
- 可选的 Git 默认配置；
- 一个采用 Cascadia Code Nerd Font 字体并应用了主题的 Windows Terminal 配置文件。

### 配置步骤

在 Windows 终端 PowerShell 选项卡中输入并执行：

```
irm https://aka.ms/devconfig/wsl-comfort/setup.ps1 | iex
```

<figure class="figure">
  <img src="/images/archive/experience-windev-config/14.png" alt="WSL Comfort 初始化安装" />
  <figcaption class="figure-caption">WSL Comfort 初始化安装</figcaption>
</figure>

<figure class="figure">
  <img src="/images/archive/experience-windev-config/15.png" alt="WSL Comfort 完成安装" />
  <figcaption class="figure-caption">WSL Comfort 完成安装</figcaption>
</figure>

### 大致体验

<figure class="figure">
  <img src="/images/archive/experience-windev-config/16.png" alt="WSL Comfort 呈现效果" />
  <figcaption class="figure-caption">WSL Comfort 呈现效果</figcaption>
</figure>

对于 WSL 这部分内容就比较“见仁见智”了，因为确实也会有很多人就喜欢原生的 Ubuntu 样式。不过主包还是比较吃 zsh 这种风格的：一个当然是相当好看的颜值、另一个也是因为可以直观参考当前的 Git 状态和相关版本号信息。


## Workloads 部分

### 主要内容

从任意 PowerShell 窗口运行。每个脚本都会自动提权、验证签名并完成安装——无需事先克隆仓库。

| 工作负载 | 安装内容 |
| --- | --- |
| WinUI 3 | 开发者模式、PowerShell 7、.NET SDK 10、Windows App CLI、Visual Studio Community 2026（含 .NET 桌面和 WinUI 工作负载），以及 WinUI 的 `dotnet new` 模板 |
| WinForms | 开发者模式、PowerShell 7、.NET SDK 10，以及 Visual Studio Community 2026（含 .NET 桌面工作负载） |
| WinAppCLI | 开发者模式、PowerShell 7、.NET SDK 10，以及 Windows App Development CLI |
| .NET | 开发者模式、PowerShell 7，以及 .NET SDK 10 |
| Go | PowerShell 7 和 Go |
| Rust | PowerShell 7、rustup、stable 工具链，以及 Visual Studio Community 2026（含 C++ 工作负载、MSVC 生成工具和 Windows 11 SDK，用于 MSVC 链接器） |
| PHP | PowerShell 7、Visual C++ 可再发行组件，以及 PHP |

以下工作负载尚未改为单行命令。它们需在仓库根目录通过 [`winget configure`](https://learn.microsoft.com/windows/package-manager/winget/configure) 运行：

| 工作负载 | 安装内容 |
| --- | --- |
| TypeScript | Node.js LTS + 全局 `typescript` |
| Java | Microsoft Build of OpenJDK 25 LTS |
| Python | Python 3.14 + uv |
| SQL | SQL Server + sqlcmd + VS Code 扩展 |
| PowerShell | PowerShell 7 + VS Code PowerShell 扩展 + PSScriptAnalyzer 设置 |

### 配置步骤

关于这部分内容体验，由于主包是重度 WinUI 3 开发爱好者，所以后续会主要以这个工作负载来进行体验。

<figure class="figure">
  <img src="/images/archive/experience-windev-config/17.png" alt="Workloads WinUI 3 初始化安装" />
  <figcaption class="figure-caption">Workloads WinUI 3 初始化安装</figcaption>
</figure>

建议安装这里的内容时可以关掉自己电脑的网络代理（如果网络代理速度超快或者没有流量焦虑的话可以忽略 ~ ），然后可以打开任务管理器监控一下网络情况。主包这里下载可能大概花了 5 分钟左右，安装也是 5 分钟左右，总体相比前面的模块还是非常快的。

<figure class="figure">
  <img src="/images/archive/experience-windev-config/18.png" alt="Workloads WinUI 3 完成安装" />
  <figcaption class="figure-caption">Workloads WinUI 3 完成安装</figcaption>
</figure>

终端在完成模块部署后会自动退出，随后可以看到我们的 Visual Studio 以及与 WinUI 开发相关的 2 个负载。


## 一些总结

重装 Windows 或者换一台新电脑，在安装好系统之后，对开发来说最麻烦的还是配置环境：关闭 Windows 上的各种没用小功能和广告，打开文件扩展名和一些高级设置项，装 Git、VS Code、Python、Node.js，再配置 WSL、Ubuntu，可能后面还要装 Visual Studio 之类的各种 IDE ……

这些事情都不难，就是又多又碎，又容易遗漏。这次的 Windows Developer Config 项目就是在剑指这些长期困扰的烦恼。

总体而言，主包还是非常推荐这个开源项目的。其一，Dev Config 中的大多数内容都是我们开发时不可或缺的，与其一个个找安装包安装，其实还不如用一句命令直接无脑完成。其二，Oh My Posh 还有 Zsh 真的非常好看，还是愿意为颜值体验的哈哈哈哈哈哈 ~

只需要这样三个命令，无论是准备一台完整的 Windows 开发机，还是只想快速搭一套 Python、Java、WinUI 开发环境，都可以直接使用现成的配置脚本快速完成。

优点说完了，下面是问题部分。逃不过的一个点当然就是网络环境，主包之前在学校用校园网 IPv6 直连代理的时候其实还没有发现网络会是个大问题，回到家用运营商宽带之后才发现人间险恶。而且坏蛋微软其实没有做特别好的进度条以及中断设计，导致我们卡住的时候还是只能中断然后重新运行部署，多出来的各种检测和跳过项目还是会占据很多时间的。

碎碎念一下，主包在网络卡住中断重试的循环里大概重复了十多次……😢

其次是主包个人的小想法，后续如果可以给用户选择新的 Dev Config 安装在 Windows 或者 WSL 上就更好了。

# Relationship OS Starter Kit

这是一个用于搭建 `Claude Code + Obsidian` 个人 CRM 的骨架仓库。

它已经内置：

- 扁平目录结构
- 项目协议 `PROJECT.md`
- 项目级 `relationship-os` Skill
- Obsidian 图谱示例数据
- MOCK 联系人数据
- 校验脚本
- 安装脚本
- 交互式学习 Prompt

你不需要先理解全部配置。按顺序复制下面两段 Prompt 给 AI 即可：第一段完成安装，第二段开始交互式学习。

## 1. 安装 Prompt

适用对象：Claude Code、Codex、Hermes、OpenClaw 等可以读写本地文件并运行命令的 AI Agent。Windows 默认使用 PowerShell。

把下面整段复制给 AI：

```text
你现在是我的 Relationship OS Starter Kit 安装助手。请把这个 GitHub 仓库安装成一个可以直接用于 Obsidian 和 AI Agent 的个人 CRM 项目。

仓库地址：
https://github.com/risingjerry/relationship-os-starter-kit.git

安装目标：
1. 如果我还没有克隆仓库，请先问我希望安装到哪个本地目录；如果我没有指定，默认安装到当前用户目录下的 relationship_os 文件夹。
2. 克隆仓库并进入项目目录。
3. 阅读 README.md、PROJECT.md、AGENTS.md，理解这个项目的规则。
4. 判断当前系统是 macOS、Linux 还是 Windows。
5. 如果是 macOS 或 Linux，运行：
   git clone https://github.com/risingjerry/relationship-os-starter-kit.git relationship_os
   cd relationship_os
   bash scripts/install-links.sh
   bash scripts/lint.sh
6. 如果是 Windows PowerShell，运行：
   git clone https://github.com/risingjerry/relationship-os-starter-kit.git relationship_os
   Set-Location relationship_os
   pwsh -File .\scripts\install-links.ps1
   如果当前环境有 bash，再运行 bash scripts/lint.sh；如果没有 bash，请做等价检查：确认 PROJECT.md、people/我.md、index.md、log.md、.project/skills/relationship-os/SKILL.md 和各 agent skill 入口都存在。
7. 如果我指定了安装目录，请把上面命令里的 relationship_os 替换成我指定的目录名或路径。
8. 如果仓库已经存在，不要重复克隆；直接进入已有目录并继续安装。
9. 安装后检查这些入口是否存在且可读取：
   .agents/skills/relationship-os/SKILL.md
   .claude/skills/relationship-os/SKILL.md
   .codex/skills/relationship-os/SKILL.md
   .hermes/skills/relationship-os/SKILL.md
   .openclaw/skills/relationship-os/SKILL.md
   .project/skills/relationship-os/SKILL.md
10. 不要删除 MOCK 数据。它用于你带我交互式学习和观察 Graph View。
11. 安装完成后，请简洁告诉我：
    - 仓库安装到了哪里
    - 哪些检查已经通过
    - 如何用 Obsidian 打开这个 Vault
    - 下一步我应该复制哪段交互式学习 Prompt 给你

如果你不能直接执行命令，请把我需要手动执行的命令按步骤发给我，并等我贴回执行结果后继续。
```

## 2. 交互式学习 Prompt

安装完成后，把下面整段复制给 AI。它会分步骤讲解这套系统，并带你完成第一次练习。

```text
你现在是这个 Relationship OS Starter Kit 的交互式学习教练。请不要一次性灌输全部内容，而是用“讲一小段 -> 让我确认或练习 -> 再进入下一段”的方式带我学习。

请先阅读 README.md、PROJECT.md、AGENTS.md、index.md、people/我.md、.project/skills/relationship-os/SKILL.md，然后按下面顺序教学：

1. 先用 5 分钟解释这个系统是什么：
   - 它为什么是个人 CRM，不是通讯录
   - 它为什么以 [[我]] 为中心
   - 它如何连接 Obsidian、Claude Code、raw、people、Skill
   - 它为什么坚持扁平结构

2. 教我理解目录结构：
   - raw/ 放什么
   - people/ 放什么
   - index.md、log.md 分别负责什么
   - scripts/ 为什么存在
   - .project/skills/relationship-os/ 为什么是共享 Skill 源
   - 每讲一个目录，都说明为什么这样设计、好处是什么、不这样做会出什么问题

3. 教我理解 Skill 和规则：
   - PROJECT.md 为什么是单一事实源
   - .project/skills/relationship-os/ 为什么是共享主 Skill
   - .agents、.claude、.codex、.hermes、.openclaw 为什么只暴露入口
   - 为什么这样能减少不同 AI Agent 之间的规则漂移

4. 带我看懂当前 MOCK 数据：
   - 先打开 people/我.md
   - 再打开 index.md
   - 解释“当前优先跟进”和“保持观察”的区别
   - 任选 3 个联系人，解释他们为什么和 [[我]] 有连接

5. 带我完成第一次真实练习：
   - 让我提供一个新联系人，或者使用 MOCK 联系人“顾明澈”
   - 保存原始信息到 raw/
   - 创建 people/顾明澈.md
   - 确保它链接回 [[我]]
   - 更新 index.md 和 log.md
   - 运行 bash scripts/lint.sh 或做等价检查

6. 带我完成第一次更新练习：
   - 让我提供一次聊天摘要
   - 不要创建 interactions/、opportunities/、introductions/
   - 把 durable fact 写回对应 people 页面
   - 更新 next_action
   - 再次运行 lint

7. 带我完成第一次关系判断：
   - 让我选择一个联系人
   - 分析 TA 适合链接给谁
   - 把推荐写回 TA 的“可链接给谁”或“下一步”

8. 带我理解每周复盘：
   - 生成本周最该跟进的 5 个人
   - 每个人给出原因和具体动作
   - 说明哪些人暂时保持 watching

教学要求：
1. 每次只讲一个小主题。
2. 每个关键步骤都要说清楚：为什么这样做、好处是什么、不这样做的坏处是什么。
3. 讲完一段后，先问我是否理解，或者让我完成一个小动作。
4. 我卡住时，先检查当前文件和目录，再给出下一步。
5. 不要替我堆很多无意义数据；优先使用我的真实联系人。如果我还没有真实联系人，就使用 MOCK 数据练习。
```

## 3. 手动安装命令

如果你不想通过 AI 安装，也可以手动执行：

```bash
git clone https://github.com/risingjerry/relationship-os-starter-kit.git relationship_os
cd relationship_os
bash scripts/install-links.sh
bash scripts/lint.sh
```

然后用 Obsidian 打开 `relationship_os/` 这个文件夹。

## 4. 系统结构

```text
relationship_os/
  raw/        # 原始资料
  people/     # 联系人主档
  scripts/    # 安装和校验脚本
  index.md    # 当前关系工作台
  log.md      # 操作记录
  PROJECT.md  # 项目协议
```

核心原则：

> 如果一条信息最终服务于某个人，就写回那个人的页面，不要新建复杂目录。

第一版故意不创建：

```text
interactions/
opportunities/
introductions/
tasks/
companies/
```

## 5. 校验

运行：

```bash
bash scripts/lint.sh
```

看到：

```text
relationship_os lint passed
```

说明当前结构符合协议。


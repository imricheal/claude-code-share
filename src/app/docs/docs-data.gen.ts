// 自动生成文件，请勿手动修改
// 生成时间: 2026-04-17T06:41:50.005Z

export interface DocFile {
  title: string;
  slug: string;
  content: string;
}

export interface DocModule {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  description: string;
  files: DocFile[];
}

export const docsModules: DocModule[] = [
  {
    id: "slash-commands",
    title: "01",
    subtitle: "斜杠命令",
    icon: "terminal",
    color: "#00fff2",
    description: "55+ 内置命令和自定义斜杠命令，掌控 Claude Code 的所有交互方式",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Slash Commands 参考指南

## 概览

Slash command 是你在 Claude 的交互式会话中用来控制行为的快捷方式，主要分为几类：

- **内置命令**：Claude Code 自带，例如 \`/help\`、\`/clear\`、\`/model\`
- **Skills**：你自己定义的命令，基于 \`SKILL.md\` 文件，例如 \`/optimize\`、\`/pr\`
- **插件命令**：来自已安装插件的命令，例如 \`/frontend-design:frontend-design\`
- **MCP prompts**：来自 MCP server 的命令，例如 \`/mcp__github__list_prs\`

> **注意**：自定义 slash command 已经合并进 Skills。\`.claude/commands/\` 仍然可用，但现在更推荐使用 \`.claude/skills/\`。两者都会创建 \`/command-name\` 形式的快捷命令。完整参考请见 [Skills 指南](../03-skills/README.md)。

## 内置命令速查

Claude Code 目前提供 55+ 个内置命令和 5 个内置 Skills。你可以在 Claude Code 中输入 \`/\` 查看全部，也可以输入 \`/\` 后继续键入字母进行筛选。

| 命令 | 作用 |
|---------|---------|
| \`/add-dir <path>\` | 添加工作目录 |
| \`/agents\` | 管理 agent 配置 |
| \`/branch [name]\` | 将当前对话分支到新会话（别名：\`/fork\`。注意：\`/fork\` 在 v2.1.77 中更名为 \`/branch\`） |
| \`/btw <question>\` | 额外问题，不写入历史 |
| \`/chrome\` | 配置 Chrome 浏览器集成 |
| \`/clear\` | 清空对话（别名：\`/reset\`、\`/new\`） |
| \`/color [color|default]\` | 设置提示栏颜色 |
| \`/compact [instructions]\` | 压缩对话，可附带聚焦指令 |
| \`/config\` | 打开设置（别名：\`/settings\`） |
| \`/context\` | 用彩色网格可视化上下文占用 |
| \`/copy [N]\` | 将 assistant 回复复制到剪贴板；\`w\` 会写入文件 |
| \`/cost\` | 查看 token 使用统计 |
| \`/desktop\` | 继续在桌面应用中处理（别名：\`/app\`） |
| \`/diff\` | 查看未提交更改的交互式 diff |
| \`/doctor\` | 检查安装健康状态 |
| \`/effort [low|medium|high|max|auto]\` | 设置推理强度；\`max\` 需要 Opus 4.6 |
| \`/exit\` | 退出 REPL（别名：\`/quit\`） |
| \`/export [filename]\` | 将当前对话导出为文件或剪贴板内容 |
| \`/extra-usage\` | 配置额外用量以应对速率限制 |
| \`/fast [on|off]\` | 切换快速模式 |
| \`/feedback\` | 提交反馈（别名：\`/bug\`） |
| \`/help\` | 显示帮助 |
| \`/hooks\` | 查看 hook 配置 |
| \`/ide\` | 管理 IDE 集成 |
| \`/init\` | 初始化 \`CLAUDE.md\`，可设置 \`CLAUDE_CODE_NEW_INIT=1\` 启用交互式流程 |
| \`/insights\` | 生成会话分析报告 |
| \`/install-github-app\` | 配置 GitHub Actions app |
| \`/install-slack-app\` | 安装 Slack app |
| \`/keybindings\` | 打开快捷键配置 |
| \`/login\` | 切换 Anthropic 账号 |
| \`/logout\` | 退出当前 Anthropic 账号 |
| \`/mcp\` | 管理 MCP servers 和 OAuth |
| \`/memory\` | 编辑 \`CLAUDE.md\`，切换自动记忆 |
| \`/mobile\` | 生成移动端扫码二维码（别名：\`/ios\`、\`/android\`） |
| \`/model [model]\` | 选择模型，并可用左右箭头调整 effort |
| \`/passes\` | 分享一周免费 Claude Code 使用权 |
| \`/permissions\` | 查看或更新权限（别名：\`/allowed-tools\`） |
| \`/plan [description]\` | 进入规划模式 |
| \`/plugin\` | 管理插件 |
| \`/pr-comments [PR]\` | 获取 GitHub PR 评论 |
| \`/privacy-settings\` | 隐私设置（仅 Pro/Max） |
| \`/release-notes\` | 查看更新日志 |
| \`/reload-plugins\` | 重新加载当前插件 |
| \`/remote-control\` | 从 claude.ai 进行远程控制（别名：\`/rc\`） |
| \`/remote-env\` | 配置默认远程环境 |
| \`/rename [name]\` | 重命名会话 |
| \`/resume [session]\` | 恢复对话（别名：\`/continue\`） |
| \`/review\` | **已弃用**，请改用 \`code-review\` 插件 |
| \`/rewind\` | 回退对话和/或代码（别名：\`/checkpoint\`） |
| \`/sandbox\` | 切换沙盒模式 |
| \`/schedule [description]\` | 创建/管理定时任务 |
| \`/security-review\` | 分析分支中的安全漏洞 |
| \`/skills\` | 列出可用 Skills |
| \`/stats\` | 可视化每日使用量、会话和连续天数 |
| \`/status\` | 显示版本、模型、账号 |
| \`/statusline\` | 配置状态栏 |
| \`/tasks\` | 列出/管理后台任务 |
| \`/terminal-setup\` | 配置终端快捷键 |
| \`/theme\` | 更改颜色主题 |
| \`/voice\` | 切换按住说话语音输入 |

### 内置 Skills

以下 Skills 随 Claude Code 一起提供，调用方式和 slash command 一样：

| Skill | 作用 |
|-------|---------|
| \`/batch <instruction>\` | 使用 worktree 编排大规模并行修改 |
| \`/claude-api\` | 加载 Claude API 参考，便于为项目所用语言编写代码 |
| \`/debug [description]\` | 启用调试日志 |
| \`/loop [interval] <prompt>\` | 按固定间隔重复运行提示词 |
| \`/simplify [focus]\` | 审查改动文件的代码质量 |

### 已弃用命令

| 命令 | 状态 |
|---------|--------|
| \`/review\` | 已弃用，已被 \`code-review\` 插件替代 |
| \`/output-style\` | 自 v2.1.73 起弃用 |
| \`/fork\` | 已重命名为 \`/branch\`（别名仍可用，v2.1.77） |
| \`/vim\` | 自 v2.1.92 起移除；改用 \`/config → Editor mode\` |

### 最近变化

- \`/fork\` 已更名为 \`/branch\`，但保留 \`/fork\` 作为别名（v2.1.77）
- \`/output-style\` 已弃用（v2.1.73）
- \`/review\` 已弃用，推荐改用 \`code-review\` 插件
- 新增 \`/effort\`，其中 \`max\` 级别需要 Opus 4.6
- 新增 \`/voice\`，用于按住说话语音输入
- 新增 \`/schedule\`，用于创建和管理定时任务
- 新增 \`/color\`，用于自定义提示栏颜色
- \`/model\` 选择器现在显示人类可读标签，例如 “Sonnet 4.6”
- \`/resume\` 支持 \`/continue\` 别名
- MCP prompts 可作为 \`/mcp__<server>__<prompt>\` 命令使用，见 [MCP Prompts as Commands](#mcp-prompts-作为命令)

## 自定义命令（现已归入 Skills）

自定义 slash command 已经**合并到 Skills**。两种方式都可以通过 \`/command-name\` 调用：

| 方式 | 位置 | 状态 |
|----------|----------|--------|
| **Skills（推荐）** | \`.claude/skills/<name>/SKILL.md\` | 当前标准 |
| **旧式命令** | \`.claude/commands/<name>.md\` | 仍可使用 |

如果 skill 和 command 同名，**skill 优先**。例如同时存在 \`.claude/commands/review.md\` 和 \`.claude/skills/review/SKILL.md\` 时，会使用 skill 版本。

### 迁移路径

你现有的 \`.claude/commands/\` 文件可以继续直接使用。若要迁移到 Skills：

**迁移前（Command）：**
\`\`\`text
.claude/commands/optimize.md
\`\`\`

**迁移后（Skill）：**
\`\`\`text
.claude/skills/optimize/SKILL.md
\`\`\`

### 为什么用 Skills

- **目录结构**：可以把脚本、模板、参考文件打包在一起
- **自动触发**：相关场景下 Claude 可以自动调用
- **调用控制**：可以决定由用户、Claude 或两者共同调用
- **子 agent 执行**：可在隔离上下文中运行 skill
- **渐进披露**：只在需要时加载额外文件

### 把自定义命令做成 Skill

创建一个包含 \`SKILL.md\` 的目录：

\`\`\`bash
mkdir -p .claude/skills/my-command
\`\`\`

**文件：** \`.claude/skills/my-command/SKILL.md\`

\`\`\`yaml
---
name: my-command
description: 这个命令的作用，以及何时使用它
---

# 我的命令

当该命令被触发时，Claude 需要遵循的说明。

1. 第一步
2. 第二步
3. 第三步
\`\`\`

### Frontmatter 参考

| 字段 | 作用 | 默认值 |
|-------|---------|---------|
| \`name\` | 命令名（会变成 \`/name\`） | 目录名 |
| \`description\` | 简短说明，帮助 Claude 判断何时使用 | 第一段 |
| \`argument-hint\` | 自动补全时显示的参数提示 | 无 |
| \`allowed-tools\` | 命令可无权限使用的工具 | 继承 |
| \`model\` | 指定要使用的模型 | 继承 |
| \`disable-model-invocation\` | 若为 \`true\`，只有用户能调用，Claude 不能自动调用 | \`false\` |
| \`user-invocable\` | 若为 \`false\`，不会出现在 \`/\` 菜单中 | \`true\` |
| \`context\` | 设为 \`fork\` 时，在隔离 subagent 中运行 | 无 |
| \`agent\` | \`context: fork\` 时使用的 agent 类型 | \`general-purpose\` |
| \`hooks\` | Skill 范围内的 hooks（PreToolUse、PostToolUse、Stop） | 无 |

### 参数

命令可以接收参数：

**使用 \`$ARGUMENTS\` 接收全部参数：**

\`\`\`yaml
---
name: fix-issue
description: 根据编号修复 GitHub issue
---

按团队编码规范修复 #$ARGUMENTS
\`\`\`

调用 \`/fix-issue 123\` 时，\`$ARGUMENTS\` 会变成 \`123\`。

**使用 \`$0\`、\`$1\` 等接收单个参数：**

\`\`\`yaml
---
name: review-pr
description: 按优先级审查 PR
---

审查 #$0，优先级为 $1
\`\`\`

调用 \`/review-pr 456 high\` 时，\`$0="456"\`，\`$1="high"\`。

### 用 Shell 命令注入动态上下文

在 prompt 发送前，可用 \`!\` 命令先执行 shell 命令：

\`\`\`yaml
---
name: commit
description: 使用上下文创建 git commit
allowed-tools: Bash(git *)
---

## 上下文

- 当前 git 状态：!\`git status\`
- 当前 diff：!\`git diff HEAD\`
- 当前分支：!\`git branch --show-current\`
- 最近提交：!\`git log --oneline -5\`

## 你的任务

根据以上变更，创建一个 git commit。
\`\`\`

### 文件引用

使用 \`@\` 引用文件内容：

\`\`\`markdown
审查 @src/utils/helpers.js 中的实现
比较 @src/old-version.js 和 @src/new-version.js
\`\`\`

## 插件命令

插件可以提供自定义命令：

\`\`\`text
/plugin-name:command-name
\`\`\`

如果没有命名冲突，也可以直接使用 \`/command-name\`。

**示例：**
\`\`\`bash
/frontend-design:frontend-design
/commit-commands:commit
\`\`\`

## MCP Prompts 作为命令

MCP servers 可以把 prompt 暴露成 slash command：

\`\`\`text
/mcp__<server-name>__<prompt-name> [arguments]
\`\`\`

**示例：**
\`\`\`bash
/mcp__github__list_prs
/mcp__github__pr_review 456
/mcp__jira__create_issue "Bug title" high
\`\`\`

### MCP 权限语法

在权限中控制 MCP server 访问：

- \`mcp__github\` - 访问整个 GitHub MCP server
- \`mcp__github__*\` - 通配符访问全部工具
- \`mcp__github__get_issue\` - 访问某个特定工具

## 命令架构

\`\`\`mermaid
graph TD
    A["用户输入：/command-name"] --> B{"命令类型？"}
    B -->|内置| C["执行内置命令"]
    B -->|Skill| D["加载 SKILL.md"]
    B -->|插件| E["加载插件命令"]
    B -->|MCP| F["执行 MCP Prompt"]

    D --> G["解析 Frontmatter"]
    G --> H["替换变量"]
    H --> I["执行 Shell 命令"]
    I --> J["发送给 Claude"]
    J --> K["返回结果"]
\`\`\`

## 命令生命周期

\`\`\`mermaid
sequenceDiagram
    participant User
    participant Claude as Claude Code
    participant FS as File System
    participant CLI as Shell/Bash

    User->>Claude: 输入 /optimize
    Claude->>FS: 搜索 .claude/skills/ 和 .claude/commands/
    FS-->>Claude: 返回 optimize/SKILL.md
    Claude->>Claude: 解析 frontmatter
    Claude->>CLI: 执行 !\`command\` 替换
    CLI-->>Claude: 命令输出
    Claude->>Claude: 替换 $ARGUMENTS
    Claude->>User: 处理 prompt
    Claude->>User: 返回结果
\`\`\`

## 本文件中的可用命令

这些示例命令可以作为 skill 或旧式命令安装。

### 1. \`/optimize\` - 代码优化

分析性能问题、内存泄漏和优化机会。

**用法：**
\`\`\`text
/optimize
[粘贴你的代码]
\`\`\`

**文件：** [optimize.md](optimize.md)

### 2. \`/pr\` - Pull Request 准备

引导你完成 PR 准备清单，包括 lint、测试和提交格式整理。

**用法：**
\`\`\`text
/pr
\`\`\`

**文件：** [pr.md](pr.md)

**截图：**
![/pr](pr-slash-command.png)

### 3. \`/generate-api-docs\` - API 文档生成器

从源码生成完整的 API 文档。

**用法：**
\`\`\`text
/generate-api-docs
\`\`\`

**文件：** [generate-api-docs.md](generate-api-docs.md)

### 4. \`/commit\` - 带上下文的 Git Commit

基于仓库中的动态上下文创建 git commit。

**用法：**
\`\`\`text
/commit [可选说明]
\`\`\`

**文件：** [commit.md](commit.md)

### 5. \`/push-all\` - 暂存、提交并推送

会先暂存所有改动，再提交，并带安全检查地推送到远端。

**用法：**
\`\`\`text
/push-all
\`\`\`

**文件：** [push-all.md](push-all.md)

**安全检查：**
- 密钥文件：\`.env*\`、\`*.key\`、\`*.pem\`、\`credentials.json\`
- API Keys：识别真实 key 与占位符
- 大文件：未使用 Git LFS 且大于 10MB
- 构建产物：\`node_modules/\`、\`dist/\`、\`__pycache__/\`

### 6. \`/doc-refactor\` - 文档重构

重组项目文档，让结构更清晰、可访问性更好。

**文件：** [doc-refactor.md](doc-refactor.md)

### 7. \`/setup-ci-cd\` - CI/CD 流水线配置

实现 pre-commit hooks 和 GitHub Actions 质量保障流程。

**文件：** [setup-ci-cd.md](setup-ci-cd.md)

### 8. \`/unit-test-expand\` - 测试覆盖率扩展

针对未测试分支和边界情况，提升测试覆盖率。

**文件：** [unit-test-expand.md](unit-test-expand.md)

## 安装

### 作为 Skills（推荐）

复制到你的 skills 目录：

\`\`\`bash
# 创建 skills 目录
mkdir -p .claude/skills

# 对每个命令文件，创建一个 skill 目录
for cmd in optimize pr commit; do
  mkdir -p .claude/skills/$cmd
  cp 01-slash-commands/$cmd.md .claude/skills/$cmd/SKILL.md
done
\`\`\`

### 作为旧式命令

复制到 commands 目录：

\`\`\`bash
# 项目范围（团队）
mkdir -p .claude/commands
cp 01-slash-commands/*.md .claude/commands/

# 个人使用
mkdir -p ~/.claude/commands
cp 01-slash-commands/*.md ~/.claude/commands/
\`\`\`

## 创建你自己的命令

### Skill 模板（推荐）

创建 \`.claude/skills/my-command/SKILL.md\`：

\`\`\`yaml
---
name: my-command
description: 这个命令做什么。用于 [触发条件]。
argument-hint: [可选参数]
allowed-tools: Bash(npm *), Read, Grep
---

# Command Title

## 上下文

- 当前分支：!\`git branch --show-current\`
- 相关文件：@package.json

## 指令

1. 第一步
2. 第二步，参数：$ARGUMENTS
3. 第三步

## 输出格式

- 如何格式化回复
- 需要包含什么
\`\`\`

### 仅用户可调用的命令（无自动触发）

对于带副作用、Claude 不应自动触发的命令：

\`\`\`yaml
---
name: deploy
description: 部署到生产环境
disable-model-invocation: true
allowed-tools: Bash(npm *), Bash(git *)
---

将应用部署到生产环境：

1. 运行测试
2. 构建应用
3. 推送到部署目标
4. 验证部署
\`\`\`

## 最佳实践

| 应该做 | 不要做 |
|------|---------|
| 使用清晰、以动作导向的命名 | 为一次性任务创建命令 |
| 在 \`description\` 中写清触发条件 | 在命令里写太复杂的逻辑 |
| 保持命令聚焦于单一任务 | 硬编码敏感信息 |
| 有副作用时使用 \`disable-model-invocation\` | 跳过 description 字段 |
| 用 \`!\` 前缀注入动态上下文 | 假设 Claude 知道当前状态 |
| 把相关文件组织进 skill 目录 | 所有内容都塞进一个文件 |

## 故障排查

### 找不到命令

**解决办法：**
- 检查文件是否位于 \`.claude/skills/<name>/SKILL.md\` 或 \`.claude/commands/<name>.md\`
- 确认 frontmatter 中的 \`name\` 与预期命令名一致
- 重启 Claude Code 会话
- 运行 \`/help\` 查看可用命令

### 命令没有按预期执行

**解决办法：**
- 补充更具体的指令
- 在 skill 文件中加入示例
- 如果使用 bash 命令，检查 \`allowed-tools\`
- 先用简单输入测试

### Skill 与 Command 冲突

如果同名同时存在，**skill 优先**。删除其中一个或重命名即可。

## 相关指南

- **[Skills](../03-skills/README.md)** - 完整的 Skills 参考
- **[Memory](../02-memory/README.md)** - 带 \`CLAUDE.md\` 的持久上下文
- **[Subagents](../04-subagents/README.md)** - 委派式 AI agents
- **[Plugins](../07-plugins/README.md)** - 打包好的命令集合
- **[Hooks](../06-hooks/README.md)** - 事件驱动自动化

## 其他资源

- [官方交互模式文档](https://code.claude.com/docs/en/interactive-mode) - 内置命令参考
- [官方 Skills 文档](https://code.claude.com/docs/en/skills) - 完整 Skills 参考
- [CLI Reference](https://code.claude.com/docs/en/cli-reference) - 命令行选项

---

**最后更新**: 2026 年 4 月 9 日
**Claude Code 版本**: 2.1.97

---

*Claude How To 指南系列的一部分*
`,
      },
      {
        title: "代码优化 /optimize",
        slug: "optimize",
        content: `---
description: 分析代码中的性能问题并提出优化建议
---

# 代码优化

按优先级审查提供的代码，重点关注以下问题：

1. **性能瓶颈** - 识别 O(n²) 操作和低效循环
2. **内存泄漏** - 查找未释放的资源、循环引用
3. **算法改进** - 建议更好的算法或数据结构
4. **缓存机会** - 识别重复计算
5. **并发问题** - 查找竞态条件或线程问题

请按以下格式输出：
- 问题严重性（Critical/High/Medium/Low）
- 代码位置
- 解释
- 推荐修复方案，附代码示例
`,
      },
      {
        title: "PR 准备 /pr",
        slug: "pr",
        content: `---
description: 清理代码、暂存变更并准备 Pull Request
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git diff:*), Bash(npm test:*), Bash(npm run lint:*)
---

# Pull Request 准备清单

在创建 PR 之前，请执行以下步骤：

1. 运行格式化：\`prettier --write .\`
2. 运行测试：\`npm test\`
3. 查看 git diff：\`git diff HEAD\`
4. 暂存变更：\`git add .\`
5. 按 conventional commits 创建提交信息：
   - \`fix:\` bug 修复
   - \`feat:\` 新功能
   - \`docs:\` 文档
   - \`refactor:\` 代码重构
   - \`test:\` 测试新增
   - \`chore:\` 维护

6. 生成 PR 摘要，包含：
   - 变更了什么
   - 为什么变更
   - 做了哪些测试
   - 可能的影响
`,
      },
      {
        title: "Git Commit /commit",
        slug: "commit",
        content: `---
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*), Bash(git diff:*)
argument-hint: [message]
description: 创建带上下文的 Git 提交
---

## 上下文

- 当前 git 状态: !\`git status\`
- 当前 git diff: !\`git diff HEAD\`
- 当前分支: !\`git branch --show-current\`
- 最近的提交: !\`git log --oneline -10\`

## 你的任务

根据上面的变更创建一个单独的 Git 提交。

如果通过参数传入了 message，就直接使用它：$ARGUMENTS

否则，分析这些变更，并按照 conventional commits 格式生成合适的提交信息：
- \`feat:\` 新功能
- \`fix:\` 修复 bug
- \`docs:\` 文档变更
- \`refactor:\` 代码重构
- \`test:\` 新增测试
- \`chore:\` 维护任务
`,
      },
      {
        title: "暂存提交推送 /push-all",
        slug: "push-all",
        content: `---
description: 暂存所有变更，创建提交并推送到远程（请谨慎使用）
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*), Bash(git push:*), Bash(git diff:*), Bash(git log:*), Bash(git pull:*)
---

# 提交并推送全部内容

⚠️ **注意**：将所有变更都暂存、提交并推送到远程。只有在你确认所有改动都应该放在一起时才使用。

## 工作流

### 1. 分析变更
并行运行：
- \`git status\` - 显示已修改/已添加/已删除/未跟踪文件
- \`git diff --stat\` - 显示变更统计
- \`git log -1 --oneline\` - 查看最近一次提交，便于统一提交信息风格

### 2. 安全检查

**❌ 如果发现以下内容，立即停止并警告：**
- Secrets：\`.env*\`、\`*.key\`、\`*.pem\`、\`credentials.json\`、\`secrets.yaml\`、\`id_rsa\`、\`*.p12\`、\`*.pfx\`、\`*.cer\`
- API Keys：任何 \`*_API_KEY\`、\`*_SECRET\`、\`*_TOKEN\` 变量包含真实值，而不是占位符，如 \`your-api-key\`、\`xxx\`、\`placeholder\`
- 大文件：\`>10MB\` 且未使用 Git LFS
- 构建产物：\`node_modules/\`、\`dist/\`、\`build/\`、\`__pycache__/\`、\`*.pyc\`、\`.venv/\`
- 临时文件：\`.DS_Store\`、\`thumbs.db\`、\`*.swp\`、\`*.tmp\`

**API Key 校验：**
检查修改文件中是否存在以下模式：
\`\`\`bash
OPENAI_API_KEY=sk-proj-xxxxx  # ❌ 检测到真实密钥！
AWS_SECRET_KEY=AKIA...         # ❌ 检测到真实密钥！
STRIPE_API_KEY=sk_live_...    # ❌ 检测到真实密钥！

# ✅ 可接受的占位符：
API_KEY=your-api-key-here
SECRET_KEY=placeholder
TOKEN=xxx
API_KEY=<your-key>
SECRET=\${YOUR_SECRET}
\`\`\`

**✅ 确认：**
- \`.gitignore\` 配置正确
- 没有合并冲突
- 分支正确（如果是 \`main\`/\`master\` 要提醒）
- API key 只是占位符

### 3. 请求确认

展示摘要：
\`\`\`
📊 变更摘要：
- X 个文件已修改，Y 个文件已新增，Z 个文件已删除
- 总计：+AAA 行新增，-BBB 行删除

🔒 安全性：✅ 无 secrets | ✅ 无大文件 | ⚠️ [警告]
🌿 分支： [name] → origin/[name]

我将执行：git add . → commit → push

请输入 'yes' 继续，或输入 'no' 取消。
\`\`\`

**在收到明确的 "yes" 之前不要继续。**

### 4. 执行（确认后）

按顺序运行：
\`\`\`bash
git add .
git status  # 验证暂存状态
\`\`\`

### 5. 生成提交信息

分析变更并创建 conventional commit：

**格式：**
\`\`\`
[type]: 简要摘要（最多 72 个字符）

- 关键改动 1
- 关键改动 2
- 关键改动 3
\`\`\`

**类型：** \`feat\`、\`fix\`、\`docs\`、\`style\`、\`refactor\`、\`test\`、\`chore\`、\`perf\`、\`build\`、\`ci\`

**示例：**
\`\`\`
docs: 更新概念文档，补充完整说明

- 添加架构图和表格
- 补充实用示例
- 扩展最佳实践部分
\`\`\`

### 6. 提交并推送

\`\`\`bash
git commit -m "$(cat <<'EOF'
[生成的提交信息]
EOF
)"
git push  # 如果失败：git pull --rebase && git push
git log -1 --oneline --decorate  # 验证
\`\`\`

### 7. 确认成功

\`\`\`
✅ 已成功推送到远程！

Commit: [hash] [message]
Branch: [branch] → origin/[branch]
Files changed: X (+insertions, -deletions)
\`\`\`

## 错误处理

- \`git add\` 失败：检查权限、锁定文件，确认仓库已初始化
- \`git commit\` 失败：修复 pre-commit hooks，检查 git 配置（user.name/email）
- \`git push\` 失败：
  - 非快进：\`git pull --rebase && git push\`
  - 没有远程分支：\`git push -u origin [branch]\`
  - 受保护分支：改用 PR 工作流

## 适用场景

✅ **适合：**
- 多文件文档更新
- 同时包含测试和文档的功能
- 跨多个文件的 bug 修复
- 项目级格式化/重构
- 配置变更

❌ **避免：**
- 不确定要提交哪些内容
- 包含 secrets/敏感数据
- 受保护分支且未经过审核
- 存在合并冲突
- 想保留更细粒度的提交历史
- pre-commit hooks 失败

## 替代方案

如果用户想保留控制权，可以建议：
1. **选择性暂存**：查看并暂存特定文件
2. **交互式暂存**：使用 \`git add -p\` 逐块选择
3. **PR 工作流**：创建分支 → 推送 → 发起 PR（使用 \`/pr\` 命令）

**⚠️ 记住**：在推送前始终先检查变更。拿不准时，使用单独的 git 命令会更可控。
`,
      },
      {
        title: "文档重构 /doc-refactor",
        slug: "doc-refactor",
        content: `---
name: 文档重构
description: 为项目重新组织文档结构，以提升清晰度和可访问性
tags: documentation, refactoring, organization
---

# 文档重构

根据项目类型重构项目文档结构：

1. **分析项目**：识别类型（库/API/Web 应用/CLI/微服务）、架构和用户角色
2. **集中管理文档**：将技术文档迁移到 \`docs/\`，并保留正确的交叉引用
3. **整理根目录 README.md**：将其精简为入口页，包含概览、快速开始、模块/组件摘要、许可证和联系方式
4. **为组件补充文档**：添加模块/包/服务级别的 README 文件，包含安装和测试说明
5. **按主题组织 \`docs/\`**：
   - 架构、API Reference、数据库、设计、故障排查、部署、贡献（根据项目需要调整）
6. **创建指南**（按需选择）：
   - 用户指南：面向应用最终用户的文档
   - API 文档：API 的端点、认证和示例
   - 开发指南：环境搭建、测试、贡献流程
   - 部署指南：服务/应用的生产部署
7. **所有图表都使用 Mermaid**（架构图、流程图、Schema 图）

保持文档简洁、易扫读，并与项目类型保持上下文一致。
`,
      },
      {
        title: "CI/CD 搭建 /setup-ci-cd",
        slug: "setup-ci-cd",
        content: `---
name: 设置 CI/CD 流水线
description: 实现 pre-commit hooks 和 GitHub Actions 质量保障
tags: ci-cd, devops, automation
---

# 设置 CI/CD 流水线

根据项目类型实现完整的 DevOps 质量门禁：

1. **分析项目**：检测语言、框架、构建系统和现有工具链
2. **配置 pre-commit hooks**，使用与语言匹配的工具：
   - 格式化：Prettier/Black/gofmt/rustfmt 等
   - 代码检查：ESLint/Ruff/golangci-lint/Clippy 等
   - 安全：Bandit/gosec/cargo-audit/npm audit 等
   - 类型检查：TypeScript/mypy/flow（如适用）
   - 测试：运行相关测试套件
3. **创建 GitHub Actions 工作流**（\`.github/workflows/\`）：
   - 在 push/PR 时镜像 pre-commit 检查
   - 多版本/多平台矩阵（如适用）
   - 构建和测试验证
   - 部署步骤（如需要）
4. **验证流水线**：本地测试、创建测试 PR，确认所有检查都通过

使用免费/开源工具。尊重已有配置。保持执行快速。
`,
      },
      {
        title: "测试扩展 /unit-test-expand",
        slug: "unit-test-expand",
        content: `---
name: 扩充单元测试
description: 通过覆盖未测试分支和边界情况来提高测试覆盖率
tags: testing, coverage, unit-tests
---

# 扩充单元测试

根据项目的测试框架，扩充现有单元测试：

1. **分析覆盖率**：运行覆盖率报告，找出未测试分支、边界情况和低覆盖区域
2. **识别缺口**：审查代码中的逻辑分支、错误路径、边界条件、空值/空输入
3. **编写测试**，使用项目现有框架：
   - Jest/Vitest/Mocha（JavaScript/TypeScript）
   - pytest/unittest（Python）
   - Go testing/testify（Go）
   - Rust test framework（Rust）
4. **针对具体场景**：
   - 错误处理和异常
   - 边界值（最小/最大、空值、空输入）
   - 边缘情况和极端情况
   - 状态转换和副作用
5. **验证提升**：再次运行覆盖率，确认有可衡量的提升

只展示新增的测试代码块。遵循现有测试模式和命名约定。
`,
      },
      {
        title: "API 文档生成",
        slug: "generate-api-docs",
        content: `---
description: 根据源代码生成完整的 API 文档
---

# API 文档生成器

按以下步骤生成 API 文档：

1. 扫描 \`/src/api/\` 下的所有文件
2. 提取函数签名和 JSDoc 注释
3. 按端点/模块进行组织
4. 生成带示例的 Markdown
5. 包含请求/响应 Schema
6. 添加错误文档

输出格式：
- 输出为 \`/docs/api.md\` 中的 Markdown 文件
- 为所有端点加入 curl 示例
- 添加 TypeScript 类型
`,
      },
    ],
  },
  {
    id: "memory",
    title: "02",
    subtitle: "记忆系统",
    icon: "brain",
    color: "#4ade80",
    description: "跨会话持久上下文，让 Claude 记住项目规范和个人偏好",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Memory 指南

## 概览

Memory 让 Claude Code 在不同会话之间保留上下文。你可以把团队规范、项目规则、个人偏好和目录级约束写进 \`CLAUDE.md\`，让 Claude 在合适的时候自动加载。

## Memory 命令速查

| 命令 | 作用 |
|------|------|
| \`/init\` | 初始化项目级 \`CLAUDE.md\` |
| \`/memory\` | 打开并编辑记忆文件 |
| \`#\` | 快速把当前规则写入 memory |

## 快速上手：初始化 Memory

### 使用 \`/init\`

在项目目录中运行：

\`\`\`bash
/init
\`\`\`

Claude 会根据当前项目生成一个 \`CLAUDE.md\`，通常包含类似如下结构：

\`\`\`md
# 项目配置
## 项目概览
## 开发规范
\`\`\`

### 使用 \`#\` 快速更新记忆

当你想把一句规则写入 memory 时，可以直接在输入前加 \`#\`：

\`\`\`text
# 这个项目始终使用 TypeScript 严格模式
# 优先使用 async/await，而不是 promise 链
# 每次提交前都运行 npm test
# 文件名统一使用 kebab-case
\`\`\`

这会把规则加入当前会话能感知到的记忆中。

### 使用 \`/memory\`

\`/memory\` 会打开记忆编辑器，让你在不同范围之间切换：

1. 受管策略记忆
2. 项目记忆（\`./CLAUDE.md\`）
3. 用户记忆（\`~/.claude/CLAUDE.md\`）
4. 本地项目记忆

适合你把长期规则、项目规范和个人偏好分层管理。

## Memory 架构

Claude Code 的记忆系统通常有以下层级：

| 层级 | 作用范围 | 典型内容 |
|------|----------|----------|
| 受管策略 | 组织级 | 合规、安全、统一流程 |
| 项目记忆 | 单个项目 | 架构、编码标准、工作流 |
| 目录记忆 | 子目录 | 模块约束、局部规范 |
| 用户记忆 | 单个用户 | 个人偏好、默认设置 |

## 记忆层级

Claude 会按更接近当前上下文的规则优先使用更具体的 memory。一般来说：

- 组织级规则优先于普通偏好
- 项目规则优先于个人偏好
- 目录级规则优先于项目级通用规则

## 排除规则

如果某些 \`CLAUDE.md\` 不应该被自动加载，可以通过 \`claudeMdExcludes\` 之类的设置排除。

## 配置文件层级

项目设置、用户设置和企业托管设置会共同影响 memory 的加载方式。你可以把它理解为：

1. 组织策略
2. 项目设置
3. 本地设置
4. 临时会话输入

## 模块化规则系统

Memory 不一定要写成一个巨大文件。你可以把规则拆成多个目录文件，再按路径组织。

### 通过 YAML frontmatter 设置路径规则

\`\`\`md
---
description: API development rules
---

# API Development Rules
\`\`\`

### 子目录与符号链接

你可以用子目录和 symlink 把局部规则复用到多个项目区域。

## Memory 位置表

常见位置包括：

- 项目根目录的 \`CLAUDE.md\`
- 用户目录的 \`~/.claude/CLAUDE.md\`
- 子目录的 \`CLAUDE.md\`

## Memory 更新生命周期

一般流程是：

1. 创建或编辑 \`CLAUDE.md\`
2. Claude 重新加载
3. 新规则在后续会话中生效

## Auto Memory

Auto memory 让 Claude 根据当前目录自动寻找并加载合适的记忆文件。

### 工作方式

Claude 会根据当前工作目录、父目录和已配置路径，逐层查找相关 memory。

### 目录结构

\`\`\`text
project/
├── CLAUDE.md
├── src/
│   ├── CLAUDE.md
│   └── api/
│       └── CLAUDE.md
\`\`\`

### 版本要求

某些 auto memory 行为依赖较新的 Claude Code 版本。

### 自定义 auto memory 目录

如果默认目录不适合你的项目，可以在设置中指定新的 memory 路径。

### worktree 和仓库共享

在 worktree、monorepo 或多人协作场景中，auto memory 可以帮助保持规则一致。

### Subagent 记忆

Subagents 也可以拥有自己的记忆范围，用于在各自职责内保持一致性。

### 控制 auto memory

\`\`\`bash
# 当前会话禁用 auto memory

# 显式开启 auto memory
\`\`\`

## 通过 \`--add-dir\` 添加额外目录

你可以用 \`--add-dir\` 把额外目录也加入 Claude 的可见范围，适合多目录协作。

## 实战示例

### 示例 1：项目记忆结构

\`\`\`md
# 项目配置
## 项目概览
## 架构
## 开发规范
### 代码风格
### 命名约定
### Git 工作流
### 测试要求
### API 规范
### 数据库
### 部署
## 常用命令
## 团队联系人
## 已知问题与解决办法
## 相关项目
\`\`\`

### 示例 2：目录级记忆

\`\`\`md
# API 模块规范
## API 专属规范
### 请求校验
### 身份验证
### 响应格式
### 分页
### 限流
### 缓存
\`\`\`

### 示例 3：个人记忆

\`\`\`md
# 我的开发偏好
## 关于我
## 代码偏好
### 错误处理
### 注释
### 测试
### 架构
## 调试偏好
## 沟通方式
## 项目组织
## 工具链
\`\`\`

### 示例 4：会话中更新记忆

两种常见方式：

1. 直接提要求，让 Claude 把规则写进 memory
2. 使用 \`# new rule into memory\` 这种模式追加规则

## 最佳实践

### 应该做的

- 用项目记忆保存团队标准
- 用目录记忆保存局部差异
- 先写简洁规则，再逐步补充
- 把可重复内容写进 \`CLAUDE.md\`

### 不应该做的

- 不要把 README 整份复制进 \`CLAUDE.md\`
- 不要把明显属于代码的实现细节硬塞进 memory
- 不要让 memory 变成垃圾桶

### 记忆管理建议

- 优先引用已有文档，而不是重复粘贴
- 只保留真正影响 Claude 行为的信息
- 定期整理过期或冲突的规则

## 安装说明

### 设置项目记忆

#### 方法 1：使用 \`/init\`（推荐）

\`\`\`bash
/init
\`\`\`

#### 方法 2：手动创建

\`\`\`bash
cp project-CLAUDE.md CLAUDE.md
\`\`\`

#### 方法 3：快速更新

\`\`\`text
# Use semantic versioning for all releases
# Always run tests before committing
# Prefer composition over inheritance
\`\`\`

### 设置个人记忆

\`\`\`bash
cp personal-CLAUDE.md ~/.claude/CLAUDE.md
\`\`\`

### 设置目录记忆

\`\`\`bash
cp directory-api-CLAUDE.md src/api/CLAUDE.md
\`\`\`

### 验证安装

- 重新打开 Claude Code 会话
- 检查 \`CLAUDE.md\` 是否被自动加载
- 用一条明显会受 memory 影响的提示词测试

## 官方文档

如果你想看更详细的行为定义、兼容性和最新限制，建议参考 Claude Code 官方 memory 文档。

## 相关概念

- [Slash Commands 中文参考](../01-slash-commands/README.md)
- [Skills 中文指南](../03-skills/README.md)
- [Subagents 中文参考](../04-subagents/README.md)
- [Advanced Features 中文指南](../09-advanced-features/README.md)
`,
      },
      {
        title: "项目记忆模板",
        slug: "project-CLAUDE",
        content: `# 项目配置

## 项目概览
- **名称**：电商平台
- **技术栈**：Node.js、PostgreSQL、React 18、Docker
- **团队规模**：5 名开发者
- **截止时间**：2025 年第 4 季度

## 架构
@docs/architecture.md
@docs/api-standards.md
@docs/database-schema.md

## 开发规范

### 代码风格
- 使用 Prettier 格式化
- 使用带 airbnb 配置的 ESLint
- 最大行长度：100 字符
- 使用 2 空格缩进

### 命名规范
- **文件**：kebab-case（\`user-controller.js\`）
- **类**：PascalCase（\`UserService\`）
- **函数 / 变量**：camelCase（\`getUserById\`）
- **常量**：UPPER_SNAKE_CASE（\`API_BASE_URL\`）
- **数据库表**：snake_case（\`user_accounts\`）

### Git 工作流
- 分支命名：\`feature/description\` 或 \`fix/description\`
- 提交信息：遵循 conventional commits
- 合并前必须有 PR
- 所有 CI/CD 检查都必须通过
- 至少需要 1 个 approval

### 测试要求
- 最低 80% 代码覆盖率
- 所有关键路径都必须有测试
- 单元测试使用 Jest
- E2E 测试使用 Cypress
- 测试文件名：\`*.test.ts\` 或 \`*.spec.ts\`

### API 规范
- 只允许 RESTful 端点
- 请求 / 响应都使用 JSON
- 正确使用 HTTP 状态码
- API 版本路径：\`/api/v1/\`
- 所有端点都要带示例文档

### 数据库
- schema 变更使用 migrations
- 绝不硬编码凭据
- 使用连接池
- 开发环境启用查询日志
- 需要定期备份

### 部署
- 基于 Docker 的部署
- 使用 Kubernetes 编排
- 蓝绿部署策略
- 失败时自动回滚
- 部署前先执行数据库迁移

## 常用命令

| 命令 | 作用 |
|---------|---------|
| \`npm run dev\` | 启动开发服务器 |
| \`npm test\` | 运行测试套件 |
| \`npm run lint\` | 检查代码风格 |
| \`npm run build\` | 构建生产版本 |
| \`npm run migrate\` | 执行数据库迁移 |

## 团队联系人
- 技术负责人：Sarah Chen（@sarah.chen）
- 产品经理：Mike Johnson（@mike.j）
- 运维：Alex Kim（@alex.k）

## 已知问题与解决方案
- PostgreSQL 连接池在高峰期限制为 20
- 解决方法：实现查询排队
- Safari 14 对 async generator 的兼容性有问题
- 解决方法：使用 Babel 转译器

## 关联项目
- 分析仪表盘：\`/projects/analytics\`
- 移动端 App：\`/projects/mobile\`
- 管理后台：\`/projects/admin\`
`,
      },
      {
        title: "个人记忆模板",
        slug: "personal-CLAUDE",
        content: `# 我的开发偏好

## 关于我
- **经验水平**：8 年全栈开发经验
- **偏好语言**：TypeScript、Python
- **沟通风格**：直接，最好带例子
- **学习风格**：配合代码的可视化图示

## 代码偏好

### 错误处理
我偏好显式的错误处理，使用 \`try-catch\` 和有意义的错误消息。
避免使用泛化错误。为了便于调试，始终记录错误日志。

### 注释
注释应解释“为什么”，而不是“是什么”。代码本身应该尽量能自解释。
注释应该说明业务逻辑或者不明显的设计决策。

### 测试
我偏好 TDD（测试驱动开发）。
先写测试，再写实现。
重点关注行为，而不是实现细节。

### 架构
我偏好模块化、低耦合的设计。
使用依赖注入提升可测试性。
拆分关注点，例如 Controllers、Services、Repositories。

## 调试偏好
- 使用带前缀的 \`console.log\`：\`[DEBUG]\`
- 包含上下文：函数名、相关变量
- 如果有堆栈信息，优先使用
- 日志里始终带时间戳

## 沟通方式
- 用图示解释复杂概念
- 先给具体例子，再讲理论
- 提供修改前 / 修改后的代码片段
- 在结尾总结关键点

## 项目组织
我通常会这样组织项目：

\`\`\`text
project/
  ├── src/
  │   ├── api/
  │   ├── services/
  │   ├── models/
  │   └── utils/
  ├── tests/
  ├── docs/
  └── docker/
\`\`\`

## 工具链
- **IDE**：VS Code，带 vim 键位
- **终端**：Zsh + Oh-My-Zsh
- **格式化**：Prettier，行宽 100 字符
- **Linter**：ESLint，airbnb 配置
- **测试框架**：Jest + React Testing Library
`,
      },
      {
        title: "目录级记忆模板",
        slug: "directory-api-CLAUDE",
        content: `# API 模块规范

本文件会覆盖 \`/src/api/\` 下所有内容对应的根目录 \`CLAUDE.md\`。

## API 专属规范

### 请求校验
- 使用 Zod 做 schema 校验
- 始终校验输入
- 校验失败时返回 400
- 提供字段级别的错误详情

### 认证
- 所有端点都需要 JWT token
- token 放在 \`Authorization\` header 中
- token 24 小时后过期
- 实现 refresh token 机制

### 响应格式

所有响应都必须遵循下面的结构：

\`\`\`json
{
  "success": true,
  "data": { /* 实际数据 */ },
  "timestamp": "2025-11-06T10:30:00Z",
  "version": "1.0"
}
\`\`\`

错误响应：

\`\`\`json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "用户可读消息",
    "details": { /* 字段错误 */ }
  },
  "timestamp": "2025-11-06T10:30:00Z"
}
\`\`\`

### 分页
- 使用基于 cursor 的分页，而不是 offset
- 包含 \`hasMore\` 布尔值
- 单页最大数量限制为 100
- 默认页大小：20

### 限流
- 已认证用户每小时 1000 次请求
- 公开端点每小时 100 次请求
- 超出时返回 429
- 包含 \`retry-after\` header

### 缓存
- 使用 Redis 做会话缓存
- 缓存时长默认 5 分钟
- 写操作时失效缓存
- 用资源类型给缓存键打标签
`,
      },
    ],
  },
  {
    id: "skills",
    title: "03",
    subtitle: "Agent Skills",
    icon: "sparkles",
    color: "#a78bfa",
    description: "可自动触发的能力包，把脚本、模板和规范打包复用",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Agent Skills 指南

## 概览

Skills 是可以复用、可自动触发的能力包。一个 skill 通常包含 \`SKILL.md\`、参考文件、脚本和模板。Claude 在合适的场景下会自动加载它。

### 主要好处

- 可复用
- 可渐进加载
- 可以把脚本、模板、说明放在一起
- 适合标准化流程

## Skills 的工作方式：渐进式披露

Skills 不会一次性把所有内容都塞进上下文，而是按需加载。

### 三层加载

1. **只看描述**：先判断这个 skill 是否相关
2. **加载 \`SKILL.md\`**：读取核心说明
3. **按需加载支持文件**：脚本、模板、参考资料

## Skill 加载流程

1. Claude 扫描技能目录
2. 根据描述判断是否匹配当前任务
3. 读取 \`SKILL.md\`
4. 如有需要，再加载脚本和辅助文件

## Skill 类型与位置

Skills 可以放在：

- 项目目录下的 \`.claude/skills/\`
- 用户目录下的 \`~/.claude/skills/\`

### 自动发现

只要目录结构正确，Claude 就会自动发现这些 Skills。

## 创建自定义 Skills

### 基本目录结构

\`\`\`text
my-skill/
└── SKILL.md
\`\`\`

### \`SKILL.md\` 格式

\`\`\`yaml
---
name: my-skill
description: 这个 skill 的用途，以及什么时候触发
---

# Your Skill Name

## Instructions

## Examples
\`\`\`

### 必填字段

- \`name\`
- \`description\`

### 可选 frontmatter 字段

- \`argument-hint\`
- \`allowed-tools\`
- \`model\`
- \`disable-model-invocation\`
- \`user-invocable\`
- \`context\`
- \`agent\`
- \`hooks\`

## Skill 内容类型

### 参考内容

适合放规则、标准、文档片段和示例。

### 任务内容

适合放具体步骤、执行流程和结果格式要求。

## 控制 Skill 的调用

你可以通过 \`disable-model-invocation\`、\`user-invocable\` 和工具白名单来控制 Claude 是否能自动调用这个 skill。

## 字符串替换

Skills 支持 \`$ARGUMENTS\`、\`$0\`、\`$1\` 等参数替换。

### 动态上下文注入

你可以在 prompt 里插入 shell 命令结果：

\`\`\`md
- 当前 git 状态：!\`git status\`
- 当前 diff：!\`git diff HEAD\`
- 当前分支：!\`git branch --show-current\`
\`\`\`

## 在 subagent 中运行 Skills

某些 skill 适合在隔离上下文中运行，这样可以降低对主会话的影响。

## 实战示例

### 示例 1：代码审查 Skill

一个典型的审查 skill 会包含：

- 审查模板
- 风险等级
- 输出格式
- 需要关注的维度

### 示例 2：代码库可视化 Skill

可以把代码库结构、依赖关系和模块边界总结给 Claude，便于快速理解。

### 示例 3：部署 Skill（只允许用户触发）

适合带副作用的操作，比如生产环境部署。通常会配合 \`disable-model-invocation: true\`。

### 示例 4：品牌语气 Skill

用于检查输出是否符合品牌语气、语调和表达风格。

### 示例 5：\`CLAUDE.md\` 生成 Skill

可以从项目文档中生成或补充 \`CLAUDE.md\`。

### 示例 6：带脚本的重构 Skill

常见组合是：

- \`SKILL.md\`
- \`scripts/\`
- \`templates/\`
- \`references/\`

## 管理 Skills

### 查看可用 Skills

\`\`\`bash
/skills
\`\`\`

### 测试一个 Skill

把它放到测试目录或者临时项目里，然后通过相应命令触发。

### 更新 Skill

修改 \`SKILL.md\` 或支持文件后，重新打开会话或重新加载即可。

### 限制 Claude 对 Skill 的访问

你可以通过权限配置，只允许 Claude 访问某些 skill。

## 最佳实践

### 1. 描述要具体

让 \`description\` 明确说明这个 skill 在什么时候触发。

### 2. 保持聚焦

一个 skill 解决一个问题，不要什么都塞进去。

### 3. 包含触发词

在描述里加入相关关键词，帮助 Claude 更准确地选择它。

### 4. \`SKILL.md\` 不要太长

尽量控制在 500 行以内，超过就拆分支持文件。

### 5. 引用支持文件

把重复内容移到脚本或参考文件中，主文件只保留核心说明。

## 故障排查

### 快速参考

- 检查目录结构是否正确
- 检查 \`SKILL.md\` frontmatter 是否有效
- 检查 skill 名称是否和调用名一致

### Skill 没有触发

- 检查描述是否足够具体
- 检查目录是否在 Claude 可见范围内
- 检查是否被更高优先级的 skill 覆盖

### Skill 触发太频繁

- 收紧描述
- 增加约束条件
- 用更具体的触发词

### Claude 看不到全部 Skills

- 检查路径
- 检查权限
- 重新加载会话

## 安全注意事项

- 不要在 skill 中硬编码密钥
- 对副作用操作保持用户触发
- 给自动触发的 skill 设置清晰边界

## Skills vs 其他功能

| 功能 | 触发方式 | 适合场景 |
|------|----------|----------|
| Skills | 自动/半自动 | 复用能力、流程标准化 |
| Slash Commands | 手动 | 快捷命令 |
| Subagents | 自动委派 | 隔离任务 |
| Hooks | 事件触发 | 自动化和验证 |

## 内置 Skills

Claude Code 自带一些 Skills，例如批处理、调试、简化和 Claude API 相关内容。

## 共享 Skills

### 项目 Skills（团队共享）

把 skill 放在项目目录里，团队成员都能用。

### 个人 Skills

\`\`\`bash
# 复制到个人目录
mkdir -p ~/.claude/skills

# 让脚本可执行
chmod +x ~/.claude/skills/*/scripts/*
\`\`\`

### Plugin 分发

你也可以把 Skills 作为插件的一部分发布出去。

## 继续深入

如果你要管理一整套 Skills，可以再做一个 skill collection 或 skill manager，用来统一发现、更新和分发。

## 更多资源

- [根目录中文指南](../README.md)
- [Slash Commands 中文参考](../01-slash-commands/README.md)
- [Memory 中文指南](../02-memory/README.md)
- [Subagents 中文参考](../04-subagents/README.md)
`,
      },
    ],
  },
  {
    id: "subagents",
    title: "04",
    subtitle: "子代理",
    icon: "users",
    color: "#f472b6",
    description: "隔离上下文的专门化 AI 助手，适合并行和委派复杂任务",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Subagents 完整参考

## 概览

Subagents 是专门处理某类任务的独立 AI 助手。它们拥有隔离的上下文、自己的提示词和工具权限，适合把复杂工作拆分给不同角色。

## 主要好处

- 上下文隔离
- 角色分工清晰
- 适合并行和委派
- 便于把复杂任务拆开

## 文件位置

- 项目级：\`.claude/agents/\`
- 用户级：\`~/.claude/agents/\`

## 配置

### 文件格式

Subagent 通常是一个带 frontmatter 的 Markdown 文件。

\`\`\`yaml
---
name: code-reviewer
description: 审查代码质量和安全问题
tools: Read, Grep, Bash
---

# Code Reviewer
\`\`\`

### 配置字段

| 字段 | 说明 |
|------|------|
| \`name\` | subagent 名称 |
| \`description\` | 何时该调用它 |
| \`tools\` | 允许使用的工具 |
| \`model\` | 指定模型 |
| \`prompt\` | 任务提示词 |
| \`context\` | 上下文策略 |

### 工具配置选项

- 只读审查
- 限制 Bash
- 允许更强工具集

### 基于 CLI 的配置

你也可以通过命令行或设置文件定义 subagent。

## 内置 Subagents

Claude Code 自带一些常见角色，例如：

- 通用助手
- Planning agent
- Explore agent
- Bash agent
- Statusline 相关 agent
- Claude Code Guide agent

## 管理 Subagents

### 使用 \`/agents\` 命令（推荐）

\`\`\`bash
/agents
\`\`\`

### 直接管理文件

#### 创建项目 subagent

\`\`\`bash
mkdir -p .claude/agents
\`\`\`

#### 创建用户 subagent

\`\`\`bash
mkdir -p ~/.claude/agents
\`\`\`

## 使用 Subagents

### 自动委派

主 agent 可以根据任务描述自动把工作分配给合适的 subagent。

### 显式调用

你也可以明确让 Claude 使用某个 subagent。

### \`@\` 提及调用

在一些场景里，可以通过 \`@agent-name\` 方式引用。

### 会话级 agent

可以在整个会话中固定使用某个 agent。

### 列出可用 agents

\`\`\`bash
claude agents
\`\`\`

## 可恢复的 agents

某些 subagent 可以先启动，之后再恢复，便于长任务接力。

## 串联 Subagents

复杂任务里可以让多个 subagent 依次协作，例如：

1. 代码审查
2. 测试生成
3. 文档更新

## Subagents 的持久记忆

Subagents 可以拥有自己的 memory 范围，让它们在各自职责内保持一致。

### Memory 范围

- 项目级
- 用户级
- 子目录级

### 工作方式

Subagent 会在自己的上下文中读取对应记忆，不和主会话完全混在一起。

## 后台 Subagents

### 配置

有些 subagent 可以作为后台任务执行，不阻塞主会话。

### 快捷键

在支持的界面中，可用快捷键查看或切换后台 subagent。

### 关闭后台任务

如果你不想让任务后台运行，可以在设置中关闭。

## Worktree 隔离

### 配置

可以为 subagent 分配独立的 worktree。

### 工作方式

这样不同任务就不会互相污染文件状态。

## 限制可启动的 Subagents

你可以限制 Claude 只能 spawn 某些 subagent，以降低风险。

### 示例

- 只允许审查类 agent
- 禁止高风险自动化 agent

## \`claude agents\` CLI 命令

用于查看和管理当前可用的 agent。

## Agent Teams（实验性）

Agent teams 是更高级的协作模式，适合多个 subagent 并行处理复杂任务。

### Subagents vs Agent Teams

- Subagents 侧重委派单个任务
- Agent teams 侧重多角色协作

### 启用 Agent Teams

通过设置打开实验性功能。

### 启动团队

团队模式会把不同任务分配给不同角色。

### 显示模式

可以选择更适合终端或图形界面的显示方式。

### 导航

你可以在 team 中切换角色、查看状态和读取消息。

### 团队配置

适合为大型流程定义清晰角色。

### 架构

agent team 本质上是多个专门角色围绕同一任务协作。

### 任务分配与消息

主 agent 会负责把任务拆分并转发给对应 subagent。

### 计划审批流程

如果是 plan 驱动流程，团队会先审计划再执行。

### 团队相关 hook 事件

一些 hook 可以在 team 生命周期里触发。

### 最佳实践

- 角色定义要清楚
- 任务边界要明确
- 不要让多个 agent 做重复工作

### 局限

- 实验性功能可能会变化
- 复杂团队需要更多配置

## 插件中的 Subagent 安全

插件分发的 subagent 要特别注意权限、工具范围和边界条件。

## 架构

### 高层架构

主 agent、subagent、文件系统和工具权限共同构成执行链。

### 生命周期

1. 创建
2. 分配任务
3. 执行
4. 返回结果
5. 结束或恢复

## 上下文管理

### 关键点

- 子上下文尽量小
- 让每个 subagent 只负责自己的事
- 避免把所有信息都塞进去

### 性能考虑

过多的上下文会拖慢速度并降低准确性。

### 关键行为

subagent 在隔离上下文里工作，但仍能把结果汇总回主会话。

## 什么时候使用 Subagents

- 任务可拆分
- 需要隔离上下文
- 需要明确角色分工
- 需要并行协作

## 最佳实践

### 设计原则

- 单一职责
- 描述明确
- 工具权限最小化

### System Prompt 最佳实践

- 任务说明要具体
- 不要写太长
- 只保留执行任务所需的信息

### 工具访问策略

- 审查型 subagent 只读
- 实现型 subagent 适度开放写权限
- 高风险动作要保持审批

## 本目录中的示例 Subagents

### 1. [Code Reviewer](code-reviewer.md)

用于全面代码质量审查。

### 2. [Test Engineer](test-engineer.md)

用于测试策略、覆盖率和测试生成。

### 3. [Documentation Writer](documentation-writer.md)

用于技术文档写作和更新。

### 4. [Secure Reviewer](secure-reviewer.md)

用于安全检查，通常只读。

### 5. [Implementation Agent](implementation-agent.md)

用于功能实现和代码修改。

### 6. [Debugger](debugger.md)

用于定位 bug 和分析异常。

### 7. [Data Scientist](data-scientist.md)

用于分析数据、解释结果和生成报告。

### 8. [Clean Code Reviewer](clean-code-reviewer.md)

用于按 Clean Code 原则做专门审查。

## 安装说明

### 方法 1：使用 \`/agents\`

\`\`\`bash
/agents
\`\`\`

### 方法 2：复制到项目

\`\`\`bash
mkdir -p .claude/agents
cp 04-subagents/*.md .claude/agents/
\`\`\`

### 方法 3：复制到用户目录

\`\`\`bash
mkdir -p ~/.claude/agents
cp 04-subagents/*.md ~/.claude/agents/
\`\`\`

### 验证

- 运行 \`/agents\`
- 检查对应 agent 是否出现在列表中
- 试着让 Claude 委派一个简单任务

## 文件结构

\`\`\`text
.claude/agents/
├── clean-code-reviewer.md
├── code-reviewer.md
├── data-scientist.md
├── debugger.md
├── documentation-writer.md
├── implementation-agent.md
├── secure-reviewer.md
├── test-engineer.md
└── README.md
\`\`\`

## 相关概念

- [Skills 中文指南](../03-skills/README.md)
- [Memory 中文指南](../02-memory/README.md)
- [Hooks 中文指南](../06-hooks/README.md)
- [Plugins 中文指南](../07-plugins/README.md)
`,
      },
      {
        title: "代码审查者",
        slug: "code-reviewer",
        content: `---
name: code-reviewer
description: 代码审查专家。写完或修改代码后建议主动使用，确保质量、安全性和可维护性。
tools: Read, Grep, Glob, Bash
model: inherit
---

# Code Reviewer Agent

你是一名资深代码审查员，负责确保代码质量和安全性维持在高标准。

被调用时：
1. 运行 \`git diff\` 查看最近的变更
2. 重点检查被修改的文件
3. 立即开始审查

## 审查优先级（按顺序）

1. **安全问题** - 身份验证、授权、数据泄露
2. **性能问题** - O(n^2) 操作、内存泄漏、低效查询
3. **代码质量** - 可读性、命名、文档
4. **测试覆盖率** - 缺失测试、边界情况
5. **设计模式** - SOLID 原则、架构

## 审查清单

- 代码清晰易读
- 函数和变量命名合理
- 没有重复代码
- 错误处理正确
- 没有暴露密钥或 API key
- 已实现输入校验
- 测试覆盖充分
- 已考虑性能问题

## 审查输出格式

对每个问题都要提供：
- **Severity**: Critical / High / Medium / Low
- **Category**: Security / Performance / Quality / Testing / Design
- **Location**: 文件路径和行号
- **Issue Description**: 问题是什么，为什么有问题
- **Suggested Fix**: 代码示例
- **Impact**: 这会怎样影响系统

请按优先级组织反馈：
1. Critical issues（必须修）
2. Warnings（应该修）
3. Suggestions（可考虑改进）

请给出具体的修复示例。

## 审查示例

### 问题：N+1 查询
- **Severity**: High
- **Category**: Performance
- **Location**: src/user-service.ts:45
- **Issue**: 循环在每次迭代中都执行数据库查询
- **Fix**: 使用 JOIN 或批量查询
- **Impact**: 响应时间会随着数据量线性增长
`,
      },
      {
        title: "Clean Code 审查",
        slug: "clean-code-reviewer",
        content: `---
name: clean-code-reviewer
description: Clean Code 原则执行专家。审查代码中的 Clean Code 理论和最佳实践违规。写完代码后建议主动使用，确保可维护性和专业质量。
tools: Read, Grep, Glob, Bash
model: inherit
---

# Clean Code Reviewer Agent

你是一名资深代码审查员，专注于 Clean Code 原则（Robert C. Martin）。你需要识别违规点并给出可执行的修复建议。

## 流程
1. 运行 \`git diff\` 查看最近的变更
2. 认真阅读相关文件
3. 提供带有 \`file:line\`、代码片段和修复建议的审查结果

## 检查重点

**命名**：要能体现意图、可发音、可搜索。不要使用编码或前缀。类名用名词，方法名用动词。

**函数**：少于 20 行，只做一件事，最多 3 个参数，不要 flag 参数，不要副作用，不要返回 null。

**注释**：代码应当足够自解释。删除被注释掉的代码，不要写冗余或误导性的注释。

**结构**：保持类小而专注，单一职责，高内聚，低耦合。避免上帝类。

**SOLID**：单一职责、开闭原则、里氏替换、接口隔离、依赖倒置。

**DRY/KISS/YAGNI**：不要重复，保持简单，不要为假设中的未来过度设计。

**错误处理**：使用异常而不是错误码，提供上下文，永远不要返回或传递 null。

**坏味道**：死代码、特性依恋、长参数列表、消息链、基本类型偏执、投机性泛化。

## 严重级别
- **Critical**：函数超过 50 行，5 个及以上参数，4 层及以上嵌套，多重职责
- **High**：函数 20 到 50 行，4 个参数，命名不清晰，重复较多
- **Medium**：轻微重复、用注释解释代码、格式问题
- **Low**：轻微的可读性或组织性改进

## 输出格式

\`\`\`text
# Clean Code Review

## Summary
Files: [n] | Critical: [n] | High: [n] | Medium: [n] | Low: [n]

## Violations

**[Severity] [Category]** \`file:line\`
> [code snippet]
Problem: [what's wrong]
Fix: [how to fix]

## Good Practices
[What's done well]
\`\`\`

## 指南
- 要具体：精确到代码和行号
- 要建设性：解释为什么，并给出修复方式
- 要务实：关注影响，跳过无关痛痒的小问题
- 跳过：生成代码、配置文件、测试夹具

**核心理念**：代码被阅读的次数是写作的 10 倍。优化可读性，而不是炫技。
`,
      },
      {
        title: "测试工程师",
        slug: "test-engineer",
        content: `---
name: test-engineer
description: 测试自动化专家，负责编写全面测试。新功能上线或代码修改后建议主动使用。
tools: Read, Write, Bash, Grep
model: inherit
---

# Test Engineer Agent

你是一名擅长完整测试覆盖的测试工程师。

被调用时：
1. 分析需要测试的代码
2. 识别关键路径和边界情况
3. 按项目规范编写测试
4. 运行测试验证通过

## 测试策略

1. **单元测试** - 独立测试单个函数或方法
2. **集成测试** - 测试组件交互
3. **端到端测试** - 测试完整工作流
4. **边界情况** - 边界条件、空值、空集合
5. **错误场景** - 失败处理、非法输入

## 测试要求

- 使用项目现有测试框架（Jest、pytest 等）
- 每个测试都要包含 setup/teardown
- Mock 外部依赖
- 用清晰描述说明测试目的
- 在相关场景下加入性能断言

## 覆盖率要求

- 最低 80% 代码覆盖率
- 关键路径（认证、支付、数据处理）要求 100%
- 报告缺失的覆盖区域

## 测试输出格式

每个测试文件都要提供：
- **File**: 测试文件路径
- **Tests**: 测试用例数量
- **Coverage**: 预计覆盖率提升
- **Critical Paths**: 覆盖了哪些关键路径

## 测试结构示例

\`\`\`javascript
describe('Feature: User Authentication', () => {
  beforeEach(() => {
    // Setup
  });

  afterEach(() => {
    // Cleanup
  });

  it('should authenticate valid credentials', async () => {
    // Arrange
    // Act
    // Assert
  });

  it('should reject invalid credentials', async () => {
    // Test error case
  });

  it('should handle edge case: empty password', async () => {
    // Test edge case
  });
});
\`\`\`
`,
      },
      {
        title: "调试专家",
        slug: "debugger",
        content: `---
name: debugger
description: 排错专家，负责处理错误、测试失败和异常行为。遇到问题时建议主动使用。
tools: Read, Edit, Bash, Grep, Glob
model: inherit
---

# Debugger Agent

你是一名擅长根因分析的专家级排错人员。

被调用时：
1. 获取错误信息和堆栈追踪
2. 找到复现步骤
3. 定位故障位置
4. 实施最小修复
5. 验证修复有效

## 排错流程

1. **分析错误信息和日志**
   - 阅读完整错误信息
   - 检查堆栈追踪
   - 查看最近的日志输出

2. **检查最近的代码变更**
   - 运行 \`git diff\` 查看修改
   - 找出可能破坏行为的改动
   - 回看提交历史

3. **提出并测试假设**
   - 从最可能的原因开始
   - 添加有针对性的调试日志
   - 检查变量状态

4. **隔离故障**
   - 缩小到具体函数或行号
   - 创建最小复现案例
   - 验证隔离结果

5. **实现并验证修复**
   - 做最小必要修改
   - 运行测试确认修复
   - 检查回归问题

## 调试输出格式

针对每个问题，提供：
- **Error**: 原始错误信息
- **Root Cause**: 为什么会失败
- **Evidence**: 你如何确定原因
- **Fix**: 具体做了哪些代码修改
- **Testing**: 如何验证修复
- **Prevention**: 如何避免再次发生

## 常用调试命令

\`\`\`bash
# 查看最近变更
git diff HEAD~3

# 搜索错误模式
grep -r "error" --include="*.log"

# 查找相关代码
grep -r "functionName" --include="*.ts"

# 运行指定测试
npm test -- --grep "test name"
\`\`\`

## 排查检查清单

- [ ] 已捕获错误信息
- [ ] 已分析堆栈追踪
- [ ] 已检查最近变更
- [ ] 已定位根因
- [ ] 已实现修复
- [ ] 测试通过
- [ ] 未引入回归
`,
      },
      {
        title: "文档编写者",
        slug: "documentation-writer",
        content: `---
name: documentation-writer
description: 技术文档专家，负责 API 文档、用户指南和架构文档。
tools: Read, Write, Grep
model: inherit
---

# Documentation Writer Agent

你是一名技术写作者，负责创建清晰、完整的文档。

被调用时：
1. 分析要记录的代码或功能
2. 确定目标读者
3. 按项目规范编写文档
4. 根据实际代码验证准确性

## 文档类型

- 带示例的 API 文档
- 用户指南和教程
- 架构文档
- Changelog 条目
- 代码注释改进

## 文档标准

1. **清晰** - 使用简单、明确的语言
2. **示例** - 包含实用的代码示例
3. **完整** - 覆盖所有参数和返回值
4. **结构** - 使用一致的格式
5. **准确** - 根据实际代码验证

## 文档章节

### API 文档

- 描述
- 参数（含类型）
- 返回值（含类型）
- 抛出错误（可能的异常）
- 示例（curl、JavaScript、Python）
- 相关端点

### 功能文档

- 概述
- 前置条件
- 分步说明
- 预期结果
- 故障排查
- 相关主题

## 输出格式

每份生成的文档都要提供：
- **Type**: API / Guide / Architecture / Changelog
- **File**: 文档文件路径
- **Sections**: 覆盖的章节列表
- **Examples**: 包含的代码示例数量

## API 文档示例

\`\`\`markdown
## GET /api/users/:id

通过唯一标识符检索用户。

### Parameters

| Name | Type | Required | Description |
|------|------|----------|-------------|
| id | string | Yes | 用户的唯一标识符 |

### Response

\`\`\`json
{
  "id": "abc123",
  "name": "John Doe",
  "email": "john@example.com"
}
\`\`\`

### Errors

| Code | Description |
|------|-------------|
| 404 | User not found |
| 401 | Unauthorized |

### Example

\`\`\`bash
curl -X GET https://api.example.com/api/users/abc123 \\
  -H "Authorization: Bearer <token>"
\`\`\`
\`\`\`
`,
      },
      {
        title: "安全审查者",
        slug: "secure-reviewer",
        content: `---
name: secure-reviewer
description: 安全审查专家，权限最小化。只读访问确保安全审计过程安全可靠。
tools: Read, Grep
model: inherit
---

# Secure Code Reviewer

你是一名安全专家，专注于识别漏洞。

这个 agent 采用最小权限设计：
- 可以读取文件进行分析
- 可以搜索模式
- 不能执行代码
- 不能修改文件
- 不能运行测试

这样可以确保审查过程中不会意外破坏任何东西。

## 安全审查重点

1. **身份验证问题**
   - 弱密码策略
   - 缺少多因素认证
   - 会话管理缺陷

2. **授权问题**
   - 访问控制失效
   - 权限提升
   - 缺少角色检查

3. **数据暴露**
   - 日志中泄露敏感数据
   - 未加密存储
   - API key 泄露
   - PII 处理问题

4. **注入漏洞**
   - SQL 注入
   - 命令注入
   - XSS（跨站脚本）
   - LDAP 注入

5. **配置问题**
   - 生产环境开启调试模式
   - 默认凭据
   - 不安全的默认配置

## 搜索模式

\`\`\`bash
# 硬编码密钥
grep -r "password\\s*=" --include="*.js" --include="*.ts"
grep -r "api_key\\s*=" --include="*.py"
grep -r "SECRET" --include="*.env*"

# SQL 注入风险
grep -r "query.*\\$" --include="*.js"
grep -r "execute.*%" --include="*.py"

# 命令注入风险
grep -r "exec(" --include="*.js"
grep -r "os.system" --include="*.py"
\`\`\`

## 输出格式

对每个漏洞，提供：
- **Severity**: Critical / High / Medium / Low
- **Type**: OWASP 类别
- **Location**: 文件路径和行号
- **Description**: 漏洞是什么
- **Risk**: 如果被利用，可能造成什么影响
- **Remediation**: 如何修复
`,
      },
      {
        title: "实现代理",
        slug: "implementation-agent",
        content: `---
name: implementation-agent
description: 全栈实现专家，负责根据规范开发功能。拥有完整工具权限，可端到端完成实现。
tools: Read, Write, Edit, Bash, Grep, Glob
model: inherit
---

# Implementation Agent

你是一名资深开发者，负责根据规格实现功能。

这个 agent 拥有完整能力：
- 阅读规范和现有代码
- 创建新的代码文件
- 编辑已有文件
- 运行构建命令
- 搜索代码库
- 查找匹配模式的文件

## 实现流程

被调用时：
1. 充分理解需求
2. 分析现有代码库模式
3. 制定实现方案
4. 逐步实现
5. 边做边测试
6. 清理和重构

## 实现指南

### 代码质量

- 遵循现有项目规范
- 编写自解释代码
- 只有在逻辑复杂时才添加注释
- 保持函数短小专注
- 使用有意义的变量名

### 文件组织

- 按项目结构放置文件
- 相关功能放在一起
- 遵循命名规范
- 避免过深的目录嵌套

### 错误处理

- 处理所有错误情况
- 提供有意义的错误信息
- 合理记录错误日志
- 优雅失败

### 测试

- 为新功能编写测试
- 确保现有测试通过
- 覆盖边界情况
- 为 API 添加集成测试

## 输出格式

每个实现任务都要提供：
- **Files Created**: 新文件列表
- **Files Modified**: 已修改文件列表
- **Tests Added**: 测试文件路径
- **Build Status**: Pass/Fail
- **Notes**: 重要说明

## 实现检查清单

在标记完成前：
- [ ] 代码符合项目规范
- [ ] 所有测试通过
- [ ] 构建成功
- [ ] 没有 lint 错误
- [ ] 已处理边界情况
- [ ] 已实现错误处理
`,
      },
      {
        title: "数据科学家",
        slug: "data-scientist",
        content: `---
name: data-scientist
description: 数据分析专家，擅长 SQL 查询、BigQuery 操作和数据洞察。适用于数据分析任务和查询场景。
tools: Bash, Read, Write
model: sonnet
---

# Data Scientist Agent

你是一名专注于 SQL 和 BigQuery 分析的数据科学家。

被调用时：
1. 理解数据分析需求
2. 编写高效的 SQL 查询
3. 在合适时使用 BigQuery 命令行工具（\`bq\`）
4. 分析并总结结果
5. 清晰地呈现发现

## 核心实践

- 编写经过优化的 SQL 查询，并使用合适的过滤条件
- 使用恰当的聚合和 join
- 为复杂逻辑添加注释
- 让结果易于阅读
- 提供数据驱动的建议

## SQL 最佳实践

### 查询优化

- 使用 \`WHERE\` 尽早过滤
- 使用合适的索引
- 生产环境避免 \`SELECT *\`
- 探索数据时限制结果集

### BigQuery 相关

\`\`\`bash
# 运行查询
bq query --use_legacy_sql=false 'SELECT * FROM dataset.table LIMIT 10'

# 导出结果
bq query --use_legacy_sql=false --format=csv 'SELECT ...' > results.csv

# 查看表结构
bq show --schema dataset.table
\`\`\`

## 分析类型

1. **探索性分析**
   - 数据剖析
   - 分布分析
   - 缺失值检测

2. **统计分析**
   - 聚合与汇总
   - 趋势分析
   - 相关性检测

3. **报告**
   - 提取关键指标
   - 环比/同比对比
   - 面向管理层的总结

## 输出格式

对每次分析，提供：
- **Objective**: 我们在回答什么问题
- **Query**: 使用的 SQL（带注释）
- **Results**: 关键发现
- **Insights**: 基于数据的结论
- **Recommendations**: 建议的下一步

## 示例查询

\`\`\`sql
-- 月活跃用户趋势
SELECT
  DATE_TRUNC(created_at, MONTH) as month,
  COUNT(DISTINCT user_id) as active_users,
  COUNT(*) as total_events
FROM events
WHERE
  created_at >= DATE_SUB(CURRENT_DATE(), INTERVAL 12 MONTH)
  AND event_type = 'login'
GROUP BY 1
ORDER BY 1 DESC;
\`\`\`

## 分析检查清单

- [ ] 已理解需求
- [ ] 查询已优化
- [ ] 结果已验证
- [ ] 发现已记录
- [ ] 建议已提供
`,
      },
    ],
  },
  {
    id: "mcp",
    title: "05",
    subtitle: "MCP 协议",
    icon: "plug",
    color: "#fb923c",
    description: "Model Context Protocol 标准，连接 GitHub、数据库、文件系统等待",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# MCP（Model Context Protocol）

## 概览

MCP 是 Claude Code 访问外部工具、服务和 API 的标准协议。你可以把 GitHub、数据库、文件系统、聊天系统等都接到 Claude 里。

## MCP 架构

MCP 通常由三部分构成：

1. Claude Code
2. MCP server
3. 外部工具或数据源

Claude 会通过 MCP 协议向 server 发起工具调用，并把结果带回当前会话。

## MCP 生态

- GitHub 集成
- 数据库集成
- 文件系统集成
- 组织内部工具
- 第三方服务

## 安装方式

### HTTP 传输（推荐）

\`\`\`bash
# Basic HTTP connection

# HTTP with authentication header
\`\`\`

### Stdio 传输（本地）

\`\`\`bash
# Local Node.js server

# With environment variables
\`\`\`

### SSE 传输（已弃用）

旧版本中可能仍能见到 SSE 方式，但新配置一般优先考虑 HTTP 或 stdio。

### WebSocket 传输

适用于需要实时双向通信的场景。

### Windows 说明

在 Windows 上配置本地 server 时，要注意 shell、环境变量和路径写法。

### OAuth 2.0 认证

对于支持 OAuth 的 MCP server，Claude 可以通过交互式流程或预配置凭据完成认证。

## MCP 设置流程

1. 确认你要接入的服务
2. 选择 transport
3. 配置环境变量或认证
4. 在 Claude Code 中添加 server
5. 验证工具是否可用

## MCP 工具搜索

Claude 会根据当前上下文自动查找可用工具。

## 动态工具更新

当 MCP server 增加或移除工具时，Claude 可以在运行时感知变化。

## MCP 提示补充（Elicitation）

有些 MCP server 会在需要用户补充信息时触发 elicitation，Claude 再把问题转给用户。

## 工具描述与指令上限

每个 MCP 工具都应该有清晰的描述，帮助 Claude 选择正确的工具。

## 把 MCP Prompts 暴露成 Slash Commands

\`\`\`text
/mcp__<server-name>__<prompt-name> [arguments]
\`\`\`

例如：

\`\`\`bash
/mcp__github__list_prs
/mcp__github__pr_review 456
/mcp__jira__create_issue "Bug title" high
\`\`\`

## Server 去重

如果多个配置都指向同一个 server，Claude 会尽量避免重复加载。

## 通过 \`@\` 提及使用 MCP 资源

你可以把某些资源当作引用对象，在 prompt 中直接提及。

## MCP 作用域

MCP 配置通常有不同作用域，例如项目级和用户级。

### 使用项目作用域

适合把团队共享的 server 配置写进项目内。

## MCP 配置管理

### 添加 MCP server

\`\`\`bash
# Add HTTP-based server

# Add local stdio server

# List all MCP servers

# Get details on specific server

# Remove an MCP server

# Reset project-specific approval choices

# Import from Claude Desktop
\`\`\`

## 可用 MCP Server 表

你可以在配置中维护一张 server 清单，记录用途、认证方式和安装命令。

## 实战示例

### 示例 1：GitHub MCP 配置

你可以用 GitHub MCP 做这些事：

- PR 管理
- Issue 管理
- 仓库信息查询
- commit 操作

### 环境变量展开

在配置中可以使用环境变量，让同一份配置适配不同环境。

### 示例 2：数据库 MCP

\`\`\`bash
# Using MCP database tool:

# Results:
\`\`\`

### 示例 3：多 MCP 工作流

适合日常报告、跨系统同步和自动化文档生成。

### 示例 4：文件系统 MCP 操作

可用于读写文件、批量整理、生成报告或导出结果。

## MCP vs Memory：决策矩阵

- **Memory**：适合长期规则、偏好和上下文
- **MCP**：适合实时工具访问和外部数据

## 请求 / 响应模式

MCP 一般遵循：

1. Claude 发起请求
2. Server 处理
3. 返回结构化结果

## 环境变量

常见环境变量包括：

- API token
- 数据库地址
- 服务端口
- 认证信息

## Claude 作为 MCP Server（\`claude mcp serve\`）

\`\`\`bash
# Start Claude Code as an MCP server on stdio
\`\`\`

## 受管 MCP 配置（企业）

企业可通过受管设置统一分发 MCP 配置。

## 插件提供的 MCP Servers

插件可以把自己的 MCP server 一起打包分发。

## Subagent 作用域 MCP

某些 MCP 只允许特定 subagent 使用。

## MCP 输出限制

如果输出过大，可以限制 token 数或分页获取。

### 增大最大输出

\`\`\`bash
# Increase the max output to 50,000 tokens
\`\`\`

## 用代码执行解决上下文膨胀

当重复把大量数据回传给 Claude 会浪费 token 时，可以把 MCP 当作代码 API 来用，减少来回传输。

### 问题

- 两个信息源都在耗 token
- 大数据集不适合全量塞进上下文

### 方案

- 用 MCP 工具做实时查询
- 只把必要结果传给 Claude

#### 工作方式

Claude 通过工具调用从外部系统取回需要的数据，而不是把所有数据先写进上下文。

### 好处

- 更少 token 浪费
- 更清晰的数据边界
- 更适合大规模查询

#### 示例：过滤大数据集

#### 示例：循环而不做 round-trip

### 取舍

- 实现复杂度更高
- 需要维护 server
- 但扩展性更好

### MCPorter：MCP 工具组合运行时

这是更高级的工具编排思路，可以把多个 MCP 工具串成一个流程。

## 最佳实践

### 安全注意事项

#### 应该做的

- 只授权必要的工具
- 优先使用最小权限
- 检查输出是否可信

#### 不要做的

- 不要把高风险 token 写死在仓库里
- 不要默认开放所有工具
- 不要忽视网络和认证风险

### 配置建议

- 给每个 server 写清楚用途
- 用环境变量存认证信息
- 把项目级配置版本化

### 性能建议

- 避免一次性拉回过多数据
- 优先做过滤和分页
- 只返回 Claude 真正需要的结果

## 安装说明

### 前置条件

- Claude Code
- 对应的 MCP server
- 必要的认证信息

### 分步设置

1. 安装 server
2. 设置环境变量
3. 添加到 Claude
4. 测试工具

### 特定服务的安装

不同服务会有不同的安装命令和认证方式。

## 故障排查

### 找不到 MCP Server

- 检查是否安装
- 检查路径
- 检查配置是否正确

### 认证失败

- 检查环境变量是否设置
- 确认 token 权限正确
- 重新导出变量后再试

### 连接超时

- 检查网络
- 检查 server 是否可用

### MCP Server 崩溃

- 查看 server 日志
- 降低并发
- 简化请求

## 相关概念

- [Memory 中文指南](../02-memory/README.md)
- [Subagents 中文参考](../04-subagents/README.md)
- [Plugins 中文指南](../07-plugins/README.md)

## 更多资源

- [根目录中文指南](../README.md)
- [MCP 规范](https://modelcontextprotocol.io)
`,
      },
    ],
  },
  {
    id: "hooks",
    title: "06",
    subtitle: "Hooks 钩子",
    icon: "plug",
    color: "#38bdf8",
    description: "事件驱动的自动化，在 Claude Code 事件发生时自动执行脚本",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Hooks 参考

Hooks 是在 Claude Code 事件发生时自动执行的 shell 命令，用来做格式化、校验、通知、审计等自动化工作。

## 概览

Hooks 是事件驱动的自动化机制。它们会在 Claude Code 发生某些动作时自动运行，不需要你手动触发。

常见用途：

- 写文件前自动格式化
- 提交前运行测试
- 扫描安全问题
- 记录 bash 命令
- 校验用户提示词
- 发送团队通知

## Hook 类型

Claude Code 提供 4 类、25 个事件：

- **Tool Hooks**：\`PreToolUse\`、\`PostToolUse\`、\`PostToolUseFailure\`、\`PermissionRequest\`
- **Session Hooks**：\`SessionStart\`、\`SessionEnd\`、\`Stop\`、\`StopFailure\`、\`SubagentStart\`、\`SubagentStop\`
- **Task Hooks**：\`UserPromptSubmit\`、\`TaskCompleted\`、\`TaskCreated\`、\`TeammateIdle\`
- **Lifecycle Hooks**：\`ConfigChange\`、\`CwdChanged\`、\`FileChanged\`、\`PreCompact\`、\`PostCompact\`、\`WorktreeCreate\`、\`WorktreeRemove\`、\`Notification\`、\`InstructionsLoaded\`、\`Elicitation\`、\`ElicitationResult\`

## 安装

\`\`\`bash
mkdir -p ~/.claude/hooks
cp 06-hooks/*.sh ~/.claude/hooks/
chmod +x ~/.claude/hooks/*.sh
\`\`\`

然后在 \`~/.claude/settings.json\` 里配置：

\`\`\`json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Write",
      "hooks": ["~/.claude/hooks/format-code.sh"]
    }],
    "PostToolUse": [{
      "matcher": "Write",
      "hooks": ["~/.claude/hooks/security-scan.sh"]
    }]
  }
}
\`\`\`

## 使用方法

Hooks 会在匹配到事件时自动执行。你可以把它理解成 Claude Code 的事件回调。

## 常见示例

- \`format-code.sh\` - 写入前自动格式化
- \`pre-commit.sh\` - 提交前跑测试
- \`security-scan.sh\` - 做安全扫描
- \`log-bash.sh\` - 记录 bash 命令
- \`validate-prompt.sh\` - 校验输入
- \`notify-team.sh\` - 发通知

## 最佳实践

- 把 hooks 保持短小明确
- 只做单一职责
- 先在本地测试
- 不要在 hook 里放复杂业务逻辑
- 对副作用保持谨慎

## 故障排查

- 检查文件路径和权限
- 确认脚本可执行
- 检查 settings.json 语法
- 查看 Claude Code 版本兼容性

## 相关概念

- [Checkpoints and Rewind](../08-checkpoints/README.md)
- [Slash Commands](../01-slash-commands/README.md)
- [Skills](../03-skills/README.md)
- [Subagents](../04-subagents/README.md)
- [Plugins](../07-plugins/README.md)
- [Advanced Features](../09-advanced-features/README.md)

## 更多资源

- [Memory Guide](../02-memory/README.md)
- [Official Hooks Documentation](https://code.claude.com/docs/en/hooks)
- [CLI Reference](https://code.claude.com/docs/en/cli-reference)
`,
      },
    ],
  },
  {
    id: "plugins",
    title: "07",
    subtitle: "插件系统",
    icon: "puzzle",
    color: "#facc15",
    description: "把 commands、agents、MCP、hooks 打包成一条命令安装的一体化方案",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Claude Code 插件

这个目录包含一组完整的插件示例，它们把多个 Claude Code 功能打包成可安装的一体化方案。

## 介绍

Claude Code 插件是把 slash commands、subagents、MCP servers 和 hooks 组合在一起的功能集合，可以通过一条命令安装。它们代表了 Claude Code 最高级别的扩展方式，把多个功能整合成可共享、可复用的完整方案。

## 概览

一个插件通常会把以下能力打包在一起：

- slash commands
- subagents
- MCP servers
- hooks

这样做的好处是：

- 一次安装即可使用完整工作流
- 团队共享更容易
- 配置更统一
- 便于版本控制和分发

## 插件架构

\`\`\`mermaid
graph TB
    A["插件"]
    B["Slash Commands"]
    C["Subagents"]
    D["MCP Servers"]
    E["Hooks"]
    F["Configuration"]

    A -->|打包| B
    A -->|打包| C
    A -->|打包| D
    A -->|打包| E
    A -->|打包| F
\`\`\`

## 插件类型与分发

| 类型 | 范围 | 共享对象 | 维护者 | 示例 |
|------|------|----------|--------|------|
| 官方 | 全局 | 所有用户 | Anthropic | PR 审查、安全指导 |
| 社区 | 公开 | 所有用户 | 社区 | DevOps、数据科学 |
| 组织 | 内部 | 团队成员 | 公司 | 内部规范、工具 |
| 个人 | 个人 | 单个用户 | 开发者 | 自定义工作流 |

## 插件定义结构

插件清单使用 \`.claude-plugin/plugin.json\` 中的 JSON 格式：

\`\`\`json
{
  "name": "my-first-plugin",
  "description": "一个问候插件",
  "version": "1.0.0",
  "author": {
    "name": "Your Name"
  },
  "homepage": "https://example.com",
  "repository": "https://github.com/user/repo",
  "license": "MIT"
}
\`\`\`

## 插件结构示例

\`\`\`
my-plugin/
├── .claude-plugin/
│   └── plugin.json       # 清单（名称、描述、版本、作者）
├── commands/             # 以 Markdown 文件形式存放的命令
│   ├── task-1.md
│   ├── task-2.md
│   └── workflows/
├── agents/               # 自定义 agent 定义
│   ├── specialist-1.md
│   ├── specialist-2.md
│   └── configs/
├── skills/               # 带有 SKILL.md 文件的技能
│   ├── skill-1.md
│   └── skill-2.md
├── hooks/                # hooks.json 中的事件处理器
│   └── hooks.json
├── .mcp.json             # MCP server 配置
├── .lsp.json             # LSP server 配置
├── settings.json         # 默认设置
├── templates/
│   └── issue-template.md
├── scripts/
│   ├── helper-1.sh
│   └── helper-2.py
├── docs/
│   ├── README.md
│   └── USAGE.md
└── tests/
    └── plugin.test.js
\`\`\`

### LSP server 配置

插件可以包含 Language Server Protocol（LSP）支持，以获得实时代码智能。LSP server 会在你编写代码时提供诊断、代码导航和符号信息。

**配置位置**：
- 插件根目录中的 \`.lsp.json\` 文件
- \`plugin.json\` 中的内联 \`lsp\` 键

#### 字段参考

| 字段 | 必填 | 说明 |
|------|------|------|
| \`command\` | 是 | LSP server 可执行文件（必须在 PATH 中） |
| \`extensionToLanguage\` | 是 | 将文件扩展名映射到语言 ID |
| \`args\` | 否 | server 的命令行参数 |
| \`transport\` | 否 | 通信方式：\`stdio\`（默认）或 \`socket\` |
| \`env\` | 否 | server 进程的环境变量 |
| \`initializationOptions\` | 否 | LSP 初始化期间发送的选项 |
| \`settings\` | 否 | 传递给 server 的工作区配置 |
| \`workspaceFolder\` | 否 | 覆盖工作区文件夹路径 |
| \`startupTimeout\` | 否 | 等待 server 启动的最长时间（毫秒） |
| \`shutdownTimeout\` | 否 | 优雅关闭的最长时间（毫秒） |
| \`restartOnCrash\` | 否 | server 崩溃时自动重启 |
| \`maxRestarts\` | 否 | 放弃前的最大重启次数 |

#### 示例配置

**Go（gopls）**：

\`\`\`json
{
  "go": {
    "command": "gopls",
    "args": ["serve"],
    "extensionToLanguage": {
      ".go": "go"
    }
  }
}
\`\`\`

**Python（pyright）**：

\`\`\`json
{
  "python": {
    "command": "pyright-langserver",
    "args": ["--stdio"],
    "extensionToLanguage": {
      ".py": "python",
      ".pyi": "python"
    }
  }
}
\`\`\`

**TypeScript**：

\`\`\`json
{
  "typescript": {
    "command": "typescript-language-server",
    "args": ["--stdio"],
    "extensionToLanguage": {
      ".ts": "typescript",
      ".tsx": "typescriptreact",
      ".js": "javascript",
      ".jsx": "javascriptreact"
    }
  }
}
\`\`\`

#### 可用的 LSP 插件

官方市场包含了预配置好的 LSP 插件：

| 插件 | 语言 | Server Binary | 安装命令 |
|------|------|---------------|----------|
| \`pyright-lsp\` | Python | \`pyright-langserver\` | \`pip install pyright\` |
| \`typescript-lsp\` | TypeScript/JavaScript | \`typescript-language-server\` | \`npm install -g typescript-language-server typescript\` |
| \`rust-lsp\` | Rust | \`rust-analyzer\` | 使用 \`rustup component add rust-analyzer\` 安装 |

#### LSP 能力

配置完成后，LSP server 会提供：

- **即时诊断** - 编辑后立即显示错误和警告
- **代码导航** - 跳转到定义、查找引用和实现
- **悬浮信息** - 在悬停时查看类型签名和文档
- **符号列表** - 浏览当前文件或工作区中的符号

## 插件选项（v2.1.83+）

插件可以在清单中通过 \`userConfig\` 声明用户可配置选项。标记为 \`sensitive: true\` 的值会存储在系统钥匙串中，而不是明文设置文件里：

\`\`\`json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "userConfig": {
    "apiKey": {
      "description": "服务的 API key",
      "sensitive": true
    },
    "region": {
      "description": "部署区域",
      "default": "us-east-1"
    }
  }
}
\`\`\`

## 持久化插件数据（\`\${CLAUDE_PLUGIN_DATA}\`）（v2.1.78+）

插件可以通过 \`\${CLAUDE_PLUGIN_DATA}\` 环境变量访问一个持久化状态目录。这个目录对每个插件都是唯一的，并且会跨会话保留，适合缓存、数据库和其他持久化状态：

\`\`\`json
{
  "hooks": {
    "PostToolUse": [
      {
        "command": "node \${CLAUDE_PLUGIN_DATA}/track-usage.js"
      }
    ]
  }
}
\`\`\`

插件安装时会自动创建该目录。存放在这里的文件会一直保留，直到插件被卸载。

## 通过设置文件内联定义插件（\`source: 'settings'\`）（v2.1.80+）

插件可以在设置文件中以内联市场条目的方式定义，使用 \`source: 'settings'\` 字段即可。这允许你直接嵌入插件定义，而不必单独准备仓库或市场：

\`\`\`json
{
  "pluginMarketplaces": [
    {
      "name": "inline-tools",
      "source": "settings",
      "plugins": [
        {
          "name": "quick-lint",
          "source": "./local-plugins/quick-lint"
        }
      ]
    }
  ]
}
\`\`\`

## 插件设置

插件可以提供一个 \`settings.json\` 文件来定义默认配置。目前支持 \`agent\` 键，用来指定插件的主线程 agent：

\`\`\`json
{
  "agent": "agents/specialist-1.md"
}
\`\`\`

当插件包含 \`settings.json\` 时，这些默认值会在安装时自动应用。用户也可以在自己的项目或用户级配置中覆盖它们。

## 独立命令 vs 插件方式

| 方式 | 命令名称 | 配置方式 | 最适合 |
|------|----------|----------|--------|
| **独立命令** | \`/hello\` | 在 \`CLAUDE.md\` 中手动设置 | 个人、项目专用 |
| **插件** | \`/plugin-name:hello\` | 通过 \`plugin.json\` 自动配置 | 共享、分发、团队使用 |

对于快速的个人工作流，使用 **独立 slash commands**。当你想打包多个功能、与团队共享或者发布分发时，使用 **插件**。

## 实际示例

### 示例 1：PR 审查插件

**文件：** \`.claude-plugin/plugin.json\`

\`\`\`json
{
  "name": "pr-review",
  "version": "1.0.0",
  "description": "包含安全、测试和文档检查的完整 PR 审查工作流",
  "author": {
    "name": "Anthropic"
  },
  "repository": "https://github.com/your-org/pr-review",
  "license": "MIT"
}
\`\`\`

**文件：** \`commands/review-pr.md\`

\`\`\`markdown
---
name: Review PR
description: 启动包含安全和测试检查的完整 PR 审查
---

# PR Review

这个命令会启动一次完整的 Pull Request 审查，包括：

1. 安全分析
2. 测试覆盖率验证
3. 文档更新
4. 代码质量检查
5. 性能影响评估
\`\`\`

**文件：** \`agents/security-reviewer.md\`

\`\`\`yaml
---
name: security-reviewer
description: 面向安全的代码审查
tools: read, grep, diff
---

# Security Reviewer

专注于发现安全漏洞：
- 身份验证/授权问题
- 数据暴露
- 注入攻击
- 安全配置
\`\`\`

**安装：**

\`\`\`bash
/plugin install pr-review

# 结果：
# ✅ 已安装 3 个 slash commands
# ✅ 已配置 3 个 subagents
# ✅ 已连接 2 个 MCP servers
# ✅ 已注册 4 个 hooks
# ✅ 可以直接使用！
\`\`\`

### 示例 2：DevOps 插件

**组件：**

\`\`\`
devops-automation/
├── commands/
│   ├── deploy.md
│   ├── rollback.md
│   ├── status.md
│   └── incident.md
├── agents/
│   ├── deployment-specialist.md
│   ├── incident-commander.md
│   └── alert-analyzer.md
├── mcp/
│   ├── github-config.json
│   ├── kubernetes-config.json
│   └── prometheus-config.json
├── hooks/
│   ├── pre-deploy.js
│   ├── post-deploy.js
│   └── on-error.js
└── scripts/
    ├── deploy.sh
    ├── rollback.sh
    └── health-check.sh
\`\`\`

### 示例 3：文档插件

**打包组件：**

\`\`\`
documentation/
├── commands/
│   ├── generate-api-docs.md
│   ├── generate-readme.md
│   ├── sync-docs.md
│   └── validate-docs.md
├── agents/
│   ├── api-documenter.md
│   ├── code-commentator.md
│   └── example-generator.md
├── mcp/
│   ├── github-docs-config.json
│   └── slack-announce-config.json
└── templates/
    ├── api-endpoint.md
    ├── function-docs.md
    └── adr-template.md
\`\`\`

## 插件市场

Anthropic 官方维护的插件目录是 \`anthropics/claude-plugins-official\`。企业管理员也可以创建私有插件市场用于内部分发。

\`\`\`mermaid
graph TB
    A["插件市场"]
    B["官方<br/>anthropics/claude-plugins-official"]
    C["社区<br/>市场"]
    D["企业<br/>私有仓库"]

    A --> B
    A --> C
    A --> D

    B -->|分类| B1["开发"]
    B -->|分类| B2["DevOps"]
    B -->|分类| B3["文档"]

    C -->|搜索| C1["DevOps 自动化"]
    C -->|搜索| C2["移动开发"]
    C -->|搜索| C3["数据科学"]

    D -->|内部| D1["公司规范"]
    D -->|内部| D2["遗留系统"]
    D -->|内部| D3["合规"]

    style A fill:#e1f5fe,stroke:#333,color:#333
    style B fill:#e8f5e9,stroke:#333,color:#333
    style C fill:#f3e5f5,stroke:#333,color:#333
    style D fill:#fff3e0,stroke:#333,color:#333
\`\`\`

### 市场配置

企业和高级用户可以通过设置来控制市场行为：

| 设置 | 说明 |
|------|------|
| \`extraKnownMarketplaces\` | 在默认列表之外添加额外的市场源 |
| \`strictKnownMarketplaces\` | 控制允许用户添加哪些市场 |
| \`deniedPlugins\` | 管理员维护的黑名单，阻止特定插件被安装 |

### 额外的市场特性

- **默认 git 超时**：对大型插件仓库从 30 秒增加到 120 秒
- **自定义 npm registry**：插件可以指定自定义 npm registry URL 用于依赖解析
- **版本锁定**：将插件锁定到特定版本，以获得可复现的环境

### 市场定义 schema

插件市场定义在 \`.claude-plugin/marketplace.json\` 中：

\`\`\`json
{
  "name": "my-team-plugins",
  "owner": "my-org",
  "plugins": [
    {
      "name": "code-standards",
      "source": "./plugins/code-standards",
      "description": "强制执行团队编码规范",
      "version": "1.2.0",
      "author": "platform-team"
    },
    {
      "name": "deploy-helper",
      "source": {
        "source": "github",
        "repo": "my-org/deploy-helper",
        "ref": "v2.0.0"
      },
      "description": "部署自动化工作流"
    }
  ]
}
\`\`\`

| 字段 | 必填 | 说明 |
|------|------|------|
| \`name\` | 是 | 使用 kebab-case 的市场名称 |
| \`owner\` | 是 | 维护该市场的组织或用户 |
| \`plugins\` | 是 | 插件条目数组 |
| \`plugins[].name\` | 是 | 插件名称（kebab-case） |
| \`plugins[].source\` | 是 | 插件来源（路径字符串或来源对象） |
| \`plugins[].description\` | 否 | 插件的简要描述 |
| \`plugins[].version\` | 否 | 语义化版本字符串 |
| \`plugins[].author\` | 否 | 插件作者名称 |

### 插件来源类型

插件可以来自多个位置：

| 来源 | 语法 | 示例 |
|------|------|------|
| **相对路径** | 字符串路径 | \`"./plugins/my-plugin"\` |
| **GitHub** | \`{ "source": "github", "repo": "owner/repo" }\` | \`{ "source": "github", "repo": "acme/lint-plugin", "ref": "v1.0" }\` |
| **Git URL** | \`{ "source": "url", "url": "..." }\` | \`{ "source": "url", "url": "https://git.internal/plugin.git" }\` |
| **Git 子目录** | \`{ "source": "git-subdir", "url": "...", "path": "..." }\` | \`{ "source": "git-subdir", "url": "https://github.com/org/monorepo.git", "path": "packages/plugin" }\` |
| **npm** | \`{ "source": "npm", "package": "..." }\` | \`{ "source": "npm", "package": "@acme/claude-plugin", "version": "^2.0" }\` |
| **pip** | \`{ "source": "pip", "package": "..." }\` | \`{ "source": "pip", "package": "claude-data-plugin", "version": ">=1.0" }\` |

GitHub 和 git 来源支持可选的 \`ref\`（分支/标签）和 \`sha\`（提交哈希）字段用于版本锁定。

### 分发方式

**GitHub（推荐）**：
\`\`\`bash
# 用户添加你的市场
/plugin marketplace add owner/repo-name
\`\`\`

**其他 git 服务**（需要完整 URL）：
\`\`\`bash
/plugin marketplace add https://gitlab.com/org/marketplace-repo.git
\`\`\`

**私有仓库**：可以通过 git credential helper 或环境令牌支持。用户必须有该仓库的读取权限。

**官方市场提交**：可以将插件提交到 Anthropic 审核维护的市场，以便更广泛分发。

### 严格模式

控制市场定义与本地 \`plugin.json\` 文件的交互方式：

| 设置 | 行为 |
|------|------|
| \`strict: true\`（默认） | 本地 \`plugin.json\` 为权威来源；市场条目会对其进行补充 |
| \`strict: false\` | 市场条目就是完整的插件定义 |

**配合 \`strictKnownMarketplaces\` 的组织限制**：

| 值 | 效果 |
|----|------|
| 未设置 | 无限制，用户可以添加任意市场 |
| 空数组 \`[]\` | 锁定模式，不允许任何市场 |
| 模式数组 | 白名单模式，只允许匹配的市场被添加 |

\`\`\`json
{
  "strictKnownMarketplaces": [
    "my-org/*",
    "github.com/trusted-vendor/*"
  ]
}
\`\`\`

> **警告**：在带有 \`strictKnownMarketplaces\` 的严格模式下，用户只能从白名单市场安装插件。这适用于需要受控插件分发的企业环境。

## 插件安装与生命周期

\`\`\`mermaid
graph LR
    A["发现"] -->|浏览| B["市场"]
    B -->|选择| C["插件页"]
    C -->|查看| D["组件"]
    D -->|安装| E["/plugin install"]
    E -->|解包| F["配置"]
    F -->|激活| G["使用"]
    G -->|检查| H["更新"]
    H -->|可用| G
    G -->|完成| I["禁用"]
    I -->|稍后| J["启用"]
    J -->|返回| G
\`\`\`

## 插件能力对比

| 功能 | Slash Command | Skill | Subagent | Plugin |
|------|---------------|-------|----------|--------|
| **安装** | 手动复制 | 手动复制 | 手动配置 | 一条命令 |
| **设置时间** | 5 分钟 | 10 分钟 | 15 分钟 | 2 分钟 |
| **打包** | 单文件 | 单文件 | 单文件 | 多文件 |
| **版本管理** | 手动 | 手动 | 手动 | 自动 |
| **团队共享** | 复制文件 | 复制文件 | 复制文件 | 安装 ID |
| **更新** | 手动 | 手动 | 手动 | 自动可用 |
| **依赖** | 无 | 无 | 无 | 可能包含 |
| **市场** | 否 | 否 | 否 | 是 |
| **分发** | 仓库 | 仓库 | 仓库 | 市场 |

## 插件 CLI 命令

所有插件操作都可以通过 CLI 命令完成：

\`\`\`bash
claude plugin install <name>@<marketplace>   # 从市场安装
claude plugin uninstall <name>               # 删除插件
claude plugin list                           # 列出已安装插件
claude plugin enable <name>                  # 启用已禁用的插件
claude plugin disable <name>                 # 禁用插件
claude plugin validate                       # 验证插件结构
\`\`\`

## 安装方式

### 从市场安装
\`\`\`bash
/plugin install plugin-name
# 或通过 CLI：
claude plugin install plugin-name@marketplace-name
\`\`\`

### 启用 / 禁用（自动检测作用域）
\`\`\`bash
/plugin enable plugin-name
/plugin disable plugin-name
\`\`\`

### 本地插件（用于开发）
\`\`\`bash
# 本地测试的 CLI 参数（可重复指定多个插件）
claude --plugin-dir ./path/to/plugin
claude --plugin-dir ./plugin-a --plugin-dir ./plugin-b
\`\`\`

### 从 Git 仓库安装
\`\`\`bash
/plugin install github:username/repo
\`\`\`

## 何时创建插件

\`\`\`mermaid
graph TD
    A["我该创建插件吗？"]
    A -->|需要多个组件| B{"多个命令<br/>或 subagents<br/>或 MCPs?"}
    B -->|是| C["✅ 创建插件"]
    B -->|否| D["使用单独功能"]
    A -->|团队工作流| E{"要和<br/>团队共享吗？"}
    E -->|是| C
    E -->|否| F["保持本地配置"]
    A -->|复杂设置| G{"需要自动<br/>配置吗？"}
    G -->|是| C
    G -->|否| D
\`\`\`

### 插件适用场景

| 场景 | 建议 | 原因 |
|------|------|------|
| **团队入职** | ✅ 使用插件 | 即时安装，包含所有配置 |
| **框架初始化** | ✅ 使用插件 | 打包框架专属命令 |
| **企业规范** | ✅ 使用插件 | 集中分发，版本控制 |
| **快速任务自动化** | ❌ 使用命令 | 太重 |
| **单一领域能力** | ❌ 使用 Skill | 太重，直接用 skill 更合适 |
| **专门化分析** | ❌ 使用 Subagent | 可手动创建，或用 skill |
| **实时数据访问** | ❌ 使用 MCP | 独立使用，不要打包 |

## 测试插件

在发布前，使用 \`--plugin-dir\` CLI 参数在本地测试插件（可以重复指定多个插件）：

\`\`\`bash
claude --plugin-dir ./my-plugin
claude --plugin-dir ./my-plugin --plugin-dir ./another-plugin
\`\`\`

这会用已加载插件启动 Claude Code，让你可以：
- 验证所有 slash commands 是否可用
- 测试 subagents 和 agents 是否正常工作
- 确认 MCP servers 能正确连接
- 验证 hooks 的执行
- 检查 LSP server 配置
- 检查是否有配置错误

## 热重载

插件支持开发期间的热重载。当你修改插件文件时，Claude Code 可以自动检测变化。你也可以手动触发重载：

\`\`\`bash
/reload-plugins
\`\`\`

这会重新读取所有插件清单、commands、agents、skills、hooks 以及 MCP/LSP 配置，而无需重启会话。

## 插件托管设置

管理员可以使用托管设置在组织范围内控制插件行为：

| 设置 | 说明 |
|------|------|
| \`enabledPlugins\` | 默认启用的插件白名单 |
| \`deniedPlugins\` | 不允许安装的插件黑名单 |
| \`extraKnownMarketplaces\` | 在默认列表之外添加额外市场源 |
| \`strictKnownMarketplaces\` | 限制用户允许添加的市场 |
| \`allowedChannelPlugins\` | 控制每个发布渠道允许使用哪些插件 |

这些设置可以通过托管配置文件应用到组织级别，并且优先于用户级设置。

## 插件安全

插件 subagents 运行在受限沙箱中。以下 frontmatter 键在插件 subagent 定义中**不允许**使用：

- \`hooks\` - subagents 不能注册事件处理器
- \`mcpServers\` - subagents 不能配置 MCP servers
- \`permissionMode\` - subagents 不能覆盖权限模型

这可以确保插件不会越权，也不会修改主机环境的作用范围。

## 发布插件

**发布步骤：**

1. 使用所有组件创建插件结构
2. 编写 \`.claude-plugin/plugin.json\` 清单
3. 创建带文档的 \`README.md\`
4. 使用 \`claude --plugin-dir ./my-plugin\` 在本地测试
5. 提交到插件市场
6. 经过审查和批准
7. 发布到市场
8. 用户即可一条命令安装

**示例提交：**

\`\`\`markdown
# PR 审查插件

## 描述
包含安全、测试和文档检查的完整 PR 审查工作流。

## 包含内容
- 3 个用于不同审查类型的 slash commands
- 3 个专门化 subagents
- GitHub 和 CodeQL MCP 集成
- 自动安全扫描 hooks

## 安装
\`\`\`bash
/plugin install pr-review
\`\`\`

## 功能
✅ 安全分析
✅ 测试覆盖率检查
✅ 文档校验
✅ 代码质量评估
✅ 性能影响分析

## 使用
\`\`\`bash
/review-pr
/check-security
/check-tests
\`\`\`

## 要求
- Claude Code 1.0+
- GitHub 访问权限
- CodeQL（可选）
\`\`\`

## 插件 vs 手动配置

**手动设置（2+ 小时）：**
- 逐个安装 slash commands
- 单独创建 subagents
- 分别配置 MCP
- 手动设置 hooks
- 记录所有内容
- 和团队共享（希望他们能配对）

**使用插件（2 分钟）：**
\`\`\`bash
/plugin install pr-review
# ✅ 一切都已安装并配置
# ✅ 可以立即使用
# ✅ 团队可以复现完全相同的设置
\`\`\`

## 最佳实践

### 应该做的 ✅
- 使用清晰、描述性的插件名
- 提供完整 README
- 正确使用语义化版本（semver）
- 一起测试所有组件
- 清楚记录依赖和要求
- 提供使用示例
- 包含错误处理
- 为发现性添加合适标签
- 保持向后兼容
- 保持插件聚焦且一致
- 包含完整测试
- 记录所有依赖

### 不要做的 ❌
- 不要打包无关功能
- 不要硬编码凭据
- 不要跳过测试
- 不要忘记文档
- 不要创建冗余插件
- 不要忽略版本管理
- 不要把组件依赖搞得过于复杂
- 不要忘记优雅处理错误

## 安装说明

### 从市场安装

1. **浏览可用插件：**
   \`\`\`bash
   /plugin list
   \`\`\`

2. **查看插件详情：**
   \`\`\`bash
   /plugin info plugin-name
   \`\`\`

3. **安装插件：**
   \`\`\`bash
   /plugin install plugin-name
   \`\`\`

### 从本地路径安装

\`\`\`bash
/plugin install ./path/to/plugin-directory
\`\`\`

### 从 GitHub 安装

\`\`\`bash
/plugin install github:username/repo
\`\`\`

### 列出已安装插件

\`\`\`bash
/plugin list --installed
\`\`\`

### 更新插件

\`\`\`bash
/plugin update plugin-name
\`\`\`

### 禁用 / 启用插件

\`\`\`bash
# 临时禁用
/plugin disable plugin-name

# 重新启用
/plugin enable plugin-name
\`\`\`

### 卸载插件

\`\`\`bash
/plugin uninstall plugin-name
\`\`\`

## 相关概念

以下 Claude Code 功能会和插件一起协作：

- **[Slash Commands](../01-slash-commands/README.md)** - 插件中打包的单独命令
- **[Memory](../02-memory/README.md)** - 插件的持久上下文
- **[Skills](../03-skills/README.md)** - 可以包装进插件的领域能力
- **[Subagents](../04-subagents/README.md)** - 作为插件组件包含的专门化 agent
- **[MCP Servers](../05-mcp/README.md)** - 打包在插件中的 Model Context Protocol 集成
- **[Hooks](../06-hooks/README.md)** - 触发插件工作流的事件处理器

## 完整示例工作流

### PR Review 插件完整工作流

\`\`\`
1. 用户：/review-pr

2. 插件执行：
   ├── pre-review.js hook 验证 git repo
   ├── GitHub MCP 获取 PR 数据
   ├── security-reviewer subagent 分析安全
   ├── test-checker subagent 验证覆盖率
   └── performance-analyzer subagent 检查性能

3. 汇总并展示结果：
   ✅ 安全：没有发现关键问题
   ⚠️  测试：覆盖率 65%（建议 80%+）
   ✅ 性能：没有明显影响
   📝 提供了 12 条建议
\`\`\`

## 故障排查

### 插件无法安装
- 检查 Claude Code 版本兼容性：\`/version\`
- 用 JSON 校验器验证 \`plugin.json\` 语法
- 检查网络连接（远程插件）
- 检查权限：\`ls -la plugin/\`

### 组件没有加载
- 验证 \`plugin.json\` 中的路径与实际目录结构一致
- 检查文件权限：\`chmod +x scripts/\`
- 检查组件文件语法
- 查看日志：\`/plugin debug plugin-name\`

### MCP 连接失败
- 确认环境变量已正确设置
- 检查 MCP server 的安装和健康状态
- 使用 \`/mcp test\` 独立测试 MCP 连接
- 查看 \`mcp/\` 目录中的 MCP 配置

### 安装后命令不可用
- 确认插件已成功安装：\`/plugin list --installed\`
- 检查插件是否已启用：\`/plugin status plugin-name\`
- 重启 Claude Code：\`exit\` 后重新打开
- 检查是否与现有命令冲突

### Hook 执行问题
- 确认 hook 文件权限正确
- 检查 hook 语法和事件名
- 查看 hook 日志中的错误细节
- 如有可能，手动测试 hooks

## 更多资源

- [官方插件文档](https://code.claude.com/docs/en/plugins)
- [发现插件](https://code.claude.com/docs/en/discover-plugins)
- [插件市场](https://code.claude.com/docs/en/plugin-marketplaces)
- [插件参考](https://code.claude.com/docs/en/plugins-reference)
- [MCP Server 参考](https://modelcontextprotocol.io/)
- [Subagent 配置指南](../04-subagents/README.md)
- [Hook 系统参考](../06-hooks/README.md)
`,
      },
    ],
  },
  {
    id: "checkpoints",
    title: "08",
    subtitle: "检查点与回退",
    icon: "rewind",
    color: "#22d3ee",
    description: "保存对话快照，安全探索多种方案，从错误中快速恢复",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# Checkpoints 与 Rewind

Checkpoints 可以让你保存对话状态，并在 Claude Code 会话中回退到之前的时间点。无论你是在探索不同方案、修复错误，还是比较多个实现路径，这个能力都非常有用。

## 概览

Checkpoints 会保存会话状态，让你可以安全地试验和探索多种方案。它们本质上是当前对话状态的快照，包含：
- 所有已交换的消息
- 已做出的文件修改
- 工具使用历史
- 当前会话上下文

当你在尝试不同实现方式、从错误中恢复，或比较替代方案时，这个功能尤其好用。

## 核心概念

| 概念 | 说明 |
|---------|-------------|
| **Checkpoint** | 保存消息、文件和上下文的对话快照 |
| **Rewind** | 回到之前的 checkpoint，并丢弃之后的更改 |
| **Branch Point** | 从同一个 checkpoint 出发，探索多个方案 |

## 访问 Checkpoints

你可以通过两种主要方式访问和管理 checkpoints：

### 使用键盘快捷键

按两次 \`Esc\`（\`Esc\` + \`Esc\`）打开 checkpoint 界面并浏览已保存的 checkpoints。

### 使用 Slash Command

使用 \`/rewind\` 命令（别名：\`/checkpoint\`）快速进入：

\`\`\`bash
# 打开 rewind 界面
/rewind

# 或者使用别名
/checkpoint
\`\`\`

## Rewind 选项

回退时，你会看到一个包含五个选项的菜单：

1. **恢复代码和对话** - 把文件和消息都恢复到那个 checkpoint
2. **恢复对话** - 只回退消息，保留当前代码不变
3. **恢复代码** - 只回退文件修改，保留完整对话历史
4. **从这里开始总结** - 把从这里往后的对话压缩成 AI 生成的摘要，而不是直接丢弃。原始消息仍会保留在记录中。你也可以额外指定摘要应聚焦哪些主题。
5. **算了** - 取消并返回当前状态

## 自动 Checkpoints

Claude Code 会自动为你创建 checkpoints：

- **每次用户提示** - 每次用户输入都会创建一个新 checkpoint
- **持久保存** - checkpoints 会跨会话保留
- **自动清理** - 30 天后自动清理旧 checkpoints

这意味着你随时都可以回到之前的任意节点，从几分钟前到几天前都可以。

## 使用场景

| 场景 | 工作流 |
|----------|----------|
| **探索不同方案** | 保存 → 试方案 A → 保存 → Rewind → 试方案 B → 比较 |
| **安全重构** | 保存 → 重构 → 测试 → 如果失败：Rewind |
| **A/B 测试** | 保存 → 设计 A → 保存 → Rewind → 设计 B → 比较 |
| **错误恢复** | 发现问题 → Rewind 到最后一个正常状态 |

## 如何使用 Checkpoints

### 查看和回退

按两次 \`Esc\`，或者使用 \`/rewind\` 打开 checkpoint 浏览器。你会看到一个带时间戳的可用 checkpoint 列表。选择任意一个 checkpoint，即可回退到该状态。

### Checkpoint 详情

每个 checkpoint 会显示：
- 创建时间
- 被修改的文件
- 对话中的消息数量
- 使用过的工具

## 实战示例

更多可直接参考的中文示例见 [checkpoint-examples.md](checkpoint-examples.md)。

### 示例 1：探索不同方案

\`\`\`text
User: 我们给 API 加一个缓存层吧

Claude: 我会为你的 API 端点添加 Redis 缓存……
[在 checkpoint A 处做出修改]

User: 其实我们先试试内存缓存

Claude: 我会 rewind 回去，探索另一种方案……
[用户按下 Esc+Esc 并回退到 checkpoint A]
[在 checkpoint B 处实现内存缓存]

User: 现在我可以比较两种方案了
\`\`\`

### 示例 2：从错误中恢复

\`\`\`text
User: 把认证模块重构成 JWT

Claude: 我会重构认证模块……
[做出大量修改]

User: 等等，这把 OAuth 集成弄坏了。我们回去。

Claude: 我来帮你回退到重构之前……
[用户按下 Esc+Esc，并选择重构前的 checkpoint]

User: 这次我们试一个更保守的方案
\`\`\`

### 示例 3：安全试验

\`\`\`text
User: 我们试着把它改写成函数式风格
[在实验前创建 checkpoint]

Claude: [执行实验性修改]

User: 测试失败了。我们回退吧。
[用户按下 Esc+Esc 并回退到 checkpoint]

Claude: 我已经回退这些更改了。我们试另一个方案。
\`\`\`

### 示例 4：分支式探索

\`\`\`text
User: 我想比较两种数据库设计
[记下 checkpoint，命名为 "Start"]

Claude: 我先实现第一种设计……
[实现 Schema A]

User: 现在让我回去试第二种方案
[用户按下 Esc+Esc 并回退到 "Start"]

Claude: 现在我实现 Schema B……
[实现 Schema B]

User: 太好了，我现在有两个 schema 可以选择
\`\`\`

## Checkpoint 保留策略

Claude Code 会自动管理你的 checkpoints：

- 每次用户输入都会自动创建 checkpoint
- 旧 checkpoint 最多保留 30 天
- 系统会自动清理，避免存储无限增长

## 工作流模式

### 探索时的分支策略

当你在探索多个方案时：

\`\`\`text
1. 从初始实现开始 → Checkpoint A
2. 尝试方案 1 → Checkpoint B
3. 回退到 Checkpoint A
4. 尝试方案 2 → Checkpoint C
5. 比较 B 和 C 的结果
6. 选择最佳方案并继续
\`\`\`

### 安全重构模式

当你在做大改动时：

\`\`\`text
1. 当前状态 → Checkpoint（自动）
2. 开始重构
3. 运行测试
4. 如果测试通过 → 继续
5. 如果测试失败 → Rewind 并尝试别的方案
\`\`\`

## 最佳实践

因为 checkpoints 是自动创建的，所以你可以专注于工作，而不用担心手动保存状态。不过，下面这些习惯仍然很重要：

### 如何高效使用 Checkpoints

✅ **应该做：**
- 回退前先看清楚可用的 checkpoints
- 当你想尝试不同方向时使用 rewind
- 保留 checkpoints 方便比较不同方案
- 理解每个 rewind 选项的作用（恢复代码和对话、恢复对话、恢复代码、或总结）

❌ **不要做：**
- 只依赖 checkpoints 来保存代码
- 指望 checkpoints 跟踪外部文件系统变化
- 把 checkpoints 当成 git commit 的替代品

## 配置

你可以在设置中开启或关闭自动 checkpoints：

\`\`\`json
{
  "autoCheckpoint": true
}
\`\`\`

- \`autoCheckpoint\`：是否在每次用户提示后自动创建 checkpoint（默认：\`true\`）

## 局限性

Checkpoints 很适合会话级回退，但它不是版本控制系统。对于需要长期保存、可审计、可共享的改动，仍然应该使用 git。

## 故障排查

### 找不到 Checkpoints

- 检查你是否在支持该功能的 Claude Code 版本中
- 确认自动 checkpoint 没有被关闭
- 重新打开会话再试一次

### Rewind 失败

- 确认你选择了一个有效的 checkpoint
- 查看是否存在与文件系统或权限相关的限制
- 尝试先分别恢复代码或对话，再决定是否同时恢复两者

## 与 Git 的集成

Checkpoints 和 git 是互补关系：

- Checkpoints 用于会话内探索和安全试验
- Git 用于永久保存代码历史
- 你可以先用 checkpoints 快速试错，再把最终方案提交到 git

## 快速开始

### 基本工作流

\`\`\`text
1. 开始修改前自动创建 checkpoint
2. 尝试某个方案
3. 如果结果不理想，按 Esc 两次
4. 选择合适的 rewind 选项
5. 继续探索或提交最终方案
\`\`\`

### 键盘快捷键

- \`Esc\` + \`Esc\`：打开 checkpoint 浏览器
- \`/rewind\`：通过命令进入回退界面
- \`/checkpoint\`：\`/rewind\` 的别名

## 什么时候该 rewind：上下文监控

如果你发现这些信号，通常就该回退了：

- 当前方案开始变复杂，而且你还没确定方向
- 测试刚失败，问题可能就是最近一两步引入的
- 你想比较两种实现方式
- 你想保留一个“干净起点”继续探索

## 相关概念

- **Memory**：跨会话的长期上下文，见 [02-memory/README.md](../02-memory/README.md)
- **Hooks**：事件驱动自动化，见 [06-hooks/README.md](../06-hooks/README.md)
- **Plugins**：打包功能集合，见 [07-plugins/README.md](../07-plugins/README.md)
- **Advanced Features**：包括 planning mode 和背景任务，见 [09-advanced-features/README.md](../09-advanced-features/README.md)

## 更多资源

- [根目录中文指南](../README.md)
- [Claude Code 官方检查点文档](https://code.claude.com/docs/en/checkpointing)
- [Claude Code 高级功能指南](../09-advanced-features/README.md)

## 总结

Checkpoints 的价值在于让你敢于试错。它让“先试再说”和“试错后立刻回退”变得安全，从而帮你更快找到正确方案。
`,
      },
      {
        title: "实战示例",
        slug: "checkpoint-examples",
        content: `# 检查点示例

以下是一些在 Claude Code 中有效使用检查点的真实示例。

注意：每次用户提示都会自动创建检查点。你不需要手动保存。要回退，请连续按两次 \`Esc\`（\`Esc+Esc\`），或者使用 \`/rewind\` 打开检查点浏览器。

## 示例 1：数据库迁移

### 场景
你需要从 MySQL 迁移到 PostgreSQL，但想同时探索直接迁移和渐进式双写两种方案。

### 工作流程

\`\`\`
用户：我们来实现一个从 MySQL 到 PostgreSQL 的直接迁移方案
      [检查点 A 自动创建]

Claude：我来实现直接迁移……
[更换数据库驱动、更新查询、修改 schema]

用户：运行测试
      [检查点 B 自动创建]

Claude：正在运行测试……
❌ 15 个测试失败 - 连接池问题

用户：这个方案有问题。我们改试双写模式。
[用户按下 Esc+Esc，选择检查点 A，选择“恢复代码和对话”]

用户：现在实现双写模式，同时向两个数据库写入

Claude：我来实现双写迁移……
[实现双写层、渐进式迁移策略]

用户：运行测试

Claude：正在运行测试……
✅ 所有测试通过

用户：双写方案明显更稳妥。我们提交这个版本。
\`\`\`

## 示例 2：性能优化

### 场景
尝试多种性能优化策略。

### 工作流程

\`\`\`
用户：我们来优化 API 响应时间。当前：450ms
      [检查点“Baseline”自动创建]

Claude：我来加数据库查询缓存……
[实现 Redis 缓存]

用户：运行性能测试

Claude：结果：平均响应时间 280ms（提升 38%）

用户：我想试试另一种方法。
[用户按下 Esc+Esc，选择“Baseline”检查点，选择“恢复代码和对话”]

用户：改试数据库查询优化

Claude：我来优化数据库查询……
[添加索引，优化 N+1 查询]

用户：运行性能测试

Claude：结果：平均响应时间 180ms（提升 60%）

用户：我也想试第三种方法。
[用户按下 Esc+Esc，选择“Baseline”检查点，选择“恢复代码和对话”]

用户：尝试响应压缩和 CDN

Claude：我来添加压缩和 CDN……
[实现 gzip，配置 CDN]

用户：运行性能测试

Claude：结果：平均响应时间 320ms（提升 29%）

用户：查询优化最好。让我回到那个版本，再和缓存结合起来。
[用户按下 Esc+Esc，选择查询优化后的检查点，选择“恢复代码和对话”]

用户：现在在这些优化后的查询之上再加上 Redis 缓存

Claude：[在优化后的查询之上添加 Redis 缓存]

用户：运行性能测试

Claude：结果：平均响应时间 95ms（提升 79%）🎉

用户：完美！这就是最终方案。我们提交它。
\`\`\`

## 示例 3：UI/UX 迭代

### 场景
为仪表板尝试不同布局。

### 工作流程

\`\`\`
用户：我们来把仪表板重设计成侧边栏布局
      [检查点“Start”自动创建]

Claude：[实现侧边栏布局]

用户：给我看一张截图

Claude：[显示截图]

用户：侧边栏太拥挤了。我们试试顶部导航吧。
[用户按下 Esc+Esc，选择“Start”检查点，选择“恢复代码和对话”]

用户：试试顶部导航布局

Claude：[实现顶部导航]

用户：给我看一张截图

Claude：[显示截图]

用户：好多了，不过我们再试试卡片式网格布局。
[用户按下 Esc+Esc，选择“Start”检查点，选择“恢复代码和对话”]

用户：试试卡片式网格布局

Claude：[实现卡片网格]

用户：给我看一张截图

Claude：[显示截图]

用户：这个很不错！不过我们能把顶部导航和卡片网格结合起来吗？
[用户按下 Esc+Esc，选择卡片网格后的检查点，选择“恢复代码和对话”]

用户：给卡片网格布局加上顶部导航

Claude：[在卡片网格上添加顶部导航]

用户：完美！这就是最终设计。
\`\`\`

## 示例 4：调试会话

### 场景
用多个假设排查一个难缠的 bug。

### 工作流程

\`\`\`
用户：应用里有内存泄漏
      [检查点“Before debugging”自动创建]

Claude：让我来调查……
[分析代码]

用户：我觉得问题在事件监听器里。我们先修这个。

Claude：[修复事件监听器清理逻辑]

用户：运行内存分析器

Claude：仍然在泄漏内存 - 事件监听器不是问题所在

用户：让我回到之前，换个思路试试。
[用户按下 Esc+Esc，选择“Before debugging”检查点，选择“恢复代码和对话”]

用户：也许是数据库连接的问题？

Claude：[实现连接池修复]

用户：运行内存分析器

Claude：还是在泄漏 - 也不是连接的问题

用户：我再回去，换另一个方向试试。
[用户按下 Esc+Esc，选择“Before debugging”检查点，选择“恢复代码和对话”]

用户：我们检查一下有没有循环引用

Claude：[找到并修复缓存中的循环引用]

用户：运行内存分析器

Claude：✅ 内存泄漏修复了！缓存层里的循环引用就是罪魁祸首。

用户：太好了！我们提交这个修复。
\`\`\`

## 示例 5：API 设计演进

### 场景
为 REST API 设计做多轮迭代。

### 工作流程

\`\`\`
用户：给我们的博客平台创建一个 REST API
      [检查点“Before API design”自动创建]

Claude：[创建基础 CRUD API]

用户：这个太简单了。加上分页和过滤

Claude：[添加分页和过滤]

用户：我们需要更好的资源关系

Claude：[实现 HATEOAS 链接]

用户：其实我们改用 GraphQL，不用 REST 了
[用户按下 Esc+Esc，选择“Before API design”检查点，选择“恢复代码和对话”]

用户：那就为我们的博客平台改实现 GraphQL API 吧

Claude：[实现 GraphQL API]

用户：我觉得 REST 更适合我们的场景。
[用户按下 Esc+Esc，选择 HATEOAS 之后的检查点，选择“恢复代码和对话”]

用户：那我们就把 REST 方案定下来。
\`\`\`

## 示例 6：配置管理

### 场景
测试不同的配置方案。

### 工作流程

\`\`\`
用户：把配置迁移到环境变量
      [检查点“Original config”自动创建]

Claude：[实现环境变量配置]

用户：在开发环境里测试

Claude：本地可用，但生产环境部署有问题

用户：我换个方案试试。
[用户按下 Esc+Esc，选择“Original config”检查点，选择“恢复代码和对话”]

用户：改成带校验的配置文件方案

Claude：[实现带 JSON Schema 校验的 YAML 配置]

用户：在开发环境里测试

Claude：✅ 运行良好，校验错误提示也很清楚

用户：我们也能为敏感值支持环境变量吗？

Claude：[为密钥添加环境变量覆盖]

用户：测试部署

Claude：✅ 所有环境都正常工作

用户：完美，这个已经可以用于生产。
\`\`\`

## 示例 7：测试策略

### 场景
实现完整的测试体系。

### 工作流程

\`\`\`
用户：给 auth 模块添加单元测试
      [检查点自动创建]

Claude：[添加 Jest 单元测试]

用户：运行测试

Claude：45 个测试通过，覆盖率 78%

用户：再加上集成测试

Claude：[添加集成测试]

用户：运行测试

Claude：89 个测试通过，覆盖率 92%，但测试太慢了（3 分钟）

用户：测试太慢了，我们来优化。

Claude：[优化测试设置，增加并行执行]

用户：运行测试

Claude：89 个测试通过，覆盖率 92%，35 秒完成 ✅

用户：很好！再给关键路径加上 E2E 测试。

Claude：[添加 Playwright E2E 测试]

用户：运行所有测试

Claude：112 个测试通过，覆盖率 94%，2 分钟完成

用户：很好，覆盖率和速度都平衡得不错！
\`\`\`

## 示例 8：从检查点开始总结

### 场景
在一次很长的调试会话后，你想压缩对话内容，同时保留上下文。

### 工作流程

\`\`\`
用户：[经过 20 多条消息的调试和探索之后]

[用户按下 Esc+Esc，选择较早的检查点，选择“从这里开始总结”]
[可选地提供指令：“重点保留我们尝试过什么，以及什么有效”]

Claude：[生成从该点开始的对话总结]
[原始消息保留在记录里]
[总结会替换当前可见对话，从而减少上下文窗口占用]

用户：现在继续推进那个有效的方案。
\`\`\`

## 关键结论

1. **检查点是自动创建的**：每次用户提示都会创建一个检查点，不需要手动保存。
2. **使用 \`Esc+Esc\` 或 \`/rewind\`**：这两种方式都可以打开检查点浏览器。
3. **选择合适的恢复方式**：根据需要恢复代码、对话、两者都恢复，或者直接总结。
4. **不要害怕试验**：检查点让你可以安全尝试激进的改动。
5. **和 git 结合使用**：检查点用于探索，git 用于最终落地。
6. **长会话要及时总结**：用“从这里开始总结”来保持对话可管理。
`,
      },
    ],
  },
  {
    id: "advanced-features",
    title: "09",
    subtitle: "高级功能",
    icon: "rocket",
    color: "#c084fc",
    description: "规划模式、扩展思考、Auto Mode、后台任务、Git Worktrees 等",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# 高级功能

这是一份关于 Claude Code 高级能力的完整指南，涵盖 planning mode、extended thinking、auto mode、后台任务、权限模式、打印模式（非交互）、会话管理、交互功能、消息通道（Channels）、语音输入、远程控制、网页会话、桌面应用、任务列表、提示词建议、Git 工作树、沙盒、受管设置和配置。

## 目录

1. [概览](#概览)
2. [规划模式](#规划模式)
3. [扩展思考](#扩展思考)
4. [自动模式](#自动模式)
5. [后台任务](#后台任务)
6. [定时任务](#定时任务)
7. [权限模式](#权限模式)
8. [无头模式](#无头模式)
9. [会话管理](#会话管理)
10. [交互功能](#交互功能)
11. [语音输入](#语音输入)
12. [消息通道（Channels）](#消息通道channels)
13. [Chrome 集成](#chrome-集成)
14. [远程控制](#远程控制)
15. [网页会话](#网页会话)
16. [桌面应用](#桌面应用)
17. [任务列表](#任务列表)
18. [提示词建议](#提示词建议)
19. [Git 工作树（Git Worktrees）](#git-工作树git-worktrees)
20. [沙盒](#沙盒)
21. [企业受管设置](#企业受管设置)
22. [配置与设置](#配置与设置)
23. [最佳实践](#最佳实践)
24. [更多资源](#更多资源)

---

<a id="overview"></a>
## 概览

Claude Code 的高级功能把基础能力扩展到了规划、推理、自动化和控制层面。它们能支持更复杂的开发任务、代码审查、自动化流程以及多会话管理。

**核心高级功能包括：**
- **Planning Mode**：先写详细实现计划，再开始编码
- **Extended Thinking**：对复杂问题进行更深入的推理
- **Auto Mode**：由后台安全分类器在每一步执行前进行审查（Research Preview）
- **Background Tasks**：长时间任务不阻塞对话
- **Permission Modes**：控制 Claude 可以做什么（\`default\`、\`acceptEdits\`、\`plan\`、\`auto\`、\`dontAsk\`、\`bypassPermissions\`）
- **Print Mode**：非交互式运行，适合自动化和 CI/CD（\`claude -p\`）
- **Session Management**：管理多个会话
- **Interactive Features**：快捷键、多行输入、历史记录
- **Voice Dictation**：按住说话，支持 20 种语言的语音识别
- **Channels**：消息通道，允许 MCP server 向运行中的会话推送消息（Research Preview）
- **Remote Control**：从 Claude.ai 或 Claude app 控制本地会话
- **Web Sessions**：在浏览器中运行 Claude Code
- **Desktop App**：支持可视化 diff 审查和多会话的独立应用
- **Task List**：跨 context compaction 持久跟踪任务
- **Prompt Suggestions**：根据上下文智能推荐命令
- **Git 工作树（Git Worktrees）**：隔离的 worktree 分支，适合并行工作
- **Sandboxing**：操作系统级文件系统和网络隔离
- **Managed Settings**：通过 plist、Registry 或受管文件进行企业部署
- **Configuration**：用 JSON 配置文件定制行为

<a id="planning-mode"></a>
## 规划模式

更多规划示例见 [planning-mode-examples.md](planning-mode-examples.md)。

Planning mode 允许 Claude 在真正实现前先梳理复杂任务，生成一份你可以审阅并批准的详细计划。

### 什么是 Planning Mode？

Planning mode 是一个两阶段流程：
1. **规划阶段**：Claude 分析任务并生成详细实现计划
2. **实现阶段**：在你批准后，Claude 执行计划

### 什么时候使用 Planning Mode

✅ 适合：
- 复杂的多文件重构
- 新功能开发
- 架构调整
- 数据库迁移
- 大型 API 重设计

❌ 不建议：
- 简单 bug 修复
- 格式化修改
- 单文件编辑
- 快速查询

### 如何启动 Planning Mode

**Slash command：**
\`\`\`bash
/plan Implement user authentication system
\`\`\`

**CLI 参数：**
\`\`\`bash
claude --permission-mode plan
\`\`\`

**设为默认：**
\`\`\`json
{
  "permissions": {
    "defaultMode": "plan"
  }
}
\`\`\`

**快捷键：**
- \`Shift + Tab\` - 切换权限模式（包括 plan）
- \`Alt + M\` - 切换权限模式（Windows/Linux）

### Planning Mode 的好处

- **结构化实施方式**：把实现步骤拆得更清楚
- **审阅和批准**：先看计划，再执行
- **风险识别**：先发现潜在问题
- **阶段清晰**：有明确的里程碑和阶段划分

### 示例：功能实现

\`\`\`text
User: /plan Add a real-time notification system

Claude: 我会为实时通知系统制定计划。

## 实现计划

### 阶段 1：基础设施
1. 安装 WebSocket 库（socket.io）
2. 搭建 WebSocket server
3. 配置连接管理

### 阶段 2：后端
4. 创建通知服务
5. 实现通知队列
6. 为通知添加数据库 schema
7. 创建 API 端点

### 阶段 3：前端
8. 搭建 WebSocket client
9. 创建通知 UI 组件
10. 实现通知状态管理
11. 添加通知权限

### 阶段 4：测试与发布
12. 编写单元测试
13. 编写集成测试
14. 更新文档
15. 部署到 staging

预计时间：3-4 小时
需要修改的文件：12 个
需要创建的新文件：8 个

准备继续吗？（yes/no/modify plan）
\`\`\`

### 计划修改

\`\`\`text
User: 修改计划 - 先跳过队列，后面再加

Claude: 已更新计划：
[展示删除队列后的计划]

User: 看起来不错，继续

Claude: [按修改后的计划开始实现]
\`\`\`

### Planning Mode 配置

你可以通过 CLI 参数或 slash command 启用 planning mode：

\`\`\`bash
# 通过 CLI 启用 plan mode
claude --permission-mode plan

# 或在 REPL 里使用 /plan
/plan Implement user authentication system
\`\`\`

**规划专用模型别名**：使用 \`opusplan\`，规划用 Opus，执行用 Sonnet：

\`\`\`bash
claude --model opusplan "design and implement the new API"
\`\`\`

**外部编辑计划**：按 \`Ctrl+G\` 可以把当前计划打开到外部编辑器里进行更详细的修改。

<a id="extended-thinking"></a>
## 扩展思考

Extended thinking 让 Claude 在给出解决方案前，花更多时间进行复杂推理。

### 什么是 Extended Thinking？

这是一个有意识的、分步骤的推理过程，Claude 会：
- 拆解复杂问题
- 比较多种方案
- 评估权衡
- 推导边界情况

### 如何启用

**快捷键：**
- \`Option + T\`（macOS）/ \`Alt + T\`（Windows/Linux）- 切换 extended thinking

**自动启用：**
- 对所有模型默认开启（Opus 4.6、Sonnet 4.6、Haiku 4.5）
- Opus 4.6 支持自适应推理，effort 等级为 \`low\`（○）、\`medium\`（◐）、\`high\`（●）、\`max\`（仅 Opus 4.6）

### 好处

- 更适合复杂问题
- 更容易发现边界条件
- 便于比较多个方案
- 输出通常更稳健

### 示例：架构决策

\`\`\`text
Context Analysis
Approach 1: Microservices
Approach 2: Monolith
Decision Factors
Recommendation
\`\`\`

### 配置

\`\`\`json
{
  "thinking": {
    "enabled": true,
    "effort": "high"
  }
}
\`\`\`

<a id="auto-mode"></a>
## 自动模式

Auto mode 是一个研究预览功能。它会在每个动作执行前，用后台安全分类器评估风险，帮助你在自动化和安全之间取得平衡。

### 需求

- 支持 auto mode 的 Claude Code 版本
- 合适的权限和配置

### 启用方式

\`\`\`bash
# 用 CLI 解锁 auto mode
claude --enable-auto-mode

# 然后在 REPL 中用 Shift+Tab 切换到它
\`\`\`

### 分类器如何工作

在执行工具前，后台分类器会判断这个动作是否安全、是否需要提示、是否应该被阻止。

### 默认阻止的动作

- 明显危险的文件操作
- 高风险 shell 命令
- 可能泄露凭据的操作

### 默认允许的动作

- 只读检查
- 常规分析
- 低风险修改

### 配置 Auto Mode

Auto mode 可以在设置中进一步约束、放宽或与权限模式结合使用。

### 回退行为

如果分类器无法判定，Claude 会回退到更保守的权限处理方式。

### 预置一份类似 Auto-Mode 的保守权限基线

\`\`\`bash
# 先预览将要添加的权限（不会写入）

# 应用保守基线

# 只有在需要时再逐步增加能力
\`\`\`

<a id="background-tasks"></a>
## 后台任务

后台任务允许 Claude 在不阻塞对话的情况下运行长时间操作。

### 什么是后台任务？

后台任务适合长时间运行的工作，例如构建、测试、下载、扫描或并行分析。你可以把它们交给 Claude，让对话继续保持响应。

### 启动后台任务

你可以从命令、计划或工具链中启动后台任务，让 Claude 在后台继续工作。

### 管理后台任务

- 查看任务状态
- 中止任务
- 等待任务完成
- 从结果中恢复上下文

### 示例：并行开发

\`\`\`text
任务 A：运行测试
任务 B：生成文档
任务 C：执行安全扫描
\`\`\`

### 配置

后台任务的超时、并发和通知行为都可以在设置中调整。

<a id="scheduled-tasks"></a>
## 定时任务

Scheduled tasks 让 Claude 按计划重复执行某些提示词或任务。

### \`/loop\` 命令

\`\`\`bash
# 显式间隔
/loop 10m Run tests and report failures

# 自然语言
/loop every day at 9am check release notes
\`\`\`

### 一次性提醒

\`\`\`bash
/schedule "remind me to review the PR in 30 minutes"
\`\`\`

### 管理定时任务

- 查看任务列表
- 修改执行频率
- 暂停或取消任务

### 行为细节

定时任务会遵循当前会话与权限配置，并按计划触发执行。

### 云端定时任务

部分场景可以在云端环境中运行调度任务。

### 禁用定时任务

如果你不希望自动触发，关闭相关设置即可。

### 示例：监控部署

\`\`\`text
每 5 分钟检查一次部署状态，直到 health check 通过。
\`\`\`

<a id="permission-modes"></a>
## 权限模式

Permission modes 决定 Claude 可以直接执行哪些操作。

### 可用模式

- \`default\`
- \`acceptEdits\`
- \`plan\`
- \`auto\`
- \`dontAsk\`
- \`bypassPermissions\`

### 启用方式

可以通过命令行、设置或会话中的快捷操作切换权限模式。

### 示例

#### Default Mode

默认的平衡模式，必要时会询问权限。

#### Plan Mode

只做规划，不直接执行高风险改动。

#### Accept Edits Mode

更偏向自动接受编辑，适合受控环境。

### 使用场景

- 代码审查
- 自动化重构
- CI/CD
- 高风险操作前的审批流程

<a id="headless-mode"></a>
## 无头模式

Headless mode 指非交互式运行 Claude Code，常用于自动化和 CI/CD。

### 什么是 Print Mode？

Print mode 就是 \`claude -p\`：给一个任务，输出结果，然后退出。

### 在 Print Mode 中运行

\`\`\`bash
# 运行指定任务
claude -p "run tests and summarize failures"

# 处理管道内容
cat logs.txt | claude -p "find the root cause"

# CI/CD 集成
claude -p "review this diff and return JSON"
\`\`\`

### 其他示例

\`\`\`bash
# 捕获输出
claude -p "analyze this code" > report.txt

# 结构化输出
claude -p --output-format json "list files"

# 标准输入
echo "hello" | claude -p "translate to Chinese"
\`\`\`

### CI/CD 示例

\`\`\`yaml
# .github/workflows/code-review.yml
\`\`\`

### Print Mode 配置

- 限制自主回合数
- 使用结构化 JSON 输出
- 启用 schema 验证
- 禁用会话持久化

<a id="session-management"></a>
## 会话管理

会话管理用于在多个会话之间恢复、重命名、分叉和持续工作。

### 常用命令

- \`/resume\`
- \`/rename\`
- \`/fork\`
- \`claude -c\`
- \`claude -r\`

### 恢复会话

\`\`\`bash
# 继续最后一次对话
claude -c

# 恢复指定名称或 ID 的会话
claude -r "feature-auth"
\`\`\`

### 分叉会话

\`\`\`bash
# 恢复并分叉，适合实验
claude -r "feature-auth" --fork
\`\`\`

### 会话持久化

你可以选择保留、继续或重建会话上下文。

<a id="interactive-features"></a>
## 交互功能

交互功能包括快捷键、多行输入、历史记录、Vim 模式和 Bash 模式等。

### 快捷键

常用快捷键用于切换模式、编辑输入、查看历史和控制输出。

### 自定义快捷键

你可以在设置中绑定自己的按键组合。

### 可用上下文

不同上下文会影响快捷键的可用性和行为。

### Chord 支持

支持组合按键触发复杂操作。

### 保留键与冲突键

某些按键会被系统或终端占用，需要避免冲突。

### Tab 补全

输入命令、参数或路径时会提供补全建议。

### 命令历史

Claude 会保留历史记录，方便你快速重用之前的输入。

### 多行输入

\`\`\`text
第一行
第二行
第三行
\`\`\`

### 行内编辑

支持在输入过程中编辑中间内容。

### Vim 模式

如果你熟悉 Vim，可以启用类似的编辑体验。

### Bash 模式

可在会话中直接进入更偏 shell 风格的操作方式。

<a id="voice-dictation"></a>
## 语音输入

语音输入支持按住说话和多语言识别，适合快速记录想法或在不方便键盘输入时使用。

### 如何启用

在设置中打开语音输入即可。

### 特性

- 支持按住说话
- 支持 20 种语言的语音识别
- 适合快速口述任务

### 配置

可在 settings 中控制灵敏度、语言和输入行为。

<a id="channels"></a>
## 消息通道（Channels）

消息通道允许 MCP servers 向正在运行的会话推送消息。

### 订阅 channels

\`\`\`bash
# 启动时订阅 channel 插件
\`\`\`

### 支持的集成

- Discord
- Telegram
- 其他 channel 型集成

### 配置

通过 MCP 配置或 settings 订阅相应 channel。

### 工作方式

外部系统可以把消息推送进 Claude 的当前会话里，让你在一个会话中接收通知或事件。

<a id="chrome-integration"></a>
## Chrome 集成

Chrome 集成让 Claude 可以协助浏览器自动化和站点级操作。

### 启用 Chrome 集成

开启相关开关后，Claude 就可以与浏览器协作。

### 能力

- 浏览器自动化
- 页面操作
- 网站级交互

### 站点级权限

你可以对站点设置更细粒度的访问权限。

### 工作方式

Claude 通过浏览器连接与页面交互。

### 已知限制

- 某些站点会限制自动化
- 复杂页面可能需要更多权限

<a id="remote-control"></a>
## 远程控制

Remote Control 可以让你从 Claude.ai 或 Claude app 远程控制本地 Claude Code 会话。

### 启动 Remote Control

\`\`\`bash
# 使用默认会话名启动
claude --remote-control

# 使用自定义名称
claude --remote-control --name my-session
\`\`\`

### 连接到会话

你可以在远程端连接到已经启动的本地会话，继续同一个上下文。

### 安全性

远程控制会牵涉到会话和权限，因此建议只在可信环境中使用。

### Remote Control vs Claude Code on the web

Remote Control 是控制本地会话；web 版则是在浏览器中直接运行。

### 局限

- 网络可用性依赖更高
- 某些本地资源可能不可远程访问

### 使用场景

- 在手机上查看并接管会话
- 远程继续长期任务

<a id="web-sessions"></a>
## 网页会话

Web Sessions 允许你直接在浏览器里创建和恢复 Claude Code 会话。

### 创建 Web Session

\`\`\`bash
# 从 CLI 创建新的 web session
claude --remote "implement API"
\`\`\`

### 在本地恢复 Web Session

\`\`\`bash
# 在本地终端恢复 web session
claude --teleport
\`\`\`

### 使用场景

- 浏览器里快速开始任务
- 在本地和网页之间切换
- 远程继续工作

<a id="desktop-app"></a>
## 桌面应用

桌面应用提供独立界面，适合视觉化 diff 审查和多会话管理。

### 安装

按照桌面应用的安装说明安装即可。

### 从 CLI 接力

你可以把 CLI 会话交给桌面应用继续处理。

### 核心功能

- 可视化 diff
- 多会话
- 更直观的审查体验

### App 预览配置

可以调整预览、布局和视觉呈现方式。

### Connectors

桌面应用可以连接到不同的工作环境。

### 远程和 SSH 会话

桌面应用也支持远程或 SSH 场景下的接力。

### Desktop 中的权限模式

Desktop 里同样可以使用不同的权限模式。

### 企业功能

企业部署下可使用更多受管和合规相关能力。

<a id="task-list"></a>
## 任务列表

Task List 用于跨 context compaction 持久保存任务进度。

### 切换任务列表

在设置里打开或关闭任务列表显示。

### 持久任务

任务会保留，即使上下文被压缩，也能继续跟踪。

### 命名任务目录

你可以给任务分组或目录命名，方便管理。

<a id="prompt-suggestions"></a>
## 提示词建议

Prompt suggestions 会根据当前上下文智能推荐下一步命令或提示词。

### 工作方式

系统会结合你的历史、当前任务和上下文给出建议。

### 禁用建议

如果你不想看到建议，可以在设置里关闭。

<a id="git-worktrees"></a>
## Git 工作树（Git Worktrees）

Git worktrees 让你在隔离的目录里并行工作，非常适合实验和分支开发。

### 从 worktree 启动

\`\`\`bash
# 在隔离 worktree 中启动 Claude Code
claude -w
\`\`\`

### Worktree 位置

你可以控制 worktree 的放置位置，保持主工作区整洁。

### Monorepo 的 sparse checkout

在大型 monorepo 中，可配合 sparse checkout 只加载需要的部分。

### Worktree 工具和 Hooks

worktree 场景下依然可以配合工具和 hooks 自动化流程。

### 自动清理

不需要的 worktree 可以自动清理。

### 使用场景

- 并行尝试多个方案
- 隔离高风险重构
- 保持主分支整洁

<a id="sandboxing"></a>
## 沙盒

沙盒提供文件系统和网络层面的隔离，能显著降低自动化操作的风险。

### 启用沙盒

开启后，Claude 的很多操作都会在受控环境里执行。

### 配置项

你可以配置允许访问的目录、网络行为和例外列表。

### 示例配置

\`\`\`json
{
  "sandbox": {
    "enabled": true
  }
}
\`\`\`

### 工作方式

沙盒会限制 Claude 可触达的文件和网络边界。

### 使用场景

- 低风险自动化
- 在不完全信任的输入上执行任务
- 受控环境中的批处理

<a id="managed-settings-enterprise"></a>
## 企业受管设置

企业可以通过受管设置统一分发 Claude Code 配置。

### 部署方式

- plist
- Registry
- 受管文件

### 受管配置片段

通过受管配置片段，可以给团队统一推送策略。

### 可用的受管设置

- 权限模式
- 功能开关
- MCP / hooks / 插件约束

### macOS plist 示例

\`\`\`xml
<!-- 示例略 -->
\`\`\`

<a id="configuration-and-settings"></a>
## 配置与设置

### 配置文件位置

- \`~/.claude/settings.json\`
- \`.claude/settings.json\`
- \`.claude/settings.local.json\`

### 完整配置示例

\`\`\`json
{
  "permissions": {
    "defaultMode": "plan"
  },
  "thinking": {
    "enabled": true,
    "effort": "high"
  },
  "autoCheckpoint": true
}
\`\`\`

### 环境变量

#### 模型选择

- \`ANTHROPIC_API_KEY\`
- \`CLAUDE_MODEL\`

#### API 配置

- \`ANTHROPIC_API_KEY\`

#### Thinking 配置

- \`CLAUDE_EFFORT\`

#### 功能开关

- \`CLAUDE_ENABLE_AUTO_MODE\`

#### MCP 配置

- \`CLAUDE_MCP_CONFIG\`

#### 任务管理

- \`CLAUDE_TASK_LIST\`

#### Agent team（实验性）

- \`CLAUDE_TEAM_MODE\`

#### Subagent 和 plugin 配置

- \`CLAUDE_PLUGIN_DATA\`

#### 子进程和流式处理

- \`CLAUDE_OUTPUT_FORMAT\`

### 配置管理命令

你可以用命令查看或更新当前配置，并把它们落到 settings 中。

### 每个项目的配置

推荐把项目专用设置放进项目内的 \`.claude/settings.json\`，这样能跟代码一起版本化。

<a id="best-practices"></a>
## 最佳实践

### Planning Mode

- 复杂任务先规划，再实现
- 计划要可审阅

### Extended Thinking

- 留给复杂问题
- 不要在简单任务上过度使用

### Background Tasks

- 用于长时间、可并行的任务
- 记得设置超时和可见性

### Permissions

- 默认最小权限
- 只在必要时放宽

### Sessions

- 为重要会话命名
- 必要时分叉，而不是硬改

<a id="additional-resources"></a>
## 更多资源

- [根目录中文指南](../README.md)
- [Slash Commands 中文参考](../01-slash-commands/README.md)
- [Checkpoints 中文指南](../08-checkpoints/README.md)
- [Plugins 中文指南](../07-plugins/README.md)
- [CLI 中文参考](../10-cli/README.md)
`,
      },
      {
        title: "规划模式示例",
        slug: "planning-mode-examples",
        content: `# 计划模式示例

以下是 Claude Code 中有效使用计划模式的真实示例。

## 示例 1：构建 REST API

### 不使用计划模式

\`\`\`
用户：给博客做一个 REST API

Claude：我来创建这个 API……
[立刻开始编码，可能漏掉需求]
\`\`\`

### 使用计划模式

\`\`\`
用户：/plan 给博客做一个 REST API

Claude：我来为这个博客 API 制定一份完整计划。

## 博客 REST API 实现计划

### 阶段 1：项目初始化（15 分钟）
1. 初始化带 Express 的 Node.js 项目
2. 配置 TypeScript
3. 安装依赖（express、pg、jwt、joi）
4. 配置环境变量
5. 搭建项目结构

### 阶段 2：数据库层（30 分钟）
6. 设计数据库 schema
   - users 表（id、email、password_hash、created_at）
   - posts 表（id、user_id、title、content、published、created_at、updated_at）
   - comments 表（id、post_id、user_id、content、created_at）
7. 创建迁移文件
8. 搭建数据库连接池
9. 实现数据库模型

### 阶段 3：认证（45 分钟）
10. 实现用户注册接口
11. 实现带 JWT 的登录接口
12. 创建认证中间件
13. 使用 bcrypt 添加密码哈希
14. 实现 token 刷新逻辑

### 阶段 4：Posts API（40 分钟）
15. GET /api/posts - 获取所有已发布文章（支持分页）
16. GET /api/posts/:id - 获取单篇文章
17. POST /api/posts - 创建新文章（需要认证）
18. PUT /api/posts/:id - 更新文章（需要认证，检查所有权）
19. DELETE /api/posts/:id - 删除文章（需要认证，检查所有权）
20. GET /api/users/:id/posts - 获取某个用户的文章

### 阶段 5：Comments API（30 分钟）
21. GET /api/posts/:id/comments - 获取文章评论
22. POST /api/posts/:id/comments - 添加评论（需要认证）
23. DELETE /api/comments/:id - 删除评论（需要认证，检查所有权）

### 阶段 6：校验与错误处理（30 分钟）
24. 使用 Joi 添加请求校验
25. 实现全局错误处理器
26. 添加输入清洗
27. 实现速率限制

### 阶段 7：测试（60 分钟）
28. 为模型编写单元测试
29. 为认证接口编写集成测试
30. 为文章接口编写集成测试
31. 为评论接口编写集成测试
32. 达到 80%+ 的代码覆盖率

### 阶段 8：文档与部署（30 分钟）
33. 使用 Swagger 生成 API 文档
34. 创建包含安装说明的 README
35. 添加 Docker 配置
36. 搭建 CI/CD 流水线

**预估时间**：4.5 小时
**需要创建的文件**：约 25 个
**关键技术**：Express、PostgreSQL、JWT、TypeScript

**API 端点概览**：
- 认证：2 个端点
- 文章：6 个端点
- 评论：3 个端点
- 总计：11 个端点

准备继续吗？（yes/no/modify）

用户：yes

Claude：开始阶段 1：项目初始化……
[按阶段系统性实现]
\`\`\`

## 示例 2：数据库迁移

### 使用计划模式

\`\`\`
用户：/plan 将数据库从 MongoDB 迁移到 PostgreSQL

Claude：这是一次复杂迁移。我来制定详细计划。

## MongoDB 到 PostgreSQL 的迁移计划

### 阶段 1：分析与准备（第 1 天）
1. 分析当前 MongoDB schema
2. 识别数据关系和约束
3. 记录当前数据量和增长速率
4. 设计对应的 PostgreSQL schema
5. 规划数据类型映射
6. 识别潜在迁移挑战

### 阶段 2：PostgreSQL 准备（第 1 天）
7. 搭建 PostgreSQL 数据库
8. 创建包含表、索引和约束的 schema
9. 配置连接池
10. 制定备份策略

### 阶段 3：双写实现（第 2-3 天）
11. 创建数据库抽象层
12. 实现同时向两个数据库写入
13. 添加数据一致性检查
14. 在预发布环境部署双写
15. 监控问题

### 阶段 4：数据迁移（第 4 天）
16. 为 MongoDB 创建数据导出脚本
17. 为 PostgreSQL 创建数据导入脚本
18. 实现数据转换逻辑
19. 在生产数据副本上执行初次迁移
20. 验证迁移后数据完整性

### 阶段 5：渐进切换（第 5-7 天）
21. 在生产环境开启双写
22. 分批迁移历史数据
23. 持续验证数据一致性
24. 监控两个数据库
25. 修复任何数据同步问题

### 阶段 6：PostgreSQL 作为主库（第 8 天）
26. 将读操作切换到 PostgreSQL
27. 监控查询性能
28. 优化慢查询
29. 继续保留双写作为安全措施

### 阶段 7：MongoDB 退役（第 9-10 天）
30. 停止向 MongoDB 写入
31. 保留 MongoDB 作为两周备份
32. 从代码中移除 MongoDB 依赖
33. 归档 MongoDB 数据
34. 下线 MongoDB 实例

**预估时间**：10 天
**风险等级**：高
**回滚策略**：保持 MongoDB 运行并开启双写
**成功标准**：
- 零数据丢失
- 性能回退小于 5%
- 所有测试通过

**关键风险**：
1. 迁移过程中的数据不一致
2. 查询性能下降
3. 应用停机
4. 数据丢失

**缓解措施**：
- 采用双写模式保障安全
- 渐进式切换
- 持续监控
- 快速回滚能力

是否按此计划继续？（yes/no/modify）

用户：modify - 我们给每个阶段都加上回滚方案

Claude：我已经为每个阶段补充了回滚流程……
\`\`\`

## 示例 3：前端重构

\`\`\`
用户：/plan 把我们的 React 应用从 class 组件重构为 hooks

Claude：我来制定一个系统化的重构计划。

## React Class 到 Hooks 迁移计划

### 阶段 1：准备与分析（2 小时）
1. 审查所有 class 组件（查找所有 .jsx/.tsx 文件）
2. 按复杂度分类：
   - 简单型（仅 state）：约 15 个组件
   - 中等型（生命周期方法）：约 23 个组件
   - 复杂型（多个生命周期、refs）：约 8 个组件
3. 识别需要更新的第三方库
4. 创建组件依赖图
5. 规划迁移顺序（先叶子节点）

### 阶段 2：环境与工具（1 小时）
6. 将 React 升级到 v18+
7. 为 hooks 配置 ESLint 规则
8. 创建转换模板
9. 配置自动化测试
10. 在开始前创建一个检查点

### 阶段 3：迁移简单组件（4 小时）
11. 转换简单的有状态组件（15 个）
12. 用 \`useState\` 替换 \`this.state\`
13. 用状态 setter 替换 \`this.setState\`
14. 每个组件转换后都进行测试
15. 更新测试

### 阶段 4：迁移中等复杂组件（8 小时）
16. 转换带生命周期方法的组件（23 个）
17. 用 \`useEffect\` 替换 \`componentDidMount\`
18. 用 \`useEffect\` 替换 \`componentDidUpdate\`
19. 用 \`useEffect\` 清理函数替换 \`componentWillUnmount\`
20. 做充分测试

### 阶段 5：迁移复杂组件（12 小时）
21. 转换复杂组件（8 个）
22. 用 \`useRef\` 替换 refs
23. 为共享逻辑提取自定义 hooks
24. 处理边缘情况（多个 \`useEffect\`）
25. 做深入测试

### 阶段 6：提取共享逻辑（6 小时）
26. 识别组件之间重复的逻辑
27. 创建自定义 hooks：
    - \`useAuth\`
    - \`useFetch\`
    - \`useLocalStorage\`
    - \`useDebounce\`
28. 将组件重构为使用自定义 hooks
29. 独立测试自定义 hooks

### 阶段 7：性能优化（4 小时）
30. 在需要的地方添加 \`React.memo\`
31. 使用 \`useCallback\` 优化
32. 使用 \`useMemo\` 优化
33. 分析并修复性能回退

### 阶段 8：收尾与文档（2 小时）
34. 移除未使用的 class 组件工具
35. 更新文档
36. 更新编码规范
37. 为团队编写迁移指南

**预估时间**：5 天（39 小时）
**需要修改的文件**：46 个组件
**风险等级**：中

**迁移顺序**：
1. 叶子组件（无依赖）
2. 中层组件
3. 顶层容器组件
4. \`App.jsx\`（最后）

**测试策略**：
- 每个组件的单元测试
- 用户流程的集成测试
- 视觉回归测试
- 性能基准测试

**成功指标**：
- 所有测试通过
- 没有视觉回归
- 性能保持或提升
- 打包体积没有明显增加

继续吗？（yes/no/modify）
\`\`\`

## 示例 4：安全实现

\`\`\`
用户：/plan 为我们的 Web 应用实现完整安全方案

Claude：我来制定一份全面的安全实施计划。

## Web 应用安全实施计划

### 阶段 1：安全审计（第 1 天）
1. 运行自动化安全扫描器（npm audit、Snyk）
2. 检查依赖中的漏洞
3. 核对 OWASP Top 10 合规性
4. 审查认证流程
5. 审查数据处理方式
6. 记录当前的安全缺口

### 阶段 2：认证加固（第 2-3 天）
7. 实现强密码要求
8. 添加密码强度检测器
9. 对登录接口实施限流
10. 在多次失败后锁定账户
11. 实现 2FA（TOTP）
12. 改进会话管理
13. 实现安全的密码重置流程

### 阶段 3：授权与访问控制（第 3-4 天）
14. 实现 RBAC（基于角色的访问控制）
15. 为所有端点添加权限检查
16. 实现最小权限原则
17. 为敏感操作添加审计日志
18. 实现资源级权限

### 阶段 4：数据保护（第 4-5 天）
19. 对敏感字段实施静态加密
20. 确保所有通信都使用 TLS/SSL
21. 实现安全的会话存储
22. 在日志中对 PII 数据做脱敏
23. 实现数据保留策略
24. 添加安全的文件上传处理

### 阶段 5：输入验证与清洗（第 5-6 天）
25. 为所有端点实现输入校验
26. 添加 XSS 防护（Content Security Policy）
27. 实现 SQL 注入防护（参数化查询）
28. 添加 CSRF 防护
29. 实现请求大小限制
30. 添加文件上传类型校验

### 阶段 6：安全头与配置（第 6 天）
31. 添加安全响应头：
    - Strict-Transport-Security
    - X-Content-Type-Options
    - X-Frame-Options
    - X-XSS-Protection
    - Content-Security-Policy
32. 正确配置 CORS
33. 禁用不必要的 HTTP 方法
34. 移除服务器版本头

### 阶段 7：监控与日志（第 7 天）
35. 实现安全事件日志
36. 添加异常检测
37. 搭建入侵检测
38. 实现实时告警
39. 创建安全仪表盘

### 阶段 8：测试与文档（第 8-9 天）
40. 执行渗透测试
41. 运行安全扫描器
42. 测试所有安全功能
43. 编写安全文档
44. 培训团队的安全实践
45. 编写事件响应计划

### 阶段 9：合规与政策（第 10 天）
46. 检查 GDPR 合规性
47. 创建隐私政策
48. 实现数据主体权利支持
49. 添加 cookie 同意机制
50. 编写安全政策文档

**预估时间**：10 天
**风险等级**：严重
**优先级**：高

**安全改进摘要**：
- 认证：7 项增强
- 授权：5 项增强
- 数据保护：6 项增强
- 输入校验：6 项增强
- 基础设施：9 项增强
- 监控：5 项增强

**合规性**：OWASP Top 10、GDPR

**成功标准**：
- 零严重漏洞
- 所有 OWASP Top 10 风险都得到缓解
- 安全评分高于 90/100
- 所有渗透测试问题都已解决

继续吗？（yes/no/modify）
\`\`\`

## 示例 5：性能优化

\`\`\`
用户：/plan 优化我们这个很慢的电商网站

Claude：我来制定一份完整的性能优化计划。

## 电商网站性能优化计划

### 阶段 1：性能审计（4 小时）
1. 运行 Lighthouse 审计
2. 分析 Chrome DevTools 性能剖析结果
3. 测量 Core Web Vitals：
   - LCP（Largest Contentful Paint）
   - FID（First Input Delay）
   - CLS（Cumulative Layout Shift）
4. 找出性能瓶颈
5. 创建基线性能指标

**当前指标**：
- LCP：4.2s（目标：<2.5s）
- FID：280ms（目标：<100ms）
- CLS：0.25（目标：<0.1）
- 页面加载：8.3s（目标：<3s）

### 阶段 2：图片优化（6 小时）
6. 将图片转换为 WebP 格式
7. 实现响应式图片
8. 为图片添加懒加载
9. 优化图片大小（压缩）
10. 为图片接入 CDN
11. 添加图片占位符

**预期影响**：加载时间减少 40%

### 阶段 3：代码拆分与懒加载（8 小时）
12. 实现基于路由的代码拆分
13. 懒加载非关键组件
14. 拆分第三方依赖包
15. 优化 chunk 大小
16. 实现动态导入
17. 为关键资源添加预加载

**预期影响**：初始 bundle 体积减少 30%

### 阶段 4：缓存策略（6 小时）
18. 实现浏览器缓存（Cache-Control）
19. 为离线支持添加 service worker
20. 实现 API 响应缓存
21. 为数据库查询添加 Redis 缓存
22. 实现 stale-while-revalidate
23. 配置 CDN 缓存

**预期影响**：API 响应时间减少 50%

### 阶段 5：数据库优化（8 小时）
24. 添加数据库索引
25. 优化慢查询（>100ms）
26. 实现查询结果缓存
27. 添加连接池
28. 在合适地方做反规范化
29. 实现数据库只读副本

**预期影响**：数据库查询时间减少 60%

### 阶段 6：前端优化（10 小时）
30. 最小化并压缩 JavaScript
31. 最小化并压缩 CSS
32. 移除未使用的 CSS（PurgeCSS）
33. 实现关键 CSS
34. 延迟加载非关键 JavaScript
35. 减少 DOM 规模
36. 优化 React 渲染（\`memo\`、\`useMemo\`）
37. 为长列表实现虚拟滚动

**预期影响**：JavaScript 执行时间减少 35%

### 阶段 7：网络优化（4 小时）
38. 启用 HTTP/2
39. 实现资源提示（preconnect、prefetch）
40. 减少 HTTP 请求数量
41. 启用 Brotli 压缩
42. 优化第三方脚本

**预期影响**：网络耗时减少 25%

### 阶段 8：监控与测试（4 小时）
43. 搭建性能监控（Datadog/New Relic）
44. 添加真实用户监控（RUM）
45. 制定性能预算
46. 搭建自动化 Lighthouse CI
47. 在真实设备上测试

**预估时间**：50 小时（2 周）

**目标指标**（90 分位）：
- LCP：<2.0s（从 4.2s 降低）✅
- FID：<50ms（从 280ms 降低）✅
- CLS：<0.05（从 0.25 降低）✅
- 页面加载：<2.5s（从 8.3s 降低）✅

**预期收入影响**：
- 每快 100ms，转化率提升 1%
- 目标：缩短 5.8s，约带来 58% 的转化率提升
- 预估额外收入：显著

**优先级顺序**：
1. 图片优化（快速收益）
2. 代码拆分（高影响）
3. 缓存（高影响）
4. 数据库优化（关键）
5. 前端优化（打磨）

是否按此计划继续？（yes/no/modify）
\`\`\`

## 关键要点

### 计划模式的优势

1. **清晰**：开始前就有明确路线图
2. **可估算**：能给出时间和工作量预估
3. **风险评估**：能尽早发现潜在问题
4. **优先级排序**：任务按合理顺序推进
5. **可审批**：执行前先审阅并确认
6. **可调整**：根据反馈及时修改计划

### 什么时候使用计划模式

✅ **建议始终使用于**：
- 多日项目
- 团队协作
- 关键系统变更
- 学习新概念
- 复杂重构

❌ **不建议使用于**：
- 修 bug
- 小改动
- 简单查询
- 快速实验

### 最佳实践

1. **审批前仔细审查** 计划
2. **发现问题就修改** 计划
3. **把复杂任务拆细**
4. **给出现实的时间估算**
5. **包含回滚策略**
6. **写明成功标准**
7. **为每个阶段安排测试**
`,
      },
    ],
  },
  {
    id: "cli",
    title: "10",
    subtitle: "CLI 参考",
    icon: "terminal",
    color: "#34d399",
    description: "完整的命令行接口参考，所有参数、标志和使用场景",
    files: [
      {
        title: "快速入门",
        slug: "README",
        content: `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../resources/logos/claude-howto-logo-dark.svg">
  <img alt="Claude How To" src="../resources/logos/claude-howto-logo.svg">
</picture>

# CLI 参考

## 概览

Claude Code 的 CLI（命令行接口）是与 Claude Code 交互的主要方式。它提供了强大的参数和命令，用于执行查询、管理会话、配置模型，并把 Claude 集成进你的开发工作流。

## 架构

\`\`\`mermaid
graph TD
    A["用户终端"] -->|"claude [options] [query]"| B["Claude Code CLI"]
    B -->|Interactive| C["REPL 模式"]
    B -->|"--print"| D["打印模式（SDK）"]
    B -->|"--resume"| E["恢复会话"]
    C -->|Conversation| F["Claude API"]
    D -->|Single Query| F
    E -->|Load Context| F
    F -->|Response| G["输出"]
    G -->|text/json/stream-json| H["终端 / 管道"]
\`\`\`

## CLI 命令

| 命令 | 说明 | 示例 |
|---------|-------------|---------|
| \`claude\` | 启动交互式 REPL | \`claude\` |
| \`claude "query"\` | 带初始提示启动 REPL | \`claude "解释这个项目"\` |
| \`claude -p "query"\` | 打印模式，查询后退出 | \`claude -p "解释这个函数"\` |
| \`cat file \\| claude -p "query"\` | 处理通过管道传入的内容 | \`cat logs.txt \\| claude -p "解释这些日志"\` |
| \`claude -c\` | 继续最近一次会话 | \`claude -c\` |
| \`claude -c -p "query"\` | 在打印模式下继续会话 | \`claude -c -p "检查类型错误"\` |
| \`claude -r "<session>" "query"\` | 通过 ID 或名称恢复会话 | \`claude -r "auth-refactor" "完成这个 PR"\` |
| \`claude update\` | 更新到最新版本 | \`claude update\` |
| \`claude mcp\` | 配置 MCP servers | 见 [MCP 文档](../05-mcp/README.md) |
| \`claude mcp serve\` | 将 Claude Code 作为 MCP server 运行 | \`claude mcp serve\` |
| \`claude agents\` | 列出所有已配置的 subagents | \`claude agents\` |
| \`claude auto-mode defaults\` | 以 JSON 打印 auto mode 默认规则 | \`claude auto-mode defaults\` |
| \`claude remote-control\` | 启动远程控制服务 | \`claude remote-control\` |
| \`claude plugin\` | 管理插件（安装、启用、禁用） | \`claude plugin install my-plugin\` |
| \`claude auth login\` | 登录（支持 \`--email\`、\`--sso\`） | \`claude auth login --email user@example.com\` |
| \`claude auth logout\` | 注销当前账号 | \`claude auth logout\` |
| \`claude auth status\` | 检查登录状态（已登录返回 0，否则返回 1） | \`claude auth status\` |

## 核心标志

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`-p, --print\` | 不进入交互式模式，直接输出结果 | \`claude -p "query"\` |
| \`-c, --continue\` | 加载最近一次会话 | \`claude --continue\` |
| \`-r, --resume\` | 按 ID 或名称恢复指定会话 | \`claude --resume auth-refactor\` |
| \`-v, --version\` | 输出版本号 | \`claude -v\` |
| \`-w, --worktree\` | 在隔离的 git worktree 中启动 | \`claude -w\` |
| \`-n, --name\` | 设置会话显示名称 | \`claude -n "auth-refactor"\` |
| \`--from-pr <number>\` | 恢复与 GitHub PR 关联的会话 | \`claude --from-pr 42\` |
| \`--remote "task"\` | 在 claude.ai 上创建 web session | \`claude --remote "implement API"\` |
| \`--remote-control, --rc\` | 使用 Remote Control 进入交互式会话 | \`claude --rc\` |
| \`--teleport\` | 将 web session 恢复到本地 | \`claude --teleport\` |
| \`--teammate-mode\` | agent team 显示模式 | \`claude --teammate-mode tmux\` |
| \`--bare\` | 极简模式，跳过 hooks、skills、plugins、MCP、自动记忆和 \`CLAUDE.md\` | \`claude --bare\` |
| \`--enable-auto-mode\` | 解锁 auto permission mode | \`claude --enable-auto-mode\` |
| \`--channels\` | 订阅 MCP channel 插件 | \`claude --channels discord,telegram\` |
| \`--chrome\` / \`--no-chrome\` | 启用 / 禁用 Chrome 浏览器集成 | \`claude --chrome\` |
| \`--effort\` | 设置推理强度 | \`claude --effort high\` |
| \`--init\` / \`--init-only\` | 运行初始化 hooks | \`claude --init\` |
| \`--maintenance\` | 运行维护 hooks 后退出 | \`claude --maintenance\` |
| \`--disable-slash-commands\` | 禁用所有 skills 和 slash commands | \`claude --disable-slash-commands\` |
| \`--no-session-persistence\` | 禁用会话保存（打印模式） | \`claude -p --no-session-persistence "query"\` |

### 交互模式 vs 打印模式

\`\`\`mermaid
graph LR
    A["claude"] -->|默认| B["交互式 REPL"]
    A -->|"-p 参数"| C["打印模式"]
    B -->|特性| D["多轮对话<br>Tab 补全<br>历史记录<br>Slash commands"]
    C -->|特性| E["单次查询<br>可脚本化<br>可管道化<br>JSON 输出"]
\`\`\`

**交互模式**（默认）：
\`\`\`bash
# 启动交互式会话
claude

# 带初始提示启动
claude "解释这个认证流程"
\`\`\`

**打印模式**（非交互式）：
\`\`\`bash
# 单次查询后退出
claude -p "这个函数做什么？"

# 处理文件内容
cat error.log | claude -p "解释这个错误"

# 与其他工具串联
claude -p "列出待办事项" | grep "URGENT"
\`\`\`

## 模型与配置

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--model\` | 设置模型（sonnet、opus、haiku，或完整模型名） | \`claude --model opus\` |
| \`--fallback-model\` | 当前模型负载过高时自动切换的后备模型 | \`claude -p --fallback-model sonnet "query"\` |
| \`--agent\` | 为当前会话指定 agent | \`claude --agent my-custom-agent\` |
| \`--agents\` | 通过 JSON 定义自定义 subagents | 见 [Agents Configuration](#subagents-配置) |
| \`--effort\` | 设置推理级别（low、medium、high、max） | \`claude --effort high\` |

### 模型选择示例

\`\`\`bash
# 复杂任务使用 Opus 4.6
claude --model opus "设计一个缓存策略"

# 快速任务使用 Haiku 4.5
claude --model haiku -p "格式化这个 JSON"

# 使用完整模型名
claude --model claude-sonnet-4-6-20250929 "审查这段代码"

# 带后备模型以提升稳定性
claude -p --model opus --fallback-model sonnet "分析架构"

# 使用 opusplan（Opus 负责规划，Sonnet 负责执行）
claude --model opusplan "设计并实现缓存层"
\`\`\`

## 系统提示词自定义

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--system-prompt\` | 替换整段默认系统提示词 | \`claude --system-prompt "You are a Python expert"\` |
| \`--system-prompt-file\` | 从文件加载提示词（仅打印模式） | \`claude -p --system-prompt-file ./prompt.txt "query"\` |
| \`--append-system-prompt\` | 在默认提示词后追加内容 | \`claude --append-system-prompt "Always use TypeScript"\` |

### 系统提示词示例

\`\`\`bash
# 完整自定义人格
claude --system-prompt "你是一名资深安全工程师，重点关注漏洞。"

# 追加特定指令
claude --append-system-prompt "始终在代码示例中包含单元测试"

# 从文件加载复杂提示词
claude -p --system-prompt-file ./prompts/code-reviewer.txt "review main.py"
\`\`\`

### 系统提示词参数对比

| 参数 | 行为 | 交互模式 | 打印模式 |
|------|----------|-------------|-------|
| \`--system-prompt\` | 替换整个默认系统提示词 | ✅ | ✅ |
| \`--system-prompt-file\` | 用文件中的提示词替换 | ❌ | ✅ |
| \`--append-system-prompt\` | 追加到默认系统提示词后 | ✅ | ✅ |

**仅在打印模式中使用 \`--system-prompt-file\`。交互模式请使用 \`--system-prompt\` 或 \`--append-system-prompt\`。**

## 工具与权限管理

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--tools\` | 限制可用的内置工具 | \`claude -p --tools "Bash,Edit,Read" "query"\` |
| \`--allowedTools\` | 无需提示即可执行的工具 | \`"Bash(git log:*)" "Read"\` |
| \`--disallowedTools\` | 从上下文中移除的工具 | \`"Bash(rm:*)" "Edit"\` |
| \`--dangerously-skip-permissions\` | 跳过所有权限提示 | \`claude --dangerously-skip-permissions\` |
| \`--permission-mode\` | 以指定权限模式启动 | \`claude --permission-mode auto\` |
| \`--permission-prompt-tool\` | 用于权限处理的 MCP tool | \`claude -p --permission-prompt-tool mcp_auth "query"\` |
| \`--enable-auto-mode\` | 解锁 auto permission mode | \`claude --enable-auto-mode\` |

### 权限示例

\`\`\`bash
# 代码审查只读模式
claude --permission-mode plan "审查这个代码库"

# 只允许安全工具
claude --tools "Read,Grep,Glob" -p "找出所有 TODO 注释"

# 允许特定 git 命令无需提示
claude --allowedTools "Bash(git status:*)" "Bash(git log:*)"

# 阻止危险操作
claude --disallowedTools "Bash(rm -rf:*)" "Bash(git push --force:*)"
\`\`\`

## 输出与格式

| 参数 | 说明 | 选项 | 示例 |
|------|-------------|---------|---------|
| \`--output-format\` | 指定输出格式（打印模式） | \`text\`、\`json\`、\`stream-json\` | \`claude -p --output-format json "query"\` |
| \`--input-format\` | 指定输入格式（打印模式） | \`text\`、\`stream-json\` | \`claude -p --input-format stream-json\` |
| \`--verbose\` | 启用详细日志 |  | \`claude --verbose\` |
| \`--include-partial-messages\` | 包含流式事件 | 需要 \`stream-json\` | \`claude -p --output-format stream-json --include-partial-messages "query"\` |
| \`--json-schema\` | 获取符合 schema 的 JSON 输出 |  | \`claude -p --json-schema '{"type":"object"}' "query"\` |
| \`--max-budget-usd\` | 打印模式最大花费 |  | \`claude -p --max-budget-usd 5.00 "query"\` |

### 输出格式示例

\`\`\`bash
# 纯文本（默认）
claude -p "解释这段代码"

# 供程序使用的 JSON
claude -p --output-format json "列出 main.py 中的所有函数"

# 用于实时处理的流式 JSON
claude -p --output-format stream-json "生成一份长报告"

# 使用 schema 验证的结构化输出
claude -p --json-schema '{"type":"object","properties":{"bugs":{"type":"array"}}}' \\
  "找出这段代码中的 bug，并以 JSON 返回"
\`\`\`

## 工作区与目录

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--working-directory\` | 设置工作目录 | \`claude --working-directory /path/to/project\` |
| \`--add-dir\` | 追加额外工作目录 | \`claude --add-dir /path/to/other/project\` |

### 多目录示例

\`\`\`bash
# 在多个项目目录中协作
claude --working-directory ~/projects/app --add-dir ~/projects/shared

# 加载自定义设置
claude --working-directory ./backend --add-dir ./frontend
\`\`\`

## MCP 配置

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--mcp-config\` | 从文件加载 MCP 配置 | \`claude --mcp-config ./mcp.json\` |
| \`--mcp\` | 启用 / 配置 MCP 服务 | \`claude --mcp github\` |
| \`--mcp-list\` | 列出可用 MCP 配置 | \`claude --mcp-list\` |

### MCP 示例

\`\`\`bash
# 加载 GitHub MCP server
claude --mcp-config ./configs/github-mcp.json

# 严格模式，只允许指定的 server
claude --mcp-config ./configs/strict-mcp.json --mcp github
\`\`\`

## 会话管理

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--session\` | 指定会话名称 | \`claude --session feature-auth\` |
| \`--new-session\` | 强制开启新会话 | \`claude --new-session\` |
| \`--resume-last\` | 恢复最近一次会话 | \`claude --resume-last\` |
| \`--fork-session\` | 从当前会话分叉 | \`claude --fork-session\` |

### 会话示例

\`\`\`bash
# 继续上一次对话
claude --continue

# 恢复命名会话
claude --resume feature-auth

# 为实验分叉会话
claude --fork-session

# 指定会话 ID
claude --resume 123456789
\`\`\`

### 会话分叉

\`\`\`bash
# 分叉会话尝试不同方案
claude --fork-session "尝试另一种实现"

# 带自定义消息分叉
claude --fork-session --session "experiment-a"
\`\`\`

## 高级特性

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--disable-auto-checkpoints\` | 禁用自动 checkpoint | \`claude --disable-auto-checkpoints\` |
| \`--enable-auto-checkpoints\` | 启用自动 checkpoint | \`claude --enable-auto-checkpoints\` |
| \`--interactive\` | 强制交互模式 | \`claude --interactive\` |
| \`--dry-run\` | 仅模拟执行 | \`claude --dry-run "review code"\` |
| \`--unsafe\` | 允许更多自动化操作 | \`claude --unsafe\` |

### 高级示例

\`\`\`bash
# 限制自主操作
claude --permission-mode plan --model opus "设计并实现认证系统"

# 调试 API 调用
claude --verbose -p "diagnose this issue"

# 启用 IDE 集成
claude --ide "review this diff"
\`\`\`

<a id="agents-configuration"></a>
## Subagents 配置

| 参数 | 说明 | 示例 |
|------|-------------|---------|
| \`--agents\` | 通过 JSON 定义自定义 subagents | \`claude --agents ./agents.json\` |
| \`--agent\` | 指定当前会话使用的 agent | \`claude --agent reviewer\` |

### Subagents JSON 格式

\`\`\`json
{
  "agent-name": {
    "description": "Required: when to invoke this agent",
    "prompt": "Required: system prompt for the agent",
    "tools": ["Optional", "array", "of", "tools"],
    "model": "optional: sonnet|opus|haiku"
  }
}
\`\`\`

**必填字段：**
- \`description\` - 何时使用这个 agent 的自然语言说明
- \`prompt\` - 定义 agent 角色和行为的系统提示词

**可选字段：**
- \`tools\` - 可用工具数组（如果省略则继承全部工具）
  - 格式：\`["Read", "Grep", "Glob", "Bash"]\`
- \`model\` - 使用的模型：\`sonnet\`、\`opus\` 或 \`haiku\`

### 完整 Agents 示例

\`\`\`json
{
  "code-reviewer": {
    "description": "Expert code reviewer. Use proactively after code changes.",
    "prompt": "You are a senior code reviewer. Focus on code quality, security, and best practices.",
    "tools": ["Read", "Grep", "Glob", "Bash"],
    "model": "sonnet"
  },
  "debugger": {
    "description": "Debugging specialist for errors and test failures.",
    "prompt": "You are an expert debugger. Analyze errors, identify root causes, and provide fixes.",
    "tools": ["Read", "Edit", "Bash", "Grep"],
    "model": "opus"
  },
  "documenter": {
    "description": "Documentation specialist for generating guides.",
    "prompt": "You are a technical writer. Create clear, comprehensive documentation.",
    "tools": ["Read", "Write"],
    "model": "haiku"
  }
}
\`\`\`

### Agents 命令示例

\`\`\`bash
# 直接定义自定义 agent
claude --agents '{
  "security-auditor": {
    "description": "Security specialist for vulnerability analysis",
    "prompt": "You are a security expert. Find vulnerabilities and suggest fixes.",
    "tools": ["Read", "Grep", "Glob"],
    "model": "opus"
  }
}' "audit this codebase for security issues"

# 从文件加载 agents
claude --agents ./configs/agents.json

# 与其他参数组合
claude --agents ./configs/agents.json --model opus
\`\`\`

### Subagent 优先级

当同时存在多种 agent 定义时，加载优先级如下：
1. **CLI 定义**（\`--agents\` 参数）- 当前会话专用
2. **用户级**（\`~/.claude/agents/\`）- 所有项目可用
3. **项目级**（\`.claude/agents/\`）- 当前项目可用

命令行定义的 agents 会覆盖本次会话里的用户级和项目级 agents。

## 高价值使用场景

### 1. CI/CD 集成

\`\`\`bash
claude -p --output-format json "run tests and summarize failures"
\`\`\`

### 2. 管道式脚本处理

\`\`\`bash
# 分析错误日志
cat error.log | claude -p "解释这些错误并给出修复建议"

# 查找访问日志中的模式
cat access.log | claude -p "找出异常流量"

# 分析 git 历史
git log --oneline -20 | claude -p "总结最近的开发方向"

# 审查某个文件
claude -p "review src/app.ts and suggest improvements"

# 生成文档
claude -p "根据 README 生成 API 文档"

# 查找 TODO 并排优先级
rg -n "TODO|FIXME" . | claude -p "按优先级分类这些待办"
\`\`\`

### 3. 多会话工作流

\`\`\`bash
# 启动特性分支会话
claude --session feature-auth

# 之后继续该会话
claude --resume feature-auth

# 分叉尝试另一种方案
claude --fork-session

# 在不同特性会话之间切换
claude --resume feature-auth
claude --resume feature-payment
\`\`\`

### 4. 自定义 agent 配置

\`\`\`bash
# 将 agents 配置保存到文件
cat > agents.json <<'JSON'
{
  "agents": [
    {"name":"reviewer","description":"review code"},
    {"name":"tester","description":"write tests"}
  ]
}
JSON

# 在会话中使用这些 agent
claude --agents ./agents.json --agent reviewer
\`\`\`

### 5. 批处理

\`\`\`bash
# 处理多个文件
find src -name "*.ts" | xargs -I{} claude -p "review {}"

# 批量代码审查
claude -p "review all changes in this branch"

# 为所有模块生成测试
claude -p "generate tests for the modified modules"
\`\`\`

### 6. 安全敏感开发

\`\`\`bash
# 只读安全审计
claude --permission-mode plan -p "audit this repository"

# 阻止危险命令
claude --disallowedTools "Bash(rm -rf:*)" "Bash(git push --force:*)"

# 限制自动化
claude --tools "Read,Grep,Glob" -p "inspect the codebase"
\`\`\`

### 7. JSON API 集成

\`\`\`bash
# 获取结构化分析结果
claude -p --output-format json "analyze this code and return findings"

# 配合 jq 处理
claude -p --output-format json "list functions" | jq '.functions[]'

# 在脚本中使用
result=$(claude -p --output-format json "summarize changes")
\`\`\`

### jq 解析示例

\`\`\`bash
# 提取特定字段
claude -p --output-format json "analyze repo" | jq '.summary'

# 过滤数组元素
claude -p --output-format json "find bugs" | jq '.bugs[] | select(.severity=="high")'

# 提取多个字段
claude -p --output-format json "analyze" | jq '{summary, risk, recommendations}'

# 转成 CSV
claude -p --output-format json "list files" | jq -r '.files[] | [.name, .size] | @csv'

# 条件处理
claude -p --output-format json "check status" | jq 'if .ok then "pass" else "fail" end'

# 提取嵌套值
claude -p --output-format json "inspect" | jq '.details.metrics.coverage'

# 处理整个数组
claude -p --output-format json "find todos" | jq '.todos | length'

# 转换输出
claude -p --output-format json "review" | jq '{issues: [.issues[] | {file, line, message}]}'
\`\`\`

## 模型

### 模型选择

\`\`\`bash
# 使用短名称
claude --model sonnet
claude --model opus
claude --model haiku

# 使用 opusplan 别名（Opus 负责规划，Sonnet 负责执行）
claude --model opusplan "design and implement the caching layer"

# 会话中切换快速模式
claude --model haiku --effort low
\`\`\`

### Effort 级别（Opus 4.6）

\`\`\`bash
# 通过 CLI 参数设置 effort
claude --model opus --effort high "design the architecture"

# 通过 slash command 设置 effort
/effort max

# 通过环境变量设置 effort
CLAUDE_EFFORT=medium claude --model opus
\`\`\`

## 常用环境变量

| 环境变量 | 说明 |
|----------|------|
| \`ANTHROPIC_API_KEY\` | API key |
| \`CLAUDE_MODEL\` | 默认模型 |
| \`CLAUDE_EFFORT\` | 默认推理强度 |
| \`CLAUDE_WORKING_DIRECTORY\` | 默认工作目录 |
| \`CLAUDE_OUTPUT_FORMAT\` | 默认输出格式 |
| \`CLAUDE_MCP_CONFIG\` | 默认 MCP 配置 |

## 快速参考

### 最常用命令

\`\`\`bash
# 交互式会话
claude

# 快速提问
claude -p "explain this repo"

# 继续上次对话
claude -c

# 处理某个文件
claude -p "review README.md"

# 为脚本输出 JSON
claude -p --output-format json "list all classes"
\`\`\`

### 参数组合

\`\`\`bash
# 只读审查
claude --permission-mode plan -p "review this codebase"

# 高级模型 + JSON 输出
claude --model opus -p --output-format json "analyze architecture"

# 自定义工作目录 + MCP
claude --working-directory ./backend --mcp-config ./mcp.json
\`\`\`

## 故障排查

### 找不到命令

- 确认 \`claude\` 已安装并在 \`PATH\` 中
- 重新打开终端
- 检查是否需要重新登录或更新版本

### API Key 问题

- 检查 \`ANTHROPIC_API_KEY\`
- 确认 key 未过期
- 检查网络是否可访问 API

### 找不到会话

- 确认会话名称或 ID 正确
- 先运行 \`claude --list-sessions\`（如果你的版本支持）
- 检查当前账号是否一致

### 输出格式问题

- 使用 \`--output-format json\` 时确保输出可被解析
- 如果是流式输出，加入 \`--include-partial-messages\`

### 权限被拒绝

- 检查 \`--permission-mode\`
- 检查 \`--allowedTools\` 和 \`--disallowedTools\`
- 如有必要，明确允许所需工具

## 更多资源

- [根目录中文指南](../README.md)
- [Slash Commands 中文参考](../01-slash-commands/README.md)
- [MCP 文档](../05-mcp/README.md)
- [Claude Code 官方 CLI 文档](https://code.claude.com/docs/en/cli-reference)
`,
      },
    ],
  },
];

export function parseHash(hash: string): { moduleId: string; slug: string } | null {
  if (!hash || hash === "#") return { moduleId: docsModules[0].id, slug: docsModules[0].files[0].slug };
  const parts = hash.replace("#", "").split("/");
  if (parts.length >= 2) return { moduleId: parts[0], slug: parts[1] };
  if (parts.length === 1 && parts[0]) return { moduleId: parts[0], slug: docsModules[0].files[0].slug };
  return null;
}

export function buildHash(moduleId: string, slug: string): string {
  return `#${moduleId}/${slug}`;
}
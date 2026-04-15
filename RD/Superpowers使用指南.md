# Superpowers 使用指南

## Superpowers 是什么

Superpowers 是一套完整的 AI 驱动软件开发工作流程，基于一组可组合的 "Skills"（技能）和初始指令，让你的编程智能体能够遵循最佳实践。

**核心理念**：当你要构建某个功能时，AI 不会直接跳进去写代码，而是会先退一步，问你真正想做什么。

## 工作流程

### 1. Brainstorming 头脑风暴
- 苏格拉底式提问，细化需求
- 分块展示设计方案，供你审阅
- 探索多个可行方案

### 2. Git Worktrees 隔离开发
- 在新分支上创建隔离的工作区
- 运行项目初始化
- 验证干净的测试基准

### 3. Writing Plans 制定计划
- 将工作拆解为可执行的小任务（每个 2-5 分钟）
- 每个任务包含精确的文件路径
- 明确的验证步骤

### 4. Executing Plans / Subagent 执行计划
- 启动子智能体驱动开发流程
- 每个任务经过两阶段审查（规范符合度 → 代码质量）
- 可在检查点暂停，等待人工确认

### 5. Test-Driven Development 测试驱动开发
- 强制执行 RED-GREEN-REFACTOR 循环：
  - **RED** - 先写一个会失败的测试
  - **GREEN** - 写最小代码让它通过
  - **REFACTOR** - 重构优化
- 删除测试写在代码之前的代码

### 6. Code Review 代码审查
- 任务间进行代码审查
- 对照计划检查是否符合
- 按严重程度报告问题
- 严重问题阻断进度

### 7. Finishing 分支完成
- 验证所有测试通过
- 提供选项：合并 / 创建 PR / 保留 / 丢弃
- 清理工作区

---

## 安装方法

### Claude Code（官方市场）

```bash
/plugin install superpowers@claude-plugins-official
```

### Claude Code（手动安装）

```bash
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

### Cursor

在 Agent 聊天中安装：
```text
/add-plugin superpowers
```

或搜索插件市场中的 "superpowers"。

### 验证安装

在新会话中询问触发技能的内容（如 "帮我计划这个功能" 或 "调试这个问题"），智能体应自动调用相关技能。

---

## 核心哲学

| 原则 | 说明 |
|------|------|
| **TDD** | 先写测试，永远优先 |
| **系统化 > 临时方案** | 流程优于猜测 |
| **简化** | 简单性是主要目标 |
| **证据 > 声明** | 验证后再宣布成功 |

---

## Skills 库

### 测试
- **test-driven-development** - RED-GREEN-REFACTOR 循环

### 调试
- **systematic-debugging** - 4 阶段根源分析
- **verification-before-completion** - 确保真正修复

### 协作
- **brainstorming** - 苏格拉底式设计完善
- **writing-plans** - 详细实施计划
- **executing-plans** - 带检查点的批量执行
- **dispatching-parallel-agents** - 并发子智能体工作流
- **requesting-code-review** - 审查前检查清单
- **receiving-code-review** - 响应反馈
- **using-git-worktrees** - 并行开发分支
- **finishing-a-development-branch** - 合并/PR 决策工作流
- **subagent-driven-development** - 快速迭代

### 元
- **writing-skills** - 创建新技能
- **using-superpowers** - 技能系统介绍

---

## 关键原则

1. **AI 在写代码前会先检查相关技能** - 强制工作流，不是建议
2. **每个任务都是独立的** - 2-5 分钟粒度，精确文件路径和验证步骤
3. **人类必须审阅** - 提交 PR 前必须展示完整差异并获得批准
4. **评估驱动** - 技能修改需要展示前后对比评估结果

---

更多信息请访问：[Superpowers 官方文档](https://github.com/obra/superpowers)

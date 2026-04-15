"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";

const chapters = [
  {
    id: "intro",
    title: "介绍",
    content: `## Claude Code 是什么

Claude Code 是 Anthropic 推出的 AI 编程助手，可以帮助你：

- 理解和分析代码
- 编写和重构代码
- 调试和修复问题
- 解释代码逻辑
- 生成文档

## 为什么使用 Claude Code

相比传统开发方式，Claude Code 可以：

1. **提升开发效率** - 减少重复性工作
2. **降低学习成本** - 快速理解陌生代码
3. **改善代码质量** - 获得专业的优化建议
4. **加速问题排查** - 快速定位问题根源`,
  },
  {
    id: "superpowers",
    title: "Superpowers 头脑风暴",
    content: `## Superpowers 是什么

Superpowers 是 Claude Code 的高级能力模式，专门用于需求分析和方案设计。

## 使用方法

\`\`\`
/superpowers
\`\`\`

然后描述你的需求，AI 会从以下维度进行分析：

- **技术可行性** - 评估需求的技术实现难度
- **架构设计** - 提供架构层面的建议
- **风险评估** - 识别潜在的技术风险
- **方案推荐** - 给出最优方案建议

## 最佳实践

1. 描述需求时尽量详细
2. 明确业务场景和约束
3. 询问多个方案进行对比`,
  },
  {
    id: "make-plan",
    title: "Make-plan 任务计划",
    content: `## Make-plan 是什么

Make-plan 可以将复杂需求自动拆解为可执行的任务计划。

## 使用方法

\`\`\`
/make-plan
\`\`\`

## 功能特点

- **智能拆解** - 自动识别任务依赖关系
- **时间估算** - 给出合理的工期预估
- **优先级排序** - 自动排序任务优先级
- **里程碑设定** - 标记关键节点

## 输出格式

计划会以表格形式展示，包含：

| 任务 | 工期 | 依赖 | 状态 |
|------|------|------|------|`,
  },
  {
    id: "mem",
    title: "Mem 记忆系统",
    content: `## Mem 是什么

Mem 是一个跨会话的记忆系统，让 AI 记住你的偏好和项目上下文。

## 记忆类型

### 用户记忆
记住用户的编码风格、常用工具、偏好设置等。

### 项目记忆
存储项目架构、技术选型、团队规范等。

### 知识沉淀
积累技术方案、最佳实践、常见问题解决方案。

## 使用建议

1. 定期整理和更新记忆
2. 区分不同项目的记忆
3. 善用检索功能查找历史经验`,
  },
  {
    id: "gitnexus",
    title: "GitNexus 代码血缘",
    content: `## GitNexus 是什么

GitNexus 可以分析代码的调用链路和依赖关系。

## 主要功能

### 调用链路分析
追踪函数的完整调用路径，识别调用深度和复杂度。

### 影响范围评估
当修改某个函数时，评估对其他模块的影响。

### 依赖可视化
以图形化方式展示模块间的依赖关系。

## 使用场景

- **代码审查** - 了解改动的影响范围
- **Bug 定位** - 追踪问题的根源
- **代码重构** - 评估重构的风险
- **知识传递** - 快速理解代码结构`,
  },
  {
    id: "skills",
    title: "AI Skills 生态",
    content: `## Skills 是什么

Skills 是针对特定领域的 AI 助手，提供专业的领域知识。

## 推荐 Skills

### ui-ux-pro-max
**场景**: 复杂 SaaS 后台、企业级应用

提供专业的 UI/UX 设计建议，包括：
- 布局结构优化
- 交互模式建议
- 组件选择指导
- 视觉层次建议

### frontend-design
**场景**: 重交互网站、Web 应用

前端设计规范检查，确保：
- 代码规范一致
- 响应式设计正确
- 性能优化到位
- 可访问性合规

### awesome-design
**场景**: 落地页、展示类网站

精选设计参考和灵感：
- 设计趋势分析
- 配色方案推荐
- 布局案例参考
- 动效设计建议`,
  },
];

export default function DocsPage() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentChapter = chapters.find((c) => c.id === activeChapter) || chapters[0];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      {/* Mobile menu button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-24 left-4 z-50 p-2 rounded-lg bg-white/10 border border-white/10 md:hidden"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={`fixed md:sticky top-20 left-0 h-[calc(100vh-5rem)] w-64 bg-[#0a0a0a] border-r border-white/10 p-6 overflow-y-auto z-40 ${
            sidebarOpen ? "block" : "hidden md:block"
          }`}
        >
          <h2 className="text-lg font-semibold mb-6">目录</h2>
          <nav className="space-y-2">
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => {
                  setActiveChapter(chapter.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all text-left ${
                  activeChapter === chapter.id
                    ? "bg-white/10 text-white"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <ChevronRight className="w-4 h-4" />
                {chapter.title}
              </button>
            ))}
          </nav>
        </motion.aside>

        {/* Content */}
        <motion.main
          key={activeChapter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 p-8 md:p-12 min-h-[calc(100vh-5rem)]"
        >
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 gradient-text">
              {currentChapter.title}
            </h1>
            <div className="prose prose-invert prose-zinc max-w-none">
              <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                {currentChapter.content.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) {
                    return (
                      <h2 key={i} className="text-2xl font-semibold mt-8 mb-4 text-white">
                        {line.replace("## ", "")}
                      </h2>
                    );
                  }
                  if (line.startsWith("### ")) {
                    return (
                      <h3 key={i} className="text-xl font-semibold mt-6 mb-3 text-zinc-200">
                        {line.replace("### ", "")}
                      </h3>
                    );
                  }
                  if (line.startsWith("```")) {
                    return null;
                  }
                  if (line.startsWith("| ")) {
                    return (
                      <div key={i} className="my-2 text-zinc-400 font-mono text-sm">
                        {line}
                      </div>
                    );
                  }
                  if (line.startsWith("- ")) {
                    return (
                      <li key={i} className="ml-4 my-1 text-zinc-300">
                        {line.replace("- ", "")}
                      </li>
                    );
                  }
                  if (line.match(/^\d+\. /)) {
                    return (
                      <li key={i} className="ml-4 my-1 text-zinc-300 list-decimal">
                        {line.replace(/^\d+\. /, "")}
                      </li>
                    );
                  }
                  if (line.trim() === "") {
                    return <br key={i} />;
                  }
                  return (
                    <p key={i} className="my-3">
                      {line.split("\`").map((part, j) => {
                        if (j % 2 === 1) {
                          return (
                            <code key={j} className="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300 font-mono text-sm">
                              {part}
                            </code>
                          );
                        }
                        return part;
                      })}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}

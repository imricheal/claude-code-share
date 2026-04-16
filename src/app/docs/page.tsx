"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Menu,
  X,
  Download,
  Settings,
  Puzzle,
  ExternalLink,
  BookOpen,
  Code2,
  Palette,
  Sparkles,
  Bug,
  Layers,
  CheckCircle2,
} from "lucide-react";

/* ============================================================
   文档章节数据
   ============================================================ */
const chapters = [
  // ---- 安装部分 ----
  {
    id: "env-setup",
    title: "环境安装",
    icon: Download,
    color: "#00fff2",
    children: [
      {
        id: "nodejs",
        title: "Node.js 安装",
        content: `## Node.js 安装

Claude Code 基于 Node.js 运行，需要提前安装环境。

### 推荐版本
- **Node.js**: v20.x LTS 或更高
- **npm**: v10.x（随 Node.js 一起安装）

### Windows 安装
1. 前往 [nodejs.org](https://nodejs.org) 下载 LTS 版本
2. 运行安装程序，默认选项即可
3. 打开终端验证：

\`\`\`bash
node --version
npm --version
\`\`\`

### macOS 安装
\`\`\`bash
# 使用 Homebrew
brew install node

# 或使用 nvm 管理多版本
nvm install 20
nvm use 20
\`\`\`

### Linux 安装
\`\`\`bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证
node --version  # 应显示 v20.x.x
\`\`\`

### 其他工具（可选）
| 工具 | 用途 | 安装 |
|------|------|------|
| pnpm | 更快的包管理器 | \`npm install -g pnpm\` |
| nvm | Node 版本管理 | 参考 nvm-sh/nvm |
| fnm | Rust 编写的版本管理 | \`winget install Schniz.fnm\` |`,
      },
      {
        id: "claude-install",
        title: "Claude Code 安装",
        content: `## Claude Code 安装

### 通过 npm 全局安装（推荐）

\`\`\`bash
npm install -g @anthropic/claude-code

# 验证安装
claude --version
\`\`\`

### 通过 Claude CLI 安装

\`\`\`bash
# 使用官方 CLI 工具安装
npx @anthropic/claude-code install

# 或通过 brew 安装（macOS）
brew install claude-code
\`\`\`

### 启动 Claude Code

\`\`\`bash
# 在当前目录启动
claude

# 在指定目录启动
claude /path/to/project

# 查看帮助
claude --help
\`\`\`

### 首次配置

首次启动后会提示：
1. 登录 Anthropic 账号（如需要）
2. 选择默认编辑器（VS Code / JetBrains / vim 等）
3. 设置权限和偏好

### 验证状态

\`\`\`bash
# 检查登录状态
claude auth status

# 测试基本功能
claude "Hello, 请介绍一下你自己"
\`\`\``,
      },
      {
        id: "settings",
        title: "Settings 配置",
        content: `## Settings 配置文件

Claude Code 的行为通过 \`~/.claude/settings.json\` 文件进行配置。

### 配置文件位置

| 平台 | 路径 |
|------|------|
| macOS / Linux | \`~/.claude/settings.json\` |
| Windows | \`C:\\Users\\<用户名>\\.claude\\settings.json\` |

### 核心配置项

\`\`\`json
{
  "model": "claude-opus-4-6",
  "maxTokens": 8192,
  "temperature": 1,
  "permissions": {
    "allow": ["Bash", "Read", "Write", "Edit", "NotebookEdit"],
    "deny": ["Remove"]
  },
  "ui": {
    "theme": "dark",
    "fontSize": 14,
    "fontFamily": "JetBrains Mono"
  }
}
\`\`\`

### 常用配置说明

| 配置项 | 类型 | 说明 |
|--------|------|------|
| \`model\` | string | 使用的大模型（opus / sonnet / haiku） |
| \`maxTokens\` | number | 单次回复最大 token 数 |
| \`temperature\` | number | 生成温度（0-2，越高越随机） |
| \`permissions.allow\` | array | 允许执行的工具列表 |
| \`ui.theme\` | string | 界面主题（dark / light） |

### 项目级配置

在项目根目录创建 \`.claude.json\` 可覆盖全局设置：

\`\`\`json
{
  "model": "claude-sonnet-4-6",
  "permissions": {
    "allow": ["Bash", "Read", "Write", "Edit"]
  }
}
\`\`\`

### 配置验证

\`\`\`bash
# 验证配置文件语法
claude config validate

# 查看当前配置
claude config show
\`\`\``,
      },
    ],
  },

  // ---- Skills 部分 ----
  {
    id: "skills",
    title: "AI Skills",
    icon: Puzzle,
    color: "#ff00ff",
    children: [
      {
        id: "skill-frontend-design",
        title: "Frontend Design",
        content: `## Frontend Design

Anthropic 官方出品的前端设计技能，专注于创建生产级、高颜值的前端界面。

### 基本信息

| 属性 | 值 |
|------|-----|
| 类型 | 官方内置技能 |
| 维护方 | Anthropic |
| GitHub | [anthropic/claude-code](https://github.com/anthropic/claude-code) |
| 触发方式 | 自动激活 / \`/frontend-design\` |

### 核心能力

**设计美学**
- 避免 AI 常见的"丑界面"问题
- 遵循专业设计规范（排版、色彩、间距、层级、动效）
- 支持多种设计风格：极简、复古未来、数字有机、奢华精致等

**技术栈支持**
- HTML / CSS / JavaScript
- Tailwind CSS
- React 组件美化
- Vue / Svelte 等框架

**输出质量**
- 生产级代码，可直接部署
- 响应式布局适配
- 深色模式支持
- WCAG 无障碍基础

### 使用方式

**自动触发**
\`\`\`
帮我用 React + Tailwind 构建一个 Dashboard 页面
\`\`\`

**手动调用**
\`\`\`
/frontend-design 设计一个电商落地页
\`\`\`

### 设计原则

1. **Intentionality** — 每个设计决策都要有意义
2. **Typography First** — 从字体选择开始构建视觉层次
3. **Motion with Purpose** — 动画服务于体验，而非装饰
4. **Accessibility** — 兼顾可访问性标准

### 相关资源

- [Tailwind CSS 文档](https://tailwindcss.com)
- [Google Fonts](https://fonts.google.com)
- [Lucide Icons](https://lucide.dev)
- [Framer Motion](https://www.framer.com/motion/)`,
      },
      {
        id: "skill-awesome-design",
        title: "Awesome Design MD",
        content: `## Awesome Design MD

集成 58+ 顶级大厂官方设计系统的 AI 技能，一键生成符合原厂标准的专业级 UI。

### 基本信息

| 属性 | 值 |
|------|-----|
| 类型 | 社区技能 |
| GitHub | 待补充 |
| 安装命令 | \`/plugin install awesome-design-md\` |

### 核心能力

**海量规范集成**
内置 Apple、Claude、Stripe、Linear 等 58+ 顶级品牌官方设计规范

**一键精准复刻**
无需复杂描述，直接指定大厂名称，即可生成符合原厂标准的专业级 UI

**规范自动输出**
自动生成包含色彩、排版、组件、交互的完整 \`DESIGN.md\` 文档

**代码直出**
完美兼容 Tailwind、React、Vue，输出可直接部署的生产级代码

### 支持的规范（部分）

| 品牌 | 风格特点 |
|------|---------|
| Apple | 简洁、精致、Human Interface Guidelines |
| Stripe | 专业、金融、清晰的数据展示 |
| Linear | 现代、极简、深色模式标杆 |
| Claude | AI 原生、友好、对话式设计 |
| Figma | 协作、设计系统、蓝紫色调 |
| Vercel | 开发者友好、极简、黑白色调 |

### 使用方式

\`\`\`
/awesome-design 使用 Stripe 的设计风格设计支付页面
\`\`\`

### 输出示例

执行后会输出：
- 完整色彩体系（Primary / Secondary / Accent）
- 字体规范（Display / Body / Mono）
- 组件设计（Buttons / Inputs / Cards）
- 交互规范（Hover / Focus / Disabled）
- \`DESIGN.md\` 文档`,
      },
      {
        id: "skill-dev-browser",
        title: "Dev Browser",
        content: `## Dev Browser

基于 Playwright 的浏览器可视化技能，让 AI 真正"看见并操作浏览器"。

### 基本信息

| 属性 | 值 |
|------|-----|
| 类型 | 社区技能 |
| 核心依赖 | Playwright |
| 安装命令 | \`/plugin install dev-browser\` |

### 核心能力

**实时预览**
前端页面截图预览，所见即所得。AI 可以看到实际渲染效果而非代码。

**错误排查**
JS 错误排查、控制台日志分析，快速定位前端问题。

**布局检查**
响应式布局检查（手机 / 平板 / 桌面视图），验证多端兼容性。

**持续调试**
跨轮次保持页面会话，支持持续调试流程。

### 功能列表

| 功能 | 说明 |
|------|------|
| Page Screenshot | 截取当前页面完整截图 |
| DOM Inspection | 获取页面 DOM 结构 |
| Console Logs | 读取浏览器控制台日志 |
| Click Simulation | 模拟用户点击操作 |
| Form Input | 模拟表单输入 |
| Scroll | 模拟页面滚动 |
| Responsive Check | 多视口尺寸测试 |

### 使用方式

\`\`\`
/dev-browser 打开 http://localhost:3000 并截图
\`\`\`

### 典型场景

1. **前端开发调试** — 边开发边看效果
2. **Bug 复现** — 截图记录问题现场
3. **跨浏览器测试** — 验证多浏览器兼容性
4. **自动化测试** — 结合 Playwright 脚本`,
      },
      {
        id: "skill-ui-ux-pro-max",
        title: "UI/UX Pro Max",
        content: `## UI/UX Pro Max

一站式顶级 UI + UX 设计能力天花板，集成设计系统、用户体验、交互逻辑、视觉美感。

### 基本信息

| 属性 | 值 |
|------|-----|
| 类型 | 社区技能（高级版） |
| 官网 | [uupm.cc](https://uupm.cc) |
| GitHub | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| CLI 工具 | \`npm install -g uipro-cli\` |

### 核心能力

**设计系统生成器（v2.0 新增）**
AI 自动分析项目需求，在 5 秒内生成完整的定制化设计系统

**161 行业推理规则**
针对不同行业（Fintech、医疗、电商、SaaS 等）定制设计规则

**67 种 UI 风格**
Glassmorphism、Claymorphism、Neumorphism、Bento Grid、Brutalism 等

**57 种字体搭配**
精选 Google Fonts 字体组合方案

**25 种图表类型**
Dashboard 和数据分析可视化推荐

### 支持的框架

| 类别 | 框架 |
|------|------|
| React 生态 | React、Next.js、shadcn/ui |
| Vue 生态 | Vue、Nuxt.js、Nuxt UI |
| 其他 Web | Svelte、Astro |
| 移动端 | SwiftUI、React Native、Flutter |
| Android | Jetpack Compose |

### 安装方式

\`\`\`bash
# 通过 npm 安装 CLI
npm install -g uipro-cli

# 初始化（选择 AI 助手）
uipro init --ai claude
\`\`\`

### 使用方式

**自动触发**
\`\`\`
帮我设计一个金融 Dashboard 界面
\`\`\`

**生成设计系统**
\`\`\`bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "fintech banking" --design-system -p "MyApp"
\`\`\`

### 典型输出

执行后自动生成：
- 配色方案（Primary / Secondary / CTA / Background）
- 字体选择（Display / Body + Google Fonts 链接）
- 关键动效（阴影、过渡、hover）
- 反模式提示（需要避免的设计）
- Pre-delivery Checklist（交付前检查清单）`,
      },
    ],
  },
];

/* ============================================================
   主组件
   ============================================================ */
export default function DocsPage() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const [activeSection, setActiveSection] = useState(chapters[0].children[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sectionSidebarOpen, setSectionSidebarOpen] = useState(false);

  const currentChapter = chapters.find((c) => c.id === activeChapter);
  const currentSection = currentChapter?.children.find((s) => s.id === activeSection);

  const switchChapter = (chapterId: string) => {
    const chapter = chapters.find((c) => c.id === chapterId);
    if (chapter) {
      setActiveChapter(chapterId);
      setActiveSection(chapter.children[0].id);
    }
    setSidebarOpen(false);
  };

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
        {/* Chapter Sidebar */}
        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={`fixed md:sticky top-20 left-0 h-[calc(100vh-5rem)] w-56 bg-[#0a0a0a] border-r border-white/10 overflow-y-auto z-40 ${
            sidebarOpen ? "block" : "hidden md:block"
          }`}
        >
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-4 h-4" style={{ color: "#666" }} />
              <span className="text-sm font-mono" style={{ color: "#666" }}>文档中心</span>
            </div>
            <nav className="space-y-1">
              {chapters.map((chapter) => {
                const Icon = chapter.icon;
                const isActive = activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    onClick={() => switchChapter(chapter.id)}
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-all text-left"
                    style={{
                      background: isActive ? `${chapter.color}12` : "transparent",
                      color: isActive ? chapter.color : "#888",
                      border: `1px solid ${isActive ? chapter.color + "30" : "transparent"}`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: isActive ? chapter.color : "#555" }} />
                    {chapter.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </motion.aside>

        {/* Section Sidebar */}
        <motion.aside
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="hidden md:block sticky top-20 h-[calc(100vh-5rem)] w-52 bg-[#0a0a0a] border-r border-white/5 overflow-y-auto z-30 flex-shrink-0"
        >
          <div className="p-4">
            <nav className="space-y-0.5">
              {currentChapter?.children.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all text-left font-mono"
                    style={{
                      background: isActive ? `${currentChapter.color}10` : "transparent",
                      color: isActive ? currentChapter.color : "#555",
                    }}
                  >
                    <ChevronRight className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{section.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </motion.aside>

        {/* Mobile Section Sidebar */}
        <div className="md:hidden fixed top-20 right-0 z-40">
          <button
            onClick={() => setSectionSidebarOpen(!sectionSidebarOpen)}
            className="p-2 rounded-lg bg-white/10 border border-white/10 m-2"
          >
            <Menu className="w-4 h-4" />
          </button>
          <AnimatePresence>
            {sectionSidebarOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-14 w-48 bg-[#111] border border-white/10 rounded-lg p-2 shadow-xl"
              >
                {currentChapter?.children.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => { setActiveSection(section.id); setSectionSidebarOpen(false); }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded text-xs text-left font-mono"
                    style={{ color: activeSection === section.id ? currentChapter.color : "#888" }}
                  >
                    <ChevronRight className="w-3 h-3" />
                    {section.title}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content */}
        <motion.main
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 p-8 md:p-12 min-h-[calc(100vh-5rem)]"
        >
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: `${currentChapter?.color}18`, color: currentChapter?.color }}>
                  {currentChapter?.title}
                </span>
              </div>
              <h1 className="text-3xl font-bold font-mono" style={{ color: "#fff" }}>
                {currentSection?.title}
              </h1>
            </div>

            {/* Markdown Content */}
            <div className="text-sm font-mono leading-relaxed" style={{ color: "#999" }}>
              {currentSection?.content.split("\n").map((line, i) => {
                if (line.startsWith("## ")) {
                  return (
                    <h2 key={i} className="text-xl font-semibold mt-10 mb-4 font-mono" style={{ color: "#fff", borderBottom: "1px solid #222", paddingBottom: "8px" }}>
                      {line.replace("## ", "")}
                    </h2>
                  );
                }
                if (line.startsWith("### ")) {
                  return (
                    <h3 key={i} className="text-base font-semibold mt-6 mb-3 font-mono" style={{ color: currentChapter?.color }}>
                      {line.replace("### ", "")}
                    </h3>
                  );
                }
                if (line.startsWith("```")) {
                  return null;
                }
                if (line.startsWith("| ")) {
                  return (
                    <div key={i} className="my-1 font-mono text-xs overflow-x-auto" style={{ color: "#777" }}>
                      {line}
                    </div>
                  );
                }
                if (line.startsWith("- **")) {
                  const match = line.match(/^- \*\*([^*]+)\*\* — (.+)$/);
                  if (match) {
                    return (
                      <div key={i} className="flex gap-2 my-2 ml-4">
                        <span style={{ color: currentChapter?.color }}>•</span>
                        <span style={{ color: "#fff" }}>{match[1]}</span>
                        <span style={{ color: "#666" }}>— {match[2]}</span>
                      </div>
                    );
                  }
                }
                if (line.startsWith("- ")) {
                  return (
                    <li key={i} className="ml-6 my-1 list-disc" style={{ color: "#aaa" }}>
                      {line.replace("- ", "")}
                    </li>
                  );
                }
                if (line.match(/^\d+\. /)) {
                  return (
                    <li key={i} className="ml-6 my-1 list-decimal" style={{ color: "#aaa" }}>
                      {line.replace(/^\d+\. /, "")}
                    </li>
                  );
                }
                if (line.trim() === "") {
                  return <div key={i} className="h-3" />;
                }
                return (
                  <p key={i} className="my-2">
                    {line.split("`").map((part, j) => {
                      if (j % 2 === 1) {
                        return (
                          <code key={j} className="px-1.5 py-0.5 rounded text-sm font-mono" style={{ background: "#1a1a1a", color: currentChapter?.color }}>
                            {part}
                          </code>
                        );
                      }
                      // Handle markdown links
                      const linkMatch = part.match(/^(.+?)\[(.+?)\]\((.+?)\)(.+?)$/);
                      if (linkMatch) {
                        return (
                          <span key={j}>
                            {linkMatch[1]}<a href={linkMatch[3]} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: currentChapter?.color }}>{linkMatch[2]}</a><ExternalLink className="w-3 h-3 inline ml-0.5 mb-0.5" style={{ color: currentChapter?.color }} />{linkMatch[4]}
                          </span>
                        );
                      }
                      return part;
                    })}
                  </p>
                );
              })}
            </div>
          </div>
        </motion.main>
      </div>
    </div>
  );
}

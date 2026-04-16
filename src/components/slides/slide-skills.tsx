"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, FolderOpen, FileText, Bug, Code2, GitBranch, Lightbulb, X, ArrowRight } from "lucide-react";

/* ============================================================
   弹窗组件
   ============================================================ */
function ModalCard({
  children,
  onClose,
  title,
  subtitle,
  accentColor,
  Icon,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  subtitle: string;
  accentColor: string;
  Icon: React.ElementType;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-3xl max-h-[80vh] rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: "#0d0d0d",
          border: `2px solid ${accentColor}50`,
          boxShadow: `0 0 60px ${accentColor}30, 0 0 120px ${accentColor}15`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 flex-shrink-0" style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)` }} />
        <div className="flex items-center gap-3 px-6 py-4" style={{ borderBottom: `1px solid ${accentColor}30` }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accentColor}18`, border: `2px solid ${accentColor}50` }}>
            <Icon className="w-5 h-5" style={{ color: accentColor }} />
          </div>
          <div>
            <h3 className="text-lg font-mono font-bold" style={{ color: accentColor }}>{title}</h3>
            <div className="text-xs font-mono" style={{ color: "#666" }}>{subtitle}</div>
          </div>
          <button
            onClick={onClose}
            className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-all hover:opacity-80"
            style={{ background: "#1a1a1a", border: "1px solid #333" }}
          >
            <X className="w-4 h-4" style={{ color: "#888" }} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   可点击卡片
   ============================================================ */
function ClickableCard({
  children,
  onClick,
  className,
  style,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`cursor-pointer transition-all duration-200 hover:brightness-110 ${className || ""}`}
      style={{ cursor: "pointer", ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

/* ============================================================
   主组件
   ============================================================ */
export function SlideSkills() {
  const [modal, setModal] = useState<{
    type: string;
    title: string;
    subtitle: string;
    accentColor: string;
    Icon: React.ElementType;
  } | null>(null);

  const closeModal = () => setModal(null);

  return (
    <>
      <AnimatePresence>
        {modal && (
          <ModalCard
            key={modal.type}
            title={modal.title}
            subtitle={modal.subtitle}
            accentColor={modal.accentColor}
            Icon={modal.Icon}
            onClose={closeModal}
          >
            {modal.type === "init" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #f0ff0030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#f0ff00" }}>适用场景</div>
                  <div className="text-sm font-mono" style={{ color: "#888" }}>刚打开项目、切换项目、技术栈不熟悉时使用</div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#f0ff00" }}>自动读取内容</div>
                  {[
                    "项目整体结构：目录树、模块划分",
                    "核心配置文件：package.json、tsconfig.json、vite.config 等",
                    "入口文件：main.ts、App.tsx、index.js 等",
                    "技术栈标识：框架版本、构建工具、依赖概况",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#f0ff00" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#f0ff0010", border: "1px solid #f0ff0030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#f0ff00" }}>使用方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    直接在对话中输入 <span style={{ color: "#f0ff00" }}>/init</span>，Claude Code 会自动分析项目结构，无需手动描述
                  </div>
                </div>
              </div>
            )}

            {modal.type === "compact" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #f0ff0030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#f0ff00" }}>解决痛点</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    长会话累积大量对话，上下文过载导致 AI"记不清"早期信息、切换任务时丢失关键背景。/compact 自动剔除冗余内容，保留核心上下文。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#f0ff00" }}>自动保留内容</div>
                  {[
                    "项目结构：目录、模块划分",
                    "关键文件：核心配置、入口、工具函数",
                    "未完成任务：当前进度、待解决问题",
                    "需求约束：技术选型、编码规范",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#f0ff00" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#f0ff0010", border: "1px solid #f0ff0030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#f0ff00" }}>使用方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    直接输入 <span style={{ color: "#f0ff00" }}>/compact</span>，AI 自动整理压缩上下文，一键管控，大幅提升长会话效率
                  </div>
                </div>
              </div>
            )}

            {modal.type === "custom" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #00fff230" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#00fff2" }}>创建方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    在项目根目录创建 <span style={{ color: "#00fff2" }}>.claude/commands/</span> 文件夹，每个文件即为一个命令，文件名即为命令名
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#00fff2" }}>常用命令示例</div>
                  {[
                    { name: "code-review.md", desc: "预设代码审查要点：命名规范、潜在 bug、安全隐患、性能问题" },
                    { name: "gen-api.md", desc: "预设 RESTful 接口文档模板，自动生成参数说明、返回值、结构示例" },
                    { name: "gen-doc.md", desc: "预设 README、CHANGELOG、API 文档生成规范" },
                    { name: "refactor.md", desc: "预设重构检查清单：依赖关系、测试覆盖、向后兼容" },
                  ].map((item) => (
                    <div key={item.name} className="p-3 rounded-lg" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: "#00fff2" }}>{item.name}</div>
                      <div className="text-xs font-mono" style={{ color: "#666" }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#00fff210", border: "1px solid #00fff230" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#00fff2" }}>使用方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    创建后直接输入 <span style={{ color: "#00fff2" }}>/code-review</span>、<span style={{ color: "#00fff2" }}>/gen-api</span> 等即可一键调用，省去重复输入
                  </div>
                </div>
              </div>
            )}

            {modal.type === "prompt" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #ff00ff30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff00ff" }}>为什么需要优化</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    复杂需求往往描述零散、缺少边界约束，AI 容易跑偏、漏需求、误解意图。先用普通模型结构化整理，可大幅提升理解准确率。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#ff00ff" }}>结构化提示词模板</div>
                  {[
                    { label: "功能目标", desc: "我要做什么（具体功能、页面、组件）", color: "#ff00ff" },
                    { label: "技术栈要求", desc: "用 XX 框架/库/Tailwind 类名规范", color: "#00fff2" },
                    { label: "输入输出", desc: "输入什么数据、输出什么结构", color: "#f0ff00" },
                    { label: "约束条件", desc: "不能做什么、必须满足什么", color: "#4ade80" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: item.color }} />
                      <div>
                        <div className="text-sm font-mono font-bold mb-0.5" style={{ color: item.color }}>{item.label}</div>
                        <div className="text-xs font-mono" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#ff00ff10", border: "1px solid #ff00ff30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff00ff" }}>工作流</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    1. 先对 Haiku 说"帮我把以下需求整理成结构化提示词" → 2. 复制整理后的结果给 Claude Code → 3. AI 精准理解，输出更准确
                  </div>
                </div>
              </div>
            )}

            {modal.type === "log" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #ff6b6b30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff6b6b" }}>核心优势</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    传统方式：人工描述报错内容 → AI 猜测可能原因 → 反复确认调试，效率低。日志配置后：AI 直接读取原始日志 → 自动定位根源 → 直接给出修复方案。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#ff6b6b" }}>推荐日志配置（写入 CLAUDE.md）</div>
                  {[
                    { path: "前端错误日志", file: "./logs/error.log" },
                    { path: "后端服务日志", file: "./logs/server.log" },
                    { path: "编译构建日志", file: "./logs/build.log" },
                    { path: "API 访问日志", file: "./logs/api.log" },
                  ].map((item) => (
                    <div key={item.path} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#ff6b6b" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item.path}</span>
                      <span className="text-sm font-mono" style={{ color: "#ff6b6b" }}>{item.file}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#ff6b6b10", border: "1px solid #ff6b6b30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff6b6b" }}>使用方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    CLAUDE.md 中配置日志路径后，出现报错时直接说："帮我读取 logs/error.log，分析错误原因并修复"，AI 自动完成后续操作
                  </div>
                </div>
              </div>
            )}

            {modal.type === "lsp" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #4ade8030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#4ade80" }}>解决问题</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    手动发现语法错误、类型问题需要反复调试。开启 LSP 后，代码编写时即检查，提前拦截 90%+ 低级错误，减少后续调试时间。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#4ade80" }}>支持能力</div>
                  {[
                    { label: "语法检查", desc: "括号匹配、拼写错误、Semicolon 问题" },
                    { label: "类型校验", desc: "TypeScript 类型推断、接口冲突、未定义变量" },
                    { label: "依赖检查", desc: "未安装包、导入路径错误、循环引用" },
                    { label: "多语言", desc: "TypeScript、JavaScript、Python、Go、Rust" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: "#4ade80" }} />
                      <div>
                        <div className="text-sm font-mono font-bold mb-0.5" style={{ color: "#4ade80" }}>{item.label}</div>
                        <div className="text-xs font-mono" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#4ade8010", border: "1px solid #4ade8030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#4ade80" }}>开启方式</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    Claude Code 设置 → Plugins → LSP → 选择语言服务器，重启后生效，错误实时标红提示
                  </div>
                </div>
              </div>
            )}

            {modal.type === "file" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #ff950030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff9500" }}>为什么更高效</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    AI 盲目搜索耗时且结果不确定。直接指定文件路径，AI 只在指定范围内工作，响应更快、结果更精准，特别适合有明确目标的大项目。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#ff9500" }}>指定方式</div>
                  {[
                    { label: "单个文件", example: "帮我修改 src/utils/format.ts" },
                    { label: "多个文件", example: "查看 src/api/user.ts 和 src/types/user.ts" },
                    { label: "限定范围", example: "只修改这 3 个文件，不碰其他" },
                    { label: "排除文件", example: "除了 src/test/*.test.ts，其他都改" },
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: "#ff9500" }}>{item.label}</div>
                      <div className="text-xs font-mono" style={{ color: "#888" }}>{item.example}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#ff950010", border: "1px solid #ff950030" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#ff9500" }}>适用场景</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    Bug 修复、增量需求、代码重构等有明确目标的任务；大型项目中定位特定模块；避免 AI 误改无关文件导致新的问题。
                  </div>
                </div>
              </div>
            )}

            {modal.type === "worktree" && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl" style={{ background: "#111", border: "1px solid #00d4ff30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#00d4ff" }}>解决问题</div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    传统方式：频繁切换分支、stash 暂存、等待构建，特别影响开发节奏。Worktree 让各分支同时运行，互不干扰，切换成本接近零。
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-mono font-bold" style={{ color: "#00d4ff" }}>典型场景</div>
                  {[
                    { scenario: "主分支开发中", solution: "突然需要紧急修 bug，开新 worktree 不用停掉当前工作" },
                    { scenario: "多任务并行", solution: "同时开发功能 A 和 review 功能 B，各自独立环境" },
                    { scenario: "大重构", solution: "在独立目录跑重构，不影响其他人的正常开发" },
                  ].map((item) => (
                    <div key={item.scenario} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <ArrowRight className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#00d4ff" }} />
                      <div>
                        <div className="text-sm font-mono font-bold mb-0.5" style={{ color: "#00d4ff" }}>{item.scenario}</div>
                        <div className="text-xs font-mono" style={{ color: "#888" }}>{item.solution}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#00d4ff10", border: "1px solid #00d4ff30" }}>
                  <div className="text-sm font-mono font-bold mb-2" style={{ color: "#00d4ff" }}>基本用法</div>
                  <div className="space-y-2 text-sm font-mono" style={{ color: "#888" }}>
                    <div><span style={{ color: "#00d4ff" }}>git worktree add ../feature-x feature</span> — 创建新工作区</div>
                    <div><span style={{ color: "#00d4ff" }}>git worktree list</span> — 查看所有工作区</div>
                    <div><span style={{ color: "#00d4ff" }}>git worktree remove ../feature-x</span> — 清理完成的工作区</div>
                  </div>
                </div>
              </div>
            )}
          </ModalCard>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      <div className="w-full h-full flex flex-col px-8 py-6 relative overflow-hidden">
        {/* 背景网格 */}
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`, backgroundSize: "48px 48px" }} />

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mb-4">
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#00fff2] text-glow-cyan">Claude Code</span>
            <span className="text-[#555] font-normal"> 使用 Tips</span>
          </h2>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-sm font-mono mb-6 leading-relaxed" style={{ color: "#666" }}>
          <span style={{ color: "#00fff2" }}>//</span> 7 个高效使用技巧，点击卡片查看详情
        </motion.p>

        {/* Tips 网格 */}
        <div className="relative z-10 flex-1 grid grid-cols-3 gap-3 min-h-0">
          {[
            { type: "init", icon: Zap, title: "内置命令 /init", subtitle: "初始化项目上下文", desc: "自动读取项目整体结构、核心配置文件，快速建立 AI 对项目技术栈的基础认知。", color: "#f0ff00" },
            { type: "compact", icon: Zap, title: "内置命令 /compact", subtitle: "压缩历史对话", desc: "自动保留关键信息，剔除冗余聊天内容，避免上下文过载，解决 AI“记不清”的痛点。", color: "#f0ff00" },
            { type: "custom", icon: FolderOpen, title: "自定义命令", subtitle: ".claude/commands", desc: "创建命令文件预设常用提示词，直接输入 /命令名 一键调用，省去重复输入。", color: "#00fff2" },
            { type: "prompt", icon: Lightbulb, title: "提示词优化", subtitle: "先用 Haiku 结构化", desc: "针对复杂需求，先用普通模型整理成结构化提示词，再复制给 Claude Code，大幅提升理解准确率。", color: "#ff00ff" },
            { type: "log", icon: FileText, title: "日志配置", subtitle: "固定报错日志路径", desc: "在 MD 文档配置日志路径，AI 直接读取日志自动定位错误根源，给出修复方案。", color: "#ff6b6b" },
            { type: "lsp", icon: Code2, title: "LSP 插件", subtitle: "编译前自动检查", desc: "开启 LSP 插件，支持多语言自动校验语法错误、类型安全、依赖问题，提前拦截低级错误。", color: "#4ade80" },
            { type: "file", icon: Bug, title: "精准文件指定", subtitle: "明确文件路径", desc: "直接告知 AI 具体路径，限定仅修改指定文件，提升响应速度，避免无关文件干扰。", color: "#ff9500" },
            { type: "worktree", icon: GitBranch, title: "Worktree 用法", subtitle: "多分支并行开发", desc: "支持 Git Worktree 多工作区，同时运行不同分支，无需频繁切换，特别适配紧急修 bug 场景。", color: "#00d4ff" },
          ].map((tip, i) => (
            <ClickableCard
              key={tip.type}
              onClick={() => setModal({ type: tip.type, title: tip.title, subtitle: tip.subtitle, accentColor: tip.color, Icon: tip.icon })}
              className="rounded-xl overflow-hidden flex flex-col"
              style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
            >
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                <div className="h-1" style={{ background: tip.color }} />
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${tip.color}18`, border: `1px solid ${tip.color}30` }}>
                      <tip.icon className="w-4 h-4" style={{ color: tip.color }} />
                    </div>
                    <div>
                      <div className="text-sm font-mono font-bold" style={{ color: tip.color }}>{tip.title}</div>
                      <div className="text-xs font-mono" style={{ color: "#555" }}>{tip.subtitle}</div>
                    </div>
                  </div>
                  <div className="text-xs font-mono leading-relaxed" style={{ color: "#888" }}>
                    {tip.desc}
                  </div>
                </div>
              </motion.div>
            </ClickableCard>
          ))}
        </div>

        {/* 底边装饰线 */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="absolute bottom-4 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #00fff225, transparent)" }}
        />
      </div>
    </>
  );
}

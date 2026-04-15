"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Webhook, Database, Zap, Search, ArrowRight, Layers, XCircle, Sparkles, Shield, Lightbulb, X } from "lucide-react";

/* ============================================================
   弹窗卡片组件
   ============================================================ */
function ModalCard({
  children,
  onClose,
  title,
  accentColor,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  accentColor: string;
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
        {/* 顶部色条 */}
        <div className="h-1.5 flex-shrink-0" style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80)` }} />

        {/* 头部 */}
        <div className="flex items-center gap-3 px-6 py-4" style={{ borderBottom: `1px solid ${accentColor}30` }}>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${accentColor}18`, border: `2px solid ${accentColor}50` }}
          >
            <Layers className="w-5 h-5" style={{ color: accentColor }} />
          </div>
          <h3 className="text-xl font-mono font-bold" style={{ color: accentColor }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-all hover:opacity-80"
            style={{ background: "#1a1a1a", border: "1px solid #333" }}
          >
            <X className="w-4 h-4" style={{ color: "#888" }} />
          </button>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   可点击卡片包装器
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
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

/* ============================================================
   主组件
   ============================================================ */
export function SlideMem() {
  const [modal, setModal] = useState<{
    type: string;
    title: string;
    accentColor: string;
  } | null>(null);

  const closeModal = () => setModal(null);

  return (
    <>
      <AnimatePresence>
        {modal && (
          <ModalCard
            key={modal.type}
            title={modal.title}
            accentColor={modal.accentColor}
            onClose={closeModal}
          >
            {modal.type === "hooks" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  Claude-Mem 通过 <span style={{ color: "#f0ff00", fontWeight: "bold" }}>5个生命周期钩子</span> 在 Claude Code 运行的不同阶段自动捕获关键观察，确保上下文在会话之间永不丢失。
                </p>
                <div className="space-y-4">
                  {[
                    { name: "会话开始", color: "#f0ff00", desc: "Claude Code 启动时，加载最近10次会话的记忆上下文，自动注入到系统提示中。" },
                    { name: "提交提示", color: "#ff6b6b", desc: "每次用户提交提示词时，记录本次任务的意图和背景，供后续参考。" },
                    { name: "工具使用后", color: "#4ade80", desc: "工具执行完成后，自动提取关键结果、决策点和可能的问题，存入观察数据库。" },
                    { name: "会话停止", color: "#22d3ee", desc: "会话中断时，保存当前进度和未完成的任务上下文。" },
                    { name: "会话结束", color: "#c084fc", desc: "正常结束时，生成会话摘要，提取学习成果，准备下次启动时的上下文注入。" },
                  ].map((hook) => (
                    <div key={hook.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${hook.color}30` }}>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${hook.color}18`, border: `1px solid ${hook.color}40` }}
                      >
                        <Webhook className="w-5 h-5" style={{ color: hook.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: hook.color }}>{hook.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{hook.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "worker" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  Worker 服务运行在 <span style={{ color: "#22d3ee", fontWeight: "bold" }}>localhost:37777</span>，通过 Bun 运行时提供高效的进程管理和热重启能力。
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Zap, label: "Bun 运行时", sub: "进程管理 · 热重启", color: "#22d3ee", detail: "使用 Bun 作为 JavaScript 运行时，提供极快的启动速度和低内存占用。支持热重启，代码更新无需中断服务。" },
                    { icon: Search, label: "HTTP 接口", sub: "10个搜索端点", color: "#22d3ee", detail: "提供 10 个 RESTful 搜索端点，支持按时间范围、标签、类型等条件过滤搜索结果。" },
                    { icon: Layers, label: "Web 界面", sub: "实时内存流", color: "#22d3ee", detail: "内置 Web UI，实时展示记忆流、搜索统计和服务健康状态。" },
                  ].map((item) => (
                    <div key={item.label} className="p-5 rounded-xl text-center" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <item.icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
                      <div className="text-xs font-mono mb-3" style={{ color: "#666" }}>{item.sub}</div>
                      <div className="text-xs font-mono leading-relaxed" style={{ color: "#777" }}>{item.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "storage" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  数据存储采用 <span style={{ color: "#4ade80", fontWeight: "bold" }}>SQLite + Chroma</span> 双引擎，结构化数据与向量数据分开存储，兼顾查询速度与语义检索能力。
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Database, label: "SQLite", sub: "结构化存储 · FTS5搜索", color: "#4ade80", detail: "使用 SQLite 存储会话元数据、标签、摘要等结构化信息。内置 FTS5 全文搜索引擎，支持快速关键词匹配。" },
                    { icon: Search, label: "Chroma", sub: "向量数据库 · 语义检索", color: "#4ade80", detail: "Chroma 提供向量嵌入存储和相似度搜索，将观察结果转为向量，支持自然语言查询相关记忆。" },
                    { icon: Brain, label: "Mem-search", sub: "自然语言查询技能", color: "#4ade80", detail: "内置 Claude Skill，实现自然语言到向量查询的转换，让你可以像对话一样检索记忆。" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <item.icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
                        <div className="text-xs font-mono mb-2" style={{ color: "#666" }}>{item.sub}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "pain1" && (
              <div className="space-y-6">
                <div className="p-4 rounded-xl" style={{ background: "#f0ff0008", border: "1px solid #f0ff0030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <XCircle className="w-6 h-6" style={{ color: "#f0ff00" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#f0ff00" }}>新开会话就失忆</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    每次新开 Claude Code 会话，之前积累的上下文、决策、已完成工作全部消失，需要从零开始解释项目背景。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div className="text-base font-mono mb-3" style={{ color: "#888" }}>
                    <span style={{ color: "#f0ff00", fontWeight: "bold" }}>→</span>{" "}
                    <span style={{ color: "#ccc", fontWeight: "bold" }}>注入最近 10 次会话的上下文</span>
                  </div>
                  <p className="text-sm font-mono leading-relaxed" style={{ color: "#777" }}>
                    会话启动时，Claude-Mem 自动将过去 10 次会话的关键观察、决策记录、项目背景注入到系统上下文，AI 无需重新了解项目即可开始工作。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl text-center" style={{ background: "#111", border: "1px solid #f0ff0030" }}>
                    <div className="text-2xl font-mono font-black mb-1" style={{ color: "#f0ff00" }}>10x</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>上下文复用</div>
                  </div>
                  <div className="p-4 rounded-xl text-center" style={{ background: "#111", border: "1px solid #f0ff0030" }}>
                    <div className="text-2xl font-mono font-black mb-1" style={{ color: "#f0ff00" }}>0</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>次重复解释</div>
                  </div>
                </div>
              </div>
            )}

            {modal.type === "pain2" && (
              <div className="space-y-6">
                <div className="p-4 rounded-xl" style={{ background: "#ff6b6b08", border: "1px solid #ff6b6b30" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-6 h-6" style={{ color: "#ff6b6b" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#ff6b6b" }}>Token 成本爆炸</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    将历史记录全部塞进上下文，费用飙升、响应变慢，尤其是长周期的项目，上下文体积很快失控。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div className="text-base font-mono mb-3" style={{ color: "#888" }}>
                    <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>→</span>{" "}
                    <span style={{ color: "#ccc", fontWeight: "bold" }}>三层渐进式检索</span>
                    <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>，最高节省 95% token</span>
                  </div>
                  <p className="text-sm font-mono leading-relaxed" style={{ color: "#777" }}>
                    search() 获取索引 → timeline() 获取时间上下文 → get_obs() 获取完整记录。按需加载，不过早暴露无关信息。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    { step: "1", label: "search()", color: "#f0ff00", desc: "先获取紧凑索引 ID，不加载完整内容，~1% token" },
                    { step: "2", label: "timeline()", color: "#22d3ee", desc: "按时间线获取上下文片段，确认相关性" },
                    { step: "3", label: "get_obs()", color: "#4ade80", desc: "确认相关后才获取完整观察记录" },
                  ].map((s) => (
                    <div key={s.step} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: "#111", border: `1px solid ${s.color}30` }}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-mono font-black text-sm flex-shrink-0" style={{ background: s.color, color: "#000" }}>{s.step}</div>
                      <div className="text-sm font-mono font-bold" style={{ color: s.color }}>{s.label}</div>
                      <div className="text-sm font-mono" style={{ color: "#888" }}>{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "pain3" && (
              <div className="space-y-6">
                <div className="p-4 rounded-xl" style={{ background: "#c084fc08", border: "1px solid #c084fc30" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-6 h-6" style={{ color: "#c084fc" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#c084fc" }}>AI 自由发挥</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    AI 不了解项目规范时，容易乱改代码风格、推翻已有决策，甚至修改核心架构。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div className="text-base font-mono mb-3" style={{ color: "#888" }}>
                    <span style={{ color: "#c084fc", fontWeight: "bold" }}>→</span>{" "}
                    <span style={{ color: "#ccc", fontWeight: "bold" }}>固化开发规则 & 架构红线</span>
                  </div>
                  <p className="text-sm font-mono leading-relaxed mb-3" style={{ color: "#777" }}>
                    通过 CLAUDE.md 定义编码规范、架构约束、代码风格，Claude-Mem 将这些规范持久化存储，每次会话自动注入。
                  </p>
                  <p className="text-sm font-mono" style={{ color: "#777" }}>
                    AI 在做决策时，会优先参考这些规范红线，绝不乱改规范、推翻决策。
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "编码规范", color: "#4ade80", icon: "📐" },
                    { label: "架构红线", color: "#ff6b6b", icon: "🚫" },
                    { label: "代码风格", color: "#f0ff00", icon: "🎨" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl text-center" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="text-2xl mb-2">{item.icon}</div>
                      <div className="text-sm font-mono font-bold" style={{ color: item.color }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "pain4" && (
              <div className="space-y-6">
                <div className="p-4 rounded-xl" style={{ background: "#4ade8008", border: "1px solid #4ade8030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Brain className="w-6 h-6" style={{ color: "#4ade80" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#4ade80" }}>重复踩坑</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    同样的问题在不同会话反复出现，每次都要从头排查，团队成员之间也无法共享踩坑经验。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div className="text-base font-mono mb-3" style={{ color: "#888" }}>
                    <span style={{ color: "#4ade80", fontWeight: "bold" }}>→</span>{" "}
                    <span style={{ color: "#ccc", fontWeight: "bold" }}>自动留存 bug 修复 & 踩坑记录</span>
                  </div>
                  <p className="text-sm font-mono leading-relaxed" style={{ color: "#777" }}>
                    工具使用后自动提取关键教训：bug 根因、解决方案、注意事项。下次遇到同类问题时，AI 自动检索并应用已有方案，无需重复探索。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Bug 修复记录", color: "#ff6b6b", desc: "记录 bug 现象、根因分析、修复方案，防止同类问题复发" },
                    { label: "踩坑经验", color: "#f0ff00", desc: "记录技术选型踩坑、第三方库坑位、开发环境问题及解决方案" },
                    { label: "最佳实践", color: "#4ade80", desc: "沉淀有效的开发模式、架构设计、性能优化经验，供后续复用" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 p-3 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: item.color }} />
                      <div>
                        <div className="text-sm font-mono font-bold mb-0.5" style={{ color: item.color }}>{item.label}</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ModalCard>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      <div className="w-full h-full flex flex-col px-8 py-6 relative overflow-hidden">

        {/* 背景网格 */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#c084fc 1px, transparent 1px), linear-gradient(90deg, #c084fc 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* 装饰 */}
        <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">#</div>

        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#c084fc] text-glow-cyan">Claude-Mem</span>
            <span className="text-[#555] font-normal"> 持久化记忆</span>
          </h2>
        </motion.div>

        {/* 核心理念 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-mono mb-6 leading-relaxed"
          style={{ color: "#666" }}
        >
          <span style={{ color: "#c084fc" }}>//</span>{" "}
          Claude Code 会话结束后上下文消失，Claude-Mem 通过{" "}
          <span style={{ color: "#c084fc" }}>5个生命周期钩子</span>{" "}
          自动捕获关键观察，存入向量数据库，下次启动自动恢复上下文
          <span style={{ color: "#888" }}> — 上下文跨会话永不丢失</span>
        </motion.p>

        {/* ===== 主内容区 ===== */}
        <div className="flex-1 grid grid-cols-5 gap-6 min-h-0">

          {/* ===== 左侧：架构流程 ===== */}
          <div className="col-span-3 flex flex-col gap-4">

            {/* 标题栏 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2"
            >
              <Layers className="w-5 h-5" style={{ color: "#c084fc" }} />
              <span className="text-base font-mono font-semibold" style={{ color: "#aaa" }}>如何工作</span>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
            </motion.div>

            {/* 第一层：生命周期钩子 */}
            <ClickableCard
              onClick={() => setModal({ type: "hooks", title: "生命周期钩子", accentColor: "#f0ff00" })}
              className="rounded-xl p-4 overflow-hidden"
              style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Webhook className="w-4 h-4" style={{ color: "#f0ff00" }} />
                  <span className="text-sm font-mono font-semibold" style={{ color: "#f0ff00" }}>生命周期钩子</span>
                  <span className="text-xs font-mono text-[#555] ml-auto">5个钩子 · 自动触发</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {[
                    ["会话开始", "#f0ff00"],
                    ["提交提示", "#ff6b6b"],
                    ["工具使用后", "#4ade80"],
                    ["会话停止", "#22d3ee"],
                    ["会话结束", "#c084fc"],
                  ].map(([hook, c]) => (
                    <span
                      key={hook}
                      className="px-2.5 py-1 rounded text-sm font-mono font-semibold"
                      style={{
                        background: `${c}15`,
                        border: `1px solid ${c}40`,
                        color: c,
                      }}
                    >
                      {hook}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-mono mt-3" style={{ color: "#555" }}>
                  自动捕获：工具调用 · 关键决策 · 错误教训 · 技术方案
                </p>
              </motion.div>
            </ClickableCard>

            {/* 箭头指示 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center"
            >
              <ArrowRight className="w-5 h-5" style={{ color: "#333" }} />
              <span className="text-xs font-mono text-[#333]">↓ 观察数据流</span>
              <ArrowRight className="w-5 h-5" style={{ color: "#333" }} />
            </motion.div>

            {/* 第二层：Worker服务 + 存储 */}
            <div className="grid grid-cols-2 gap-3 flex-1">
              {/* Worker Service */}
              <ClickableCard
                onClick={() => setModal({ type: "worker", title: "Worker 服务", accentColor: "#22d3ee" })}
                className="rounded-xl p-4 flex flex-col gap-3 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" style={{ color: "#22d3ee" }} />
                    <span className="text-sm font-mono font-semibold" style={{ color: "#22d3ee" }}>Worker 服务</span>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); window.open("http://localhost:37777", "_blank"); }}
                      className="ml-auto text-xs font-mono px-1.5 py-0.5 rounded cursor-pointer"
                      style={{ background: "#22d3ee15", color: "#22d3ee", border: "1px solid #22d3ee40" }}
                    >
                      localhost:37777
                    </button>
                  </div>
                  <div className="space-y-2 flex-1">
                    {[
                      { label: "Bun 运行时", sub: "进程管理 · 热重启", color: "#22d3ee" },
                      { label: "HTTP 接口", sub: "10个搜索端点", color: "#22d3ee" },
                      { label: "Web 界面", sub: "实时内存流", color: "#22d3ee" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: "#111", border: "1px solid #222" }}>
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                        <div>
                          <div className="text-sm font-mono" style={{ color: "#ccc" }}>{item.label}</div>
                          <div className="text-xs font-mono text-[#555]">{item.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </ClickableCard>

              {/* Storage */}
              <ClickableCard
                onClick={() => setModal({ type: "storage", title: "数据存储", accentColor: "#4ade80" })}
                className="rounded-xl p-4 flex flex-col gap-3 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" style={{ color: "#4ade80" }} />
                    <span className="text-sm font-mono font-semibold" style={{ color: "#4ade80" }}>数据存储</span>
                  </div>
                  <div className="space-y-2 flex-1">
                    {[
                      { label: "SQLite", sub: "结构化存储 · FTS5搜索", color: "#4ade80" },
                      { label: "Chroma", sub: "向量数据库 · 语义检索", color: "#4ade80" },
                      { label: "Mem-search", sub: "自然语言查询技能", color: "#4ade80" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: "#111", border: "1px solid #222" }}>
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                        <div>
                          <div className="text-sm font-mono" style={{ color: "#ccc" }}>{item.label}</div>
                          <div className="text-xs font-mono text-[#555]">{item.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </ClickableCard>
            </div>

            {/* 3层搜索工作流 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="rounded-xl p-4"
              style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Search className="w-4 h-4" style={{ color: "#c084fc" }} />
                <span className="text-sm font-mono font-semibold" style={{ color: "#c084fc" }}>三层搜索工作流</span>
                <span className="ml-auto text-xs font-mono text-[#555]">节省 ~10x token</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { step: "1", label: "search()", sub: "获取紧凑索引 + ID", color: "#f0ff00" },
                  { step: "2", label: "timeline()", sub: "获取时间上下文", color: "#22d3ee" },
                  { step: "3", label: "get_obs()", sub: "获取完整记录", color: "#4ade80" },
                ].map((item) => (
                  <div key={item.step} className="flex flex-col items-center gap-2 p-3 rounded-xl" style={{ background: `${item.color}08`, border: `1px solid ${item.color}30` }}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: item.color, color: "#000" }}>{item.step}</div>
                    <span className="text-sm font-mono font-bold" style={{ color: item.color }}>{item.label}</span>
                    <span className="text-xs font-mono text-[#888] text-center">{item.sub}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ===== 右侧：解决痛点 ===== */}
          <div className="col-span-2 flex flex-col gap-4 min-h-0 -translate-y-5">

            {/* 标题栏 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2"
            >
              <Lightbulb className="w-4 h-4" style={{ color: "#c084fc" }} />
              <span className="text-sm font-mono font-semibold" style={{ color: "#aaa" }}>解决痛点</span>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
            </motion.div>

            {/* 痛点卡片 */}
            <div className="flex flex-col gap-3 flex-1">
              {/* 痛点1 */}
              <ClickableCard
                onClick={() => setModal({ type: "pain1", title: "新开会话就失忆", accentColor: "#f0ff00" })}
                className="rounded-xl overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <div className="h-1" style={{ background: "linear-gradient(90deg, #f0ff00, #eab308)" }} />
                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#f0ff0018", border: "1px solid #f0ff0030" }}>
                        <XCircle className="w-5 h-5" style={{ color: "#f0ff00" }} />
                      </div>
                      <div>
                        <div className="text-sm font-mono font-bold mb-1" style={{ color: "#f0ff00" }}>新开会话就失忆</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>每次新会话都要重复解释项目背景、技术栈、已完成工作</div>
                      </div>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                      <div className="text-sm font-mono" style={{ color: "#aaa" }}><span style={{ color: "#f0ff00", fontWeight: "bold" }}>→</span>{" "}
                        <span style={{ color: "#888" }}>注入最近</span>
                        <span style={{ color: "#f0ff00", fontWeight: "bold" }}> 10</span>
                        <span style={{ color: "#888" }}> 次会话上下文</span>
                      </div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#777" }}>无需重复铺垫，AI 自主理解项目全貌</div>
                    </div>
                  </div>
                </motion.div>
              </ClickableCard>

              {/* 痛点2 */}
              <ClickableCard
                onClick={() => setModal({ type: "pain2", title: "Token 成本爆炸", accentColor: "#ff6b6b" })}
                className="rounded-xl overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                  <div className="h-1" style={{ background: "linear-gradient(90deg, #ff6b6b, #ef4444)" }} />
                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#ff6b6b18", border: "1px solid #ff6b6b30" }}>
                        <Sparkles className="w-5 h-5" style={{ color: "#ff6b6b" }} />
                      </div>
                      <div>
                        <div className="text-sm font-mono font-bold mb-1" style={{ color: "#ff6b6b" }}>Token 成本爆炸</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>历史记录全部塞进上下文，费用飙升、响应变慢</div>
                      </div>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                      <div className="text-sm font-mono" style={{ color: "#aaa" }}><span style={{ color: "#ff6b6b", fontWeight: "bold" }}>→</span>{" "}
                        <span style={{ color: "#888" }}>三层渐进式检索，</span>
                        <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>最高节省 95% token</span>
                      </div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#777" }}>search → timeline → get_obs，按需加载</div>
                    </div>
                  </div>
                </motion.div>
              </ClickableCard>

              {/* 痛点3 */}
              <ClickableCard
                onClick={() => setModal({ type: "pain3", title: "AI 自由发挥", accentColor: "#c084fc" })}
                className="rounded-xl overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  <div className="h-1" style={{ background: "linear-gradient(90deg, #c084fc, #a855f7)" }} />
                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#c084fc18", border: "1px solid #c084fc30" }}>
                        <Shield className="w-5 h-5" style={{ color: "#c084fc" }} />
                      </div>
                      <div>
                        <div className="text-sm font-mono font-bold mb-1" style={{ color: "#c084fc" }}>AI 自由发挥</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>不了解项目规范时乱改代码、推翻已有决策</div>
                      </div>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                      <div className="text-sm font-mono" style={{ color: "#aaa" }}><span style={{ color: "#c084fc", fontWeight: "bold" }}>→</span>{" "}
                        <span style={{ color: "#888" }}>固化开发规则 & 架构红线</span>
                      </div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#777" }}>绝不乱改规范、推翻决策</div>
                    </div>
                  </div>
                </motion.div>
              </ClickableCard>

              {/* 痛点4 */}
              <ClickableCard
                onClick={() => setModal({ type: "pain4", title: "重复踩坑", accentColor: "#4ade80" })}
                className="rounded-xl overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                  <div className="h-1" style={{ background: "linear-gradient(90deg, #4ade80, #22c55e)" }} />
                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#4ade8018", border: "1px solid #4ade8030" }}>
                        <Brain className="w-5 h-5" style={{ color: "#4ade80" }} />
                      </div>
                      <div>
                        <div className="text-sm font-mono font-bold mb-1" style={{ color: "#4ade80" }}>重复踩坑</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>同类问题反复出现，每次都要从头排查</div>
                      </div>
                    </div>
                    <div className="rounded-lg p-3" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                      <div className="text-sm font-mono" style={{ color: "#aaa" }}><span style={{ color: "#4ade80", fontWeight: "bold" }}>→</span>{" "}
                        <span style={{ color: "#888" }}>自动留存 bug 修复 & 踩坑记录</span>
                      </div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#777" }}>同类问题方案直接复用</div>
                    </div>
                  </div>
                </motion.div>
              </ClickableCard>
            </div>
          </div>
        </div>

        {/* 底边装饰线 */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-4 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #c084fc30, transparent)" }}
        />
      </div>
    </>
  );
}

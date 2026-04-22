"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, FileText, Shield, Brain, Users, Sparkles, Terminal, Plug, X, Layers } from "lucide-react";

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
      style={{ cursor: "pointer", ...style }}
      onClick={onClick}
    >
      <div className="cursor-pointer h-full w-full">
        {children}
      </div>
    </div>
  );
}

/* ============================================================
   主组件
   ============================================================ */
export function SlideLoading() {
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
            {modal.type === "settings" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#f0ff00", fontWeight: "bold" }}>权限·工具·钩子</span> 配置，控制 Claude Code 的行为边界
                </p>
                <div className="space-y-4">
                  {[
                    { name: "禁用危险操作", color: "#ff6b6b", desc: "禁用 rm -rf 等危险操作，防止误删重要文件" },
                    { name: "自动化钩子", color: "#22d3ee", desc: "配置当 X 发生时，自动执行 Y 的自动化规则" },
                    { name: "权限模式", color: "#4ade80", desc: "配置权限模式，控制工具调用和文件修改的权限级别" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Settings className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "claude" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>任务·背景·偏好</span> 定义，让 AI 了解项目上下文
                </p>
                <div className="space-y-4">
                  {[
                    { name: "技术栈定义", color: "#ff6b6b", desc: "设定好技术栈：Python + Vue，明确项目使用的编程语言和框架" },
                    { name: "允许的操作", color: "#22d3ee", desc: "定义允许的操作范围，哪些可以做，哪些不能做" },
                    { name: "编码规范", color: "#4ade80", desc: "制定编码规范：命名约定、代码风格，最佳实践要求" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <FileText className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "rules" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#4ade80", fontWeight: "bold" }}>规矩·准则·规范</span> 强制执行，确保代码质量底线
                </p>
                <div className="space-y-4">
                  {[
                    { name: "测试覆盖率", color: "#ff6b6b", desc: "测试覆盖率必须 > 80%，保障代码质量" },
                    { name: "安全红线", color: "#f0ff00", desc: "禁止硬编码任何秘钥，确保安全性" },
                    { name: "最小改动原则", color: "#22d3ee", desc: "最小改动面，不乱优化，保持代码稳定性" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Shield className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "agents" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#22d3ee", fontWeight: "bold" }}>Agents 子代理</span> 在独立上下文中运行，专精特定任务
                </p>
                <div className="space-y-4">
                  {[
                    { name: "独立上下文", color: "#22d3ee", desc: "每个子代理拥有独立的上下文，避免互相干扰" },
                    { name: "专注任务", color: "#f0ff00", desc: "专门处理特定领域问题，如调试、代码审查、文档生成" },
                    { name: "并行执行", color: "#4ade80", desc: "多个子代理可以并行工作，提升效率" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Users className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "skills" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>Skills 技能模版</span> 封装好的工作流程，一键调用
                </p>
                <div className="space-y-4">
                  {[
                    { name: "开箱即用", color: "#ff6b6b", desc: "预置多种技能：TDD、调试、代码审查、架构设计等" },
                    { name: "可扩展", color: "#22d3ee", desc: "支持自定义技能，编写自己的 Skill 模版" },
                    { name: "上下文感知", color: "#4ade80", desc: "根据当前代码库和项目结构智能推荐合适的技能" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Sparkles className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "commands" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#f0ff00", fontWeight: "bold" }}>Commands 斜杠命令</span> 快速触发特定操作，提升效率
                </p>
                <div className="space-y-4">
                  {[
                    { name: "快捷触发", color: "#f0ff00", desc: "输入 / 即可快速调用常用命令" },
                    { name: "自定义命令", color: "#22d3ee", desc: "在 CLAUDE.md 中定义自己的斜杠命令" },
                    { name: "参数支持", color: "#4ade80", desc: "支持带参数的命令，如 /test 单测文件路径" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Terminal className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "mcp" && (
              <div className="space-y-6">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  <span style={{ color: "#c084fc", fontWeight: "bold" }}>MCP 外部工具服务</span> 连接外部工具和服务，扩展 AI 能力
                </p>
                <div className="space-y-4">
                  {[
                    { name: "工具扩展", color: "#c084fc", desc: "通过 MCP 协议连接文件系统、Git、数据库等工具" },
                    { name: "服务集成", color: "#22d3ee", desc: "对接外部 API 和服务，如 GitHub、Slack、Jira" },
                    { name: "安全可控", color: "#4ade80", desc: "每个 MCP 工具都需要显式授权，安全可控" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <Plug className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div>
                        <div className="text-base font-mono font-bold mb-1" style={{ color: item.color }}>{item.name}</div>
                        <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ModalCard>
        )}
      </AnimatePresence>

      <div className="w-full h-full flex flex-col px-8 py-6 relative overflow-hidden">
        {/* 背景网格 */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* 装饰 */}
        <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none"></div>

        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#00fff2] text-glow-cyan">Claude Code</span>
            <span className="text-[#555] font-normal"> 加载机制</span>
          </h2>
        </motion.div>

        {/* 核心理念 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-base font-mono mb-6 leading-relaxed"
          style={{ color: "#666" }}
        >
          <span style={{ color: "#00fff2" }}>//</span>{" "}
          启动时读取的文件分为<span style={{ color: "#f0ff00" }}>每次必读</span>
          和<span style={{ color: "#22d3ee" }}>按需加载</span>两类
        </motion.p>

        {/* ===== 主内容区 ===== */}
        <div className="flex-1 grid grid-cols-2 gap-8 min-h-0">

          {/* ===== 左侧：每次必读 ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col"
          >
            {/* 标题栏 */}
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-mono font-semibold" style={{ color: "#f0ff00" }}>
                每次必读
              </span>
              <span className="text-sm font-mono text-[#555]">启动就塞进上下文</span>
            </div>

            {/* 卡片列表 */}
            <div className="space-y-4 flex-1">
              {/* setting.json */}
              <ClickableCard
                onClick={() => setModal({ type: "settings", title: "setting.json 能做什么", accentColor: "#f0ff00" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#f0ff0018" }}>
                      <Settings className="w-6 h-6" style={{ color: "#f0ff00" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#f0ff00" }}>setting.json</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>权限·钩子配置</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* claude.md */}
              <ClickableCard
                onClick={() => setModal({ type: "claude", title: "claude.md 该做什么", accentColor: "#ff6b6b" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#ff6b6b18" }}>
                      <FileText className="w-6 h-6" style={{ color: "#ff6b6b" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#ff6b6b" }}>claude.md</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>你是谁·项目说明</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* rules/*.md */}
              <ClickableCard
                onClick={() => setModal({ type: "rules", title: "rules/*.md 怎么做", accentColor: "#4ade80" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#4ade8018" }}>
                      <Shield className="w-6 h-6" style={{ color: "#4ade80" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#4ade80" }}>rules/*.md</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>行为规矩·硬性准则</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* memory.md */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-4 p-5 rounded-xl"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div className="p-3 rounded-lg" style={{ background: "#c084fc18" }}>
                  <Brain className="w-6 h-6" style={{ color: "#c084fc" }} />
                </div>
                <div>
                  <div className="font-mono text-lg font-semibold" style={{ color: "#c084fc" }}>memory.md</div>
                  <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>记忆索引</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ===== 右侧：按需加载 ===== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-col"
          >
            {/* 标题栏 */}
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-mono font-semibold" style={{ color: "#22d3ee" }}>
                按需加载
              </span>
              <span className="text-sm font-mono text-[#555]">声明存在，调用时才读</span>
            </div>

            {/* 卡片列表 */}
            <div className="space-y-4 flex-1">
              {/* Agents */}
              <ClickableCard
                onClick={() => setModal({ type: "agents", title: "Agents 子代理", accentColor: "#22d3ee" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#22d3ee18" }}>
                      <Users className="w-6 h-6" style={{ color: "#22d3ee" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#22d3ee" }}>Agents</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>子代理（独立上下文）</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* Skills */}
              <ClickableCard
                onClick={() => setModal({ type: "skills", title: "Skills 技能模版", accentColor: "#ff6b6b" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#ff6b6b18" }}>
                      <Sparkles className="w-6 h-6" style={{ color: "#ff6b6b" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#ff6b6b" }}>Skills</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>技能模版·工作流</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* Commands */}
              <ClickableCard
                onClick={() => setModal({ type: "commands", title: "Commands 斜杠命令", accentColor: "#f0ff00" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#f0ff0018" }}>
                      <Terminal className="w-6 h-6" style={{ color: "#f0ff00" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#f0ff00" }}>Commands</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>斜杠命令</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>

              {/* MCP */}
              <ClickableCard
                onClick={() => setModal({ type: "mcp", title: "MCP 外部工具服务", accentColor: "#c084fc" })}
                className="rounded-xl p-5 overflow-hidden"
                style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
              >
                <div style={{ opacity: 1, transform: "translateY(0)" }} className="cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg" style={{ background: "#c084fc18" }}>
                      <Plug className="w-6 h-6" style={{ color: "#c084fc" }} />
                    </div>
                    <div>
                      <div className="font-mono text-lg font-semibold" style={{ color: "#c084fc" }}>MCP</div>
                      <div className="text-sm font-mono mt-1" style={{ color: "#666" }}>外部工具服务</div>
                    </div>
                  </div>
                </div>
              </ClickableCard>
            </div>
          </motion.div>
        </div>

        {/* 底边装饰线 */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-4 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #00fff230, transparent)" }}
        />
      </div>
    </>
  );
}

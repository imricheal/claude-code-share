"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  GitBranch,
  Brain,
  Monitor,
  SearchCode,
  Shield,
  Zap,
  Layers,
  Box,
  Lightbulb,
  X,
  Globe,
  GitMerge,
  Bot,
  ClipboardList,
  Maximize2,
} from "lucide-react";

/* ============================================================
   弹窗组件
   ============================================================ */
function ModalCard({
  children,
  onClose,
  title,
  accentColor,
  Icon,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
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
          <h3 className="text-xl font-mono font-bold" style={{ color: accentColor }}>{title}</h3>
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
export function SlideDocumentation() {
  const [modal, setModal] = useState<{
    type: string;
    title: string;
    accentColor: string;
    Icon: React.ElementType;
  } | null>(null);
  const [imgZoom, setImgZoom] = useState(false);

  const closeModal = () => setModal(null);

  return (
    <>
      <AnimatePresence>
        {modal && (
          <ModalCard
            key={modal.type}
            title={modal.title}
            accentColor={modal.accentColor}
            Icon={modal.Icon}
            onClose={closeModal}
          >
            {modal.type === "feature1" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  GitNexus 通过静态分析和 AST 解析，构建完整的项目代码知识图谱，让 Claude Code 拥有全局架构视野。
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "依赖关系解析", desc: "解析 package.json、import/export、require 等，构建完整依赖树", color: "#00fff2" },
                    { label: "调用链路追溯", desc: "追踪函数调用链，理解数据流向和控制流", color: "#ff00ff" },
                    { label: "类继承分析", desc: "解析类继承关系、接口实现、Mixin 模式", color: "#f0ff00" },
                    { label: "交互式架构图", desc: "生成可视化的架构图，支持缩放和节点钻取", color: "#4ade80" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="text-sm font-mono font-bold mb-2" style={{ color: item.color }}>{item.label}</div>
                      <div className="text-sm font-mono" style={{ color: "#888" }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "feature2" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  Claude Code 通常只看到当前对话的局部上下文，GitNexus 为其注入完整项目视图，解决 AI 的局部视野问题。
                </p>
                <div className="space-y-4">
                  {[
                    { problem: "AI 只知道当前会话中粘贴的代码", solution: "自动注入完整项目结构和关键文件内容", color: "#ff6b6b" },
                    { problem: "跨文件重构时无法看到全部影响", solution: "全局依赖分析，展示所有受影响文件", color: "#f0ff00" },
                    { problem: "新建功能不知道项目规范", solution: "CLAUDE.md 规范自动注入，上下文一致", color: "#4ade80" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${item.color}20`, color: item.color, fontSize: 12 }}>→</div>
                      <div>
                        <div className="text-sm font-mono mb-1" style={{ color: item.color }}>{item.problem}</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>{item.solution}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "feature3" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  GitNexus 纯浏览器端运行，无需任何服务器或后端服务，代码永不离开你的本地环境。
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Monitor, label: "纯浏览器运行", sub: "WebAssembly 高性能计算", color: "#00fff2" },
                    { icon: Shield, label: "代码不上传", sub: "本地处理，无云端泄露", color: "#4ade80" },
                    { icon: Zap, label: "开箱即用", sub: "无需配置，安装即可使用", color: "#f0ff00" },
                  ].map((item) => (
                    <div key={item.label} className="p-5 rounded-xl text-center" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}>
                        <item.icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
                      <div className="text-xs font-mono" style={{ color: "#666" }}>{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "feature4" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  基于代码知识图谱，提供深度的代码分析和智能辅助能力。
                </p>
                <div className="space-y-4">
                  {[
                    { label: "语义搜索", desc: "用自然语言描述搜索代码，理解语义而非仅关键词匹配", color: "#00fff2" },
                    { label: "影响范围分析", desc: "修改前自动分析所有受影响文件和函数", color: "#ff00ff" },
                    { label: "调用链路追溯", desc: "追踪函数调用链，理解完整数据流和控制流", color: "#f0ff00" },
                    { label: "重构风险检测", desc: "评估代码修改的风险等级，识别潜在依赖断裂", color: "#ff6b6b" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: item.color }} />
                      <div>
                        <div className="text-sm font-mono font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
                        <div className="text-sm font-mono" style={{ color: "#888" }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "adv1" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#00fff208", border: "1px solid #00fff230" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Brain className="w-6 h-6" style={{ color: "#00fff2" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#00fff2" }}>架构级理解</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    掌握全局代码关系，而非仅识别单行代码。理解模块间依赖、调用链、数据流。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    "理解文件之间的依赖关系",
                    "追踪完整的调用链路",
                    "识别循环依赖和潜在风险",
                    "理解代码的组织结构和模块划分",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#00fff2" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "adv2" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#4ade8008", border: "1px solid #4ade8030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Shield className="w-6 h-6" style={{ color: "#4ade80" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#4ade80" }}>隐私安全</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    本地处理代码，无云端泄露风险。代码永不离开你的浏览器。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "本地 WebAssembly", sub: "浏览器内高性能计算" },
                    { label: "零数据上传", sub: "代码完全不离开本地" },
                    { label: "无后端依赖", sub: "无需服务器，开箱即用" },
                    { label: "开源可审计", sub: "代码完全透明可查" },
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-lg text-center" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: "#4ade80" }}>{item.label}</div>
                      <div className="text-xs font-mono" style={{ color: "#666" }}>{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "adv3" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#f0ff0008", border: "1px solid #f0ff0030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Zap className="w-6 h-6" style={{ color: "#f0ff00" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#f0ff00" }}>轻量化</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    无需配置服务器，即开即用。无需安装、配置、学习成本极低。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    { step: "1", text: "打开浏览器，访问页面" },
                    { step: "2", text: "打开待分析的项目" },
                    { step: "3", text: "开始享受上帝视角" },
                  ].map((s) => (
                    <div key={s.step} className="flex items-center gap-4 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#f0ff00", color: "#000" }}>{s.step}</div>
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{s.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "adv4" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#ff6b6b08", border: "1px solid #ff6b6b30" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Layers className="w-6 h-6" style={{ color: "#ff6b6b" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#ff6b6b" }}>全兼容</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    支持主流编程语言，适配所有大型项目。不限语言、不限框架、不限规模。
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["JavaScript", "TypeScript", "Python", "Go", "Rust", "Java", "C++", "Ruby", "PHP"].map((lang) => (
                    <div key={lang} className="p-3 rounded-lg text-center" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <span className="text-sm font-mono" style={{ color: "#888" }}>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "scene1" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#00fff208", border: "1px solid #00fff230" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Globe className="w-6 h-6" style={{ color: "#00fff2" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#00fff2" }}>快速上手陌生开源项目</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    面对从未接触过的开源项目，GitNexus 让你在几分钟内理解项目结构、核心模块和依赖关系。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    "自动生成项目结构树",
                    "识别核心入口文件和配置文件",
                    "可视化模块间依赖关系",
                    "快速定位关键代码位置",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#00fff2" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "scene2" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#ff00ff08", border: "1px solid #ff00ff30" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <GitMerge className="w-6 h-6" style={{ color: "#ff00ff" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#ff00ff" }}>大型项目代码重构与优化</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    重构前先了解影响范围，GitNexus 自动分析所有受影响的文件和依赖关系。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "影响范围分析", desc: "修改前评估所有受影响文件" },
                    { label: "依赖关系可视化", desc: "理解模块间复杂依赖" },
                    { label: "重构风险检测", desc: "识别潜在依赖断裂风险" },
                    { label: "调用链追溯", desc: "追踪完整调用链路" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-lg" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: "#ff00ff" }}>{item.label}</div>
                      <div className="text-xs font-mono" style={{ color: "#888" }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "scene3" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#4ade8008", border: "1px solid #4ade8030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <Bot className="w-6 h-6" style={{ color: "#4ade80" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#4ade80" }}>AI 辅助高效开发</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    结合 GitNexus 的全局视野和 Claude Code 的智能，让 AI 真正理解你的项目。
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    "Claude Code 获得完整项目上下文",
                    "AI 知道全局而非仅局部代码",
                    "减少 AI 幻觉和错误修改",
                    "保持代码风格和规范一致性",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#111" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80" }} />
                      <span className="text-sm font-mono" style={{ color: "#aaa" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "scene4" && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl" style={{ background: "#f0ff0008", border: "1px solid #f0ff0030" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <ClipboardList className="w-6 h-6" style={{ color: "#f0ff00" }} />
                    <span className="text-lg font-mono font-bold" style={{ color: "#f0ff00" }}>代码审计与架构梳理</span>
                  </div>
                  <p className="text-sm font-mono" style={{ color: "#888" }}>
                    对项目进行深度审计，识别架构问题、技术债务和潜在风险。
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "架构问题识别", desc: "发现循环依赖、过度耦合等问题" },
                    { label: "技术债务分析", desc: "识别过时代码和重构机会" },
                    { label: "安全漏洞扫描", desc: "发现潜在的安全风险点" },
                    { label: "性能热点分析", desc: "定位性能瓶颈和优化机会" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-lg" style={{ background: "#111", border: "1px solid #1e1e1e" }}>
                      <div className="text-sm font-mono font-bold mb-1" style={{ color: "#f0ff00" }}>{item.label}</div>
                      <div className="text-xs font-mono" style={{ color: "#888" }}>{item.desc}</div>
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
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`, backgroundSize: "48px 48px" }} />

        {/* 装饰 */}
        <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">@</div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 mb-4">
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#00fff2] text-glow-cyan">GitNexus</span>
            <span className="text-[#555] font-normal"> 代码知识图谱</span>
          </h2>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-sm font-mono mb-6 leading-relaxed" style={{ color: "#666" }}>
          <span style={{ color: "#00fff2" }}>//</span> 为 Claude Code 提供全局代码视野，让 AI 真正理解你的项目架构
        </motion.p>

        {/* ===== 主内容区 ===== */}
        <div className="relative z-10 flex-1 grid grid-cols-5 gap-4 min-h-0">

          {/* ===== 左侧：12张卡片 4列×3组 ===== */}
          <div className="col-span-3">
            <div className="grid gap-2 h-full" style={{ gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "auto 1fr auto 1fr auto 1fr" }}>

              {/* 核心功能 标题 */}
              <div className="col-span-4 flex items-center gap-2 px-1" style={{ gridRow: "1" }}>
                <Box className="w-3.5 h-3.5" style={{ color: "#00fff2" }} />
                <span className="text-xs font-mono font-semibold" style={{ color: "#888" }}>核心功能</span>
                <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
              </div>

              {/* 核心功能 4卡片 */}
              {[
                { type: "feature1", icon: GitBranch, label: "代码知识图谱构建", sub: "解析项目依赖、调用链、类继承", desc: "生成交互式架构图", color: "#00fff2" },
                { type: "feature2", icon: Brain, label: "AI 上下文增强", sub: "为 Claude 提供全局项目视图", desc: "解决 AI 局部视野问题", color: "#ff00ff" },
                { type: "feature3", icon: Monitor, label: "零服务器部署", sub: "纯浏览器 / 本地运行", desc: "代码不云端上传，隐私安全", color: "#4ade80" },
                { type: "feature4", icon: SearchCode, label: "代码智能分析", sub: "语义搜索、影响范围分析", desc: "调用链路追溯、重构风险检测", color: "#f0ff00" },
              ].map((item, i) => (
                <ClickableCard key={item.type} onClick={() => setModal({ type: item.type, title: item.label, accentColor: item.color, Icon: item.icon })}
                  className="rounded-xl overflow-hidden" style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", gridRow: "2" }}>
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                    <div className="h-1" style={{ background: item.color }} />
                    <div className="p-4 flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: item.color }} />
                        <span className="text-sm font-mono font-bold" style={{ color: item.color }}>{item.label}</span>
                      </div>
                      <div className="text-xs font-mono leading-relaxed" style={{ color: "#aaa" }}>{item.sub}</div>
                      <div className="text-xs font-mono" style={{ color: "#555" }}>{item.desc}</div>
                    </div>
                  </motion.div>
                </ClickableCard>
              ))}

              {/* 关键优势 标题 */}
              <div className="col-span-4 flex items-center gap-2 px-1" style={{ gridRow: "3" }}>
                <Lightbulb className="w-3.5 h-3.5" style={{ color: "#f0ff00" }} />
                <span className="text-xs font-mono font-semibold" style={{ color: "#888" }}>关键优势</span>
                <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
              </div>

              {/* 关键优势 4卡片 */}
              {[
                { type: "adv1", icon: Brain, label: "架构级理解", sub: "掌握全局代码关系", desc: "而非仅识别单行代码", color: "#00fff2" },
                { type: "adv2", icon: Shield, label: "隐私安全", sub: "本地处理代码", desc: "无云端泄露风险", color: "#4ade80" },
                { type: "adv3", icon: Zap, label: "轻量化", sub: "无需配置服务器", desc: "即开即用", color: "#f0ff00" },
                { type: "adv4", icon: Layers, label: "全兼容", sub: "支持主流编程语言", desc: "适配所有大型项目", color: "#ff6b6b" },
              ].map((item, i) => (
                <ClickableCard key={item.type} onClick={() => setModal({ type: item.type, title: item.label, accentColor: item.color, Icon: item.icon })}
                  className="rounded-xl overflow-hidden" style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", gridRow: "4" }}>
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.04 }}>
                    <div className="h-1" style={{ background: item.color }} />
                    <div className="p-4 flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: item.color }} />
                        <span className="text-sm font-mono font-bold" style={{ color: item.color }}>{item.label}</span>
                      </div>
                      <div className="text-xs font-mono leading-relaxed" style={{ color: "#aaa" }}>{item.sub}</div>
                      <div className="text-xs font-mono" style={{ color: "#555" }}>{item.desc}</div>
                    </div>
                  </motion.div>
                </ClickableCard>
              ))}

              {/* 使用场景 标题 */}
              <div className="col-span-4 flex items-center gap-2 px-1" style={{ gridRow: "5" }}>
                <Box className="w-3.5 h-3.5" style={{ color: "#888" }} />
                <span className="text-xs font-mono font-semibold" style={{ color: "#888" }}>使用场景</span>
                <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
              </div>

              {/* 使用场景 4卡片 */}
              {[
                { type: "scene1", icon: Globe, label: "快速上手开源项目", sub: "几分钟理解项目全貌", desc: "快速定位关键代码", color: "#00fff2" },
                { type: "scene2", icon: GitMerge, label: "大型项目重构", sub: "自动分析影响范围", desc: "大幅降低 bug 风险", color: "#ff00ff" },
                { type: "scene3", icon: Bot, label: "AI 辅助开发", sub: "Claude Code 获得全局视野", desc: "减少 AI 幻觉和错误", color: "#4ade80" },
                { type: "scene4", icon: ClipboardList, label: "代码审计", sub: "识别架构问题", desc: "技术债务与安全风险", color: "#f0ff00" },
              ].map((item, i) => (
                <ClickableCard key={item.type} onClick={() => setModal({ type: item.type, title: item.label, accentColor: item.color, Icon: item.icon })}
                  className="rounded-xl overflow-hidden" style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", gridRow: "6" }}>
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + i * 0.04 }}>
                    <div className="h-1" style={{ background: item.color }} />
                    <div className="p-4 flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: item.color }} />
                        <span className="text-sm font-mono font-bold" style={{ color: item.color }}>{item.label}</span>
                      </div>
                      <div className="text-xs font-mono leading-relaxed" style={{ color: "#aaa" }}>{item.sub}</div>
                      <div className="text-xs font-mono" style={{ color: "#555" }}>{item.desc}</div>
                    </div>
                  </motion.div>
                </ClickableCard>
              ))}
            </div>
          </div>

          {/* ===== 右侧：实机演示 ===== */}
          <div className="col-span-2 flex flex-col min-h-0">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex items-center gap-2 mb-2 flex-shrink-0">
              <Box className="w-3.5 h-3.5" style={{ color: "#00fff2" }} />
              <span className="text-xs font-mono font-semibold" style={{ color: "#888" }}>实机演示</span>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #333, transparent)" }} />
            </motion.div>

            {/* 截图卡片 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative flex-1 rounded-2xl overflow-hidden group flex flex-col"
              style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", boxShadow: "0 0 40px #00fff210" }}
            >
              <div className="h-1 flex-shrink-0" style={{ background: "linear-gradient(90deg, #00fff2, #0088ff)" }} />
              <div className="relative flex-1 min-h-0 p-3 flex flex-col gap-2">
                <div className="relative flex-1 min-h-0 rounded-lg overflow-hidden cursor-pointer" onClick={() => setImgZoom(true)}>
                  <Image
                    src="/RD/screen.png"
                    alt="GitNexus 实机演示"
                    fill
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    style={{ filter: "brightness(0.9) contrast(1.05)" }}
                  />
                  {/* 悬浮放大指示 */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: "rgba(0,255,242,0.05)" }}>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(0,255,242,0.15)", border: "1px solid #00fff240" }}>
                      <Maximize2 className="w-4 h-4" style={{ color: "#00fff2" }} />
                      <span className="text-xs font-mono" style={{ color: "#00fff2" }}>点击放大</span>
                    </div>
                  </div>
                </div>
                {/* 查看按钮 */}
                <div className="flex-shrink-0 flex justify-center">
                  <button
                    type="button"
                    onClick={() => window.open("http://localhost:5173/", "_blank")}
                    className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-all hover:brightness-110"
                    style={{ background: "#00fff215", color: "#00fff2", border: "1px solid #00fff240" }}
                  >
                    查看
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ===== 图片放大弹窗 ===== */}
        <AnimatePresence>
          {imgZoom && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-8"
              style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)" }}
              onClick={() => setImgZoom(false)}
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative w-full max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden"
                style={{ border: "2px solid #00fff240", boxShadow: "0 0 80px #00fff230" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="h-1" style={{ background: "linear-gradient(90deg, #00fff2, #0088ff)" }} />
                <div className="relative w-full h-[75vh]">
                  <Image
                    src="/RD/screen.png"
                    alt="GitNexus 实机演示"
                    fill
                    className="object-contain"
                    style={{ filter: "brightness(0.95) contrast(1.05)" }}
                  />
                </div>
                <button
                  onClick={() => setImgZoom(false)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-all hover:opacity-80"
                  style={{ background: "#1a1a1a", border: "1px solid #333" }}
                >
                  <X className="w-4 h-4" style={{ color: "#888" }} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 底边装饰线 */}
        <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: "100%", opacity: 1 }} transition={{ delay: 0.8 }}
          className="absolute bottom-4 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #00fff225, transparent)" }} />
      </div>
    </>
  );
}

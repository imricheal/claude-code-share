"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Layout,
  FileText,
  Bug,
  Sparkles,
  Layers,
  X,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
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
export function SlideGitNexus() {
  const [modal, setModal] = useState<{
    type: string;
    title: string;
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
            accentColor={modal.accentColor}
            Icon={modal.Icon}
            onClose={closeModal}
          >
            {modal.type === "skill1" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  官方标准级前端设计规范 Skill，由 Anthropic 官方维护。强制统一排版、色彩、间距、层级、动效等设计规范，输出接近真实设计师水准的生产级界面。
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "企业级规范", desc: "响应式布局、深色模式、WCAG 无障碍基础", color: "#f0ff00" },
                    { label: "组件设计", desc: "生产级页面结构、组件设计规范", color: "#00fff2" },
                    { label: "技术栈覆盖", desc: "HTML/CSS/JS、Tailwind、React 组件美化", color: "#ff00ff" },
                    { label: "适用场景", desc: "企业后台、官网、Dashboard 等正式界面", color: "#4ade80" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="text-sm font-mono font-bold mb-2" style={{ color: item.color }}>{item.label}</div>
                      <div className="text-sm font-mono" style={{ color: "#888" }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modal.type === "skill2" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  一个集成了 58+ 大厂官方设计系统的 AI 前端 Skill，旨在彻底解决 AI 生成 UI"不专业、风格混乱"的核心痛点。
                </p>
                <div className="space-y-4">
                  {[
                    { label: "海量规范集成", desc: "内置 Apple、Claude、Stripe、Linear 等 58+ 顶级品牌官方设计规范", color: "#00fff2" },
                    { label: "一键精准复刻", desc: "无需复杂描述，直接指定大厂名称，即可生成符合原厂标准的专业级 UI", color: "#f0ff00" },
                    { label: "规范自动输出", desc: "自动生成包含色彩、排版、组件、交互的完整 DESIGN.md 文档", color: "#ff00ff" },
                    { label: "代码直出", desc: "完美兼容 Tailwind、React、Vue，输出可直接部署的生产级代码", color: "#4ade80" },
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

            {modal.type === "skill3" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  让 Claude 真正"看见并操作浏览器"。基于 Playwright 提供真实浏览器环境，可打开页面、截图、获取 DOM、查看控制台日志，模拟点击、输入、滚动。
                </p>
                <div className="space-y-4">
                  {[
                    { label: "实时预览", desc: "前端页面截图预览，所见即所得", color: "#00fff2" },
                    { label: "错误排查", desc: "JS 错误排查、控制台日志分析", color: "#4ade80" },
                    { label: "布局检查", desc: "响应式布局检查（手机 / 平板视图）", color: "#f0ff00" },
                    { label: "持续调试", desc: "跨轮次保持页面会话，支持持续调试", color: "#ff00ff" },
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

            {modal.type === "skill4" && (
              <div className="space-y-5">
                <p className="text-base font-mono leading-relaxed" style={{ color: "#888" }}>
                  一站式顶级 UI + UX 设计能力天花板。集成设计系统、用户体验、交互逻辑、视觉美感，兼顾"好看"与"好用"，自动输出组件规范、交互状态、用户路径思考。
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "完整方案", desc: "后台、App、中台，产品级 UI/UX 方案", color: "#ff00ff" },
                    { label: "流程设计", desc: "表单、步骤、弹窗、反馈机制", color: "#f0ff00" },
                    { label: "设计系统", desc: "色彩、字体、组件规范搭建", color: "#00fff2" },
                    { label: "高保真原型", desc: "可直接开发的代码 + 高保真原型", color: "#4ade80" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl" style={{ background: "#111", border: `1px solid ${item.color}30` }}>
                      <div className="text-sm font-mono font-bold mb-2" style={{ color: item.color }}>{item.label}</div>
                      <div className="text-sm font-mono" style={{ color: "#888" }}>{item.desc}</div>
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
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: `linear-gradient(#ff00ff 1px, transparent 1px), linear-gradient(90deg, #ff00ff 1px, transparent 1px)`, backgroundSize: "48px 48px" }} />

        {/* 装饰 */}
        <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">$</div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-30">
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#ff00ff] text-glow-cyan">AI Skills</span>
            <span className="text-[#555] font-normal"> 推荐</span>
          </h2>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-sm font-mono leading-relaxed" style={{ color: "#666" }}>
          <span style={{ color: "#ff00ff" }}>//</span> 前端开发必备技能推荐，让 AI 辅助开发更高效
        </motion.p>

        {/* 效果对比按钮 */}
        <motion.a
          href="https://frontend-design-skills-showcase.pages.dev/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-1 w-max mt-2 mb-4 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all hover:brightness-110 z-30 relative cursor-pointer"
          style={{ background: "linear-gradient(135deg, #ff00ff20, #00fff220)", border: "1px solid #ff00ff50", color: "#ff00ff" }}
        >
          <ExternalLink className="w-3 h-3" />
          查看效果对比
        </motion.a>

        {/* ===== 主内容区 ===== */}
        <div className="relative z-10 flex-1 grid grid-cols-2 gap-4 min-h-0">

          {/* 技能卡片 1: frontend-design */}
          <ClickableCard
            onClick={() => setModal({ type: "skill1", title: "Frontend Design", accentColor: "#f0ff00", Icon: Layout })}
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
          >
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <div className="h-1.5" style={{ background: "linear-gradient(90deg, #f0ff00, #eab308)" }} />
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#f0ff0018", border: "2px solid #f0ff0040" }}>
                    <Layout className="w-7 h-7" style={{ color: "#f0ff00" }} />
                  </div>
                  <div>
                    <div className="text-xl font-mono font-bold" style={{ color: "#f0ff00" }}>Frontend Design</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>Anthropic 官方 · 官方规范基础</div>
                  </div>
                </div>
                <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                  官方标准级前端设计规范 Skill，强制统一排版、色彩、间距、层级、动效等设计规范。拒绝 AI 常见的"丑界面"，输出接近真实设计师水准。
                </div>
                <div className="flex flex-wrap gap-2">
                  {["标准稳定", "企业规范", "响应式", "WCAG"].map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded text-xs font-mono" style={{ background: "#f0ff0015", color: "#f0ff00", border: "1px solid #f0ff0030" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-auto pt-2" style={{ color: "#555" }}>
                  <span className="text-xs font-mono">点击查看详情</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          </ClickableCard>

          {/* 技能卡片 2: awesome-design-md */}
          <ClickableCard
            onClick={() => setModal({ type: "skill2", title: "Awesome Design MD", accentColor: "#00fff2", Icon: Sparkles })}
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
          >
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="h-1.5" style={{ background: "linear-gradient(90deg, #00fff2, #0088ff)" }} />
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#00fff218", border: "2px solid #00fff240" }}>
                    <Sparkles className="w-7 h-7" style={{ color: "#00fff2" }} />
                  </div>
                  <div>
                    <div className="text-xl font-mono font-bold" style={{ color: "#00fff2" }}>Awesome Design MD</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>58+ 大厂设计系统集成</div>
                  </div>
                </div>
                <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                  集成 Apple、Claude、Stripe、Linear 等 58+ 顶级品牌官方设计规范，一键生成符合原厂标准的专业级 UI，自动输出 DESIGN.md 文档。
                </div>
                <div className="flex flex-wrap gap-2">
                  {["58+ 大厂", "DESIGN.md", "代码直出", "一键复刻"].map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded text-xs font-mono" style={{ background: "#00fff215", color: "#00fff2", border: "1px solid #00fff230" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-auto pt-2" style={{ color: "#555" }}>
                  <span className="text-xs font-mono">点击查看详情</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          </ClickableCard>

          {/* 技能卡片 3: dev-browser */}
          <ClickableCard
            onClick={() => setModal({ type: "skill3", title: "Dev Browser", accentColor: "#4ade80", Icon: Bug })}
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
          >
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <div className="h-1.5" style={{ background: "linear-gradient(90deg, #4ade80, #22c55e)" }} />
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#4ade8018", border: "2px solid #4ade8040" }}>
                    <Bug className="w-7 h-7" style={{ color: "#4ade80" }} />
                  </div>
                  <div>
                    <div className="text-xl font-mono font-bold" style={{ color: "#4ade80" }}>Dev Browser</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>前端可视化 · 调试神器</div>
                  </div>
                </div>
                <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                  让 Claude 真正"看见并操作浏览器"。基于 Playwright 提供真实浏览器环境，可打开页面、截图、获取 DOM、查看控制台日志，模拟交互操作。
                </div>
                <div className="flex flex-wrap gap-2">
                  {["实时预览", "截图取证", "DOM 操作", "跨轮次调试"].map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded text-xs font-mono" style={{ background: "#4ade8015", color: "#4ade80", border: "1px solid #4ade8030" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-auto pt-2" style={{ color: "#555" }}>
                  <span className="text-xs font-mono">点击查看详情</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          </ClickableCard>

          {/* 技能卡片 4: ui-ux-pro-max */}
          <ClickableCard
            onClick={() => setModal({ type: "skill4", title: "UI/UX Pro Max", accentColor: "#ff00ff", Icon: Palette })}
            className="rounded-2xl overflow-hidden flex flex-col"
            style={{ background: "#0d0d0d", border: "1px solid #1e1e1e" }}
          >
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="h-1.5" style={{ background: "linear-gradient(90deg, #ff00ff, #8b5cf6)" }} />
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#ff00ff18", border: "2px solid #ff00ff40" }}>
                    <Palette className="w-7 h-7" style={{ color: "#ff00ff" }} />
                  </div>
                  <div>
                    <div className="text-xl font-mono font-bold" style={{ color: "#ff00ff" }}>UI/UX Pro Max</div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>全链路专家级 · UI/UX 天花板</div>
                  </div>
                </div>
                <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                  一站式顶级 UI + UX 设计能力天花板。集成设计系统、用户体验、交互逻辑、视觉美感，兼顾"好看"与"好用"，自动输出组件规范与用户路径。
                </div>
                <div className="flex flex-wrap gap-2">
                  {["设计系统", "流程设计", "高保真", "可直接开发"].map((tag) => (
                    <span key={tag} className="px-2 py-1 rounded text-xs font-mono" style={{ background: "#ff00ff15", color: "#ff00ff", border: "1px solid #ff00ff30" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-auto pt-2" style={{ color: "#555" }}>
                  <span className="text-xs font-mono">点击查看详情</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          </ClickableCard>
        </div>

        {/* 底边装饰线 */}
        <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: "100%", opacity: 1 }} transition={{ delay: 0.5 }}
          className="absolute bottom-4 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #ff00ff25, transparent)" }} />
      </div>
    </>
  );
}

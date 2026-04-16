"use client";

import { motion } from "framer-motion";
import {
  Code2,
  FolderOpen,
  FileText,
  Bug,
  Zap,
  Globe,
  BookMarked,
  CheckCircle2,
} from "lucide-react";

/* ============================================================
   主组件
   ============================================================ */
export function SlideMakePlan() {
  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden">

      {/* ===== 顶部背景装饰 ===== */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        {/* 右上角渐变 */}
        <div
          className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, #00fff208 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ===== 右上角装饰 ===== */}
      <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">@</div>

      {/* ===== Header ===== */}
      <div className="relative z-10 px-8 pt-6 pb-0">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <h2 className="text-5xl font-bold mb-2">
            <span className="text-[#00fff2] text-glow-cyan">CLAUDE.md</span>
            <span className="text-[#555] font-normal"> 项目指令文件</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-mono leading-relaxed mb-5"
          style={{ color: "#666" }}
        >
          <span style={{ color: "#00fff2" }}>//</span>{" "}
          在项目根目录放置 <span style={{ color: "#ccc" }}>CLAUDE.md</span>，
          告诉 Claude 你的团队规范、编码约定、工作流程 — 无需重复解释，AI 每次自动遵循
        </motion.p>
      </div>

      {/* ===== 主内容区：左右分栏 ===== */}
      <div className="relative z-10 flex-1 flex gap-0 px-8 pb-6 min-h-0">

        {/* ===== 左侧：核心机制 ===== */}
        <div className="w-[38%] flex flex-col pr-6 border-r" style={{ borderColor: "#1a1a1a" }}>

          {/* 章节标签 */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-4"
          >
            <div
              className="font-mono font-black text-4xl leading-none"
              style={{ color: "#444" }}
            >
              01
            </div>
            
            <span className="text-base font-mono font-bold" style={{ color: "#ccc" }}>核心机制</span>
          </motion.div>

          {/* 机制列表 */}
          <div className="space-y-3 flex-1">
            {[
              {
                num: "A",
                icon: Zap,
                title: "会话启动时自动加载",
                body: "Claude Code 每次启动自动读取项目根目录的 CLAUDE.md",
                color: "#00fff2",
              },
              {
                num: "B",
                icon: Globe,
                title: "注入到系统上下文",
                body: "文件内容作为系统提示的一部分，贯穿整个会话",
                color: "#f0ff00",
              },
              {
                num: "C",
                icon: BookMarked,
                title: "跨会话持久生效",
                body: "只需写一次，每次会话都遵循，无需手动复制粘贴",
                color: "#4ade80",
              },
              {
                num: "D",
                icon: CheckCircle2,
                title: "支持多级文件引用",
                body: "可通过 @AGENTS.md 引用同目录其他 .md 文件",
                color: "#22d3ee",
              },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.08 }}
                className="group flex items-start gap-4 rounded-xl p-4 transition-all cursor-default"
                style={{
                  background: "#0c0c0c",
                  border: "1px solid #1e1e1e",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = item.color + "40";
                  (e.currentTarget as HTMLElement).style.background = item.color + "08";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#1e1e1e";
                  (e.currentTarget as HTMLElement).style.background = "#0c0c0c";
                }}
              >
                {/* 序号圆 */}
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs flex-shrink-0 mt-0.5"
                  style={{ background: item.color + "20", color: item.color, border: `1px solid ${item.color}40` }}
                >
                  {item.num}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base font-mono font-semibold mb-1" style={{ color: "#ddd" }}>
                    {item.title}
                  </div>
                  <div className="text-sm font-mono leading-relaxed" style={{ color: "#888" }}>
                    {item.body}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>


        </div>

        {/* ===== 右侧：真实案例 ===== */}
        <div className="flex-1 flex flex-col pl-6">

          {/* 章节标签 */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-4"
          >
            <div
              className="font-mono font-black text-3xl leading-none"
              style={{ color: "#333" }}
            >
              02
            </div>
            <span className="text-base font-mono font-bold" style={{ color: "#ccc" }}>真实案例</span>
          </motion.div>

          {/* 案例 2×2 网格 */}
          <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
            {/* 案例一：编码规范 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "#0c0c0c", border: "1px solid #1e1e1e" }}
            >
              {/* 顶部色条 */}
              <div className="h-1 flex-shrink-0" style={{ background: "linear-gradient(90deg, #4ade80, #22c55e)" }} />

              {/* 头部 */}
              <div className="flex items-center gap-2 px-4 pt-3 pb-2">
                <Code2 className="w-4 h-4" style={{ color: "#4ade80" }} />
                <span className="text-sm font-mono font-semibold" style={{ color: "#4ade80" }}>
                  编码规范
                </span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80" }} />
                  <span className="text-xs font-mono" style={{ color: "#333" }}>.md</span>
                </div>
              </div>

              {/* 代码内容 */}
              <div className="flex-1 px-4 pb-3 overflow-hidden">
                <div className="h-full rounded-lg p-3 font-mono text-sm leading-relaxed overflow-y-auto code-scroll" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div style={{ color: "#888" }}>## 编码规范</div>
                  <div style={{ color: "#555" }}>---</div>
                  <div><span style={{ color: "#4ade80" }}>- ESLint</span> <span style={{ color: "#555" }}>规范代码风格</span></div>
                  <div><span style={{ color: "#4ade80" }}>- Tailwind</span> <span style={{ color: "#555" }}>统一样式命名</span></div>
                  <div><span style={{ color: "#4ade80" }}>- TDD</span> <span style={{ color: "#555" }}>开发流程，先测后写</span></div>
                  <div><span style={{ color: "#4ade80" }}>- 组件</span> <span style={{ color: "#555" }}>PascalCase</span></div>
                  <div><span style={{ color: "#4ade80" }}>- Hooks</span> <span style={{ color: "#555" }}>camelCase · use开头</span></div>
                </div>
              </div>
            </motion.div>

            {/* 案例二：工作规范 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "#0c0c0c", border: "1px solid #1e1e1e" }}
            >
              <div className="h-1 flex-shrink-0" style={{ background: "linear-gradient(90deg, #f0ff00, #eab308)" }} />
              <div className="flex items-center gap-2 px-4 pt-3 pb-2">
                <FolderOpen className="w-4 h-4" style={{ color: "#f0ff00" }} />
                <span className="text-sm font-mono font-semibold" style={{ color: "#f0ff00" }}>
                  工作规范
                </span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#f0ff00" }} />
                  <span className="text-xs font-mono" style={{ color: "#333" }}>.md</span>
                </div>
              </div>
              <div className="flex-1 px-4 pb-3 overflow-hidden">
                <div className="h-full rounded-lg p-3 font-mono text-sm leading-relaxed overflow-y-auto code-scroll" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div style={{ color: "#888" }}>## 工作流程</div>
                  <div style={{ color: "#333" }}>---</div>
                  <div><span style={{ color: "#f0ff00" }}>1.</span> <span style={{ color: "#888" }}>提交前运行 pnpm lint</span></div>
                  <div><span style={{ color: "#f0ff00" }}>2.</span> <span style={{ color: "#888" }}>PR 必须包含测试覆盖</span></div>
                  <div><span style={{ color: "#f0ff00" }}>3.</span> <span style={{ color: "#888" }}>合并前需 2 人 review</span></div>
                  <div><span style={{ color: "#f0ff00" }}>4.</span> <span style={{ color: "#888" }}>禁止 push 到 main</span></div>
                  <div><span style={{ color: "#f0ff00" }}>5.</span> <span style={{ color: "#888" }}>Conventional Commits</span></div>
                </div>
              </div>
            </motion.div>

            {/* 案例三：路径设置 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 }}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "#0c0c0c", border: "1px solid #1e1e1e" }}
            >
              <div className="h-1 flex-shrink-0" style={{ background: "linear-gradient(90deg, #22d3ee, #06b6d4)" }} />
              <div className="flex items-center gap-2 px-4 pt-3 pb-2">
                <FileText className="w-4 h-4" style={{ color: "#22d3ee" }} />
                <span className="text-sm font-mono font-semibold" style={{ color: "#22d3ee" }}>
                  路径设置
                </span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#22d3ee" }} />
                  <span className="text-xs font-mono" style={{ color: "#333" }}>.md</span>
                </div>
              </div>
              <div className="flex-1 px-4 pb-3 overflow-hidden">
                <div className="h-full rounded-lg p-3 font-mono text-sm leading-relaxed overflow-y-auto code-scroll" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div style={{ color: "#888" }}>## 路径约定</div>
                  <div style={{ color: "#333" }}>---</div>
                  <div><span style={{ color: "#555" }}>logs/</span> <span style={{ color: "#888" }}>日志输出目录</span></div>
                  <div><span style={{ color: "#555" }}>data/</span> <span style={{ color: "#888" }}>结构化数据目录</span></div>
                  <div><span style={{ color: "#555" }}>docs/</span> <span style={{ color: "#888" }}>项目文档目录</span></div>
                  <div><span style={{ color: "#555" }}>dist/</span> <span style={{ color: "#888" }}>构建产物目录</span></div>
                  <div><span style={{ color: "#555" }}>src/</span> <span style={{ color: "#888" }}>源代码目录</span></div>
                </div>
              </div>
            </motion.div>

            {/* 案例四：报错日志 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.54 }}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "#0c0c0c", border: "1px solid #1e1e1e" }}
            >
              <div className="h-1 flex-shrink-0" style={{ background: "linear-gradient(90deg, #ff6b6b, #ef4444)" }} />
              <div className="flex items-center gap-2 px-4 pt-3 pb-2">
                <Bug className="w-4 h-4" style={{ color: "#ff6b6b" }} />
                <span className="text-sm font-mono font-semibold" style={{ color: "#ff6b6b" }}>
                  报错日志
                </span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#ff6b6b" }} />
                  <span className="text-xs font-mono" style={{ color: "#333" }}>.md</span>
                </div>
              </div>
              <div className="flex-1 px-4 pb-3 overflow-hidden">
                <div className="h-full rounded-lg p-3 font-mono text-sm leading-relaxed overflow-y-auto code-scroll" style={{ background: "#080808", border: "1px solid #1a1a1a" }}>
                  <div style={{ color: "#888" }}>## 报错处理</div>
                  <div style={{ color: "#333" }}>---</div>
                  <div><span style={{ color: "#ff6b6b" }}>on Error:</span></div>
                  <div><span style={{ color: "#ff6b6b" }}>→</span> <span style={{ color: "#888" }}>读 logs/error.log</span></div>
                  <div><span style={{ color: "#ff6b6b" }}>→</span> <span style={{ color: "#888" }}>定位 stack trace</span></div>
                  <div><span style={{ color: "#ff6b6b" }}>→</span> <span style={{ color: "#888" }}>分析上下文原因</span></div>
                  <div><span style={{ color: "#ff6b6b" }}>→</span> <span style={{ color: "#888" }}>给出修复建议</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ===== 底边装饰线 ===== */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "100%", opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00fff225, transparent)" }}
      />

      <style>{`
        .code-scroll::-webkit-scrollbar { width: 3px; }
        .code-scroll::-webkit-scrollbar-track { background: #080808; }
        .code-scroll::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }
      `}</style>
    </div>
  );
}

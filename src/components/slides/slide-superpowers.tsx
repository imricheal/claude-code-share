"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Brain, GitBranch, ListChecks, TestTube, Search, Rocket } from "lucide-react";

/* ============================================================
   每个卡片的打字机配置（按卡片顺序排列，索引 0/1/2）
   ============================================================ */
const TYPEWRITER_CONFIGS = [
  // ── 0: Brainstorming（黄色 #f0ff00）────────────────────────────
  {
    phase1: {
      speed: 25,
      isHtml: false,
      text: "$ 我想做一个托拉拽的报表系统，现在开始跟我来一段头脑风暴，细化下需求，并将需求生成md文档",
    },
    phase2: {
      speed: 10,
      text: `$ 好的，我们来头脑风暴一下拖拽报表系统！──先问几个关键问题，帮助你理清方向：
───────────────────────────────────────────────────────────────────────
1. 核心场景
───────────────────────────────────────────────────────────────────────
- 这个报表系统是给谁用的？（业务人员？技术人员？管理层？）
- 主要用来做什么类型的报表？（财务报表？数据看板？运营报表？）
2. 拖拽交互
- 你说的拖拽是指：把字段拖到画布上自由布局？
- 还是预设模板+组件拼装？
- 需要支持组件的resize、嵌套、层级调整吗？
3. 数据源
- 数据从哪里来？（Excel导入？数据库直连？API？）
- 是否需要支持SQL查询？
4. 输出形式
- 最终输出是什么？（可交互的Web页面？可导出的PDF/Excel？打印？）
- 报表是否需要支持参数筛选、钻取、刷新？
5. 技术偏好
- 有偏好的技术栈吗？（React/Vue/Angular？前端主导还是全栈？）
- 是否已有现成项目框架？
---
你目前脑海中有没有初步的原型或参考产品？（比如帆软、PowerBI、或者某个你喜欢的拖拽类产品）`,
      isHtml: false,
    },
  },
  // ── 1: Make-plan（青色 #00fff2）─────────────────────────────────
  {
    phase1: {
      speed: 25,
      isHtml: false,
      text: "$ 先制定计划，拆分任务，然后做个简单的demo吧",
    },
    phase2: {
      speed: 10,
      text: `# 制定计划 - 拖拽报表系统
$ ai --workflow --make-plan --split-task

# 📋 任务拆解（2-5分钟子任务）
1. ■ 搭建项目基础框架
   ├─ 初始化Vue3+Vite项目
   ├─ 集成Tailwind CSS+daisyUI
   └─ 搭建路由与基础布局
2. □ 实现属性配置面板
   ├─ 开发组件属性表单
   ├─ 实现样式实时预览
   └─ 开发数据绑定配置
3. □ 实现单元格表格画布
4. □ 实现数据预览与导出`,
      isHtml: false,
    },
  },
  // ── 2: TDD（绿色 #00ff66）───────────────────────────────────────
  {
    phase1: {
      speed: 25,
      text: "$ 给拖拽报表系统的画布组件做边界校验功能，走TDD流程",
      isHtml: false,
    },
    phase2: {
      speed: 8,
      text: `// 【TDD对话-AI】：收到，严格遵循TDD流程实现，先写最小代码过测
// ==============================================
// GREEN 阶段：写最小可用代码，仅满足测试通过
export function checkDragBoundary(dragPos, compSize, canvasSize) {
  // 计算边界极值
  const maxX = canvasSize.width - compSize.width
  const maxY = canvasSize.height - compSize.height
  // 修正坐标，仅满足测试用例
  const x = Math.max(0, Math.min(dragPos.x, maxX))
  const y = Math.max(0, Math.min(dragPos.y, maxY))
  return { x, y }
}

// 【测试结果】✅ 4个用例全部通过，核心功能符合预期

// 【TDD对话-AI】：进入重构阶段，优化代码健壮性，不改变原有功能
// ==============================================
// REFACTOR 阶段：重构优化，增加入参校验、边界兜底
export function checkDragBoundary(dragPos, compSize, canvasSize) {
  // 入参合法性兜底
  if (!dragPos || !compSize || !canvasSize) return { x: 0, y: 0 }

  // 边界极值计算，抽离可复用配置
  const boundary = {
    minX: 0,
    maxX: canvasSize.width - compSize.width,
    minY: 0,
    maxY: canvasSize.height - compSize.height
  }

  // 坐标修正，逻辑更清晰，可扩展性更强
  return {
    x: Math.max(boundary.minX, Math.min(dragPos.x, boundary.maxX)),
    y: Math.max(boundary.minY, Math.min(dragPos.y, boundary.maxY))
  }
}

// 【回归测试结果】✅ 原有4个用例全量通过，新增异常入参用例全部通过
// 🎉 TDD全流程闭环完成，功能交付无回归风险`,
      isHtml: false,
    },
  },
];

/* ============================================================
   打字机盒子组件
   ============================================================ */
function TypewriterBox({ mod, cardIndex }: { mod: (typeof focusModules)[0]; cardIndex: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const phaseRef = useRef<0 | 1 | 2>(0); // 0=未开始 1=第一段完成 2=第二段完成
  const isTypingRef = useRef(false);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const config = TYPEWRITER_CONFIGS[cardIndex];

  // --- 清除所有定时器 + 重置状态 ---
  const clearAll = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    isTypingRef.current = false;
    phaseRef.current = 0;
    if (containerRef.current) containerRef.current.innerHTML = "";
    if (cursorRef.current) cursorRef.current.style.animationPlayState = "running";
  };

  // --- 插入单个字符到容器（保留格式） ---
  const appendChar = (ch: string) => {
    if (!containerRef.current) return;
    if (ch === "\n") {
      containerRef.current.appendChild(document.createElement("br"));
    } else if (ch === " ") {
      containerRef.current.appendChild(document.createTextNode(" "));
    } else if (ch === "$") {
      // $ 符号用主题色高亮显示
      const span = document.createElement("span");
      span.textContent = "$";
      span.style.color = mod.color;
      containerRef.current.appendChild(span);
    } else {
      const span = document.createElement("span");
      span.textContent = ch;
      containerRef.current.appendChild(span);
    }
  };

  // --- 驱动逐字打字，返回 Promise（全部打完时 resolve） ---
  const typeChars = (chars: string[], interval: number): Promise<void> => {
    return new Promise((resolve) => {
      let idx = 0;

      const tick = () => {
        if (idx >= chars.length) {
          resolve();
          return;
        }
        appendChar(chars[idx]);
        idx++;

        // 自动跟随滚动
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }

        // 打字期间停止光标闪烁，打完恢复
        if (cursorRef.current) {
          cursorRef.current.style.animationPlayState = "paused";
        }

        const t = setTimeout(tick, interval);
        timersRef.current.push(t);
      };

      tick();
    });
  };

  // --- 在内容末尾追加空行 ---
  const appendBlankLines = (count: number) => {
    if (!containerRef.current) return;
    for (let i = 0; i < count; i++) {
      containerRef.current.appendChild(document.createElement("br"));
    }
  };

  // --- 第一段：卡片动画完成后自动触发 ---
  const startPhase1 = () => {
    if (isTypingRef.current || phaseRef.current !== 0) return;
    isTypingRef.current = true;

    if (config.phase1.isHtml) {
      // HTML 内容直接渲染，无需打字动画
      if (containerRef.current) {
        containerRef.current.innerHTML = config.phase1.text;
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
      isTypingRef.current = false;
      phaseRef.current = 1;
      if (cursorRef.current) cursorRef.current.style.animationPlayState = "running";
    } else {
      const chars = config.phase1.text.split("");
      typeChars(chars, config.phase1.speed).then(() => {
        isTypingRef.current = false;
        phaseRef.current = 1;
        if (cursorRef.current) cursorRef.current.style.animationPlayState = "running";
      });
    }
  };

  // --- 第二段：点击内容区触发 ---
  const handleContentClick = (e: React.MouseEvent) => {
    // 非内容区点击（顶部栏）不触发
    const target = e.target as HTMLElement;
    if (target.closest('[data-topbar]')) return;

    if (isTypingRef.current) return;
    if (phaseRef.current !== 1) return;

    // 边框高亮 100ms 闪烁反馈
    if (containerRef.current) {
      const parent = containerRef.current.closest(".tw-border-flash") as HTMLElement;
      if (parent) {
        const prev = parent.style.borderColor;
        parent.style.borderColor = mod.color;
        parent.style.boxShadow = `0 0 20px ${mod.color}60`;
        setTimeout(() => {
          parent.style.borderColor = prev;
          parent.style.boxShadow = "";
        }, 100);
      }
    }

    isTypingRef.current = true;
    appendBlankLines(2);

    if (config.phase2.isHtml) {
      // HTML 内容直接渲染
      if (containerRef.current) {
        containerRef.current.innerHTML += config.phase2.text;
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
      isTypingRef.current = false;
      phaseRef.current = 2;
      if (cursorRef.current) cursorRef.current.style.animationPlayState = "running";
    } else {
      const chars = config.phase2.text.split("");
      typeChars(chars, config.phase2.speed).then(() => {
        isTypingRef.current = false;
        phaseRef.current = 2;
        if (cursorRef.current) cursorRef.current.style.animationPlayState = "running";
      });
    }
  };

  // --- 组件挂载后，等待卡片动画完成（≈850ms），自动开始第一段 ---
  useEffect(() => {
    const t = setTimeout(startPhase1, 850);
    timersRef.current.push(t);
    return clearAll;
  }, []);

  return (
    <div
      className="flex-1 overflow-y-auto p-5 font-mono text-sm leading-relaxed code-scroll relative"
      style={{ color: "#ccc" }}
      onClick={handleContentClick}
    >
      {/* 打字内容区 */}
      <div ref={containerRef} className="min-h-[1.5em]" />

      {/* 闪烁光标（绝对定位，跟在内容末尾） */}
      <span
        ref={cursorRef}
        style={{
          display: "inline-block",
          width: "2px",
          height: "1em",
          backgroundColor: mod.color,
          verticalAlign: "text-bottom",
          marginLeft: "1px",
          animation: `typewriter-blink 800ms step-end infinite`,
        }}
      />
    </div>
  );
}

/* ============================================================
   卡片展开动画组件
   ============================================================ */
function ExpandedCard({
  mod,
  cardIndex,
  onClose,
}: {
  mod: (typeof focusModules)[0];
  cardIndex: number;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[999] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.75)" }}
    >
      {/* 卡片主体 */}
      <motion.div
        initial={{ width: "33.333%", height: "100%", opacity: 0 }}
        animate={{ width: ["95vw", "90vw", "90vw"], height: ["92vh", "88vh", "85vh"], opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="relative rounded-2xl overflow-hidden flex flex-col"
        style={{
          background: "#111",
          border: `2px solid ${mod.color}60`,
          boxShadow: `0 0 60px ${mod.color}40, 0 0 120px ${mod.color}20`,
        }}
      >
        {/* ===== 标题栏 ===== */}
        <motion.div
          initial={{ flexDirection: "column", padding: "20px" }}
          animate={{ flexDirection: "row", padding: "16px 24px" }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeInOut" }}
          className="flex items-center gap-4"
          style={{
            borderBottom: `1px solid ${mod.color}30`,
            background: "linear-gradient(180deg, #1a1a1a 0%, #111 100%)",
            minHeight: "72px",
          }}
        >
          {/* 图标 */}
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 rounded-xl blur-md" style={{ backgroundColor: `${mod.color}40` }} />
            <div
              className="relative w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: "#0a0a0a", border: `1px solid ${mod.color}50` }}
            >
              <mod.icon className="w-6 h-6" style={{ color: mod.color }} />
            </div>
          </div>

          {/* 标题 + 横排列表项 */}
          <div className="flex items-center gap-6 flex-wrap">
            <h2
              className="text-xl font-bold font-mono flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${mod.color}, ${mod.color}cc)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {mod.title}
            </h2>
            <span className="text-sm font-mono flex-shrink-0" style={{ color: `${mod.color}99` }}>
              {mod.subtitle}
            </span>
            <div className="flex items-center gap-4 flex-wrap">
              {mod.items.map((item, idx) => (
                <span key={idx} className="text-sm font-mono flex items-center gap-1" style={{ color: "#aaa" }}>
                  <span style={{ color: mod.color }}>›</span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="ml-auto flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:opacity-80"
            style={{ background: "#1a1a1a", border: `1px solid ${mod.color}40`, color: mod.color }}
          >
            ✕
          </button>
        </motion.div>

        {/* ===== 终端代码框 ===== */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.65 }}
          className="flex-1 flex flex-col overflow-hidden mx-4 mb-4 rounded-xl tw-border-flash"
          style={{ border: `1px solid ${mod.color}30`, background: "#0a0a0a" }}
        >
          {/* macOS 风格顶部栏（点击不触发打字） */}
          <div
            data-topbar="true"
            className="flex items-center gap-2 px-4 py-3 flex-shrink-0"
            style={{ background: "#111", borderBottom: `1px solid #222` }}
          >
            <div className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
            <span className="ml-3 text-xs font-mono" style={{ color: "#555" }}>
              terminal — {mod.title} 演示
            </span>
          </div>

          {/* ===== 打字机内容区 ===== */}
          <TypewriterBox mod={mod} cardIndex={cardIndex} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ============================================================
   六个步骤（保持不变）
   ============================================================ */
const workflowSteps = [
  { icon: Brain, short: "头脑风暴", color: "#f0ff00" },
  { icon: GitBranch, short: "隔离分支", color: "#00fff2" },
  { icon: ListChecks, short: "制定计划", color: "#00ff66" },
  { icon: TestTube, short: "测试驱动", color: "#ff00ff" },
  { icon: Search, short: "代码审查", color: "#00fff2" },
  { icon: Rocket, short: "完成合并", color: "#f0ff00" },
];

/* ============================================================
   三个卡片数据
   ============================================================ */
const focusModules = [
  {
    icon: Brain,
    title: "Brainstorming",
    subtitle: "头脑风暴",
    items: ["苏格拉底式提问，细化需求", "分块展示设计方案", "多方案探索对比"],
    highlight: "AI 不会直接写代码，而是先问清楚你要做什么",
    color: "#f0ff00",
  },
  {
    icon: ListChecks,
    title: "Make-plan",
    subtitle: "制定计划",
    items: ["将任务拆解为 2-5 分钟子任务", "每个任务有精确文件路径", "Subagent 执行避免上下文污染"],
    highlight: "子任务交给 Subagent，长时工作不再丢失上下文",
    color: "#00fff2",
  },
  {
    icon: TestTube,
    title: "TDD",
    subtitle: "测试驱动",
    items: ["RED - 先写失败测试", "GREEN - 写最小代码通过", "REFACTOR - 重构优化"],
    highlight: "测试写在代码之前，保证代码质量",
    color: "#00ff66",
  },
];

/* ============================================================
   主组件
   ============================================================ */
export function SlideSuperpowers() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCardClick = (index: number) => {
    if (isAnimating || expandedIndex !== null) return;
    setIsAnimating(true);
    setExpandedIndex(index);
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => setIsAnimating(false), 1200);
  };

  const handleClose = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setExpandedIndex(null);
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => setIsAnimating(false), 1000);
  };

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  return (
    <div className="w-full h-full flex flex-col px-8 py-6 relative overflow-hidden">
      {/* 背景网格 */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* 装饰终端符号 */}
      <div className="absolute top-8 right-12 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">
        {">_"}
      </div>

      {/* ===== Header ===== */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
        <h2 className="text-5xl font-bold mb-2">
          <span className="text-[#00fff2] text-glow-cyan">Superpowers</span>
          <span className="text-[#555] font-normal"> 工作流</span>
        </h2>
        <p className="text-sm text-[#555] font-mono">
          <span className="text-[#00ff66]">$</span> ai --workflow --verbose
        </p>
      </motion.div>

      {/* ===== 六个步骤节点 ===== */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-8">
        <div className="relative flex items-center justify-between gap-3 px-4">
          <motion.div
            className="absolute top-7 left-0 right-0 h-px mx-4"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            style={{
              background: "linear-gradient(90deg, #f0ff00, #00fff2, #00ff66, #ff00ff, #00fff2, #f0ff00)",
              transformOrigin: "left",
            }}
          />
          {workflowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.short}
                initial={{ opacity: 0, scale: 0.5, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="relative flex flex-col items-center z-10"
              >
                <motion.div
                  className="absolute -inset-2 rounded-full opacity-0"
                  style={{ backgroundColor: `${step.color}20` }}
                  whileHover={{ opacity: 1, scale: 1.3 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  whileHover={{ scale: 1.2, y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer"
                  style={{
                    background: "linear-gradient(135deg, #111 60%, #1a1a1a 100%)",
                    border: `2px solid ${step.color}60`,
                    boxShadow: `0 0 15px ${step.color}30, inset 0 0 10px ${step.color}10`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: step.color }} />
                </motion.div>
                <span className="mt-3 text-xs font-mono font-medium" style={{ color: "#aaa" }}>
                  {step.short}
                </span>
                <div
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-mono font-bold flex items-center justify-center"
                  style={{ backgroundColor: step.color, color: "#000" }}
                >
                  {i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ===== 三个卡片 ===== */}
      <div className="flex-1 grid grid-cols-3 gap-5">
        {focusModules.map((mod, i) => {
          const Icon = mod.icon;
          const isExpanded = expandedIndex === i;
          const isFading = expandedIndex !== null && !isExpanded;

          return (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: isFading ? 0 : 1, scale: isFading ? 0.95 : 1, y: isFading ? 20 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{ visibility: isFading ? "hidden" : "visible" }}
              className="relative group"
            >
              {/* Glow */}
              <div
                className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, ${mod.color}15, transparent)`, boxShadow: `0 0 30px ${mod.color}20` }}
              />

              {/* 点击区域 */}
              <div
                onClick={() => handleCardClick(i)}
                className="relative p-5 rounded-xl bg-[#111] border border-[#222] hover:border-[#333] transition-all h-full cursor-pointer"
              >
                {/* 图标 + 标题 */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative">
                    <div className="absolute inset-0 blur-md" style={{ backgroundColor: `${mod.color}40` }} />
                    <div className="relative w-12 h-12 rounded-xl bg-[#0a0a0a] border border-[#222] flex items-center justify-center">
                      <Icon className="w-5 h-5" style={{ color: mod.color }} />
                    </div>
                  </div>
                  <div>
                    <h3
                      className="text-base font-bold font-mono"
                      style={{
                        background: `linear-gradient(135deg, ${mod.color}, ${mod.color}cc)`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {mod.title}
                    </h3>
                    <p className="text-xs font-mono" style={{ color: `${mod.color}99` }}>
                      {mod.subtitle}
                    </p>
                  </div>
                </div>

                {/* 列表 */}
                <ul className="space-y-2 mb-4">
                  {mod.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm font-mono">
                      <span style={{ color: mod.color }}>›</span>
                      <span style={{ color: "rgba(200,200,200,0.85)" }}>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* 高亮提示 */}
                <div className="mt-auto p-3 rounded-lg border border-[#222] bg-[#0a0a0a]" style={{ borderLeft: `3px solid ${mod.color}` }}>
                  <span className="text-xs font-mono" style={{ color: `${mod.color}bb` }}>
                    {mod.highlight}
                  </span>
                </div>

                {/* 点击提示 */}
                <div className="mt-2 flex items-center justify-end gap-1">
                  <span className="text-[10px] font-mono" style={{ color: "#444" }}>
                    点击查看详情
                  </span>
                  <span style={{ color: "#444" }}>›</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ===== Footer ===== */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="text-sm text-[#888] font-mono">核心哲学：</span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#111] border border-[#222] text-[#f0ff00]">TDD</span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#111] border border-[#222] text-[#00fff2]">系统化</span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#111] border border-[#222] text-[#00ff66]">简化</span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-[#111] border border-[#222] text-[#ff00ff]">证据大于声明</span>
        </div>
      </motion.div>

      {/* 底边装饰线 */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "100%", opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00fff2]/20 to-transparent"
      />

      {/* ===== 展开态详情卡片 ===== */}
      {expandedIndex !== null && (
        <ExpandedCard mod={focusModules[expandedIndex]} cardIndex={expandedIndex} onClose={handleClose} />
      )}

      {/* 全局样式 */}
      <style>{`
        @keyframes typewriter-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .code-scroll::-webkit-scrollbar { width: 6px; }
        .code-scroll::-webkit-scrollbar-track { background: #0a0a0a; }
        .code-scroll::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        .code-scroll::-webkit-scrollbar-thumb:hover { background: #444; }
      `}</style>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Settings, FileText, Shield, Brain, Users, Sparkles, Terminal, Plug } from "lucide-react";

const requiredItems = [
  { icon: Settings, name: "setting.json", desc: "权限·钩子配置" },
  { icon: FileText, name: "claude.md", desc: "你是谁·项目说明" },
  { icon: Shield, name: "rules/*.md", desc: "行为规矩·硬性准则" },
  { icon: Brain, name: "memory.md", desc: "记忆索引" },
];

const optionalItems = [
  { icon: Users, name: "Agents", desc: "子代理（独立上下文）" },
  { icon: Sparkles, name: "Skills", desc: "技能模版·工作流" },
  { icon: Terminal, name: "Commands", desc: "斜杠命令" },
  { icon: Plug, name: "MCP", desc: "外部工具服务" },
];

export function SlideLoading() {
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

      {/* 装饰 */}
      <div className="absolute top-6 right-10 font-mono text-[#222] text-7xl font-bold opacity-10 select-none">{ }</div>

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
        className="text-sm font-mono mb-6 leading-relaxed"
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
            <span className="text-base font-mono font-semibold" style={{ color: "#f0ff00" }}>
              每次必读
            </span>
            <span className="text-xs font-mono text-[#555]">启动就塞进上下文</span>
          </div>

          {/* 卡片列表 */}
          <div className="space-y-3 flex-1">
            {requiredItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{
                    background: "#0d0d0d",
                    border: "1px solid #1e1e1e"
                  }}
                >
                  <div
                    className="p-2 rounded-lg"
                    style={{ background: "#f0ff0018" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#f0ff00" }} />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-semibold" style={{ color: "#f0ff00" }}>
                      {item.name}
                    </div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
            <span className="text-base font-mono font-semibold" style={{ color: "#22d3ee" }}>
              按需加载
            </span>
            <span className="text-xs font-mono text-[#555]">声明存在，调用时才读</span>
          </div>

          {/* 卡片列表 */}
          <div className="space-y-3 flex-1">
            {optionalItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{
                    background: "#0d0d0d",
                    border: "1px solid #1e1e1e"
                  }}
                >
                  <div
                    className="p-2 rounded-lg"
                    style={{ background: "#22d3ee18" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "#22d3ee" }} />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-semibold" style={{ color: "#22d3ee" }}>
                      {item.name}
                    </div>
                    <div className="text-xs font-mono" style={{ color: "#666" }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
  );
}

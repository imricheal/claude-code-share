"use client";

import { motion } from "framer-motion";
import { ListTodo, Clock, Target } from "lucide-react";

const phases = [
  {
    phase: "Phase 1",
    title: "项目规划",
    tasks: 8,
    duration: "2h",
    color: "#f0ff00",
    items: ["需求文档编写", "技术方案设计", "数据库设计"],
  },
  {
    phase: "Phase 2",
    title: "基础开发",
    tasks: 12,
    duration: "1.5d",
    color: "#00fff2",
    items: ["后端 API 开发", "数据库实现", "接口联调"],
  },
  {
    phase: "Phase 3",
    title: "前端开发",
    tasks: 10,
    duration: "2d",
    color: "#00ff66",
    items: ["页面组件开发", "状态管理", "样式优化"],
  },
  {
    phase: "Phase 4",
    title: "测试上线",
    tasks: 6,
    duration: "0.5d",
    color: "#ff00ff",
    items: ["功能测试", "性能优化", "部署上线"],
  },
];

export function SlideMakePlan() {
  return (
    <div className="w-full h-full flex flex-col px-8 py-6 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-[#555]">$</span>
          <h2 className="text-4xl font-bold font-mono">
            <span style={{ color: "#00fff2" }}>make-plan</span>
            <span className="text-[#555]"> --init</span>
          </h2>
        </div>
        <p className="text-[#555] text-lg font-mono">// 自动拆解任务，制定可执行计划</p>
      </motion.div>

      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Timeline */}
        <div className="space-y-4">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ x: 4 }}
              className="relative p-5 rounded-xl cursor-pointer transition-all"
              style={{
                background: '#111111',
                border: '1px solid #222',
              }}
            >
              {/* Left color bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl"
                style={{ background: phase.color }}
              />

              <div className="flex items-center justify-between mb-3 pl-3">
                <div className="flex items-center gap-3">
                  <span
                    className="px-2 py-1 rounded text-xs font-mono font-medium"
                    style={{
                      background: `${phase.color}15`,
                      color: phase.color,
                      border: `1px solid ${phase.color}30`
                    }}
                  >
                    {phase.phase}
                  </span>
                  <h3 className="font-semibold text-[#f0f0f0] font-mono">
                    {phase.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-sm font-mono">
                  <span className="flex items-center gap-1" style={{ color: phase.color }}>
                    <ListTodo className="w-4 h-4" />
                    {phase.tasks}t
                  </span>
                  <span className="flex items-center gap-1 text-[#555]">
                    <Clock className="w-4 h-4" />
                    {phase.duration}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pl-3">
                {phase.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-1 rounded text-xs font-mono"
                    style={{
                      background: '#0a0a0a',
                      color: '#666',
                      border: '1px solid #222'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Stats panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: '#111111',
            border: '1px solid #222'
          }}
        >
          {/* Corner decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div className="absolute top-0 right-0 w-px h-16 bg-gradient-to-b from-[#00fff2] to-transparent" />
            <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-[#00fff2] to-transparent" />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div
              className="p-2 rounded-lg"
              style={{
                background: '#00fff215',
                boxShadow: '0 0 15px rgba(0,255,242,0.2)'
              }}
            >
              <Target className="w-5 h-5" style={{ color: "#00fff2" }} />
            </div>
            <h3 className="text-lg font-semibold text-[#f0f0f0] font-mono">计划概览</h3>
          </div>

          <div className="space-y-6 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-[#666] font-mono">总任务数</span>
              <span className="text-3xl font-bold font-mono text-[#f0f0f0]">36</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#666] font-mono">预计工期</span>
              <span className="text-3xl font-bold font-mono text-[#00fff2]">6d</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#666] font-mono">实际用时</span>
              <span className="text-3xl font-bold font-mono" style={{ color: '#00ff66' }}>5.5d</span>
            </div>
          </div>

          {/* Terminal output style */}
          <div
            className="p-4 rounded-lg font-mono text-sm"
            style={{
              background: '#0a0a0a',
              border: '1px solid #00ff6630'
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: '#00ff66' }}>✓</span>
              <span className="text-[#888]">任务完成</span>
            </div>
            <p className="text-[#00ff66]">
              $ efficiency +8%
            </p>
            <p className="text-[#555] mt-2 text-xs">
              // 得益于 AI 辅助开发
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

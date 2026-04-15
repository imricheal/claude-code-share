"use client";

import { motion } from "framer-motion";
import { Brain, Clock, Search, Lightbulb } from "lucide-react";

const memoryTypes = [
  {
    icon: Brain,
    title: "用户记忆",
    desc: "记住用户偏好和习惯",
    color: "#ff00ff",
  },
  {
    icon: Clock,
    title: "项目记忆",
    desc: "存储项目上下文",
    color: "#00fff2",
  },
  {
    icon: Search,
    title: "经验检索",
    desc: "快速查找历史经验",
    color: "#00ff66",
  },
  {
    icon: Lightbulb,
    title: "知识沉淀",
    desc: "积累技术方案",
    color: "#f0ff00",
  },
];

export function SlideMem() {
  return (
    <div className="w-full h-full flex flex-col px-8 py-8 relative overflow-hidden">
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
            <span style={{ color: "#ff00ff" }}>mem</span>
            <span className="text-[#555]"> --system</span>
          </h2>
        </div>
        <p className="text-[#555] text-lg font-mono">// 跨会话记忆，AI 更懂你</p>
      </motion.div>

      {/* Memory type cards */}
      <div className="relative z-10 flex-1 grid grid-cols-2 gap-6">
        {memoryTypes.map((type, i) => {
          const Icon = type.icon;
          return (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="p-6 rounded-xl cursor-pointer transition-all"
              style={{
                background: '#111111',
                border: '1px solid #222'
              }}
            >
              <div
                className="inline-flex p-3 rounded-xl mb-4"
                style={{
                  background: `${type.color}15`,
                  boxShadow: `0 0 20px ${type.color}25`
                }}
              >
                <Icon className="w-6 h-6" style={{ color: type.color }} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#f0f0f0] font-mono">{type.title}</h3>
              <p className="text-sm text-[#666]">{type.desc}</p>

              {/* Decorative line */}
              <div
                className="mt-4 h-px"
                style={{
                  background: `linear-gradient(90deg, ${type.color}50, transparent)`
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Stats panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-8 p-6 rounded-xl"
        style={{
          background: '#111111',
          border: '1px solid #222'
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <span style={{ color: '#ff00ff' }}>//</span>
          <h4 className="font-semibold text-[#f0f0f0] font-mono">实际效果</h4>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {[
            { value: "85%", label: "上下文复用率", color: "#00fff2" },
            { value: "3x", label: "问题解决速度", color: "#00ff66" },
            { value: "60%", label: "重复沟通减少", color: "#f0ff00" }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-4xl font-bold font-mono mb-1"
                style={{
                  color: stat.color,
                  textShadow: `0 0 20px ${stat.color}50`
                }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-[#666] font-mono">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

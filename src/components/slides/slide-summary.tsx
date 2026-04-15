"use client";

import { motion } from "framer-motion";
import { Rocket, BookOpen, GitFork, MessageCircle } from "lucide-react";

const summaryPoints = [
  { label: "开发效率", value: "40%", color: "#00ff66" },
  { label: "代码质量", value: "显著提升", color: "#00fff2" },
  { label: "沟通成本", value: "-50%", color: "#f0ff00" },
  { label: "学习曲线", value: "大幅降低", color: "#ff00ff" },
];

const resources = [
  { icon: BookOpen, label: "完整文档", href: "/docs", color: "#00fff2" },
  { icon: GitFork, label: "GitHub", href: "#", color: "#ff6600" },
  { icon: MessageCircle, label: "交流群", href: "#", color: "#ff00ff" },
];

export function SlideSummary() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 py-16 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-32 h-32">
        <div className="absolute top-0 left-0 w-px h-16 bg-gradient-to-b from-[#00fff2] to-transparent" />
        <div className="absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-[#00fff2] to-transparent" />
      </div>
      <div className="absolute top-0 right-0 w-32 h-32">
        <div className="absolute top-0 right-0 w-px h-16 bg-gradient-to-b from-[#ff00ff] to-transparent" />
        <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-[#ff00ff] to-transparent" />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12 relative z-10"
      >
        {/* Animated logo */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-28 h-28 mx-auto mb-8 rounded-2xl relative"
          style={{
            background: '#111111',
            border: '1px solid #333',
            boxShadow: '0 0 40px rgba(0,255,242,0.2)'
          }}
        >
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, #00fff220, #ff00ff20)',
              }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Rocket className="w-12 h-12" style={{ color: '#00fff2' }} />
          </div>
        </motion.div>

        <h2 className="text-5xl font-bold mb-4 font-mono">
          <span style={{ color: '#00fff2' }}>./</span>
          <span style={{ color: '#ff00ff' }}>init</span>
          <span className="text-[#555]"> --ai</span>
        </h2>
        <p className="text-xl text-[#888] max-w-2xl mx-auto font-mono">
          <span style={{ color: '#00ff66' }}>$</span> 从「会用工具」到「善用工具」
        </p>
        <p className="text-lg text-[#555] mt-2 font-mono">
          <span style={{ color: '#f0ff00' }}>//</span> 让 AI 成为你的开发搭档
        </p>
      </motion.div>

      {/* Stats grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-4 gap-4 mb-12 relative z-10"
      >
        {summaryPoints.map((point, i) => (
          <motion.div
            key={point.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="text-center p-5 rounded-xl"
            style={{
              background: '#111111',
              border: `1px solid ${point.color}30`
            }}
          >
            <div
              className="text-3xl font-bold font-mono mb-1"
              style={{
                color: point.color,
                textShadow: `0 0 20px ${point.color}50`
              }}
            >
              {point.value}
            </div>
            <div className="text-sm font-mono text-[#666]">{point.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Resource links */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex gap-4 relative z-10"
      >
        {resources.map((resource, i) => {
          const Icon = resource.icon;
          return (
            <motion.a
              key={resource.label}
              href={resource.href}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-mono transition-all cursor-pointer"
              style={{
                background: '#111111',
                border: `1px solid ${resource.color}50`,
                color: resource.color
              }}
            >
              <Icon className="w-5 h-5" />
              <span>{resource.label}</span>
            </motion.a>
          );
        })}
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-[#555] font-mono relative z-10"
      >
        <span style={{ color: '#00fff2' }}>{'>'}</span> 感谢聆听 · Q&A
      </motion.p>

      {/* Bottom decorative line */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "100%", opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #00fff230, #ff00ff30, transparent)'
        }}
      />
    </div>
  );
}

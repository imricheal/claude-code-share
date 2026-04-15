"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";

const nodes = [
  { id: "api", label: "API Layer", x: 50, y: 50, type: "backend", color: "#ff00ff" },
  { id: "service", label: "Service", x: 200, y: 150, type: "backend", color: "#00fff2" },
  { id: "dao", label: "DAO", x: 350, y: 250, type: "backend", color: "#00fff2" },
  { id: "db", label: "Database", x: 500, y: 350, type: "data", color: "#00ff66" },
  { id: "cache", label: "Cache", x: 350, y: 350, type: "data", color: "#f0ff00" },
  { id: "fe", label: "Frontend", x: 50, y: 250, type: "frontend", color: "#ff6600" },
];

const edges = [
  { from: "api", to: "service" },
  { from: "service", to: "dao" },
  { from: "dao", to: "db" },
  { from: "dao", to: "cache" },
  { from: "fe", to: "api" },
];

export function SlideGitNexus() {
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
        className="relative z-10 mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-[#555]">$</span>
          <h2 className="text-4xl font-bold font-mono">
            <span style={{ color: "#ff00ff" }}>git-nexus</span>
            <span className="text-[#555]"> --trace</span>
          </h2>
        </div>
        <p className="text-[#555] text-lg font-mono">// 追踪代码调用链路，快速定位问题</p>
      </motion.div>

      <div className="relative z-10 flex-1 flex gap-8">
        {/* Graph visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 rounded-xl p-6 relative overflow-hidden"
          style={{
            background: '#0a0a0a',
            border: '1px solid #222'
          }}
        >
          {/* Glow decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,255,242,0.05) 0%, transparent 70%)'
            }}
          />

          <svg className="w-full h-full absolute inset-0">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00fff2" />
                <stop offset="100%" stopColor="#ff00ff" />
              </linearGradient>
            </defs>

            {edges.map((edge, i) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              return (
                <motion.line
                  key={`${edge.from}-${edge.to}`}
                  x1={fromNode.x + 50}
                  y1={fromNode.y + 20}
                  x2={toNode.x + 50}
                  y2={toNode.y + 20}
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                />
              );
            })}
          </svg>

          <div className="relative z-10 h-full">
            {nodes.map((node, i) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="absolute px-4 py-2 rounded-lg font-mono text-sm font-medium border cursor-pointer hover:scale-105 transition-transform"
                style={{
                  left: node.x,
                  top: node.y,
                  transform: 'translate(-50%, -50%)',
                  background: `${node.color}15`,
                  borderColor: `${node.color}50`,
                  color: node.color,
                  boxShadow: `0 0 15px ${node.color}25`
                }}
              >
                {node.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Side panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="w-80 space-y-4"
        >
          {/* Call chain analysis */}
          <div
            className="p-5 rounded-xl"
            style={{
              background: '#111111',
              border: '1px solid #222'
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="p-2 rounded-lg"
                style={{
                  background: '#00fff215',
                  boxShadow: '0 0 10px rgba(0,255,242,0.2)'
                }}
              >
                <Code2 className="w-5 h-5" style={{ color: "#00fff2" }} />
              </div>
              <h3 className="font-semibold text-[#f0f0f0] font-mono">调用链路</h3>
            </div>
            <div className="space-y-3">
              {[
                { from: "Frontend", to: "API Layer", color: "#ff6600" },
                { from: "API Layer", to: "Service", color: "#ff00ff" },
                { from: "Service", to: "DAO", color: "#00fff2" },
                { from: "DAO", to: "DB/Cache", color: "#00ff66" }
              ].map((link, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-mono">
                  <ArrowRight className="w-4 h-4" style={{ color: link.color }} />
                  <span className="text-[#888]">{link.from}</span>
                  <span className="text-[#333]">→</span>
                  <span style={{ color: link.color }}>{link.to}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Value section */}
          <div
            className="p-5 rounded-xl"
            style={{
              background: '#111111',
              border: '1px solid #00ff6620'
            }}
          >
            <h4 className="font-medium font-mono mb-3" style={{ color: '#00ff66' }}>
              $ value --output
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "快速定位 Bug 根源",
                "评估改动影响范围",
                "优化代码结构"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-[#888]">
                  <span style={{ color: '#00ff66' }}>→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { FileText, BookOpen, GitBranch, CheckCircle2 } from "lucide-react";

const docs = [
  {
    icon: FileText,
    title: "需求文档",
    desc: "结构化描述功能需求",
    color: "#00fff2",
  },
  {
    icon: BookOpen,
    title: "技术方案",
    desc: "架构设计与技术选型",
    color: "#ff00ff",
  },
  {
    icon: GitBranch,
    title: "接口文档",
    desc: "API 定义与数据格式",
    color: "#00ff66",
  },
];

export function SlideDocumentation() {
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
            <span style={{ color: "#00fff2" }}>doc-driven</span>
            <span className="text-[#555]"> --dev</span>
          </h2>
        </div>
        <p className="text-[#555] text-lg font-mono">// 先写文档，再写代码，减少返工</p>
      </motion.div>

      <div className="relative z-10 flex-1 flex flex-col md:flex-row gap-8">
        {/* Left: Doc cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 space-y-4"
        >
          {docs.map((doc, i) => {
            const Icon = doc.icon;
            return (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 4, scale: 1.01 }}
                className="p-5 rounded-xl cursor-pointer transition-all"
                style={{
                  background: '#111111',
                  border: `1px solid #222`,
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-lg"
                    style={{
                      background: `${doc.color}15`,
                      boxShadow: `0 0 15px ${doc.color}20`
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: doc.color }} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-[#f0f0f0] font-mono">{doc.title}</h3>
                    <p className="text-sm text-[#666]">{doc.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Right: Code terminal */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1"
        >
          <div
            className="h-full rounded-xl p-5 font-mono text-sm overflow-hidden relative"
            style={{
              background: '#0a0a0a',
              border: '1px solid #222'
            }}
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#222]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f5715', border: '1px solid #ff5f57' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e15', border: '1px solid #ffbd2e' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#00ff6615', border: '1px solid #00ff66' }} />
              </div>
              <span className="ml-2 text-[#555] text-xs">api-design.md</span>
            </div>

            <pre className="text-[#888] leading-relaxed overflow-x-auto text-xs">
              <code>{`## 接口设计

<span style="color:#ff00ff">###</span> <span style="color:#00fff2">报表列表</span>
<span style="color:#00ff66">GET</span> <span style="color:#f0f0f0">/api/reports</span>
<span style="color:#555">Query:</span> page, size, status
<span style="color:#555">Response:</span> <span style="color:#ff6600">{'{'}</span>
  data: Report[],
  total: number
<span style="color:#ff6600">{'}'}</span>

<span style="color:#00ff66">###</span> <span style="color:#00fff2">创建报表</span>
<span style="color:#00ff66">POST</span> <span style="color:#f0f0f0">/api/reports</span>
<span style="color:#555">Body:</span> <span style="color:#ff6600">{'{'}</span>
  name: string,
  type: <span style="color:#f0ff00">'table'</span> | <span style="color:#f0ff00">'chart'</span>,
  config: ReportConfig
<span style="color:#ff6600">{'}'}</span>`}</code>
            </pre>
          </div>
        </motion.div>
      </div>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 mt-8 grid grid-cols-3 gap-4"
      >
        {[
          { text: "减少 40% 沟通成本", color: "#00fff2" },
          { text: "文档即测试用例", color: "#00ff66" },
          { text: "新人上手更快", color: "#ff00ff" }
        ].map((item) => (
          <div
            key={item.text}
            className="flex items-center gap-2 p-3 rounded-lg"
            style={{
              background: '#111111',
              border: `1px solid #222`
            }}
          >
            <CheckCircle2 className="w-5 h-5" style={{ color: item.color }} />
            <span className="text-sm font-mono" style={{ color: item.color }}>{item.text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

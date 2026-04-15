"use client";

import { motion } from "framer-motion";
import { Brain, Wand2, Code, MessageSquare, GitBranch } from "lucide-react";

const demos = [
  {
    icon: Brain,
    title: "Superpowers 头脑风暴",
    desc: "输入你的需求，让 AI 从多个维度帮你分析",
    color: "from-yellow-500 to-orange-500",
    features: ["技术可行性", "架构设计", "风险评估", "方案推荐"],
  },
  {
    icon: MessageSquare,
    title: "Mem 记忆系统",
    desc: "跨会话记住你的偏好和项目上下文",
    color: "from-blue-500 to-cyan-500",
    features: ["用户记忆", "项目记忆", "知识检索", "经验沉淀"],
  },
  {
    icon: GitBranch,
    title: "GitNexus 代码血缘",
    desc: "追踪代码调用链路，快速定位问题",
    color: "from-green-500 to-emerald-500",
    features: ["调用链路", "影响分析", "依赖查看", "根源追踪"],
  },
  {
    icon: Wand2,
    title: "AI Skills 生态",
    desc: "专业领域的 AI 助手，提升开发效率",
    color: "from-purple-500 to-violet-500",
    features: ["ui-ux-pro-max", "frontend-design", "designmd", "awesome-design"],
  },
];

const codeExamples = [
  {
    lang: "bash",
    code: `# 启动 Superpowers 头脑风暴
/superpowers

# 分析报表平台需求
我想做一个报表平台，支持数据可视化、导出、权限管理...`,
  },
  {
    lang: "typescript",
    code: `// Mem 记忆查询
interface Memory {
  type: 'user' | 'project' | 'knowledge';
  content: string;
  timestamp: Date;
}

// GitNexus 代码血缘
const lineage = await gitnexus.analyze('src/api/report.ts');
console.log(lineage.callChain);`,
  },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 px-8 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            <span className="gradient-text">交互体验</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            点击下方卡片，体验 Claude Code 的核心能力
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {demos.map((demo, i) => {
            const Icon = demo.icon;
            return (
              <motion.div
                key={demo.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${demo.color}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-indigo-400 transition-colors">
                      {demo.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{demo.desc}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {demo.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Code className="w-6 h-6 text-indigo-400" />
            <span>代码示例</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codeExamples.map((example, i) => (
              <motion.div
                key={example.lang}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="rounded-xl bg-[#1e1e1e] overflow-hidden"
              >
                <div className="flex items-center gap-2 px-4 py-3 bg-[#2d2d2d] border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-zinc-500 text-xs font-mono">
                    {example.lang === "bash" ? "terminal" : `${example.lang}.ts`}
                  </span>
                </div>
                <pre className="p-4 text-sm font-mono text-zinc-300 overflow-x-auto">
                  <code>{example.code}</code>
                </pre>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center p-8 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20"
        >
          <p className="text-zinc-300">
            想深入了解？查看{" "}
            <a href="/docs" className="text-indigo-400 hover:underline">
              完整文档
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

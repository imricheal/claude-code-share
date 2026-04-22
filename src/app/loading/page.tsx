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

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 px-8 pb-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Claude Code 加载机制</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            启动时读取的文件和按需加载的模块
          </p>
        </div>

        {/* 左右分栏 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧 - 每次必读 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl bg-white/5 border border-white/10 p-6"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span>每次必读</span>
              <span className="text-sm text-zinc-500 font-normal">启动就塞进上下文</span>
            </h2>

            <div className="space-y-4">
              {requiredItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="p-2 rounded-lg bg-amber-500/20">
                      <Icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-amber-400">{item.name}</div>
                      <div className="text-xs text-zinc-500">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* 右侧 - 按需加载 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-white/5 border border-white/10 p-6"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span>按需加载</span>
              <span className="text-sm text-zinc-500 font-normal">声明存在，调用时才读</span>
            </h2>

            <div className="space-y-4">
              {optionalItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/20">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-cyan-400">{item.name}</div>
                      <div className="text-xs text-zinc-500">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
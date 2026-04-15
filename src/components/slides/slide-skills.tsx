"use client";

import { motion } from "framer-motion";
import { Palette, Layout, Sparkles, Wand2 } from "lucide-react";

const skills = [
  {
    icon: Palette,
    name: "ui-ux-pro-max",
    desc: "专业 UI/UX 设计建议",
    color: "#ff00ff",
    tags: ["复杂 SaaS 后台", "企业级应用"],
  },
  {
    icon: Layout,
    name: "frontend-design",
    desc: "前端设计规范检查",
    color: "#00fff2",
    tags: ["重交互网站", "Web 应用"],
  },
  {
    icon: Sparkles,
    name: "designmd",
    desc: "设计稿转代码",
    color: "#ff6600",
    tags: ["设计还原", "快速开发"],
  },
  {
    icon: Wand2,
    name: "awesome-design",
    desc: "精选设计参考",
    color: "#f0ff00",
    tags: ["落地页", "展示类网站"],
  },
];

export function SlideSkills() {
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
            <span style={{ color: "#ff00ff" }}>ai-skills</span>
            <span className="text-[#555]"> --赋能</span>
          </h2>
        </div>
        <p className="text-[#555] text-lg font-mono">// 告别前端 UI 味，让界面更专业</p>
      </motion.div>

      {/* Skill cards */}
      <div className="relative z-10 flex-1 grid grid-cols-2 gap-6">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="p-6 rounded-xl cursor-pointer transition-all"
              style={{
                background: '#111111',
                border: '1px solid #222'
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="p-3 rounded-xl"
                  style={{
                    background: `${skill.color}15`,
                    boxShadow: `0 0 20px ${skill.color}25`
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: skill.color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#f0f0f0] font-mono group-hover:style={{ color: skill.color }}">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-[#666]">{skill.desc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded text-xs font-mono"
                    style={{
                      background: '#0a0a0a',
                      color: '#666',
                      border: '1px solid #222'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selection guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-8 p-5 rounded-xl"
        style={{
          background: '#111111',
          border: '1px solid #222'
        }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span style={{ color: '#00fff2' }}>//</span>
              <h4 className="font-semibold text-[#f0f0f0] font-mono">选择指南</h4>
            </div>
            <p className="text-sm text-[#666] font-mono">根据场景选择合适的 Skill，效果翻倍</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { text: "落地页 → awesome-design", color: "#f0ff00" },
              { text: "重交互 → frontend-design", color: "#00fff2" },
              { text: "SaaS后台 → ui-ux-pro-max", color: "#ff00ff" }
            ].map((item) => (
              <span
                key={item.text}
                className="px-3 py-1 rounded-full text-sm font-mono"
                style={{
                  background: `${item.color}15`,
                  color: item.color,
                  border: `1px solid ${item.color}30`
                }}
              >
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

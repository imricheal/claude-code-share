"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, User, Tag, ExternalLink, Download } from "lucide-react";
import type { Skill } from "@/data/skills";

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const githubUrl = `https://github.com/${skill.author.replace('/skills', '').replace('/agent-skills', '').replace('/marketingskills', '').replace('/soultrace-skill', '')}`;

  // 标签颜色映射
  const tagColors: Record<string, { bg: string; text: string; border: string }> = {
    "前端设计": { bg: "rgba(0,255,242,0.1)", text: "#00fff2", border: "rgba(0,255,242,0.3)" },
    "开发工具": { bg: "rgba(34,197,94,0.1)", text: "#22c55e", border: "rgba(34,197,94,0.3)" },
    "文档处理": { bg: "rgba(59,130,246,0.1)", text: "#3b82f6", border: "rgba(59,130,246,0.3)" },
    "云服务": { bg: "rgba(168,85,247,0.1)", text: "#a855f7", border: "rgba(168,85,247,0.3)" },
    "视频动画": { bg: "rgba(249,115,22,0.1)", text: "#f97316", border: "rgba(249,115,22,0.3)" },
    "数据AI": { bg: "rgba(236,72,153,0.1)", text: "#ec4899", border: "rgba(236,72,153,0.3)" },
    "代码质量": { bg: "rgba(234,179,8,0.1)", text: "#eab308", border: "rgba(234,179,8,0.3)" },
    "品牌设计": { bg: "rgba(239,68,68,0.1)", text: "#ef4444", border: "rgba(239,68,68,0.3)" },
  };

  const getTagStyle = (tag: string) => {
    const colors = tagColors[tag] || { bg: "rgba(255,0,255,0.1)", text: "#ff00ff", border: "rgba(255,0,255,0.2)" };
    return {
      background: colors.bg,
      color: colors.text,
      border: `1px solid ${colors.border}`
    };
  };

  return (
    <Link href={`/skills/${skill.id}`}>
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        whileTap={{ scale: 0.98 }}
        className="group relative h-full p-6 rounded-2xl border transition-all cursor-pointer overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #111 100%)",
          border: "1px solid #222",
        }}
      >
        {/* Hover glow effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: "radial-gradient(circle at 50% 0%, rgba(0,255,242,0.1) 0%, transparent 70%)",
          }}
        />

        {/* Icon */}
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(0,255,242,0.1)", border: "1px solid rgba(0,255,242,0.2)" }}>
          <Sparkles className="w-6 h-6" style={{ color: "#00fff2" }} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00fff2] transition-colors">
          {skill.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {skill.description}
        </p>

        {/* Author & GitHub */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <User className="w-3 h-3" />
            <span>{skill.author}</span>
          </div>
          <span
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              window.open(githubUrl, "_blank", "noopener,noreferrer");
            }}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-white transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>

        {/* Install count */}
        {skill.installs && (
          <div className="flex items-center gap-2 mb-3 text-xs" style={{ color: "#00fff2" }}>
            <Download className="w-3 h-3" />
            <span>{skill.installs}</span>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {skill.tags.map(tag => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-md"
              style={getTagStyle(tag)}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom border glow on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: "linear-gradient(90deg, transparent, #00fff2, transparent)" }}
        />
      </motion.div>
    </Link>
  );
}

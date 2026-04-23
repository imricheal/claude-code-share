"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Sparkles, ExternalLink, Flame } from "lucide-react";
import { SkillCard } from "@/components/skills/SkillCard";
import { skills } from "@/data/skills";

export default function SkillsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Get all unique tags
  const allTags = Array.from(new Set(skills.flatMap(s => s.tags)));

  // Filter skills
  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || skill.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen pt-16" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #111 100%)" }}>
      {/* Header */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8" style={{ color: "#00fff2" }} />
            <h1 className="text-3xl font-bold text-white">Skills 市场</h1>
          </div>
          <p className="text-gray-400 max-w-2xl mb-6">
            探索和安装 Claude Code 技能市场中的各种插件，发现新的超级能力
          </p>

          {/* 网站分享 */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://skills.sh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all hover:brightness-110"
              style={{ background: "#1a1a1a", border: "1px solid #333", color: "#888" }}
            >
              <Flame className="w-4 h-4" style={{ color: "#f97316" }} />
              <span style={{ color: "#fff" }}>skills.sh</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500">热度风向标，实时排行</span>
              <ExternalLink className="w-3 h-3 text-gray-600" />
            </a>
            <a
              href="https://skillstore.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all hover:brightness-110"
              style={{ background: "#1a1a1a", border: "1px solid #333", color: "#888" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#00fff2" }} />
              <span style={{ color: "#fff" }}>skillstore.io</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500">精品商店，严格筛选</span>
              <ExternalLink className="w-3 h-3 text-gray-600" />
            </a>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="搜索 skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl font-mono text-sm outline-none transition-all"
                style={{
                  background: "#0a0a0a",
                  border: "1px solid #333",
                  color: "#fff"
                }}
              />
            </div>

            {/* Tags filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-4 py-2 rounded-lg text-sm font-mono transition-all ${
                  selectedTag === null ? "text-[#00fff2]" : "text-gray-400 hover:text-white"
                }`}
                style={{
                  background: selectedTag === null ? "rgba(0,255,242,0.1)" : "transparent",
                  border: `1px solid ${selectedTag === null ? "rgba(0,255,242,0.3)" : "#333"}`
                }}
              >
                全部
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className={`px-4 py-2 rounded-lg text-sm font-mono transition-all ${
                    selectedTag === tag ? "text-[#ff00ff]" : "text-gray-400 hover:text-white"
                  }`}
                  style={{
                    background: selectedTag === tag ? "rgba(255,0,255,0.1)" : "transparent",
                    border: `1px solid ${selectedTag === tag ? "rgba(255,0,255,0.3)" : "#333"}`
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {filteredSkills.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 font-mono">没有找到匹配的 skills</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-gray-500 text-sm font-mono">
            共 {skills.length} 个 skills · 数据来源 skills.sh
          </p>
        </div>
      </div>
    </div>
  );
}

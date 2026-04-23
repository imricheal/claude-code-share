"use client";

import Link from "next/link";
import { ArrowLeft, User, ExternalLink } from "lucide-react";
import { SkillTag } from "./SkillTag";
import { InstallCommand } from "./InstallCommand";
import { MarkdownRenderer } from "./MarkdownRenderer";
import type { Skill } from "@/data/skills";

interface SkillDetailProps {
  skill: Skill;
}

export function SkillDetail({ skill }: SkillDetailProps) {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Back button */}
      <Link
        href="/skills"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-[#00fff2] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-mono">返回 Skills 市场</span>
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(0,255,242,0.1)", border: "1px solid rgba(0,255,242,0.2)" }}
          >
            <span className="text-3xl">⚡</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{skill.name}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {skill.author}
              </span>
              {skill.homepage && (
                <a
                  href={skill.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#00fff2] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        <p className="text-lg text-gray-300 mb-4">{skill.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {skill.tags.map(tag => (
            <SkillTag key={tag} tag={tag} />
          ))}
        </div>
      </div>

      {/* Install Command */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">安装命令</h2>
        <InstallCommand command={skill.installCommand} />
      </div>

      {/* README Content */}
      <div className="border-t border-gray-800 pt-10">
        <MarkdownRenderer content={skill.readme} />
      </div>
    </div>
  );
}

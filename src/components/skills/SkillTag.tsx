"use client";

import { Tag } from "lucide-react";

interface SkillTagProps {
  tag: string;
  color?: string;
}

export function SkillTag({ tag, color = "#ff00ff" }: SkillTagProps) {
  return (
    <span
      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg"
      style={{
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}30`
      }}
    >
      <Tag className="w-3.5 h-3.5" />
      {tag}
    </span>
  );
}

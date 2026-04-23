"use client";

import { useParams, notFound } from "next/navigation";
import { getSkillById } from "@/data/skills";
import { SkillDetail } from "@/components/skills/SkillDetail";

export default function SkillPage() {
  const params = useParams();
  const skill = getSkillById(params.id as string);

  if (!skill) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-16" style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #111 100%)" }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <SkillDetail skill={skill} />
      </div>
    </div>
  );
}

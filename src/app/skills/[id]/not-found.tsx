"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ background: "#0a0a0a" }}>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">Skill not found</p>
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-sm text-[#00fff2]"
          style={{ background: "rgba(0,255,242,0.1)", border: "1px solid rgba(0,255,242,0.3)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          返回 Skills 市场
        </Link>
      </div>
    </div>
  );
}

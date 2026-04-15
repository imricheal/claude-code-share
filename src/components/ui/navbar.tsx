"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Brain, BookOpen, MousePointerClick } from "lucide-react";

const navItems = [
  { href: "/", label: "演示", icon: Brain },
  { href: "/demo", label: "体验", icon: MousePointerClick },
  { href: "/docs", label: "文档", icon: BookOpen },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#030303]/90 backdrop-blur-md border-b border-[#00fff2]/20">
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00fff2]/50 to-transparent" />

      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            {/* Glow effect behind logo */}
            <div className="absolute inset-0 bg-[#00fff2] blur-md opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative w-10 h-10 rounded-lg bg-[#111111] border border-[#00fff2]/50 flex items-center justify-center text-[#00fff2] font-bold text-xl font-mono group-hover:shadow-[0_0_20px_rgba(0,255,242,0.5)] transition-all">
              C_
            </div>
          </div>
          <span className="font-semibold text-lg hidden sm:block tracking-tight">
            <span className="text-[#00fff2]">Claude</span>
            <span className="text-[#888]">.code</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  isActive
                    ? "text-[#00fff2] bg-[#00fff2]/10"
                    : "text-[#888] hover:text-[#f0f0f0] hover:bg-white/5"
                )}
              >
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute inset-0 rounded-lg border border-[#00fff2]/30 shadow-[0_0_10px_rgba(0,255,242,0.2)]" />
                )}
                <Icon className={cn("w-4 h-4", isActive && "text-[#00fff2]")} />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

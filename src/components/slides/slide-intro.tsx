"use client";

import { motion } from "framer-motion";
import { Zap, Code, Sparkles, Layers } from "lucide-react";

const features = [
  { icon: Zap, text: "Superpowers", sub: "头脑风暴", color: "#f0ff00" },
  { icon: Layers, text: "Make-plan", sub: "制定计划", color: "#00fff2" },
  { icon: Code, text: "全流程", sub: "开发辅助", color: "#00ff66" },
  { icon: Sparkles, text: "AI Skills", sub: "生态", color: "#ff00ff" },
];

export function SlideIntro() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8 relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#00fff2 1px, transparent 1px), linear-gradient(90deg, #00fff2 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Large decorative terminal prompt */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 font-mono text-[#333] text-9xl font-bold opacity-10 select-none">
        $_
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 relative"
      >
        {/* Outer glow ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-16 rounded-full border border-dashed border-[#00fff2]/20"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-24 rounded-full border border-dashed border-[#ff00ff]/10"
        />

        {/* Main logo */}
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-[#00fff2]/20 rounded-full" />
          <div className="relative w-24 h-24 rounded-2xl bg-[#111111] border-2 border-[#00fff2] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,242,0.3)]">
            <span className="text-5xl font-bold text-[#00fff2] font-mono">C</span>
          </div>
        </div>
      </motion.div>

      {/* Main title */}
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-6xl md:text-8xl font-bold text-center mb-2 tracking-tight"
      >
        <span className="text-[#00fff2] text-glow-cyan">Claude</span>
        <span className="text-[#888]"> Code</span>
      </motion.h1>

      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-2xl md:text-3xl text-[#f0f0f0] text-center mb-6 font-mono"
      >
        <span className="text-[#ff00ff]">./</span>实战案例分享
      </motion.h2>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="text-base text-[#555] text-center max-w-xl mb-12 font-mono"
      >
        $ <span className="text-[#00ff66]">init</span> --project=报表平台 --ai=claude-code
      </motion.p>

      {/* Feature cards */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.text}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 + i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="relative group cursor-pointer"
            >
              {/* Glow effect */}
              <div
                className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}20, transparent)`,
                  boxShadow: `0 0 30px ${feature.color}30`
                }}
              />

              <div className="relative p-5 rounded-xl bg-[#111111] border border-[#222] hover:border-[#333] transition-all">
                <Icon
                  className="w-7 h-7 mb-3 transition-all group-hover:scale-110"
                  style={{ color: feature.color }}
                />
                <div className="font-mono text-sm font-semibold text-[#f0f0f0]">
                  {feature.text}
                </div>
                <div className="font-mono text-xs text-[#555]">
                  {feature.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom decorative line */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "100%", opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00fff2]/30 to-transparent"
      />
    </div>
  );
}

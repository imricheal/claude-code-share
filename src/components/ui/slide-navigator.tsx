"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SlideIntro,
  SlideLoading,
  SlideSuperpowers,
  SlideMakePlan,
  SlideDocumentation,
  SlideMem,
  SlideGitNexus,
  SlideSkills,
  SlideSummary,
} from "@/components/slides";

const slides = [
  { component: SlideIntro, title: "开场" },
  { component: SlideLoading, title: "加载机制" },
  { component: SlideSuperpowers, title: "Superpowers" },
  { component: SlideMem, title: "Mem 记忆" },
  { component: SlideMakePlan, title: "Make-plan" },
  { component: SlideDocumentation, title: "文档驱动" },
  { component: SlideGitNexus, title: "代码血缘" },
  { component: SlideSkills, title: "AI Skills" },
  { component: SlideSummary, title: "总结" },
];

interface SlideNavigatorProps {
  currentSlide: number;
  onSlideChange: (index: number) => void;
}

export function SlideNavigator({ currentSlide, onSlideChange }: SlideNavigatorProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        if (currentSlide < slides.length - 1) {
          onSlideChange(currentSlide + 1);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (currentSlide > 0) {
          onSlideChange(currentSlide - 1);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, onSlideChange]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="relative w-full h-[calc(100vh-4rem)]">
      {/* Progress bar with neon glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[#111]">
        <motion.div
          className="h-full"
          style={{
            background: 'linear-gradient(90deg, #00fff2, #ff00ff)',
            boxShadow: '0 0 20px rgba(0,255,242,0.5)'
          }}
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Slide indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-2 rounded-full font-mono text-sm"
        style={{
          background: '#0a0a0a',
          border: '1px solid #222',
          boxShadow: '0 0 30px rgba(0,0,0,0.5)'
        }}
      >
        <span style={{ color: '#555' }}>
          {String(currentSlide + 1).padStart(2, '0')}
        </span>
        <span style={{ color: '#333' }}>/</span>
        <span style={{ color: '#00fff2' }}>
          {String(slides.length).padStart(2, '0')}
        </span>
        <span style={{ color: '#333' }}>·</span>
        <span style={{ color: '#888' }}>
          {slides[currentSlide].title}
        </span>
      </motion.div>

      {/* Navigation arrows - neon style */}
      <button
        onClick={() => currentSlide > 0 && onSlideChange(currentSlide - 1)}
        disabled={currentSlide === 0}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-lg transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        style={{
          background: currentSlide > 0 ? '#111' : 'transparent',
          border: `1px solid ${currentSlide > 0 ? '#333' : '#222'}`,
        }}
      >
        <ChevronLeft
          className="w-6 h-6"
          style={{ color: currentSlide > 0 ? '#00fff2' : '#333' }}
        />
      </button>

      <button
        onClick={() => currentSlide < slides.length - 1 && onSlideChange(currentSlide + 1)}
        disabled={currentSlide === slides.length - 1}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-lg transition-all disabled:opacity-20 disabled:cursor-not-allowed"
        style={{
          background: currentSlide < slides.length - 1 ? '#111' : 'transparent',
          border: `1px solid ${currentSlide < slides.length - 1 ? '#333' : '#222'}`,
        }}
      >
        <ChevronRight
          className="w-6 h-6"
          style={{ color: currentSlide < slides.length - 1 ? '#00fff2' : '#333' }}
        />
      </button>

      {/* Slide content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Dot navigation */}
      <div className="absolute bottom-6 right-6 z-50 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => onSlideChange(i)}
            className="rounded-full transition-all"
            style={{
              width: i === currentSlide ? 24 : 8,
              height: 8,
              background: i === currentSlide ? '#00fff2' : '#333',
              boxShadow: i === currentSlide ? '0 0 10px rgba(0,255,242,0.5)' : 'none'
            }}
          />
        ))}
      </div>
    </div>
  );
}

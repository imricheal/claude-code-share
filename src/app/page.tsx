"use client";

import { useState } from "react";
import { SlideNavigator } from "@/components/ui/slide-navigator";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-16">
      <SlideNavigator
        currentSlide={currentSlide}
        onSlideChange={setCurrentSlide}
      />
    </div>
  );
}

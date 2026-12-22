import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DISPLAY_CATEGORIES, getDisplayCategoryCount } from '../data/displayCategories';
import { CategoryOrb } from './CategoryOrb';

export function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const items = DISPLAY_CATEGORIES.map((cat) => ({
    cat,
    count: getDisplayCategoryCount(cat.slug),
  }));

  // 5 pagination dots mapping across the 15 categories
  const totalDots = 5;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const pauseTemporarily = (ms = 4500) => {
    setIsPaused(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, ms);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Gentle continuous right-to-left auto-scroll using requestAnimationFrame
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const container = scrollRef.current;
    if (!container) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const halfWidth = container.scrollWidth / 2;
      if (halfWidth > 0) {
        container.scrollLeft += dt * 0.038; // slow, graceful speed (~38px/sec)
        if (container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
        const progress = (container.scrollLeft % halfWidth) / halfWidth;
        const dotIdx = Math.min(totalDots - 1, Math.floor(progress * totalDots));
        setActiveDot(dotIdx);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, prefersReducedMotion]);

  const handleManualShift = (direction: -1 | 1) => {
    const container = scrollRef.current;
    if (!container) return;
    pauseTemporarily(5500);
    const shiftAmount = Math.max(240, container.clientWidth * 0.65) * direction;
    const halfWidth = container.scrollWidth / 2;
    if (direction === -1 && container.scrollLeft < 20 && halfWidth > 0) {
      container.scrollLeft += halfWidth;
    }
    container.scrollBy({ left: shiftAmount, behavior: 'smooth' });
  };

  const handleDotClick = (dotIndex: number) => {
    const container = scrollRef.current;
    if (!container) return;
    pauseTemporarily(5500);
    const halfWidth = container.scrollWidth / 2;
    if (halfWidth <= 0) return;
    const targetLeft = (dotIndex / totalDots) * halfWidth;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveDot(dotIndex);
  };

  // Duplicate list for seamless infinite loop
  const trackItems = [...items, ...items];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => handleManualShift(-1)}
        aria-label="Scroll categories left"
        className="hidden sm:flex items-center justify-center absolute -left-2 md:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-[#080E3B]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/40 text-[#0F172A] dark:text-white shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all cursor-pointer backdrop-blur-md"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => handleManualShift(1)}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center absolute -right-2 md:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-[#080E3B]/85 border border-[#CBD5E1] dark:border-[#38BDF8]/40 text-[#0F172A] dark:text-white shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all cursor-pointer backdrop-blur-md"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Edge Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 z-10 bg-gradient-to-r from-[#EEF3FF] dark:from-[#080E3B] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-[#EEF3FF] dark:from-[#080E3B] to-transparent"
      />

      {/* Scrollable Seamless Track */}
      <div
        ref={scrollRef}
        onTouchStart={() => pauseTemporarily(6000)}
        onPointerDown={() => pauseTemporarily(6000)}
        className="flex items-end gap-4 sm:gap-5 md:gap-7 overflow-x-auto no-scrollbar px-2 py-3 scroll-auto"
        aria-label="All 15 Climate and Weather Tool Categories"
      >
        {trackItems.map(({ cat, count }, idx) => (
          <div key={`${cat.slug}-${idx}`} aria-hidden={idx >= items.length ? true : undefined}>
            <CategoryOrb category={cat} toolCount={count} />
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Category carousel slides">
        {Array.from({ length: totalDots }).map((_, dotIdx) => {
          const isActive = dotIdx === activeDot;
          return (
            <button
              key={dotIdx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Jump to category group ${dotIdx + 1}`}
              onClick={() => handleDotClick(dotIdx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-7 bg-gradient-to-r from-[#FACC15] to-[#F59E0B] shadow-[0_0_10px_rgba(250,204,21,0.7)]'
                  : 'w-2.5 bg-[#94A3B8]/50 dark:bg-[#8B5CF6]/45 hover:bg-[#38BDF8]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

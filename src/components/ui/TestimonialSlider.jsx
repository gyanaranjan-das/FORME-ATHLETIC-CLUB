'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function TestimonialSlider({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const total = testimonials.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(goNext, 6500);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goNext]);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setTouchStartX(null);
  };

  const current = testimonials[activeIndex];

  return (
    <div
      className="border-t border-b border-[#DFDED6] py-10 sm:py-16"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Metadata & Controls */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <span className="font-mono-label text-xs text-[#777870] block">
              MEMBER PERSPECTIVE [{current.number} / 0{total}]
            </span>
            <p className="font-display text-xl font-semibold uppercase text-[#171916]">
              {current.name}
            </p>
            <p className="font-mono-label text-xs text-[#777870]">
              {current.category}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#171916] rounded-[2px] text-[#171916] hover:bg-[#171916] hover:text-[#F4F3EE] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#171916] rounded-[2px] text-[#171916] hover:bg-[#171916] hover:text-[#F4F3EE] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume testimonial autoplay' : 'Pause testimonial autoplay'}
              className="inline-flex items-center justify-center w-11 h-11 border border-[#DFDED6] rounded-[2px] text-[#777870] hover:border-[#171916] hover:text-[#171916] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View testimonial from ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 transition-all duration-300 rounded-[1px] cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-[#171916]'
                    : 'w-4 bg-[#DFDED6] hover:bg-[#A5A49E]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Quote */}
        <div className="lg:col-span-8 min-h-[180px] sm:min-h-[210px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl sm:text-3xl lg:text-[38px] font-medium leading-[1.2] tracking-tight text-[#171916]"
            >
              “{current.quote}”
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

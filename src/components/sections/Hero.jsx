'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import heroImg from '../../assets/images/hero-athlete.jpg';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const headlineLines = ['BUILD YOURSELF.', 'DIFFERENTLY.'];
  const imgSrc = typeof heroImg === 'string' ? heroImg : heroImg.src;

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative bg-[#F4F3EE] text-[#171916] border-b border-[#DFDED6] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Headline */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-display-xl font-bold uppercase tracking-tight text-[#171916]">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.1 + index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Asymmetric Split: Supporting Copy + CTAs + Editorial Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 order-2 lg:order-1"
          >
            <div className="space-y-4 max-w-md">
              <p className="text-lg sm:text-xl font-normal leading-relaxed text-[#171916]">
                <span className="font-editorial-italic text-2xl sm:text-[26px] pr-1.5">
                  Performance is a form of art.
                </span>
                Discover a more intentional way to train.
              </p>
              <p className="text-sm text-[#777870] leading-relaxed">
                Structured strength, deliberate conditioning, and individualized coaching inside an architectural training environment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Button href="#training" variant="primary" size="lg" icon="arrow-up-right">
                EXPLORE TRAINING
              </Button>
              <Button href="#philosophy" variant="outline" size="lg" icon="arrow-down">
                OUR PHILOSOPHY
              </Button>
            </div>

            <div className="pt-4 hidden lg:flex items-center gap-3 font-mono-label text-[#777870]">
              <motion.span
                animate={prefersReducedMotion ? {} : { y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center justify-center w-6 h-6 border border-[#DFDED6] rounded-[2px]"
              >
                <ArrowDown className="w-3 h-3 text-[#171916]" aria-hidden="true" />
              </motion.span>
              <span>SCROLL TO EXPLORE</span>
            </div>
          </motion.div>

          {/* Right Column: Hero Image with Parallax */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#DFDED6] bg-[#171916]">
              <motion.img
                src={imgSrc}
                alt="Athlete preparing beside a matte black squat rack in FORME's concrete studio"
                fetchPriority="high"
                style={prefersReducedMotion ? undefined : { y: imageY }}
                initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0.85 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-[108%] w-full object-cover object-center -top-[4%] relative"
              />
              <div className="pointer-events-none absolute inset-0 grain-overlay opacity-40" />
              <div className="pointer-events-none absolute bottom-4 left-4 bg-[#171916]/85 backdrop-blur-sm text-[#F4F3EE] px-3 py-1.5 rounded-[2px] border border-[#DFDED6]/20">
                <span className="font-mono-label text-[10px] tracking-[0.1em]">
                  TRAINING FLOOR — MAIN STUDIO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

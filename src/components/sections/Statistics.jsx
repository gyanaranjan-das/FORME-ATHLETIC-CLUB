import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const METRICS = [
  { label: 'Community', target: 500, suffix: '+', padZero: false, note: 'Active club members' },
  { label: 'Training Sessions', target: 12, suffix: 'K+', padZero: false, note: 'Coached sessions delivered' },
  { label: 'Coaching Experience', target: 15, suffix: '+ Years', padZero: false, note: 'Combined leadership' },
  { label: 'Training Programs', target: 4, suffix: '', padZero: true, note: 'Core disciplines' },
];

function AnimatedCounter({ target, suffix, padZero }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      if (isInView) setCount(target);
      return;
    }

    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, prefersReducedMotion]);

  const formatted = padZero && count < 10 ? `0${count}` : `${count}`;

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function Statistics() {
  return (
    <SectionWrapper id="statistics" dark>
      <div className="space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SectionLabel number="08" label="BY THE NUMBERS" dark />
          <span className="font-mono-label text-[11px] text-[#A5A49E]">
            ILLUSTRATIVE CLUB BENCHMARKS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#DFDED6]/15">
          {METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-8 sm:py-10 ${
                idx !== 0 ? 'lg:border-l lg:border-[#DFDED6]/15 lg:pl-8' : ''
              } ${
                idx % 2 !== 0 ? 'sm:border-l sm:border-[#DFDED6]/15 sm:pl-8 lg:pl-8' : ''
              } border-b lg:border-b-0 border-[#DFDED6]/15 pr-4`}
            >
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#C5F467] mb-3">
                <AnimatedCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  padZero={metric.padZero}
                />
              </div>
              <p className="font-display text-lg font-medium uppercase text-[#F4F3EE]">
                {metric.label}
              </p>
              <p className="font-mono-label text-[11px] text-[#A5A49E] mt-1">
                {metric.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

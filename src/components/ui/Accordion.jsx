'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Accordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="border-t border-[#DFDED6]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border-b border-[#DFDED6]">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`${item.id}-content`}
              id={`${item.id}-trigger`}
              className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <div className="flex items-baseline gap-4 sm:gap-8">
                <span className="font-mono-label text-xs text-[#777870] shrink-0">
                  {item.number}
                </span>
                <span className="font-display text-lg sm:text-2xl font-medium text-[#171916] group-hover:text-[#777870] transition-colors">
                  {item.question}
                </span>
              </div>

              <span
                className={`inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-[2px] border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#171916] text-[#C5F467] border-[#171916]'
                    : 'border-[#DFDED6] text-[#171916] group-hover:border-[#171916]'
                }`}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${item.id}-content`}
                  role="region"
                  aria-labelledby={`${item.id}-trigger`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 pl-0 sm:pl-[52px] pr-4 sm:pr-16 text-sm sm:text-base text-[#777870] leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

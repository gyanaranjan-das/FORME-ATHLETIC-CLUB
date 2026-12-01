'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../common/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function MobileMenu({ isOpen, onClose, navItems, activeSection }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#171916] text-[#F4F3EE] flex flex-col justify-between px-5 py-6 sm:px-8"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[#DFDED6]/15 pb-5">
            <a
              href="#hero"
              onClick={onClose}
              className="font-display text-xl font-bold tracking-[-0.04em] uppercase"
            >
              FORME<span className="text-[#C5F467]">.</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#DFDED6]/25 rounded-[2px] text-[#F4F3EE] hover:border-[#C5F467] hover:text-[#C5F467] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation links */}
          <nav aria-label="Mobile sections" className="my-auto py-8">
            <ul className="space-y-4">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="border-b border-[#DFDED6]/10 pb-3">
                    <a
                      href={`#${item.id}`}
                      onClick={onClose}
                      className={`flex items-baseline justify-between group py-1 transition-colors ${
                        isActive ? 'text-[#C5F467]' : 'text-[#F4F3EE] hover:text-[#C5F467]'
                      }`}
                    >
                      <span className="font-display text-3xl sm:text-4xl font-semibold uppercase tracking-tight">
                        {item.label}
                      </span>
                      <span className="font-mono-label text-xs text-[#A5A49E] group-hover:text-[#C5F467]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom CTA */}
          <div className="border-t border-[#DFDED6]/15 pt-6 space-y-4">
            <p className="font-mono-label text-[11px] text-[#A5A49E]">
              PERFORMANCE IS A FORM OF ART.
            </p>
            <Button
              href="#contact"
              onClick={onClose}
              variant="primary"
              size="lg"
              className="w-full"
            >
              BOOK A SESSION
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

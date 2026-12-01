'use client';

import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../common/Button';
import { MobileMenu } from './MobileMenu';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const NAV_ITEMS = [
  { id: 'philosophy', label: 'ABOUT' },
  { id: 'training', label: 'TRAINING' },
  { id: 'studio', label: 'STUDIO' },
  { id: 'coaches', label: 'COACHES' },
  { id: 'membership', label: 'MEMBERSHIP' },
];

const SECTION_IDS = [
  'hero',
  'philosophy',
  'training',
  'studio',
  'coaches',
  'membership',
  'contact',
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-40 w-full transition-colors duration-300 border-b border-[#DFDED6] ${
          scrolled ? 'bg-[#F4F3EE]/95 backdrop-blur-md' : 'bg-[#F4F3EE]'
        }`}
      >
        <div className="mx-auto flex h-18 sm:h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-16">
          <a
            href="#hero"
            className="font-display text-xl sm:text-2xl font-bold tracking-[-0.04em] uppercase text-[#171916] focus-visible:outline-2 focus-visible:outline-[#C5F467]"
          >
            FORME<span className="text-[#777870]">.</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative font-mono-label text-xs transition-colors duration-200 py-1.5 ${
                    isActive
                      ? 'text-[#171916] font-medium'
                      : 'text-[#777870] hover:text-[#171916]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5F467]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              BOOK A SESSION
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center w-10 h-10 border border-[#171916] rounded-[2px] text-[#171916] hover:bg-[#171916] hover:text-[#F4F3EE] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
      />
    </>
  );
}

'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="inline-flex items-center gap-2 font-mono-label text-xs text-[#F4F3EE] hover:text-[#C5F467] transition-colors duration-200 cursor-pointer group"
    >
      <span>BACK TO TOP</span>
      <span className="inline-flex items-center justify-center w-8 h-8 border border-[#DFDED6]/25 rounded-[2px] group-hover:border-[#C5F467] group-hover:bg-[#C5F467] group-hover:text-[#171916] transition-all duration-200">
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </button>
  );
}

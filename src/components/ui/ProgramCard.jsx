'use client';

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { ImageReveal } from '../common/ImageReveal';

export function ProgramCard({ program, index }) {
  const imgSrc = typeof program.image === 'string' ? program.image : program.image.src;

  return (
    <Reveal delay={index * 0.08} className="group">
      <article className="flex flex-col border-t border-[#DFDED6] pt-6">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono-label text-xs text-[#171916]">
            {program.number}
          </span>
          <span className="font-mono-label text-[11px] text-[#777870] border border-[#DFDED6] px-2.5 py-1 rounded-[2px] group-hover:border-[#171916] group-hover:text-[#171916] transition-colors">
            {program.tag}
          </span>
        </div>

        <ImageReveal delay={index * 0.06} className="mb-6">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[2px] bg-[#171916] border border-[#DFDED6]">
            <img
              src={imgSrc}
              alt={program.alt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#171916]/10 group-hover:bg-transparent transition-colors duration-300" />
          </div>
        </ImageReveal>

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-h3 font-semibold uppercase text-[#171916] group-hover:text-[#777870] transition-colors">
              {program.title}
            </h3>
            <p className="text-sm sm:text-base text-[#777870] leading-relaxed max-w-md">
              {program.description}
            </p>
            <p className="font-mono-label text-[11px] text-[#A5A49E] pt-1">
              {program.details}
            </p>
          </div>

          <a
            href="#contact"
            aria-label={`Enquire about ${program.title}`}
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 border border-[#DFDED6] rounded-[2px] text-[#171916] group-hover:bg-[#C5F467] group-hover:border-[#C5F467] transition-all duration-200"
          >
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

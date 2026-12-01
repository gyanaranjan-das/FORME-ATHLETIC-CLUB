'use client';

import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { ImageReveal } from '../common/ImageReveal';

export function TrainerCard({ trainer, index }) {
  const imgSrc = typeof trainer.image === 'string' ? trainer.image : trainer.image.src;

  return (
    <Reveal delay={index * 0.1} className="group">
      <article className="flex flex-col border-t border-[#DFDED6] pt-5">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono-label text-xs text-[#777870]">
            COACH {trainer.number}
          </span>
          <span className="font-mono-label text-[11px] text-[#777870]">
            {trainer.experience}
          </span>
        </div>

        <ImageReveal delay={index * 0.08} className="mb-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#171916] border border-[#DFDED6]">
            <img
              src={imgSrc}
              alt={trainer.alt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171916]/40 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-300" />
          </div>
        </ImageReveal>

        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h3 className="text-2xl font-semibold uppercase tracking-tight text-[#171916]">
              {trainer.name}
            </h3>
            <p className="font-mono-label text-xs text-[#777870]">
              {trainer.designation} — {trainer.specialization}
            </p>
            <p className="text-sm text-[#777870] leading-relaxed pt-2">
              {trainer.bio}
            </p>
          </div>

          <a
            href="#contact"
            aria-label={`Book a session with ${trainer.name}`}
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 border border-[#DFDED6] rounded-[2px] text-[#171916] group-hover:bg-[#171916] group-hover:text-[#C5F467] group-hover:border-[#171916] transition-all duration-200"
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

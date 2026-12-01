'use client';

import studioFloorImg from '../../assets/images/studio-floor.jpg';
import studioFunctionalImg from '../../assets/images/studio-functional.jpg';
import studioRecoveryImg from '../../assets/images/studio-recovery.jpg';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { ImageReveal } from '../common/ImageReveal';

const STUDIO_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Strength & Lifting Floor',
    description:
      'Custom matte-black Olympic racks, calibrated competition plates, and dedicated lifting platforms.',
  },
  {
    number: '02',
    title: 'Functional Turf Zone',
    description:
      'Sprint lanes, weighted sleds, kettlebell bays, and open space for conditioning intervals.',
  },
  {
    number: '03',
    title: 'Recovery & Mobility Lounge',
    description:
      'Quiet stone-and-timber decompression space dedicated to breathwork, stretching, and restoration.',
  },
];

export function Studio() {
  const floorSrc = typeof studioFloorImg === 'string' ? studioFloorImg : studioFloorImg.src;
  const functionalSrc =
    typeof studioFunctionalImg === 'string' ? studioFunctionalImg : studioFunctionalImg.src;
  const recoverySrc =
    typeof studioRecoveryImg === 'string' ? studioRecoveryImg : studioRecoveryImg.src;

  return (
    <SectionWrapper id="studio">
      <div className="space-y-12 sm:space-y-16">
        <div>
          <SectionHeading className="max-w-4xl">
            BUILT FOR THE WORK. DESIGNED FOR THE{' '}
            <span className="font-editorial-italic font-normal">experience.</span>
          </SectionHeading>
        </div>

        {/* Architectural Photo Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ImageReveal className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#DFDED6] bg-[#171916]">
              <img
                src={floorSrc}
                alt="FORME Athletic Club main concrete training floor with Olympic squat racks"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 bg-[#171916]/85 text-[#F4F3EE] px-3 py-1.5 rounded-[2px]">
                <span className="font-mono-label text-[10px]">
                  ZONE 01 — MAIN STRENGTH FLOOR
                </span>
              </div>
            </div>
          </ImageReveal>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <ImageReveal delay={0.1}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#DFDED6] bg-[#171916]">
                <img
                  src={functionalSrc}
                  alt="Functional turf lane with sleds and matte black kettlebells"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 bg-[#171916]/85 text-[#F4F3EE] px-2.5 py-1 rounded-[2px]">
                  <span className="font-mono-label text-[10px]">
                    ZONE 02 — FUNCTIONAL TURF
                  </span>
                </div>
              </div>
            </ImageReveal>

            <ImageReveal delay={0.18}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#DFDED6] bg-[#171916]">
                <img
                  src={recoverySrc}
                  alt="Minimalist travertine and timber recovery lounge"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 bg-[#171916]/85 text-[#F4F3EE] px-2.5 py-1 rounded-[2px]">
                  <span className="font-mono-label text-[10px]">
                    ZONE 03 — RECOVERY LOUNGE
                  </span>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>

        {/* Three Facility Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#DFDED6] pt-10">
          {STUDIO_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08} className="space-y-2.5">
              <span className="font-mono-label text-xs text-[#777870] block">
                [{item.number}]
              </span>
              <h3 className="font-display text-xl font-semibold uppercase text-[#171916]">
                {item.title}
              </h3>
              <p className="text-sm text-[#777870] leading-relaxed">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

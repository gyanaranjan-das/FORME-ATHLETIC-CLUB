import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { ProgramCard } from '../ui/ProgramCard';
import { programs } from '../../data/programs';

export function Programs() {
  return (
    <SectionWrapper id="training">
      <div className="space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-6">
            <SectionLabel number="05" label="TRAINING PROGRAMS" />
            <SectionHeading className="max-w-3xl">
              DISCIPLINED TRAINING.{' '}
              <span className="font-editorial-italic font-normal">Four</span>{' '}
              CORE PILLARS.
            </SectionHeading>
          </div>
          <p className="text-sm sm:text-base text-[#777870] max-w-md leading-relaxed">
            Each discipline is programmed with clear progression, technical coaching, and measurable outcomes.
          </p>
        </div>

        {/* Asymmetric 2x2 Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-10 lg:gap-y-16">
          {programs.map((program, idx) => (
            <ProgramCard key={program.id} program={program} index={idx} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { TrainerCard } from '../ui/TrainerCard';
import { trainers } from '../../data/trainers';

export function Trainers() {
  return (
    <SectionWrapper id="coaches">
      <div className="space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-6">
            <SectionLabel number="07" label="COACHING TEAM" />
            <SectionHeading className="max-w-3xl">
              LED BY SPECIALISTS IN{' '}
              <span className="font-editorial-italic font-normal">
                human performance.
              </span>
            </SectionHeading>
          </div>
          <p className="text-sm sm:text-base text-[#777870] max-w-md leading-relaxed">
            Our coaching roster brings together strength biomechanics, mobility science, and athletic conditioning.
          </p>
        </div>

        {/* 3-Column Desktop, 2-Column Tablet, Stacked Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {trainers.map((trainer, idx) => (
            <TrainerCard key={trainer.id} trainer={trainer} index={idx} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

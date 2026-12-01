import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { TestimonialSlider } from '../ui/TestimonialSlider';
import { testimonials } from '../../data/testimonials';

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <div className="space-y-10 sm:space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-6">
            <SectionLabel number="10" label="MEMBER STORIES" />
            <SectionHeading className="max-w-3xl">
              PROOF IN THE{' '}
              <span className="font-editorial-italic font-normal">practice.</span>
            </SectionHeading>
          </div>
          <span className="font-mono-label text-[11px] text-[#777870]">
            SWIPE OR USE CONTROLS
          </span>
        </div>

        <TestimonialSlider testimonials={testimonials} />
      </div>
    </SectionWrapper>
  );
}

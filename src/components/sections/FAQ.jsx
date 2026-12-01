import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { Accordion } from '../ui/Accordion';
import { faqs } from '../../data/faq';

export function FAQ() {
  return (
    <SectionWrapper id="faq">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-6">
          <SectionLabel number="11" label="FAQ" />
          <SectionHeading>
            COMMON{' '}
            <span className="font-editorial-italic font-normal">questions.</span>
          </SectionHeading>
          <p className="text-sm sm:text-base text-[#777870] leading-relaxed max-w-sm">
            Everything you need to know before stepping onto the training floor for your first session.
          </p>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={faqs} />
        </div>
      </div>
    </SectionWrapper>
  );
}

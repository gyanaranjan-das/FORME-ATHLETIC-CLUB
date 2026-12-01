import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { ContactForm } from '../ui/ContactForm';
import { Reveal } from '../common/Reveal';

export function Contact({ selectedPlan }) {
  return (
    <SectionWrapper id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Heading & Supporting Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6">
            <SectionLabel number="12" label="BOOK AN INTRO SESSION" />
            <SectionHeading>
              READY TO CHANGE YOUR{' '}
              <span className="font-editorial-italic font-normal">form?</span>
            </SectionHeading>
          </div>

          <Reveal delay={0.1} className="space-y-6">
            <p className="text-base sm:text-lg text-[#171916] leading-relaxed max-w-md">
              Your next chapter starts with a conversation. Tell us what you’re working towards.
            </p>

            <div className="border-t border-[#DFDED6] pt-6 space-y-4">
              <div>
                <span className="font-mono-label text-[11px] text-[#777870] block mb-1">
                  STUDIO HOURS
                </span>
                <p className="text-sm text-[#171916]">
                  Monday – Saturday: 05:30 – 21:30
                  <br />
                  Sunday: 07:00 – 16:00
                </p>
              </div>
              <div>
                <span className="font-mono-label text-[11px] text-[#777870] block mb-1">
                  LOCATION
                </span>
                <p className="text-sm text-[#171916]">
                  420 Mercer Street, District 04
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Form */}
        <Reveal delay={0.12} className="lg:col-span-7">
          <ContactForm selectedPlan={selectedPlan} />
        </Reveal>
      </div>
    </SectionWrapper>
  );
}

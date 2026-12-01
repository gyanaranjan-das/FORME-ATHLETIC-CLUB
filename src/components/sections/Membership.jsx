import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { MembershipCard } from '../ui/MembershipCard';
import { memberships } from '../../data/memberships';

export function Membership({ selectedPlan, onSelectPlan }) {
  const handleSelect = (planName) => {
    onSelectPlan(planName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SectionWrapper id="membership">
      <div className="space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-6">
            <SectionLabel number="09" label="MEMBERSHIP" />
            <SectionHeading className="max-w-3xl">
              THREE TIERS. BUILT FOR{' '}
              <span className="font-editorial-italic font-normal">
                consistent
              </span>{' '}
              PROGRESSION.
            </SectionHeading>
          </div>
          <p className="text-sm sm:text-base text-[#777870] max-w-md leading-relaxed">
            Select a membership tier to pre-fill your introductory session enquiry below. Prices shown are illustrative.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {memberships.map((plan, idx) => (
            <MembershipCard
              key={plan.id}
              plan={plan}
              index={idx}
              isSelected={selectedPlan === plan.name}
              onSelectPlan={handleSelect}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

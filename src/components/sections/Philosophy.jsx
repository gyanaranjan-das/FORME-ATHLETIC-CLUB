import philosophyImg from '../../assets/images/philosophy-strength.jpg';
import { SectionWrapper } from '../layout/SectionWrapper';
import { SectionLabel } from '../common/SectionLabel';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

const PILLARS = [
  {
    number: '01',
    title: 'Strength',
    description: 'Build a stronger foundation through progressive, measurable resistance work.',
  },
  {
    number: '02',
    title: 'Movement',
    description: 'Improve mobility, joint control, and athletic mechanics across every plane.',
  },
  {
    number: '03',
    title: 'Discipline',
    description: 'Develop consistency and quiet confidence that carries beyond the training floor.',
  },
];

export function Philosophy() {
  return (
    <SectionWrapper id="philosophy">
      <div className="space-y-12 sm:space-y-16">
        <div className="space-y-6">
          <SectionLabel number="04" label="PHILOSOPHY" />
          <SectionHeading className="max-w-4xl">
            MORE THAN FITNESS. A WAY OF MOVING THROUGH{' '}
            <span className="font-editorial-italic font-normal">life.</span>
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Image */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#DFDED6] bg-[#171916]">
              <img
                src={philosophyImg}
                alt="Chalked hands gripping a matte black knurled barbell in directional studio light"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>

          {/* Right Editorial Copy + Three Pillars */}
          <div className="lg:col-span-6 space-y-10">
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-xl text-[#171916] leading-relaxed">
                FORME represents a more intentional approach to physical development. We combine structured programming, expert coaching, and an environment engineered for focus.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#777870] leading-relaxed">
                Train with intention. Build beyond limits. Every detail—from barbell knurling to natural light—is designed to elevate how you move and perform.
              </p>
            </Reveal>

            <div className="border-t border-[#DFDED6]">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={0.15 + idx * 0.08}>
                  <div className="group border-b border-[#DFDED6] py-5 flex items-start gap-5 transition-colors hover:bg-[#171916]/[0.02] px-2 -mx-2">
                    <span className="font-mono-label text-xs text-[#777870] pt-1 group-hover:text-[#171916] transition-colors">
                      {pillar.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-semibold uppercase text-[#171916] flex items-center gap-2.5">
                        <span>{pillar.title}</span>
                        <span
                          className="w-2 h-2 rounded-full bg-[#C5F467] opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-sm text-[#777870] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

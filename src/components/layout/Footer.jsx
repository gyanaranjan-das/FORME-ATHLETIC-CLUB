import { ArrowUpRight } from 'lucide-react';
import { BackToTop } from '../common/BackToTop';
import { Reveal } from '../common/Reveal';

const FOOTER_LINKS = [
  { label: 'About', href: '#philosophy' },
  { label: 'Training', href: '#training' },
  { label: 'Studio', href: '#studio' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Membership', href: '#membership' },
  { label: 'FAQ', href: '#faq' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];

export function Footer() {
  return (
    <footer className="bg-[#171916] text-[#F4F3EE] pt-20 pb-10 sm:pt-28 sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {/* Oversized Closing Statement */}
        <Reveal>
          <div className="border-b border-[#DFDED6]/15 pb-14 sm:pb-20 mb-14 sm:mb-16">
            <span className="font-mono-label text-[#C5F467] block mb-5">
              [13] FORME ATHLETIC CLUB
            </span>
            <h2 className="text-display-lg font-bold uppercase tracking-tight text-[#F4F3EE] max-w-5xl">
              MAKE MOVEMENT{' '}
              <span className="font-editorial-italic font-normal text-[#C5F467]">
                mean
              </span>{' '}
              SOMETHING.
            </h2>
          </div>
        </Reveal>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#DFDED6]/15">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#hero"
              className="font-display text-2xl font-bold tracking-[-0.04em] uppercase text-[#F4F3EE] inline-block"
            >
              FORME<span className="text-[#C5F467]">.</span>
            </a>
            <p className="text-sm text-[#A5A49E] max-w-xs leading-relaxed">
              Performance is a form of art. A boutique athletic club built around strength, movement, and discipline.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-label text-xs text-[#A5A49E]">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F4F3EE] hover:text-[#C5F467] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Studio */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-label text-xs text-[#A5A49E]">
              STUDIO & CONTACT
            </h3>
            <div className="space-y-2.5 text-sm text-[#F4F3EE]">
              <p className="text-[#A5A49E]">
                420 Mercer Street, District 04
                <br />
                Mon–Sat: 05:30 – 21:30
              </p>
              <p>
                <a
                  href="mailto:concierge@formeathletic.club"
                  className="hover:text-[#C5F467] transition-colors"
                >
                  concierge@formeathletic.club
                </a>
              </p>
              <p className="text-[#A5A49E]">+91 98200 00412</p>
            </div>
          </div>

          {/* Social */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-label text-xs text-[#A5A49E]">SOCIAL</h3>
            <ul className="space-y-2.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#F4F3EE] hover:text-[#C5F467] transition-colors group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#A5A49E] group-hover:text-[#C5F467] transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-label text-[11px] text-[#A5A49E]">
            © {new Date().getFullYear()} FORME ATHLETIC CLUB. ALL RIGHTS RESERVED.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

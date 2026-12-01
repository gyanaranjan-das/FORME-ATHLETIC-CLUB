import { Reveal } from './Reveal';

export function SectionHeading({
  children,
  as: Tag = 'h2',
  className = '',
  dark = false,
}) {
  return (
    <Reveal>
      <Tag
        className={`text-h1 font-semibold uppercase tracking-tight ${
          dark ? 'text-[#F4F3EE]' : 'text-[#171916]'
        } ${className}`}
      >
        {children}
      </Tag>
    </Reveal>
  );
}

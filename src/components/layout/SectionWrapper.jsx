export function SectionWrapper({
  id,
  children,
  dark = false,
  className = '',
  noPadding = false,
}) {
  return (
    <section
      id={id}
      className={`${
        dark
          ? 'bg-[#171916] text-[#F4F3EE]'
          : 'bg-[#F4F3EE] text-[#171916]'
      } ${
        noPadding ? '' : 'py-[72px] sm:py-24 lg:py-[136px]'
      } border-b ${
        dark ? 'border-[#DFDED6]/15' : 'border-[#DFDED6]'
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        {children}
      </div>
    </section>
  );
}

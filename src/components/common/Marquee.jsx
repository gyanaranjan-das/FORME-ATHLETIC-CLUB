export function Marquee() {
  const statement =
    'STRENGTH IS BUILT. DISCIPLINE IS EARNED. PERFORMANCE IS CREATED.';

  const items = Array.from({ length: 4 }, (_, i) => i);

  return (
    <section
      aria-label="Brand philosophy marquee"
      className="bg-[#171916] text-[#F4F3EE] border-y border-[#DFDED6]/15 py-5 overflow-hidden marquee-container select-none"
    >
      <div className="animate-marquee items-center">
        {items.map((idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-display text-sm sm:text-base md:text-lg font-medium tracking-[0.12em] uppercase px-6">
              {statement}
            </span>
            <span
              className="w-2 h-2 rounded-full bg-[#C5F467] shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

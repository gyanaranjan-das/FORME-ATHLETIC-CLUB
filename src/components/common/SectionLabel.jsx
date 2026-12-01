export function SectionLabel({ number, label, dark = false, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono-label ${
        dark ? 'text-[#A5A49E]' : 'text-[#777870]'
      } ${className}`}
    >
      {number && (
        <span className={dark ? 'text-[#C5F467]' : 'text-[#171916]'}>
          [{number}]
        </span>
      )}
      <span className="h-[1px] w-6 bg-current opacity-40" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

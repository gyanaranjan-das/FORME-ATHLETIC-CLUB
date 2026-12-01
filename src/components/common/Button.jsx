import { ArrowUpRight, ArrowDown } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon = 'arrow-up-right',
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-mono-label font-medium transition-all duration-200 rounded-[2px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5F467] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group';

  const variants = {
    primary:
      'bg-[#C5F467] text-[#171916] hover:bg-[#b5e850] active:scale-[0.99]',
    ink:
      'bg-[#171916] text-[#F4F3EE] hover:bg-[#2a2d28] active:scale-[0.99]',
    outline:
      'bg-transparent text-[#171916] border border-[#171916] hover:bg-[#171916] hover:text-[#F4F3EE]',
    outlineLight:
      'bg-transparent text-[#F4F3EE] border border-[#DFDED6]/40 hover:border-[#C5F467] hover:text-[#C5F467]',
    ghost:
      'bg-transparent text-[#171916] hover:text-[#777870] px-0',
  };

  const sizes = {
    sm: 'px-4 py-2.5 text-[11px]',
    md: 'px-6 py-3.5 text-xs',
    lg: 'px-8 py-4 text-xs',
  };

  const IconComponent =
    icon === 'arrow-down' ? ArrowDown : icon === 'arrow-up-right' ? ArrowUpRight : null;

  const content = (
    <>
      <span>{children}</span>
      {IconComponent && (
        <IconComponent
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            icon === 'arrow-down'
              ? 'group-hover:translate-y-0.5'
              : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
          }`}
          aria-hidden="true"
        />
      )}
    </>
  );

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

'use client';

import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function MembershipCard({ plan, index, isSelected, onSelectPlan }) {
  const isHighlighted = plan.featured || isSelected;
  const prefersReducedMotion = useReducedMotion();

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <motion.article
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex h-full flex-col justify-between p-6 sm:p-8 rounded-[4px] border transition-colors duration-300 ${
          isHighlighted
            ? 'bg-[#171916] text-[#F4F3EE] border-[#171916]'
            : 'bg-[#F4F3EE] text-[#171916] border-[#DFDED6] hover:border-[#171916]'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3 pb-6 border-b border-current/15">
            <span
              className={`font-mono-label text-xs ${
                isHighlighted ? 'text-[#A5A49E]' : 'text-[#777870]'
              }`}
            >
              TIER {plan.number}
            </span>
            {plan.badge && (
              <span className="font-mono-label text-[10px] bg-[#C5F467] text-[#171916] px-2.5 py-1 rounded-[2px] font-medium">
                {plan.badge}
              </span>
            )}
          </div>

          <div className="py-6 border-b border-current/15 space-y-3">
            <h3 className="text-h3 font-semibold uppercase">{plan.name}</h3>
            <div className="flex items-baseline gap-2">
              <span
                className={`font-display text-4xl sm:text-5xl font-bold tracking-tight ${
                  isHighlighted ? 'text-[#C5F467]' : 'text-[#171916]'
                }`}
              >
                {plan.price}
              </span>
              <span
                className={`font-mono-label text-xs ${
                  isHighlighted ? 'text-[#A5A49E]' : 'text-[#777870]'
                }`}
              >
                {plan.period}
              </span>
            </div>
            <p
              className={`text-sm leading-relaxed ${
                isHighlighted ? 'text-[#A5A49E]' : 'text-[#777870]'
              }`}
            >
              {plan.tagline}
            </p>
          </div>

          <ul className="py-6 space-y-3.5">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm">
                <Check
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isHighlighted ? 'text-[#C5F467]' : 'text-[#171916]'
                  }`}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4">
          <Button
            type="button"
            onClick={() => onSelectPlan(plan.name)}
            variant={isHighlighted ? 'primary' : 'ink'}
            size="lg"
            className="w-full"
          >
            {isSelected
              ? `SELECTED: ${plan.name.toUpperCase()}`
              : `SELECT ${plan.name.toUpperCase()}`}
          </Button>
        </div>
      </motion.article>
    </Reveal>
  );
}

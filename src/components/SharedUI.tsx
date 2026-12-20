import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useScrollHelpers';
import type { ReactNode } from 'react';

export function CountUpStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.5);
  const current = useCountUp(value, 1800, inView);
  const display = value % 1 !== 0 ? current.toFixed(1) : Math.round(current).toString();

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold text-white sm:text-5xl">
        {display}
        <span className="text-gradient-violet">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-agency-body">{label}</div>
    </div>
  );
}

export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl glass transition-all duration-500 ease-agency hover:border-violet-neon/40 ${className}`}
    >
      {children}
    </div>
  );
}

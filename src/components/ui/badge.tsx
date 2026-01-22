import * as React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'success' | 'warning' | 'info' | 'neutral';
}

export const Badge: React.FC<BadgeProps> = ({ className, tone = 'neutral', ...props }) => {
  const toneClass: Record<NonNullable<BadgeProps['tone']>, string> = {
    neutral: 'bg-white/10 text-gray-100',
    success: 'bg-emerald-500/20 text-emerald-200',
    warning: 'bg-amber-500/20 text-amber-100',
    info: 'bg-cyan-500/20 text-cyan-100',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide', toneClass[tone], className)} {...props} />
  );
};

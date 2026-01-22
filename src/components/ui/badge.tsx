import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive: 'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
        outline: 'text-foreground',
        // Rarity variants
        common: 'border-transparent bg-rarity-common text-gray-900',
        uncommon: 'border-transparent bg-rarity-uncommon text-gray-900',
        rare: 'border-transparent bg-rarity-rare text-white',
        epic: 'border-transparent bg-rarity-epic text-white',
        legendary: 'border-transparent bg-rarity-legendary text-gray-900 animate-pulse',
        // Element variants
        fire: 'border-transparent bg-gaming-fire text-white',
        ice: 'border-transparent bg-gaming-ice text-white',
        nature: 'border-transparent bg-gaming-nature text-white',
        dark: 'border-transparent bg-gray-800 text-white',
        light: 'border-transparent bg-yellow-300 text-gray-900',
        lightning: 'border-transparent bg-yellow-500 text-gray-900',
        physical: 'border-transparent bg-gray-500 text-white',
        void: 'border-transparent bg-purple-900 text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

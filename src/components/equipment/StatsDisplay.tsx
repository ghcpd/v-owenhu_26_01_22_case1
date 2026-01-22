/**
 * StatsDisplay component for showing equipment statistics
 * with visual bars and formatted values
 */

import { cn } from '@/lib/utils';
import type { EquipmentStats } from '@/types';
import {
  Sword,
  Shield,
  Heart,
  Droplet,
  Zap,
  Target,
  Wind,
  Sparkles,
  Flame,
  ShieldCheck,
} from 'lucide-react';

interface StatsDisplayProps {
  stats: EquipmentStats;
  className?: string;
  showBars?: boolean;
  compact?: boolean;
}

interface StatConfig {
  key: keyof EquipmentStats;
  label: string;
  icon: React.ReactNode;
  color: string;
  maxValue: number;
}

const statConfigs: StatConfig[] = [
  { key: 'attack', label: 'Attack', icon: <Sword size={14} />, color: 'bg-gaming-fire', maxValue: 500 },
  { key: 'defense', label: 'Defense', icon: <Shield size={14} />, color: 'bg-gaming-ice', maxValue: 400 },
  { key: 'health', label: 'Health', icon: <Heart size={14} />, color: 'bg-gaming-nature', maxValue: 1000 },
  { key: 'mana', label: 'Mana', icon: <Droplet size={14} />, color: 'bg-blue-500', maxValue: 500 },
  { key: 'criticalChance', label: 'Crit Chance', icon: <Target size={14} />, color: 'bg-yellow-500', maxValue: 50 },
  { key: 'criticalDamage', label: 'Crit Damage', icon: <Zap size={14} />, color: 'bg-orange-500', maxValue: 300 },
  { key: 'speed', label: 'Speed', icon: <Wind size={14} />, color: 'bg-purple-500', maxValue: 50 },
  { key: 'luck', label: 'Luck', icon: <Sparkles size={14} />, color: 'bg-pink-500', maxValue: 100 },
  { key: 'elementalDamage', label: 'Elemental', icon: <Flame size={14} />, color: 'bg-gaming-accent', maxValue: 200 },
  { key: 'resistance', label: 'Resistance', icon: <ShieldCheck size={14} />, color: 'bg-teal-500', maxValue: 100 },
];

export function StatsDisplay({ stats, className, showBars = true, compact = false }: StatsDisplayProps) {
  // Filter out undefined stats
  const activeStats = statConfigs.filter((config) => stats[config.key] !== undefined);

  if (activeStats.length === 0) {
    return (
      <div className={cn('text-muted-foreground text-sm', className)}>
        No stats available
      </div>
    );
  }

  if (compact) {
    return (
      <div className={cn('flex flex-wrap gap-2', className)}>
        {activeStats.map((config) => {
          const value = stats[config.key];
          if (value === undefined) return null;

          const isNegative = value < 0;
          const displayValue = isNegative ? value : `+${value}`;
          const suffix = config.key === 'criticalChance' ? '%' : '';

          return (
            <div
              key={config.key}
              className={cn(
                'flex items-center gap-1 px-2 py-1 rounded-md bg-secondary text-xs',
                isNegative ? 'text-gaming-fire' : 'text-gaming-nature'
              )}
            >
              {config.icon}
              <span>{displayValue}{suffix}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('space-y-3', className)}>
      {activeStats.map((config) => {
        const value = stats[config.key];
        if (value === undefined) return null;

        const percentage = Math.min(Math.abs(value) / config.maxValue * 100, 100);
        const isNegative = value < 0;
        const displayValue = isNegative ? value : `+${value}`;
        const suffix = config.key === 'criticalChance' ? '%' : '';

        return (
          <div key={config.key} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className={cn('p-1 rounded', config.color, 'bg-opacity-20')}>
                  {config.icon}
                </span>
                <span className="text-muted-foreground">{config.label}</span>
              </div>
              <span
                className={cn(
                  'font-medium',
                  isNegative ? 'text-gaming-fire' : 'text-foreground'
                )}
              >
                {displayValue}{suffix}
              </span>
            </div>
            {showBars && (
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500',
                    isNegative ? 'bg-gaming-fire' : config.color
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * StatsSummary for quick stat overview
 */
interface StatsSummaryProps {
  stats: EquipmentStats;
  className?: string;
}

export function StatsSummary({ stats, className }: StatsSummaryProps) {
  const mainStats = [
    { key: 'attack' as const, icon: '⚔️', color: 'text-gaming-fire' },
    { key: 'defense' as const, icon: '🛡️', color: 'text-gaming-ice' },
    { key: 'health' as const, icon: '❤️', color: 'text-gaming-nature' },
  ];

  return (
    <div className={cn('flex items-center gap-4', className)}>
      {mainStats.map(({ key, icon, color }) => {
        const value = stats[key];
        if (value === undefined) return null;
        return (
          <span key={key} className={cn('flex items-center gap-1 text-sm', color)}>
            <span>{icon}</span>
            <span className="font-medium">{value}</span>
          </span>
        );
      })}
    </div>
  );
}

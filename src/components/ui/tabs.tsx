import * as React from 'react';
import { cn } from '../../lib/utils';

interface TabOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ options, value, onChange }) => (
  <div className="flex gap-2 rounded-full bg-white/5 p-1">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition',
          value === option.value ? 'bg-vault-accent text-white shadow-glow' : 'text-gray-400 hover:text-white',
        )}
        onClick={() => onChange(option.value)}
      >
        {option.icon}
        {option.label}
      </button>
    ))}
  </div>
);

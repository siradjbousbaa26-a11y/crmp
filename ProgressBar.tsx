import React from 'react';
import { cn } from '../../utils/cn';

export interface ProgressBarProps {
  value: number; // 0 to 100
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  color?: 'default' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'auto';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  showLabel = false,
  size = 'md',
  className,
  color = 'auto',
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  const getColorClass = () => {
    if (color !== 'auto') {
      const colorMap = {
        default: 'bg-slate-600 dark:bg-slate-400',
        indigo: 'bg-indigo-600 dark:bg-indigo-500',
        emerald: 'bg-emerald-600 dark:bg-emerald-500',
        amber: 'bg-amber-500 dark:bg-amber-400',
        rose: 'bg-rose-600 dark:bg-rose-500',
      };
      return colorMap[color];
    }
    if (clampedValue >= 100) return 'bg-emerald-500';
    if (clampedValue >= 60) return 'bg-indigo-600 dark:bg-indigo-500';
    if (clampedValue >= 25) return 'bg-amber-500';
    return 'bg-slate-500';
  };

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-1">
        {showLabel && (
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Progress
          </span>
        )}
        {showLabel && (
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
            {clampedValue}%
          </span>
        )}
      </div>
      <div
        className={cn(
          'w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5',
          heightClasses[size]
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            getColorClass()
          )}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
};


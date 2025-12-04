import { cn } from '@/lib/utils';

interface RiskBadgeProps {
  level: 'low' | 'medium' | 'high';
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export const RiskBadge = ({ level, showLabel = true, size = 'md' }: RiskBadgeProps) => {
  const labels = {
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk',
  };

  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
  
  const levelClasses = {
    low: 'bg-risk-low-bg text-risk-low',
    medium: 'bg-risk-medium-bg text-risk-medium',
    high: 'bg-risk-high-bg text-risk-high',
  };

  const dotSizeClasses = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2';
  
  const dotLevelClasses = {
    low: 'bg-risk-low',
    medium: 'bg-risk-medium',
    high: 'bg-risk-high',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        sizeClasses,
        levelClasses[level]
      )}
    >
      <span
        className={cn(
          'rounded-full',
          dotSizeClasses,
          dotLevelClasses[level]
        )}
      />
      {showLabel && labels[level]}
    </span>
  );
};
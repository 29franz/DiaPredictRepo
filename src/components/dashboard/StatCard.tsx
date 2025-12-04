import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

export const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  variant = 'default' 
}: StatCardProps) => {
  return (
    <div className="clinical-card p-5 fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="metric-label">{title}</p>
          <p className="metric-value mt-1">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <p className={cn(
              'mt-2 text-xs font-medium',
              trend.isPositive ? 'text-risk-low' : 'text-risk-high'
            )}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last week
            </p>
          )}
        </div>
        <div className={cn(
          'flex h-10 w-10 items-center justify-center rounded-lg',
          variant === 'default' && 'bg-accent text-accent-foreground',
          variant === 'primary' && 'bg-primary/10 text-primary',
          variant === 'success' && 'bg-risk-low-bg text-risk-low',
          variant === 'warning' && 'bg-risk-medium-bg text-risk-medium',
          variant === 'danger' && 'bg-risk-high-bg text-risk-high'
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};

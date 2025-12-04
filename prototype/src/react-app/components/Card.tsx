// Card Component - Nexus OS Design System

import { ReactNode, HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Card variant style
   * @default 'standard'
   */
  variant?: 'standard' | 'metric' | 'elevated';
  
  /**
   * Card content
   */
  children: ReactNode;
  
  /**
   * Optional card header
   */
  header?: ReactNode;
  
  /**
   * Optional card footer
   */
  footer?: ReactNode;
  
  /**
   * Padding size
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  
  /**
   * Border color variant
   */
  borderColor?: 'purple' | 'cyan' | 'gray';
}

export function Card({
  variant = 'standard',
  children,
  header,
  footer,
  padding = 'md',
  borderColor = 'purple',
  className = '',
  ...props
}: CardProps) {
  // Padding classes
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  
  // Border color classes
  const borderColorClasses = {
    purple: 'border-purple-500/20',
    cyan: 'border-cyan-500/20',
    gray: 'border-gray-700/50',
  };
  
  // Variant classes
  const variantClasses = {
    standard: `bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl border ${borderColorClasses[borderColor]} shadow-xl`,
    metric: 'bg-gray-800/50 rounded-xl border border-gray-700/30',
    elevated: 'bg-bg-elevated rounded-2xl border border-purple-500/20 shadow-xl',
  };
  
  const baseClasses = variantClasses[variant];
  const paddingClass = paddingClasses[padding];
  
  const classes = `${baseClasses} ${paddingClass} ${className}`.trim();

  return (
    <div className={classes} {...props}>
      {header && (
        <div className="mb-4 border-b border-gray-700/30 pb-4">
          {header}
        </div>
      )}
      <div>{children}</div>
      {footer && (
        <div className="mt-4 border-t border-gray-700/30 pt-4">
          {footer}
        </div>
      )}
    </div>
  );
}

/**
 * Metric Card Component - Specialized card for displaying metrics
 */
export interface MetricCardProps {
  /**
   * Metric title
   */
  title: string;
  
  /**
   * Metric value
   */
  value: string | number;
  
  /**
   * Optional icon
   */
  icon?: ReactNode;
  
  /**
   * Optional trend indicator
   */
  trend?: 'up' | 'down' | 'neutral';
  
  /**
   * Optional trend value
   */
  trendValue?: string;
  
  /**
   * Optional subtitle/description
   */
  subtitle?: string;
}

export function MetricCard({
  title,
  value,
  icon,
  trend,
  trendValue,
  subtitle,
}: MetricCardProps) {
  return (
    <Card variant="metric" className="text-center">
      {icon && (
        <div className="mb-2 flex justify-center text-cyan-400">
          {icon}
        </div>
      )}
      <div className="text-3xl font-bold text-cyan-400 mb-1">
        {value}
      </div>
      <div className="text-gray-400 text-sm mb-1">{title}</div>
      {subtitle && (
        <div className="text-gray-500 text-xs">{subtitle}</div>
      )}
      {trend && (
        <div
          className={`text-xs mt-1 ${
            trend === 'up'
              ? 'text-signal-green'
              : trend === 'down'
              ? 'text-alert-red'
              : 'text-gray-400'
          }`}
        >
          {trend === 'up' && '↑'}
          {trend === 'down' && '↓'}
          {trend === 'neutral' && '—'}
          {trendValue && ` ${trendValue}`}
        </div>
      )}
    </Card>
  );
}

export default Card;




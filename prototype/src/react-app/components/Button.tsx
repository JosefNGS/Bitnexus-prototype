// Button Component - Nexus OS Design System

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button variant style
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'tertiary';
  
  /**
   * Button size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Show loading spinner and disable button
   */
  loading?: boolean;
  
  /**
   * Icon to display before the label
   */
  icon?: ReactNode;
  
  /**
   * Icon to display after the label
   */
  iconRight?: ReactNode;
  
  /**
   * Button label text
   */
  children: ReactNode;
  
  /**
   * Full width button
   */
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  children,
  fullWidth = false,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  // Base classes
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-deep disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Size classes
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm min-h-[44px]',
    md: 'px-4 py-3 text-base min-h-[44px]',
    lg: 'px-6 py-4 text-lg min-h-[48px]',
  };
  
  // Variant classes
  const variantClasses = {
    primary: 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white focus:ring-purple-500/50 shadow-[0_0_15px_rgba(124,58,237,0.2)] hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]',
    secondary: 'bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 hover:bg-cyan-500/30 text-cyan-400 focus:ring-cyan-500/50',
    tertiary: 'bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-medium focus:ring-cyan-500/50',
  };
  
  // Full width class
  const widthClass = fullWidth ? 'w-full' : '';
  
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`.trim();

  return (
    <button
      className={classes}
      disabled={isDisabled}
      {...props}
    >
      {loading && (
        <span className="mr-2">
          <LoadingSpinner size="sm" />
        </span>
      )}
      {!loading && icon && (
        <span className="mr-2 flex items-center">{icon}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && (
        <span className="ml-2 flex items-center">{iconRight}</span>
      )}
    </button>
  );
}

export default Button;




// Loading Spinner Component - Nexus OS Design System

import { ReactNode } from 'react';

export interface LoadingSpinnerProps {
  /**
   * Spinner size
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Spinner variant
   * @default 'spinner'
   */
  variant?: 'spinner' | 'dots' | 'pulse';
  
  /**
   * Spinner color variant
   * @default 'purple'
   */
  color?: 'purple' | 'cyan' | 'white';
}

export function LoadingSpinner({ 
  size = 'md',
  variant = 'spinner',
  color = 'purple',
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const colorClasses = {
    purple: {
      border: 'border-nexus-purple/20',
      borderTop: 'border-t-nexus-purple',
      bg: 'bg-nexus-purple',
    },
    cyan: {
      border: 'border-tech-cyan/20',
      borderTop: 'border-t-tech-cyan',
      bg: 'bg-tech-cyan',
    },
    white: {
      border: 'border-white/20',
      borderTop: 'border-t-white',
      bg: 'bg-white',
    },
  };

  const colors = colorClasses[color];

  if (variant === 'spinner') {
    return (
      <div 
        className={`${sizeClasses[size]} border-4 ${colors.border} ${colors.borderTop} rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  if (variant === 'dots') {
    const dotSize = size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : 'w-4 h-4';
    return (
      <div className="flex items-center gap-1.5" role="status" aria-label="Loading">
        <div className={`${dotSize} ${colors.bg} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
        <div className={`${dotSize} ${colors.bg} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
        <div className={`${dotSize} ${colors.bg} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  // Pulse variant
  return (
    <div 
      className={`${sizeClasses[size]} ${colors.bg} rounded-full animate-pulse opacity-75`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

/**
 * Full Page Loading Overlay
 */
export interface LoadingOverlayProps {
  /**
   * Loading message
   */
  message?: string;
  
  /**
   * Show overlay
   */
  show?: boolean;
}

export function LoadingOverlay({ message, show = true }: LoadingOverlayProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-bg-deep/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        {message && (
          <p className="text-gray-400 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}

/**
 * Inline Loading State
 */
export interface InlineLoadingProps {
  /**
   * Loading message
   */
  message?: string;
  
  /**
   * Spinner size
   */
  size?: 'sm' | 'md' | 'lg';
}

export function InlineLoading({ message, size = 'md' }: InlineLoadingProps) {
  return (
    <div className="flex items-center gap-3 py-4">
      <LoadingSpinner size={size} />
      {message && (
        <span className="text-gray-400 text-sm">{message}</span>
      )}
    </div>
  );
}

export default LoadingSpinner;


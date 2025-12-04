// Error Message Component - Nexus OS Design System

import { ReactNode } from 'react';
import { AlertCircle, X } from 'lucide-react';

export interface ErrorMessageProps {
  /**
   * Error message text
   */
  message: string;
  
  /**
   * Error title (optional)
   */
  title?: string;
  
  /**
   * Callback when error is dismissed (optional)
   */
  onDismiss?: () => void;
  
  /**
   * Error variant
   * @default 'inline'
   */
  variant?: 'inline' | 'banner' | 'alert';
  
  /**
   * Full width error message
   */
  fullWidth?: boolean;
  
  /**
   * Additional content
   */
  children?: ReactNode;
}

export function ErrorMessage({
  message,
  title,
  onDismiss,
  variant = 'inline',
  fullWidth = false,
  children,
}: ErrorMessageProps) {
  const widthClass = fullWidth ? 'w-full' : '';

  if (variant === 'inline') {
    return (
      <div className={`flex items-start gap-2 ${widthClass}`} role="alert">
        <AlertCircle className="w-5 h-5 text-alert-red flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className="text-sm font-semibold text-alert-red mb-1">{title}</h4>
          )}
          <p className="text-sm text-alert-red">{message}</p>
          {children}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 hover:bg-alert-red/10 rounded transition-all text-alert-red flex-shrink-0"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div
        className={`bg-alert-red/20 border border-alert-red/50 rounded-xl p-4 ${widthClass}`}
        role="alert"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-alert-red flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            {title && (
              <h4 className="text-sm font-semibold text-alert-red mb-1">{title}</h4>
            )}
            <p className="text-sm text-alert-red">{message}</p>
            {children}
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="p-1 hover:bg-alert-red/10 rounded transition-all text-alert-red flex-shrink-0"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Alert variant
  return (
    <div
      className={`bg-gradient-to-br from-alert-red/20 to-alert-red/10 border border-alert-red/50 rounded-xl p-6 ${widthClass}`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 text-alert-red flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {title && (
            <h3 className="text-lg font-semibold text-alert-red mb-2">{title}</h3>
          )}
          <p className="text-alert-red">{message}</p>
          {children}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 hover:bg-alert-red/10 rounded transition-all text-alert-red flex-shrink-0"
            aria-label="Dismiss error"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;




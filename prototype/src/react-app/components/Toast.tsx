// Toast/Notification Component - Nexus OS Design System

import { ReactNode, useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  /**
   * Unique toast ID
   */
  id: string;
  
  /**
   * Toast message
   */
  message: string;
  
  /**
   * Toast type
   */
  type: ToastType;
  
  /**
   * Optional title
   */
  title?: string;
  
  /**
   * Duration in milliseconds (0 = no auto-dismiss)
   * @default 5000
   */
  duration?: number;
  
  /**
   * Action button
   */
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface ToastProps {
  /**
   * Toast configuration
   */
  toast: Toast;
  
  /**
   * Callback when toast is dismissed
   */
  onDismiss: (id: string) => void;
  
  /**
   * Toast position
   * @default 'top-right'
   */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

export function ToastNotification({ toast, onDismiss, position = 'top-right' }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  // Auto-dismiss
  useEffect(() => {
    if (toast.duration === 0) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(toast.id), 300); // Wait for fade out
    }, toast.duration || 5000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onDismiss]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => onDismiss(toast.id), 300);
  };

  // Icon and color configuration
  const config = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-signal-green/20',
      borderColor: 'border-signal-green/50',
      iconColor: 'text-signal-green',
      textColor: 'text-white',
    },
    error: {
      icon: AlertCircle,
      bgColor: 'bg-alert-red/20',
      borderColor: 'border-alert-red/50',
      iconColor: 'text-alert-red',
      textColor: 'text-white',
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-wealth-gold/20',
      borderColor: 'border-wealth-gold/50',
      iconColor: 'text-wealth-gold',
      textColor: 'text-white',
    },
    info: {
      icon: Info,
      bgColor: 'bg-tech-cyan/20',
      borderColor: 'border-tech-cyan/50',
      iconColor: 'text-tech-cyan',
      textColor: 'text-white',
    },
  };

  const { icon: Icon, bgColor, borderColor, iconColor, textColor } = config[toast.type];

  // Position classes
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2',
  };

  return (
    <div
      className={`fixed ${positionClasses[position]} z-50 max-w-sm w-full transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}
    >
      <div
        className={`${bgColor} ${borderColor} border rounded-xl p-4 backdrop-blur-xl shadow-xl flex items-start gap-3`}
      >
        <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          {toast.title && (
            <h4 className={`font-semibold ${textColor} mb-1`}>{toast.title}</h4>
          )}
          <p className={`text-sm ${textColor}`}>{toast.message}</p>
          {toast.action && (
            <button
              onClick={() => {
                toast.action?.onClick();
                handleDismiss();
              }}
              className="mt-2 text-sm font-medium underline hover:no-underline"
            >
              {toast.action.label}
            </button>
          )}
        </div>
        <button
          onClick={handleDismiss}
          className="p-1 hover:bg-black/20 rounded transition-all text-gray-400 hover:text-white flex-shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Toast Container - Manages multiple toasts
 */
export interface ToastContainerProps {
  /**
   * Array of active toasts
   */
  toasts: Toast[];
  
  /**
   * Callback when toast is dismissed
   */
  onDismiss: (id: string) => void;
  
  /**
   * Toast position
   * @default 'top-right'
   */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

export function ToastContainer({ toasts, onDismiss, position = 'top-right' }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <div className="relative">
        {toasts.map((toast) => (
          <ToastNotification
            key={toast.id}
            toast={toast}
            onDismiss={onDismiss}
            position={position}
          />
        ))}
      </div>
    </div>
  );
}

export default ToastNotification;




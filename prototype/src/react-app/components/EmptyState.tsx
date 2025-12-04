// Empty State Component - Nexus OS Design System

import { ReactNode } from 'react';
import { Inbox, Search, AlertCircle } from 'lucide-react';
import { Button, ButtonProps } from './Button';

export type EmptyStateType = 'default' | 'no-results' | 'error';

export interface EmptyStateProps {
  /**
   * Empty state type
   * @default 'default'
   */
  type?: EmptyStateType;
  
  /**
   * Title text
   */
  title: string;
  
  /**
   * Description text
   */
  description?: string;
  
  /**
   * Custom icon (overrides type icon)
   */
  icon?: ReactNode;
  
  /**
   * Action button
   */
  action?: {
    label: string;
    onClick: () => void;
    variant?: ButtonProps['variant'];
  };
  
  /**
   * Additional content
   */
  children?: ReactNode;
}

export function EmptyState({
  type = 'default',
  title,
  description,
  icon,
  action,
  children,
}: EmptyStateProps) {
  // Default icons by type
  const defaultIcons = {
    default: <Inbox className="w-16 h-16 text-gray-500" />,
    'no-results': <Search className="w-16 h-16 text-gray-500" />,
    error: <AlertCircle className="w-16 h-16 text-alert-red/50" />,
  };

  const displayIcon = icon || defaultIcons[type];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="mb-4 flex justify-center">
        {displayIcon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      {description && (
        <p className="text-gray-400 max-w-md mb-6">{description}</p>
      )}
      {action && (
        <Button
          variant={action.variant || 'primary'}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}

export default EmptyState;




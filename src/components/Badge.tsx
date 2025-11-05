import React from 'react';
import { AlertSeverity, severityClasses } from '../types';
import { cn } from '../lib/utils';

interface BadgeProps {
  severity: AlertSeverity;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ severity, className }) => {
  return (
    <span
      className={cn(
        'px-2 py-1 text-xs font-semibold rounded-full border',
        severityClasses[severity],
        className
      )}
    >
      {severity}
    </span>
  );
};


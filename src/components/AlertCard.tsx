import React from 'react';
import type { Alert } from '../types';
import { alertTypeIcons } from '../types';
import { Badge } from './Badge';
import { formatRelativeTime } from '../lib/utils';
import * as Icons from 'lucide-react';

interface AlertCardProps {
  alert: Alert;
  onClick?: () => void;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert, onClick }) => {
  const IconComponent = Icons[alertTypeIcons[alert.type] as keyof typeof Icons] as any;

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 truncate">
              {alert.title}
            </h3>
            <Badge severity={alert.severity} />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
            {alert.description}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
            <span>{alert.creatorName}</span>
            <span>{formatRelativeTime(alert.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};


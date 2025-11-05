import React from 'react';
import { AlertType, alertTypeIcons } from '../../types';
import * as Icons from 'lucide-react';
import { cn } from '../../lib/utils';

interface AlertTypeSelectionStepProps {
  selectedType: AlertType | null;
  onSelect: (type: AlertType) => void;
}

export const AlertTypeSelectionStep: React.FC<AlertTypeSelectionStepProps> = ({
  selectedType,
  onSelect,
}) => {
  const types = Object.values(AlertType);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        Select Alert Type
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Choose the category that best describes your alert
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {types.map((type) => {
          const IconComponent = Icons[alertTypeIcons[type] as keyof typeof Icons] as any;
          const isSelected = selectedType === type;

          return (
            <button
              key={type}
              onClick={() => onSelect(type)}
              className={cn(
                'flex flex-col items-center justify-center p-6 rounded-lg border-2 transition-all hover:scale-105',
                isSelected
                  ? 'border-primary bg-primary/10 dark:bg-primary/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary'
              )}
            >
              {IconComponent && <IconComponent className="h-8 w-8 text-primary mb-2" />}
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100 text-center">
                {type}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};


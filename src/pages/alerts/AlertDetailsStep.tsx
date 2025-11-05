import React from 'react';
import { TextField } from '../../components/TextField';
import { AlertSeverity } from '../../types';

interface AlertDetailsStepProps {
  title: string;
  description: string;
  severity: AlertSeverity;
  actionRequired: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onSeverityChange: (value: AlertSeverity) => void;
  onActionRequiredChange: (value: string) => void;
}

export const AlertDetailsStep: React.FC<AlertDetailsStepProps> = ({
  title,
  description,
  severity,
  actionRequired,
  onTitleChange,
  onDescriptionChange,
  onSeverityChange,
  onActionRequiredChange,
}) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        Alert Details
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Provide information about the alert
      </p>

      <div className="space-y-4">
        <TextField
          label="Title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Brief description of the alert"
        />

        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Detailed information about the alert"
            rows={4}
            className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
            Severity Level
          </label>
          <select
            value={severity}
            onChange={(e) => onSeverityChange(e.target.value as AlertSeverity)}
            className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {Object.values(AlertSeverity).map((sev) => (
              <option key={sev} value={sev}>
                {sev}
              </option>
            ))}
          </select>
        </div>

        <TextField
          label="Action Required (Optional)"
          value={actionRequired}
          onChange={(e) => onActionRequiredChange(e.target.value)}
          placeholder="What should people do?"
        />

        {severity === AlertSeverity.Severe && (
          <div className="bg-warning/10 border border-warning text-warning px-4 py-3 rounded-lg text-sm">
            <p className="font-semibold mb-1">Note about Severe Alerts</p>
            <p>Severe alerts will be reviewed and verified by moderators before being publicly displayed.</p>
          </div>
        )}
      </div>
    </div>
  );
};


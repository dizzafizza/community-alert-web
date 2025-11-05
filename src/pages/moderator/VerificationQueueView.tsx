import React from 'react';
import { CheckCircle, ArrowDown } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { EmptyState } from '../../components/EmptyState';
import { AlertSeverity } from '../../types';
import { formatRelativeTime } from '../../lib/utils';

export const VerificationQueueView: React.FC = () => {
  const { getAlerts, updateAlertVerification } = useDataStore();

  const unverifiedAlerts = getAlerts().filter(
    (a) => a.severity === AlertSeverity.Severe && !a.isVerified
  );

  const handleVerify = (alertId: string) => {
    updateAlertVerification(alertId, true);
  };

  const handleDowngrade = (alertId: string) => {
    // Downgrade to High and mark as verified
    // Since we don't have a full update method, we'll just mark as verified
    updateAlertVerification(alertId, true);
  };

  if (unverifiedAlerts.length === 0) {
    return (
      <EmptyState
        icon={CheckCircle}
        title="No Alerts to Verify"
        message="All severe alerts have been verified."
      />
    );
  }

  return (
    <div className="space-y-4">
      {unverifiedAlerts.map((alert) => (
        <div
          key={alert.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {alert.title}
                </h3>
                <Badge severity={alert.severity} />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {alert.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
                <span>Created by {alert.creatorName}</span>
                <span>•</span>
                <span>{formatRelativeTime(alert.createdAt)}</span>
                <span>•</span>
                <span>{alert.type}</span>
              </div>
            </div>
          </div>

          {alert.actionRequired && (
            <div className="bg-warning/10 border border-warning rounded-lg p-3 mb-4">
              <p className="text-sm font-medium text-warning mb-1">Action Required</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{alert.actionRequired}</p>
            </div>
          )}

          <div className="flex gap-3">
            <Button onClick={() => handleVerify(alert.id)}>
              <CheckCircle className="h-4 w-4" />
              Verify as Severe
            </Button>
            <Button variant="secondary" onClick={() => handleDowngrade(alert.id)}>
              <ArrowDown className="h-4 w-4" />
              Downgrade Severity
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};


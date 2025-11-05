import React from 'react';
import { Activity } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { EmptyState } from '../../components/EmptyState';
import { ReportStatus } from '../../types';
import { formatDate } from '../../lib/utils';

export const ActivityLogView: React.FC = () => {
  const { getReports, mockDataService } = useDataStore();

  // Get all resolved reports as activity log
  const activities = getReports()
    .filter((r) => r.status !== ReportStatus.Pending)
    .sort((a, b) => {
      const aTime = a.resolvedAt?.getTime() || 0;
      const bTime = b.resolvedAt?.getTime() || 0;
      return bTime - aTime;
    });

  if (activities.length === 0) {
    return (
      <EmptyState
        icon={Activity}
        title="No Activity Yet"
        message="Moderator actions will appear here."
      />
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => {
        const moderator = activity.resolvedBy
          ? mockDataService.getUser(activity.resolvedBy)
          : null;
        const action =
          activity.status === ReportStatus.Approved ? 'approved' : 'rejected';
        const actionColor =
          activity.status === ReportStatus.Approved
            ? 'text-success'
            : 'text-gray-600 dark:text-gray-400';

        return (
          <div
            key={activity.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-gray-100 mb-1">
                  <span className="font-semibold">{moderator?.name || 'Moderator'}</span>
                  <span className={`mx-1 font-medium ${actionColor}`}>{action}</span>
                  <span>a report</span>
                </p>
                <div className="text-xs text-gray-500 dark:text-gray-500 space-y-1">
                  <p>Report Type: {activity.type}</p>
                  <p>Target: {activity.targetType}</p>
                  <p>Reported by: {activity.reporterName}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-500">
                {activity.resolvedAt && formatDate(activity.resolvedAt)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};


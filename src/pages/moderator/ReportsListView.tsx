import React, { useState } from 'react';
import { CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { ReportStatus } from '../../types';
import { formatRelativeTime } from '../../lib/utils';

export const ReportsListView: React.FC = () => {
  const { getReports, updateReportStatus } = useDataStore();
  const { currentUser } = useAuth();
  const [expandedReports, setExpandedReports] = useState<Set<string>>(new Set());

  const reports = getReports().filter((r) => r.status === ReportStatus.Pending);

  const toggleExpanded = (reportId: string) => {
    const newExpanded = new Set(expandedReports);
    if (newExpanded.has(reportId)) {
      newExpanded.delete(reportId);
    } else {
      newExpanded.add(reportId);
    }
    setExpandedReports(newExpanded);
  };

  const handleApprove = (reportId: string) => {
    updateReportStatus(reportId, ReportStatus.Approved, currentUser?.id);
  };

  const handleReject = (reportId: string) => {
    updateReportStatus(reportId, ReportStatus.Rejected, currentUser?.id);
  };

  if (reports.length === 0) {
    return (
      <EmptyState
        icon={CheckCircle}
        title="No Pending Reports"
        message="All reports have been reviewed. Great work!"
      />
    );
  }

  return (
    <div className="space-y-4">
      {reports.map((report) => {
        const isExpanded = expandedReports.has(report.id);

        return (
          <div
            key={report.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700"
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-danger/10 text-danger border border-danger">
                      {report.type}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {formatRelativeTime(report.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Reported by {report.reporterName}
                  </p>
                </div>
                <button
                  onClick={() => toggleExpanded(report.id)}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Target Type
                    </p>
                    <p className="text-sm text-gray-900 dark:text-gray-100">{report.targetType}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Reason
                    </p>
                    <p className="text-sm text-gray-900 dark:text-gray-100">{report.reason}</p>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <Button onClick={() => handleApprove(report.id)}>
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button variant="destructive" onClick={() => handleReject(report.id)}>
                      <XCircle className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};


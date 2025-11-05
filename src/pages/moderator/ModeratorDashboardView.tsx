import React, { useState } from 'react';
import { Shield, AlertCircle, CheckCircle, Activity } from 'lucide-react';
import { ReportsListView } from './ReportsListView';
import { VerificationQueueView } from './VerificationQueueView';
import { ActivityLogView } from './ActivityLogView';
import { useDataStore } from '../../stores/dataStore';
import { ReportStatus, AlertSeverity } from '../../types';

type Tab = 'reports' | 'verification' | 'activity';

export const ModeratorDashboardView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('reports');
  const { getReports, getAlerts } = useDataStore();

  const pendingReports = getReports().filter((r) => r.status === ReportStatus.Pending);
  const unverifiedSevereAlerts = getAlerts().filter(
    (a) => a.severity === AlertSeverity.Severe && !a.isVerified
  );

  const tabs: { id: Tab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'reports',
      label: 'Reports',
      icon: <AlertCircle className="h-4 w-4" />,
      badge: pendingReports.length,
    },
    {
      id: 'verification',
      label: 'Verification',
      icon: <CheckCircle className="h-4 w-4" />,
      badge: unverifiedSevereAlerts.length,
    },
    {
      id: 'activity',
      label: 'Activity',
      icon: <Activity className="h-4 w-4" />,
    },
  ];

  return (
    <div className="h-full overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Moderator Dashboard
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Review reports, verify alerts, and track moderator activity
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 px-4 font-medium transition-colors flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="bg-danger text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div>
          {activeTab === 'reports' && <ReportsListView />}
          {activeTab === 'verification' && <VerificationQueueView />}
          {activeTab === 'activity' && <ActivityLogView />}
        </div>
      </div>
    </div>
  );
};


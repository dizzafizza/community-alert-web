import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { X, CheckCircle, Flag, Navigation } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { useAuth } from '../../hooks/useAuth';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { AlertStatus, ReportType, ReportStatus } from '../../types';
import { formatRelativeTime } from '../../lib/utils';
import { DEFAULT_ZOOM } from '../../lib/constants';

export const AlertDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getAlert, updateAlertStatus, addReport } = useDataStore();
  const { currentUser } = useAuth();

  const alert = getAlert(id || '');

  if (!alert) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
        <EmptyState
          icon={Flag}
          title="Alert Not Found"
          message="The alert you're looking for doesn't exist or has been removed."
          actionLabel="Go Back"
          onAction={() => navigate(-1)}
        />
      </div>
    );
  }

  const handleResolve = () => {
    updateAlertStatus(alert.id, AlertStatus.Resolved);
    navigate(-1);
  };

  const handleReport = () => {
    if (!currentUser) return;

    addReport({
      id: crypto.randomUUID(),
      type: ReportType.FalseAlert,
      status: ReportStatus.Pending,
      reporterId: currentUser.id,
      reporterName: currentUser.name,
      targetId: alert.id,
      targetType: 'Alert',
      reason: 'User reported this alert as false or inaccurate',
      createdAt: new Date(),
    });

    window.alert('Alert has been reported. Moderators will review it.');
    navigate(-1);
  };

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${alert.latitude},${alert.longitude}`;
    window.open(url, '_blank');
  };

  const isCreator = currentUser?.id === alert.creatorId;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {alert.title}
                </h1>
                <Badge severity={alert.severity} />
                {alert.status === AlertStatus.Resolved && (
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                    Resolved
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>{alert.type}</span>
                <span>•</span>
                <span>{alert.creatorName}</span>
                <span>•</span>
                <span>{formatRelativeTime(alert.createdAt)}</span>
              </div>
              {alert.isVerified && (
                <div className="flex items-center gap-2 mt-2 text-sm text-success">
                  <CheckCircle className="h-4 w-4" />
                  <span>Verified by moderators</span>
                </div>
              )}
            </div>
            <button
              onClick={() => navigate(-1)}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Map */}
          <div className="h-64 border-b border-gray-200 dark:border-gray-700">
            <MapContainer
              center={[alert.latitude, alert.longitude]}
              zoom={DEFAULT_ZOOM}
              className="h-full w-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[alert.latitude, alert.longitude]} />
            </MapContainer>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Description
              </h2>
              <p className="text-gray-700 dark:text-gray-300">{alert.description}</p>
            </div>

            {alert.actionRequired && (
              <div className="bg-warning/10 border border-warning rounded-lg p-4">
                <h3 className="text-sm font-semibold text-warning mb-1">Action Required</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">{alert.actionRequired}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {isCreator && alert.status === AlertStatus.Active && (
                <Button onClick={handleResolve} variant="secondary">
                  <CheckCircle className="h-4 w-4" />
                  Mark as Resolved
                </Button>
              )}
              <Button onClick={handleGetDirections} variant="secondary">
                <Navigation className="h-4 w-4" />
                Get Directions
              </Button>
              {!isCreator && (
                <Button onClick={handleReport} variant="destructive">
                  <Flag className="h-4 w-4" />
                  Report False Alert
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


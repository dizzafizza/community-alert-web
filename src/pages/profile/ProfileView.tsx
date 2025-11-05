import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, MapPin, Users, Shield } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDataStore } from '../../stores/dataStore';
import { Button } from '../../components/Button';
import { AlertCard } from '../../components/AlertCard';
import { formatDate } from '../../lib/utils';

export const ProfileView: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { getAlerts } = useDataStore();

  if (!currentUser) {
    return null;
  }

  const userAlerts = getAlerts().filter((a) => a.creatorId === currentUser.id);
  const activeAlerts = userAlerts.filter((a) => a.status === 'Active' as any);
  const resolvedAlerts = userAlerts.filter((a) => a.status === 'Resolved' as any);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {currentUser.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">{currentUser.email}</p>
                {currentUser.role === 'Moderator' && (
                  <div className="flex items-center gap-1 mt-1 text-primary text-sm font-medium">
                    <Shield className="h-4 w-4" />
                    Moderator
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => navigate('/settings')}>
                <Settings className="h-4 w-4" />
                Settings
              </Button>
              <Button variant="destructive" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <MapPin className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {userAlerts.length}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Alerts Created</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <Users className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {currentUser.joinedCommunities.length}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Communities</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <User className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatDate(currentUser.createdAt).split(',')[0]}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
            </div>
          </div>
        </div>

        {/* User's Alerts */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Your Alerts
          </h2>
          
          {activeAlerts.length === 0 && resolvedAlerts.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                You haven't created any alerts yet.
              </p>
              <Button onClick={() => navigate('/alerts/new')} className="mt-4">
                Create Your First Alert
              </Button>
            </div>
          ) : (
            <>
              {activeAlerts.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                    Active ({activeAlerts.length})
                  </h3>
                  <div className="space-y-3">
                    {activeAlerts.map((alert) => (
                      <AlertCard
                        key={alert.id}
                        alert={alert}
                        onClick={() => navigate(`/alerts/${alert.id}`)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {resolvedAlerts.length > 0 && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-3">
                    Resolved ({resolvedAlerts.length})
                  </h3>
                  <div className="space-y-3">
                    {resolvedAlerts.map((alert) => (
                      <AlertCard
                        key={alert.id}
                        alert={alert}
                        onClick={() => navigate(`/alerts/${alert.id}`)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};


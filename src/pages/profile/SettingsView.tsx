import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Moon, Sun } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAuth } from '../../hooks/useAuth';

export const SettingsView: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    currentUser?.notificationsEnabled || false
  );
  const [darkMode, setDarkMode] = useState(
    document.documentElement.classList.contains('dark')
  );
  const [locationTracking, setLocationTracking] = useState(true);
  const [autoplayVideos, setAutoplayVideos] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to backend
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Settings
        </h1>

        {saved && (
          <div className="bg-success/10 border border-success text-success px-4 py-3 rounded-lg mb-6">
            Settings saved successfully!
          </div>
        )}

        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Notifications
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Enable Notifications
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive alerts about severe incidents
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="h-5 w-5 rounded text-primary focus:ring-primary"
                />
              </label>
            </div>
          </div>

          {/* Display Preferences */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Display
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">Theme</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Choose your preferred color scheme
                  </p>
                </div>
                <button
                  onClick={toggleDarkMode}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {darkMode ? (
                    <>
                      <Moon className="h-4 w-4" />
                      Dark
                    </>
                  ) : (
                    <>
                      <Sun className="h-4 w-4" />
                      Light
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Location Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Location
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Location Tracking
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Allow app to access your location for nearby alerts
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={locationTracking}
                  onChange={(e) => setLocationTracking(e.target.checked)}
                  className="h-5 w-5 rounded text-primary focus:ring-primary"
                />
              </label>
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Privacy
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Autoplay Videos
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Automatically play videos in alerts
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={autoplayVideos}
                  onChange={(e) => setAutoplayVideos(e.target.checked)}
                  className="h-5 w-5 rounded text-primary focus:ring-primary"
                />
              </label>
            </div>
          </div>

          {/* Account */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Account
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email
                </p>
                <p className="text-gray-900 dark:text-gray-100">{currentUser?.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Account Type
                </p>
                <p className="text-gray-900 dark:text-gray-100">{currentUser?.role}</p>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};


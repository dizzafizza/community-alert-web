import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';

// Auth Pages
import { WelcomeView } from './pages/auth/WelcomeView';
import { LoginView } from './pages/auth/LoginView';
import { SignupView } from './pages/auth/SignupView';

// Main Layout
import { MainLayout } from './pages/MainLayout';

// Map
import { MapView } from './pages/map/MapView';

// Alerts
import { AddAlertView } from './pages/alerts/AddAlertView';
import { AlertDetailView } from './pages/alerts/AlertDetailView';

// Communities
import { CommunitiesListView } from './pages/communities/CommunitiesListView';
import { CommunityDetailView } from './pages/communities/CommunityDetailView';
import { ThreadDetailView } from './pages/communities/ThreadDetailView';

// Moderator
import { ModeratorDashboardView } from './pages/moderator/ModeratorDashboardView';

// Profile
import { ProfileView } from './pages/profile/ProfileView';
import { SettingsView } from './pages/profile/SettingsView';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

// Moderator Route Component
const ModeratorRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser?.role === 'Moderator' ? <>{children}</> : <Navigate to="/map" replace />;
};

function App() {
  // Initialize theme from localStorage
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <BrowserRouter basename="/community-alert-web">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<WelcomeView />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/signup" element={<SignupView />} />

        {/* Protected Routes with Main Layout */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="map" element={<MapView />} />
          <Route path="alerts/new" element={<AddAlertView />} />
          <Route path="alerts/:id" element={<AlertDetailView />} />
          <Route path="communities" element={<CommunitiesListView />} />
          <Route path="communities/:id" element={<CommunityDetailView />} />
          <Route
            path="communities/:communityId/threads/:threadId"
            element={<ThreadDetailView />}
          />
          <Route
            path="moderator"
            element={
              <ModeratorRoute>
                <ModeratorDashboardView />
              </ModeratorRoute>
            }
          />
          <Route path="profile" element={<ProfileView />} />
          <Route path="settings" element={<SettingsView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bell, Users, Shield } from 'lucide-react';
import { Button } from '../../components/Button';
import { APP_NAME } from '../../lib/constants';

export const WelcomeView: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: MapPin,
      title: 'Interactive Map',
      description: 'View and report alerts on an interactive map with real-time updates',
    },
    {
      icon: Bell,
      title: 'Instant Notifications',
      description: 'Get notified immediately about severe alerts in your area',
    },
    {
      icon: Users,
      title: 'Community Groups',
      description: 'Join communities and participate in local discussions',
    },
    {
      icon: Shield,
      title: 'Verified Alerts',
      description: 'Severe alerts are reviewed and verified by moderators',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-success/10 dark:from-primary/20 dark:to-success/20 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {APP_NAME}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Stay informed and connected with your community
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"
            >
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => navigate('/login')}
            className="text-lg px-8 py-3"
          >
            Log In
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/signup')}
            className="text-lg px-8 py-3"
          >
            Sign Up
          </Button>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500 dark:text-gray-500">
          <p>Demo Account: john@example.com (User) or jane@example.com (Moderator)</p>
          <p>Password: any password works</p>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '../../components/Button';
import { AlertTypeSelectionStep } from './AlertTypeSelectionStep';
import { LocationSelectionStep } from './LocationSelectionStep';
import { AlertDetailsStep } from './AlertDetailsStep';
import { ReviewStep } from './ReviewStep';
import type { Alert } from '../../types';
import { AlertType, AlertSeverity, AlertStatus } from '../../types';
import { useDataStore } from '../../stores/dataStore';
import { useAuth } from '../../hooks/useAuth';
import { DEFAULT_COORDINATES } from '../../lib/constants';

export const AddAlertView: React.FC = () => {
  const navigate = useNavigate();
  const { addAlert } = useDataStore();
  const { currentUser } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<{
    type: AlertType | null;
    latitude: number;
    longitude: number;
    title: string;
    description: string;
    severity: AlertSeverity;
    actionRequired: string;
  }>({
    type: null,
    latitude: DEFAULT_COORDINATES.latitude,
    longitude: DEFAULT_COORDINATES.longitude,
    title: '',
    description: '',
    severity: AlertSeverity.Low,
    actionRequired: '',
  });

  const steps = [
    'Select Type',
    'Location',
    'Details',
    'Review',
  ];

  const canGoNext = () => {
    switch (currentStep) {
      case 0:
        return formData.type !== null;
      case 1:
        return formData.latitude !== 0 && formData.longitude !== 0;
      case 2:
        return formData.title.trim() !== '' && formData.description.trim() !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (!currentUser || !formData.type) return;

    const newAlert: Alert = {
      id: crypto.randomUUID(),
      type: formData.type,
      severity: formData.severity,
      title: formData.title,
      description: formData.description,
      latitude: formData.latitude,
      longitude: formData.longitude,
      creatorId: currentUser.id,
      creatorName: currentUser.name,
      createdAt: new Date(),
      status: AlertStatus.Active,
      actionRequired: formData.actionRequired || undefined,
      isVerified: formData.severity === AlertSeverity.Severe ? false : true,
    };

    addAlert(newAlert);
    navigate('/map');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Create Alert
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
              </p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 pt-6">
            <div className="flex gap-2 mb-8">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded-full ${
                    index <= currentStep
                      ? 'bg-primary'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="p-6">
            {currentStep === 0 && (
              <AlertTypeSelectionStep
                selectedType={formData.type}
                onSelect={(type) => setFormData({ ...formData, type })}
              />
            )}
            {currentStep === 1 && (
              <LocationSelectionStep
                latitude={formData.latitude}
                longitude={formData.longitude}
                onLocationChange={(lat, lng) =>
                  setFormData({ ...formData, latitude: lat, longitude: lng })
                }
              />
            )}
            {currentStep === 2 && (
              <AlertDetailsStep
                title={formData.title}
                description={formData.description}
                severity={formData.severity}
                actionRequired={formData.actionRequired}
                onTitleChange={(title) => setFormData({ ...formData, title })}
                onDescriptionChange={(description) =>
                  setFormData({ ...formData, description })
                }
                onSeverityChange={(severity) => setFormData({ ...formData, severity })}
                onActionRequiredChange={(actionRequired) =>
                  setFormData({ ...formData, actionRequired })
                }
              />
            )}
            {currentStep === 3 && formData.type && (
              <ReviewStep
                formData={formData as any}
                onEdit={(step) => setCurrentStep(step)}
              />
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between p-6 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="secondary"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            {currentStep === steps.length - 1 ? (
              <Button onClick={handleSubmit}>Submit Alert</Button>
            ) : (
              <Button onClick={handleNext} disabled={!canGoNext()}>
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import type { AlertSeverity, AlertType } from '../../types';
import { Badge } from '../../components/Badge';
import { DEFAULT_ZOOM } from '../../lib/constants';

interface ReviewStepProps {
  formData: {
    type: AlertType;
    severity: AlertSeverity;
    title: string;
    description: string;
    latitude: number;
    longitude: number;
    actionRequired: string;
  };
  onEdit: (step: number) => void;
}

export const ReviewStep: React.FC<ReviewStepProps> = ({ formData, onEdit }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        Review & Submit
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Please review your alert before submitting
      </p>

      <div className="space-y-6">
        {/* Alert Type */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Alert Type</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{formData.type}</p>
            </div>
            <button
              onClick={() => onEdit(0)}
              className="text-sm text-primary hover:underline"
            >
              Edit
            </button>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
            <button
              onClick={() => onEdit(1)}
              className="text-sm text-primary hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="h-48 rounded-lg overflow-hidden">
            <MapContainer
              center={[formData.latitude, formData.longitude]}
              zoom={DEFAULT_ZOOM}
              className="h-full w-full"
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[formData.latitude, formData.longitude]} />
            </MapContainer>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">Alert Details</p>
            <button
              onClick={() => onEdit(2)}
              className="text-sm text-primary hover:underline"
            >
              Edit
            </button>
          </div>
          
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Title</p>
              <p className="font-semibold text-gray-900 dark:text-gray-100">{formData.title}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
              <p className="text-gray-900 dark:text-gray-100">{formData.description}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Severity</p>
              <Badge severity={formData.severity} />
            </div>
            
            {formData.actionRequired && (
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Action Required</p>
                <p className="text-gray-900 dark:text-gray-100">{formData.actionRequired}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { AlertMarker } from '../../components/AlertMarker';
import { Button } from '../../components/Button';
import { AlertSeverity, AlertType, AlertStatus } from '../../types';
import { DEFAULT_COORDINATES, DEFAULT_ZOOM } from '../../lib/constants';

export const MapView: React.FC = () => {
  const navigate = useNavigate();
  const { getAlerts } = useDataStore();
  const [selectedSeverities, setSelectedSeverities] = useState<AlertSeverity[]>(
    Object.values(AlertSeverity)
  );
  const [selectedType, setSelectedType] = useState<AlertType | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  const alerts = getAlerts().filter((alert) => {
    if (alert.status !== AlertStatus.Active) return false;
    if (!selectedSeverities.includes(alert.severity)) return false;
    if (selectedType !== 'all' && alert.type !== selectedType) return false;
    return true;
  });

  const toggleSeverity = (severity: AlertSeverity) => {
    setSelectedSeverities((prev) =>
      prev.includes(severity)
        ? prev.filter((s) => s !== severity)
        : [...prev, severity]
    );
  };

  return (
    <div className="relative h-full">
      <MapContainer
        center={[DEFAULT_COORDINATES.latitude, DEFAULT_COORDINATES.longitude]}
        zoom={DEFAULT_ZOOM}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {alerts.map((alert) => (
          <AlertMarker
            key={alert.id}
            alert={alert}
            onClick={() => navigate(`/alerts/${alert.id}`)}
          />
        ))}
      </MapContainer>

      {/* Filter Button */}
      <div className="absolute top-4 right-4 z-[1000] flex gap-2">
        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="secondary"
          className="shadow-lg"
        >
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="absolute top-16 right-4 z-[1000] bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 w-64">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-gray-100">Filters</h3>
          
          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Severity
            </label>
            <div className="space-y-2">
              {Object.values(AlertSeverity).map((severity) => (
                <label key={severity} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedSeverities.includes(severity)}
                    onChange={() => toggleSeverity(severity)}
                    className="rounded text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{severity}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as AlertType | 'all')}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
            >
              <option value="all">All Types</option>
              {Object.values(AlertType).map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/alerts/new')}
        className="absolute bottom-8 right-8 z-[1000] bg-primary text-white rounded-full p-4 shadow-lg hover:bg-primary/90 transition-all hover:scale-110"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Alert Count */}
      <div className="absolute bottom-8 left-8 z-[1000] bg-white dark:bg-gray-800 rounded-lg shadow-lg px-4 py-2">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {alerts.length} active alert{alerts.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
};


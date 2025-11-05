import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Button } from '../../components/Button';
import { MapPin } from 'lucide-react';
import { DEFAULT_COORDINATES, DEFAULT_ZOOM } from '../../lib/constants';
import { useGeolocation } from '../../hooks/useGeolocation';

interface LocationSelectionStepProps {
  latitude: number;
  longitude: number;
  onLocationChange: (lat: number, lng: number) => void;
}

const MapClickHandler: React.FC<{ onLocationSelect: (lat: number, lng: number) => void }> = ({
  onLocationSelect,
}) => {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export const LocationSelectionStep: React.FC<LocationSelectionStepProps> = ({
  latitude,
  longitude,
  onLocationChange,
}) => {
  const geolocation = useGeolocation();
  const [center] = useState<[number, number]>([
    latitude || DEFAULT_COORDINATES.latitude,
    longitude || DEFAULT_COORDINATES.longitude,
  ]);

  const handleUseMyLocation = () => {
    onLocationChange(geolocation.latitude, geolocation.longitude);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
        Select Location
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Click on the map to set the alert location
      </p>

      <div className="mb-4">
        <Button onClick={handleUseMyLocation} variant="secondary">
          <MapPin className="h-4 w-4" />
          Use My Location
        </Button>
      </div>

      <div className="h-96 rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600 mb-4">
        <MapContainer center={center} zoom={DEFAULT_ZOOM} className="h-full w-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler onLocationSelect={onLocationChange} />
          {latitude && longitude && (
            <Marker position={[latitude, longitude]} />
          )}
        </MapContainer>
      </div>

      {latitude && longitude && (
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p>Selected coordinates:</p>
          <p className="font-mono">
            {latitude.toFixed(6)}, {longitude.toFixed(6)}
          </p>
        </div>
      )}
    </div>
  );
};


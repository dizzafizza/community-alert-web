import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import type { Alert } from '../types';
import { severityColors } from '../types';
import { divIcon } from 'leaflet';
import { formatRelativeTime } from '../lib/utils';

interface AlertMarkerProps {
  alert: Alert;
  onClick: () => void;
}

export const AlertMarker: React.FC<AlertMarkerProps> = ({ alert, onClick }) => {
  const color = severityColors[alert.severity];
  
  // Create custom icon with color
  const customIcon = divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${color === 'green' ? '#34C759' : color === 'yellow' ? '#FFCC00' : color === 'orange' ? '#FF9500' : '#FF3B30'};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-center: center;
      "></div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

  return (
    <Marker
      position={[alert.latitude, alert.longitude]}
      icon={customIcon}
      eventHandlers={{
        click: onClick,
      }}
    >
      <Popup>
        <div className="p-2">
          <h3 className="font-semibold text-sm mb-1">{alert.title}</h3>
          <p className="text-xs text-gray-600 mb-1">{alert.description}</p>
          <p className="text-xs text-gray-500">{formatRelativeTime(alert.createdAt)}</p>
        </div>
      </Popup>
    </Marker>
  );
};


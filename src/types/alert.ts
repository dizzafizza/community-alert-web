import { AlertType, AlertSeverity, AlertStatus } from './enums';

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface Alert {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  creatorId: string;
  creatorName: string;
  createdAt: Date;
  status: AlertStatus;
  actionRequired?: string;
  isVerified: boolean;
  communityId?: string;
}


import { ReportType, ReportStatus } from './enums';

export interface Report {
  id: string;
  type: ReportType;
  status: ReportStatus;
  reporterId: string;
  reporterName: string;
  targetId: string;
  targetType: string;
  reason: string;
  createdAt: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}


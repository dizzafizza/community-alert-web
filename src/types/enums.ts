// Enum definitions converted from Swift

export const AlertSeverity = {
  Low: 'Low',
  Medium: 'Medium',
  High: 'High',
  Severe: 'Severe',
} as const;

export type AlertSeverity = typeof AlertSeverity[keyof typeof AlertSeverity];

export const AlertType = {
  Fire: 'Fire',
  FallenTree: 'Fallen Tree',
  MissingPet: 'Missing Pet',
  RoadHazard: 'Road Hazard',
  Flooding: 'Flooding',
  PowerOutage: 'Power Outage',
  SuspiciousActivity: 'Suspicious Activity',
  Other: 'Other',
} as const;

export type AlertType = typeof AlertType[keyof typeof AlertType];

export const AlertStatus = {
  Active: 'Active',
  Resolved: 'Resolved',
} as const;

export type AlertStatus = typeof AlertStatus[keyof typeof AlertStatus];

export const UserRole = {
  User: 'User',
  Moderator: 'Moderator',
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

export const ReportStatus = {
  Pending: 'Pending',
  Approved: 'Approved',
  Rejected: 'Rejected',
} as const;

export type ReportStatus = typeof ReportStatus[keyof typeof ReportStatus];

export const ReportType = {
  FalseAlert: 'False Alert',
  InappropriateContent: 'Inappropriate Content',
  Spam: 'Spam',
} as const;

export type ReportType = typeof ReportType[keyof typeof ReportType];

// Icon mappings using lucide-react icon names
export const alertTypeIcons: Record<AlertType, string> = {
  [AlertType.Fire]: 'Flame',
  [AlertType.FallenTree]: 'Trees',
  [AlertType.MissingPet]: 'PawPrint',
  [AlertType.RoadHazard]: 'AlertTriangle',
  [AlertType.Flooding]: 'Droplets',
  [AlertType.PowerOutage]: 'ZapOff',
  [AlertType.SuspiciousActivity]: 'Eye',
  [AlertType.Other]: 'MoreHorizontal',
};

// Color mappings for severity badges
export const severityColors: Record<AlertSeverity, string> = {
  [AlertSeverity.Low]: 'green',
  [AlertSeverity.Medium]: 'yellow',
  [AlertSeverity.High]: 'orange',
  [AlertSeverity.Severe]: 'red',
};

// Tailwind color classes for severity
export const severityClasses: Record<AlertSeverity, string> = {
  [AlertSeverity.Low]: 'bg-success/10 text-success border-success',
  [AlertSeverity.Medium]: 'bg-yellow-500/10 text-yellow-600 border-yellow-500',
  [AlertSeverity.High]: 'bg-warning/10 text-warning border-warning',
  [AlertSeverity.Severe]: 'bg-danger/10 text-danger border-danger',
};


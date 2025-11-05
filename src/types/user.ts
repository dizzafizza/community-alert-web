import { UserRole } from './enums';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  joinedCommunities: string[];
  createdAt: Date;
  notificationsEnabled: boolean;
}


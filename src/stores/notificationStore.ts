import { create } from 'zustand';
import type { Alert } from '../types';

interface Notification {
  id: string;
  alert: Alert;
  timestamp: Date;
}

interface NotificationState {
  notifications: Notification[];
  currentBanner: Notification | null;
  addNotification: (alert: Alert) => void;
  dismissBanner: () => void;
  clearNotifications: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  currentBanner: null,

  addNotification: (alert: Alert) => {
    const notification: Notification = {
      id: crypto.randomUUID(),
      alert,
      timestamp: new Date(),
    };

    set({
      notifications: [notification, ...get().notifications],
      currentBanner: notification,
    });

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      if (get().currentBanner?.id === notification.id) {
        set({ currentBanner: null });
      }
    }, 5000);
  },

  dismissBanner: () => {
    set({ currentBanner: null });
  },

  clearNotifications: () => {
    set({ notifications: [] });
  },
}));


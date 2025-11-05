import { create } from 'zustand';
import type {
  Alert,
  Community,
  ChatThread,
  ChatMessage,
  Report,
} from '../types';
import {
  AlertStatus,
  ReportStatus,
} from '../types';
import MockDataService from '../services/MockDataService';

interface DataState {
  mockDataService: MockDataService;
  // Getters
  getAlerts: () => Alert[];
  getCommunities: () => Community[];
  getChatThreads: (communityId: string) => ChatThread[];
  getChatMessages: (threadId: string) => ChatMessage[];
  getReports: () => Report[];
  getAlert: (alertId: string) => Alert | undefined;
  getCommunity: (communityId: string) => Community | undefined;
  // Alert actions
  addAlert: (alert: Alert) => void;
  updateAlertStatus: (alertId: string, status: AlertStatus) => void;
  updateAlertVerification: (alertId: string, isVerified: boolean) => void;
  // Community actions
  joinCommunity: (userId: string, communityId: string) => void;
  leaveCommunity: (userId: string, communityId: string) => void;
  // Chat actions
  addMessage: (message: ChatMessage) => void;
  addThread: (thread: ChatThread) => void;
  // Report actions
  addReport: (report: Report) => void;
  updateReportStatus: (reportId: string, status: ReportStatus, resolvedBy?: string) => void;
}

export const useDataStore = create<DataState>((set, get) => {
  const mockDataService = MockDataService.getInstance();

  return {
    mockDataService,

    // Getters
    getAlerts: () => get().mockDataService.alerts,
    getCommunities: () => get().mockDataService.communities,
    getChatThreads: (communityId: string) => get().mockDataService.getThreads(communityId),
    getChatMessages: (threadId: string) => get().mockDataService.getMessages(threadId),
    getReports: () => get().mockDataService.reports,
    getAlert: (alertId: string) => get().mockDataService.alerts.find((a) => a.id === alertId),
    getCommunity: (communityId: string) => get().mockDataService.getCommunity(communityId),

    // Alert actions
    addAlert: (alert: Alert) => {
      get().mockDataService.addAlert(alert);
      set({}); // Trigger re-render
    },

    updateAlertStatus: (alertId: string, status: AlertStatus) => {
      get().mockDataService.updateAlertStatus(alertId, status);
      set({}); // Trigger re-render
    },

    updateAlertVerification: (alertId: string, isVerified: boolean) => {
      get().mockDataService.updateAlertVerification(alertId, isVerified);
      set({}); // Trigger re-render
    },

    // Community actions
    joinCommunity: (userId: string, communityId: string) => {
      get().mockDataService.joinCommunity(userId, communityId);
      set({}); // Trigger re-render
    },

    leaveCommunity: (userId: string, communityId: string) => {
      get().mockDataService.leaveCommunity(userId, communityId);
      set({}); // Trigger re-render
    },

    // Chat actions
    addMessage: (message: ChatMessage) => {
      get().mockDataService.addMessage(message);
      set({}); // Trigger re-render
    },

    addThread: (thread: ChatThread) => {
      get().mockDataService.addThread(thread);
      set({}); // Trigger re-render
    },

    // Report actions
    addReport: (report: Report) => {
      get().mockDataService.addReport(report);
      set({}); // Trigger re-render
    },

    updateReportStatus: (reportId: string, status: ReportStatus, resolvedBy?: string) => {
      get().mockDataService.updateReportStatus(reportId, status, resolvedBy);
      set({}); // Trigger re-render
    },
  };
});


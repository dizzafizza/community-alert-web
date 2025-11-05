import type {
  User,
  Alert,
  Community,
  ChatThread,
  ChatMessage,
  Report,
} from '../types';
import {
  UserRole,
  AlertType,
  AlertSeverity,
  AlertStatus,
  ReportType,
  ReportStatus,
} from '../types';

class MockDataService {
  private static instance: MockDataService;

  users: User[] = [];
  alerts: Alert[] = [];
  communities: Community[] = [];
  chatThreads: ChatThread[] = [];
  chatMessages: ChatMessage[] = [];
  reports: Report[] = [];

  private constructor() {
    this.generateMockData();
  }

  static getInstance(): MockDataService {
    if (!MockDataService.instance) {
      MockDataService.instance = new MockDataService();
    }
    return MockDataService.instance;
  }

  private generateMockData(): void {
    // Generate Users
    const user1: User = {
      id: crypto.randomUUID(),
      name: 'John Doe',
      email: 'john@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user2: User = {
      id: crypto.randomUUID(),
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: UserRole.Moderator,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user3: User = {
      id: crypto.randomUUID(),
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user4: User = {
      id: crypto.randomUUID(),
      name: 'Sarah Williams',
      email: 'sarah@example.com',
      role: UserRole.Moderator,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user5: User = {
      id: crypto.randomUUID(),
      name: 'Chris Brown',
      email: 'chris@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user6: User = {
      id: crypto.randomUUID(),
      name: 'Emily Davis',
      email: 'emily@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user7: User = {
      id: crypto.randomUUID(),
      name: 'Alex Turner',
      email: 'alex@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user8: User = {
      id: crypto.randomUUID(),
      name: 'Lisa Anderson',
      email: 'lisa@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user9: User = {
      id: crypto.randomUUID(),
      name: 'David Martinez',
      email: 'david@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    const user10: User = {
      id: crypto.randomUUID(),
      name: 'Rachel Green',
      email: 'rachel@example.com',
      role: UserRole.User,
      joinedCommunities: [],
      createdAt: new Date(),
      notificationsEnabled: true,
    };

    this.users = [user1, user2, user3, user4, user5, user6, user7, user8, user9, user10];

    // Generate Communities
    const community1: Community = {
      id: crypto.randomUUID(),
      name: 'Downtown Neighbors',
      description: 'Stay connected with your downtown community',
      memberCount: 234,
      createdAt: new Date(),
    };

    const community2: Community = {
      id: crypto.randomUUID(),
      name: 'Sunset District',
      description: 'Community updates and events for Sunset District residents',
      memberCount: 189,
      createdAt: new Date(),
    };

    const community3: Community = {
      id: crypto.randomUUID(),
      name: 'Pet Owners Network',
      description: 'For all pet lovers in the area',
      memberCount: 456,
      createdAt: new Date(),
    };

    const community4: Community = {
      id: crypto.randomUUID(),
      name: 'Bay Area Parents',
      description: 'Connect with other parents and share resources',
      memberCount: 321,
      createdAt: new Date(),
    };

    const community5: Community = {
      id: crypto.randomUUID(),
      name: 'Local Business Watch',
      description: 'Support and promote local businesses',
      memberCount: 167,
      createdAt: new Date(),
    };

    this.communities = [community1, community2, community3, community4, community5];

    // Generate Alerts
    const now = new Date();

    this.alerts = [
      {
        id: crypto.randomUUID(),
        type: AlertType.Fire,
        severity: AlertSeverity.Severe,
        title: 'Building Fire on Market St',
        description:
          'Large fire reported at 123 Market Street. Multiple fire trucks on scene. Avoid the area.',
        latitude: 37.7749,
        longitude: -122.4194,
        creatorId: user1.id,
        creatorName: user1.name,
        createdAt: new Date(now.getTime() - 3600 * 1000),
        status: AlertStatus.Active,
        actionRequired: 'Evacuate if nearby',
        isVerified: true,
        communityId: community1.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.FallenTree,
        severity: AlertSeverity.Medium,
        title: 'Tree Blocking Oak Street',
        description:
          'Large tree has fallen and is blocking the entire road. City crews have been notified.',
        latitude: 37.7739,
        longitude: -122.4312,
        creatorId: user3.id,
        creatorName: user3.name,
        createdAt: new Date(now.getTime() - 7200 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
        communityId: community1.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.MissingPet,
        severity: AlertSeverity.Low,
        title: 'Lost Golden Retriever',
        description:
          'Missing golden retriever named Max. Last seen near the park. Wearing blue collar with tags.',
        latitude: 37.7699,
        longitude: -122.4394,
        creatorId: user5.id,
        creatorName: user5.name,
        createdAt: new Date(now.getTime() - 10800 * 1000),
        status: AlertStatus.Active,
        actionRequired: 'Please call 555-0123 if found',
        isVerified: false,
        communityId: community3.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.RoadHazard,
        severity: AlertSeverity.High,
        title: 'Large Pothole on Mission St',
        description:
          'Deep pothole causing damage to vehicles. Located in the left lane near 5th Avenue.',
        latitude: 37.7629,
        longitude: -122.4194,
        creatorId: user6.id,
        creatorName: user6.name,
        createdAt: new Date(now.getTime() - 14400 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.Flooding,
        severity: AlertSeverity.Medium,
        title: 'Street Flooding After Storm',
        description:
          'Heavy flooding on Valencia Street between 16th and 17th. Water is knee-deep.',
        latitude: 37.7649,
        longitude: -122.4214,
        creatorId: user7.id,
        creatorName: user7.name,
        createdAt: new Date(now.getTime() - 18000 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
        communityId: community2.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.PowerOutage,
        severity: AlertSeverity.High,
        title: 'Power Outage in Richmond',
        description:
          'Multiple blocks without power. PG&E has been notified. Expected restoration in 2 hours.',
        latitude: 37.7789,
        longitude: -122.4614,
        creatorId: user8.id,
        creatorName: user8.name,
        createdAt: new Date(now.getTime() - 21600 * 1000),
        status: AlertStatus.Active,
        actionRequired: 'Use flashlights, avoid opening fridges',
        isVerified: false,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.SuspiciousActivity,
        severity: AlertSeverity.Medium,
        title: 'Suspicious Vehicle in Area',
        description:
          'White van has been parked in the neighborhood for 3 days with no activity.',
        latitude: 37.7819,
        longitude: -122.4494,
        creatorId: user9.id,
        creatorName: user9.name,
        createdAt: new Date(now.getTime() - 25200 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.MissingPet,
        severity: AlertSeverity.Low,
        title: 'Lost Cat - Tabby',
        description: 'Grey tabby cat named Whiskers. Very friendly. Missing since yesterday.',
        latitude: 37.7669,
        longitude: -122.4394,
        creatorId: user10.id,
        creatorName: user10.name,
        createdAt: new Date(now.getTime() - 28800 * 1000),
        status: AlertStatus.Active,
        actionRequired: 'Contact 555-0456',
        isVerified: false,
        communityId: community3.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.Fire,
        severity: AlertSeverity.Severe,
        title: 'Wildfire Alert - Evacuate',
        description:
          'Wildfire approaching from the west. Mandatory evacuation for zones A and B.',
        latitude: 37.7889,
        longitude: -122.4814,
        creatorId: user2.id,
        creatorName: user2.name,
        createdAt: new Date(now.getTime() - 32400 * 1000),
        status: AlertStatus.Active,
        actionRequired: 'Evacuate immediately if in zones A or B',
        isVerified: true,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.RoadHazard,
        severity: AlertSeverity.Low,
        title: 'Debris on Highway',
        description: 'Furniture debris in right lane on Highway 101 northbound near Cesar Chavez.',
        latitude: 37.7489,
        longitude: -122.3994,
        creatorId: user3.id,
        creatorName: user3.name,
        createdAt: new Date(now.getTime() - 36000 * 1000),
        status: AlertStatus.Resolved,
        isVerified: false,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.Other,
        severity: AlertSeverity.Low,
        title: 'Community Yard Sale',
        description: 'Neighborhood yard sale this Saturday 9am-3pm on Grove Street.',
        latitude: 37.7769,
        longitude: -122.4244,
        creatorId: user5.id,
        creatorName: user5.name,
        createdAt: new Date(now.getTime() - 43200 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
        communityId: community1.id,
      },
      {
        id: crypto.randomUUID(),
        type: AlertType.FallenTree,
        severity: AlertSeverity.High,
        title: 'Multiple Trees Down',
        description:
          'Storm damage - multiple trees down across Golden Gate Park. Several trails closed.',
        latitude: 37.7694,
        longitude: -122.4862,
        creatorId: user6.id,
        creatorName: user6.name,
        createdAt: new Date(now.getTime() - 50400 * 1000),
        status: AlertStatus.Active,
        isVerified: false,
      },
    ];

    // Generate Chat Threads
    const thread1: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community1.id,
      title: 'Neighborhood Watch Schedule',
      creatorId: user1.id,
      creatorName: user1.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 15,
    };

    const thread2: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community1.id,
      title: 'Street Cleaning Updates',
      creatorId: user3.id,
      creatorName: user3.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 8,
    };

    const thread3: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community2.id,
      title: 'Park Cleanup Event',
      creatorId: user5.id,
      creatorName: user5.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 23,
    };

    const thread4: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community3.id,
      title: 'Dog Park Meetup',
      creatorId: user7.id,
      creatorName: user7.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 12,
    };

    const thread5: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community3.id,
      title: 'Lost Pet Alerts',
      creatorId: user8.id,
      creatorName: user8.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 31,
    };

    this.chatThreads = [thread1, thread2, thread3, thread4, thread5];

    // Generate Chat Messages
    this.chatMessages = [
      {
        id: crypto.randomUUID(),
        threadId: thread1.id,
        senderId: user1.id,
        senderName: user1.name,
        content: "Who's available for patrol this week?",
        createdAt: new Date(now.getTime() - 7200 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread1.id,
        senderId: user3.id,
        senderName: user3.name,
        content: 'I can do Tuesday and Thursday evenings',
        createdAt: new Date(now.getTime() - 7100 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread1.id,
        senderId: user5.id,
        senderName: user5.name,
        content: "I'll take Monday and Wednesday",
        createdAt: new Date(now.getTime() - 7000 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread1.id,
        senderId: user1.id,
        senderName: user1.name,
        content: "Perfect! I'll update the schedule",
        createdAt: new Date(now.getTime() - 6900 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread3.id,
        senderId: user5.id,
        senderName: user5.name,
        content: 'Planning a park cleanup for next Saturday at 9am',
        createdAt: new Date(now.getTime() - 14400 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread3.id,
        senderId: user6.id,
        senderName: user6.name,
        content: 'Count me in! Should I bring trash bags?',
        createdAt: new Date(now.getTime() - 14300 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread3.id,
        senderId: user5.id,
        senderName: user5.name,
        content: 'Yes please! Also gloves if you have them',
        createdAt: new Date(now.getTime() - 14200 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread3.id,
        senderId: user7.id,
        senderName: user7.name,
        content: 'I can bring a few extra pairs of gloves',
        createdAt: new Date(now.getTime() - 14100 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread4.id,
        senderId: user7.id,
        senderName: user7.name,
        content: 'Dog park meetup tomorrow at 4pm?',
        createdAt: new Date(now.getTime() - 3600 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread4.id,
        senderId: user8.id,
        senderName: user8.name,
        content: "We'll be there!",
        createdAt: new Date(now.getTime() - 3500 * 1000),
      },
      {
        id: crypto.randomUUID(),
        threadId: thread4.id,
        senderId: user10.id,
        senderName: user10.name,
        content: 'See you all there 🐕',
        createdAt: new Date(now.getTime() - 3400 * 1000),
      },
    ];

    // Generate Reports
    this.reports = [
      {
        id: crypto.randomUUID(),
        type: ReportType.FalseAlert,
        status: ReportStatus.Pending,
        reporterId: user3.id,
        reporterName: user3.name,
        targetId: this.alerts[10].id,
        targetType: 'Alert',
        reason: 'This is not an emergency - it\'s just a community event',
        createdAt: new Date(),
      },
      {
        id: crypto.randomUUID(),
        type: ReportType.Spam,
        status: ReportStatus.Approved,
        reporterId: user5.id,
        reporterName: user5.name,
        targetId: crypto.randomUUID(),
        targetType: 'ChatMessage',
        reason: 'User is posting spam links repeatedly',
        createdAt: new Date(now.getTime() - 86400 * 1000),
        resolvedAt: new Date(now.getTime() - 82800 * 1000),
        resolvedBy: user2.id,
      },
    ];
  }

  // Helper methods
  getUser(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find((user) => user.email === email);
  }

  getCommunity(id: string): Community | undefined {
    return this.communities.find((community) => community.id === id);
  }

  getThreads(communityId: string): ChatThread[] {
    return this.chatThreads.filter((thread) => thread.communityId === communityId);
  }

  getMessages(threadId: string): ChatMessage[] {
    return this.chatMessages
      .filter((message) => message.threadId === threadId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  getAlerts(communityId?: string): Alert[] {
    if (communityId) {
      return this.alerts.filter((alert) => alert.communityId === communityId);
    }
    return this.alerts;
  }

  addAlert(alert: Alert): void {
    this.alerts.unshift(alert);
  }

  updateAlertStatus(alertId: string, status: AlertStatus): void {
    const alert = this.alerts.find((a) => a.id === alertId);
    if (alert) {
      alert.status = status;
    }
  }

  updateAlertVerification(alertId: string, isVerified: boolean): void {
    const alert = this.alerts.find((a) => a.id === alertId);
    if (alert) {
      alert.isVerified = isVerified;
    }
  }

  addMessage(message: ChatMessage): void {
    this.chatMessages.push(message);
    const thread = this.chatThreads.find((t) => t.id === message.threadId);
    if (thread) {
      thread.messageCount += 1;
      thread.lastMessageAt = message.createdAt;
    }
  }

  addThread(thread: ChatThread): void {
    this.chatThreads.unshift(thread);
  }

  addReport(report: Report): void {
    this.reports.unshift(report);
  }

  updateReportStatus(reportId: string, status: ReportStatus, resolvedBy?: string): void {
    const report = this.reports.find((r) => r.id === reportId);
    if (report) {
      report.status = status;
      report.resolvedAt = new Date();
      report.resolvedBy = resolvedBy;
    }
  }

  joinCommunity(userId: string, communityId: string): void {
    const user = this.users.find((u) => u.id === userId);
    if (user && !user.joinedCommunities.includes(communityId)) {
      user.joinedCommunities.push(communityId);
      const community = this.communities.find((c) => c.id === communityId);
      if (community) {
        community.memberCount += 1;
      }
    }
  }

  leaveCommunity(userId: string, communityId: string): void {
    const user = this.users.find((u) => u.id === userId);
    if (user) {
      user.joinedCommunities = user.joinedCommunities.filter((id) => id !== communityId);
      const community = this.communities.find((c) => c.id === communityId);
      if (community && community.memberCount > 0) {
        community.memberCount -= 1;
      }
    }
  }
}

export default MockDataService;


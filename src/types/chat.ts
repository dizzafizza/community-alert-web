export interface ChatThread {
  id: string;
  communityId: string;
  title: string;
  creatorId: string;
  creatorName: string;
  createdAt: Date;
  lastMessageAt: Date;
  messageCount: number;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: Date;
}


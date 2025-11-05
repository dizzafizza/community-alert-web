import React from 'react';
import type { ChatMessage } from '../types';
import { formatRelativeTime } from '../lib/utils';
import { cn } from '../lib/utils';

interface ChatBubbleProps {
  message: ChatMessage;
  isCurrentUser: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isCurrentUser }) => {
  return (
    <div
      className={cn(
        'flex flex-col mb-4',
        isCurrentUser ? 'items-end' : 'items-start'
      )}
    >
      {!isCurrentUser && (
        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1 px-3">
          {message.senderName}
        </span>
      )}
      <div
        className={cn(
          'max-w-[70%] rounded-2xl px-4 py-2',
          isCurrentUser
            ? 'bg-primary text-white rounded-br-sm'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-sm'
        )}
      >
        <p className="text-sm break-words">{message.content}</p>
      </div>
      <span className="text-xs text-gray-500 dark:text-gray-500 mt-1 px-3">
        {formatRelativeTime(message.createdAt)}
      </span>
    </div>
  );
};


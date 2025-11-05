import React from 'react';
import type { Community } from '../types';
import { Users } from 'lucide-react';
import { Button } from './Button';

interface CommunityCardProps {
  community: Community;
  isJoined: boolean;
  onJoinLeave: () => void;
  onClick?: () => void;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({
  community,
  isJoined,
  onJoinLeave,
  onClick,
}) => {
  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
    >
      <div className="flex flex-col h-full">
        <div className="flex-1 cursor-pointer" onClick={onClick}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {community.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{community.description}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
            <Users className="h-4 w-4" />
            <span>{community.memberCount} members</span>
          </div>
        </div>
        <Button
          variant={isJoined ? 'secondary' : 'primary'}
          onClick={(e) => {
            e.stopPropagation();
            onJoinLeave();
          }}
          className="mt-4"
        >
          {isJoined ? 'Leave' : 'Join'}
        </Button>
      </div>
    </div>
  );
};


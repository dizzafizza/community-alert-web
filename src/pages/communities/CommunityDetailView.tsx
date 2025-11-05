import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, MessageCircle, Users } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { formatRelativeTime } from '../../lib/utils';
import type { ChatThread } from '../../types';

export const CommunityDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getCommunity, getChatThreads, addThread, joinCommunity, leaveCommunity } = useDataStore();
  const { currentUser } = useAuth();
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState('');

  const community = getCommunity(id || '');
  const threads = getChatThreads(id || '');
  const isJoined = currentUser?.joinedCommunities.includes(id || '') || false;

  if (!community) {
    return (
      <div className="h-full flex items-center justify-center">
        <EmptyState
          icon={Users}
          title="Community Not Found"
          message="The community you're looking for doesn't exist."
          actionLabel="Go Back"
          onAction={() => navigate(-1)}
        />
      </div>
    );
  }

  const handleJoinLeave = () => {
    if (!currentUser) return;
    if (isJoined) {
      leaveCommunity(currentUser.id, community.id);
    } else {
      joinCommunity(currentUser.id, community.id);
    }
  };

  const handleCreateThread = () => {
    if (!currentUser || !newThreadTitle.trim()) return;

    const newThread: ChatThread = {
      id: crypto.randomUUID(),
      communityId: community.id,
      title: newThreadTitle,
      creatorId: currentUser.id,
      creatorName: currentUser.name,
      createdAt: new Date(),
      lastMessageAt: new Date(),
      messageCount: 0,
    };

    addThread(newThread);
    setNewThreadTitle('');
    setShowNewThreadModal(false);
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Communities
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {community.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{community.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
                <Users className="h-4 w-4" />
                <span>{community.memberCount} members</span>
              </div>
            </div>
            <Button onClick={handleJoinLeave} variant={isJoined ? 'secondary' : 'primary'}>
              {isJoined ? 'Leave' : 'Join'}
            </Button>
          </div>
        </div>

        {/* Threads */}
        {!isJoined ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <EmptyState
              icon={MessageCircle}
              title="Join to Participate"
              message="Join this community to view and create discussion threads."
              actionLabel="Join Community"
              onAction={handleJoinLeave}
            />
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Discussion Threads
              </h2>
              <Button onClick={() => setShowNewThreadModal(true)}>
                <Plus className="h-4 w-4" />
                New Thread
              </Button>
            </div>

            {threads.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                <EmptyState
                  icon={MessageCircle}
                  title="No Threads Yet"
                  message="Be the first to start a discussion in this community!"
                  actionLabel="Create Thread"
                  onAction={() => setShowNewThreadModal(true)}
                />
              </div>
            ) : (
              <div className="space-y-3">
                {threads.map((thread) => (
                  <div
                    key={thread.id}
                    onClick={() => navigate(`/communities/${community.id}/threads/${thread.id}`)}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {thread.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span>by {thread.creatorName}</span>
                          <span>•</span>
                          <span>{thread.messageCount} messages</span>
                          <span>•</span>
                          <span>{formatRelativeTime(thread.lastMessageAt)}</span>
                        </div>
                      </div>
                      <MessageCircle className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* New Thread Modal */}
        {showNewThreadModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Create New Thread
              </h2>
              <input
                type="text"
                value={newThreadTitle}
                onChange={(e) => setNewThreadTitle(e.target.value)}
                placeholder="Thread title"
                className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                autoFocus
              />
              <div className="flex gap-3">
                <Button onClick={handleCreateThread} disabled={!newThreadTitle.trim()}>
                  Create
                </Button>
                <Button variant="secondary" onClick={() => setShowNewThreadModal(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


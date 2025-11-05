import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import { useDataStore } from '../../stores/dataStore';
import { useAuth } from '../../hooks/useAuth';
import { CommunityCard } from '../../components/CommunityCard';
import { EmptyState } from '../../components/EmptyState';

export const CommunitiesListView: React.FC = () => {
  const navigate = useNavigate();
  const { getCommunities, joinCommunity, leaveCommunity } = useDataStore();
  const { currentUser } = useAuth();
  const [filter, setFilter] = useState<'all' | 'joined'>('all');

  const communities = getCommunities();
  const filteredCommunities =
    filter === 'joined'
      ? communities.filter((c) => currentUser?.joinedCommunities.includes(c.id))
      : communities;

  const handleJoinLeave = (communityId: string) => {
    if (!currentUser) return;

    if (currentUser.joinedCommunities.includes(communityId)) {
      leaveCommunity(currentUser.id, communityId);
    } else {
      joinCommunity(currentUser.id, communityId);
    }
  };

  return (
    <div className="h-full overflow-auto bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Communities
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Join communities to connect with your neighbors
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setFilter('all')}
            className={`pb-3 px-2 font-medium transition-colors ${
              filter === 'all'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            All Communities
          </button>
          <button
            onClick={() => setFilter('joined')}
            className={`pb-3 px-2 font-medium transition-colors ${
              filter === 'joined'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            My Communities ({currentUser?.joinedCommunities.length || 0})
          </button>
        </div>

        {filteredCommunities.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No Communities Found"
            message={
              filter === 'joined'
                ? "You haven't joined any communities yet. Browse all communities to get started!"
                : 'No communities available at this time.'
            }
            actionLabel={filter === 'joined' ? 'View All Communities' : undefined}
            onAction={filter === 'joined' ? () => setFilter('all') : undefined}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCommunities.map((community) => (
              <CommunityCard
                key={community.id}
                community={community}
                isJoined={currentUser?.joinedCommunities.includes(community.id) || false}
                onJoinLeave={() => handleJoinLeave(community.id)}
                onClick={() => navigate(`/communities/${community.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


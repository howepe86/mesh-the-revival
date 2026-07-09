import { ChevronLeft, Users, Calendar, MessageCircle, Settings, Share2 } from 'lucide-react';
import { Community } from '../data/communities';
import { mockEvents } from '../data/events';

interface CommunityDetailScreenProps {
  community: Community;
  onBack: () => void;
  onEventPress: (eventId: string) => void;
}

export function CommunityDetailScreen({ community, onBack, onEventPress }: CommunityDetailScreenProps) {
  // Filter events that belong to this community (mock logic)
  const communityEvents = mockEvents.filter(event => 
    event.title.toLowerCase().includes(community.name.toLowerCase().split(' ')[0]) ||
    community.tags.some(tag => event.title.toLowerCase().includes(tag.toLowerCase()))
  ).slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header with Cover Image */}
      <div className="relative">
        <div className="w-full h-56 bg-gray-100 relative">
          <img
            src={community.coverImage}
            alt={community.name}
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
          
          {/* Back Button */}
          <button
            onClick={onBack}
            className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </button>
            {community.isJoined && (
              <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Community Info */}
        <div className="px-4 pt-5 pb-4 border-b border-[#EDEDED]">
          <h1 className="mb-3">{community.name}</h1>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {community.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 bg-[#6B9D96]/10 text-[#6B9D96] rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
            <Users className="w-4 h-4" />
            <span className="text-sm">
              {community.memberCount} members
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-5">{community.description}</p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              className={`flex-1 py-3 rounded-full transition-colors ${
                community.isJoined
                  ? 'bg-secondary text-foreground'
                  : 'bg-[#6B9D96] text-white'
              }`}
            >
              {community.isJoined ? 'Joined' : 'Join Community'}
            </button>
            {community.isJoined && (
              <button className="px-4 py-3 bg-secondary rounded-full">
                <MessageCircle className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Members Section */}
        <div className="px-4 py-5 border-b border-[#EDEDED]">
          <div className="flex items-center justify-between mb-4">
            <h3>Members</h3>
            <button className="text-sm text-[#6B9D96]">See all</button>
          </div>
          
          <div className="flex -space-x-2 mb-3">
            {community.members.slice(0, 8).map((member, idx) => (
              <div
                key={idx}
                className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {community.memberCount > 8 && (
              <div className="w-10 h-10 rounded-full border-2 border-white bg-[#6B9D96]/10 flex items-center justify-center">
                <span className="text-xs text-[#6B9D96]">+{community.memberCount - 8}</span>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        {communityEvents.length > 0 && (
          <div className="px-4 py-5">
            <div className="flex items-center justify-between mb-4">
              <h3>Upcoming Events</h3>
              <button className="text-sm text-[#6B9D96]">See all</button>
            </div>

            <div className="space-y-3">
              {communityEvents.map((event) => (
                <button
                  key={event.id}
                  onClick={() => onEventPress(event.id)}
                  className="w-full flex gap-3 p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors"
                >
                  {event.imageUrl && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 text-left">
                    <h4 className="text-sm mb-1">{event.title}</h4>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

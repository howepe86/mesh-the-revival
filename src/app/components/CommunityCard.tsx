import { Users, Calendar } from 'lucide-react';
import { Community } from '../data/communities';

interface CommunityCardProps {
  community: Community;
  onPress: () => void;
}

export function CommunityCard({ community, onPress }: CommunityCardProps) {
  return (
    <div
      onClick={onPress}
      className="w-full bg-white rounded-xl overflow-hidden border border-[#EDEDED] hover:border-[#6B9D96]/30 transition-all cursor-pointer"
    >
      {/* Cover Image */}
      <div className="w-full h-40 bg-gray-100 relative overflow-hidden">
        <img
          src={community.coverImage}
          alt={community.name}
          className="w-full h-full object-cover"
        />
        {community.isJoined && (
          <div className="absolute top-3 right-3 bg-[#6B9D96] text-white px-3 py-1 rounded-full text-xs">
            Joined
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name and Tags */}
        <h3 className="text-left mb-2">{community.name}</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {community.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-[#6B9D96]/10 text-[#6B9D96] rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Member Count */}
        <div className="flex items-center gap-1.5 text-muted-foreground mb-3">
          <Users className="w-4 h-4" />
          <span className="text-sm">
            {community.memberCount} {community.memberCount === 1 ? 'member' : 'members'}
          </span>
        </div>

        {/* Next Event */}
        {community.nextEvent && (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
            <Calendar className="w-4 h-4" />
            <span>Next: {community.nextEvent.name} • {community.nextEvent.date}</span>
          </div>
        )}

        {/* CTA Button */}
        <button
          className={`w-full py-2.5 rounded-full transition-colors text-center ${
            community.isJoined
              ? 'bg-secondary text-foreground'
              : 'bg-[#6B9D96] text-white'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            // Handle join/view action
          }}
        >
          {community.isJoined ? 'View Community' : 'Join Community'}
        </button>
      </div>
    </div>
  );
}

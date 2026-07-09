import { ArrowLeft } from 'lucide-react';
import { GroupAvatar } from './GroupAvatar';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface GroupInvitation {
  id: string;
  groupName: string;
  description: string;
  members: string[];
  invitedBy: string;
}

interface ActivityItem {
  id: string;
  groupName: string;
  memberName?: string;
  description: string;
  timestamp: string;
  members: string[];
  thumbnailType?: 'event' | 'photo' | 'mesh';
}

interface GroupActivityScreenProps {
  onBack: () => void;
}

const MOCK_INVITATIONS: GroupInvitation[] = [
  {
    id: '1',
    groupName: 'The West Village Crew',
    description: 'Invited by Emma',
    invitedBy: 'Emma',
    members: [
      'https://images.unsplash.com/photo-1557053910-d9eadeed1c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDIxNDk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyNDYxNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1492462543947-040389c4a66c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbnxlbnwxfHx8fDE3NjQyNTQ1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: '2',
    groupName: 'Brooklyn Brunch Squad',
    description: "Invited by Sarah's group",
    invitedBy: 'Sarah',
    members: [
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjQyNjUyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1545479620-9fa10b267ae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyMzQ4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
];

const THIS_WEEK_ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    groupName: 'The West Village Crew',
    description: 'meshed with The Runners Club',
    timestamp: '2h',
    members: [
      'https://images.unsplash.com/photo-1612361844688-c6c9c44f3966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3NjQxODk3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1557053910-d9eadeed1c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDIxNDk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    thumbnailType: 'mesh',
  },
  {
    id: '2',
    groupName: 'Brooklyn Brunch Squad',
    memberName: 'Sarah',
    description: 'shared a new event: Brunch at Soho House',
    timestamp: '5h',
    members: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyNDYxNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1492462543947-040389c4a66c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbnxlbnwxfHx8fDE3NjQyNTQ1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    thumbnailType: 'event',
  },
  {
    id: '3',
    groupName: 'NYC Foodies',
    memberName: 'James',
    description: 'posted photos from last night\'s meetup',
    timestamp: '1d',
    members: [
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjQyNjUyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1545479620-9fa10b267ae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyMzQ4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1612361844688-c6c9c44f3966?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3NjQxODk3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    thumbnailType: 'photo',
  },
];

const THIS_MONTH_ACTIVITIES: ActivityItem[] = [
  {
    id: '4',
    groupName: 'The Runners Club',
    memberName: 'Mike',
    description: 'suggested a group hangout next Friday',
    timestamp: '1w',
    members: [
      'https://images.unsplash.com/photo-1557053910-d9eadeed1c58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDIxNDk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyNDYxNDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: '5',
    groupName: 'Art Gallery Hoppers',
    description: 'started following your group',
    timestamp: '2w',
    members: [
      'https://images.unsplash.com/photo-1492462543947-040389c4a66c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbnxlbnwxfHx8fDE3NjQyNTQ1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjQyNjUyNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1545479620-9fa10b267ae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyMzQ4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
];

export function GroupActivityScreen({ onBack }: GroupActivityScreenProps) {
  const handleAccept = (invitationId: string) => {
    console.log('Accept invitation:', invitationId);
    // Handle accept logic
  };

  const handleDecline = (invitationId: string) => {
    console.log('Decline invitation:', invitationId);
    // Handle decline logic
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Navigation */}
      <div className="sticky top-0 z-10 bg-white border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="absolute left-1/2 -translate-x-1/2">Group Activity</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Section 1: Group Invitations */}
        <div className="px-4 pt-6 pb-4">
          <h2 className="text-sm text-[#6B9D96] mb-4">Group Invitations</h2>
          
          {/* Invitation Rows */}
          <div className="space-y-4 mb-4">
            {MOCK_INVITATIONS.map((invitation) => (
              <div key={invitation.id} className="flex items-center gap-3">
                {/* Group Avatar */}
                <div className="flex-shrink-0">
                  <GroupAvatar members={invitation.members} size={56} />
                </div>

                {/* Group Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="truncate">{invitation.groupName}</h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {invitation.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleAccept(invitation.id)}
                    className="px-4 py-1.5 bg-[#6B9D96] text-white rounded-full text-sm hover:bg-[#5a8780] transition-colors"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleDecline(invitation.id)}
                    className="px-4 py-1.5 border border-gray-300 text-gray-700 rounded-full text-sm hover:bg-gray-50 transition-colors"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* See All Link */}
          <button className="text-sm text-[#6B9D96] hover:text-[#5a8780] transition-colors">
            See all group invites
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 mx-4 mb-6" />

        {/* Section 2: Group Activity Feed */}
        <div className="px-4 pb-6">
          {/* This Week */}
          <h2 className="text-sm text-gray-500 mb-4">This Week</h2>
          <div className="space-y-3 mb-6">
            {THIS_WEEK_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-1">
                {/* Small Group Avatar */}
                <div className="flex-shrink-0">
                  <GroupAvatar members={activity.members} size={40} />
                </div>

                {/* Activity Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">
                      {activity.memberName || activity.groupName}
                    </span>{' '}
                    <span className="text-gray-600">{activity.description}</span>
                  </p>
                </div>

                {/* Timestamp */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-gray-400">{activity.timestamp}</span>
                  
                  {/* Optional Thumbnail/Icon */}
                  {activity.thumbnailType && (
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      {activity.thumbnailType === 'event' && (
                        <ImageWithFallback 
                          src="https://images.unsplash.com/photo-1718815628185-2ff0f9332b32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxlbmRhciUyMGV2ZW50fGVufDF8fHx8MTc2NDI4NDI2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Event"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {activity.thumbnailType === 'photo' && (
                        <ImageWithFallback 
                          src="https://images.unsplash.com/photo-1507643179773-3e975d7ac515?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnl8ZW58MXx8fHwxNzY0Mjg0MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Photo"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {activity.thumbnailType === 'mesh' && (
                        <ImageWithFallback 
                          src="https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBuZXR3b3JraW5nfGVufDF8fHx8MTc2NDI4NDI2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt="Mesh"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* This Month */}
          <h2 className="text-sm text-gray-500 mb-4">This Month</h2>
          <div className="space-y-3">
            {THIS_MONTH_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-1">
                {/* Small Group Avatar */}
                <div className="flex-shrink-0">
                  <GroupAvatar members={activity.members} size={40} />
                </div>

                {/* Activity Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">
                      {activity.memberName || activity.groupName}
                    </span>{' '}
                    <span className="text-gray-600">{activity.description}</span>
                  </p>
                </div>

                {/* Timestamp */}
                <span className="text-xs text-gray-400 flex-shrink-0">
                  {activity.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
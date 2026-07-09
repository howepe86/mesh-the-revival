import { useState } from 'react';
import { Plus, Search, Bell, ChevronDown, Users, MoreHorizontal, Pin, MessageCircle, BellOff, Trash2, Mic } from 'lucide-react';
import { GroupAvatar } from './GroupAvatar';
import { CreateGroupFlow } from './CreateGroupFlow';
import { GroupInfoScreenWithNav } from './GroupInfoScreenWithNav';
import { GroupMessaging } from './GroupMessaging';
import { GroupActivityScreen } from './GroupActivityScreen';
import { UserGroup } from './GroupSelector';
import { motion, AnimatePresence } from 'motion/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';

interface GroupCardData {
  id: string;
  name: string;
  members: string[];
  memberCount: number;
  tagline: string;
  interests: string[];
  type: 'active' | 'archived' | 'history';
  meshedDate?: string;
  trendingWithFriends?: boolean;
  unreadCount?: number;
}

interface GroupsTabProps {
  userGroups: UserGroup[];
  onAddUserGroup: (group: UserGroup) => void;
  onRemoveUserGroup: (groupId: string) => void;
  onGoToChat: (groupName: string) => void;
  userAvatar: string;
}

const INITIAL_GROUPS: GroupCardData[] = [
  {
    id: 'manhattan-project',
    name: 'The Manhattan Project',
    members: [
      'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNjA4Mzk1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 7,
    tagline: 'NYC nightlife enthusiasts',
    interests: ['Night out', 'Social', 'Bars'],
    type: 'active',
    trendingWithFriends: true,
    unreadCount: 3,
  },
  {
    id: 'weekend-brunch',
    name: 'Weekend Brunch Crew',
    members: [
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 4,
    tagline: 'Sunday brunch lovers',
    interests: ['Food', 'Social', 'Brunch'],
    type: 'active',
    unreadCount: 12,
  },
  {
    id: 'smu-dallas',
    name: 'SMU Dallas',
    members: [
      'https://images.unsplash.com/photo-1597202992582-9ee5c6672095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA4NTE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1607664919376-626f7c3afe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1656582117510-3a177bf866c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758598497201-b1c9a1661bd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRseSUyMHBlcnNvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODUxODY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 4,
    tagline: 'SMU alumni in the city',
    interests: ['Sports', 'Social', 'Alumni'],
    type: 'active',
    trendingWithFriends: true,
  },
  {
    id: 'tennis-squad',
    name: 'Tennis Squad',
    members: [
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNjA4Mzk1OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 4,
    tagline: 'Weekly tennis matches',
    interests: ['Tennis', 'Sports', 'Fitness'],
    type: 'active',
    unreadCount: 5,
  },
];

const GROUP_HISTORY: GroupCardData[] = [
  {
    id: 'brooklyn-owls',
    name: 'Brooklyn Night Owls',
    members: [
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1597202992582-9ee5c6672095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA4NTE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1607664919376-626f7c3afe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 4,
    tagline: 'Meshed for rooftop vibes',
    interests: ['Night out', 'Social', 'Rooftop'],
    type: 'history',
    meshedDate: 'October 25, 2024',
  },
  {
    id: 'pickleball-meetup',
    name: 'Pickleball Meetup',
    members: [
      'https://images.unsplash.com/photo-1656582117510-3a177bf866c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758598497201-b1c9a1661bd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRseSUyMHBlcnNvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODUxODY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 4,
    tagline: 'Meshed for weekend sports',
    interests: ['Pickleball', 'Sports', 'Fitness'],
    type: 'history',
    meshedDate: 'October 18, 2024',
  },
];

const ARCHIVED_GROUPS: GroupCardData[] = [
  {
    id: 'summer-squad',
    name: 'Summer 2024 Squad',
    members: [
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    memberCount: 2,
    tagline: 'Archived summer group',
    interests: ['Summer', 'Social'],
    type: 'archived',
  },
];

export function GroupsTab({ userGroups, onAddUserGroup, onRemoveUserGroup, onGoToChat, userAvatar }: GroupsTabProps) {
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [selectedGroupForInfo, setSelectedGroupForInfo] = useState<string | null>(null);
  const [selectedGroupForChat, setSelectedGroupForChat] = useState<string | null>(null);
  const [showGroupActivity, setShowGroupActivity] = useState(false);
  const [allGroups, setAllGroups] = useState<GroupCardData[]>(INITIAL_GROUPS);
  const [archivedGroups] = useState<GroupCardData[]>(ARCHIVED_GROUPS);
  const [showArchived, setShowArchived] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterView, setFilterView] = useState<'active' | 'archived'>('active');
  const [pinnedGroupIds, setPinnedGroupIds] = useState<string[]>([]);

  const handleGroupCreated = (groupData: {
    name: string;
    tagline: string;
    neighborhood: string;
    interests: string[];
    members: Array<{ id: string; name: string; username: string; avatar: string; isOnMesh: boolean }>;
    invitedMembers: Array<{ id: string; name: string; username: string; avatar: string; isOnMesh: boolean }>;
  }) => {
    const newGroup: GroupCardData = {
      id: groupData.name.toLowerCase().replace(/\s+/g, '-'),
      name: groupData.name,
      members: groupData.members.map(m => m.avatar),
      memberCount: groupData.members.length,
      tagline: groupData.tagline,
      interests: groupData.interests.length > 0 ? groupData.interests : [groupData.neighborhood], // Use interests if provided, otherwise use neighborhood
      type: 'active',
    };

    setAllGroups([newGroup, ...allGroups]);

    const newUserGroup: UserGroup = {
      id: groupData.name.toLowerCase().replace(/\s+/g, '-'),
      name: groupData.name,
      members: groupData.members.map(m => m.avatar),
    };
    
    onAddUserGroup(newUserGroup);
  };

  const handleGoToChat = (groupName: string) => {
    setShowCreateGroup(false);
    setSelectedGroupForInfo(null);
    setSelectedGroupForChat(groupName);
  };

  const handleLeaveGroup = (groupName: string) => {
    setAllGroups(allGroups.filter(group => group.name !== groupName));
    
    const groupToRemove = userGroups.find(g => g.name === groupName);
    if (groupToRemove) {
      onRemoveUserGroup(groupToRemove.id);
    }
  };

  const handlePinGroup = (groupId: string) => {
    if (pinnedGroupIds.includes(groupId)) {
      // Unpin
      setPinnedGroupIds(pinnedGroupIds.filter(id => id !== groupId));
    } else {
      // Pin (max 3)
      if (pinnedGroupIds.length < 3) {
        setPinnedGroupIds([...pinnedGroupIds, groupId]);
      } else {
        // Show toast when trying to pin more than 3 groups
        toast('You have reached the maximum number of pinned groups');
      }
    }
  };

  // Filter groups based on search query
  const filteredActiveGroups = allGroups.filter(group => 
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.interests.some(interest => interest.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredArchived = archivedGroups.filter(group => 
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.interests.some(interest => interest.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // If internal group chat is open
  if (selectedGroupForChat) {
    return (
      <GroupMessaging 
        groupName={selectedGroupForChat}
        onBack={() => setSelectedGroupForChat(null)}
        onLeaveGroup={() => {
          handleLeaveGroup(selectedGroupForChat);
          setSelectedGroupForChat(null);
        }}
        chatType="internal"
      />
    );
  }

  // If Group Activity screen is open
  if (showGroupActivity) {
    return (
      <GroupActivityScreen onBack={() => setShowGroupActivity(false)} />
    );
  }

  // If create group is open
  if (showCreateGroup) {
    return (
      <CreateGroupFlow 
        onBack={() => setShowCreateGroup(false)} 
        onGroupCreated={handleGroupCreated}
        onGoToChat={handleGoToChat}
      />
    );
  }

  // If group info is selected
  if (selectedGroupForInfo) {
    const group = [...allGroups, ...archivedGroups].find(g => g.name === selectedGroupForInfo);
    if (group) {
      const mockMembers = group.members.map((avatar, idx) => ({
        name: `Member ${idx + 1}`,
        avatar,
        isAdmin: idx === 0,
        isMe: idx === 0,
      }));

      return (
        <GroupInfoScreenWithNav
          groupName={group.name}
          groupTagline={group.tagline}
          groupThemes={group.interests}
          members={mockMembers}
          onBack={() => setSelectedGroupForInfo(null)}
          isAdmin={true}
          userAvatar={userAvatar}
          onLeaveGroup={() => {
            handleLeaveGroup(group.name);
            setSelectedGroupForInfo(null);
          }}
          onNavigateToChat={() => {
            setSelectedGroupForInfo(null);
            handleGoToChat(group.name);
          }}
        />
      );
    }
  }

  // Determine which groups to show based on filter
  let displayGroups: GroupCardData[] = [];
  let sectionTitle = '';
  
  if (filterView === 'active') {
    displayGroups = filteredActiveGroups;
    sectionTitle = 'My Active Groups';
  } else if (filterView === 'archived') {
    displayGroups = filteredArchived;
    sectionTitle = 'Archived Groups';
  }

  // Sort groups: pinned first (in order of pinning), then the rest
  const sortedDisplayGroups = [
    ...displayGroups.filter(group => pinnedGroupIds.includes(group.id))
      .sort((a, b) => pinnedGroupIds.indexOf(a.id) - pinnedGroupIds.indexOf(b.id)),
    ...displayGroups.filter(group => !pinnedGroupIds.includes(group.id))
  ];

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-border">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-normal">My Groups</h2>
            
            <div className="flex items-center gap-2">
              {/* Activity Bell Icon */}
              <button
                onClick={() => setShowGroupActivity(true)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                aria-label="Group Activity"
              >
                <Bell className="w-5 h-5" />
                {/* Notification Badge */}
                <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#6B9D96] rounded-full" />
              </button>

              {/* Filter Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full border border-white/80 shadow-sm hover:bg-white/80 transition-colors">
                  <span className="text-sm">{filterView === 'active' ? 'Active' : 'Archived'}</span>
                  <ChevronDown className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem onClick={() => setFilterView('active')}>
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterView('archived')}>
                    Archived
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-11 py-2.5 bg-[#E9E9EB] rounded-lg text-[15px] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/20 transition-all"
            />
            <Mic className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-36">
        <div className="px-4 py-4">
          {/* Groups List - Horizontal Strips */}
          <div className="space-y-3">
            {/* Pinned Section */}
            {pinnedGroupIds.length > 0 && displayGroups.filter(group => pinnedGroupIds.includes(group.id)).length > 0 && (
              <div className="mb-6">
                <p className="text-xs text-muted-foreground px-2 mb-3">Pinned</p>
                <div className="space-y-3">
                  {displayGroups
                    .filter(group => pinnedGroupIds.includes(group.id))
                    .sort((a, b) => pinnedGroupIds.indexOf(a.id) - pinnedGroupIds.indexOf(b.id))
                    .map((group) => (
                      <GroupCard
                        key={group.id}
                        group={group}
                        isPinned={true}
                        onPinToggle={handlePinGroup}
                        onGoToChat={handleGoToChat}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* My Groups Section */}
            {displayGroups.filter(group => !pinnedGroupIds.includes(group.id)).length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground px-2 mb-3">My Groups</p>
                <div className="space-y-3">
                  {displayGroups
                    .filter(group => !pinnedGroupIds.includes(group.id))
                    .map((group) => (
                      <GroupCard
                        key={group.id}
                        group={group}
                        isPinned={false}
                        onPinToggle={handlePinGroup}
                        onGoToChat={handleGoToChat}
                      />
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Empty State */}
          {displayGroups.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-[#6B9D96]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#6B9D96]" />
              </div>
              <h3 className="mb-1">
                {searchQuery ? 'No groups found' : 
                 filterView === 'active' ? 'No active groups yet' :
                 'No archived groups'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {!searchQuery && filterView === 'active' && 'Create your first group to get started!'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCreateGroup(true)}
        className="fixed bottom-20 right-6 w-16 h-16 rounded-full bg-[#6B9D96] shadow-[0_8px_24px_rgba(107,157,150,0.4)] flex items-center justify-center hover:bg-[#7FCCC1] active:scale-95 transition-all z-40"
        aria-label="Create Group"
      >
        <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
      </button>
    </div>
  );
}

// Group Card Component
interface GroupCardProps {
  group: GroupCardData;
  isPinned: boolean;
  onPinToggle: (groupId: string) => void;
  onGoToChat: (groupName: string) => void;
}

function GroupCard({ group, isPinned, onPinToggle, onGoToChat }: GroupCardProps) {
  return (
    <motion.div
      key={group.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[18px] transition-all hover:scale-[1.01] active:scale-[0.99]"
      style={{
        background: group.type === 'archived' 
          ? 'rgba(255, 255, 255, 0.3)' 
          : 'rgba(255, 255, 255, 0.5)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
      }}
    >
      <div className="flex items-start gap-2 p-3">
        {/* Unread Dot (Left) - Always reserve space */}
        <div className="flex-shrink-0 w-2 h-2 rounded-full mt-6" style={{
          backgroundColor: group.unreadCount && group.unreadCount > 0 ? '#6B9D96' : 'transparent'
        }} />

        {/* Group Avatar */}
        <div 
          className="relative flex-shrink-0 cursor-pointer"
          onClick={() => onGoToChat(group.name)}
        >
          <GroupAvatar members={group.members} size={60} />
        </div>

        {/* Group Info (Center) */}
        <div 
          className="flex-1 min-w-0 pr-1 cursor-pointer"
          onClick={() => onGoToChat(group.name)}
        >
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className="truncate">{group.name}</h4>
          </div>
          <p className="text-xs text-muted-foreground truncate mb-0.5">
            {group.tagline}
          </p>
          
          {/* Group Size */}
          <p className="text-xs text-muted-foreground">
            Group Size: {group.memberCount}
          </p>

          {/* Meshed Date for History Groups */}
          {group.type === 'history' && group.meshedDate && (
            <p className="text-[10px] text-muted-foreground mt-1.5">
              Meshed on {group.meshedDate}
            </p>
          )}
        </div>

        {/* Three Dot Menu (Right) */}
        <div className="flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger 
              className="p-2 hover:bg-white/50 rounded-full transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="w-5 h-5 text-gray-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={(e) => {
                e.stopPropagation();
                onPinToggle(group.id);
              }}>
                <div className="flex items-center justify-between w-full">
                  <span>{isPinned ? 'Unpin' : 'Pin'}</span>
                  <Pin className="w-4 h-4" />
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between w-full">
                  <span>Mark as Unread</span>
                  <MessageCircle className="w-4 h-4" />
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between w-full">
                  <span>Hide Alerts</span>
                  <BellOff className="w-4 h-4" />
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="text-red-600"
              >
                <div className="flex items-center justify-between w-full">
                  <span>Delete</span>
                  <Trash2 className="w-4 h-4" />
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

      </div>
    </motion.div>
  );
}
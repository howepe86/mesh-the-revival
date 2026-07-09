import { useState, type Dispatch, type SetStateAction } from 'react';
import { Search, ArrowRight, ChevronDown, Mic } from 'lucide-react';
import { GroupMessaging } from './GroupMessaging';
import { GroupAvatar } from './GroupAvatar';
import { UserGroup } from './GroupSelector';
import { MeshedChat } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ChatTabProps {
  userGroups: UserGroup[];
  onLeaveGroup: (groupName: string) => void;
  userAvatar: string;
  /** Lifted chat state (from App). Falls back to local state if omitted. */
  meshedChats?: MeshedChat[];
  setMeshedChats?: Dispatch<SetStateAction<MeshedChat[]>>;
}

export const INITIAL_MESHED_CHATS: MeshedChat[] = [
  {
    id: 'manhattan-brooklyn-mesh',
    name: 'The Manhattan Project × Brooklyn Night Owls',
    lastMessage: 'Emma: Let\'s check out that new rooftop bar!',
    time: '30m ago',
    unread: 2,
    meshedDate: 'October 25, 2024',
    status: 'active',
    members: [
      'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1597202992582-9ee5c6672095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA4NTE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'Brooklyn Night Owls',
      members: [
        'https://images.unsplash.com/photo-1607664919376-626f7c3afe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
  {
    id: 'tennis-pickleball-mesh',
    name: 'Tennis Squad × Pickleball Meetup',
    lastMessage: 'Mike: See you at 6pm!',
    time: '1h ago',
    unread: 0,
    meshedDate: 'October 18, 2024',
    status: 'active',
    members: [
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'Pickleball Meetup',
      members: [
        'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
  {
    id: 'brunch-foodies-mesh',
    name: 'Weekend Brunch × Manhattan Foodies',
    lastMessage: 'Isabella: Found an amazing sushi spot!',
    time: '2d ago',
    unread: 0,
    meshedDate: 'October 10, 2024',
    status: 'active',
    members: [
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweW91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'Manhattan Foodies',
      members: [
        'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
  {
    id: 'coffee-bookclub-mesh',
    name: 'Coffee Lovers × NYC Book Club',
    lastMessage: 'Sarah: Anyone read "The Midnight Library"?',
    time: '3d ago',
    unread: 1,
    meshedDate: 'October 15, 2024',
    status: 'active',
    members: [
      'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1656582117510-3a177bf866c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'NYC Book Club',
      members: [
        'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
  {
    id: 'yoga-hiking-mesh',
    name: 'Morning Yoga × Weekend Hikers',
    lastMessage: 'Thanks for joining! Same time next week?',
    time: '5d ago',
    unread: 0,
    meshedDate: 'October 8, 2024',
    status: 'active',
    members: [
      'https://images.unsplash.com/photo-1607664919376-626f7c3afe97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg1MTg2Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758598497201-b1c9a1661bd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRseSUyMHBlcnNvbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODUxODY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1696607588192-fbc60c626a4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIweW91bmclMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDg0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'Weekend Hikers',
      members: [
        'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc2MDgzMzYwMXww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
  {
    id: 'comedy-trivia-mesh',
    name: 'Stand Up Comedy × Trivia Night Crew',
    lastMessage: 'Chris: Loved that comedy show, we should do it again!',
    time: '1w ago',
    unread: 0,
    meshedDate: 'September 28, 2024',
    status: 'archived',
    members: [
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    meshedWith: {
      groupName: 'Trivia Night Crew',
      members: [
        'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1660057882688-93b0a0971bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIweY91bmclMjB3b21hbnxlbnwxfHx8fDE3NjA4MzA4NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1672243177294-181516780958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwODQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1597202992582-9ee5c6672095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA4NTE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1533656812321-1868a4d2b72a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjBjb2xsZWdlJTIwc3R1ZGVudHxlbnwxfHx8fDE3NjA4MzM1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  },
];

export function ChatTab({
  userGroups,
  onLeaveGroup,
  userAvatar,
  meshedChats: meshedChatsProp,
  setMeshedChats: setMeshedChatsProp,
}: ChatTabProps) {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [localMeshedChats, setLocalMeshedChats] = useState<MeshedChat[]>(INITIAL_MESHED_CHATS);
  const meshedChats = meshedChatsProp ?? localMeshedChats;
  const setMeshedChats = setMeshedChatsProp ?? setLocalMeshedChats;
  const [searchQuery, setSearchQuery] = useState('');
  const [filterView, setFilterView] = useState<'active' | 'archived' | 'unread'>('active');

  const handleLeaveGroup = (groupName: string) => {
    setMeshedChats(meshedChats.filter(chat => chat.name !== groupName));
    onLeaveGroup(groupName);
  };

  // Filter chats based on search and filter view
  const filteredChats = meshedChats.filter(chat => {
    // Search filter
    const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    // Status filter
    if (filterView === 'active') return chat.status === 'active';
    if (filterView === 'archived') return chat.status === 'archived';
    if (filterView === 'unread') return chat.unread > 0;
    
    return true;
  });

  // If a chat is selected
  if (selectedChat) {
    return (
      <GroupMessaging 
        groupName={selectedChat} 
        onBack={() => setSelectedChat(null)}
        onLeaveGroup={() => handleLeaveGroup(selectedChat)}
        chatType="meshed"
        userAvatar={userAvatar}
      />
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-border">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-normal">Meshed Chats</h2>
            
            {/* Filter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full border border-white/80 shadow-sm hover:bg-white/80 transition-colors">
                <span className="text-sm capitalize">{filterView}</span>
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem onClick={() => setFilterView('active')}>
                  Active
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterView('archived')}>
                  Archived
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterView('unread')}>
                  Unread
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
        <AnimatePresence mode="wait">
          {filteredChats.length > 0 ? (
            <motion.div
              key={filterView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-white"
            >
              {filteredChats.map((chat, index) => (
                <div key={chat.id}>
                  <div
                    className="px-4 py-3 active:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => setSelectedChat(chat.name)}
                  >
                    <div className="flex items-center gap-3">
                      {/* Unread Indicator - Green Dot */}
                      {chat.unread > 0 && (
                        <div className="w-2 h-2 rounded-full bg-[#6B9D96] flex-shrink-0" />
                      )}
                      {chat.unread === 0 && (
                        <div className="w-2 h-2 flex-shrink-0" />
                      )}

                      {/* Profile Picture Grid */}
                      <div className="flex-shrink-0">
                        <GroupAvatar 
                          members={[...chat.members.slice(0, 4), ...chat.meshedWith.members.slice(0, 4)]}
                          size={56}
                        />
                      </div>

                      {/* Chat Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <h4 className="truncate text-[15px]">{chat.name}</h4>
                          <span className="text-[13px] text-[#8E8E93] flex-shrink-0">
                            {chat.time}
                          </span>
                        </div>
                        
                        <p className="text-[15px] text-[#8E8E93] truncate">
                          {chat.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Divider - don't show after last item */}
                  {index < filteredChats.length - 1 && (
                    <div className="h-px bg-[#E5E5EA] ml-[70px]" />
                  )}
                </div>
              ))}
            </motion.div>
          ) : (
            // Empty States
            <motion.div
              key={`${filterView}-empty`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center px-6 py-16"
            >
              <div className="w-20 h-20 bg-[#6B9D96]/10 rounded-full flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-[#6B9D96]" />
              </div>
              
              {searchQuery ? (
                <>
                  <p className="text-center text-muted-foreground mb-2">
                    No chats found
                  </p>
                  <p className="text-center text-sm text-muted-foreground">
                    Try a different search term
                  </p>
                </>
              ) : (
                <>
                  <p className="text-center text-muted-foreground mb-4">
                    {filterView === 'active' && 'No active Meshed chats yet.'}
                    {filterView === 'archived' && 'No archived chats.'}
                    {filterView === 'unread' && 'No unread messages.'}
                  </p>
                  <button
                    onClick={() => {
                      // Navigate to Home tab
                      window.dispatchEvent(new CustomEvent('navigateToTab', { detail: 'home' }));
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-[#6B9D96] text-white rounded-full hover:bg-[#7FCCC1] transition-colors"
                  >
                    <span>Go to Home to start swiping</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
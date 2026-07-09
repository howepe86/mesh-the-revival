import { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/HomeTab_swipe_redesign';
import { GroupsTab } from './components/GroupsTab';
import { ChatTab } from './components/ChatTab';
import { ProfileTab } from './components/ProfileTab';
import { FilterState } from './components/FilterBar';
import { Toaster } from './components/ui/sonner';
import { UserGroup } from './components/GroupSelector';
import carsonImg1 from "figma:asset/c9d5ca1ba317024a568b7e674e84f81f54abbf0b.png";
import carsonImg2 from "figma:asset/e0657c0491280ffd25907b024249eb3c54c7c10a.png";
import carsonImg3 from "figma:asset/75119a77ce63ed2531919f7dd8f663cf0abf03d7.png";
import carsonImg4 from "figma:asset/bcf94a15b712c920c596109259ad38d5ecfb03b8.png";
import carsonImg5 from "figma:asset/6b211f96dc22f1d5fe3daf649ab20bcbff0993d4.png";
import carsonImg6 from "figma:asset/608b40c23220479501f126c82652ab71176db8fb.png";

const INITIAL_USER_GROUPS: UserGroup[] = [
  {
    id: 'manhattan-project',
    name: 'The Manhattan Project',
    members: [
      'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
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
  },
  {
    id: 'tennis-squad',
    name: 'Tennis Squad',
    members: [
      'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjA3OTQ5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1652471949169-9c587e8898cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGhlYWRzaG90fGVufDF8fHx8MTc2MDgxOTg1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showLogoDemo, setShowLogoDemo] = useState(false);
  
  // Shared state for user groups - accessible across tabs
  const [userGroups, setUserGroups] = useState<UserGroup[]>(INITIAL_USER_GROUPS);

  // Listen for navigation events from child components
  useEffect(() => {
    const handleNavigate = (event: CustomEvent) => {
      setActiveTab(event.detail);
    };
    window.addEventListener('navigateToTab', handleNavigate as EventListener);
    return () => {
      window.removeEventListener('navigateToTab', handleNavigate as EventListener);
    };
  }, []);
  
  // Persistent state for HomeTab - survives tab switches
  const [homeCurrentGroupIndex, setHomeCurrentGroupIndex] = useState(0);
  const [homeSeenGroupTitles, setHomeSeenGroupTitles] = useState<Set<string>>(new Set());
  const [homeFilters, setHomeFilters] = useState<FilterState>({
    location: '',
    groupSize: [2, 8],
    interest: [],
    gender: [],
    age: [18, 40],
  });

  // Persistent state for ProfileTab - survives tab switches
  const [userProfile, setUserProfile] = useState({
    name: 'Carson Kabance',
    firstName: 'Carson',
    username: '@carsonkabance',
    age: 23,
    birthday: 'March 15, 2002',
    gender: 'Male',
    location: 'Chelsea, NY',
    hometown: 'Richmond, VA',
    occupation: 'Product Designer',
    school: 'Virginia Tech',
    organization: 'Guys on 10th',
    verified: true,
    mainImage: carsonImg1,
    gallery: [carsonImg2, carsonImg3, carsonImg4, carsonImg5, carsonImg6],
    interests: ['Pickleball', 'Night out', 'Coffee', 'Fitness', 'Travel'],
    favoriteActivities: ['Dinner', 'Rooftop drinks', 'Concerts', 'Sports'],
    recentActivity: 'Beta party',
    groupAffiliations: ['Guys on 10th', 'Virginia Tech NYC', 'Chelsea Sports Club'],
    mutualConnections: 12,
    spotifyLink: 'Indie Rock Vibes',
    instagramHandle: '@carson_kabance',
    linkedApps: {
      beli: true,
      instagram: true,
      tiktok: false,
      strava: true,
      bereal: false,
      linkedin: false,
      venmo: false,
      snapchat: false,
      spotify: false,
    }
  });

  const handleAddUserGroup = (group: UserGroup) => {
    setUserGroups([group, ...userGroups]);
  };

  const handleRemoveUserGroup = (groupId: string) => {
    setUserGroups(userGroups.filter(g => g.id !== groupId));
  };

  const handleLeaveGroup = (groupName: string) => {
    const groupToRemove = userGroups.find(g => g.name === groupName);
    if (groupToRemove) {
      handleRemoveUserGroup(groupToRemove.id);
    }
  };

  const handleGoToChat = (groupName: string) => {
    setActiveTab('chat');
  };

  // Logo demo view
  if (showLogoDemo) {
    return (
      <div className="flex flex-col h-screen max-w-md mx-auto bg-white">
        <div className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
          {/* Logo - Large */}
          <div className="flex flex-col items-center gap-3">
            <svg
              viewBox="0 0 100 100"
              className="w-32 h-32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="35"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="20"
                stroke="#7FCCC1"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="65"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
            </svg>
            <h2 className="text-primary">Mesh</h2>
          </div>

          {/* Logo - Medium */}
          <div className="flex flex-col items-center gap-2">
            <svg
              viewBox="0 0 100 100"
              className="w-20 h-20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="35"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="20"
                stroke="#7FCCC1"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="65"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
            </svg>
            <span className="text-primary">Mesh</span>
          </div>

          {/* Logo - Small */}
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 100 100"
              className="w-10 h-10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="35"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="20"
                stroke="#7FCCC1"
                strokeWidth="4"
                fill="none"
              />
              <circle
                cx="65"
                cy="50"
                r="20"
                stroke="#6B9D96"
                strokeWidth="4"
                fill="none"
              />
            </svg>
            <span className="text-primary">Mesh</span>
          </div>

          <button
            onClick={() => setShowLogoDemo(false)}
            className="mt-8 px-6 py-3 rounded-full bg-primary text-primary-foreground"
          >
            Back to App
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white">
      {/* Status Bar */}

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'home' && (
          <HomeTab 
            currentGroupIndex={homeCurrentGroupIndex}
            setCurrentGroupIndex={setHomeCurrentGroupIndex}
            seenGroupTitles={homeSeenGroupTitles}
            setSeenGroupTitles={setHomeSeenGroupTitles}
            filters={homeFilters}
            setFilters={setHomeFilters}
            userGroups={userGroups}
          />
        )}
        {activeTab === 'groups' && (
          <GroupsTab 
            userGroups={userGroups} 
            onAddUserGroup={handleAddUserGroup}
            onRemoveUserGroup={handleRemoveUserGroup}
            onGoToChat={handleGoToChat}
            userAvatar={userProfile.mainImage}
          />
        )}
        {activeTab === 'chat' && (
          <ChatTab 
            userGroups={userGroups}
            onLeaveGroup={handleLeaveGroup}
            userAvatar={userProfile.mainImage}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileTab 
            profile={userProfile}
            setProfile={setUserProfile}
          />
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
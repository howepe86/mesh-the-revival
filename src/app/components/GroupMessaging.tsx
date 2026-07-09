import { useState, useEffect } from 'react';
import { ChevronLeft, MoreVertical, Camera, Mic, BarChart3, Image, FileText, Clock, Pin, Calendar, Settings, Plus, DollarSign } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { ChatInfoScreen } from './ChatInfoScreen';
import { GroupInfoScreenWithNav } from './GroupInfoScreenWithNav';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { GroupCard } from './GroupCard';
import { mockGroups, GroupData } from '../data/mockGroups';
import { ImagesActionModal } from './chat-actions/ImagesActionModal';
import { EventCreationModal } from './chat-actions/EventCreationModal';
import { PollCreationModal } from './chat-actions/PollCreationModal';
import { GIFSearchModal } from './chat-actions/GIFSearchModal';
import { SplitPaymentModal } from './chat-actions/SplitPaymentModal';

// Import profile images
import carsonImg1 from "figma:asset/c9d5ca1ba317024a568b7e674e84f81f54abbf0b.png";
import carsonImg2 from "figma:asset/e0657c0491280ffd25907b024249eb3c54c7c10a.png";
import carsonImg3 from "figma:asset/75119a77ce63ed2531919f7dd8f663cf0abf03d7.png";
import carsonImg4 from "figma:asset/bcf94a15b712c920c596109259ad38d5ecfb03b8.png";
import carsonImg5 from "figma:asset/6b211f96dc22f1d5fe3daf649ab20bcbff0993d4.png";
import carsonImg6 from "figma:asset/608b40c23220479501f126c82652ab71176db8fb.png";

import kobeyImg1 from "figma:asset/0389e51f2a2538579e0f98a3de44b22a416e0808.png";
import kobeyImg2 from "figma:asset/b93b6b74e101e5c92899050968eb5173d156e06f.png";
import kobeyImg3 from "figma:asset/c7b9830c0cd8dd21e09944e7919c75fae4f391ca.png";

import isaacImg1 from "figma:asset/d1e25a184582781586c9c5553002cefd00f89c9b.png";
import isaacImg2 from "figma:asset/c0f15523b44007afa2f675a5739c105b760df497.png";
import isaacImg3 from "figma:asset/7208f9a37b27c7d461c808002d96c1a573c66f4e.png";

interface Message {
  id: string;
  type: 'message' | 'event' | 'poll';
  sender: string;
  senderProfile?: ProfileData;
  content: string;
  time: string;
  isMe: boolean;
  eventDetails?: {
    title: string;
    date: string;
    location: string;
  };
  pollDetails?: {
    question: string;
    options: { text: string; votes: number }[];
    totalVotes: number;
  };
}

interface GroupMessagingProps {
  groupName: string;
  onBack: () => void;
  onLeaveGroup?: () => void;
  chatType?: 'meshed' | 'internal'; // Type of chat: meshed (two groups) or internal (single group)
  userAvatar?: string;
}

export function GroupMessaging({ groupName, onBack, onLeaveGroup, chatType = 'meshed', userAvatar }: GroupMessagingProps) {
  const [message, setMessage] = useState('');
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [swipeStart, setSwipeStart] = useState<{ x: number; y: number } | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [showChatInfo, setShowChatInfo] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [showMeshedGroupCard, setShowMeshedGroupCard] = useState(false);
  const [meshedGroupData, setMeshedGroupData] = useState<GroupData | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [profileCardRect, setProfileCardRect] = useState<DOMRect | null>(null);
  // Modal states
  const [showImagesModal, setShowImagesModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showPollModal, setShowPollModal] = useState(false);
  const [showGIFModal, setShowGIFModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Detect keyboard visibility on mobile
  useEffect(() => {
    const handleResize = () => {
      // On mobile, when keyboard appears, the visualViewport height is less than window.innerHeight
      if (typeof window !== 'undefined' && window.visualViewport) {
        const viewportHeight = window.visualViewport.height;
        const windowHeight = window.innerHeight;
        setIsKeyboardVisible(viewportHeight < windowHeight * 0.75);
      }
    };

    if (typeof window !== 'undefined' && window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      return () => window.visualViewport.removeEventListener('resize', handleResize);
    }
  }, []);

  // Swipe to go back gesture
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    // Only start swipe if touch starts from left edge (within 40px from left)
    if (touch.clientX < 40) {
      setSwipeStart({ x: touch.clientX, y: touch.clientY });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!swipeStart) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - swipeStart.x;
    const deltaY = touch.clientY - swipeStart.y;
    
    // Only track horizontal swipe if it's clearly more horizontal than vertical
    // This prevents conflicts with vertical scrolling
    if (Math.abs(deltaX) > Math.abs(deltaY) * 2 && deltaX > 0) {
      e.preventDefault(); // Prevent scrolling while swiping
      setSwipeOffset(Math.min(deltaX, 300)); // Cap at 300px
    } else if (Math.abs(deltaY) > Math.abs(deltaX)) {
      // If more vertical movement, cancel the swipe
      setSwipeStart(null);
      setSwipeOffset(0);
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset > 120) {
      // Swipe threshold met (120px), go back with slight delay for animation
      setTimeout(() => onBack(), 150);
    }
    setSwipeStart(null);
    setSwipeOffset(0);
  };

  // Profile data for group members
  const carsonProfile: ProfileData = {
    name: 'Carson Kabance',
    age: 23,
    college: 'Virginia Tech',
    location: 'Chelsea, NY',
    bio: 'Recent grad exploring Brooklyn and always down for good vibes and new adventures.',
    images: [carsonImg1, carsonImg2, carsonImg3, carsonImg4, carsonImg5, carsonImg6],
  };

  const kobeyProfile: ProfileData = {
    name: 'Kobey Simon',
    age: 24,
    college: 'Virginia Tech',
    location: 'Chelsea, NY',
    bio: 'Always down for a good time with great people!',
    images: [kobeyImg1, kobeyImg2, kobeyImg3],
  };

  const isaacProfile: ProfileData = {
    name: 'Isaac Blue',
    age: 24,
    college: 'University of Pennsylvania',
    location: 'Tribeca, NY',
    bio: 'Penn grad living in Brooklyn and loving the nightlife!',
    images: [isaacImg1, isaacImg2, isaacImg3],
  };

  const [messages] = useState<Message[]>([
    {
      id: '1',
      type: 'message',
      sender: 'Carson',
      senderProfile: carsonProfile,
      content: 'Pregame at 8pm! 🍻',
      time: '2:30 PM',
      isMe: false,
    },
    {
      id: '2',
      type: 'message',
      sender: 'You',
      content: 'Sounds good! Where are we meeting?',
      time: '2:32 PM',
      isMe: true,
    },
    {
      id: '3',
      type: 'message',
      sender: 'Kobey',
      senderProfile: kobeyProfile,
      content: 'My place in Chelsea! Address in the event below',
      time: '2:35 PM',
      isMe: false,
    },
    {
      id: '4',
      type: 'event',
      sender: 'Kobey',
      senderProfile: kobeyProfile,
      content: '',
      time: '2:35 PM',
      isMe: false,
      eventDetails: {
        title: 'Pregame Night',
        date: 'Tonight, 8:00 PM',
        location: '123 W 23rd St, Chelsea',
      },
    },
    {
      id: '5',
      type: 'poll',
      sender: 'Isaac',
      senderProfile: isaacProfile,
      content: '',
      time: '2:40 PM',
      isMe: false,
      pollDetails: {
        question: 'Where should we go after?',
        options: [
          { text: 'Rooftop bar', votes: 2 },
          { text: 'Club downtown', votes: 1 },
          { text: 'Keep it chill', votes: 0 },
        ],
        totalVotes: 3,
      },
    },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Here you would add the message to the messages array
      setMessage('');
    }
  };

  const handleActionClick = (action: string) => {
    setShowActionSheet(false);
    
    switch(action) {
      case 'images':
        setShowImagesModal(true);
        break;
      case 'event':
        setShowEventModal(true);
        break;
      case 'poll':
        setShowPollModal(true);
        break;
      case 'gif':
        setShowGIFModal(true);
        break;
      case 'payment':
        setShowPaymentModal(true);
        break;
    }
  };

  const handleProfileClick = (profile: ProfileData, event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setProfileCardRect(rect);
    setSelectedProfile(profile);
  };

  // Mock members data for group info
  const mockMembers = [
    {
      name: 'Carson',
      avatar: 'https://images.unsplash.com/flagged/photo-1596479042555-9265a7fa7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDg0Mjc0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      isAdmin: true,
      isMe: true,
    },
    {
      name: 'Kobey',
      avatar: 'https://images.unsplash.com/photo-1525786210598-d527194d3e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NjA3Nzk0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isAdmin: true,
      isMe: false,
    },
    {
      name: 'Isaac',
      avatar: 'https://images.unsplash.com/photo-1631731194068-82d8e4c5f194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzYwODM5NTk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      isAdmin: false,
      isMe: false,
    },
    {
      name: 'Emma',
      avatar: 'https://images.unsplash.com/photo-1649787100223-21278ef65210?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGZlbWFsZXxlbnwxfHx8fDE3NjA4NTE3NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      isAdmin: false,
      isMe: false,
    },
  ];

  // If profile is selected, show the profile detail view
  if (selectedProfile) {
    return (
      <ProfileDetailView
        profile={selectedProfile}
        cardRect={profileCardRect}
        onBack={() => setSelectedProfile(null)}
        showConnectedApps={chatType === 'meshed'}
      />
    );
  }

  // If meshed group card is open, show it as a swipeable card view
  if (showMeshedGroupCard && meshedGroupData) {
    const getFirstName = (fullName: string) => {
      const parts = fullName.split(' ');
      return parts[0]; // Return just the first name
    };
    
    return (
      <div className="h-full w-full bg-[#FAFAFA] flex flex-col">
        {/* Header */}
        <div className="px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-border flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => {
              setShowMeshedGroupCard(false);
              setMeshedGroupData(null);
            }}
            className="p-2 -ml-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1>{meshedGroupData.title}</h1>
        </div>
        
        {/* Group View - Same as Home Tab */}
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-8">
          <div className="grid grid-cols-2 gap-3 px-4 mb-2 mt-4">
            {meshedGroupData.profiles.map((profile, index) => {
              // Import ProfileCard
              const ProfileCard = require('./ProfileCard').ProfileCard;
              return (
                <ProfileCard
                  key={index}
                  name={getFirstName(profile.name)}
                  age={profile.age}
                  imageUrl={profile.images[0]}
                  onClick={(rect: DOMRect) => {
                    setProfileCardRect(rect);
                    setSelectedProfile(profile);
                  }}
                />
              );
            })}
          </div>
          <GroupCard
            title={meshedGroupData.title}
            neighborhood={meshedGroupData.neighborhood}
            description={meshedGroupData.description}
            tags={meshedGroupData.tags}
          />
        </div>
      </div>
    );
  }

  // If group info is open, show the group info screen
  if (showGroupInfo) {
    return (
      <GroupInfoScreenWithNav 
        groupName={groupName}
        groupTagline="Good vibes & great times"
        groupThemes={['Social', 'Chill', 'Active']}
        members={mockMembers}
        onBack={() => setShowGroupInfo(false)}
        isAdmin={true}
        userAvatar={userAvatar}
        onLeaveGroup={onLeaveGroup}
      />
    );
  }

  // If chat info is open, show the chat info screen
  if (showChatInfo) {
    // Determine if this is a meshed chat by checking if the name contains ' × '
    const isMeshedChat = groupName.includes(' × ');
    
    // For meshed chats, split the name
    let yourGroupName = groupName;
    let otherGroupName = '';
    
    if (isMeshedChat) {
      const parts = groupName.split(' × ');
      yourGroupName = parts[0];
      otherGroupName = parts[1] || '';
    }

    return (
      <ChatInfoScreen
        chatName={groupName}
        chatType={isMeshedChat ? 'meshed' : 'myGroup'}
        yourGroup={{
          name: yourGroupName,
          members: mockMembers.map(m => ({
            id: m.name.toLowerCase(),
            name: m.name,
            avatar: m.avatar,
          })),
        }}
        otherGroup={isMeshedChat ? {
          name: otherGroupName,
          members: [
            {
              id: 'alex',
              name: 'Alex',
              avatar: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?w=400',
            },
            {
              id: 'sarah',
              name: 'Sarah',
              avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
            },
            {
              id: 'mike',
              name: 'Mike',
              avatar: 'https://images.unsplash.com/photo-1597202992582-9ee5c6672095?w=400',
            },
            {
              id: 'emma',
              name: 'Emma',
              avatar: 'https://images.unsplash.com/photo-1607664919376-626f7c3afe97?w=400',
            },
          ],
        } : undefined}
        meshedDate={isMeshedChat ? 'October 25, 2024' : undefined}
        onClose={() => setShowChatInfo(false)}
        onViewGroupInfo={(groupName, isYourGroup) => {
          setShowChatInfo(false);
          if (isYourGroup) {
            setShowGroupInfo(true);
          }
        }}
        onViewGroupProfile={(groupName) => {
          setShowChatInfo(false);
          // Find the group data and show it as a profile view
          const foundGroup = mockGroups.find(g => g.title === groupName);
          if (foundGroup) {
            setMeshedGroupData(foundGroup);
            setShowMeshedGroupCard(true);
          }
        }}
        onViewProfile={(participantId) => {
          // Find the profile
          const profiles = [carsonProfile, kobeyProfile, isaacProfile];
          const profile = profiles.find(p => p.name.toLowerCase() === participantId);
          if (profile) {
            setSelectedProfile(profile);
            setShowChatInfo(false);
          }
        }}
      />
    );
  }

  return (
    <div 
      className="flex flex-col h-full bg-white relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Swipe indicator */}
      {swipeOffset > 0 && (
        <>
          <div 
            className="absolute left-0 top-0 bottom-0 w-1 bg-[#6B9D96] z-50 transition-opacity"
            style={{ opacity: Math.min(swipeOffset / 100, 1) }}
          />
          <div 
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50"
            style={{ opacity: Math.min(swipeOffset / 120, 0.6) }}
          >
            <ChevronLeft className="w-8 h-8 text-[#6B9D96]" />
          </div>
        </>
      )}
      
      {/* Main content wrapper with swipe transform */}
      <div 
        className="flex flex-col h-full transition-transform"
        style={{ 
          transform: `translateX(${swipeOffset}px)`,
          transition: swipeStart ? 'none' : 'transform 0.3s ease-out'
        }}
      >
        {/* Header */}
        <div className="px-4 py-4 border-b border-border flex items-center gap-3 bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          {chatType === 'internal' ? (
            <>
              <h2 className="text-lg">{groupName}</h2>
            </>
          ) : (
            <>
              <h2 className="text-lg">{groupName}</h2>
              <p className="text-xs text-muted-foreground">4 members</p>
            </>
          )}
        </div>
        <button 
          onClick={() => chatType === 'meshed' ? setShowChatInfo(true) : setShowGroupInfo(true)}
          className="p-1.5 hover:bg-secondary rounded-lg transition-colors"
        >
          <MoreVertical className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 bg-white">
        <div className="space-y-4 pb-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              {/* Avatar for other users' messages */}
              {!msg.isMe && msg.senderProfile && (
                <button
                  onClick={(e) => handleProfileClick(msg.senderProfile!, e)}
                  className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden mr-2 mt-5 hover:opacity-80 transition-opacity"
                >
                  <img
                    src={msg.senderProfile.images[0]}
                    alt={msg.sender}
                    className="w-full h-full object-cover"
                  />
                </button>
              )}
              
              <div className={`max-w-[75%] ${msg.isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                {!msg.isMe && (
                  <span className="text-xs text-muted-foreground px-1">{msg.sender}</span>
                )}
                
                {msg.type === 'message' && (
                  <div
                    className={`px-4 py-2.5 rounded-2xl ${
                      msg.isMe
                        ? 'bg-[#6B9D96] text-white rounded-br-md'
                        : 'bg-secondary text-foreground rounded-bl-md'
                    }`}
                  >
                    <p>{msg.content}</p>
                  </div>
                )}

                {msg.type === 'event' && msg.eventDetails && (
                  <div className="bg-secondary border border-border rounded-xl p-4 w-full">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#6B9D96]/20 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-[#6B9D96]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">EVENT</p>
                        <h4 className="mb-2">{msg.eventDetails.title}</h4>
                        <p className="text-sm text-muted-foreground">{msg.eventDetails.date}</p>
                        <p className="text-sm text-muted-foreground">{msg.eventDetails.location}</p>
                        <button className="mt-3 text-sm text-[#6B9D96]">View Details</button>
                      </div>
                    </div>
                  </div>
                )}

                {msg.type === 'poll' && msg.pollDetails && (
                  <div className="bg-secondary border border-border rounded-xl p-4 w-full">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#6B9D96]/20 flex items-center justify-center flex-shrink-0">
                        <BarChart3 className="w-5 h-5 text-[#6B9D96]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">POLL</p>
                        <h4>{msg.pollDetails.question}</h4>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {msg.pollDetails.options.map((option, idx) => {
                        const percentage = msg.pollDetails!.totalVotes > 0 
                          ? (option.votes / msg.pollDetails!.totalVotes) * 100 
                          : 0;
                        return (
                          <button
                            key={idx}
                            className="w-full text-left relative overflow-hidden rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors"
                          >
                            <div
                              className="absolute inset-0 bg-[#6B9D96]/20"
                              style={{ width: `${percentage}%` }}
                            />
                            <div className="relative flex items-center justify-between">
                              <span className="text-sm">{option.text}</span>
                              <span className="text-xs text-muted-foreground">{option.votes} votes</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">{msg.pollDetails.totalVotes} total votes</p>
                  </div>
                )}

                <span className="text-xs text-muted-foreground px-1">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className={`border-t border-border px-4 py-3 bg-white flex-shrink-0 transition-all duration-200 ${isKeyboardVisible ? 'pb-3' : 'pb-20'}`}>
        <div className="flex items-center gap-3">
          <Sheet open={showActionSheet} onOpenChange={setShowActionSheet}>
            <SheetTrigger asChild>
              <button className="w-9 h-9 rounded-full bg-[#6B9D96] flex items-center justify-center flex-shrink-0 hover:bg-[#7FCCC1] transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 4V16M4 10H16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </SheetTrigger>
            <SheetContent 
              side="bottom" 
              className="h-auto rounded-t-[28px] bg-white/95 backdrop-blur-xl border-none shadow-[0_-4px_24px_rgba(0,0,0,0.18)]"
              style={{
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.95)), linear-gradient(to bottom, rgba(110, 164, 154, 0.05), rgba(110, 164, 154, 0.08))'
              }}
            >
              <SheetTitle className="sr-only">Message Actions</SheetTitle>
              <SheetDescription className="sr-only">
                Choose an action to enhance your message
              </SheetDescription>
              
              {/* Grab Handle */}
              <div className="pt-3 pb-6">
                <div className="w-9 h-1 bg-gray-300 rounded-full mx-auto" />
              </div>

              {/* Menu Items */}
              <div className="px-4 pb-7 space-y-2">
                <button
                  onClick={() => handleActionClick('images')}
                  className="w-full h-[54px] flex items-center gap-3 px-4 rounded-xl hover:bg-[#6EA49A]/10 active:bg-[#6EA49A]/15 transition-colors"
                >
                  <Image className="w-6 h-6 text-[#6EA49A] stroke-[1.5]" />
                  <span className="text-[17px] text-[#1A1A1A]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>Images</span>
                </button>
                
                <button
                  onClick={() => handleActionClick('event')}
                  className="w-full h-[54px] flex items-center gap-3 px-4 rounded-xl hover:bg-[#6EA49A]/10 active:bg-[#6EA49A]/15 transition-colors"
                >
                  <Calendar className="w-6 h-6 text-[#6EA49A] stroke-[1.5]" />
                  <span className="text-[17px] text-[#1A1A1A]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>Event</span>
                </button>
                
                <button
                  onClick={() => handleActionClick('poll')}
                  className="w-full h-[54px] flex items-center gap-3 px-4 rounded-xl hover:bg-[#6EA49A]/10 active:bg-[#6EA49A]/15 transition-colors"
                >
                  <BarChart3 className="w-6 h-6 text-[#6EA49A] stroke-[1.5]" />
                  <span className="text-[17px] text-[#1A1A1A]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>Poll</span>
                </button>
                
                <button
                  onClick={() => handleActionClick('gif')}
                  className="w-full h-[54px] flex items-center gap-3 px-4 rounded-xl hover:bg-[#6EA49A]/10 active:bg-[#6EA49A]/15 transition-colors"
                >
                  <FileText className="w-6 h-6 text-[#6EA49A] stroke-[1.5]" />
                  <span className="text-[17px] text-[#1A1A1A]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>GIFs</span>
                </button>
                
                <button
                  onClick={() => handleActionClick('payment')}
                  className="w-full h-[54px] flex items-center gap-3 px-4 rounded-xl hover:bg-[#6EA49A]/10 active:bg-[#6EA49A]/15 transition-colors"
                >
                  <DollarSign className="w-6 h-6 text-[#6EA49A] stroke-[1.5]" />
                  <span className="text-[17px] text-[#1A1A1A]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>Split Payment</span>
                </button>
              </div>
            </SheetContent>
          </Sheet>

          {/* 
            Mobile Keyboard Behavior:
            - On real mobile devices (iOS/Android), tapping this input will automatically show the native keyboard
            - The keyboard won't appear in desktop browsers or simulators
            - inputMode="text" triggers the standard text keyboard
            - enterKeyHint="send" shows "Send" button on the keyboard
            - Font size is 16px (via globals.css) to prevent iOS zoom on focus
          */}
          <input
            type="text"
            placeholder="Send Message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            onFocus={(e) => {
              // Scroll input into view when keyboard appears on mobile
              setTimeout(() => {
                e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 300);
            }}
            inputMode="text"
            enterKeyHint="send"
            autoComplete="off"
            autoCorrect="on"
            autoCapitalize="sentences"
            readOnly={false}
            aria-label="Message input"
            className="flex-1 px-4 py-2.5 bg-[#F5F5F5] rounded-full focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/40 text-base placeholder:text-gray-400 touch-manipulation"
          />
        </div>
      </div>
      </div>

      {/* Action Modals */}
      <ImagesActionModal 
        isOpen={showImagesModal} 
        onClose={() => setShowImagesModal(false)}
      />
      <EventCreationModal 
        isOpen={showEventModal} 
        onClose={() => setShowEventModal(false)}
      />
      <PollCreationModal 
        isOpen={showPollModal} 
        onClose={() => setShowPollModal(false)}
      />
      <GIFSearchModal 
        isOpen={showGIFModal} 
        onClose={() => setShowGIFModal(false)}
      />
      <SplitPaymentModal 
        isOpen={showPaymentModal} 
        onClose={() => setShowPaymentModal(false)}
        members={mockMembers}
      />
    </div>
  );
}
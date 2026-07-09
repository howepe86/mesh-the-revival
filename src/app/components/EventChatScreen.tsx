/**
 * EventChatScreen - Private Event Chat Interface
 * 
 * A full-screen messaging interface for private event communication that:
 * - Opens via "Open Chat" button on event details
 * - Matches the styling of the main Chat tab
 * - Shows event context card at the top
 * - Displays messages with avatars and timestamps
 * - Includes participants drawer for viewing all attendees
 * - Provides smooth slide-up animation on open
 */

import { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  MoreVertical, 
  Send, 
  Image as ImageIcon,
  Smile,
  Users,
  ExternalLink,
  LogOut
} from 'lucide-react';
import { motion } from 'motion/react';
import { Event } from './EventCard';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { toast } from 'sonner@2.0.3';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { mockGroups } from '../data/mockGroups';

interface Message {
  id: string;
  sender: string;
  senderAvatar: string;
  content: string;
  time: string;
  isMe: boolean;
}

interface EventChatScreenProps {
  event: Event;
  onBack: () => void;
  onEventDetails: () => void;
}

export function EventChatScreen({ event, onBack, onEventDetails }: EventChatScreenProps) {
  const [message, setMessage] = useState('');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [profileCardRect, setProfileCardRect] = useState<DOMRect | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom on mount
  useEffect(() => {
    // Use setTimeout to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'auto' });
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Detect keyboard visibility on mobile
  useEffect(() => {
    const handleResize = () => {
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

  // Mock messages for the event chat
  const [messages] = useState<Message[]>([
    {
      id: '1',
      sender: event.host.name,
      senderAvatar: event.host.avatar,
      content: `Hey everyone! Looking forward to ${event.title}! 🎉`,
      time: '2:30 PM',
      isMe: false,
    },
    {
      id: '2',
      sender: event.attendees[2]?.name || 'Guest',
      senderAvatar: event.attendees[2]?.avatar || '',
      content: 'This is going to be amazing!',
      time: '2:35 PM',
      isMe: false,
    },
    {
      id: '3',
      sender: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1524538198441-241ff79d153b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbGV8ZW58MXx8fHwxNzYwNzgyMDgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      content: 'Can\'t wait! Should I bring anything?',
      time: '2:37 PM',
      isMe: true,
    },
    {
      id: '4',
      sender: event.host.name,
      senderAvatar: event.host.avatar,
      content: 'Just bring good vibes! Everything else is covered 😊',
      time: '2:40 PM',
      isMe: false,
    },
    {
      id: '5',
      sender: event.attendees[3]?.name || 'Guest',
      senderAvatar: event.attendees[3]?.avatar || '',
      content: 'What time should we arrive?',
      time: '3:15 PM',
      isMe: false,
    },
    {
      id: '6',
      sender: event.host.name,
      senderAvatar: event.host.avatar,
      content: `Doors open at ${event.time}, but feel free to come a bit early!`,
      time: '3:18 PM',
      isMe: false,
    },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      toast.success('Message sent!');
      setMessage('');
    }
  };

  const handleProfileClick = (attendee: { name: string; avatar: string }, e: React.MouseEvent) => {
    // Try to find the full profile
    const profile = findProfileByName(attendee.name);
    if (profile) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setProfileCardRect(rect);
      setSelectedProfile(profile);
    }
  };

  // Helper function to find profile by name
  const findProfileByName = (name: string): ProfileData | null => {
    for (const group of mockGroups) {
      const profile = group.profiles.find(p => p.name === name);
      if (profile) {
        return profile;
      }
    }
    return null;
  };

  const handleLeaveChat = () => {
    toast.success('Left event chat');
    onBack();
  };

  // If profile is selected, show the profile detail view
  if (selectedProfile) {
    return (
      <ProfileDetailView
        profile={selectedProfile}
        cardRect={profileCardRect}
        onBack={() => setSelectedProfile(null)}
      />
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 relative"
    >
      {/* Header */}
      <div className="px-4 py-4 border-b border-border flex items-center gap-3 bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 text-center">
          <h2 className="font-semibold">{event.title}</h2>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={onEventDetails}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Event Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShowParticipants(true)}>
              <Users className="w-4 h-4 mr-2" />
              View Participants
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLeaveChat} className="text-red-600">
              <LogOut className="w-4 h-4 mr-2" />
              Leave Chat
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Messages */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 pb-6 bg-gray-50"
      >
        {/* Pull to refresh hint */}
        <div className="text-center py-2 mb-2">
          <p className="text-xs text-muted-foreground">Pull to load earlier messages</p>
        </div>

        {/* Event Context Card */}
        <button
          onClick={onEventDetails}
          className="w-full mb-6 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="relative h-32">
            <img
              src={event.coverImage}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="inline-block px-2 py-1 bg-gray-100/90 backdrop-blur-sm rounded-full text-xs text-gray-700 mb-1">
                Private Event Chat
              </div>
              <div className="text-white text-sm">
                <div>{event.title}</div>
                <div className="text-xs text-white/90 mt-0.5">
                  {event.date} · {event.time}
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* Messages List */}
        <div className="space-y-4 pb-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              {/* Avatar for other users' messages */}
              {!msg.isMe && (
                <button
                  onClick={(e) => handleProfileClick({ name: msg.sender, avatar: msg.senderAvatar }, e)}
                  className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden mr-2 mt-5 hover:opacity-80 transition-opacity"
                >
                  <img
                    src={msg.senderAvatar}
                    alt={msg.sender}
                    className="w-full h-full object-cover"
                  />
                </button>
              )}
              
              <div className={`max-w-[75%] ${msg.isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                {!msg.isMe && (
                  <span className="text-xs text-muted-foreground px-1">{msg.sender}</span>
                )}
                
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  className={`px-4 py-2.5 rounded-2xl ${
                    msg.isMe
                      ? 'bg-[#6B9D96] text-white rounded-br-md shadow-sm'
                      : 'bg-white text-foreground rounded-bl-md shadow-sm'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </motion.div>
                
                <span className="text-xs text-muted-foreground px-1">{msg.time}</span>
              </div>

              {/* Avatar for my messages */}
              {msg.isMe && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden ml-2 mt-5">
                  <img
                    src={msg.senderAvatar}
                    alt="You"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          ))}
          
          {/* Invisible element to scroll to */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Spacer for input bar */}
      <div className="h-20 flex-shrink-0" />

      {/* Input Bar - Fixed above bottom nav */}
      <div 
        className={`fixed bottom-20 left-0 right-0 max-w-md mx-auto px-4 py-3 border-t border-border bg-white transition-all ${
          isKeyboardVisible ? 'shadow-lg' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <ImageIcon className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Smile className="w-5 h-5 text-muted-foreground" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Message the group..."
            className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/20"
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className={`p-2.5 rounded-full transition-all ${
              message.trim()
                ? 'bg-[#6B9D96] text-white hover:bg-[#7FCCC1] shadow-sm'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Participants Drawer */}
      <Sheet open={showParticipants} onOpenChange={setShowParticipants}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          <SheetTitle className="sr-only">Participants</SheetTitle>
          <SheetDescription className="sr-only">
            View all event participants
          </SheetDescription>
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 border-b border-border">
              <h3 className="text-lg">Participants</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {event.attendees.length} {event.attendees.length === 1 ? 'person' : 'people'} attending
              </p>
            </div>

            {/* Host Section */}
            <div className="px-6 py-4 border-b border-border">
              <div className="text-xs text-muted-foreground mb-3">HOST</div>
              <button
                onClick={(e) => handleProfileClick(event.host, e)}
                className="flex items-center gap-3 hover:bg-secondary rounded-lg p-2 -ml-2 w-full transition-colors"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    src={event.host.avatar}
                    alt={event.host.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm">{event.host.name}</div>
                  <div className="text-xs text-muted-foreground">Event Host</div>
                </div>
              </button>
            </div>

            {/* Co-hosts Section */}
            {event.cohosts && event.cohosts.length > 0 && (
              <div className="px-6 py-4 border-b border-border">
                <div className="text-xs text-muted-foreground mb-3">CO-HOSTS</div>
                <div className="space-y-1">
                  {event.cohosts.map((cohost, index) => (
                    <button
                      key={index}
                      onClick={(e) => handleProfileClick(cohost, e)}
                      className="flex items-center gap-3 hover:bg-secondary rounded-lg p-2 -ml-2 w-full transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                        <img
                          src={cohost.avatar}
                          alt={cohost.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-sm">{cohost.name}</div>
                        <div className="text-xs text-muted-foreground">Co-host</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Attendees Section */}
            <div className="flex-1 overflow-y-auto scrollbar-hide px-6 py-4">
              <div className="text-xs text-muted-foreground mb-3">ATTENDEES</div>
              <div className="space-y-1">
                {event.attendees.map((attendee, index) => (
                  <button
                    key={index}
                    onClick={(e) => handleProfileClick(attendee, e)}
                    className="flex items-center gap-3 hover:bg-secondary rounded-lg p-2 -ml-2 w-full transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={attendee.avatar}
                        alt={attendee.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm">{attendee.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-4 border-t border-border space-y-2">
              <button
                onClick={() => {
                  toast.success('Invite feature coming soon!');
                }}
                className="w-full py-3 bg-[#6B9D96] text-white rounded-xl hover:bg-[#7FCCC1] transition-colors"
              >
                Invite More
              </button>
              <button
                onClick={() => setShowParticipants(false)}
                className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

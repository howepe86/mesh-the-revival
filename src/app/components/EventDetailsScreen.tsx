import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Clock,
  Share2,
  Copy,
  Wallet,
  MoreVertical,
  MessageCircle,
  Edit,
  Flag,
  LogOut,
  ExternalLink,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Event } from './EventCard';
import { ThemeChip, StatusPill, AvatarStack, EventInfoRow, EVENT_THEMES } from './EventComponents';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { mockGroups } from '../data/mockGroups';

interface EventDetailsScreenProps {
  event: Event;
  onBack: () => void;
  onRSVP?: () => void;
  onEdit?: () => void;
  onManageGuests?: () => void;
  onChat?: () => void;
  isHosting?: boolean;
  userRSVP?: 'going' | 'maybe' | 'not-going' | null;
  onUpdateRSVP?: (response: 'going' | 'maybe' | 'not-going') => void;
}

export function EventDetailsScreen({
  event,
  onBack,
  onRSVP,
  onEdit,
  onManageGuests,
  onChat,
  isHosting = false,
  userRSVP = null,
  onUpdateRSVP,
}: EventDetailsScreenProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showHostsModal, setShowHostsModal] = useState(false);
  const [selectedHost, setSelectedHost] = useState<ProfileData | null>(null);
  const [showAllGuests, setShowAllGuests] = useState(false);
  const theme = EVENT_THEMES.find((t) => t.id === event.theme) || EVENT_THEMES[0];
  const allHosts = [event.host, ...(event.cohosts || [])];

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

  // Get guests from other groups
  const getGuestsFromGroups = () => {
    const allProfiles: Array<{ name: string; avatar: string; status: 'going' | 'maybe' }> = [];
    
    // Get profiles from different groups
    mockGroups.slice(0, 4).forEach((group, groupIdx) => {
      group.profiles.slice(0, 3).forEach((profile, profileIdx) => {
        allProfiles.push({
          name: profile.name,
          avatar: profile.images[0],
          status: (groupIdx + profileIdx) % 3 === 0 ? 'maybe' : 'going',
        });
      });
    });
    
    return {
      going: allProfiles.filter(p => p.status === 'going'),
      maybe: allProfiles.filter(p => p.status === 'maybe'),
    };
  };

  const guests = getGuestsFromGroups();

  // Mock chat messages
  const recentMessages = [
    {
      user: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      message: 'Looking forward to this! Should we carpool?',
      time: '2h ago',
    },
    {
      user: 'Mike Torres',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      message: 'I can drive! Have room for 3 more',
      time: '1h ago',
    },
  ];

  const handleShare = () => {
    toast('Link copied!', {
      description: 'Event link copied to clipboard',
    });
  };

  const handleAddToCalendar = () => {
    toast('Added to calendar', {
      description: 'Event has been added to your calendar',
    });
  };

  const handleCopyLink = () => {
    toast('Link copied!', {
      description: 'Event link copied to clipboard',
    });
  };

  const formatEventDate = (date: string, time: string) => {
    // Parse the date (e.g., "Oct 22") and add current year
    const currentYear = new Date().getFullYear();
    const dateObj = new Date(`${date}, ${currentYear} ${time}`);
    
    // Format as "Day of Week, Month Day at Time"
    const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
    const monthDay = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    
    return `${dayOfWeek}, ${monthDay} at ${time}`;
  };

  return (
    <div className="fixed inset-x-0 top-0 bottom-16 bg-white z-50 flex flex-col">
      {/* Fixed Navigation */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
              <MoreVertical className="w-5 h-5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share Event
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleCopyLink}>
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </DropdownMenuItem>
            {isHosting ? (
              <>
                <DropdownMenuItem onClick={onEdit}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Event
                </DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuItem>
                  <Flag className="w-4 h-4 mr-2" />
                  Report Event
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Leave Event
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
        {/* Cover Image - Scrollable */}
        <div
          className="h-64 w-full"
          style={{
            backgroundColor: event.coverImage ? 'transparent' : theme.color,
            backgroundImage: event.coverImage ? `url(${event.coverImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="px-4 py-4 space-y-6">
          {/* Title */}
          <div>
            <div className="mb-4">
              <h1 className="text-3xl">{event.title}</h1>
            </div>
            
            {/* Date */}
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">{formatEventDate(event.date, event.time)}</span>
            </div>

            {/* Hosts - Stacked */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-3">Hosted by</p>
              <div className="space-y-2">
                {allHosts.map((host, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const profile = findProfileByName(host.name);
                      if (profile) {
                        setSelectedHost(profile);
                      }
                    }}
                    className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors w-full text-left"
                  >
                    <img
                      src={host.avatar}
                      alt={host.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="text-sm">{host.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm">{event.location}</p>
                <p className="text-xs mt-0.5">{event.distance} away</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Description */}
          {event.description && (
            <>
              <div>
                <h2 className="text-2xl mb-3">Description</h2>
                <p className={`text-sm text-muted-foreground ${!showFullDescription ? 'line-clamp-4' : ''}`}>
                  {event.description}
                </p>
                {event.description.length > 150 && (
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="text-sm text-[#6B9D96] mt-2"
                  >
                    {showFullDescription ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>
              <Separator />
            </>
          )}

          {/* Guest List - Only show if user has RSVP'd */}
          {userRSVP && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-2xl mb-1">Guest List</h2>
                  <p className="text-sm text-muted-foreground">
                    {guests.going.length} Going{guests.maybe.length > 0 ? ` · ${guests.maybe.length} Maybe` : ''}
                  </p>
                </div>
                <button 
                  onClick={() => setShowAllGuests(true)}
                  className="px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors text-sm"
                >
                  View all
                </button>
              </div>

              <div className="flex items-center gap-0 mt-4">
                {[...guests.going.slice(0, 6), ...guests.maybe.slice(0, Math.max(0, 6 - guests.going.length))].map((guest, idx) => (
                  <div
                    key={idx}
                    className="w-12 h-12 rounded-full overflow-hidden border-2 border-white -ml-2 first:ml-0"
                    style={{ zIndex: 10 - idx }}
                  >
                    <img
                      src={guest.avatar}
                      alt={guest.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                {(guests.going.length + guests.maybe.length) > 6 && (
                  <div
                    className="w-12 h-12 rounded-full bg-gray-100 border-2 border-white -ml-2 flex items-center justify-center"
                    style={{ zIndex: 3 }}
                  >
                    <span className="text-sm text-gray-600">+{guests.going.length + guests.maybe.length - 6}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <Separator />

          {/* Event Chat */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3>Event Chat</h3>
            </div>
            <div className="space-y-3 bg-gray-50 rounded-lg p-4">
              {recentMessages.map((msg, i) => (
                <div key={i} className="flex items-start gap-3">
                  <img src={msg.avatar} alt={msg.user} className="w-8 h-8 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm truncate">{msg.user}</p>
                      <span className="text-xs text-muted-foreground">{msg.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button onClick={onChat} variant="outline" className="w-full mt-3" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Open Chat
            </Button>
          </div>

          {/* Privacy Label */}
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground">🔒 Private • Only invitees can view</p>
          </div>
        </div>
      </div>

      {/* Fixed Bottom RSVP Buttons */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
        {isHosting ? (
          <div className="flex gap-3">
            <Button onClick={onEdit} variant="outline" className="flex-1">
              <Edit className="w-4 h-4 mr-2" />
              Edit Event
            </Button>
            <Button onClick={onManageGuests} className="flex-1 bg-[#6B9D96] hover:bg-[#5A8C85]">
              Manage Guests
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex gap-3">
              <button
                onClick={() => onUpdateRSVP?.('going')}
                className={`flex-1 py-3 rounded-full transition-all text-center ${
                  userRSVP === 'going'
                    ? 'bg-[#6B9D96] text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-[#6B9D96] hover:text-white'
                }`}
              >
                Going
              </button>
              <button
                onClick={() => onUpdateRSVP?.('maybe')}
                className={`flex-1 py-3 rounded-full transition-all text-center ${
                  userRSVP === 'maybe'
                    ? 'bg-[#6B9D96] text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-[#6B9D96] hover:text-white'
                }`}
              >
                Maybe
              </button>
              <button
                onClick={() => onUpdateRSVP?.('not-going')}
                className={`flex-1 py-3 rounded-full transition-all text-center ${
                  userRSVP === 'not-going'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-red-500 hover:text-white'
                }`}
              >
                Can't Go
              </button>
            </div>
            {userRSVP && userRSVP !== 'not-going' && (
              <Button onClick={onChat} variant="outline" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Open Event Chat
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Hosts Modal */}
      <AnimatePresence>
        {showHostsModal && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowHostsModal(false)}
            />
            
            {/* Modal Content */}
            <motion.div
              className="fixed inset-0 z-[61] flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowHostsModal(false)}
            >
              <motion.div
                className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-lg" style={{ color: '#111111' }}>
                    {allHosts.length > 1 ? 'Hosts' : 'Host'}
                  </h3>
                  <button
                    onClick={() => setShowHostsModal(false)}
                    className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                
                {/* Hosts List */}
                <div className="px-6 py-4 max-h-96 overflow-y-auto">
                  <div className="space-y-3">
                    {allHosts.map((host, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowHostsModal(false);
                          const profile = findProfileByName(host.name);
                          if (profile) {
                            setSelectedHost(profile);
                          }
                        }}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors w-full text-left"
                      >
                        <img
                          src={host.avatar}
                          alt={host.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                        />
                        <span className="text-sm" style={{ color: '#374151' }}>
                          {host.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* All Guests Modal */}
      <AnimatePresence>
        {showAllGuests && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowAllGuests(false)}
            />
            
            {/* Modal Content */}
            <motion.div
              className="fixed inset-0 z-[61] flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowAllGuests(false)}
            >
              <motion.div
                className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg" style={{ color: '#111111' }}>All Guests</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {guests.going.length} Going · {guests.maybe.length} Maybe
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAllGuests(false)}
                    className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
                
                {/* Guest List */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  {/* Going */}
                  <div className="mb-6">
                    <h4 className="text-sm text-muted-foreground mb-3">Going ({guests.going.length})</h4>
                    <div className="space-y-2">
                      {guests.going.map((guest, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <img
                            src={guest.avatar}
                            alt={guest.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <p className="text-sm" style={{ color: '#374151' }}>{guest.name}</p>
                          </div>
                          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                            Going
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Maybe */}
                  {guests.maybe.length > 0 && (
                    <div>
                      <h4 className="text-sm text-muted-foreground mb-3">Maybe ({guests.maybe.length})</h4>
                      <div className="space-y-2">
                        {guests.maybe.map((guest, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <img
                              src={guest.avatar}
                              alt={guest.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <p className="text-sm" style={{ color: '#374151' }}>{guest.name}</p>
                            </div>
                            <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">
                              Maybe
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Profile Detail View */}
      {selectedHost && (
        <ProfileDetailView
          profile={selectedHost}
          cardRect={null}
          onBack={() => setSelectedHost(null)}
        />
      )}
    </div>
  );
}

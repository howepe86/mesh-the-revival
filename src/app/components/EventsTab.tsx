import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { EventCard, Event } from './EventCard';
import { EventDetailsScreen } from './EventDetailsScreen';
import { EventChatScreen } from './EventChatScreen';
import { CreateEventFlow } from './CreateEventFlow';
import { RSVPModal } from './RSVPModal';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { mockEvents, mockHostingEvents } from '../data/events';
import { mockGroups } from '../data/mockGroups';
import { toast } from 'sonner@2.0.3';

type ViewMode = 'Invited' | 'MyEvents';

export function EventsTab() {
  const [currentView, setCurrentView] = useState<ViewMode>('Invited');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showCreateFlow, setShowCreateFlow] = useState(false);
  const [showRSVPModal, setShowRSVPModal] = useState(false);
  const [rsvpEvent, setRSVPEvent] = useState<Event | null>(null);
  const [selectedHostProfile, setSelectedHostProfile] = useState<ProfileData | null>(null);
  const [showEventChat, setShowEventChat] = useState(false);
  const [chatEvent, setChatEvent] = useState<Event | null>(null);
  
  // Persistent RSVP status for all events
  const [eventRSVPs, setEventRSVPs] = useState<Record<string, 'going' | 'maybe' | 'not-going'>>({});

  // Mock data
  const invitedEvents = mockEvents;
  const myEvents = mockHostingEvents;

  const handleRSVP = (event: Event) => {
    setRSVPEvent(event);
    setShowRSVPModal(true);
  };

  const handleRSVPConfirm = (response: 'going' | 'maybe' | 'not-going', note?: string) => {
    const messages = {
      going: `You're in! See you at ${rsvpEvent?.title}`,
      maybe: 'Marked as maybe. Update anytime!',
      'not-going': 'RSVP updated. Hope to see you next time!',
    };
    
    // Store the RSVP status
    if (rsvpEvent) {
      setEventRSVPs(prev => ({
        ...prev,
        [rsvpEvent.id]: response,
      }));
    }
    
    toast('RSVP Confirmed! 🎉', {
      description: messages[response],
    });
  };
  
  const handleUpdateRSVP = (eventId: string, response: 'going' | 'maybe' | 'not-going') => {
    setEventRSVPs(prev => ({
      ...prev,
      [eventId]: response,
    }));
  };

  const handleShare = (event: Event) => {
    toast('Link copied!', {
      description: 'Event link copied to clipboard',
    });
  };

  const handleCreateEvent = (eventId: string) => {
    setCurrentView('MyEvents');
    toast('Event Created! 🎉', {
      description: 'Your event is live and ready to share',
    });
  };

  const handleHostClick = (host: { name: string; avatar: string }) => {
    // Find the profile data from mockGroups
    const allProfiles = mockGroups.flatMap(group => group.profiles);
    const profile = allProfiles.find(p => p.name === host.name);
    
    if (profile) {
      setSelectedHostProfile(profile);
    }
  };

  // If viewing event chat
  if (showEventChat && chatEvent) {
    return (
      <EventChatScreen
        event={chatEvent}
        onBack={() => {
          setShowEventChat(false);
          setChatEvent(null);
        }}
        onEventDetails={() => {
          setShowEventChat(false);
          setSelectedEvent(chatEvent);
          setChatEvent(null);
        }}
      />
    );
  }

  // If viewing host profile
  if (selectedHostProfile) {
    return (
      <ProfileDetailView
        profile={selectedHostProfile}
        onBack={() => setSelectedHostProfile(null)}
      />
    );
  }

  // If viewing event details
  if (selectedEvent) {
    return (
      <EventDetailsScreen
        event={selectedEvent}
        onBack={() => setSelectedEvent(null)}
        onRSVP={() => handleRSVP(selectedEvent)}
        onEdit={() => {
          setShowCreateFlow(true);
          setSelectedEvent(null);
        }}
        onManageGuests={() => {
          toast('Manage Guests', {
            description: 'Opening guest management...',
          });
        }}
        onChat={() => {
          setChatEvent(selectedEvent);
          setShowEventChat(true);
          setSelectedEvent(null);
        }}
        isHosting={currentView === 'MyEvents'}
        userRSVP={eventRSVPs[selectedEvent.id] || null}
        onUpdateRSVP={(response) => handleUpdateRSVP(selectedEvent.id, response)}
      />
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-border">
        {/* Segmented Control */}
        <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
          <button
            onClick={() => setCurrentView('Invited')}
            className={`flex-1 py-2 rounded-md transition-all text-center ${
              currentView === 'Invited'
                ? 'bg-white text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Invited
          </button>
          <button
            onClick={() => setCurrentView('MyEvents')}
            className={`flex-1 py-2 rounded-md transition-all text-center ${
              currentView === 'MyEvents'
                ? 'bg-white text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            My Events
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-32 scrollbar-hide">
        {/* Invited View */}
        {currentView === 'Invited' && (
          <div className="px-4 py-4">
            {invitedEvents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  📅
                </div>
                <h3 className="mb-2">No invites yet</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  When friends invite you to events, they'll appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {invitedEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    variant="invited"
                    onClick={() => setSelectedEvent(event)}
                    onRSVP={() => handleRSVP(event)}
                    onShare={() => handleShare(event)}
                    onHostClick={handleHostClick}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Events View */}
        {currentView === 'MyEvents' && (
          <div className="px-4 py-4">
            {myEvents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  🎉
                </div>
                <h3 className="mb-2">No events yet</h3>
                <p className="text-sm text-muted-foreground max-w-sm mb-6">
                  Create your first event and invite your friends
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {myEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    variant="hosting"
                    onClick={() => setSelectedEvent(event)}
                    onEdit={() => {
                      setShowCreateFlow(true);
                    }}
                    onManageGuests={() => {
                      toast('Manage Guests', {
                        description: 'Opening guest management...',
                      });
                    }}
                    onShare={() => handleShare(event)}
                    onHostClick={handleHostClick}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCreateFlow(true)}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-[#6B9D96] text-white shadow-[0_8px_16px_rgba(0,0,0,0.25)] hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center hover:bg-[#5A8C85] transition-all z-40"
      >
        <Plus className="w-6 h-6 drop-shadow-md" />
      </button>

      {/* Create Event Flow */}
      <CreateEventFlow
        isOpen={showCreateFlow}
        onClose={() => setShowCreateFlow(false)}
        onSuccess={handleCreateEvent}
      />

      {/* RSVP Modal */}
      {rsvpEvent && (
        <RSVPModal
          isOpen={showRSVPModal}
          onClose={() => setShowRSVPModal(false)}
          onConfirm={handleRSVPConfirm}
          eventTitle={rsvpEvent.title}
        />
      )}
    </div>
  );
}

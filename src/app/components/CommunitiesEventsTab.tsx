import { useState } from 'react';
import { Search, Plus, Calendar, Users } from 'lucide-react';
import { EventCard } from './EventCard';
import { CommunityCard } from './CommunityCard';
import { EventDetailsScreen } from './EventDetailsScreen';
import { CommunityDetailScreen } from './CommunityDetailScreen';
import { mockEvents } from '../data/events';
import { mockCommunities } from '../data/communities';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { CreateEventFlow } from './CreateEventFlow';

type View = 'discover' | 'my-events' | 'my-communities';
type DetailView = 'none' | 'event' | 'community' | 'create-event';

export function CommunitiesEventsTab() {
  const [currentView, setCurrentView] = useState<View>('discover');
  const [detailView, setDetailView] = useState<DetailView>('none');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [showCreateSheet, setShowCreateSheet] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on current view
  const myEvents = mockEvents.filter(e => e.rsvpStatus === 'going' || e.isHost);
  const myCommunities = mockCommunities.filter(c => c.isJoined);

  // Combined feed for discover view
  const discoverFeed = [
    ...mockEvents.map(e => ({ type: 'event' as const, data: e, id: e.id })),
    ...mockCommunities.map(c => ({ type: 'community' as const, data: c, id: c.id })),
  ].sort(() => Math.random() - 0.5); // Shuffle for mixed feed

  const handleEventPress = (eventId: string) => {
    setSelectedEventId(eventId);
    setDetailView('event');
  };

  const handleCommunityPress = (communityId: string) => {
    setSelectedCommunityId(communityId);
    setDetailView('community');
  };

  const handleCreateEvent = () => {
    setShowCreateSheet(false);
    setDetailView('create-event');
  };

  const handleCreateCommunity = () => {
    setShowCreateSheet(false);
    // TODO: Implement create community flow
    console.log('Create community');
  };

  const selectedEvent = mockEvents.find(e => e.id === selectedEventId);
  const selectedCommunity = mockCommunities.find(c => c.id === selectedCommunityId);

  // Show detail views
  if (detailView === 'event' && selectedEvent) {
    return (
      <EventDetailsScreen
        event={selectedEvent}
        onBack={() => setDetailView('none')}
        onRSVP={() => {}}
      />
    );
  }

  if (detailView === 'community' && selectedCommunity) {
    return (
      <CommunityDetailScreen
        community={selectedCommunity}
        onBack={() => setDetailView('none')}
        onEventPress={handleEventPress}
      />
    );
  }

  if (detailView === 'create-event') {
    return (
      <CreateEventFlow onBack={() => setDetailView('none')} />
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-[#EDEDED] bg-white flex-shrink-0">
        <h1 className="mb-4">Communities & Events</h1>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search events or communities…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-secondary rounded-full focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/20"
          />
        </div>

        {/* Segmented Control */}
        <div className="flex bg-secondary rounded-full p-1">
          <button
            onClick={() => setCurrentView('discover')}
            className={`flex-1 py-2 rounded-full text-sm transition-all text-center ${
              currentView === 'discover'
                ? 'bg-white shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Discover
          </button>
          <button
            onClick={() => setCurrentView('my-events')}
            className={`flex-1 py-2 rounded-full text-sm transition-all text-center ${
              currentView === 'my-events'
                ? 'bg-white shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            My Events
          </button>
          <button
            onClick={() => setCurrentView('my-communities')}
            className={`flex-1 py-2 rounded-full text-sm transition-all text-center ${
              currentView === 'my-communities'
                ? 'bg-white shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            My Communities
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 pb-24">
        {/* Discover Feed */}
        {currentView === 'discover' && (
          <div className="space-y-4">
            {discoverFeed.map((item) => (
              <div key={`${item.type}-${item.id}`}>
                {item.type === 'event' ? (
                  <EventCard
                    event={item.data}
                    onPress={() => handleEventPress(item.id)}
                  />
                ) : (
                  <CommunityCard
                    community={item.data}
                    onPress={() => handleCommunityPress(item.id)}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* My Events */}
        {currentView === 'my-events' && (
          <div className="space-y-4">
            {myEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
                <p className="text-muted-foreground">No events yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  RSVP to events or create your own
                </p>
              </div>
            ) : (
              myEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onPress={() => handleEventPress(event.id)}
                />
              ))
            )}
          </div>
        )}

        {/* My Communities */}
        {currentView === 'my-communities' && (
          <div className="space-y-4">
            {myCommunities.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
                <p className="text-muted-foreground">No communities yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Join communities to connect with like-minded people
                </p>
              </div>
            ) : (
              myCommunities.map((community) => (
                <CommunityCard
                  key={community.id}
                  community={community}
                  onPress={() => handleCommunityPress(community.id)}
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <Sheet open={showCreateSheet} onOpenChange={setShowCreateSheet}>
        <SheetTrigger asChild>
          <button className="fixed bottom-28 right-6 w-16 h-16 rounded-full bg-[#6B9D96] shadow-[0_4px_16px_rgba(107,157,150,0.4)] flex items-center justify-center hover:bg-[#7FCCC1] active:scale-95 transition-all z-40">
            <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
          </button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-auto rounded-t-3xl">
          <SheetTitle className="sr-only">Create</SheetTitle>
          <SheetDescription className="sr-only">
            Choose what you'd like to create
          </SheetDescription>
          <div className="py-4 pb-8">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <h2 className="text-center mb-6">Create</h2>
            <div className="space-y-3 px-4">
              <button
                onClick={handleCreateEvent}
                className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-4 flex items-center gap-4 hover:bg-[#5A8C85] transition-colors"
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-lg">Create Event</p>
                  <p className="text-sm text-white/80">Plan a gathering or activity</p>
                </div>
              </button>
              <button
                onClick={handleCreateCommunity}
                className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-4 flex items-center gap-4 hover:bg-[#5A8C85] transition-colors"
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-lg">Create Community</p>
                  <p className="text-sm text-white/80">Start a group around shared interests</p>
                </div>
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

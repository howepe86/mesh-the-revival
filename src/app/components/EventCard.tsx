import React, { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, MessageCircle, Edit, Share2, MoreVertical, X } from 'lucide-react';
import { ThemeChip, StatusPill, AvatarStack, EVENT_THEMES } from './EventComponents';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';

export interface Event {
  id: string;
  title: string;
  theme: string;
  coverImage?: string;
  imageUrl?: string;
  date: string;
  time: string;
  location: string;
  locationShort: string;
  distance: string;
  capacity: number;
  attending: number;
  cost: number;
  host: {
    name: string;
    avatar: string;
  };
  cohosts?: { name: string; avatar: string }[];
  attendees?: { name: string; avatar: string }[];
  status?: 'rsvp-needed' | 'going' | 'maybe' | 'waitlist' | 'full' | 'closed' | 'not-going' | 'invite-only';
  rsvpStatus?: 'going' | 'maybe' | 'not-going';
  rsvpDeadline?: string;
  description?: string;
  isHosting?: boolean;
  isHost?: boolean;
  stats?: {
    rsvps: number;
    waitlist: number;
    invitesSent: number;
  };
}

interface EventCardProps {
  event: Event;
  variant?: 'default' | 'compact' | 'hosting' | 'invited';
  onClick?: () => void;
  onPress?: () => void;
  onRSVP?: () => void;
  onShare?: () => void;
  onEdit?: () => void;
  onManageGuests?: () => void;
  onChat?: () => void;
  onHostClick?: (host: { name: string; avatar: string }) => void;
}

export function EventCard({
  event,
  variant = 'default',
  onClick,
  onPress,
  onRSVP,
  onShare,
  onEdit,
  onManageGuests,
  onChat,
  onHostClick,
}: EventCardProps) {
  const theme = EVENT_THEMES.find((t) => t.id === event.theme) || EVENT_THEMES[0];
  const allHosts = [event.host, ...(event.cohosts || [])];
  const displayAvatars = event.attendees && event.attendees.length > 0 ? event.attendees : allHosts;
  const [showHostsModal, setShowHostsModal] = useState(false);
  
  // Use onPress if provided, otherwise fallback to onClick
  const handleClick = onPress || onClick;

  const handleHostsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowHostsModal(true);
  };

  const renderHostsModal = () => (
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
                        onHostClick?.(host);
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
  );

  if (variant === 'invited') {
    return (
      <>
        <div
          onClick={handleClick}
          className="bg-white rounded-xl border border-border overflow-hidden active:bg-gray-50 transition-colors cursor-pointer"
        >
          {/* Cover Image */}
          <div
            className="h-40 w-full relative"
            style={{
              backgroundColor: event.coverImage ? 'transparent' : theme.color,
              backgroundImage: event.coverImage ? `url(${event.coverImage})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          <div className="p-4">
            {/* Title */}
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="flex-1 line-clamp-1">{event.title}</h3>
            </div>

            {/* Host */}
            <button
              onClick={handleHostsClick}
              className="flex items-center gap-2 mb-3 hover:opacity-80 transition-opacity"
            >
              <img
                src={event.host.avatar}
                alt={event.host.name}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="text-sm text-muted-foreground">
                Hosted by {event.host.name}
              </span>
            </button>

            {/* Key Details */}
            <div className="space-y-2 text-sm mb-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{event.date} • {event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{event.locationShort}</span>
              </div>
            </div>

            {/* People Going */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
              <AvatarStack avatars={displayAvatars} max={5} size="sm" />
              <span className="text-xs text-muted-foreground">
                {event.attending} going
              </span>
            </div>

            {/* RSVP Button */}
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onRSVP?.();
              }}
              className="w-full bg-[#6B9D96] hover:bg-[#5A8C85]"
              size="sm"
            >
              RSVP
            </Button>
          </div>
        </div>
        {renderHostsModal()}
      </>
    );
  }

  if (variant === 'compact') {
    return (
      <>
        <div
          onClick={handleClick}
          className="bg-white rounded-xl border border-border overflow-hidden active:bg-gray-50 transition-colors cursor-pointer"
        >
        {/* Cover Image */}
        <div
          className="h-32 w-full"
          style={{
            backgroundColor: event.coverImage ? 'transparent' : theme.color,
            backgroundImage: event.coverImage ? `url(${event.coverImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div className="p-4">
          {/* Title */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="flex-1 line-clamp-1">{event.title}</h3>
            {event.status && <StatusPill status={event.status} size="sm" />}
          </div>

          {/* Host */}
          <button
            onClick={handleHostsClick}
            className="flex items-center gap-2 mb-3 hover:opacity-80 transition-opacity"
          >
            <AvatarStack avatars={allHosts} max={3} size="sm" />
            <span className="text-xs text-muted-foreground">
              Hosted by {event.host.name}
            </span>
          </button>

          {/* Key Details */}
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span className="truncate">{event.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span className="truncate">{event.locationShort}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>
                {event.attending}/{event.capacity}
              </span>
            </div>
            {event.cost > 0 && (
              <div className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" />
                <span>${event.cost}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {event.status === 'rsvp-needed' && (
            <div className="flex gap-2">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onRSVP?.();
                }}
                className="flex-1 bg-[#6B9D96] hover:bg-[#5A8C85]"
                size="sm"
              >
                RSVP
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onShare?.();
                }}
                variant="outline"
                size="sm"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          )}

          {event.status === 'going' && (
            <div className="flex gap-2">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onClick?.();
                }}
                variant="outline"
                className="flex-1"
                size="sm"
              >
                View Details
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onChat?.();
                }}
                variant="outline"
                size="sm"
              >
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          )}

          {event.status === 'waitlist' && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onRSVP?.();
              }}
              variant="outline"
              className="w-full"
              size="sm"
            >
              Join Waitlist
            </Button>
          )}
        </div>
        </div>
        {renderHostsModal()}
      </>
    );
  }

  if (variant === 'hosting') {
    return (
      <>
        <div
          onClick={handleClick}
          className="bg-white rounded-xl border border-border overflow-hidden active:bg-gray-50 transition-colors cursor-pointer"
        >
        {/* Cover Image */}
        <div
          className="h-40 w-full relative"
          style={{
            backgroundColor: event.coverImage ? 'transparent' : theme.color,
            backgroundImage: event.coverImage ? `url(${event.coverImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle more options
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4">
          {/* Title */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="flex-1 line-clamp-1">{event.title}</h3>
            {event.status && <StatusPill status={event.status} size="sm" />}
          </div>

          {/* Key Details */}
          <div className="space-y-2 text-sm mb-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{event.date} • {event.time}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{event.locationShort} • {event.distance}</span>
            </div>
          </div>

          {/* Host Stats */}
          {event.stats && (
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 pb-3 border-b border-border">
              <div>
                <span className="text-foreground">{event.stats.rsvps}</span> RSVPs
              </div>
              <div>
                <span className="text-foreground">{event.stats.waitlist}</span> Waitlist
              </div>
              <div>
                <span className="text-foreground">{event.stats.invitesSent}</span> Invited
              </div>
            </div>
          )}

          {/* Host Actions */}
          <div className="flex gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.();
              }}
              variant="outline"
              className="flex-1"
              size="sm"
            >
              <Edit className="w-4 h-4 mr-1.5" />
              Edit
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onManageGuests?.();
              }}
              variant="outline"
              className="flex-1"
              size="sm"
            >
              <Users className="w-4 h-4 mr-1.5" />
              Guests
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onShare?.();
              }}
              variant="outline"
              size="sm"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        </div>
        {renderHostsModal()}
      </>
    );
  }

  // Default variant
  return (
    <>
      <div
        onClick={handleClick}
        className="bg-white rounded-xl border border-border overflow-hidden active:bg-gray-50 transition-colors cursor-pointer"
      >
      {/* Cover Image */}
      <div
        className="h-48 w-full"
        style={{
          backgroundColor: event.coverImage ? 'transparent' : theme.color,
          backgroundImage: event.coverImage ? `url(${event.coverImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="p-4">
        {/* Title */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="flex-1">{event.title}</h3>
          {event.status && <StatusPill status={event.status} size="sm" />}
        </div>

        {/* Host */}
        <button
          onClick={handleHostsClick}
          className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
        >
          <AvatarStack avatars={allHosts} max={4} size="md" />
          <span className="text-sm text-muted-foreground">
            Hosted by {event.host.name}
            {event.cohosts && event.cohosts.length > 0 && ` +${event.cohosts.length}`}
          </span>
        </button>

        {/* Key Details */}
        <div className="space-y-2 text-sm mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{event.date} • {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{event.locationShort} • {event.distance}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>
                {event.attending}/{event.capacity}
              </span>
            </div>
            {event.cost > 0 && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                <span>${event.cost}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {event.status === 'rsvp-needed' && (
          <div className="flex gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onRSVP?.();
              }}
              className="flex-1 bg-[#6B9D96] hover:bg-[#5A8C85]"
            >
              RSVP
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onShare?.();
              }}
              variant="outline"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        )}

        {event.status === 'going' && (
          <div className="flex gap-2">
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onClick?.();
              }}
              variant="outline"
              className="flex-1"
            >
              View Details
            </Button>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onChat?.();
              }}
              variant="outline"
            >
              <MessageCircle className="w-4 h-4" />
            </Button>
          </div>
        )}

        {event.status === 'waitlist' && (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onRSVP?.();
            }}
            variant="outline"
            className="w-full"
          >
            Join Waitlist
          </Button>
        )}
      </div>
      </div>
      {renderHostsModal()}
    </>
  );
}

import React, { useState } from 'react';
import { ArrowLeft, X, Calendar, MapPin, Users, DollarSign, Upload, Plus, Minus, Check } from 'lucide-react';
import { ThemeChip, AvatarStack, EVENT_THEMES } from './EventComponents';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface CreateEventFlowProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSuccess?: (eventId: string) => void;
  onBack?: () => void; // For full-screen mode
}

const PRESET_COVER_IMAGES = [
  'https://images.unsplash.com/photo-1758810409666-b091b8682bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGNlbGVicmF0aW9uJTIwZXZlbnR8ZW58MXx8fHwxNzYwODc0MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1669994536655-99aa7207ac69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5uZXIlMjB0YWJsZSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzYwOTExMTg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1758275557588-12e336174500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGljbmljJTIwZ2F0aGVyaW5nfGVufDF8fHx8MTc2MDkxMTE4OXww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1689793354800-de168c0a4c9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwbXVzaWMlMjBuaWdodGxpZmV8ZW58MXx8fHwxNzYwOTExMTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1607629002128-f02ef793480d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBhY3Rpdml0eSUyMGdhbWV8ZW58MXx8fHwxNzYwOTExMTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
];

export function CreateEventFlow({ isOpen, onClose, onSuccess, onBack }: CreateEventFlowProps) {
  const isFullScreen = !isOpen && onBack; // Full screen mode when onBack is provided
  const [step, setStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Form state
  const [eventName, setEventName] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(EVENT_THEMES[0].id);
  const [coverImage, setCoverImage] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [hideAddress, setHideAddress] = useState(true);
  const [cohosts, setCohosts] = useState<any[]>([]);
  const [allowGuestInvites, setAllowGuestInvites] = useState(false);
  const [invitees, setInvitees] = useState<any[]>([]);
  const [capacity, setCapacity] = useState(20);
  const [useWaitlist, setUseWaitlist] = useState(true);
  const [cost, setCost] = useState(0);
  const [rsvpDeadline, setRsvpDeadline] = useState('');
  const [visibility, setVisibility] = useState<'private' | 'invite-only' | 'friends-of-guests'>('invite-only');
  const [rsvpOptions, setRsvpOptions] = useState({
    going: true,
    maybe: true,
    notGoing: true,
  });

  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Create event
      handleCreateEvent();
    }
  };

  const handleBackStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleCreateEvent = () => {
    // In a real app, this would call an API
    setShowSuccessModal(true);
    toast('Event Created 🎉', {
      description: 'Your event has been created successfully!',
    });
  };

  const handleSuccess = () => {
    setShowSuccessModal(false);
    if (onClose) onClose();
    if (onBack) onBack();
    if (onSuccess) onSuccess('new-event-id');
    // Reset form
    setStep(1);
    setEventName('');
    setDescription('');
  };

  const canContinue = () => {
    switch (step) {
      case 1:
        return eventName.trim().length > 0;
      case 2:
        return date && startTime && location.trim().length > 0;
      case 3:
        return true; // Optional step
      case 4:
        return capacity > 0;
      default:
        return false;
    }
  };

  const handleCloseOrBack = () => {
    if (onClose) onClose();
    if (onBack) onBack();
  };

  const formContent = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          {step > 1 && (
            <button onClick={handleBackStep} className="p-1 -ml-1">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {isFullScreen && step === 1 && (
            <button onClick={handleCloseOrBack} className="p-1 -ml-1">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h2 className="text-lg">Create Event</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Step {step} of {totalSteps}
            </p>
          </div>
        </div>
        {!isFullScreen && (
          <button onClick={handleCloseOrBack} className="p-1">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-gray-100 flex-shrink-0">
        <div
          className="h-full bg-[#6B9D96] transition-all duration-300"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 pb-8 scrollbar-hide">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label>Event Name *</Label>
              <Input
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="e.g., Rooftop Sunset Drinks"
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Theme</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {EVENT_THEMES.map((theme) => (
                  <ThemeChip
                    key={theme.id}
                    theme={theme}
                    selected={selectedTheme === theme.id}
                    onClick={() => setSelectedTheme(theme.id)}
                  />
                ))}
              </div>
            </div>

            <div>
              <Label>Cover Image (Optional)</Label>
              <div className="mt-2">
                {/* Preset Images Grid */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {PRESET_COVER_IMAGES.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCoverImage(imgUrl)}
                      className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        coverImage === imgUrl
                          ? 'border-[#6B9D96] ring-2 ring-[#6B9D96]/20'
                          : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Preset ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {coverImage === imgUrl && (
                        <div className="absolute inset-0 bg-[#6B9D96]/20 flex items-center justify-center">
                          <Check className="w-6 h-6 text-white drop-shadow-md" />
                        </div>
                      )}
                    </button>
                  ))}
                  {/* Upload Button */}
                  <button className="aspect-video rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 hover:bg-gray-50 transition-colors">
                    <Upload className="w-5 h-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Upload</span>
                  </button>
                </div>
                {/* Selected Image Preview */}
                {coverImage && (
                  <div className="relative w-full h-40 rounded-lg overflow-hidden">
                    <img src={coverImage} alt="Selected Cover" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setCoverImage('')}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell people what to expect..."
                className="mt-1.5 resize-none h-24"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <Label>Date *</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Time *</Label>
                <Input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>End Time</Label>
                <Input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label>Location *</Label>
              <div className="relative mt-1.5">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Search for a venue or address"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
              <div>
                <p className="text-sm">Hide exact address until RSVP</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Show only neighborhood/area
                </p>
              </div>
              <Switch checked={hideAddress} onCheckedChange={setHideAddress} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <Label>Co-hosts (Optional)</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Add friends who will help manage the event
              </p>
              <button className="w-full mt-2 p-4 rounded-lg border-2 border-dashed border-border flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                <Plus className="w-4 h-4" />
                <span className="text-sm">Add Co-host</span>
              </button>
              {cohosts.length > 0 && (
                <div className="mt-3 space-y-2">
                  {cohosts.map((cohost, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                      <div className="flex items-center gap-3">
                        <img
                          src={cohost.avatar}
                          alt={cohost.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="text-sm">{cohost.name}</span>
                      </div>
                      <button className="text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
              <div>
                <p className="text-sm">Allow guests to invite others</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Guests can share the event link
                </p>
              </div>
              <Switch checked={allowGuestInvites} onCheckedChange={setAllowGuestInvites} />
            </div>

            <div>
              <Label>Invite Guests</Label>
              <button className="w-full mt-2 p-4 rounded-lg border-2 border-dashed border-border flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                <Plus className="w-4 h-4" />
                <span className="text-sm">Add Guests</span>
              </button>
              {invitees.length > 0 && (
                <p className="text-sm text-muted-foreground mt-2">{invitees.length} guests invited</p>
              )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <Label>Capacity *</Label>
              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={() => setCapacity(Math.max(1, capacity - 1))}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-gray-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <Input
                  type="number"
                  value={capacity}
                  onChange={(e) => setCapacity(parseInt(e.target.value) || 0)}
                  className="text-center"
                  min={1}
                />
                <button
                  onClick={() => setCapacity(capacity + 1)}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-gray-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
              <div>
                <p className="text-sm">Enable Waitlist</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  When capacity is reached
                </p>
              </div>
              <Switch checked={useWaitlist} onCheckedChange={setUseWaitlist} />
            </div>

            <div>
              <Label>Cost per Person</Label>
              <div className="relative mt-1.5">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="pl-10"
                  min={0}
                  step={5}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1.5">
                Leave at $0 for free events
              </p>
            </div>

            <div>
              <Label>RSVP Deadline (Optional)</Label>
              <Input
                type="datetime-local"
                value={rsvpDeadline}
                onChange={(e) => setRsvpDeadline(e.target.value)}
                className="mt-1.5"
              />
            </div>

            <div>
              <Label>Visibility</Label>
              <div className="space-y-2 mt-2">
                {[
                  {
                    value: 'invite-only' as const,
                    label: 'Invite Only',
                    description: 'Only people you invite can see and join',
                  },
                  {
                    value: 'private' as const,
                    label: 'Private Link',
                    description: 'Anyone with the link can see and join',
                  },
                  {
                    value: 'friends-of-guests' as const,
                    label: 'Friends of Guests',
                    description: 'Guests can invite their friends',
                  },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setVisibility(option.value)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      visibility === option.value
                        ? 'border-[#6B9D96] bg-[#6B9D96]/5'
                        : 'border-border hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm">{option.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{option.description}</p>
                      </div>
                      {visibility === option.value && (
                        <Check className="w-5 h-5 text-[#6B9D96]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label>RSVP Options</Label>
              <p className="text-xs text-muted-foreground mt-1 mb-2">
                Choose which RSVP options guests can select
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="text-sm">Going</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Guest will attend the event
                    </p>
                  </div>
                  <Switch
                    checked={rsvpOptions.going}
                    onCheckedChange={(checked) =>
                      setRsvpOptions({ ...rsvpOptions, going: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="text-sm">Maybe</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Guest is unsure about attending
                    </p>
                  </div>
                  <Switch
                    checked={rsvpOptions.maybe}
                    onCheckedChange={(checked) =>
                      setRsvpOptions({ ...rsvpOptions, maybe: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="text-sm">Can't Go</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Guest won't attend the event
                    </p>
                  </div>
                  <Switch
                    checked={rsvpOptions.notGoing}
                    onCheckedChange={(checked) =>
                      setRsvpOptions({ ...rsvpOptions, notGoing: checked })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-border flex gap-3 flex-shrink-0 bg-white">
        <Button variant="ghost" onClick={handleCloseOrBack} className="flex-1">
          Cancel
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canContinue()}
          className="flex-1 bg-[#6B9D96] hover:bg-[#5A8C85] text-white"
        >
          {step === totalSteps ? 'Create Event' : 'Continue'}
        </Button>
      </div>
    </>
  );

  return (
    <>
      {isFullScreen ? (
        <div className="flex flex-col h-full bg-white pb-16">
          {formContent}
        </div>
      ) : (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-lg w-full max-h-[90vh] p-0 gap-0 flex flex-col" aria-describedby={undefined}>
            <DialogHeader className="sr-only">
              <DialogTitle>Create Event</DialogTitle>
            </DialogHeader>
            {formContent}
          </DialogContent>
        </Dialog>
      )}

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Event Created 🎉</DialogTitle>
            <DialogDescription className="text-center">
              Share the link, chat with guests, or manage RSVPs.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-4">
            <Button onClick={handleSuccess} className="w-full bg-[#6B9D96] hover:bg-[#5A8C85]">
              Go to Event
            </Button>
            <Button onClick={handleSuccess} variant="outline" className="w-full">
              Invite More
            </Button>
            <Button onClick={handleSuccess} variant="outline" className="w-full">
              Open Chat
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

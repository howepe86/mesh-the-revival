import { useState } from 'react';
import { MapPin, Calendar, Clock, Image, X } from 'lucide-react';
import { Input } from '../ui/input';

interface EventCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EventCreationModal({ isOpen, onClose }: EventCreationModalProps) {
  const [eventName, setEventName] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreate = () => {
    console.log('Create event:', { eventName, location, date, time, backgroundImage });
    onClose();
    // Reset form
    setEventName('');
    setLocation('');
    setDate('');
    setTime('');
    setBackgroundImage(null);
  };

  const handleImageUpload = () => {
    console.log('Upload background image');
    // Simulate image selection
    setBackgroundImage('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md overflow-hidden shadow-xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <h2>Create Event</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Drag bar for mobile */}
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-2 sm:hidden" />

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Event Name */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Event Name</label>
            <Input
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="e.g., Weekend Brunch"
              className="w-full"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
                className="w-full pl-10"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10"
              />
            </div>
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Time</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full pl-10"
              />
            </div>
          </div>

          {/* Background Image */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Background Image (Optional)</label>
            {backgroundImage ? (
              <div className="relative h-32 rounded-xl overflow-hidden">
                <img src={backgroundImage} alt="Event background" className="w-full h-full object-cover" />
                <button
                  onClick={() => setBackgroundImage(null)}
                  className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleImageUpload}
                className="w-full h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-[#6B9D96] hover:bg-[#6B9D96]/5 transition-colors"
              >
                <Image className="w-8 h-8 text-gray-400" />
                <span className="text-sm text-gray-500">Upload Image</span>
              </button>
            )}
          </div>

          {/* Preview Card */}
          {(eventName || location || date || time) && (
            <div className="mt-6">
              <label className="block text-sm text-gray-600 mb-2">Preview</label>
              <div className="bg-secondary border border-border rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9D96]/20 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-[#6B9D96]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">EVENT</p>
                    <h4 className="mb-2">{eventName || 'Event Name'}</h4>
                    {(date || time) && (
                      <p className="text-sm text-muted-foreground">
                        {date && new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        {date && time && ', '}
                        {time && new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </p>
                    )}
                    {location && <p className="text-sm text-muted-foreground">{location}</p>}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={handleCreate}
            disabled={!eventName || !location}
            className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-4 hover:bg-[#7FCCC1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Create Event
          </button>
        </div>
      </div>
    </div>
  );
}

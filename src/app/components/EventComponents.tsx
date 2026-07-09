import React from 'react';
import { Calendar, MapPin, Users, DollarSign, Clock, Share2 } from 'lucide-react';

// Theme data with colors and emojis
export const EVENT_THEMES = [
  { id: 'social', label: 'Social', emoji: '🎉', color: '#FF6B6B' },
  { id: 'dinner', label: 'Dinner', emoji: '🍽️', color: '#4ECDC4' },
  { id: 'birthday', label: 'Birthday', emoji: '🎂', color: '#FFE66D' },
  { id: 'game-night', label: 'Game Night', emoji: '🎮', color: '#A8E6CF' },
  { id: 'rooftop', label: 'Rooftop', emoji: '🌆', color: '#FF8B94' },
  { id: 'sports', label: 'Sports', emoji: '⚽', color: '#95E1D3' },
  { id: 'concert', label: 'Concert', emoji: '🎵', color: '#F38181' },
  { id: 'cottage', label: 'Cottage Weekend', emoji: '🏡', color: '#AA96DA' },
  { id: 'study', label: 'Study', emoji: '📚', color: '#FCBAD3' },
  { id: 'mixer', label: 'Mixer', emoji: '🤝', color: '#FFFFD2' },
];

// Theme Chip Component
interface ThemeChipProps {
  theme: typeof EVENT_THEMES[0];
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function ThemeChip({ theme, selected, onClick, size = 'md' }: ThemeChipProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
        size === 'sm' ? 'text-xs' : 'text-sm'
      } ${
        selected
          ? 'bg-[#6B9D96] text-white border-[#6B9D96]'
          : 'bg-white text-foreground border-border hover:border-[#6B9D96]/50'
      }`}
      style={selected ? {} : { backgroundColor: `${theme.color}15` }}
    >
      <span>{theme.emoji}</span>
      <span>{theme.label}</span>
    </button>
  );
}

// Status Pills
interface StatusPillProps {
  status: 'rsvp-needed' | 'going' | 'maybe' | 'waitlist' | 'full' | 'closed' | 'not-going' | 'invite-only';
  size?: 'sm' | 'md';
}

export function StatusPill({ status, size = 'md' }: StatusPillProps) {
  const configs = {
    'rsvp-needed': { label: 'RSVP Needed', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
    'going': { label: 'Going', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
    'maybe': { label: 'Maybe', bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
    'waitlist': { label: 'Waitlist', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'full': { label: 'Full', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    'closed': { label: 'Closed', bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
    'not-going': { label: 'Not Going', bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
    'invite-only': { label: 'Invite Only', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  };

  const config = configs[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full border ${config.bg} ${config.text} ${config.border} ${
        size === 'sm' ? 'text-xs' : 'text-sm'
      }`}
    >
      {config.label}
    </span>
  );
}

// Avatar Stack Component
interface AvatarStackProps {
  avatars: Array<{ src?: string; avatar?: string; name: string }>;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarStack({ avatars, max = 3, size = 'md' }: AvatarStackProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const displayAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex items-center -space-x-2">
      {displayAvatars.map((avatar, index) => (
        <img
          key={index}
          src={avatar.src || avatar.avatar || ''}
          alt={avatar.name}
          className={`${sizeClasses[size]} rounded-full border-2 border-white object-cover`}
        />
      ))}
      {remaining > 0 && (
        <div
          className={`${sizeClasses[size]} rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs text-gray-700`}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

// Event Info Row
interface EventInfoRowProps {
  icon: React.ReactNode;
  text: string;
  subtext?: string;
}

export function EventInfoRow({ icon, text, subtext }: EventInfoRowProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-muted-foreground mt-0.5">{icon}</div>
      <div className="flex-1">
        <p className="text-foreground">{text}</p>
        {subtext && <p className="text-xs text-muted-foreground mt-0.5">{subtext}</p>}
      </div>
    </div>
  );
}

// Segmented Control
interface SegmentedControlProps {
  options: string[];
  selected: string;
  onChange: (option: string) => void;
}

export function SegmentedControl({ options, selected, onChange }: SegmentedControlProps) {
  return (
    <div className="inline-flex bg-gray-100 rounded-lg p-1">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-4 py-2 rounded-md transition-all ${
            selected === option
              ? 'bg-white text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// Floating Action Button
interface FABProps {
  onClick: () => void;
  label: string;
}

export function FAB({ onClick, label }: FABProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-4 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#6B9D96] text-white shadow-lg hover:bg-[#5A8C85] transition-all active:scale-95"
    >
      <span className="text-xl">+</span>
      <span>{label}</span>
    </button>
  );
}

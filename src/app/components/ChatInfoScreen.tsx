import { useState } from 'react';
import { X, Image, Link as LinkIcon, Pin, AlertCircle, Bell, BellOff, ChevronRight, LogOut } from 'lucide-react';
import { GroupAvatar } from './GroupAvatar';
import { Switch } from './ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { toast } from 'sonner@2.0.3';
import { GroupProfileView, GroupProfileData } from './GroupProfileView';
import { mockGroups } from '../data/mockGroups';

interface Participant {
  id: string;
  name: string;
  avatar: string;
}

interface PinnedMessage {
  id: string;
  title: string;
  preview: string;
  timestamp: string;
}

interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'video';
}

interface LinkItem {
  id: string;
  url: string;
  domain: string;
  title: string;
  favicon?: string;
}

interface ChatInfoScreenProps {
  chatName: string;
  chatType: 'myGroup' | 'meshed';
  yourGroup: {
    name: string;
    members: Participant[];
  };
  otherGroup?: {
    name: string;
    members: Participant[];
  };
  meshedDate?: string;
  pinnedMessages?: PinnedMessage[];
  media?: MediaItem[];
  links?: LinkItem[];
  onClose: () => void;
  onViewGroupInfo: (groupName: string, isYourGroup: boolean) => void;
  onViewGroupProfile?: (groupName: string) => void;
  onViewProfile?: (participantId: string) => void;
}

// Mock data for demonstration
const MOCK_PINNED_MESSAGES: PinnedMessage[] = [
  {
    id: '1',
    title: 'Pregame at 8pm!',
    preview: 'Carson: Let\'s meet at my place first',
    timestamp: '2 days ago',
  },
  {
    id: '2',
    title: 'Address',
    preview: 'Sarah: 123 W 10th St, Apt 4B',
    timestamp: '3 days ago',
  },
  {
    id: '3',
    title: 'Venmo info',
    preview: 'Mike: @mike-johnson for drinks',
    timestamp: '1 week ago',
  },
];

const MOCK_MEDIA: MediaItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400', type: 'image' },
  { id: '2', url: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=400', type: 'image' },
  { id: '3', url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400', type: 'image' },
  { id: '4', url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400', type: 'image' },
  { id: '5', url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=400', type: 'image' },
  { id: '6', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400', type: 'image' },
  { id: '7', url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400', type: 'image' },
  { id: '8', url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400', type: 'image' },
  { id: '9', url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=400', type: 'image' },
  { id: '10', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', type: 'image' },
  { id: '11', url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400', type: 'image' },
  { id: '12', url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400', type: 'image' },
];

const MOCK_LINKS: LinkItem[] = [
  {
    id: '1',
    url: 'https://www.nytimes.com/2024/10/15/dining/best-rooftop-bars-nyc.html',
    domain: 'nytimes.com',
    title: 'Best Rooftop Bars in NYC',
  },
  {
    id: '2',
    url: 'https://www.timeout.com/newyork/bars/best-bars-in-chelsea',
    domain: 'timeout.com',
    title: 'Best Bars in Chelsea',
  },
  {
    id: '3',
    url: 'https://www.instagram.com/p/XyZ123/',
    domain: 'instagram.com',
    title: 'Instagram Post',
  },
  {
    id: '4',
    url: 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M',
    domain: 'spotify.com',
    title: 'Indie Rock Vibes Playlist',
  },
  {
    id: '5',
    url: 'https://maps.google.com/?q=The+Press+Lounge',
    domain: 'google.com',
    title: 'The Press Lounge Location',
  },
];

export function ChatInfoScreen({
  chatName,
  chatType,
  yourGroup,
  otherGroup,
  meshedDate,
  pinnedMessages = MOCK_PINNED_MESSAGES,
  media = MOCK_MEDIA,
  links = MOCK_LINKS,
  onClose,
  onViewGroupInfo,
  onViewGroupProfile,
  onViewProfile,
}: ChatInfoScreenProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [muteOption, setMuteOption] = useState<'1hour' | 'tomorrow' | 'untilOff'>('1hour');
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [viewingGroupProfile, setViewingGroupProfile] = useState<GroupProfileData | null>(null);
  const [showAllPinned, setShowAllPinned] = useState(false);
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [showAllLinks, setShowAllLinks] = useState(false);
  const [selectedMediaItem, setSelectedMediaItem] = useState<MediaItem | null>(null);
  const [showLeaveChatConfirm, setShowLeaveChatConfirm] = useState(false);

  const handleMuteToggle = (checked: boolean) => {
    setIsMuted(checked);
    if (checked) {
      const muteText = muteOption === '1hour' ? '1 hour' : muteOption === 'tomorrow' ? 'tomorrow' : 'turned off';
      toast.success(`Chat muted for ${muteText}`);
    } else {
      toast.success('Chat unmuted');
    }
  };

  const handleReport = () => {
    if (!reportReason) {
      toast.error('Please select a reason');
      return;
    }
    toast.success('Report submitted. Our team will review this.');
    setShowReportDialog(false);
    setReportReason('');
  };

  const handleLeaveChat = () => {
    toast.success('You have left the chat');
    setShowLeaveChatConfirm(false);
    onClose();
  };

  const handleViewGroupProfile = (groupName: string) => {
    // Find the group in mockGroups
    const group = mockGroups.find(g => g.title === groupName);
    if (group) {
      setViewingGroupProfile(group);
    } else {
      toast.error(`Group profile for "${groupName}" is not available yet`);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]">
      {/* Header */}
      <div className="px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-border flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Avatar(s) */}
          {chatType === 'meshed' && otherGroup ? (
            <div className="w-10 h-10 relative flex-shrink-0">
              {/* Two-row grid for meshed chats */}
              <div className="absolute top-0 left-0 w-full h-4 flex gap-0.5">
                {yourGroup.members.slice(0, 2).map((member, idx) => (
                  <img
                    key={idx}
                    src={member.avatar}
                    alt=""
                    className="w-4 h-4 rounded object-cover border border-white"
                  />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 w-full h-4 flex gap-0.5">
                {otherGroup.members.slice(0, 2).map((member, idx) => (
                  <img
                    key={idx}
                    src={member.avatar}
                    alt=""
                    className="w-4 h-4 rounded object-cover border border-white"
                  />
                ))}
              </div>
            </div>
          ) : (
            <GroupAvatar members={yourGroup.members.map(m => m.avatar)} size={40} />
          )}

          {/* Title */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm truncate">Chat Info</h3>
            <p className="text-xs text-muted-foreground truncate">{chatName}</p>
          </div>
        </div>

        {/* Close Button */}
        <button onClick={onClose} className="p-2 -mr-2 hover:bg-secondary rounded-lg transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        {/* Section 1 - Participants */}
        <div className="px-4 py-4 border-b border-[#EDEDED]">
          <h3 className="mb-3">Participants</h3>

          {/* Your Group */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground mb-2 px-1">YOUR GROUP</p>
            <div className="bg-white/60 backdrop-blur-md rounded-[20px] p-3 border border-white/80">
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-3">
                {yourGroup.members.map((member) => (
                  <button
                    key={member.id}
                    onClick={() => onViewProfile?.(member.id)}
                    className="flex flex-col items-center gap-1 min-w-[64px] hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <span className="text-xs truncate max-w-[64px]">{member.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleViewGroupProfile(yourGroup.name)}
                className="w-full py-2 px-4 bg-[#6B9D96] text-white rounded-full text-sm hover:bg-[#7FCCC1] transition-colors flex items-center justify-center gap-2"
              >
                <span>View {yourGroup.name}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Other Group (Meshed only) */}
          {chatType === 'meshed' && otherGroup && (
            <div>
              <p className="text-xs text-muted-foreground mb-2 px-1">MESHED GROUP</p>
              <div className="bg-white/60 backdrop-blur-md rounded-[20px] p-3 border border-white/80">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-3">
                  {otherGroup.members.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => onViewProfile?.(member.id)}
                      className="flex flex-col items-center gap-1 min-w-[64px] hover:opacity-80 transition-opacity"
                    >
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                      />
                      <span className="text-xs truncate max-w-[64px]">{member.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handleViewGroupProfile(otherGroup.name)}
                  className="w-full py-2 px-4 bg-white border border-[#6B9D96] text-[#6B9D96] rounded-full text-sm hover:bg-[#6B9D96]/5 transition-colors flex items-center justify-center gap-2"
                >
                  <span>View {otherGroup.name}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Section 2 - Conversation at a glance */}
        <div className="px-4 py-4 border-b border-[#EDEDED]">
          <h3 className="mb-3">Conversation at a glance</h3>

          {/* Meshed Date (Meshed chats only) */}
          {chatType === 'meshed' && meshedDate && (
            <div className="bg-white/60 backdrop-blur-md rounded-[20px] p-3 border border-white/80 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#6B9D96]/10 rounded-lg flex items-center justify-center">
                  <Pin className="w-4 h-4 text-[#6B9D96]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">Meshed on</p>
                  <p className="text-xs text-muted-foreground">{meshedDate}</p>
                </div>
              </div>
            </div>
          )}

          {/* Pinned Messages */}
          {pinnedMessages.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-xs text-muted-foreground">PINNED</p>
                <button
                  onClick={() => setShowAllPinned(true)}
                  className="text-xs text-[#6B9D96] hover:underline"
                >
                  See all
                </button>
              </div>
              <div className="space-y-2">
                {pinnedMessages.slice(0, 3).map((pin) => (
                  <div
                    key={pin.id}
                    className="bg-white/60 backdrop-blur-md rounded-[16px] p-3 border border-white/80 hover:bg-white/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-2">
                      <Pin className="w-3.5 h-3.5 text-[#6B9D96] flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{pin.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{pin.preview}</p>
                        <p className="text-xs text-muted-foreground mt-1">{pin.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Media */}
          {media.length > 0 && (
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-xs text-muted-foreground">MEDIA</p>
                <button
                  onClick={() => setShowAllMedia(true)}
                  className="text-xs text-[#6B9D96] hover:underline"
                >
                  See all
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1 bg-white/60 backdrop-blur-md rounded-[16px] p-2 border border-white/80">
                {media.slice(0, 12).map((item) => (
                  <div key={item.id} className="aspect-square rounded-lg overflow-hidden bg-secondary">
                    <img
                      src={item.url}
                      alt=""
                      onClick={() => setSelectedMediaItem(item)}
                      className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {links.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2 px-1">
                <p className="text-xs text-muted-foreground">LINKS</p>
                <button
                  onClick={() => setShowAllLinks(true)}
                  className="text-xs text-[#6B9D96] hover:underline"
                >
                  See all
                </button>
              </div>
              <div className="space-y-2">
                {links.slice(0, 5).map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/60 backdrop-blur-md rounded-[16px] p-3 border border-white/80 hover:bg-white/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                        <LinkIcon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{link.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{link.domain}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 3 - Notifications */}
        <div className="px-4 py-4 border-b border-[#EDEDED]">
          <h3 className="mb-3">Notifications</h3>

          <div className="bg-white/60 backdrop-blur-md rounded-[20px] p-4 border border-white/80">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#6B9D96]/10 rounded-lg flex items-center justify-center">
                  {isMuted ? (
                    <BellOff className="w-4 h-4 text-[#6B9D96]" />
                  ) : (
                    <Bell className="w-4 h-4 text-[#6B9D96]" />
                  )}
                </div>
                <p className="text-sm">Mute this chat</p>
              </div>
              <Switch
                checked={isMuted}
                onCheckedChange={handleMuteToggle}
                className="data-[state=checked]:bg-[#6B9D96]"
              />
            </div>

            {isMuted && (
              <div className="space-y-2 ml-11">
                <button
                  onClick={() => {
                    setMuteOption('1hour');
                    toast.dismiss();
                    toast.success('Chat muted for 1 hour');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    muteOption === '1hour' ? 'bg-[#6B9D96]/10 text-[#6B9D96]' : 'bg-secondary/50'
                  }`}
                >
                  Muted for 1 hour
                </button>
                <button
                  onClick={() => {
                    setMuteOption('tomorrow');
                    toast.dismiss();
                    toast.success('Chat muted until tomorrow');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    muteOption === 'tomorrow' ? 'bg-[#6B9D96]/10 text-[#6B9D96]' : 'bg-secondary/50'
                  }`}
                >
                  Until tomorrow
                </button>
                <button
                  onClick={() => {
                    setMuteOption('untilOff');
                    toast.dismiss();
                    toast.success('Chat muted until turned off');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    muteOption === 'untilOff' ? 'bg-[#6B9D96]/10 text-[#6B9D96]' : 'bg-secondary/50'
                  }`}
                >
                  Until turned off
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Leave Chat Button (Meshed chats only) */}
        {chatType === 'meshed' && (
          <div className="px-4 py-3">
            <button
              onClick={() => setShowLeaveChatConfirm(true)}
              className="flex items-center justify-center gap-3 py-3.5 w-full text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <p className="text-sm font-medium">Leave Chat</p>
            </button>
          </div>
        )}

        {/* Section 4 - Safety (Only for internal group chats) */}
        {chatType === 'myGroup' && (
          <div className="px-4 py-4">
            <h3 className="mb-3">Safety</h3>

            <button
              onClick={() => setShowReportDialog(true)}
              className="w-full bg-white/60 backdrop-blur-md rounded-[20px] p-4 border border-white/80 hover:bg-white/80 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-red-600">Report chat</p>
                  <p className="text-xs text-muted-foreground">Report inappropriate content or behavior</p>
                </div>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Report Dialog */}
      <AlertDialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Report Chat</AlertDialogTitle>
            <AlertDialogDescription>
              Help us understand the issue. Select a reason below:
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="space-y-2 py-4">
            <button
              onClick={() => setReportReason('spam')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                reportReason === 'spam'
                  ? 'border-[#6B9D96] bg-[#6B9D96]/10 text-[#6B9D96]'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              Spam or misleading
            </button>
            <button
              onClick={() => setReportReason('harassment')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                reportReason === 'harassment'
                  ? 'border-[#6B9D96] bg-[#6B9D96]/10 text-[#6B9D96]'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              Harassment or bullying
            </button>
            <button
              onClick={() => setReportReason('inappropriate')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                reportReason === 'inappropriate'
                  ? 'border-[#6B9D96] bg-[#6B9D96]/10 text-[#6B9D96]'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              Inappropriate content
            </button>
            <button
              onClick={() => setReportReason('other')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                reportReason === 'other'
                  ? 'border-[#6B9D96] bg-[#6B9D96]/10 text-[#6B9D96]'
                  : 'border-border hover:bg-secondary'
              }`}
            >
              Other
            </button>
          </div>

          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setReportReason('')}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReport}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Submit Report
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Group Profile View */}
      {viewingGroupProfile && (
        <GroupProfileView
          group={viewingGroupProfile}
          onClose={() => setViewingGroupProfile(null)}
        />
      )}

      {/* All Pinned Messages Popup */}
      {showAllPinned && (
        <div className="fixed inset-0 z-50 bg-[#FAFAFA]">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-border flex items-center gap-3 flex-shrink-0">
              <h3 className="flex-1">Pinned Messages</h3>
              <button onClick={() => setShowAllPinned(false)} className="p-2 -mr-2 hover:bg-secondary rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Content */}
            <div className="flex-1 overflow-y-auto scrollbar-hide p-4">
              <div className="space-y-2">
                {pinnedMessages.map((pin) => (
                  <div
                    key={pin.id}
                    className="bg-white/60 backdrop-blur-md rounded-[16px] p-4 border border-white/80 hover:bg-white/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <Pin className="w-4 h-4 text-[#6B9D96] flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="mb-1">{pin.title}</p>
                        <p className="text-sm text-muted-foreground mb-2">{pin.preview}</p>
                        <p className="text-xs text-muted-foreground">{pin.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Media Popup */}
      {showAllMedia && (
        <div className="fixed inset-0 z-50 bg-[#FAFAFA]">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-border flex items-center gap-3 flex-shrink-0">
              <h3 className="flex-1">Media</h3>
              <button onClick={() => setShowAllMedia(false)} className="p-2 -mr-2 hover:bg-secondary rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Content */}
            <div className="flex-1 overflow-y-auto scrollbar-hide p-4">
              <div className="grid grid-cols-3 gap-1">
                {media.map((item) => (
                  <div key={item.id} className="aspect-square rounded-lg overflow-hidden bg-secondary">
                    <img
                      src={item.url}
                      alt=""
                      onClick={() => setSelectedMediaItem(item)}
                      className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Links Popup */}
      {showAllLinks && (
        <div className="fixed inset-0 z-50 bg-[#FAFAFA]">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-border flex items-center gap-3 flex-shrink-0">
              <h3 className="flex-1">Links</h3>
              <button onClick={() => setShowAllLinks(false)} className="p-2 -mr-2 hover:bg-secondary rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Content */}
            <div className="flex-1 overflow-y-auto scrollbar-hide p-4">
              <div className="space-y-2">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/60 backdrop-blur-md rounded-[16px] p-4 border border-white/80 hover:bg-white/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                        <LinkIcon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="mb-1 truncate">{link.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{link.domain}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Viewer Popup */}
      {selectedMediaItem && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedMediaItem(null)}
        >
          <div className="relative w-full max-w-4xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedMediaItem(null)}
              className="absolute -top-12 right-0 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <img
              src={selectedMediaItem.url}
              alt=""
              className="w-full h-full object-contain rounded-2xl"
            />
          </div>
        </div>
      )}

      {/* Leave Chat Confirmation Dialog */}
      <AlertDialog open={showLeaveChatConfirm} onOpenChange={setShowLeaveChatConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave Chat</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to leave this chat?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowLeaveChatConfirm(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLeaveChat}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Leave Chat
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
import { useState, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight,
  Camera, 
  Bell,
  UserPlus,
  LogOut,
  Crown,
  Pencil,
  MessageSquare,
  Info,
  User,
  Type,
  BellOff,
  AtSign,
  Users,
  Image,
  BarChart3,
  Link,
  Lock,
  Trash2
} from 'lucide-react';
import { Switch } from './ui/switch';
import { GroupAvatar } from './GroupAvatar';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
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

// Import all destination screens
import { GroupDescriptionScreen } from './GroupDescriptionScreen';
import { GroupAvatarScreen } from './GroupAvatarScreen';
import { GroupNicknameScreen } from './GroupNicknameScreen';
import { MuteNotificationsScreen } from './MuteNotificationsScreen';
import { MentionsSettingsScreen } from './MentionsSettingsScreen';
import { GroupMembersScreen } from './GroupMembersScreen';
import { GroupGalleryScreen } from './GroupGalleryScreen';
import { GroupPollsScreen } from './GroupPollsScreen';
import { WhoCanAddMembersScreen } from './WhoCanAddMembersScreen';
import { InviteLinkPermissionsScreen } from './InviteLinkPermissionsScreen';
import { ApproveNewMembersScreen } from './ApproveNewMembersScreen';
import { DeleteGroupChatScreen } from './DeleteGroupChatScreen';

interface Member {
  name: string;
  avatar: string;
  isAdmin: boolean;
  isMe?: boolean;
}

interface MeshedGroup {
  id: string;
  groupName: string;
  meshedDate: string;
  members: string[]; // Member names
  isActive: boolean; // true if still meshed, false if unmeshed
  groupAvatar?: string;
}

interface GroupInfoScreenProps {
  groupName: string;
  groupTagline?: string;
  groupThemes?: string[];
  members: Member[];
  onBack: () => void;
  isAdmin?: boolean;
  onCreateEvent?: () => void;
  onLeaveGroup?: () => void;
  onNavigateToChat?: () => void; // Navigate to internal group chat
  userAvatar?: string;
  // Navigation handlers for destination screens
  onNavigateToDescription?: () => void;
  onNavigateToAvatar?: () => void;
  onNavigateToNickname?: () => void;
  onNavigateToMute?: () => void;
  onNavigateToMentions?: () => void;
  onNavigateToMembers?: () => void;
  onNavigateToGallery?: () => void;
  onNavigateToPolls?: () => void;
  onNavigateToAddMembers?: () => void;
  onNavigateToShareLink?: () => void;
  onNavigateToApproveMembers?: () => void;
  onNavigateToDelete?: () => void;
}

export function GroupInfoScreen({ 
  groupName, 
  groupTagline = "Good vibes & great times",
  groupThemes = ["Social", "Chill", "Active"],
  members,
  onBack,
  isAdmin = true, // Default to true for demo, you can change this
  onCreateEvent,
  onLeaveGroup,
  onNavigateToChat,
  userAvatar,
  // Navigation handlers for destination screens
  onNavigateToDescription,
  onNavigateToAvatar,
  onNavigateToNickname,
  onNavigateToMute,
  onNavigateToMentions,
  onNavigateToMembers,
  onNavigateToGallery,
  onNavigateToPolls,
  onNavigateToAddMembers,
  onNavigateToShareLink,
  onNavigateToApproveMembers,
  onNavigateToDelete
}: GroupInfoScreenProps) {
  const [notifications, setNotifications] = useState<'all' | 'mute' | 'mentions'>('all');
  const [showManageMembers, setShowManageMembers] = useState(false);
  const [showEditGroupInfo, setShowEditGroupInfo] = useState(false);
  const [editedName, setEditedName] = useState(groupName);
  const [editedTagline, setEditedTagline] = useState(groupTagline);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  
  // Admin settings
  const [allowMembersToInvite, setAllowMembersToInvite] = useState(true);

  // Navigation state for destination screens
  const [currentScreen, setCurrentScreen] = useState<string | null>(null);

  const admins = members.filter(m => m.isAdmin);
  const regularMembers = members.filter(m => !m.isAdmin);

  const allMembers = members.map(m => m.avatar);

  // Mock Meshed Groups Data
  const meshedGroups: MeshedGroup[] = [
    {
      id: 'mesh-1',
      groupName: 'Adventure Squad x Foodies Unite',
      meshedDate: 'Oct 28, 2024',
      members: ['Taylor S.', 'Ariana G.', 'Dua L.', 'Harry S.'],
      isActive: true,
    },
    {
      id: 'mesh-2',
      groupName: 'Weekend Warriors x Fitness Crew',
      meshedDate: 'Oct 15, 2024',
      members: ['Chris H.', 'Ryan G.', 'Zendaya C.', 'Tom H.'],
      isActive: true,
    },
    {
      id: 'mesh-3',
      groupName: 'Creative Minds x Music Lovers',
      meshedDate: 'Oct 1, 2024',
      members: ['Billie E.', 'The Weeknd', 'Olivia R.', 'Shawn M.'],
      isActive: false,
    },
    {
      id: 'mesh-4',
      groupName: 'Book Club x Coffee Addicts',
      meshedDate: 'Sep 20, 2024',
      members: ['Emma W.', 'Florence P.', 'Timothée C.', 'Saoirse R.'],
      isActive: false,
    },
  ];

  const handleChangeGroupPhoto = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you would upload the file here
      toast.success('Group photo updated!');
      // Reset the input so the same file can be selected again
      event.target.value = '';
    }
  };

  const handleEditGroupInfo = () => {
    setEditedName(groupName);
    setEditedTagline(groupTagline);
    setShowEditGroupInfo(true);
  };

  const handleSaveGroupInfo = () => {
    // In a real app, you would save these changes to the backend
    toast.success('Group info updated!');
    setShowEditGroupInfo(false);
  };

  const handleCancelEdit = () => {
    setEditedName(groupName);
    setEditedTagline(groupTagline);
    setShowEditGroupInfo(false);
  };

  const handleRemoveMember = (memberName: string) => {
    toast.success(`${memberName} has been removed from the group`);
    setShowManageMembers(false);
  };

  const handleLeaveGroup = () => {
    toast.success('You have left the group');
    setShowLeaveConfirm(false);
    // Call the onLeaveGroup callback if provided
    if (onLeaveGroup) {
      onLeaveGroup();
    }
    // Navigate back to chat list
    onBack();
  };

  const handleMeshedGroupClick = (meshedGroup: MeshedGroup) => {
    if (meshedGroup.isActive) {
      if (onNavigateToChat) {
        onNavigateToChat(meshedGroup.id);
        toast.success(`Opening ${meshedGroup.groupName}`);
      }
    } else {
      toast.info('This group has been unmeshed');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hidden file input for photo upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoSelected}
      />

      {/* Header */}
      <div className="px-4 py-4 border-b border-border flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Info</h2>
        <div className="w-12" />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-20 bg-[#F8F9FA]">
        {/* Group Avatar and Change Option */}
        <div className="bg-white px-4 py-4 border-b border-[#EDEDED] flex flex-col items-center">
          <div className="mb-2">
            <GroupAvatar members={allMembers} size={100} />
          </div>
          <button 
            onClick={handleEditGroupInfo}
            className="text-sm text-[#6B9D96] hover:opacity-70 transition-opacity"
          >
            Change name
          </button>
        </div>

        {/* Add Description Section */}
        <div className="bg-white px-4 py-2 border-b border-[#EDEDED]">
          <button 
            onClick={onNavigateToDescription}
            className="flex items-center gap-3 py-3 w-full hover:bg-secondary/50 rounded-lg transition-colors"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <Info className="w-5 h-5 text-[#6B9D96]" />
            </div>
            <span className="text-sm text-[#6B9D96]">Add a Description</span>
          </button>
        </div>

        {/* Settings Group 1 */}
        <div className="bg-white mt-4 border-y border-[#EDEDED]">
          {/* Avatar */}
          <button 
            onClick={onNavigateToAvatar}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 flex items-center justify-center">
                {userAvatar ? (
                  <ImageWithFallback 
                    src={userAvatar} 
                    alt="User avatar" 
                    className="w-7 h-7 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs">CK</div>
                )}
              </div>
              <span className="text-sm">Avatar</span>
            </div>
            <span className="text-sm text-gray-400">Default</span>
          </button>

          {/* Nickname */}
          <button 
            onClick={onNavigateToNickname}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <Type className="w-4 h-4" />
              </div>
              <span className="text-sm">Nickname</span>
            </div>
            <span className="text-sm text-gray-400">None</span>
          </button>

          {/* Mute */}
          <button 
            onClick={onNavigateToMute}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <BellOff className="w-4 h-4" />
              </div>
              <span className="text-sm">Mute</span>
            </div>
            <span className="text-sm text-gray-400">Not Muted</span>
          </button>

          {/* Mentions */}
          <button 
            onClick={onNavigateToMentions}
            className="flex items-center justify-between py-3.5 px-4 w-full hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <AtSign className="w-4 h-4" />
              </div>
              <span className="text-sm">Mentions</span>
            </div>
            <span className="text-sm text-gray-400">Always Notify</span>
          </button>
        </div>

        {/* Settings Group 2 - Navigable Items */}
        <div className="bg-white mt-4 border-y border-[#EDEDED]">
          {/* Members */}
          <button 
            onClick={onNavigateToMembers}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-sm">Members</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{members.length}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </button>

          {/* Gallery */}
          <button 
            onClick={onNavigateToGallery}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <Image className="w-4 h-4" />
              </div>
              <span className="text-sm">Gallery</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>

          {/* Polls */}
          <button 
            onClick={onNavigateToPolls}
            className="flex items-center justify-between py-3.5 px-4 w-full hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="text-sm">Polls</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Settings Group 3 - Permissions */}
        <div className="bg-white mt-4 border-y border-[#EDEDED]">
          {/* Who Can Add Others */}
          <button 
            onClick={onNavigateToAddMembers}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              <span className="text-sm">Who Can Add Others</span>
            </div>
            <span className="text-sm text-gray-400">Admins</span>
          </button>

          {/* Who Can Share a Link */}
          <button 
            onClick={onNavigateToShareLink}
            className="flex items-center justify-between py-3.5 px-4 w-full border-b border-[#EDEDED] hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <Link className="w-4 h-4" />
              </div>
              <span className="text-sm">Who Can Share a Link</span>
            </div>
            <span className="text-sm text-gray-400">Members</span>
          </button>

          {/* Approve New Members */}
          <button 
            onClick={onNavigateToApproveMembers}
            className="flex items-center justify-between py-3.5 px-4 w-full hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1">
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-left">Approve New Members</div>
                <div className="text-xs text-gray-400 text-left mt-0.5">Members who join via link require approval</div>
              </div>
            </div>
            <span className="text-sm text-gray-400 ml-2">On</span>
          </button>
        </div>

        {/* Delete Group Chat */}
        <div className="bg-white mt-4 border-y border-[#EDEDED]">
          <button 
            onClick={onNavigateToDelete}
            className="flex items-center gap-3 py-3.5 px-4 w-full hover:bg-secondary/50 transition-colors"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-[#6B9D96]" />
            </div>
            <span className="text-sm text-[#6B9D96]">Delete Group Chat</span>
          </button>
        </div>
      </div>

      {/* Manage Members Modal - Only for Admins */}
      {isAdmin && (
        <Sheet open={showManageMembers} onOpenChange={setShowManageMembers}>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-6">
            <SheetTitle className="sr-only">Manage Members</SheetTitle>
            <SheetDescription className="sr-only">
              Remove or restrict members from this group
            </SheetDescription>
            
            <div className="flex flex-col h-full">
              {/* Drag Handle for swipe down */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full" />
              
              {/* Header */}
              <div className="flex items-center justify-center mb-6 pb-4 border-b border-border">
                <h2 className="text-lg">Manage Members</h2>
              </div>

              {/* Members List */}
              <div className="flex-1 overflow-y-auto scrollbar-hide">
                <p className="text-xs text-muted-foreground mb-3 px-1">
                  Tap a member to see management options
                </p>

                {/* Admins Section */}
                {admins.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs text-muted-foreground mb-3 px-1">ADMINS</p>
                    <div className="space-y-1">
                      {admins.map((member, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50"
                        >
                          <img 
                            src={member.avatar} 
                            alt={member.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm">{member.name}</p>
                              <Crown className="w-3.5 h-3.5 text-[#6B9D96]" />
                            </div>
                            {member.isMe && (
                              <p className="text-xs text-muted-foreground">You (Admin)</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Regular Members Section */}
                {regularMembers.length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-3 px-1">MEMBERS</p>
                    <div className="space-y-1">
                      {regularMembers.map((member, idx) => (
                        <div 
                          key={idx} 
                          className="p-3 rounded-xl bg-white border border-border"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <img 
                              src={member.avatar} 
                              alt={member.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <p className="text-sm">{member.name}</p>
                            </div>
                          </div>
                          
                          {/* Action Button */}
                          <button
                            onClick={() => handleRemoveMember(member.name)}
                            className="w-full py-2.5 px-4 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100 transition-colors"
                          >
                            Remove from Group
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      )}

      {/* Edit Group Info Modal - Only for Admins */}
      {isAdmin && (
        <Sheet open={showEditGroupInfo} onOpenChange={setShowEditGroupInfo}>
          <SheetContent side="bottom" className="h-auto max-h-[85vh] rounded-t-3xl p-0">
            <SheetTitle className="sr-only">Edit Group Name</SheetTitle>
            <SheetDescription className="sr-only">
              Edit the group name
            </SheetDescription>
            
            <div className="flex flex-col max-h-[85vh] p-6">
              {/* Drag Handle for swipe down */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full" />
              
              {/* Header */}
              <div className="flex items-center justify-center mb-4 pb-4 border-b border-border flex-shrink-0 relative">
                <h2 className="text-lg">Edit Group Name</h2>
              </div>

              {/* Edit Form */}
              <div className="space-y-4 flex-shrink-0">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Group Name
                  </label>
                  <Input
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    placeholder="Enter group name"
                    className="text-base"
                    maxLength={50}
                  />
                  <p className="text-xs text-muted-foreground mt-1 text-right">
                    {editedName.length}/50
                  </p>
                </div>
              </div>

              {/* Save Button */}
              <div className="pt-4 border-t border-border mt-4 flex-shrink-0">
                <button
                  onClick={handleSaveGroupInfo}
                  disabled={!editedName.trim()}
                  className="w-full py-3.5 bg-[#6B9D96] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#7FCCC1] transition-colors text-center"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      )}

      {/* Leave Group Confirmation Dialog */}
      <AlertDialog open={showLeaveConfirm} onOpenChange={setShowLeaveConfirm}>
        <AlertDialogContent className="w-[90%] max-w-sm rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Leave Group Chat?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to leave this group? You won't receive messages from this group anymore.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-col gap-2">
            <AlertDialogAction
              onClick={handleLeaveGroup}
              className="w-full bg-red-600 hover:bg-red-700 text-white"
            >
              Leave Group
            </AlertDialogAction>
            <AlertDialogCancel className="w-full mt-0">
              Cancel
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
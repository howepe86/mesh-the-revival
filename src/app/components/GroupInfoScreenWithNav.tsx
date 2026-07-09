import { useState } from 'react';
import { GroupInfoScreen } from './GroupInfoScreen';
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
import { DeleteGroupChatScreen} from './DeleteGroupChatScreen';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';

interface Member {
  name: string;
  avatar: string;
  isAdmin: boolean;
  isMe?: boolean;
  age?: number;
}

interface GroupInfoScreenWithNavProps {
  groupName: string;
  groupTagline?: string;
  groupThemes?: string[];
  members: Member[];
  onBack: () => void;
  isAdmin?: boolean;
  onLeaveGroup?: () => void;
  userAvatar?: string;
}

export function GroupInfoScreenWithNav(props: GroupInfoScreenWithNavProps) {
  const [currentScreen, setCurrentScreen] = useState<string | null>(null);
  const [groupDescription, setGroupDescription] = useState('');
  const [groupNickname, setGroupNickname] = useState('');
  const [muteSettings, setMuteSettings] = useState<'off' | '1h' | '8h' | '24h' | 'always'>('off');
  const [mentionSettings, setMentionSettings] = useState<'always' | 'tagged' | 'never'>('always');
  const [addMembersPermission, setAddMembersPermission] = useState<'admins' | 'all'>('admins');
  const [shareLinkPermission, setShareLinkPermission] = useState<'admins' | 'all'>('all');
  const [approvalEnabled, setApprovalEnabled] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);

  const allMembers = props.members.map(m => m.avatar);

  // Handler to view member profile
  const handleViewProfile = (member: Member) => {
    // Convert Member to ProfileData
    const profileData: ProfileData = {
      name: member.name,
      age: member.age || 25,
      location: 'New York, NY',
      bio: 'Member of the group',
      images: [member.avatar],
      interests: [],
    };
    setSelectedProfile(profileData);
  };

  // If viewing a profile, show ProfileDetailView
  if (selectedProfile) {
    return (
      <ProfileDetailView
        profile={selectedProfile}
        cardRect={null}
        onBack={() => setSelectedProfile(null)}
      />
    );
  }

  // Render the appropriate screen based on currentScreen state
  if (currentScreen === 'description') {
    return (
      <GroupDescriptionScreen
        currentDescription={groupDescription}
        onBack={() => setCurrentScreen(null)}
        onSave={(desc) => setGroupDescription(desc)}
      />
    );
  }

  if (currentScreen === 'avatar') {
    return (
      <GroupAvatarScreen
        groupMembers={allMembers}
        onBack={() => setCurrentScreen(null)}
      />
    );
  }

  if (currentScreen === 'nickname') {
    return (
      <GroupNicknameScreen
        currentNickname={groupNickname}
        onBack={() => setCurrentScreen(null)}
        onSave={(nickname) => setGroupNickname(nickname)}
      />
    );
  }

  if (currentScreen === 'mute') {
    return (
      <MuteNotificationsScreen
        currentSetting={muteSettings}
        onBack={() => setCurrentScreen(null)}
        onSave={(setting) => setMuteSettings(setting)}
      />
    );
  }

  if (currentScreen === 'mentions') {
    return (
      <MentionsSettingsScreen
        currentSetting={mentionSettings}
        onBack={() => setCurrentScreen(null)}
        onSave={(setting) => setMentionSettings(setting)}
      />
    );
  }

  if (currentScreen === 'members') {
    return (
      <GroupMembersScreen
        members={props.members}
        onBack={() => setCurrentScreen(null)}
        isAdmin={props.isAdmin}
        onViewProfile={handleViewProfile}
      />
    );
  }

  if (currentScreen === 'gallery') {
    return (
      <GroupGalleryScreen
        items={[]}
        onBack={() => setCurrentScreen(null)}
      />
    );
  }

  if (currentScreen === 'polls') {
    return (
      <GroupPollsScreen
        polls={[]}
        onBack={() => setCurrentScreen(null)}
      />
    );
  }

  if (currentScreen === 'add-members') {
    return (
      <WhoCanAddMembersScreen
        currentSetting={addMembersPermission}
        onBack={() => setCurrentScreen(null)}
        onSave={(setting) => setAddMembersPermission(setting)}
      />
    );
  }

  if (currentScreen === 'share-link') {
    return (
      <InviteLinkPermissionsScreen
        currentSetting={shareLinkPermission}
        onBack={() => setCurrentScreen(null)}
        onSave={(setting) => setShareLinkPermission(setting)}
      />
    );
  }

  if (currentScreen === 'approve-members') {
    return (
      <ApproveNewMembersScreen
        isEnabled={approvalEnabled}
        pendingRequests={[]}
        onBack={() => setCurrentScreen(null)}
        onToggle={(enabled) => setApprovalEnabled(enabled)}
      />
    );
  }

  if (currentScreen === 'delete') {
    return (
      <DeleteGroupChatScreen
        groupName={props.groupName}
        onBack={() => setCurrentScreen(null)}
        onDelete={() => {
          setCurrentScreen(null);
          if (props.onLeaveGroup) {
            props.onLeaveGroup();
          }
          props.onBack();
        }}
      />
    );
  }

  // Render the main Group Info screen with navigation handlers
  return (
    <GroupInfoScreen
      {...props}
      onNavigateToDescription={() => setCurrentScreen('description')}
      onNavigateToAvatar={() => setCurrentScreen('avatar')}
      onNavigateToNickname={() => setCurrentScreen('nickname')}
      onNavigateToMute={() => setCurrentScreen('mute')}
      onNavigateToMentions={() => setCurrentScreen('mentions')}
      onNavigateToMembers={() => setCurrentScreen('members')}
      onNavigateToGallery={() => setCurrentScreen('gallery')}
      onNavigateToPolls={() => setCurrentScreen('polls')}
      onNavigateToAddMembers={() => setCurrentScreen('add-members')}
      onNavigateToShareLink={() => setCurrentScreen('share-link')}
      onNavigateToApproveMembers={() => setCurrentScreen('approve-members')}
      onNavigateToDelete={() => setCurrentScreen('delete')}
    />
  );
}
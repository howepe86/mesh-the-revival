import { useState } from 'react';
import { ChevronLeft, Crown, MoreVertical, UserPlus, Users, Link } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from './ui/sheet';
import { toast } from 'sonner@2.0.3';

interface Member {
  name: string;
  avatar: string;
  age?: number;
  isAdmin: boolean;
  isMe?: boolean;
}

interface GroupMembersScreenProps {
  members: Member[];
  onBack: () => void;
  isAdmin?: boolean;
  onViewProfile?: (member: Member) => void;
  onMakeAdmin?: (member: Member) => void;
  onRemoveMember?: (member: Member) => void;
  onAddMembers?: () => void;
}

export function GroupMembersScreen({ 
  members: initialMembers,
  onBack,
  isAdmin = false,
  onViewProfile,
  onMakeAdmin,
  onRemoveMember,
  onAddMembers
}: GroupMembersScreenProps) {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [showMemberMenu, setShowMemberMenu] = useState(false);
  const [showAddOptions, setShowAddOptions] = useState(false);
  const [members, setMembers] = useState<Member[]>(initialMembers);

  const admins = members.filter(m => m.isAdmin);
  const regularMembers = members.filter(m => !m.isAdmin);

  const handleMemberClick = (member: Member) => {
    if (isAdmin && !member.isMe) {
      setSelectedMember(member);
      setShowMemberMenu(true);
    }
  };

  const handleViewProfile = () => {
    if (selectedMember && onViewProfile) {
      onViewProfile(selectedMember);
    }
    setShowMemberMenu(false);
  };

  const handleMakeAdmin = () => {
    if (selectedMember) {
      // Update local state to make the member an admin
      setMembers(prevMembers => 
        prevMembers.map(m => 
          m.name === selectedMember.name 
            ? { ...m, isAdmin: true } 
            : m
        )
      );
      
      // Call the callback if provided
      if (onMakeAdmin) {
        onMakeAdmin({ ...selectedMember, isAdmin: true });
      }
    }
    setShowMemberMenu(false);
    toast.success(`${selectedMember?.name} is now an admin`);
  };

  const handleRemoveMember = () => {
    if (selectedMember && onRemoveMember) {
      onRemoveMember(selectedMember);
    }
    setShowMemberMenu(false);
    toast.success(`${selectedMember?.name} has been removed`);
  };

  const handleSelectFromFriends = () => {
    setShowAddOptions(false);
    toast.success('Opening friend list...');
  };

  const handleInviteWithLink = () => {
    setShowAddOptions(false);
    toast.success('Invite link copied to clipboard');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Members</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 bg-[#F8F9FA]">
        {/* Member Count */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-xs text-muted-foreground">
            {members.length} {members.length === 1 ? 'member' : 'members'}
          </p>
        </div>

        {/* Admins Section */}
        {admins.length > 0 && (
          <div className="bg-white mb-2">
            <div className="px-5 py-2 border-b border-[#EDEDED]">
              <p className="text-xs text-muted-foreground">ADMINS</p>
            </div>
            <div className="divide-y divide-[#EDEDED]">
              {admins.map((member, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMemberClick(member)}
                  disabled={member.isMe}
                  className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors disabled:hover:bg-white"
                >
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className="text-sm">{member.name}</p>
                      <Crown className="w-3.5 h-3.5 text-[#6B9D96]" />
                    </div>
                    {member.age && (
                      <p className="text-xs text-muted-foreground">{member.age} years old</p>
                    )}
                    {member.isMe && (
                      <p className="text-xs text-[#6B9D96]">You</p>
                    )}
                  </div>
                  {!member.isMe && isAdmin && (
                    <MoreVertical className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Regular Members Section */}
        {regularMembers.length > 0 && (
          <div className="bg-white">
            <div className="px-5 py-2 border-b border-[#EDEDED]">
              <p className="text-xs text-muted-foreground">MEMBERS</p>
            </div>
            <div className="divide-y divide-[#EDEDED]">
              {regularMembers.map((member, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMemberClick(member)}
                  disabled={member.isMe}
                  className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors disabled:hover:bg-white"
                >
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 text-left">
                    <p className="text-sm">{member.name}</p>
                    {member.age && (
                      <p className="text-xs text-muted-foreground">{member.age} years old</p>
                    )}
                    {member.isMe && (
                      <p className="text-xs text-[#6B9D96]">You</p>
                    )}
                  </div>
                  {!member.isMe && isAdmin && (
                    <MoreVertical className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Members Button */}
      {isAdmin && (
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-[#EDEDED]">
          <button
            onClick={() => setShowAddOptions(true)}
            className="w-full py-3.5 bg-[#6B9D96] text-white rounded-xl hover:bg-[#7FCCC1] transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Add Members
          </button>
        </div>
      )}

      {/* Member Menu Sheet */}
      <Sheet open={showMemberMenu} onOpenChange={setShowMemberMenu}>
        <SheetContent side="bottom" className="h-auto rounded-t-3xl p-0">
          <SheetTitle className="sr-only">Member Options</SheetTitle>
          <SheetDescription className="sr-only">
            Manage member settings
          </SheetDescription>
          
          <div className="p-6">
            {/* Drag Handle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full" />
            
            {/* Member Info */}
            {selectedMember && (
              <div className="flex items-center gap-3 mb-6 pt-2">
                <img 
                  src={selectedMember.avatar} 
                  alt={selectedMember.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm">{selectedMember.name}</p>
                  {selectedMember.age && (
                    <p className="text-xs text-muted-foreground">{selectedMember.age} years old</p>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={handleViewProfile}
                className="w-full py-3 px-4 bg-gray-50 rounded-xl text-sm hover:bg-gray-100 transition-colors text-left"
              >
                View Profile
              </button>
              
              {!selectedMember?.isAdmin && (
                <button
                  onClick={handleMakeAdmin}
                  className="w-full py-3 px-4 bg-[#6B9D96]/10 text-[#6B9D96] rounded-xl text-sm hover:bg-[#6B9D96]/20 transition-colors text-left"
                >
                  Make Admin
                </button>
              )}
              
              <button
                onClick={handleRemoveMember}
                className="w-full py-3 px-4 bg-red-50 text-red-600 rounded-xl text-sm hover:bg-red-100 transition-colors text-left"
              >
                Remove from Group
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Add Members Options Sheet */}
      <Sheet open={showAddOptions} onOpenChange={setShowAddOptions}>
        <SheetContent side="bottom" className="h-auto rounded-t-3xl p-0">
          <SheetTitle className="sr-only">Add Members</SheetTitle>
          <SheetDescription className="sr-only">
            Choose how to add new members
          </SheetDescription>
          
          <div className="p-6">
            {/* Drag Handle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full" />
            
            <h3 className="text-center mb-6 pt-2">Add Members</h3>

            {/* Options */}
            <div className="space-y-3">
              <button
                onClick={handleSelectFromFriends}
                className="w-full flex items-center gap-3 px-4 py-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#6B9D96]/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#6B9D96]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm">Select from Friends</p>
                  <p className="text-xs text-muted-foreground">Add people you already know</p>
                </div>
              </button>

              <button
                onClick={handleInviteWithLink}
                className="w-full flex items-center gap-3 px-4 py-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#6B9D96]/10 flex items-center justify-center">
                  <Link className="w-5 h-5 text-[#6B9D96]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm">Invite with Link</p>
                  <p className="text-xs text-muted-foreground">Share an invite link</p>
                </div>
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
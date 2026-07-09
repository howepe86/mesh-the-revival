import { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';

// Import profile images
import carsonImg1 from "figma:asset/c9d5ca1ba317024a568b7e674e84f81f54abbf0b.png";
import kobeyImg1 from "figma:asset/0389e51f2a2538579e0f98a3de44b22a416e0808.png";
import isaacImg1 from "figma:asset/d1e25a184582781586c9c5553002cefd00f89c9b.png";
import lucasImg1 from "figma:asset/7171cd21577272dc8199806ff77aab64f33f63d8.png";
import madelynImg1 from "figma:asset/1e0fe5c9e44f0248fa345bff4ef9a6ba3427c404.png";
import juliaImgNew from "figma:asset/df6c3b43f71f561b7a9c858dfb6ea044b99b623b.png";
import livvyImg3 from "figma:asset/b1c9792c54b8f791a927bb81d07573289dca20db.png";
import madisonImg1 from "figma:asset/36a41741ec99693de35cb25aaedc5df5f7654ae2.png";

interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isOnMesh: boolean;
}

interface CreateGroupMembersProps {
  onBack: () => void;
  onCreate: (selectedMembers: Friend[], invitedMembers: Friend[]) => void;
}

const ALL_FRIENDS: Friend[] = [
  {
    id: '1',
    name: 'Carson Kabance',
    username: '@carsonkabance',
    avatar: carsonImg1,
    isOnMesh: true,
  },
  {
    id: '2',
    name: 'Kobey Simon',
    username: '@kobeysimon',
    avatar: kobeyImg1,
    isOnMesh: true,
  },
  {
    id: '3',
    name: 'Isaac Blue',
    username: '@isaacblue',
    avatar: isaacImg1,
    isOnMesh: true,
  },
  {
    id: '4',
    name: 'Lucas LeClair',
    username: '@lucasleclair',
    avatar: lucasImg1,
    isOnMesh: true,
  },
  {
    id: '5',
    name: 'Madelyn Cline',
    username: '@madelyncline',
    avatar: madelynImg1,
    isOnMesh: true,
  },
  {
    id: '6',
    name: 'Julia Molinari',
    username: '@juliamolinari',
    avatar: juliaImgNew,
    isOnMesh: false,
  },
  {
    id: '7',
    name: 'Livvy Dunne',
    username: '@livvydunne',
    avatar: livvyImg3,
    isOnMesh: false,
  },
  {
    id: '8',
    name: 'Madison Beer',
    username: '@madisonbeer',
    avatar: madisonImg1,
    isOnMesh: false,
  },
];

export function CreateGroupMembers({ onBack, onCreate }: CreateGroupMembersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [invitedMembers, setInvitedMembers] = useState<string[]>([]);

  const friendsOnMesh = ALL_FRIENDS.filter((friend) => friend.isOnMesh);
  const friendsNotOnMesh = ALL_FRIENDS.filter((friend) => !friend.isOnMesh);

  const filteredFriendsOnMesh = friendsOnMesh.filter(
    (friend) =>
      friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFriendsNotOnMesh = friendsNotOnMesh.filter(
    (friend) =>
      friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (friendId: string) => {
    if (selectedMembers.includes(friendId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== friendId));
    } else {
      setSelectedMembers([...selectedMembers, friendId]);
    }
  };

  const handleInvite = (friendId: string) => {
    if (invitedMembers.includes(friendId)) {
      setInvitedMembers(invitedMembers.filter((id) => id !== friendId));
    } else {
      setInvitedMembers([...invitedMembers, friendId]);
    }
  };

  const handleCreate = () => {
    const selected = ALL_FRIENDS.filter((friend) => selectedMembers.includes(friend.id));
    const invited = ALL_FRIENDS.filter((friend) => invitedMembers.includes(friend.id));
    onCreate(selected, invited);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Top Navigation */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="absolute left-1/2 -translate-x-1/2">Add Members</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Search Bar */}
      <div className="sticky top-[57px] z-10 bg-white px-5 pt-4 pb-3 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3FA58C]/30 transition-all"
          />
        </div>
      </div>

      {/* Member List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        {/* Section 1: Friends on Mesh */}
        {filteredFriendsOnMesh.length > 0 && (
          <div className="px-5 py-4">
            <h2 className="text-sm text-gray-500 mb-3">Your Friends on Mesh</h2>
            <div className="space-y-1">
              {filteredFriendsOnMesh.map((friend) => {
                const isSelected = selectedMembers.includes(friend.id);
                return (
                  <div
                    key={friend.id}
                    className="flex items-center gap-3 py-2.5"
                  >
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{friend.name}</p>
                      <p className="text-sm text-gray-500 truncate">{friend.username}</p>
                    </div>
                    <button
                      onClick={() => handleSelect(friend.id)}
                      className={`px-5 py-2 rounded-full text-sm transition-all flex-shrink-0 ${
                        isSelected
                          ? 'bg-white border border-gray-300 text-gray-700'
                          : 'bg-[#3FA58C] text-white hover:bg-[#358A7A]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Divider */}
        {filteredFriendsOnMesh.length > 0 && filteredFriendsNotOnMesh.length > 0 && (
          <div className="h-px bg-gray-200 mx-5 my-2" />
        )}

        {/* Section 2: Friends not on Mesh */}
        {filteredFriendsNotOnMesh.length > 0 && (
          <div className="px-5 py-4">
            <h2 className="text-sm text-gray-500 mb-3">Your Contacts</h2>
            <div className="space-y-1">
              {filteredFriendsNotOnMesh.map((friend) => {
                const isInvited = invitedMembers.includes(friend.id);
                return (
                  <div
                    key={friend.id}
                    className="flex items-center gap-3 py-2.5"
                  >
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{friend.name}</p>
                      <p className="text-sm text-gray-500 truncate">{friend.username}</p>
                    </div>
                    <button
                      onClick={() => handleInvite(friend.id)}
                      className={`px-5 py-2 rounded-full text-sm transition-all flex-shrink-0 ${
                        isInvited
                          ? 'bg-white border border-gray-300 text-gray-500'
                          : 'bg-white border border-[#3FA58C] text-[#3FA58C] hover:bg-[#3FA58C]/5'
                      }`}
                    >
                      {isInvited ? 'Invited ✓' : 'Invite'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="sticky bottom-20 px-5 py-4 bg-white border-t border-gray-100">
        <button
          onClick={handleCreate}
          disabled={selectedMembers.length === 0}
          className="w-full py-4 bg-[#3FA58C] text-white rounded-2xl hover:bg-[#358A7A] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#3FA58C] disabled:active:scale-100"
        >
          Create Group
        </button>
      </div>
    </div>
  );
}
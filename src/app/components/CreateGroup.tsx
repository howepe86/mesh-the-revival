import { useState } from 'react';
import { ChevronLeft, Search, X } from 'lucide-react';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';

// Import profile images from mockGroups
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
}

interface CreateGroupProps {
  onBack: () => void;
  onGroupCreated?: (groupData: {
    name: string;
    tagline: string;
    interests: string[];
    members: Friend[];
    openToMeeting: boolean;
  }) => void;
  onGoToChat?: (groupName: string) => void;
}

const INTERESTS = [
  { id: 'music', label: '🎶 Music' },
  { id: 'going-out', label: '🍸 Going Out' },
  { id: 'sports', label: '🏐 Sports' },
  { id: 'arts', label: '🎨 Arts' },
  { id: 'coffee', label: '☕ Coffee' },
  { id: 'games', label: '🧩 Game Nights' },
  { id: 'fitness', label: '💪 Fitness' },
  { id: 'food', label: '🍕 Food' },
  { id: 'travel', label: '✈️ Travel' },
  { id: 'movies', label: '🎬 Movies' },
  { id: 'books', label: '📚 Books' },
  { id: 'hiking', label: '🥾 Hiking' },
  { id: 'photography', label: '📸 Photography' },
  { id: 'beach', label: '🏖️ Beach' },
  { id: 'yoga', label: '🧘 Yoga' },
  { id: 'cooking', label: '👨‍🍳 Cooking' },
  { id: 'dancing', label: '💃 Dancing' },
  { id: 'volunteering', label: '🤝 Volunteering' },
];

const SUGGESTED_FRIENDS: Friend[] = [
  {
    id: '1',
    name: 'Carson Kabance',
    username: '@carsonkabance',
    avatar: carsonImg1,
  },
  {
    id: '2',
    name: 'Kobey Simon',
    username: '@kobeysimon',
    avatar: kobeyImg1,
  },
  {
    id: '3',
    name: 'Isaac Blue',
    username: '@isaacblue',
    avatar: isaacImg1,
  },
  {
    id: '4',
    name: 'Lucas LeClair',
    username: '@lucasleclair',
    avatar: lucasImg1,
  },
  {
    id: '5',
    name: 'Madelyn Cline',
    username: '@madelyncline',
    avatar: madelynImg1,
  },
  {
    id: '6',
    name: 'Julia Molinari',
    username: '@juliamolinari',
    avatar: juliaImgNew,
  },
  {
    id: '7',
    name: 'Livvy Dunne',
    username: '@livvydunne',
    avatar: livvyImg3,
  },
  {
    id: '8',
    name: 'Madison Beer',
    username: '@madisonbeer',
    avatar: madisonImg1,
  },
];

export function CreateGroup({ onBack, onGroupCreated, onGoToChat }: CreateGroupProps) {
  const [groupName, setGroupName] = useState('');
  const [tagline, setTagline] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [interestSearchQuery, setInterestSearchQuery] = useState('');
  const [friendSearchQuery, setFriendSearchQuery] = useState('');
  const [selectedFriends, setSelectedFriends] = useState<Friend[]>([]);
  const [openToMeeting, setOpenToMeeting] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleInterest = (interestId: string) => {
    if (selectedInterests.includes(interestId)) {
      setSelectedInterests(selectedInterests.filter((id) => id !== interestId));
    } else if (selectedInterests.length < 3) {
      setSelectedInterests([...selectedInterests, interestId]);
    }
  };

  const addFriend = (friend: Friend) => {
    if (!selectedFriends.find((f) => f.id === friend.id)) {
      setSelectedFriends([...selectedFriends, friend]);
    }
  };

  const removeFriend = (friendId: string) => {
    setSelectedFriends(selectedFriends.filter((f) => f.id !== friendId));
  };

  const filteredInterests = INTERESTS.filter((interest) =>
    interest.label.toLowerCase().includes(interestSearchQuery.toLowerCase())
  );

  const filteredFriends = SUGGESTED_FRIENDS.filter(
    (friend) =>
      friend.name.toLowerCase().includes(friendSearchQuery.toLowerCase()) ||
      friend.username.toLowerCase().includes(friendSearchQuery.toLowerCase())
  );

  const handleCreateGroup = () => {
    // Call the callback with the group data
    if (onGroupCreated) {
      onGroupCreated({
        name: groupName,
        tagline,
        interests: selectedInterests,
        members: selectedFriends,
        openToMeeting,
      });
    }
    setShowSuccessModal(true);
  };

  const handleGoToChat = () => {
    setShowSuccessModal(false);
    if (onGoToChat) {
      onGoToChat(groupName);
    } else {
      onBack();
    }
  };

  return (
    <>
      <div className="flex flex-col h-full bg-white overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-100">
          <div className="flex items-center justify-between px-4 py-4">
            <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="absolute left-1/2 -translate-x-1/2">Create Group</h1>
            <button className="text-sm text-gray-500">Save Draft</button>
          </div>
        </div>

        <div className="flex-1 pb-48">
          {/* Section 1: Group Details */}
          <div className="px-5 py-6 border-b border-gray-100">
            <h2 className="mb-4 text-gray-900">Group Details</h2>

            {/* Group Name */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="The Usuals"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/30 transition-shadow"
              />
              <label className="block mt-2 text-xs text-gray-500">Group Name</label>
            </div>

            {/* Tagline */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Friday nights and bad decisions"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/30 transition-shadow"
              />
              <label className="block mt-2 text-xs text-gray-500">Tagline</label>
            </div>

            {/* Group Interests */}
            <div>
              <label className="block mb-3 text-sm text-gray-700">Group Interests (up to 3)</label>
              
              {/* Search Bar for Interests */}
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search interests..."
                  value={interestSearchQuery}
                  onChange={(e) => setInterestSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/30 transition-shadow"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {filteredInterests.map((interest) => {
                  const isSelected = selectedInterests.includes(interest.id);
                  const isDisabled = !isSelected && selectedInterests.length >= 3;
                  return (
                    <button
                      key={interest.id}
                      onClick={() => !isDisabled && toggleInterest(interest.id)}
                      disabled={isDisabled}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        isSelected
                          ? 'bg-[#6B9D96] text-white shadow-sm'
                          : isDisabled
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {interest.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 2: Add Members */}
          <div className="px-5 py-6 border-b border-gray-100">
            <h2 className="mb-4 text-gray-900">Add Members</h2>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for friends..."
                value={friendSearchQuery}
                onChange={(e) => setFriendSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6B9D96]/30 transition-shadow"
              />
            </div>

            {/* Selected Friends */}
            {selectedFriends.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {selectedFriends.map((friend) => (
                  <div
                    key={friend.id}
                    className="relative inline-block"
                  >
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <button
                      onClick={() => removeFriend(friend.id)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Friend List */}
            <div className="space-y-2">
              {filteredFriends.map((friend) => {
                const isAdded = selectedFriends.find((f) => f.id === friend.id);
                return (
                  <div
                    key={friend.id}
                    className="flex items-center gap-3 py-2"
                  >
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{friend.name}</p>
                      <p className="text-sm text-gray-500 truncate">{friend.username}</p>
                    </div>
                    <button
                      onClick={() => isAdded ? removeFriend(friend.id) : addFriend(friend)}
                      className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                        isAdded
                          ? 'bg-gray-100 text-gray-700'
                          : 'bg-[#6B9D96] text-white hover:bg-[#5A8C85]'
                      }`}
                    >
                      {isAdded ? 'Added' : 'Add'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 3: Preferences */}
          <div className="px-5 py-6">
            <h2 className="mb-4 text-gray-900">Preferences</h2>

            {/* Open to Meeting Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-900">Open to meeting new groups</p>
                <p className="text-sm text-gray-500">Allow other groups to discover yours</p>
              </div>
              <Switch
                checked={openToMeeting}
                onCheckedChange={setOpenToMeeting}
              />
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <div className="fixed bottom-20 left-0 right-0 px-5 py-4 bg-white border-t border-gray-100">
          <button
            onClick={handleCreateGroup}
            disabled={!groupName.trim()}
            className="w-full py-4 bg-[#6B9D96] text-white rounded-2xl shadow-lg hover:bg-[#5A8C85] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#6B9D96] disabled:active:scale-100 text-center"
          >
            Create Group
          </button>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="w-[90%] max-w-sm rounded-3xl p-8">
          <div className="text-center">
            <div className="text-5xl mb-4">🎉</div>
            <DialogTitle className="text-2xl mb-2">Group Created</DialogTitle>
            <DialogDescription className="text-gray-600 mb-6">
              You can now start chatting and joining events together.
            </DialogDescription>
            <div className="space-y-3">
              <button
                onClick={handleGoToChat}
                className="w-full py-3 bg-[#6B9D96] text-white rounded-xl hover:bg-[#5A8C85] transition-colors flex items-center justify-center"
              >
                Go to Chat
              </button>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center"
              >
                Explore Events
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

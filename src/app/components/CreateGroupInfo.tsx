import { useState } from 'react';
import { ArrowLeft, MapPin, X } from 'lucide-react';

interface CreateGroupInfoProps {
  onBack: () => void;
  onNext: (data: { name: string; tagline: string; neighborhood: string; interests: string[] }) => void;
}

const NEIGHBORHOOD_SUGGESTIONS = [
  'West Village, Manhattan',
  'Williamsburg, Brooklyn',
  'Astoria, Queens',
  'Park Slope, Brooklyn',
  'Upper East Side, Manhattan',
  'Chelsea, Manhattan',
  'Bushwick, Brooklyn',
  'Long Island City, Queens',
  'East Village, Manhattan',
  'DUMBO, Brooklyn',
];

const POPULAR_INTERESTS = [
  'Night out',
  'Brunch',
  'Sports',
  'Fitness',
  'Food',
  'Social',
  'Music',
];

const ALL_INTERESTS = [
  'Night out',
  'Brunch',
  'Sports',
  'Fitness',
  'Food',
  'Social',
  'Music',
  'Coffee',
  'Hiking',
  'Beach',
  'Art',
  'Gaming',
  'Books',
  'Movies',
  'Tennis',
  'Running',
  'Yoga',
  'Travel',
  'Photography',
  'Cooking',
];

export function CreateGroupInfo({ onBack, onNext }: CreateGroupInfoProps) {
  const [groupName, setGroupName] = useState('');
  const [tagline, setTagline] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [showAllInterests, setShowAllInterests] = useState(false);

  const filteredSuggestions = NEIGHBORHOOD_SUGGESTIONS.filter((suggestion) =>
    suggestion.toLowerCase().includes(neighborhood.toLowerCase())
  ).slice(0, 5);

  const handleNeighborhoodChange = (value: string) => {
    setNeighborhood(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSuggestionSelect = (suggestion: string) => {
    setNeighborhood(suggestion);
    setShowSuggestions(false);
  };

  const handleNext = () => {
    if (groupName.trim()) {
      onNext({
        name: groupName,
        tagline: tagline,
        neighborhood: neighborhood,
        interests: selectedInterests,
      });
    }
  };

  const handleInterestClick = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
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
          <h1 className="absolute left-1/2 -translate-x-1/2">Create a Group</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-6">
        {/* Group Name */}
        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-2">Group Name (Only visible to your friends)</label>
          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full px-4 py-3.5 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3FA58C]/30 transition-all"
          />
        </div>

        {/* Tagline */}
        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-2">Tagline (optional)</label>
          <input
            type="text"
            placeholder="One sentence that describes your group"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-4 py-3.5 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3FA58C]/30 transition-all"
          />
        </div>

        {/* Neighborhood / Location */}
        <div className="mb-6 relative">
          <label className="block text-sm text-gray-700 mb-2">Neighborhood</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search neighborhood..."
              value={neighborhood}
              onChange={(e) => handleNeighborhoodChange(e.target.value)}
              onFocus={() => setShowSuggestions(neighborhood.length > 0)}
              className="w-full pl-11 pr-10 py-3.5 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3FA58C]/30 transition-all"
            />
            {neighborhood && (
              <button
                onClick={() => {
                  setNeighborhood('');
                  setShowSuggestions(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          {/* Neighborhood Suggestions */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-20">
              {filteredSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionSelect(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                >
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Interests */}
        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-2">Interests (Select up to 3)</label>
          <div className="flex flex-wrap gap-2">
            {(showAllInterests ? ALL_INTERESTS : POPULAR_INTERESTS).map((interest) => (
              <button
                key={interest}
                onClick={() => handleInterestClick(interest)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedInterests.includes(interest) 
                    ? 'bg-[#3FA58C] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
          <div className="flex justify-end mt-3">
            {!showAllInterests ? (
              <button
                onClick={() => setShowAllInterests(true)}
                className="text-[#3FA58C] text-sm hover:text-[#358A7A] transition-colors"
              >
                Show more
              </button>
            ) : (
              <button
                onClick={() => setShowAllInterests(false)}
                className="text-[#3FA58C] text-sm hover:text-[#358A7A] transition-colors"
              >
                Show less
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="sticky bottom-20 px-5 py-4 bg-white border-t border-gray-100">
        <button
          onClick={handleNext}
          disabled={!groupName.trim()}
          className="w-full py-4 bg-[#3FA58C] text-white rounded-2xl hover:bg-[#358A7A] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#3FA58C] disabled:active:scale-100"
        >
          Next: Add Members
        </button>
      </div>
    </div>
  );
}
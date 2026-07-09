import { useState } from 'react';
import { ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Slider } from './ui/slider';
import { Input } from './ui/input';

type FilterType = 'location' | 'groupSize' | 'age' | 'interest' | 'gender' | null;

interface FilterOption {
  label: string;
  value: string;
}

const locationOptions = [
  // User's specific locations
  { label: 'Manhattan, NY', value: 'manhattan-ny' },
  { label: 'Queens, NY', value: 'queens-ny' },
  { label: 'Bronx, NY', value: 'bronx-ny' },
  { label: 'Brooklyn, NY', value: 'brooklyn-ny' },
  { label: 'Staten Island, NY', value: 'staten-island-ny' },
  { label: 'Hoboken, NJ', value: 'hoboken-nj' },
  { label: 'Southhampton, NY', value: 'southhampton-ny' },
  { label: 'Montauk, NY', value: 'montauk-ny' },
  { label: 'Bridgehampton, NY', value: 'bridgehampton-ny' },
  { label: 'Sagaponack, NY', value: 'sagaponack-ny' },
  // Top 100 US cities
  { label: 'New York, NY', value: 'new-york-ny' },
  { label: 'Los Angeles, CA', value: 'los-angeles-ca' },
  { label: 'Chicago, IL', value: 'chicago-il' },
  { label: 'Houston, TX', value: 'houston-tx' },
  { label: 'Phoenix, AZ', value: 'phoenix-az' },
  { label: 'Philadelphia, PA', value: 'philadelphia-pa' },
  { label: 'San Antonio, TX', value: 'san-antonio-tx' },
  { label: 'San Diego, CA', value: 'san-diego-ca' },
  { label: 'Dallas, TX', value: 'dallas-tx' },
  { label: 'San Jose, CA', value: 'san-jose-ca' },
  { label: 'Austin, TX', value: 'austin-tx' },
  { label: 'Jacksonville, FL', value: 'jacksonville-fl' },
  { label: 'Fort Worth, TX', value: 'fort-worth-tx' },
  { label: 'Columbus, OH', value: 'columbus-oh' },
  { label: 'Charlotte, NC', value: 'charlotte-nc' },
  { label: 'San Francisco, CA', value: 'san-francisco-ca' },
  { label: 'Indianapolis, IN', value: 'indianapolis-in' },
  { label: 'Seattle, WA', value: 'seattle-wa' },
  { label: 'Denver, CO', value: 'denver-co' },
  { label: 'Washington, DC', value: 'washington-dc' },
  { label: 'Boston, MA', value: 'boston-ma' },
  { label: 'El Paso, TX', value: 'el-paso-tx' },
  { label: 'Nashville, TN', value: 'nashville-tn' },
  { label: 'Detroit, MI', value: 'detroit-mi' },
  { label: 'Oklahoma City, OK', value: 'oklahoma-city-ok' },
  { label: 'Portland, OR', value: 'portland-or' },
  { label: 'Las Vegas, NV', value: 'las-vegas-nv' },
  { label: 'Memphis, TN', value: 'memphis-tn' },
  { label: 'Louisville, KY', value: 'louisville-ky' },
  { label: 'Baltimore, MD', value: 'baltimore-md' },
  { label: 'Milwaukee, WI', value: 'milwaukee-wi' },
  { label: 'Albuquerque, NM', value: 'albuquerque-nm' },
  { label: 'Tucson, AZ', value: 'tucson-az' },
  { label: 'Fresno, CA', value: 'fresno-ca' },
  { label: 'Mesa, AZ', value: 'mesa-az' },
  { label: 'Sacramento, CA', value: 'sacramento-ca' },
  { label: 'Atlanta, GA', value: 'atlanta-ga' },
  { label: 'Kansas City, MO', value: 'kansas-city-mo' },
  { label: 'Colorado Springs, CO', value: 'colorado-springs-co' },
  { label: 'Raleigh, NC', value: 'raleigh-nc' },
  { label: 'Omaha, NE', value: 'omaha-ne' },
  { label: 'Miami, FL', value: 'miami-fl' },
  { label: 'Long Beach, CA', value: 'long-beach-ca' },
  { label: 'Virginia Beach, VA', value: 'virginia-beach-va' },
  { label: 'Oakland, CA', value: 'oakland-ca' },
  { label: 'Minneapolis, MN', value: 'minneapolis-mn' },
  { label: 'Tulsa, OK', value: 'tulsa-ok' },
  { label: 'Tampa, FL', value: 'tampa-fl' },
  { label: 'Arlington, TX', value: 'arlington-tx' },
  { label: 'New Orleans, LA', value: 'new-orleans-la' },
  { label: 'Wichita, KS', value: 'wichita-ks' },
  { label: 'Cleveland, OH', value: 'cleveland-oh' },
  { label: 'Bakersfield, CA', value: 'bakersfield-ca' },
  { label: 'Aurora, CO', value: 'aurora-co' },
  { label: 'Anaheim, CA', value: 'anaheim-ca' },
  { label: 'Honolulu, HI', value: 'honolulu-hi' },
  { label: 'Santa Ana, CA', value: 'santa-ana-ca' },
  { label: 'Riverside, CA', value: 'riverside-ca' },
  { label: 'Corpus Christi, TX', value: 'corpus-christi-tx' },
  { label: 'Lexington, KY', value: 'lexington-ky' },
  { label: 'Stockton, CA', value: 'stockton-ca' },
  { label: 'Henderson, NV', value: 'henderson-nv' },
  { label: 'Saint Paul, MN', value: 'saint-paul-mn' },
  { label: 'St. Louis, MO', value: 'st-louis-mo' },
  { label: 'Cincinnati, OH', value: 'cincinnati-oh' },
  { label: 'Pittsburgh, PA', value: 'pittsburgh-pa' },
  { label: 'Greensboro, NC', value: 'greensboro-nc' },
  { label: 'Anchorage, AK', value: 'anchorage-ak' },
  { label: 'Plano, TX', value: 'plano-tx' },
  { label: 'Lincoln, NE', value: 'lincoln-ne' },
  { label: 'Orlando, FL', value: 'orlando-fl' },
  { label: 'Irvine, CA', value: 'irvine-ca' },
  { label: 'Newark, NJ', value: 'newark-nj' },
  { label: 'Durham, NC', value: 'durham-nc' },
  { label: 'Chula Vista, CA', value: 'chula-vista-ca' },
  { label: 'Toledo, OH', value: 'toledo-oh' },
  { label: 'Fort Wayne, IN', value: 'fort-wayne-in' },
  { label: 'St. Petersburg, FL', value: 'st-petersburg-fl' },
  { label: 'Laredo, TX', value: 'laredo-tx' },
  { label: 'Jersey City, NJ', value: 'jersey-city-nj' },
  { label: 'Chandler, AZ', value: 'chandler-az' },
  { label: 'Madison, WI', value: 'madison-wi' },
  { label: 'Lubbock, TX', value: 'lubbock-tx' },
  { label: 'Scottsdale, AZ', value: 'scottsdale-az' },
  { label: 'Reno, NV', value: 'reno-nv' },
  { label: 'Buffalo, NY', value: 'buffalo-ny' },
  { label: 'Gilbert, AZ', value: 'gilbert-az' },
  { label: 'Glendale, AZ', value: 'glendale-az' },
  { label: 'North Las Vegas, NV', value: 'north-las-vegas-nv' },
  { label: 'Winston-Salem, NC', value: 'winston-salem-nc' },
  { label: 'Chesapeake, VA', value: 'chesapeake-va' },
  { label: 'Norfolk, VA', value: 'norfolk-va' },
  { label: 'Fremont, CA', value: 'fremont-ca' },
  { label: 'Garland, TX', value: 'garland-tx' },
  { label: 'Irving, TX', value: 'irving-tx' },
  { label: 'Hialeah, FL', value: 'hialeah-fl' },
  { label: 'Richmond, VA', value: 'richmond-va' },
  { label: 'Boise, ID', value: 'boise-id' },
  { label: 'Spokane, WA', value: 'spokane-wa' },
  { label: 'Baton Rouge, LA', value: 'baton-rouge-la' },
];

const interestOptions = [
  // Nightlife & Going Out
  { label: 'Night out', value: 'night-out' },
  { label: 'Clubbing', value: 'clubbing' },
  { label: 'Bar hopping', value: 'bar-hopping' },
  { label: 'Rooftop drinks', value: 'rooftop-drinks' },
  { label: 'Speakeasy', value: 'speakeasy' },
  { label: 'Dive bar night', value: 'dive-bar-night' },
  { label: 'Karaoke', value: 'karaoke' },
  { label: 'Live music', value: 'live-music' },
  { label: 'Happy hour', value: 'happy-hour' },
  { label: 'Cocktail lounge', value: 'cocktail-lounge' },
  { label: 'Sports bar', value: 'sports-bar' },
  { label: 'Brewery visit', value: 'brewery-visit' },
  { label: 'Wine night', value: 'wine-night' },
  { label: 'Comedy show', value: 'comedy-show' },
  { label: 'Trivia night', value: 'trivia-night' },
  { label: 'Late-night diner', value: 'late-night-diner' },
  { label: 'After-party', value: 'after-party' },
  { label: 'Sunset drinks', value: 'sunset-drinks' },
  { label: 'Silent disco', value: 'silent-disco' },
  { label: 'DJ set', value: 'dj-set' },
  // Food & Drink
  { label: 'Dinner', value: 'dinner' },
  { label: 'Lunch', value: 'lunch' },
  { label: 'Brunch', value: 'brunch' },
  { label: 'Bottomless brunch', value: 'bottomless-brunch' },
  { label: 'Breakfast', value: 'breakfast' },
  { label: 'Tasting menu', value: 'tasting-menu' },
  { label: 'Food festival', value: 'food-festival' },
  { label: 'Pizza night', value: 'pizza-night' },
  { label: 'Taco Tuesday', value: 'taco-tuesday' },
  { label: 'Sushi night', value: 'sushi-night' },
  { label: 'Steakhouse', value: 'steakhouse' },
  { label: 'Ramen run', value: 'ramen-run' },
  { label: 'Coffee crawl', value: 'coffee-crawl' },
  { label: 'Ice cream stop', value: 'ice-cream-stop' },
  { label: 'Street food market', value: 'street-food-market' },
  { label: 'Dessert night', value: 'dessert-night' },
  { label: 'BYOB dinner', value: 'byob-dinner' },
  { label: 'Cooking class', value: 'cooking-class' },
  { label: 'Potluck', value: 'potluck' },
  { label: 'Wine & cheese', value: 'wine-cheese' },
  // Active & Sports
  { label: 'Pickleball', value: 'pickleball' },
  { label: 'Tennis', value: 'tennis' },
  { label: 'Basketball', value: 'basketball' },
  { label: 'Spikeball', value: 'spikeball' },
  { label: 'Soccer', value: 'soccer' },
  { label: 'Volleyball', value: 'volleyball' },
  { label: 'Bowling', value: 'bowling' },
  { label: 'Mini golf', value: 'mini-golf' },
  { label: 'Pool / billiards', value: 'pool-billiards' },
  { label: 'Darts', value: 'darts' },
  { label: 'Ping pong', value: 'ping-pong' },
  { label: 'Golf simulator', value: 'golf-simulator' },
  { label: 'Batting cages', value: 'batting-cages' },
  { label: 'Rock climbing', value: 'rock-climbing' },
  { label: 'Yoga class', value: 'yoga-class' },
  { label: 'Pilates', value: 'pilates' },
  { label: 'Cycling class', value: 'cycling-class' },
  { label: 'Run club', value: 'run-club' },
  { label: 'Gym session', value: 'gym-session' },
  { label: 'Hike', value: 'hike' },
  // Outdoor & Daytime
  { label: 'Picnic in the park', value: 'picnic-in-the-park' },
  { label: 'Beach day', value: 'beach-day' },
  { label: 'Boat day', value: 'boat-day' },
  { label: 'Pool day', value: 'pool-day' },
  { label: 'Farmers market', value: 'farmers-market' },
  { label: 'Hiking trail', value: 'hiking-trail' },
  { label: 'Day trip', value: 'day-trip' },
  { label: 'Rooftop hang', value: 'rooftop-hang' },
  { label: 'Outdoor concert', value: 'outdoor-concert' },
  { label: 'Sunset walk', value: 'sunset-walk' },
  { label: 'Rollerblading', value: 'rollerblading' },
  { label: 'Camping', value: 'camping' },
  { label: 'Bonfire', value: 'bonfire' },
  { label: 'Skate park', value: 'skate-park' },
  { label: 'Nature walk', value: 'nature-walk' },
  { label: 'Jet skiing', value: 'jet-skiing' },
  { label: 'Kayaking', value: 'kayaking' },
  { label: 'Vineyard tour', value: 'vineyard-tour' },
  { label: 'Outdoor workout', value: 'outdoor-workout' },
  { label: 'Garden brunch', value: 'garden-brunch' },
  // Chill & Social
  { label: 'Movie night', value: 'movie-night' },
  { label: 'Game night', value: 'game-night' },
  { label: 'Cards night', value: 'cards-night' },
  { label: 'Board games', value: 'board-games' },
  { label: 'House party', value: 'house-party' },
  { label: 'Wine night in', value: 'wine-night-in' },
  { label: 'Netflix marathon', value: 'netflix-marathon' },
  { label: 'Trivia at home', value: 'trivia-at-home' },
  { label: 'BBQ', value: 'bbq' },
  { label: 'Spa day', value: 'spa-day' },
  { label: 'Chill night in', value: 'chill-night-in' },
  { label: 'Paint & sip', value: 'paint-sip' },
  { label: 'Charcuterie night', value: 'charcuterie-night' },
  { label: 'Book club', value: 'book-club' },
  { label: 'Coffee hang', value: 'coffee-hang' },
  { label: 'Rooftop chill', value: 'rooftop-chill' },
  { label: 'Study session', value: 'study-session' },
  { label: 'Work session', value: 'work-session' },
  { label: 'Vision board night', value: 'vision-board-night' },
  { label: 'Sunday reset', value: 'sunday-reset' },
];

const filterOptions = {
  location: locationOptions,
  interest: interestOptions,
  groupSize: Array.from({ length: 11 }, (_, i) => ({
    label: `${i + 2}`,
    value: `${i + 2}`,
  })),
  gender: [
    { label: 'Men', value: 'men' },
    { label: 'Women', value: 'women' },
    { label: 'Mixed', value: 'coed' },
  ],
};

interface FilterBarProps {
  onFilterChange?: (filters: FilterState) => void;
}

export interface FilterState {
  location: string;
  groupSize: [number, number];
  interest: string[];
  gender: string[];
  age: [number, number];
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [openFilter, setOpenFilter] = useState<FilterType>(null);
  const [isComprehensiveFilterOpen, setIsComprehensiveFilterOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState<Record<string, string[]>>({
    location: [],
    groupSize: [],
    interest: [],
    gender: [],
  });
  const [ageRange, setAgeRange] = useState<[number, number]>([18, 70]);
  const [tempAgeRange, setTempAgeRange] = useState<[number, number]>([18, 70]);
  const [groupSizeRange, setGroupSizeRange] = useState<[number, number]>([2, 12]);
  const [tempGroupSizeRange, setTempGroupSizeRange] = useState<[number, number]>([2, 12]);
  const [locationSearch, setLocationSearch] = useState('');
  const [interestSearch, setInterestSearch] = useState('');

  const handleFilterClick = (filter: Exclude<FilterType, null>) => {
    if (filter === 'age') {
      setTempAgeRange(ageRange);
    }
    if (filter === 'groupSize') {
      setTempGroupSizeRange(groupSizeRange);
    }
    if (filter === 'location') {
      setLocationSearch('');
    }
    if (filter === 'interest') {
      setInterestSearch('');
    }
    setOpenFilter(filter);
  };

  const handleOptionToggle = (filterType: 'location' | 'groupSize' | 'interest' | 'gender', value: string) => {
    setSelectedValues((prev) => {
      const currentValues = prev[filterType] || [];
      const isSelected = currentValues.includes(value);
      
      const newValues = {
        ...prev,
        [filterType]: isSelected
          ? currentValues.filter((v) => v !== value)
          : [...currentValues, value],
      };
      
      // Notify parent of filter change
      if (onFilterChange) {
        onFilterChange({
          location: newValues.location,
          groupSize: groupSizeRange,
          interest: newValues.interest,
          gender: newValues.gender,
          age: ageRange,
        });
      }
      
      return newValues;
    });
  };

  const handleAgeApply = () => {
    setAgeRange(tempAgeRange);
    setOpenFilter(null);
    
    // Notify parent of filter change
    if (onFilterChange) {
      onFilterChange({
        location: selectedValues.location,
        groupSize: groupSizeRange,
        interest: selectedValues.interest,
        gender: selectedValues.gender,
        age: tempAgeRange,
      });
    }
  };

  const handleGroupSizeApply = () => {
    setGroupSizeRange(tempGroupSizeRange);
    setOpenFilter(null);
    
    // Notify parent of filter change
    if (onFilterChange) {
      onFilterChange({
        location: selectedValues.location,
        groupSize: tempGroupSizeRange,
        interest: selectedValues.interest,
        gender: selectedValues.gender,
        age: ageRange,
      });
    }
  };

  const getFilterLabel = (filterType: Exclude<FilterType, null>) => {
    const labels: Record<Exclude<FilterType, null>, string> = {
      location: 'Location',
      groupSize: 'Group Size',
      age: 'Age',
      interest: 'Interest',
      gender: 'Gender',
    };
    return labels[filterType];
  };

  const filteredLocationOptions = locationOptions.filter((option) =>
    option.label.toLowerCase().includes(locationSearch.toLowerCase())
  );

  const filteredInterestOptions = interestOptions.filter((option) =>
    option.label.toLowerCase().includes(interestSearch.toLowerCase())
  );

  const handleComprehensiveFilterOpen = () => {
    setIsComprehensiveFilterOpen(true);
  };

  return (
    <>
      <div className="flex items-center gap-1.5 px-4 py-3 overflow-x-auto scrollbar-hide">
        <button 
          onClick={handleComprehensiveFilterOpen}
          className="flex items-center justify-center w-10 h-10 rounded-lg bg-[rgb(255,255,255)] border border-border flex-shrink-0"
        >
          <SlidersHorizontal className="w-5 h-5 text-[rgb(107,157,150)]" />
        </button>
        <FilterButton
          label="Location"
          onClick={() => handleFilterClick('location')}
          isActive={openFilter === 'location'}
        />
        <FilterButton
          label="Group Size"
          onClick={() => handleFilterClick('groupSize')}
          isActive={openFilter === 'groupSize'}
        />
        <FilterButton
          label="Age"
          onClick={() => handleFilterClick('age')}
          isActive={openFilter === 'age'}
        />
        <FilterButton
          label="Interest"
          onClick={() => handleFilterClick('interest')}
          isActive={openFilter === 'interest'}
        />
        <FilterButton
          label="Gender"
          onClick={() => handleFilterClick('gender')}
          isActive={openFilter === 'gender'}
        />
      </div>

      {/* Filter Sheet */}
      <Sheet open={openFilter !== null} onOpenChange={(open) => !open && setOpenFilter(null)}>
        <SheetContent side="bottom" className="max-h-[70vh] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{openFilter && getFilterLabel(openFilter)}</SheetTitle>
            <SheetDescription>
              {openFilter === 'age' && 'Select the age range you\'re open to meeting'}
              {openFilter === 'groupSize' && 'Select the group size you\'re looking for'}
              {openFilter === 'location' && 'Search and select locations'}
              {openFilter === 'interest' && 'Search and select activities you\'re interested in'}
              {openFilter === 'gender' && 'Select the gender preferences for your group'}
            </SheetDescription>
          </SheetHeader>
          
          {openFilter === 'age' ? (
            <div className="mt-6 px-2">
              <p className="text-center text-muted-foreground mb-8">
                Select the range you're open to meeting
              </p>
              
              <div className="relative px-8 mb-8">
                {/* Age numbers positioned above slider thumbs */}
                <div className="relative h-12 mb-2 mx-4">
                  <div
                    className="absolute text-3xl transform -translate-x-1/2"
                    style={{
                      left: `${((tempAgeRange[0] - 18) / (70 - 18)) * 100}%`,
                    }}
                  >
                    {tempAgeRange[0]}
                  </div>
                  <div
                    className="absolute text-3xl transform -translate-x-1/2"
                    style={{
                      left: `${((tempAgeRange[1] - 18) / (70 - 18)) * 100}%`,
                    }}
                  >
                    {tempAgeRange[1]}
                  </div>
                </div>

                <Slider
                  min={18}
                  max={70}
                  step={1}
                  value={tempAgeRange}
                  onValueChange={(value) => setTempAgeRange(value as [number, number])}
                  className="w-full"
                />
              </div>

              <div className="flex justify-center mb-8">
                <button
                  onClick={handleAgeApply}
                  className="w-3/4 max-w-xs py-3.5 rounded-full bg-[rgb(107,157,150)] text-white text-center text-lg font-bold uppercase"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          ) : openFilter === 'groupSize' ? (
            <div className="mt-6 px-2">
              <p className="text-center text-muted-foreground mb-8">
                Select the group size range
              </p>
              
              <div className="relative px-8 mb-8">
                {/* Group size numbers positioned above slider thumbs */}
                <div className="relative h-12 mb-2 mx-4">
                  <div
                    className="absolute text-3xl transform -translate-x-1/2"
                    style={{
                      left: `${((tempGroupSizeRange[0] - 2) / (12 - 2)) * 100}%`,
                    }}
                  >
                    {tempGroupSizeRange[0]}
                  </div>
                  <div
                    className="absolute text-3xl transform -translate-x-1/2"
                    style={{
                      left: `${((tempGroupSizeRange[1] - 2) / (12 - 2)) * 100}%`,
                    }}
                  >
                    {tempGroupSizeRange[1]}
                  </div>
                </div>

                <Slider
                  min={2}
                  max={12}
                  step={1}
                  value={tempGroupSizeRange}
                  onValueChange={(value) => setTempGroupSizeRange(value as [number, number])}
                  className="w-full"
                />
              </div>

              <div className="flex justify-center mb-8">
                <button
                  onClick={handleGroupSizeApply}
                  className="w-3/4 max-w-xs py-3.5 rounded-full bg-[rgb(107,157,150)] text-white text-center text-lg font-bold uppercase"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          ) : openFilter === 'location' ? (
            <div className="mt-6 px-2">
              {/* Search bar - fixed position */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search locations..."
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  className="pl-10 py-6 rounded-lg"
                />
              </div>

              {/* Filtered location options */}
              <div className="min-h-[300px]">
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {locationSearch.trim() !== '' ? (
                    <>
                      {filteredLocationOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleOptionToggle('location', option.value)}
                          className={`w-full px-4 py-3 rounded-lg border text-left transition-colors ${
                            selectedValues.location?.includes(option.value)
                              ? 'bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white'
                              : 'bg-white border-border hover:border-[rgb(107,157,150)]'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                      {filteredLocationOptions.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          No locations found
                        </div>
                      )}
                    </>
                  ) : selectedValues.location && selectedValues.location.length > 0 ? (
                    <>
                      <div className="text-sm text-muted-foreground mb-2 px-4">Selected:</div>
                      {selectedValues.location.map((value) => {
                        const option = filterOptions.location.find(opt => opt.value === value);
                        return option ? (
                          <button
                            key={option.value}
                            onClick={() => handleOptionToggle('location', option.value)}
                            className="w-full px-4 py-3 rounded-lg border text-left transition-colors bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white"
                          >
                            {option.label}
                          </button>
                        ) : null;
                      })}
                      <div className="text-sm text-muted-foreground mt-4 mb-2 px-4 italic">
                        Start typing to search for more locations...
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground italic">
                      Start typing to search locations...
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : openFilter === 'interest' ? (
            <div className="mt-6 px-2">
              {/* Search bar - fixed position */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search activities..."
                  value={interestSearch}
                  onChange={(e) => setInterestSearch(e.target.value)}
                  className="pl-10 py-6 rounded-lg"
                />
              </div>

              {/* Filtered interest options */}
              <div className="min-h-[300px]">
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {interestSearch.trim() !== '' ? (
                    <>
                      {filteredInterestOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleOptionToggle('interest', option.value)}
                          className={`w-full px-4 py-3 rounded-lg border text-left transition-colors ${
                            selectedValues.interest?.includes(option.value)
                              ? 'bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white'
                              : 'bg-white border-border hover:border-[rgb(107,157,150)]'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                      {filteredInterestOptions.length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          No activities found
                        </div>
                      )}
                    </>
                  ) : selectedValues.interest && selectedValues.interest.length > 0 ? (
                    <>
                      <div className="text-sm text-muted-foreground mb-2 px-4">Selected:</div>
                      {selectedValues.interest.map((value) => {
                        const option = filterOptions.interest.find(opt => opt.value === value);
                        return option ? (
                          <button
                            key={option.value}
                            onClick={() => handleOptionToggle('interest', option.value)}
                            className="w-full px-4 py-3 rounded-lg border text-left transition-colors bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white"
                          >
                            {option.label}
                          </button>
                        ) : null;
                      })}
                      <div className="text-sm text-muted-foreground mt-4 mb-2 px-4 italic">
                        Start typing to search for more activities...
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground italic">
                      Start typing to search activities...
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : openFilter === 'gender' ? (
            <div className="mt-6 px-2 space-y-1">
              {filterOptions.gender.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleOptionToggle('gender', option.value)}
                  className="w-full flex items-center justify-between px-4 py-5 hover:bg-accent/50 transition-colors"
                >
                  <span className="text-lg text-muted-foreground">
                    {option.label}
                  </span>
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                    selectedValues.gender?.includes(option.value)
                      ? 'bg-[rgb(107,157,150)] border-[rgb(107,157,150)]'
                      : 'border-muted-foreground/30 bg-white'
                  }`}>
                    {selectedValues.gender?.includes(option.value) && (
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-2">
              {openFilter &&
                openFilter !== 'age' &&
                openFilter !== 'groupSize' &&
                filterOptions[openFilter as keyof typeof filterOptions]?.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleOptionToggle(openFilter as 'location' | 'groupSize' | 'interest' | 'gender', option.value)}
                    className={`w-full px-4 py-3 rounded-lg border text-left transition-colors ${
                      selectedValues[openFilter as keyof typeof selectedValues]?.includes(option.value)
                        ? 'bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white'
                        : 'bg-white border-border hover:border-[rgb(107,157,150)]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Comprehensive Filter Sheet - Main Menu */}
      <Sheet open={isComprehensiveFilterOpen} onOpenChange={(open) => !open && setIsComprehensiveFilterOpen(false)}>
        <SheetContent side="bottom" className="h-[90vh]">
          <SheetHeader className="border-b pb-4">
            <SheetTitle className="text-center text-xl">Filter Preferences</SheetTitle>
            <SheetDescription className="sr-only">
              Select a filter category to customize your group search preferences
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 px-2">
            <h3 className="text-lg mb-4 px-2">Group Preferences</h3>
            
            <div className="space-y-0 divide-y">
              {/* Location Filter Row */}
              <button
                onClick={() => {
                  setIsComprehensiveFilterOpen(false);
                  handleFilterClick('location');
                }}
                className="w-full py-5 px-2 flex items-center justify-between hover:bg-accent/30 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {selectedValues.location && selectedValues.location.length > 0
                      ? `${selectedValues.location.length} selected`
                      : 'Any location'}
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
              </button>

              {/* Group Size Filter Row */}
              <button
                onClick={() => {
                  setIsComprehensiveFilterOpen(false);
                  handleFilterClick('groupSize');
                }}
                className="w-full py-5 px-2 flex items-center justify-between hover:bg-accent/30 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">Group Size</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {groupSizeRange[0] === 2 && groupSizeRange[1] === 12
                      ? 'Any size'
                      : `${groupSizeRange[0]}-${groupSizeRange[1]} people`}
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
              </button>

              {/* Age Filter Row */}
              <button
                onClick={() => {
                  setIsComprehensiveFilterOpen(false);
                  handleFilterClick('age');
                }}
                className="w-full py-5 px-2 flex items-center justify-between hover:bg-accent/30 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">Age Range</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {ageRange[0] === 18 && ageRange[1] === 70
                      ? 'Any age'
                      : `${ageRange[0]}-${ageRange[1]}`}
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
              </button>

              {/* Interest Filter Row */}
              <button
                onClick={() => {
                  setIsComprehensiveFilterOpen(false);
                  handleFilterClick('interest');
                }}
                className="w-full py-5 px-2 flex items-center justify-between hover:bg-accent/30 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">Interest</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {selectedValues.interest && selectedValues.interest.length > 0
                      ? `${selectedValues.interest.length} selected`
                      : 'Any activity'}
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
              </button>

              {/* Gender Filter Row */}
              <button
                onClick={() => {
                  setIsComprehensiveFilterOpen(false);
                  handleFilterClick('gender');
                }}
                className="w-full py-5 px-2 flex items-center justify-between hover:bg-accent/30 transition-colors"
              >
                <div className="text-left">
                  <div className="font-medium">Gender</div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {selectedValues.gender && selectedValues.gender.length > 0
                      ? selectedValues.gender.map(g => {
                          const opt = filterOptions.gender.find(o => o.value === g);
                          return opt?.label;
                        }).join(', ')
                      : 'Any gender'}
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

function FilterButton({
  label,
  onClick,
  isActive,
}: {
  label: string;
  onClick: () => void;
  isActive?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-full border-2 whitespace-nowrap flex-shrink-0 transition-colors ${
        isActive
          ? 'bg-[rgb(255,255,255)] border-[rgb(107,157,150)]'
          : 'bg-[rgb(255,255,255)] border-border'
      }`}
    >
      <span className="text-sm">{label}</span>
      <ChevronDown className="w-4 h-4" />
    </button>
  );
}

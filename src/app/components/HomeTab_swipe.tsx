import { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { FilterState } from './FilterBar';
import { GroupSelector, UserGroup } from './GroupSelector';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { MeshLogoAnimation } from './MeshLogoAnimation';
import { EmptyState } from './EmptyState';
import { X, SlidersHorizontal, Users, MapPin, Calendar, UserCheck, Heart, Search, ChevronDown } from 'lucide-react';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { mockGroups, GroupData } from '../data/mockGroups';
import { topUSCities } from '../data/cities';
import { popularActivities } from '../data/activities';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeTabProps {
  currentGroupIndex: number;
  setCurrentGroupIndex: (index: number) => void;
  seenGroupTitles: Set<string>;
  setSeenGroupTitles: (titles: Set<string>) => void;
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  userGroups: UserGroup[];
}

export function HomeTab({ 
  currentGroupIndex, 
  setCurrentGroupIndex, 
  seenGroupTitles, 
  setSeenGroupTitles,
  filters,
  setFilters,
  userGroups
}: HomeTabProps) {
  const [currentMemberIndex, setCurrentMemberIndex] = useState(0);
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [showMeshAnimation, setShowMeshAnimation] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasInitiallyMounted, setHasInitiallyMounted] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>(['manhattan-project']);
  const groupSelectorRef = useRef<HTMLDivElement>(null);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [activeFilterDetail, setActiveFilterDetail] = useState<'location' | 'groupSize' | 'age' | 'interest' | 'gender' | null>(null);
  const [locationSearch, setLocationSearch] = useState('');
  const [interestSearch, setInterestSearch] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const x = useMotionValue(0);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    setHasInitiallyMounted(true);
  }, []);

  useEffect(() => {
    setCurrentMemberIndex(0);
  }, [currentGroupIndex]);

  const filteredGroups = useMemo(() => {
    return mockGroups.filter((group) => {
      if (filters.location && filters.location !== group.metadata.location) return false;
      if (group.metadata.groupSize < filters.groupSize[0] || group.metadata.groupSize > filters.groupSize[1]) return false;
      if (filters.interest.length > 0) {
        const hasMatchingInterest = filters.interest.some(interest => 
          group.metadata.interests.includes(interest)
        );
        if (!hasMatchingInterest) return false;
      }
      if (filters.gender.length > 0) {
        if (!filters.gender.includes(group.metadata.gender)) return false;
      }
      const groupMinAge = group.metadata.ageRange[0];
      const groupMaxAge = group.metadata.ageRange[1];
      if (groupMaxAge < filters.age[0] || groupMinAge > filters.age[1]) return false;
      return true;
    });
  }, [filters]);

  const displayGroups = filteredGroups.length > 0 ? filteredGroups : mockGroups;

  const unseenGroups = useMemo(() => {
    return displayGroups.filter(group => !seenGroupTitles.has(group.title));
  }, [displayGroups, seenGroupTitles]);

  const groups: GroupData[] = unseenGroups;
  const showEmptyState = unseenGroups.length === 0;

  useEffect(() => {
    setCurrentGroupIndex(0);
  }, [unseenGroups.length]);

  const currentGroup = groups.length > 0 ? groups[currentGroupIndex % groups.length] : null;
  const currentMember = currentGroup?.profiles[currentMemberIndex];
  const totalMembers = currentGroup?.profiles.length || 0;
  
  // Calculate next and previous members for card stacking
  const nextMemberIndex = currentMemberIndex < totalMembers - 1 ? currentMemberIndex + 1 : 0;
  const prevMemberIndex = currentMemberIndex > 0 ? currentMemberIndex - 1 : totalMembers - 1;
  const nextMember = currentGroup?.profiles[nextMemberIndex];
  const prevMember = currentGroup?.profiles[prevMemberIndex];

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    
    setIsDragging(false);
    
    if (Math.abs(info.offset.x) > swipeThreshold) {
      if (info.offset.x > 0) {
        setSwipeDirection('right');
        setTimeout(() => {
          handlePreviousMember();
          setSwipeDirection(null);
        }, 250);
      } else {
        setSwipeDirection('left');
        setTimeout(() => {
          handleNextMember();
          setSwipeDirection(null);
        }, 250);
      }
    }
  };
  
  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleNextMember = () => {
    if (currentMemberIndex < totalMembers - 1) {
      setCurrentMemberIndex(currentMemberIndex + 1);
    } else {
      // Loop back to first profile
      setCurrentMemberIndex(0);
    }
  };

  const handlePreviousMember = () => {
    if (currentMemberIndex > 0) {
      setCurrentMemberIndex(currentMemberIndex - 1);
    } else {
      // Loop to last profile
      setCurrentMemberIndex(totalMembers - 1);
    }
  };

  const handleSkip = () => {
    if (!isTransitioning && groups.length > 0 && currentGroup) {
      setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentGroupIndex(0);
        setCurrentMemberIndex(0);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleMesh = () => {
    if (!isTransitioning && !showMeshAnimation && groups.length > 0 && currentGroup) {
      setIsTransitioning(true);
      setShowMeshAnimation(true);
      
      setTimeout(() => {
        setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
        setCurrentGroupIndex(0);
        setCurrentMemberIndex(0);
      }, 100);
      
      setTimeout(() => {
        setShowMeshAnimation(false);
        setIsTransitioning(false);
      }, 1000);
    }
  };

  const handleReviewSkipped = () => {
    setSeenGroupTitles(new Set());
    setCurrentGroupIndex(0);
    setCurrentMemberIndex(0);
  };

  const handleChangeFilters = () => {
    groupSelectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!currentGroup) {
    return (
      <div className="flex flex-col h-full relative bg-[#FAFAFA]">
        <div ref={groupSelectorRef} className="p-4 pb-2 flex items-center gap-2">
          <button 
            onClick={() => setShowFilterSheet(true)}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-white border border-border flex-shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5 text-[rgb(107,157,150)]" />
          </button>
          <div className="flex-1">
            <GroupSelector 
              selectedGroups={selectedGroups}
              onGroupsChange={setSelectedGroups}
              userGroups={userGroups}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          <EmptyState 
            onChangeFilters={handleChangeFilters}
            onReviewSkipped={handleReviewSkipped}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]">
      {/* Header with Filter and Group Selector - Fixed */}
      <div className="bg-white border-b border-border flex-shrink-0">
        <div ref={groupSelectorRef} className="p-3 flex items-center gap-2">
          <button 
            onClick={() => setShowFilterSheet(true)}
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-border flex-shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5 text-[rgb(107,157,150)]" />
          </button>
          <div className="flex-1">
            <GroupSelector 
              selectedGroups={selectedGroups}
              onGroupsChange={setSelectedGroups}
              userGroups={userGroups}
            />
          </div>
        </div>
      </div>
      
      {/* Main Content - No Scrolling */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col p-3 pb-1 min-h-0">
          {/* Swipeable Card Stack - Compressed */}
          <div className="flex-1 w-full mb-3 min-h-0 relative">
            {/* Next Card (Right swipe reveals this - previous member) - Only show while dragging */}
            {prevMember && isDragging && (
              <motion.div
                className="absolute inset-0 w-full h-full will-change-transform"
                style={{ 
                  scale: prevCardScale,
                  opacity: prevCardOpacity,
                  zIndex: 0
                }}
              >
                <motion.div 
                  className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl"
                  style={{
                    filter: prevCardBlur
                  }}
                >
                  <ImageWithFallback
                    src={prevMember.images[0]}
                    alt={prevMember.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                </motion.div>
              </motion.div>
            )}

            {/* Next Card (Left swipe reveals this - next member) - Only show while dragging */}
            {nextMember && isDragging && (
              <motion.div
                className="absolute inset-0 w-full h-full will-change-transform"
                style={{ 
                  scale: nextCardScale,
                  opacity: nextCardOpacity,
                  zIndex: 0
                }}
              >
                <motion.div 
                  className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl"
                  style={{
                    filter: nextCardBlur
                  }}
                >
                  <ImageWithFallback
                    src={nextMember.images[0]}
                    alt={nextMember.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                </motion.div>
              </motion.div>
            )}

            {/* Current Card */}
            <AnimatePresence initial={false}>
              <motion.div
                key={`${currentGroupIndex}-${currentMemberIndex}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: 1 }}
              >
                {currentMember && (
                  <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.7}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    style={{ x, rotate, opacity }}
                    className="w-full h-full cursor-grab active:cursor-grabbing"
                  >
                    <div 
                      className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl"
                      onClick={() => setSelectedProfile(currentMember)}
                    >
                      <ImageWithFallback
                        src={currentMember.images[0]}
                        alt={currentMember.name}
                        className="w-full h-full object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />

                      {/* Progress Dots */}
                      <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 px-3">
                        {Array.from({ length: totalMembers }).map((_, idx) => (
                          <div
                            key={idx}
                            className="h-0.5 flex-1 rounded-full transition-all"
                            style={{
                              backgroundColor: idx === currentMemberIndex ? 'white' : 'rgba(255, 255, 255, 0.3)',
                              maxWidth: '50px',
                            }}
                          />
                        ))}
                      </div>

                      {/* Member Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <div className="flex items-baseline gap-2 mb-0.5">
                          <h3 className="text-[24px] font-semibold">{currentMember.name}</h3>
                          <span className="text-[20px] font-normal">{currentMember.age}</span>
                        </div>
                        <p className="text-[13px] text-white/90">{currentMember.college}</p>
                        {currentMember.bio && (
                          <p className="text-[12px] text-white/80 mt-1.5 line-clamp-2 max-w-[85%]">
                            {currentMember.bio}
                          </p>
                        )}
                      </div>

                      {/* Swipe Indicators */}
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <ChevronDown className="w-5 h-5 text-white rotate-90" />
                        </div>
                      </div>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-30">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <ChevronDown className="w-5 h-5 text-white -rotate-90" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Compact Group Info */}
          <div className="bg-white rounded-xl p-3 mb-2 shadow-sm flex-shrink-0">
            <div className="flex items-start justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-[14px] text-foreground">{currentGroup.title}</h3>
                <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#6B9D96]/10">
                  <Users className="w-3 h-3 text-[#6B9D96]" />
                  <span className="text-[11px] font-medium text-[#6B9D96]">{totalMembers}</span>
                </div>
              </div>
              <span className="text-[12px] text-muted-foreground">{currentGroup.distance}</span>
            </div>
            {currentGroup.neighborhood && (
              <div className="flex items-center gap-1 mb-1.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-[12px] text-muted-foreground">{currentGroup.neighborhood}</span>
              </div>
            )}
            <p className="text-[13px] text-foreground/80 line-clamp-2 mb-2">{currentGroup.description}</p>
            
            <div className="flex flex-wrap gap-1.5">
              {currentGroup.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[11px] text-foreground"
                >
                  {tag}
                </span>
              ))}
              {currentGroup.tags.length > 3 && (
                <span className="px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[11px] text-foreground">
                  +{currentGroup.tags.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Fixed Action Buttons - Above Bottom Nav */}
        <div className="px-3 pb-20 bg-[#FAFAFA] flex-shrink-0">
          <div className="flex gap-2.5">
            <button
              onClick={handleSkip}
              disabled={isTransitioning}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border-2 border-[#E5E7EB] bg-white transition-all active:scale-95 disabled:opacity-50 shadow-sm"
            >
              <X className="w-5 h-5 text-foreground" />
              <span className="font-medium text-[15px]">Skip</span>
            </button>
            <button
              onClick={handleMesh}
              disabled={isTransitioning}
              className="flex-1 px-5 py-3 rounded-2xl bg-[#6B9D96] text-white font-medium transition-all active:scale-95 disabled:opacity-50 shadow-sm text-center text-[15px]"
            >
              Mesh
            </button>
          </div>
        </div>
      </div>

      {/* Profile Detail Overlay */}
      <AnimatePresence>
        {selectedProfile && (
          <ProfileDetailView
            profile={selectedProfile}
            cardRect={null}
            onBack={() => setSelectedProfile(null)}
          />
        )}
      </AnimatePresence>

      {/* Mesh Animation Overlay */}
      <AnimatePresence>
        {showMeshAnimation && (
          <MeshLogoAnimation onComplete={() => {}} />
        )}
      </AnimatePresence>

      {/* Filter Modal - Main Screen */}
      <AnimatePresence>
        {showFilterSheet && !activeFilterDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <div className="w-10" />
              <h1 className="text-center">Group Preferences</h1>
              <button
                onClick={() => setShowFilterSheet(false)}
                className="w-10 h-10 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="px-4 py-6">
                <button
                  onClick={() => setActiveFilterDetail('gender')}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[rgb(107,157,150)]/10 flex items-center justify-center flex-shrink-0">
                      <UserCheck className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div>Gender</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.gender.length === 0 ? 'Any' : 
                         filters.gender.map(g => g === 'men' ? 'Men' : g === 'women' ? 'Women' : 'Mixed').join(', ')}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>

                <button
                  onClick={() => setActiveFilterDetail('location')}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[rgb(107,157,150)]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div>Location</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {!filters.location ? 'Any location' : topUSCities.find(c => c.value === filters.location)?.label || 'Selected'}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>

                <button
                  onClick={() => setActiveFilterDetail('age')}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[rgb(107,157,150)]/10 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div>Age range</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.age[0]}–{filters.age[1]}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>

                <button
                  onClick={() => setActiveFilterDetail('groupSize')}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[rgb(107,157,150)]/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div>Group size</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.groupSize[0]}–{filters.groupSize[1]} people
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>

                <button
                  onClick={() => setActiveFilterDetail('interest')}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[rgb(107,157,150)]/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div>Interests</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.interest.length === 0 ? 'Any interest' : `${filters.interest.length} selected`}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Modal - Detail Screens */}
      <AnimatePresence>
        {showFilterSheet && activeFilterDetail && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <button
                onClick={() => setActiveFilterDetail(null)}
                className="w-10 h-10 flex items-center justify-center"
              >
                <ChevronDown className="w-6 h-6 rotate-90" />
              </button>
              <h1 className="text-center">
                {activeFilterDetail === 'gender' && 'Gender'}
                {activeFilterDetail === 'location' && 'Location'}
                {activeFilterDetail === 'age' && 'Age Range'}
                {activeFilterDetail === 'groupSize' && 'Group Size'}
                {activeFilterDetail === 'interest' && 'Interests'}
              </h1>
              <button
                onClick={() => {
                  setActiveFilterDetail(null);
                  setShowFilterSheet(false);
                }}
                className="w-10 h-10 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
              {activeFilterDetail === 'gender' && (
                <div className="space-y-2">
                  {['men', 'women', 'coed'].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        const newGender = filters.gender.includes(option as any)
                          ? filters.gender.filter(g => g !== option)
                          : [...filters.gender, option as any];
                        setFilters({ ...filters, gender: newGender });
                      }}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        filters.gender.includes(option as any)
                          ? 'border-[#6B9D96] bg-[#6B9D96]/5'
                          : 'border-border'
                      }`}
                    >
                      {option === 'men' ? 'Men' : option === 'women' ? 'Women' : 'Mixed'}
                    </button>
                  ))}
                </div>
              )}

              {activeFilterDetail === 'location' && (
                <div>
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Search locations..."
                        value={locationSearch}
                        onChange={(e) => setLocationSearch(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {topUSCities
                      .filter(city => 
                        city.label.toLowerCase().includes(locationSearch.toLowerCase())
                      )
                      .map((city) => (
                        <button
                          key={city.value}
                          onClick={() => {
                            setFilters({ 
                              ...filters, 
                              location: filters.location === city.value ? '' : city.value 
                            });
                          }}
                          className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                            filters.location === city.value
                              ? 'border-[#6B9D96] bg-[#6B9D96]/5'
                              : 'border-border'
                          }`}
                        >
                          {city.label}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {activeFilterDetail === 'age' && (
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Min Age</span>
                      <span className="text-sm font-medium">{filters.age[0]}</span>
                    </div>
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Max Age</span>
                      <span className="text-sm font-medium">{filters.age[1]}</span>
                    </div>
                  </div>
                  <Slider
                    min={18}
                    max={70}
                    step={1}
                    value={filters.age}
                    onValueChange={(value) => setFilters({ ...filters, age: value as [number, number] })}
                  />
                </div>
              )}

              {activeFilterDetail === 'groupSize' && (
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Min Size</span>
                      <span className="text-sm font-medium">{filters.groupSize[0]} people</span>
                    </div>
                    <div className="flex justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Max Size</span>
                      <span className="text-sm font-medium">{filters.groupSize[1]} people</span>
                    </div>
                  </div>
                  <Slider
                    min={2}
                    max={12}
                    step={1}
                    value={filters.groupSize}
                    onValueChange={(value) => setFilters({ ...filters, groupSize: value as [number, number] })}
                  />
                </div>
              )}

              {activeFilterDetail === 'interest' && (
                <div>
                  <div className="mb-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        placeholder="Search interests..."
                        value={interestSearch}
                        onChange={(e) => setInterestSearch(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {popularActivities
                      .filter(activity => 
                        activity.label.toLowerCase().includes(interestSearch.toLowerCase())
                      )
                      .map((activity) => (
                        <button
                          key={activity.value}
                          onClick={() => {
                            const newInterest = filters.interest.includes(activity.value)
                              ? filters.interest.filter(i => i !== activity.value)
                              : [...filters.interest, activity.value];
                            setFilters({ ...filters, interest: newInterest });
                          }}
                          className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                            filters.interest.includes(activity.value)
                              ? 'border-[#6B9D96] bg-[#6B9D96]/5'
                              : 'border-border'
                          }`}
                        >
                          {activity.label}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

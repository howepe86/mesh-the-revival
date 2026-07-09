import { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform, PanInfo, animate } from 'motion/react';
import { FilterState } from './FilterBar';
import { GroupSelector, UserGroup } from './GroupSelector';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { MeshLogoAnimation } from './MeshLogoAnimation';
import { EmptyState } from './EmptyState';
import LocationMapSelector from './LocationMapSelector';
import { X, SlidersHorizontal, Users, MapPin, Calendar, UserCheck, Heart, Search, ChevronDown, ArrowRight, TrendingUp, Check } from 'lucide-react';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { mockGroups, GroupData } from '../data/mockGroups';
import { topUSCities } from '../data/cities';
import { popularActivities } from '../data/activities';
import { ImageWithFallback } from './figma/ImageWithFallback';
import trendingIcon from 'figma:asset/8faf5278f9824835970fdab779472a6346840374.png';

interface HomeTabProps {
  currentGroupIndex: number;
  setCurrentGroupIndex: React.Dispatch<React.SetStateAction<number>>;
  seenGroupTitles: Set<string>;
  setSeenGroupTitles: React.Dispatch<React.SetStateAction<Set<string>>>;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  userGroups: UserGroup[];
  /** Called when the user meshes with a discovery group. App creates the chat. */
  onMesh?: (group: GroupData) => void;
}

export function HomeTab({ 
  currentGroupIndex, 
  setCurrentGroupIndex, 
  seenGroupTitles, 
  setSeenGroupTitles,
  filters,
  setFilters,
  userGroups,
  onMesh
}: HomeTabProps) {
  const [currentMemberIndex, setCurrentMemberIndex] = useState(-1); // -1 = intro card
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
  const [showTrendingPopup, setShowTrendingPopup] = useState(false);
  const [showTrendingOnly, setShowTrendingOnly] = useState(false);
  const [showLocationMap, setShowLocationMap] = useState(false);
  const x = useMotionValue(0);
  
  // Define transform hooks at the top level (before any conditional returns)
  const prevCardX = useTransform(x, (latest) => latest - (typeof window !== 'undefined' ? window.innerWidth : 390));
  const nextCardX = useTransform(x, (latest) => latest + (typeof window !== 'undefined' ? window.innerWidth : 390));

  useEffect(() => {
    setHasInitiallyMounted(true);
  }, []);

  // Reset to intro card when group changes
  useEffect(() => {
    setCurrentMemberIndex(-1);
  }, [currentGroupIndex]);

  // Helper function to format name as "First Name + Last Initial"
  const formatName = (fullName: string) => {
    const parts = fullName.split(' ');
    return parts[0]; // Return just the first name
  };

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

  // "Trending with friends" toggle actually narrows the feed now.
  const trendingAdjustedGroups = showTrendingOnly
    ? displayGroups.filter(group => group.trendingWithFriends)
    : displayGroups;

  const unseenGroups = useMemo(() => {
    return trendingAdjustedGroups.filter(group => !seenGroupTitles.has(group.title));
  }, [trendingAdjustedGroups, seenGroupTitles]);

  const groups: GroupData[] = unseenGroups;
  const showEmptyState = unseenGroups.length === 0;

  useEffect(() => {
    setCurrentGroupIndex(0);
  }, [unseenGroups.length]);

  const currentGroup = groups.length > 0 ? groups[currentGroupIndex % groups.length] : null;
  const totalMembers = currentGroup?.profiles.length || 0;
  const isIntroCard = currentMemberIndex === -1;
  
  // Current card data
  const currentMember = currentMemberIndex >= 0 ? currentGroup?.profiles[currentMemberIndex] : null;
  
  // Calculate next and previous
  const nextMemberIndex = currentMemberIndex === -1 
    ? 0 
    : (currentMemberIndex < totalMembers - 1 ? currentMemberIndex + 1 : -1);
  const prevMemberIndex = currentMemberIndex === -1 
    ? totalMembers - 1 
    : (currentMemberIndex > 0 ? currentMemberIndex - 1 : -1);
  const nextMember = nextMemberIndex >= 0 ? currentGroup?.profiles[nextMemberIndex] : null;
  const prevMember = prevMemberIndex >= 0 ? currentGroup?.profiles[prevMemberIndex] : null;

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    
    setIsDragging(false);
    
    if (Math.abs(info.offset.x) > swipeThreshold) {
      const direction = info.offset.x > 0 ? 1 : -1;
      
      // Animate card off screen
      animate(x, direction * window.innerWidth, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      }).then(() => {
        // Update index and reset position
        if (direction > 0) {
          handlePreviousMember();
        } else {
          handleNextMember();
        }
        x.set(0);
      });
    } else {
      // Snap back with spring
      animate(x, 0, {
        type: 'spring',
        stiffness: 400,
        damping: 30,
      });
    }
  };
  
  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleNextMember = () => {
    if (currentMemberIndex === -1) {
      // From intro to first member
      setCurrentMemberIndex(0);
    } else if (currentMemberIndex < totalMembers - 1) {
      setCurrentMemberIndex(currentMemberIndex + 1);
    } else {
      // Loop back to intro card
      setCurrentMemberIndex(-1);
    }
  };

  const handlePreviousMember = () => {
    if (currentMemberIndex === -1) {
      // From intro, loop to last member
      setCurrentMemberIndex(totalMembers - 1);
    } else if (currentMemberIndex > 0) {
      setCurrentMemberIndex(currentMemberIndex - 1);
    } else {
      // From first member, go back to intro card
      setCurrentMemberIndex(-1);
    }
  };

  const handleStartExploring = () => {
    animate(x, -window.innerWidth, {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    }).then(() => {
      setCurrentMemberIndex(0);
      x.set(0);
    });
  };

  const handleSkip = () => {
    if (!isTransitioning && groups.length > 0 && currentGroup) {
      setIsTransitioning(true);
      
      // Wait for fade out animation before changing group
      setTimeout(() => {
        setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
        setCurrentGroupIndex(0);
        setCurrentMemberIndex(-1);
        
        // Allow time for fade in
        setTimeout(() => {
          setIsTransitioning(false);
        }, 250);
      }, 250);
    }
  };

  const handleMesh = () => {
    if (!isTransitioning && !showMeshAnimation && groups.length > 0 && currentGroup) {
      const animationDuration = 1000;
      
      // Notify parent so a meshed chat is created.
      onMesh?.(currentGroup);
      
      // Show animation immediately
      setIsTransitioning(true);
      setShowMeshAnimation(true);
      
      // Update group state on next tick to ensure animation renders first
      requestAnimationFrame(() => {
        setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
        setCurrentGroupIndex(0);
        setCurrentMemberIndex(-1);
      });
      
      // Hide animation after duration
      setTimeout(() => {
        setShowMeshAnimation(false);
        setIsTransitioning(false);
      }, animationDuration);
    }
  };

  const handleReviewSkipped = () => {
    setSeenGroupTitles(new Set());
    setCurrentGroupIndex(0);
    setCurrentMemberIndex(-1);
  };

  const handleChangeFilters = () => {
    groupSelectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderGroupIntroCard = () => {
    if (!currentGroup) return null;

    return (
      <div className="relative w-full h-full overflow-hidden rounded-2xl bg-transparent">
        {/* Content Container */}
        <div className="relative h-full flex flex-col px-5 pt-2 pb-4">
          {/* Header - No Box */}
          <div className="mb-3">
            <div className="flex items-center justify-between gap-4">
              {currentGroup.neighborhood && (
                <div className="flex items-center gap-1.5 text-[#6B7280] text-[15px]">
                  <MapPin className="w-4 h-4" />
                  <span>{currentGroup.neighborhood}</span>
                </div>
              )}
              {/* Member Count Badge */}
              <div 
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(255, 255, 255, 0.75)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                <Users className="w-4 h-4 text-[#6B9D96]" />
                <span className="text-[14px] text-[#111827]">{totalMembers}</span>
              </div>
            </div>
            {/* Trending with Friends Badge */}
            {currentGroup.trendingWithFriends && (
              <button 
                onClick={() => setShowTrendingPopup(true)}
                className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1.5 rounded-full animate-pulse cursor-pointer active:scale-95 transition-transform"
                style={{
                  background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.15), rgba(168, 85, 247, 0.15))',
                  border: '1px solid rgba(147, 51, 234, 0.3)',
                  boxShadow: '0 0 12px rgba(147, 51, 234, 0.2)',
                }}
              >
                <TrendingUp className="w-3.5 h-3.5 text-[#9333EA]" />
                <span className="text-[12px] text-[#9333EA]">Trending with friends</span>
              </button>
            )}
          </div>

          {/* Photo Collage - No Card Background */}
          <div className="flex-1 mb-2.5 relative">
            {currentGroup.profiles.length === 2 && (
              <div className="h-full flex gap-2">
                {currentGroup.profiles.map((profile, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                    onClick={() => setSelectedProfile(profile)}
                    style={{
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                    }}
                  >
                    <div className="h-full relative">
                      <ImageWithFallback
                        src={profile.images[0]}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                          <div className="text-[16px]">{formatName(profile.name)}</div>
                          <div className="text-[14px] text-white/90">{profile.age}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentGroup.profiles.length === 3 && (
              <div className="h-full flex gap-2">
                <div
                  className="flex-[1.2] rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                  onClick={() => setSelectedProfile(currentGroup.profiles[0])}
                  style={{
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                  }}
                >
                  <div className="h-full relative">
                    <ImageWithFallback
                      src={currentGroup.profiles[0].images[0]}
                      alt={currentGroup.profiles[0].name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                        <div className="text-[16px]">{formatName(currentGroup.profiles[0].name)}</div>
                        <div className="text-[14px] text-white/90">{currentGroup.profiles[0].age}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  {currentGroup.profiles.slice(1).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                      }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback
                          src={profile.images[0]}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[16px]">{formatName(profile.name)}</div>
                            <div className="text-[12px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentGroup.profiles.length === 4 && (
              <div className="h-full flex gap-2">
                <div className="flex-1 flex flex-col gap-2">
                  {currentGroup.profiles.slice(0, 2).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                      }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback
                          src={profile.images[0]}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[18px]">{formatName(profile.name)}</div>
                            <div className="text-[13px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  {currentGroup.profiles.slice(2, 4).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                      }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback
                          src={profile.images[0]}
                          alt={profile.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[18px]">{formatName(profile.name)}</div>
                            <div className="text-[13px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentGroup.profiles.length === 5 && (
              <div className="h-full flex flex-col gap-2">
                {/* Top row - 2 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(0, 2).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[17px]">{formatName(profile.name)}</div>
                            <div className="text-[12px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom row - 3 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(2, 5).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[17px]">{formatName(profile.name)}</div>
                            <div className="text-[12px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentGroup.profiles.length === 6 && (
              <div className="h-full flex flex-col gap-2">
                {/* Top row - 3 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(0, 3).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[16px]">{formatName(profile.name)}</div>
                            <div className="text-[11px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom row - 3 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(3, 6).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[16px]">{formatName(profile.name)}</div>
                            <div className="text-[11px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentGroup.profiles.length === 7 && (
              <div className="h-full flex flex-col gap-2">
                {/* Top row - 3 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(0, 3).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[13px]">{formatName(profile.name)}</div>
                            <div className="text-[11px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom row - 4 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(3, 7).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[13px]">{formatName(profile.name)}</div>
                            <div className="text-[11px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentGroup.profiles.length >= 8 && (
              <div className="h-full flex flex-col gap-2">
                {/* Top row - 4 members */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(0, 4).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-1.5">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[12px]">{formatName(profile.name)}</div>
                            <div className="text-[10px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom row - 4 members (or 3 + counter if more than 8) */}
                <div className="flex-1 flex gap-2">
                  {currentGroup.profiles.slice(4, 8).map((profile, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-xl overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
                      onClick={() => setSelectedProfile(profile)}
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    >
                      <div className="h-full relative">
                        <ImageWithFallback src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-1.5">
                          <div className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            <div className="text-[12px]">{formatName(profile.name)}</div>
                            <div className="text-[10px] text-white/90">{profile.age}</div>
                          </div>
                        </div>
                        {idx === 3 && currentGroup.profiles.length > 8 && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm">
                            <div className="text-white text-[20px]">+{currentGroup.profiles.length - 8}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interest Tags - Soft Translucent Pills */}
          {currentGroup.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {currentGroup.tags.slice(0, 5).map((tag, index) => (
                <div
                  key={index}
                  className="px-3 py-1.5 rounded-[20px] text-[14px] text-[#374151] transition-all hover:scale-105"
                  style={{
                    background: 'rgba(255, 255, 255, 0.75)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
                  }}
                >
                  {tag}
                </div>
              ))}
              {currentGroup.tags.length > 5 && (
                <div
                  className="px-3 py-1.5 rounded-[20px] text-[14px] text-[#6B7280]"
                  style={{
                    background: 'rgba(255, 255, 255, 0.75)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
                  }}
                >
                  +{currentGroup.tags.length - 5} more
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderMemberCard = (member: ProfileData, memberIdx: number, isCurrentCard = false) => (
    <div 
      className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl cursor-grab active:cursor-grabbing"
      onClick={() => isCurrentCard && !isDragging && setSelectedProfile(member)}
    >
      <ImageWithFallback
        src={member.images[0]}
        alt={member.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
      
      {/* Progress Indicator */}
      <div className="absolute top-3 left-0 right-0 flex justify-center gap-1.5 px-3">
        {Array.from({ length: totalMembers }).map((_, idx) => (
          <div
            key={idx}
            className="h-1 flex-1 rounded-full transition-all"
            style={{
              backgroundColor: idx === memberIdx ? 'white' : 'rgba(255, 255, 255, 0.3)',
              maxWidth: '50px',
            }}
          />
        ))}
      </div>
      
      {/* Member Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className="text-[28px] font-semibold">{formatName(member.name)}</h2>
          <span className="text-[24px] font-normal">{member.age}</span>
        </div>
        <p className="text-[14px] text-white/90 mb-1">{member.college}</p>
        {member.bio && (
          <p className="text-[13px] text-white/80 mt-2 line-clamp-2 max-w-[90%]">
            {member.bio}
          </p>
        )}
        
        {/* Position indicator */}
        <div className="mt-3 text-white/60 text-[12px]">
          {memberIdx + 1} of {totalMembers}
        </div>
      </div>
      
      {/* Swipe Indicators */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30">
        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <ChevronDown className="w-6 h-6 text-white rotate-90" />
        </div>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-30">
        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <ChevronDown className="w-6 h-6 text-white -rotate-90" />
        </div>
      </div>
    </div>
  );

  if (!currentGroup) {
    return (
      <div className="flex flex-col h-full relative bg-[#FAFAFA]">
        <div className="bg-white border-b border-border flex-shrink-0">
          <div ref={groupSelectorRef} className="py-2.5 px-4 flex items-center gap-2.5">
            {/* Filter button - left */}
            <button 
              onClick={() => setShowFilterSheet(true)}
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all active:scale-95 flex-shrink-0"
              style={{
                background: 'rgba(107, 157, 150, 0.08)',
                border: '1px solid rgba(107, 157, 150, 0.15)'
              }}
            >
              <SlidersHorizontal className="w-4.5 h-4.5 text-[rgb(107,157,150)]" />
            </button>

            {/* Trending button */}
            <button 
              onClick={() => setShowTrendingOnly(!showTrendingOnly)}
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all active:scale-95 flex-shrink-0"
              style={{
                background: showTrendingOnly ? 'rgba(107, 157, 150, 0.15)' : 'rgba(107, 157, 150, 0.08)',
                border: showTrendingOnly ? '1.5px solid rgb(107, 157, 150)' : '1px solid rgba(107, 157, 150, 0.15)'
              }}
            >
              <img src={trendingIcon} alt="Trending" className="w-4.5 h-4.5" />
            </button>
            
            {/* Group selector - expanded */}
            <div className="flex-1 h-9">
              <GroupSelector 
                selectedGroups={selectedGroups}
                onGroupsChange={setSelectedGroups}
                userGroups={userGroups}
              />
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          <EmptyState 
            onChangeFilters={handleChangeFilters}
            onReviewSkipped={handleReviewSkipped}
          />
        </div>

        {/* Mesh Animation Overlay - Also render in empty state */}
        <AnimatePresence>
          {showMeshAnimation && (
            <MeshLogoAnimation 
              onComplete={() => {}} 
              duration={1000}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]">
      {/* Header with Filter and Group Selector */}
      <div className="bg-white border-b border-border flex-shrink-0">
        <div ref={groupSelectorRef} className="py-2.5 px-4 flex items-center gap-2.5">
          {/* Filter button - left */}
          <button 
            onClick={() => setShowFilterSheet(true)}
            className="flex items-center justify-center w-9 h-9 rounded-full transition-all active:scale-95 flex-shrink-0"
            style={{
              background: 'rgba(107, 157, 150, 0.08)',
              border: '1px solid rgba(107, 157, 150, 0.15)'
            }}
          >
            <SlidersHorizontal className="w-4.5 h-4.5 text-[rgb(107,157,150)]" />
          </button>
          
          {/* Group selector - expanded */}
          <div className="flex-1 h-9">
            <GroupSelector 
              selectedGroups={selectedGroups}
              onGroupsChange={setSelectedGroups}
              userGroups={userGroups}
            />
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col p-4 pb-1 min-h-0">
          {/* Swipeable Card Stack */}
          <motion.div 
            className="flex-1 w-full mb-2 min-h-0 relative overflow-hidden"
            animate={{ opacity: isTransitioning ? 0 : 1 }}
            transition={{ duration: 0.25 }}
          >
            {/* Previous Card (Left) */}
            {(prevMemberIndex === -1 || prevMember) && (
              <motion.div
                className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
                style={{
                  x: prevCardX,
                  zIndex: 0,
                }}
              >
                {prevMemberIndex === -1 ? renderGroupIntroCard() : prevMember && renderMemberCard(prevMember, prevMemberIndex, false)}
              </motion.div>
            )}

            {/* Current Card */}
            <motion.div
              key={`${currentGroupIndex}-${currentMemberIndex}`}
              className="absolute inset-0 w-full h-full will-change-transform"
              style={{ x, zIndex: 1 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              {isIntroCard ? renderGroupIntroCard() : currentMember && renderMemberCard(currentMember, currentMemberIndex, true)}
            </motion.div>

            {/* Next Card (Right) */}
            {(nextMemberIndex === -1 || nextMember) && (
              <motion.div
                className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
                style={{
                  x: nextCardX,
                  zIndex: 0,
                }}
              >
                {nextMemberIndex === -1 ? renderGroupIntroCard() : nextMember && renderMemberCard(nextMember, nextMemberIndex, false)}
              </motion.div>
            )}
          </motion.div>


        </div>

        {/* Action Buttons */}
        <div className="px-5 pb-3 flex-shrink-0 flex gap-3">
          <button
            onClick={handleSkip}
            disabled={isTransitioning}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl border transition-all disabled:opacity-50 active:scale-95"
            style={{
              border: '1.5px solid rgba(107, 157, 150, 0.25)',
              background: 'white',
              color: '#4B5563'
            }}
          >
            <X className="w-5 h-5" />
            <span className="text-[16px]">Skip</span>
          </button>
          <button
            onClick={handleMesh}
            disabled={isTransitioning}
            className="flex-1 px-6 py-3 rounded-xl text-white transition-all disabled:opacity-50 active:scale-95 text-center text-[16px]"
            style={{
              background: 'linear-gradient(135deg, #6B9D96, #7FCCC1)',
              boxShadow: '0 4px 12px rgba(107, 157, 150, 0.3)'
            }}
          >
            Mesh
          </button>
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
          <MeshLogoAnimation 
            onComplete={() => {}} 
            duration={1000}
          />
        )}
      </AnimatePresence>

      {/* Filter Modal - Main Screen */}
      <AnimatePresence>
        {showFilterSheet && (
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
                      <div className="font-semibold text-sm text-[#6B9D96]">Who do you want to meet?</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.gender.length === 0 ? 'Any' : 
                         filters.gender.map(g => g === 'men' ? 'Men' : g === 'women' ? 'Women' : 'Mixed').join(', ')}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className="w-5 h-5 -rotate-90 text-muted-foreground" />
                </button>

                <button
                  onClick={() => {
                    setShowLocationMap(true);
                  }}
                  className="w-full flex items-center justify-between py-4 border-b"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow-sm flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[rgb(107,157,150)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#6B9D96]">What is your neighborhood?</div>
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
                      <div className="font-semibold text-sm text-[#6B9D96]">What ages do you want to meet?</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.age[0]}–{filters.age[1] === 40 ? '40+' : filters.age[1]}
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
                      <div className="font-semibold text-sm text-[#6B9D96]">What's your ideal group size?</div>
                      <div className="text-muted-foreground text-sm mt-1">
                        {filters.groupSize[0]}–{filters.groupSize[1]} people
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
            className="fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <button
                onClick={() => setActiveFilterDetail(null)}
                className="w-10 h-10 flex items-center justify-center"
              >
                <ChevronDown className="w-6 h-6 rotate-90" />
              </button>
              <h1 className="text-center text-[16px]">
                {activeFilterDetail === 'gender' && 'Who do you want to meet?'}
                {activeFilterDetail === 'location' && 'What is your neighborhood?'}
                {activeFilterDetail === 'age' && 'What ages do you want to meet?'}
                {activeFilterDetail === 'groupSize' && 'What\'s your ideal group size?'}
                {activeFilterDetail === 'interest' && 'Interests'}
              </h1>
              <button
                onClick={() => {
                  setActiveFilterDetail(null);
                }}
                className="w-10 h-10 flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">
              {activeFilterDetail === 'gender' && (
                <div>
                  <p className="text-sm text-muted-foreground italic mb-4">Select all that apply</p>
                  <div className="bg-white divide-y divide-[#E5E5E5]">
                    {['men', 'women', 'coed'].map((option) => {
                      const isSelected = filters.gender.includes(option as any);
                      return (
                        <button
                          key={option}
                          onClick={() => {
                            const newGender = filters.gender.includes(option as any)
                              ? filters.gender.filter(g => g !== option)
                              : [...filters.gender, option as any];
                            setFilters({ ...filters, gender: newGender });
                          }}
                          className="w-full flex items-center justify-between px-0 py-4 min-h-[44px] active:bg-secondary/30 transition-colors"
                        >
                          {/* Label */}
                          <span className="text-left">{option === 'men' ? 'Men' : option === 'women' ? 'Women' : 'Mixed'}</span>
                          
                          {/* Square Checkbox */}
                          <div
                            className={`w-[22px] h-[22px] rounded border-[1.5px] flex items-center justify-center transition-all ${
                              isSelected
                                ? 'bg-[#6B9D96] border-[#6B9D96]'
                                : 'bg-white border-[#C7C7CC]'
                            }`}
                          >
                            {isSelected && (
                              <Check className="w-4 h-4 text-white stroke-[3]" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeFilterDetail === 'age' && (
                <div>
                  <div className="mb-6">
                    <div className="text-center mb-6">
                      <span className="text-2xl font-semibold">{filters.age[0]}</span>
                      <span className="text-2xl font-semibold mx-2">–</span>
                      <span className="text-2xl font-semibold">{filters.age[1] === 40 ? '40+' : filters.age[1]}</span>
                    </div>
                    <Slider
                      min={18}
                      max={40}
                      step={1}
                      value={filters.age}
                      onValueChange={(value) => setFilters({ ...filters, age: value as [number, number] })}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {activeFilterDetail === 'groupSize' && (
                <div>
                  <div className="mb-6">
                    <div className="text-center mb-6">
                      <span className="text-2xl font-semibold">{filters.groupSize[0]}</span>
                      <span className="text-2xl font-semibold mx-2">–</span>
                      <span className="text-2xl font-semibold">{filters.groupSize[1]}</span>
                      <span className="text-lg text-muted-foreground ml-2">people</span>
                    </div>
                    <Slider
                      min={2}
                      max={8}
                      step={1}
                      value={filters.groupSize}
                      onValueChange={(value) => setFilters({ ...filters, groupSize: value as [number, number] })}
                      className="w-full"
                    />
                  </div>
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
                            const newInterests = filters.interest.includes(activity.value)
                              ? filters.interest.filter(i => i !== activity.value)
                              : [...filters.interest, activity.value];
                            setFilters({ ...filters, interest: newInterests });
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

      {/* Trending Popup */}
      <Dialog open={showTrendingPopup} onOpenChange={setShowTrendingPopup}>
        <DialogContent className="max-w-[340px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center text-[20px]">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-[#9333EA]" />
                <span>Trending with Friends</span>
              </div>
            </DialogTitle>
            <DialogDescription className="text-center text-[16px] leading-relaxed pt-2">
              Popular with <span className="text-[#9333EA]">{currentGroup?.title}</span>, higher chance of reaching a majority and meshing
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* Location Map Selector */}
      {showLocationMap && (
        <LocationMapSelector
          selectedLocation={filters.location || 'new-york-ny'}
          onLocationChange={(location) => {
            setFilters({ ...filters, location });
          }}
          onClose={() => {
            setShowLocationMap(false);
          }}
        />
      )}
    </div>
  );
}
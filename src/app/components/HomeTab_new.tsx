import { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FilterBar, FilterState } from './FilterBar';
import { ProfileCard } from './ProfileCard';
import { GroupCard } from './GroupCard';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { MeshLogoAnimation } from './MeshLogoAnimation';
import { EmptyState } from './EmptyState';
import { X } from 'lucide-react';
import { mockGroups, GroupData } from '../data/mockGroups';



export function HomeTab() {
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [showMeshAnimation, setShowMeshAnimation] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [seenGroupTitles, setSeenGroupTitles] = useState<Set<string>>(new Set());
  const filterBarRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<FilterState>({
    location: [],
    groupSize: [2, 12],
    interest: [],
    gender: [],
    age: [18, 70],
  });

  // Filter groups based on selected filters
  const filteredGroups = useMemo(() => {
    return mockGroups.filter((group) => {
      // Location filter
      if (filters.location.length > 0 && !filters.location.includes(group.metadata.location)) {
        return false;
      }

      // Group size filter
      if (group.metadata.groupSize < filters.groupSize[0] || group.metadata.groupSize > filters.groupSize[1]) {
        return false;
      }

      // Interest filter
      if (filters.interest.length > 0) {
        const hasMatchingInterest = filters.interest.some(interest => 
          group.metadata.interests.includes(interest)
        );
        if (!hasMatchingInterest) return false;
      }

      // Gender filter
      if (filters.gender.length > 0) {
        if (!filters.gender.includes(group.metadata.gender)) {
          return false;
        }
      }

      // Age filter
      const groupMinAge = group.metadata.ageRange[0];
      const groupMaxAge = group.metadata.ageRange[1];
      if (groupMaxAge < filters.age[0] || groupMinAge > filters.age[1]) {
        return false;
      }

      return true;
    });
  }, [filters]);

  // Use filtered groups, or all groups if no filters applied
  const displayGroups = filteredGroups.length > 0 ? filteredGroups : mockGroups;

  // Filter out seen groups
  const unseenGroups = useMemo(() => {
    return displayGroups.filter(group => !seenGroupTitles.has(group.title));
  }, [displayGroups, seenGroupTitles]);

  // Use unseen groups or show empty state
  const groups: GroupData[] = unseenGroups;
  const showEmptyState = unseenGroups.length === 0;

  // Reset to first group when groups change
  useEffect(() => {
    setCurrentGroupIndex(0);
  }, [unseenGroups.length]);
  
  // Backup default group in case no groups match filters
  const defaultGroups: GroupData[] = [
    {
      title: 'SMU in New York',
      distance: '2 miles away',
      description: 'Looking for fellow creatives to explore the city and try new restaurants!',
      tags: ['Dinner', 'Exercise', 'Party'],
      metadata: {
        groupSize: 4,
        ageRange: [21, 23],
        gender: 'women',
        interests: ['dinner'],
        location: 'new-york-ny',
      },
      profiles: [
    {
      name: 'Olivia',
      age: 21,
      college: 'Southern Methodist University',
      location: 'New York, NY',
      bio: 'Coffee enthusiast and weekend adventurer. Love exploring new neighborhoods and trying hidden gem restaurants. Always up for a yoga session or museum visit!',
      images: [
        'https://images.unsplash.com/photo-1704054006064-2c5b922e7a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB5b3VuZyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwODMwNzcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1635316450130-f99ac43cdbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NjA4MzA3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1581065112742-eb9b90ecf0a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvZmZlZSUyMHNob3B8ZW58MXx8fHwxNzYwNzgyNTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1706509988933-0d5c1fe9592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjA4MjY0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ],
    },
    {
      name: 'Charlotte',
      age: 22,
      college: 'New York University',
      location: 'Brooklyn, NY',
      bio: 'Marketing professional by day, foodie by night. I\'m passionate about sustainable living and love organizing dinner parties with friends.',
      images: [
        'https://images.unsplash.com/photo-1610552042485-3e31ede15ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwNzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1758888678856-e046fff6c347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd29tYW4lMjBvdXRkb29yfGVufDF8fHx8MTc2MDgzMDc3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1676564611283-60a260100a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYWNoJTIwdmFjYXRpb258ZW58MXx8fHwxNzYwODMwNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1751399566958-439169a98857?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHVyYmFuJTIwc3R5bGV8ZW58MXx8fHwxNzYwODMwNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1593756729733-6a3a321b1e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjA4MDgwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ],
    },
    {
      name: 'Sophia',
      age: 23,
      college: 'Columbia University',
      location: 'Manhattan, NY',
      bio: 'Tech startup founder looking to connect with other entrepreneurs and creatives. Enjoy hiking, trying new cuisines, and attending live music events.',
      images: [
        'https://images.unsplash.com/photo-1588571590812-47c47362b56a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDgzMDc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1635316450130-f99ac43cdbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NjA4MzA3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1706509988933-0d5c1fe9592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjA4MjY0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1676564611283-60a260100a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYWNoJTIwdmFjYXRpb258ZW58MXx8fHwxNzYwODMwNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1581065112742-eb9b90ecf0a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvZmZlZSUyMHNob3B8ZW58MXx8fHwxNzYwNzgyNTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1758888678856-e046fff6c347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd29tYW4lMjBvdXRkb29yfGVufDF8fHx8MTc2MDgzMDc3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ],
    },
    {
      name: 'Harper',
      age: 21,
      college: 'Parsons School of Design',
      location: 'Lower East Side, NY',
      bio: 'Graphic designer and photography enthusiast. Love visiting art galleries, vintage shopping, and brunching with good company on weekends.',
      images: [
        'https://images.unsplash.com/photo-1619498563461-231f15670c4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGJydW5ldHRlJTIwd29tYW58ZW58MXx8fHwxNzYwODMwNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1593756729733-6a3a321b1e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjA4MDgwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1751399566958-439169a98857?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHVyYmFuJTIwc3R5bGV8ZW58MXx8fHwxNzYwODMwNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1706509988933-0d5c1fe9592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjA4MjY0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ],
    },
  ],
    },
    {
      title: 'Brooklyn Book Club',
      distance: '3 miles away',
      description: 'Monthly meetups to discuss books, share recommendations, and grab coffee together!',
      tags: ['Books', 'Coffee', 'Social'],
      profiles: [
        {
          name: 'Emma',
          age: 22,
          college: 'Cornell University',
          location: 'Brooklyn, NY',
          bio: 'Avid reader and book collector. I love discussing literature and discovering new authors over coffee.',
          images: [
            'https://images.unsplash.com/photo-1599842057473-784525d0d4ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwY29sbGVnZSUyMHdvbWFufGVufDF8fHx8MTc2MDgzMDc3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1581065112742-eb9b90ecf0a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNvZmZlZSUyMHNob3B8ZW58MXx8fHwxNzYwNzgyNTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1706509988933-0d5c1fe9592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjA4MjY0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          ],
        },
        {
          name: 'Ava',
          age: 23,
          college: 'Yale University',
          location: 'Manhattan, NY',
          bio: 'Literature teacher who enjoys literary fiction and poetry. Looking for fellow book lovers!',
          images: [
            'https://images.unsplash.com/photo-1704054006064-2c5b922e7a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB5b3VuZyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwODMwNzcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1676564611283-60a260100a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYWNoJTIwdmFjYXRpb258ZW58MXx8fHwxNzYwODMwNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1635316450130-f99ac43cdbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NjA4MzA3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          ],
        },
      ],
    },
    {
      title: 'Fitness & Friends',
      distance: '1 mile away',
      description: 'Weekend warriors looking for workout buddies. From yoga to HIIT, we do it all!',
      tags: ['Fitness', 'Health', 'Outdoor'],
      profiles: [
        {
          name: 'Mia',
          age: 22,
          college: 'Boston College',
          location: 'Upper West Side, NY',
          bio: 'Fitness instructor and wellness enthusiast. Love sunrise runs and post-workout smoothies!',
          images: [
            'https://images.unsplash.com/photo-1610552042485-3e31ede15ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmV0dHklMjB3b21hbiUyMHNtaWxpbmd8ZW58MXx8fHwxNzYwODMwNzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1758888678856-e046fff6c347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd29tYW4lMjBvdXRkb29yfGVufDF8fHx8MTc2MDgzMDc3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1706509988933-0d5c1fe9592e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHRyYXZlbCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjA4MjY0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          ],
        },
        {
          name: 'Lily',
          age: 21,
          college: 'Georgetown University',
          location: 'Chelsea, NY',
          bio: 'Yoga teacher and marathon runner. Always looking for new trails to explore!',
          images: [
            'https://images.unsplash.com/photo-1593756729733-6a3a321b1e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjA4MDgwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1676564611283-60a260100a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYWNoJTIwdmFjYXRpb258ZW58MXx8fHwxNzYwODMwNzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            'https://images.unsplash.com/photo-1635316450130-f99ac43cdbdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NjA4MzA3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          ],
        },
      ],
    },
  ];

  const currentGroup = groups.length > 0 ? groups[currentGroupIndex % groups.length] : defaultGroups[0];

  const handleSkip = () => {
    if (!isTransitioning && groups.length > 0) {
      // Mark current group as seen
      setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
      
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentGroupIndex((prev) => (prev + 1) % groups.length);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleMesh = () => {
    if (!isTransitioning && !showMeshAnimation && groups.length > 0) {
      // Mark current group as seen
      setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
      
      setIsTransitioning(true);
      setShowMeshAnimation(true);
      
      // Advance to next group immediately
      setCurrentGroupIndex((prev) => (prev + 1) % groups.length);
      
      // Hide animation after it plays (1 second)
      setTimeout(() => {
        setShowMeshAnimation(false);
        setIsTransitioning(false);
      }, 1000);
    }
  };

  const handleReviewSkipped = () => {
    // Clear all seen groups to show them again
    setSeenGroupTitles(new Set());
    setCurrentGroupIndex(0);
  };

  const handleChangeFilters = () => {
    // Scroll to filter bar to draw attention to it
    filterBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMeshAnimationComplete = () => {
    // No longer needed - animation duration is controlled by timeout in handleMesh
  };

  return (
    <div className="flex flex-col h-full relative">
      <div ref={filterBarRef}>
        <FilterBar onFilterChange={setFilters} />
      </div>
      
      {/* Content area with animation or empty state */}
      <div className="flex-1 overflow-hidden relative">
        {showEmptyState ? (
          <EmptyState 
            onChangeFilters={handleChangeFilters}
            onReviewSkipped={handleReviewSkipped}
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroupIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="h-full overflow-y-auto scrollbar-hide pb-40"
            >
              <div className="grid grid-cols-2 gap-3 px-4 mb-4">
                {currentGroup.profiles.map((profile, index) => (
                  <ProfileCard
                    key={index}
                    name={profile.name}
                    age={profile.age}
                    imageUrl={profile.images[0]}
                    onClick={() => setSelectedProfile(profile)}
                  />
                ))}
              </div>
              <GroupCard
                title={currentGroup.title}
                distance={currentGroup.distance}
                description={currentGroup.description}
                tags={currentGroup.tags}
              />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Fixed Action Buttons - positioned above bottom nav (hide when empty state) */}
      {!showEmptyState && (
        <div className="absolute bottom-20 left-0 right-0 px-4 pb-4 pt-6 bg-gradient-to-t from-white via-white to-transparent pointer-events-none z-10">
          <div className="flex gap-3 pointer-events-auto">
            <button
              onClick={handleSkip}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-border bg-white shadow-sm"
            >
              <X className="w-5 h-5" />
              <span>Skip</span>
            </button>
            <button
              onClick={handleMesh}
              className="flex-1 px-6 py-3 rounded-full bg-primary text-primary-foreground text-center shadow-sm"
            >
              Mesh
            </button>
          </div>
        </div>
      )}

      {/* Profile Detail Overlay */}
      <AnimatePresence>
        {selectedProfile && (
          <ProfileDetailView
            profile={selectedProfile}
            onBack={() => setSelectedProfile(null)}
          />
        )}
      </AnimatePresence>

      {/* Mesh Animation Overlay */}
      <AnimatePresence>
        {showMeshAnimation && (
          <MeshLogoAnimation onComplete={handleMeshAnimationComplete} />
        )}
      </AnimatePresence>
    </div>
  );
}

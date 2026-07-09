import { useState, useMemo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FilterState } from './FilterBar';
import { GroupSelector, UserGroup } from './GroupSelector';
import { ProfileCard } from './ProfileCard';
import { GroupCard } from './GroupCard';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { MeshLogoAnimation } from './MeshLogoAnimation';
import { EmptyState } from './EmptyState';
import { X, SlidersHorizontal, Users, MapPin, Calendar, UserCheck, Heart, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { mockGroups, GroupData } from '../data/mockGroups';
import { topUSCities } from '../data/cities';
import { popularActivities } from '../data/activities';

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
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [cardRect, setCardRect] = useState<DOMRect | null>(null);
  const [showMeshAnimation, setShowMeshAnimation] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasInitiallyMounted, setHasInitiallyMounted] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>(['manhattan-project']);
  const groupSelectorRef = useRef<HTMLDivElement>(null);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [activeFilterDetail, setActiveFilterDetail] = useState<'location' | 'groupSize' | 'age' | 'interest' | 'gender' | null>(null);
  const [locationSearch, setLocationSearch] = useState('');
  const [interestSearch, setInterestSearch] = useState('');

  // Track initial mount to prevent slide animation on tab return
  useEffect(() => {
    setHasInitiallyMounted(true);
  }, []);

  // Helper function to get first name and last initial
  const getFirstName = (fullName: string) => {
    const parts = fullName.split(' ');
    return parts[0]; // Return just the first name
  };

  // Filter groups based on selected filters
  const filteredGroups = useMemo(() => {
    return mockGroups.filter((group) => {
      // Location filter
      if (filters.location && filters.location !== group.metadata.location) {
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
        // Don't increment index - the array will shift and next group will be at current index
        setCurrentGroupIndex(0);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleMesh = () => {
    if (!isTransitioning && !showMeshAnimation && groups.length > 0) {
      setIsTransitioning(true);
      setShowMeshAnimation(true);
      
      // Delay marking as seen and updating index to prevent flash
      setTimeout(() => {
        setSeenGroupTitles(prev => new Set(prev).add(currentGroup.title));
        setCurrentGroupIndex(0);
      }, 100);
      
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
    // Scroll to group selector to draw attention to it
    groupSelectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMeshAnimationComplete = () => {
    // No longer needed - animation duration is controlled by timeout in handleMesh
  };

  return (
    <div className="flex flex-col h-full relative">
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
      
      {/* Content area with animation or empty state */}
      <div className="flex-1 overflow-hidden relative bg-background">
        {showEmptyState ? (
          <EmptyState 
            onChangeFilters={handleChangeFilters}
            onReviewSkipped={handleReviewSkipped}
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroupIndex}
              initial={{ opacity: hasInitiallyMounted ? 0 : 1, x: hasInitiallyMounted ? 100 : 0 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="h-full overflow-y-auto scrollbar-hide pb-40 bg-background"
            >
              <div className="grid grid-cols-2 gap-3 px-4 mb-2">
                {currentGroup.profiles.map((profile, index) => (
                  <ProfileCard
                    key={index}
                    name={getFirstName(profile.name)}
                    age={profile.age}
                    imageUrl={profile.images[0]}
                    onClick={(rect) => {
                      setCardRect(rect);
                      setSelectedProfile(profile);
                    }}
                  />
                ))}
              </div>
              <GroupCard
                title={currentGroup.title}
                neighborhood={currentGroup.neighborhood}
                description={currentGroup.description}
                tags={currentGroup.tags}
              />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Fixed Action Buttons - positioned above bottom nav (hide when empty state) */}
      {!showEmptyState && (
        <div className="absolute bottom-20 left-0 right-0 px-4 pb-4 pointer-events-none z-10">
          <div className="flex gap-3 pointer-events-auto">
            <button
              onClick={handleSkip}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-border bg-white"
            >
              <X className="w-5 h-5" />
              <span>Skip</span>
            </button>
            <button
              onClick={handleMesh}
              className="flex-1 px-6 py-3 rounded-full bg-primary text-primary-foreground text-center"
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
            cardRect={cardRect}
            onBack={() => {
              setSelectedProfile(null);
              setCardRect(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Mesh Animation Overlay */}
      <AnimatePresence>
        {showMeshAnimation && (
          <MeshLogoAnimation onComplete={handleMeshAnimationComplete} />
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
            {/* Header */}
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

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-4 py-6">
                {/* Gender */}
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
                  <X className="w-5 h-5 rotate-180 text-muted-foreground" style={{ transform: 'rotate(-90deg)' }} />
                </button>

                {/* Location */}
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
                  <X className="w-5 h-5 rotate-180 text-muted-foreground" style={{ transform: 'rotate(-90deg)' }} />
                </button>

                {/* Age Range */}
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
                  <X className="w-5 h-5 rotate-180 text-muted-foreground" style={{ transform: 'rotate(-90deg)' }} />
                </button>

                {/* Group Size */}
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
                  <X className="w-5 h-5 rotate-180 text-muted-foreground" style={{ transform: 'rotate(-90deg)' }} />
                </button>

                {/* Interests */}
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
                  <X className="w-5 h-5 rotate-180 text-muted-foreground" style={{ transform: 'rotate(-90deg)' }} />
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
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <button
                onClick={() => setActiveFilterDetail(null)}
                className="w-10 h-10 flex items-center justify-center"
              >
                <X className="w-6 h-6" style={{ transform: 'rotate(90deg)' }} />
              </button>
              <h1 className="text-center">
                {activeFilterDetail === 'gender' && 'Gender'}
                {activeFilterDetail === 'location' && 'Location'}
                {activeFilterDetail === 'age' && 'Age Range'}
                {activeFilterDetail === 'groupSize' && 'Group Size'}
                {activeFilterDetail === 'interest' && 'Interests'}
              </h1>
              <div className="w-10" />
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* Gender Options */}
              {activeFilterDetail === 'gender' && (
                <div className="max-w-md mx-auto">
                  <p className="text-center text-muted-foreground mb-8 px-4">
                    Select the groups you'd like to see
                  </p>
                  <div className="space-y-3">
                    {['men', 'women', 'coed'].map((gender) => (
                      <button
                        key={gender}
                        onClick={() => {
                          const newGenders = filters.gender.includes(gender)
                            ? filters.gender.filter(g => g !== gender)
                            : [...filters.gender, gender];
                          setFilters({
                            ...filters,
                            gender: newGenders
                          });
                        }}
                        className={`w-full px-6 py-5 rounded-2xl transition-all ${
                          filters.gender.includes(gender)
                            ? 'bg-[rgb(107,157,150)] text-white shadow-lg shadow-[rgb(107,157,150)]/20'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            filters.gender.includes(gender) ? 'bg-white' : 'bg-[rgb(107,157,150)]'
                          }`} />
                          <span className="text-lg">
                            {gender === 'men' ? 'Men' : gender === 'women' ? 'Women' : 'Mixed'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-sm text-muted-foreground mt-6 px-4">
                    You can select multiple options
                  </p>
                </div>
              )}

              {/* Age Range */}
              {activeFilterDetail === 'age' && (
                <div className="px-2 py-6">
                  <p className="text-center text-muted-foreground mb-12">
                    Select the age range you're open to meeting
                  </p>
                  
                  <div className="relative px-8 mb-8">
                    <div className="relative h-12 mb-2 mx-4">
                      <div
                        className="absolute text-3xl transform -translate-x-1/2"
                        style={{
                          left: `${((filters.age[0] - 18) / (70 - 18)) * 100}%`,
                        }}
                      >
                        {filters.age[0]}
                      </div>
                      <div
                        className="absolute text-3xl transform -translate-x-1/2"
                        style={{
                          left: `${((filters.age[1] - 18) / (70 - 18)) * 100}%`,
                        }}
                      >
                        {filters.age[1]}
                      </div>
                    </div>

                    <Slider
                      min={18}
                      max={70}
                      step={1}
                      value={filters.age}
                      onValueChange={(value) => setFilters({
                        ...filters,
                        age: value as [number, number]
                      })}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {/* Group Size */}
              {activeFilterDetail === 'groupSize' && (
                <div className="px-2 py-6">
                  <p className="text-center text-muted-foreground mb-12">
                    Select the group size range
                  </p>
                  
                  <div className="relative px-8 mb-8">
                    <div className="relative h-12 mb-2 mx-4">
                      <div
                        className="absolute text-3xl transform -translate-x-1/2"
                        style={{
                          left: `${((filters.groupSize[0] - 2) / (12 - 2)) * 100}%`,
                        }}
                      >
                        {filters.groupSize[0]}
                      </div>
                      <div
                        className="absolute text-3xl transform -translate-x-1/2"
                        style={{
                          left: `${((filters.groupSize[1] - 2) / (12 - 2)) * 100}%`,
                        }}
                      >
                        {filters.groupSize[1]}
                      </div>
                    </div>

                    <Slider
                      min={2}
                      max={12}
                      step={1}
                      value={filters.groupSize}
                      onValueChange={(value) => setFilters({
                        ...filters,
                        groupSize: value as [number, number]
                      })}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {/* Location */}
              {activeFilterDetail === 'location' && (
                <div>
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
                  
                  {/* Selected Location */}
                  {filters.location && (
                    <div className="mb-4">
                      <div className="text-sm text-muted-foreground mb-2">Selected</div>
                      <div className="flex flex-wrap gap-2">
                        {(() => {
                          const selectedCity = topUSCities.find(c => c.value === filters.location);
                          return selectedCity ? (
                            <button
                              onClick={() => {
                                setFilters({
                                  ...filters,
                                  location: ''
                                });
                              }}
                              className="px-3 py-2 rounded-full bg-[rgb(107,157,150)] text-white text-sm flex items-center gap-2"
                            >
                              <span>{selectedCity.label}</span>
                              <X className="w-4 h-4" />
                            </button>
                          ) : null;
                        })()}
                      </div>
                    </div>
                  )}
                  
                  {locationSearch.trim() === '' ? (
                    <div className="text-center py-12 text-muted-foreground">
                      Start typing to search locations...
                    </div>
                  ) : (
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
                                location: city.value
                              });
                              setLocationSearch('');
                            }}
                            className={`w-full px-4 py-4 rounded-lg border text-left transition-colors ${
                              filters.location === city.value
                                ? 'bg-[rgb(107,157,150)] border-[rgb(107,157,150)] text-white'
                                : 'bg-white border-border hover:bg-gray-50'
                            }`}
                          >
                            {city.label}
                          </button>
                        ))}
                      {topUSCities.filter(city => 
                        city.label.toLowerCase().includes(locationSearch.toLowerCase())
                      ).length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                          No cities found
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Interests */}
              {activeFilterDetail === 'interest' && (
                <div>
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
                  
                  {/* Selected Interests */}
                  {filters.interest.length > 0 && (
                    <div className="mb-4">
                      <div className="text-sm text-muted-foreground mb-2">Selected</div>
                      <div className="flex flex-wrap gap-2">
                        {filters.interest.map((interestValue) => {
                          const activity = popularActivities.find(a => a.value === interestValue);
                          return activity ? (
                            <button
                              key={interestValue}
                              onClick={() => {
                                setFilters({
                                  ...filters,
                                  interest: filters.interest.filter(i => i !== interestValue)
                                });
                              }}
                              className="px-3 py-2 rounded-full bg-[rgb(107,157,150)] text-white text-sm flex items-center gap-2"
                            >
                              <span>{activity.label}</span>
                              <X className="w-4 h-4" />
                            </button>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                  
                  {interestSearch.trim() === '' ? (
                    <div className="text-center py-12 text-muted-foreground">
                      Start typing to search activities...
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {popularActivities
                        .filter(activity => 
                          activity.label.toLowerCase().includes(interestSearch.toLowerCase()) &&
                          !filters.interest.includes(activity.value)
                        )
                        .map((activity) => (
                          <button
                            key={activity.value}
                            onClick={() => {
                              setFilters({
                                ...filters,
                                interest: [...filters.interest, activity.value]
                              });
                              setInterestSearch('');
                            }}
                            className="w-full px-4 py-4 rounded-lg border text-left transition-colors bg-white border-border hover:bg-gray-50"
                          >
                            {activity.label}
                          </button>
                        ))}
                      {popularActivities.filter(activity => 
                        activity.label.toLowerCase().includes(interestSearch.toLowerCase()) &&
                        !filters.interest.includes(activity.value)
                      ).length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                          {filters.interest.some(i => 
                            popularActivities.find(a => a.value === i)?.label.toLowerCase().includes(interestSearch.toLowerCase())
                          ) ? 'Already selected' : 'No activities found'}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface Community {
  id: string;
  name: string;
  coverImage: string;
  tags: string[];
  memberCount: number;
  description: string;
  nextEvent?: {
    name: string;
    date: string;
  };
  members: {
    name: string;
    avatar: string;
  }[];
  isJoined: boolean;
}

export const mockCommunities: Community[] = [
  {
    id: '1',
    name: 'NYC Pickleball League',
    coverImage: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800',
    tags: ['Pickleball', 'Sports', 'NYC'],
    memberCount: 247,
    description: 'Join NYC\'s most active pickleball community! We organize weekly games, tournaments, and social events. All skill levels welcome.',
    nextEvent: {
      name: 'Saturday Morning Doubles',
      date: 'Sat, Dec 21',
    },
    members: [
      { name: 'Sarah J.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200' },
      { name: 'Mike T.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' },
      { name: 'Emma L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200' },
    ],
    isJoined: false,
  },
  {
    id: '2',
    name: 'Brooklyn Rooftop Hangs',
    coverImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    tags: ['Social', 'Rooftop', 'Brooklyn'],
    memberCount: 156,
    description: 'Exclusive rooftop gatherings across Brooklyn. Sunset drinks, city views, and great vibes.',
    nextEvent: {
      name: 'Winter Rooftop Party',
      date: 'Fri, Dec 20',
    },
    members: [
      { name: 'Alex K.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200' },
      { name: 'Jessica M.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200' },
    ],
    isJoined: true,
  },
  {
    id: '3',
    name: 'Manhattan Foodies',
    coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    tags: ['Food', 'Dining', 'Manhattan'],
    memberCount: 892,
    description: 'Exploring NYC\'s best restaurants, hidden gems, and food experiences together. From Michelin stars to street food.',
    nextEvent: {
      name: 'Omakase Experience',
      date: 'Sun, Dec 22',
    },
    members: [
      { name: 'David P.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200' },
      { name: 'Lisa R.', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200' },
      { name: 'Tom W.', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200' },
    ],
    isJoined: true,
  },
  {
    id: '4',
    name: 'Chelsea Yoga Collective',
    coverImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    tags: ['Yoga', 'Wellness', 'Chelsea'],
    memberCount: 324,
    description: 'Morning and evening yoga sessions in Chelsea. All levels welcome. Find your zen with our community.',
    members: [
      { name: 'Maya S.', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200' },
      { name: 'Chris H.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200' },
    ],
    isJoined: false,
  },
  {
    id: '5',
    name: 'Art Gallery Hoppers',
    coverImage: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800',
    tags: ['Art', 'Culture', 'NYC'],
    memberCount: 567,
    description: 'Weekly gallery tours and exhibition openings. Connect with fellow art enthusiasts and discover NYC\'s thriving art scene.',
    nextEvent: {
      name: 'Chelsea Gallery Walk',
      date: 'Thu, Dec 19',
    },
    members: [
      { name: 'Sophia L.', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200' },
      { name: 'James K.', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200' },
    ],
    isJoined: false,
  },
];

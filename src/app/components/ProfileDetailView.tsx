import React, { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Users, Instagram, ChevronRightIcon, UserCheck, UsersRound } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import beliIcon from 'figma:asset/7ff28d92e9e09946d55a7be978492da431f2ffc8.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface LinkedApp {
  name: 'instagram' | 'beli' | 'spotify' | 'strava' | 'linkedin';
  connected: boolean;
  username?: string;
}

export interface ProfileData {
  name: string;
  age: number;
  college?: string;
  location: string;
  bio: string;
  images: string[];
  catchphrase?: string;
  mutualFriends?: number;
  mutualFriendsNames?: Array<{ name: string; image: string }>;
  mutualGroups?: number;
  interests?: string[];
  linkedApps?: LinkedApp[];
}

interface ProfileDetailViewProps {
  profile: ProfileData;
  cardRect: DOMRect | null;
  onBack: () => void;
  showConnectedApps?: boolean; // Only show for Meshed profiles
}

export function ProfileDetailView({ profile, cardRect, onBack, showConnectedApps = false }: ProfileDetailViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showMutualFriendsModal, setShowMutualFriendsModal] = useState(false);
  const [showSharedGroupsModal, setShowSharedGroupsModal] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll({
    container: scrollContainerRef,
  });

  // Helper function to format name as first name only
  const formatName = (fullName: string) => {
    const parts = fullName.split(' ');
    return parts[0]; // Return just the first name
  };

  // Parallax effect for image
  const imageY = useTransform(scrollY, [0, 300], [0, -50]);
  const imageOpacity = useTransform(scrollY, [0, 200], [1, 0.3]);

  // Prevent body scrolling on mount
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.y > 150) {
      onBack();
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev < profile.images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : profile.images.length - 1));
  };

  const getInitialValues = () => {
    if (!cardRect) {
      return { x: 0, y: window.innerHeight, scale: 1 };
    }

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;
    const offsetX = cardCenterX - windowWidth / 2;
    const offsetY = cardCenterY - windowHeight / 2;
    const scaleX = cardRect.width / windowWidth;
    const scaleY = cardRect.height / windowHeight;
    const scale = Math.max(scaleX, scaleY);

    return { x: offsetX, y: offsetY, scale };
  };

  const initialValues = getInitialValues();

  const interests = profile.interests || ['🥂 Rooftops', '🎾 Pickleball', '🏄 Surfing', '🎶 Live Music'];
  const linkedApps = profile.linkedApps || [
    { name: 'instagram', connected: true, username: '@blaine' },
    { name: 'beli', connected: true },
    { name: 'spotify', connected: false },
    { name: 'strava', connected: true },
    { name: 'linkedin', connected: false },
  ];

  // Mock data for mutual friends - use profile's mutual friends if provided
  const mutualFriends = profile.mutualFriendsNames || [
    { name: 'Sarah Johnson', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
    { name: 'Mike Chen', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
    { name: 'Emily Davis', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
    { name: 'Alex Martinez', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' },
  ];

  // Mock data for shared groups
  const sharedGroups = [
    { name: 'Brooklyn Night Owls', image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=400&h=300&fit=crop', members: 8 },
    { name: 'Manhattan Foodies', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop', members: 12 },
  ];

  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center p-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-md" 
        onClick={onBack} 
      />
      
      {/* Bottom Sheet Modal */}
      <motion.div
        className="relative h-full w-full max-w-md flex flex-col bg-white overflow-hidden shadow-2xl rounded-2xl"
        style={{}}
        initial={{ 
          x: initialValues.x,
          y: initialValues.y,
          scale: initialValues.scale,
        }}
        animate={{ 
          x: 0,
          y: 0,
          scale: 1,
        }}
        exit={{ 
          x: initialValues.x,
          y: initialValues.y,
          scale: initialValues.scale,
          opacity: 0
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.2 }}
        onDragEnd={handleDragEnd}
      >
        {/* Drag Handle */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-12 h-1 bg-white/80 rounded-full shadow-sm"></div>

        {/* Close Button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto scrollbar-hide"
        >
          {/* Full-Bleed Image Carousel */}
          <motion.div 
            className="relative w-full h-[70vh] flex-shrink-0"
            style={{ y: imageY, opacity: imageOpacity }}
          >
            {/* Current Image */}
            <ImageWithFallback
              src={profile.images[currentImageIndex]}
              alt={`${profile.name} photo ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Bottom Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

            {/* Progress Dots */}
            <div className="absolute top-6 left-0 right-0 flex justify-center gap-1.5 z-10">
              {profile.images.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-all ${
                    idx === currentImageIndex
                      ? 'w-8 bg-white'
                      : 'w-1 bg-white/50'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/50 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/50 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Profile Header Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <div className="text-white">
                <div className="flex items-baseline gap-2.5 mb-2">
                  <h1 className="text-3xl">{formatName(profile.name)}</h1>
                  <span className="text-xl text-white/80">{profile.age}</span>
                </div>
                {profile.catchphrase && (
                  <p className="text-lg text-white/90">
                    {profile.catchphrase}
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Scroll Content Section */}
          <div className="bg-white px-6 pt-6 pb-8">
            {/* Mutual Connections */}
            {(profile.mutualFriends || profile.mutualGroups) && (
              <div className="mb-6">
                <div className="flex gap-3">
                  {profile.mutualFriends && profile.mutualFriends > 0 && (
                    <motion.button
                      onClick={() => setShowMutualFriendsModal(true)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 cursor-pointer"
                      style={{
                        background: 'rgba(255, 255, 255, 0.6)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(107, 157, 150, 0.2)',
                        borderRadius: '16px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                      }}
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ boxShadow: '0 2px 8px rgba(107, 157, 150, 0.15)', borderColor: 'rgba(107, 157, 150, 0.3)' }}
                      transition={{ duration: 0.2 }}
                    >
                      <UserCheck className="w-4 h-4" style={{ color: '#6B9D96' }} />
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {profile.mutualFriends} Mutual
                      </span>
                    </motion.button>
                  )}
                  {profile.mutualGroups && profile.mutualGroups > 0 && (
                    <motion.button
                      onClick={() => setShowSharedGroupsModal(true)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 cursor-pointer"
                      style={{
                        background: 'rgba(255, 255, 255, 0.6)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(107, 157, 150, 0.2)',
                        borderRadius: '16px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
                      }}
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ boxShadow: '0 2px 8px rgba(107, 157, 150, 0.15)', borderColor: 'rgba(107, 157, 150, 0.3)' }}
                      transition={{ duration: 0.2 }}
                    >
                      <UsersRound className="w-4 h-4" style={{ color: '#6B9D96' }} />
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {profile.mutualGroups} Shared
                      </span>
                    </motion.button>
                  )}
                </div>
              </div>
            )}

            {/* Bio - if exists */}
            {profile.bio && (
              <div className="mb-6">
                <p className="text-base leading-relaxed" style={{ color: '#374151' }}>
                  {profile.bio}
                </p>
              </div>
            )}

            {/* Location and College */}
            {(profile.location || profile.college) && (
              <div className="mb-6 space-y-2">
                {profile.location && (
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" style={{ color: '#6B9D96' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm" style={{ color: '#374151' }}>{profile.location}</span>
                  </div>
                )}
                {profile.college && (
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" style={{ color: '#6B9D96' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                    <span className="text-sm" style={{ color: '#374151' }}>{profile.college}</span>
                  </div>
                )}
              </div>
            )}

            {/* Interests */}
            {interests.length > 0 && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 rounded-full"
                      style={{ 
                        backgroundColor: 'rgba(107, 157, 150, 0.1)',
                        border: '1px solid rgba(107, 157, 150, 0.2)',
                      }}
                    >
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {interest}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Linked Apps - Only show for meshed profiles */}
            {showConnectedApps && linkedApps.filter(app => app.connected).length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-wide mb-3" style={{ color: '#9CA3AF' }}>Connected</h3>
                <div className="flex gap-3">
                  {linkedApps.filter(app => app.connected).map((app) => (
                    <LinkedAppIcon key={app.name} app={app} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Mutual Friends Modal */}
      <AnimatePresence>
        {showMutualFriendsModal && (
          <>
            {/* Backdrop - separate element for smoother blur */}
            <motion.div
              className="absolute inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowMutualFriendsModal(false)}
            />
            
            {/* Modal Content */}
            <motion.div
              className="absolute inset-0 z-[61] flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowMutualFriendsModal(false)}
            >
              <motion.div
                className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg" style={{ color: '#111111' }}>Mutual Friends</h3>
                <button
                  onClick={() => setShowMutualFriendsModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              
              {/* Friends List */}
              <div className="px-6 py-4 max-h-96 overflow-y-auto scrollbar-hide">
                <div className="space-y-3">
                  {mutualFriends.map((friend, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <ImageWithFallback
                        src={friend.image}
                        alt={friend.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                      />
                      <span className="text-sm" style={{ color: '#374151' }}>
                        {friend.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Shared Groups Modal */}
      <AnimatePresence>
        {showSharedGroupsModal && (
          <>
            {/* Backdrop - separate element for smoother blur */}
            <motion.div
              className="absolute inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowSharedGroupsModal(false)}
            />
            
            {/* Modal Content */}
            <motion.div
              className="absolute inset-0 z-[61] flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setShowSharedGroupsModal(false)}
            >
              <motion.div
                className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden"
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg" style={{ color: '#111111' }}>Shared Groups</h3>
                <button
                  onClick={() => setShowSharedGroupsModal(false)}
                  className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              
              {/* Groups List */}
              <div className="px-6 py-4 max-h-96 overflow-y-auto">
                <div className="space-y-3">
                  {sharedGroups.map((group, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <ImageWithFallback
                        src={group.image}
                        alt={group.name}
                        className="w-16 h-12 rounded-lg object-cover shadow-sm"
                      />
                      <div className="flex-1">
                        <div className="text-sm" style={{ color: '#111111' }}>
                          {group.name}
                        </div>
                        <div className="text-xs" style={{ color: '#888888' }}>
                          {group.members} members
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Linked App Icon Component
function LinkedAppIcon({ app }: { app: LinkedApp }) {
  const iconSize = 40;
  const opacity = app.connected ? 1 : 0.3;

  const getIcon = () => {
    switch (app.name) {
      case 'instagram':
        return (
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              width: iconSize, 
              height: iconSize,
              background: app.connected 
                ? 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)' 
                : '#E5E5E5',
              opacity,
            }}
          >
            <Instagram className="w-5 h-5 text-white" />
          </div>
        );
      case 'beli':
        return (
          <div 
            className="rounded-full flex items-center justify-center overflow-hidden"
            style={{ 
              width: iconSize, 
              height: iconSize,
              backgroundColor: app.connected ? '#FFFFFF' : '#E5E5E5',
              opacity,
            }}
          >
            <ImageWithFallback 
              src={beliIcon} 
              alt="beli" 
              className="w-full h-full object-cover"
            />
          </div>
        );
      case 'spotify':
        return (
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              width: iconSize, 
              height: iconSize,
              backgroundColor: app.connected ? '#1DB954' : '#E5E5E5',
              opacity,
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
            </svg>
          </div>
        );
      case 'strava':
        return (
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              width: iconSize, 
              height: iconSize,
              backgroundColor: app.connected ? '#FC4C02' : '#E5E5E5',
              opacity,
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
              <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/>
            </svg>
          </div>
        );
      case 'linkedin':
        return (
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              width: iconSize, 
              height: iconSize,
              backgroundColor: app.connected ? '#0077B5' : '#E5E5E5',
              opacity,
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </div>
        );
    }
  };

  return (
    <button className="transition-transform hover:scale-110">
      {getIcon()}
    </button>
  );
}

import { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface GroupProfileData {
  title: string;
  tagline?: string;
  distance: string;
  neighborhood: string;
  description: string;
  tags: string[];
  profiles: ProfileData[];
}

interface GroupProfileViewProps {
  group: GroupProfileData;
  onClose: () => void;
}

export function GroupProfileView({ group, onClose }: GroupProfileViewProps) {
  const [currentMemberIndex, setCurrentMemberIndex] = useState(0); // Start with first member
  const [selectedProfile, setSelectedProfile] = useState<ProfileData | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Helper function to format name as first name only
  const formatName = (fullName: string) => {
    const parts = fullName.split(' ');
    return parts[0];
  };

  const totalMembers = group.profiles.length;

  const handleDragEnd = (event: any, info: PanInfo) => {
    setIsDragging(false);
    const swipeThreshold = 100;
    const swipeVelocity = 500;

    // Check for vertical swipe down to close
    if (info.offset.y > swipeThreshold || info.velocity.y > swipeVelocity) {
      onClose();
      return;
    }

    // Handle horizontal swipes for member navigation
    if (Math.abs(info.offset.x) > swipeThreshold || Math.abs(info.velocity.x) > swipeVelocity) {
      if (info.offset.x > 0) {
        // Swipe right - go to previous
        if (currentMemberIndex > 0) {
          setCurrentMemberIndex(currentMemberIndex - 1);
        }
      } else {
        // Swipe left - go to next
        if (currentMemberIndex < totalMembers - 1) {
          setCurrentMemberIndex(currentMemberIndex + 1);
        }
      }
    }
    x.set(0);
    y.set(0);
  };

  const nextImage = () => {
    const currentMember = group.profiles[currentMemberIndex];
    setCurrentImageIndex((prev) => 
      prev < currentMember.images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    const currentMember = group.profiles[currentMemberIndex];
    setCurrentImageIndex((prev) => 
      prev > 0 ? prev - 1 : currentMember.images.length - 1
    );
  };



  const renderMemberCard = (member: ProfileData, memberIdx: number) => (
    <div 
      className="relative w-full h-full overflow-hidden shadow-xl cursor-grab active:cursor-grabbing"
      onClick={() => !isDragging && setSelectedProfile(member)}
    >
      <ImageWithFallback
        src={member.images[currentImageIndex]}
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

      {/* Image indicators */}
      {member.images.length > 1 && (
        <div className="absolute top-12 left-0 right-0 flex justify-center gap-1.5 px-3">
          {member.images.map((_, idx) => (
            <div
              key={idx}
              className="h-0.5 flex-1 rounded-full transition-all"
              style={{
                backgroundColor: idx === currentImageIndex ? 'white' : 'rgba(255, 255, 255, 0.4)',
                maxWidth: '30px',
              }}
            />
          ))}
        </div>
      )}

      {/* Navigation Arrows for images */}
      {member.images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
      
      {/* Member Info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className="text-2xl">{formatName(member.name)}</h2>
          <span className="text-lg">{member.age}</span>
        </div>
        {member.catchphrase && (
          <p className="text-sm opacity-90 mb-3">{member.catchphrase}</p>
        )}
        {member.college && (
          <p className="text-sm opacity-80">{member.college}</p>
        )}
      </div>
    </div>
  );

  if (selectedProfile) {
    return (
      <ProfileDetailView
        profile={selectedProfile}
        cardRect={null}
        onBack={() => setSelectedProfile(null)}
        showConnectedApps={false}
      />
    );
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition-colors"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
      >
        <X className="w-6 h-6" />
      </button>

      {/* Card Container */}
      <div className="h-full w-full max-w-md mx-auto">
        <div className="relative h-full w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMemberIndex}
              className="absolute inset-0"
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.7}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              style={{ x, y }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              {renderMemberCard(group.profiles[currentMemberIndex], currentMemberIndex)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation hint */}
      {totalMembers > 1 && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 px-4 max-w-md mx-auto">
          {/* Removed instructional hint text */}
        </div>
      )}
      {totalMembers === 1 && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 px-4 max-w-md mx-auto">
          <div className="text-sm text-gray-500 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
            Swipe down to close
          </div>
        </div>
      )}
    </motion.div>
  );
}
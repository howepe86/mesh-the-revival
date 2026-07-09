import React, { useState } from 'react';
import { CheckCircle2, MapPin, Users, Instagram, Camera, Edit2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EditProfile } from './EditProfile';
import { EditPhotos } from './EditPhotos';
import { SettingsScreen } from './SettingsScreen';
import { ProfileDetailView, ProfileData } from './ProfileDetailView';
import carsonImg1 from "figma:asset/c9d5ca1ba317024a568b7e674e84f81f54abbf0b.png";
import carsonImg2 from "figma:asset/e0657c0491280ffd25907b024249eb3c54c7c10a.png";
import carsonImg3 from "figma:asset/75119a77ce63ed2531919f7dd8f663cf0abf03d7.png";
import carsonImg4 from "figma:asset/bcf94a15b712c920c596109259ad38d5ecfb03b8.png";
import carsonImg5 from "figma:asset/6b211f96dc22f1d5fe3daf649ab20bcbff0993d4.png";
import carsonImg6 from "figma:asset/608b40c23220479501f126c82652ab71176db8fb.png";
import beliLogo from "figma:asset/7ff28d92e9e09946d55a7be978492da431f2ffc8.png";
import spotifyLogo from "figma:asset/cf9b5ea674999eb3f80eb0d93d0fd2183c214c9a.png";
import stravaLogo from "figma:asset/2610ed2303e4cdb7eff3d602e2bc52588b8da361.png";

interface ProfileTabProps {
  profile: {
    name: string;
    firstName: string;
    username: string;
    age: number;
    birthday: string;
    gender: string;
    location: string;
    hometown: string;
    occupation: string;
    school: string;
    organization: string;
    verified: boolean;
    mainImage: string;
    gallery: string[];
    interests: string[];
    favoriteActivities: string[];
    recentActivity: string;
    groupAffiliations: string[];
    mutualConnections: number;
    spotifyLink: string;
    instagramHandle: string;
    linkedApps: {
      beli: boolean;
      instagram: boolean;
      tiktok: boolean;
      strava: boolean;
      bereal: boolean;
      linkedin: boolean;
      venmo: boolean;
      snapchat: boolean;
      spotify: boolean;
    };
  };
  setProfile: React.Dispatch<React.SetStateAction<ProfileTabProps['profile']>>;
}

export function ProfileTab({ profile, setProfile }: ProfileTabProps) {
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showEditPhotos, setShowEditPhotos] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAvatarPrompt, setShowAvatarPrompt] = useState(false);
  const [showProfilePreview, setShowProfilePreview] = useState(false);
  const [avatarRect, setAvatarRect] = useState<DOMRect | null>(null);
  const [showVerificationInfo, setShowVerificationInfo] = useState(false);
  const [showAddConnections, setShowAddConnections] = useState(false);

  const handleSaveProfile = (updatedProfile: typeof profile) => {
    setProfile(updatedProfile);
    setShowEditProfile(false);
  };

  const handleSavePhotos = (gallery: string[]) => {
    setProfile(prev => ({
      ...prev,
      gallery,
    }));
    setShowEditPhotos(false);
  };

  const handleChangeAvatar = () => {
    // In a real app, this would open a file picker
    // For now, we'll just show the prompt was acknowledged
    setShowAvatarPrompt(false);
    alert('Photo library selection would open here');
  };

  const handleAvatarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    setAvatarRect(rect);
    setShowProfilePreview(true);
  };

  // Convert profile data to ProfileData format for ProfileDetailView
  const getProfileDataForPreview = (): ProfileData => {
    // Include all apps with their connection status
    const allApps = [
      { name: 'instagram' as const, connected: profile.linkedApps.instagram, username: profile.instagramHandle },
      { name: 'beli' as const, connected: profile.linkedApps.beli },
      { name: 'spotify' as const, connected: profile.linkedApps.spotify },
      { name: 'strava' as const, connected: profile.linkedApps.strava },
      { name: 'linkedin' as const, connected: profile.linkedApps.linkedin },
    ];

    return {
      name: profile.name,
      age: profile.age,
      college: profile.school,
      location: profile.location,
      bio: profile.recentActivity,
      images: [profile.mainImage, ...profile.gallery],
      catchphrase: `${profile.occupation} at ${profile.school}`,
      mutualFriends: profile.mutualConnections,
      mutualGroups: profile.groupAffiliations.length,
      interests: [...profile.interests, ...profile.favoriteActivities],
      linkedApps: allApps,
    };
  };

  if (showSettings) {
    return (
      <SettingsScreen
        onBack={() => setShowSettings(false)}
      />
    );
  }

  if (showEditProfile) {
    return <EditProfile profile={profile} onBack={() => setShowEditProfile(false)} onSave={handleSaveProfile} />;
  }

  if (showEditPhotos) {
    return (
      <EditPhotos
        gallery={profile.gallery}
        onBack={() => setShowEditPhotos(false)}
        onSave={handleSavePhotos}
      />
    );
  }

  const allInterests = [...profile.interests, ...profile.favoriteActivities];

  return (
    <>
      <div className="flex flex-col h-full bg-[#F9FAFB] overflow-y-auto scrollbar-hide pb-24">
        {/* Header Section with Avatar */}
        <div className="relative pt-8 pb-3 px-4 bg-white">
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#E5F1EF]/30 to-white" />
          
          <div className="relative flex flex-col items-center">
            {/* Avatar with edit button */}
            <div className="relative mb-4">
              <div 
                className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] cursor-pointer"
                onClick={handleAvatarClick}
              >
                <img
                  src={profile.mainImage}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAvatarPrompt(true);
                }}
                className="absolute bottom-1 right-1 w-9 h-9 bg-[#6B9D96] rounded-full flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.15)] z-10"
              >
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            </div>

          {/* Name and username */}
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-[22px] font-semibold text-foreground">{profile.name}</h1>
            {profile.verified && (
              <button
                onClick={() => setShowVerificationInfo(true)}
                className="flex items-center justify-center p-0.5 hover:opacity-70 transition-opacity"
              >
                <CheckCircle2 className="w-5 h-5 text-foreground stroke-foreground fill-white stroke-[2.5px]" />
              </button>
            )}
          </div>
          <p className="text-[15px] text-muted-foreground">{profile.username}</p>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="bg-white px-4 pt-2 pb-4 mb-1">
        <div className="flex items-start justify-around border border-border rounded-[12px] py-3">
          <div className="flex flex-col items-center gap-1 flex-1">
            <span className="text-[13px] text-muted-foreground">Age</span>
            <span className="text-[15px] text-foreground">{profile.age}</span>
          </div>
          <div className="w-px h-10 bg-border" />
          <div className="flex flex-col items-center gap-1 flex-1">
            <span className="text-[13px] text-muted-foreground">Location</span>
            <span className="text-[15px] text-foreground">{profile.location}</span>
          </div>
          <div className="w-px h-10 bg-border" />
          <div className="flex flex-col items-center gap-1 flex-1">
            <span className="text-[13px] text-muted-foreground">Groups</span>
            <span className="text-[15px] text-foreground">{profile.groupAffiliations.length}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white px-4 py-5 mb-1">
        <button 
          onClick={() => setShowEditProfile(true)}
          className="w-full bg-[#6B9D96] text-white py-3 px-6 rounded-[16px] shadow-[0_2px_8px_rgba(107,157,150,0.25)] text-center"
        >
          Edit Profile
        </button>
      </div>

      {/* Interests & Activities */}
      <div className="bg-white px-4 py-6 mb-1">
        <h3 className="text-[16px] font-medium text-foreground mb-4">Interests & Activities</h3>
        <div className="flex flex-wrap gap-2">
          {allInterests.map((interest, index) => (
            <span
              key={index}
              className="bg-[#E0F2F1] text-[#2C5F59] px-4 py-2 rounded-full text-[14px]"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="bg-white px-4 py-6 mb-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[16px] font-medium text-foreground">Gallery</h3>
          <button 
            onClick={() => setShowEditPhotos(true)}
            className="flex items-center gap-1 text-[#6B9D96] text-[14px] font-medium"
          >
            <Camera className="w-4 h-4" />
            Edit
          </button>
        </div>
        
        {/* Main large image */}
        <div className="mb-3 rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <img
            src={profile.gallery[0]}
            alt="Main gallery"
            className="w-full aspect-[4/3] object-cover"
          />
        </div>

        {/* Thumbnail row */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {profile.gallery.slice(1).map((image, index) => (
            <div key={index} className="flex-shrink-0 w-20 h-20 rounded-[16px] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
              <img
                src={image}
                alt={`Gallery ${index + 2}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Connected Apps */}
      <div className="bg-white px-4 py-6 mb-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[16px] font-medium text-foreground">Connected Apps</h3>
          <button 
            onClick={() => setShowAddConnections(true)}
            className="text-[14px] text-[#6B9D96] font-medium"
          >
            Review connections
          </button>
        </div>
        
        <div className="flex items-center justify-start gap-4 flex-wrap px-2">
          {/* Instagram */}
          {profile.linkedApps.instagram && (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
              <Instagram className="w-7 h-7 text-white" />
            </div>
          )}

          {/* Beli */}
          {profile.linkedApps.beli && (
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
              <ImageWithFallback src={beliLogo} alt="Beli" className="w-10 h-10 object-contain" />
            </div>
          )}

          {/* Strava */}
          {profile.linkedApps.strava && (
            <div className="w-14 h-14 rounded-full bg-[#FC4C02] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/>
              </svg>
            </div>
          )}

          {/* Spotify */}
          {profile.linkedApps.spotify && (
            <div className="w-14 h-14 rounded-full bg-[#1DB954] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
            </div>
          )}

          {/* LinkedIn */}
          {profile.linkedApps.linkedin && (
            <div className="w-14 h-14 rounded-full bg-[#0077B5] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Settings Button at bottom */}
      <div className="px-4 py-6">
        <button 
          onClick={() => setShowSettings(true)}
          className="w-full bg-white text-foreground py-3 px-6 rounded-[16px] border border-border shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-center"
        >
          Settings
        </button>
      </div>
    </div>

      {/* Avatar Change Prompt */}
      {showAvatarPrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 max-w-md mx-auto">
          <div className="bg-white rounded-t-[20px] w-full pb-8 animate-in slide-in-from-bottom duration-200">
            <div className="pt-6 pb-4 px-6">
              <h3 className="text-center text-[18px] font-medium text-foreground mb-2">
                Change profile photo?
              </h3>
              <p className="text-center text-[14px] text-muted-foreground">
                This will update your main profile picture
              </p>
            </div>
            
            <div className="px-4 space-y-2">
              <button
                onClick={handleChangeAvatar}
                className="w-full py-4 text-[#6B9D96] text-[16px] font-medium bg-white border-t border-border text-center"
              >
                Select from library
              </button>
              <button
                onClick={() => setShowAvatarPrompt(false)}
                className="w-full py-4 text-foreground text-[16px] font-medium bg-white border-t border-border text-center"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Preview */}
      {showProfilePreview && (
        <ProfileDetailView
          profile={getProfileDataForPreview()}
          cardRect={avatarRect}
          onBack={() => setShowProfilePreview(false)}
        />
      )}

      {/* Verification Info Modal */}
      {showVerificationInfo && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto px-4"
          onClick={() => setShowVerificationInfo(false)}
        >
          <div 
            className="bg-white rounded-[20px] w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-[#E5F1EF] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-foreground stroke-foreground fill-white stroke-[2.5px]" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-center text-[20px] font-semibold text-foreground mb-2">
              Verified User
            </h3>

            {/* Description */}
            <p className="text-center text-[15px] text-muted-foreground mb-6 leading-relaxed">
              This user has been verified through photo ID verification, providing an extra level of safety and authenticity for the Mesh community.
            </p>

            {/* Close button */}
            <button
              onClick={() => setShowVerificationInfo(false)}
              className="w-full py-3 px-6 bg-[#6B9D96] text-white rounded-full text-center"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Review Connections Modal */}
      {showAddConnections && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 max-w-md mx-auto"
          onClick={() => setShowAddConnections(false)}
        >
          <div 
            className="bg-white rounded-t-[24px] w-full pb-8 animate-in slide-in-from-bottom duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="pt-6 pb-4 px-6 border-b border-border">
              <h3 className="text-[20px] font-semibold text-foreground">
                Review Connections
              </h3>
              <p className="text-[14px] text-muted-foreground mt-1">
                Manage which apps are connected to your profile
              </p>
            </div>
            
            {/* Apps List */}
            <div className="px-4 py-4 space-y-2 max-h-[60vh] overflow-y-auto scrollbar-hide">
              {/* Instagram */}
              <div className="w-full flex items-center gap-4 p-4 rounded-[16px] bg-white border border-border">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-medium text-foreground">Instagram</h4>
                  <p className="text-[13px] text-muted-foreground">
                    {profile.linkedApps.instagram ? 'Connected' : 'Share your photos'}
                  </p>
                </div>
                {profile.linkedApps.instagram ? (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, instagram: false }
                      }));
                    }}
                    className="text-[14px] text-red-500 font-medium"
                  >
                    Unlink
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, instagram: true }
                      }));
                    }}
                    className="text-[14px] text-[#6B9D96] font-medium"
                  >
                    Connect
                  </button>
                )}
              </div>

              {/* Beli */}
              <div className="w-full flex items-center gap-4 p-4 rounded-[16px] bg-white border border-border">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
                  <ImageWithFallback src={beliLogo} alt="Beli" className="w-9 h-9 object-contain" />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-medium text-foreground">Beli</h4>
                  <p className="text-[13px] text-muted-foreground">
                    {profile.linkedApps.beli ? 'Connected' : 'Share your favorite spots'}
                  </p>
                </div>
                {profile.linkedApps.beli ? (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, beli: false }
                      }));
                    }}
                    className="text-[14px] text-red-500 font-medium"
                  >
                    Unlink
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, beli: true }
                      }));
                    }}
                    className="text-[14px] text-[#6B9D96] font-medium"
                  >
                    Connect
                  </button>
                )}
              </div>

              {/* Strava */}
              <div className="w-full flex items-center gap-4 p-4 rounded-[16px] bg-white border border-border">
                <div className="w-12 h-12 rounded-full bg-[#FC4C02] flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169"/>
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-medium text-foreground">Strava</h4>
                  <p className="text-[13px] text-muted-foreground">
                    {profile.linkedApps.strava ? 'Connected' : 'Share your activities'}
                  </p>
                </div>
                {profile.linkedApps.strava ? (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, strava: false }
                      }));
                    }}
                    className="text-[14px] text-red-500 font-medium"
                  >
                    Unlink
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, strava: true }
                      }));
                    }}
                    className="text-[14px] text-[#6B9D96] font-medium"
                  >
                    Connect
                  </button>
                )}
              </div>

              {/* Spotify */}
              <div className="w-full flex items-center gap-4 p-4 rounded-[16px] bg-white border border-border">
                <div className="w-12 h-12 rounded-full bg-[#1DB954] flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-medium text-foreground">Spotify</h4>
                  <p className="text-[13px] text-muted-foreground">
                    {profile.linkedApps.spotify ? 'Connected' : 'Share your music taste'}
                  </p>
                </div>
                {profile.linkedApps.spotify ? (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, spotify: false }
                      }));
                    }}
                    className="text-[14px] text-red-500 font-medium"
                  >
                    Unlink
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, spotify: true }
                      }));
                    }}
                    className="text-[14px] text-[#6B9D96] font-medium"
                  >
                    Connect
                  </button>
                )}
              </div>

              {/* LinkedIn */}
              <div className="w-full flex items-center gap-4 p-4 rounded-[16px] bg-white border border-border">
                <div className="w-12 h-12 rounded-full bg-[#0077B5] flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[15px] font-medium text-foreground">LinkedIn</h4>
                  <p className="text-[13px] text-muted-foreground">
                    {profile.linkedApps.linkedin ? 'Connected' : 'Show your professional side'}
                  </p>
                </div>
                {profile.linkedApps.linkedin ? (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, linkedin: false }
                      }));
                    }}
                    className="text-[14px] text-red-500 font-medium"
                  >
                    Unlink
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setProfile(prev => ({
                        ...prev,
                        linkedApps: { ...prev.linkedApps, linkedin: true }
                      }));
                    }}
                    className="text-[14px] text-[#6B9D96] font-medium"
                  >
                    Connect
                  </button>
                )}
              </div>
            </div>

            {/* Close button */}
            <div className="px-4 pt-2">
              <button
                onClick={() => setShowAddConnections(false)}
                className="w-full py-3 px-6 bg-white text-foreground rounded-[16px] border border-border text-center"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

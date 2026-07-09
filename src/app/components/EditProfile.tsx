import React, { useState } from 'react';
import { ArrowLeft, X, Calendar } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface ProfileData {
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
  };
}

interface EditProfileProps {
  profile: ProfileData;
  onBack: () => void;
  onSave: (profile: ProfileData) => void;
}

export function EditProfile({ profile, onBack, onSave }: EditProfileProps) {
  const [formData, setFormData] = useState(profile);
  const [savedData, setSavedData] = useState(profile);
  const [newInterest, setNewInterest] = useState('');
  const [newActivity, setNewActivity] = useState('');

  // Check if there are any changes compared to last saved version
  const hasChanges = JSON.stringify(formData) !== JSON.stringify(savedData);

  const handleSave = () => {
    onSave(formData);
    setSavedData(formData); // Update the saved baseline
    toast.success('Profile saved successfully!');
  };

  const handleAddInterest = () => {
    if (newInterest.trim()) {
      setFormData({
        ...formData,
        interests: [...formData.interests, newInterest.trim()],
      });
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (index: number) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter((_, i) => i !== index),
    });
  };

  const handleAddActivity = () => {
    if (newActivity.trim()) {
      setFormData({
        ...formData,
        favoriteActivities: [...formData.favoriteActivities, newActivity.trim()],
      });
      setNewActivity('');
    }
  };

  const handleRemoveActivity = (index: number) => {
    setFormData({
      ...formData,
      favoriteActivities: formData.favoriteActivities.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] overflow-y-auto scrollbar-hide pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-200 flex items-center gap-4 sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="flex-1">Edit Profile</h2>
        <button 
          onClick={handleSave}
          disabled={!hasChanges}
          className={`px-4 py-2 rounded-lg transition-all ${
            hasChanges 
              ? 'bg-[#6B9D96] text-white shadow-sm' 
              : 'text-gray-400 cursor-not-allowed'
          }`}
        >
          Save
        </button>
      </div>

      <div className="px-4 py-6 space-y-8">
        {/* Basic Info Section */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-[#6B7280] text-xs mb-1.5 block">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your full name"
              className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
            />
          </div>

          <div>
            <Label htmlFor="username" className="text-[#6B7280] text-xs mb-1.5 block">Username</Label>
            <Input
              id="username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="@username"
              className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age" className="text-[#6B7280] text-xs mb-1.5 block">Age</Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
              />
            </div>
            <div>
              <Label htmlFor="birthday" className="text-[#6B7280] text-xs mb-1.5 block">Birthday</Label>
              <div className="relative">
                <Input
                  id="birthday"
                  type="date"
                  value={formData.birthday}
                  onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                  className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
                />
                <Calendar className="w-4 h-4 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="gender" className="text-[#6B7280] text-xs mb-1.5 block">Gender</Label>
            <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
              <SelectTrigger className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Non-binary">Non-binary</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
                <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="h-px bg-gray-200" />

        {/* Location Section */}
        <div className="space-y-4">
          <h3 className="text-[#374151]">Location</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="location" className="text-[#6B7280] text-xs mb-1.5 block">Current City</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City or neighborhood"
                className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
              />
            </div>

            <div>
              <Label htmlFor="hometown" className="text-[#6B7280] text-xs mb-1.5 block">Hometown</Label>
              <Input
                id="hometown"
                value={formData.hometown}
                onChange={(e) => setFormData({ ...formData, hometown: e.target.value })}
                placeholder="Optional"
                className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200" />

        {/* Education & Work Section */}
        <div className="space-y-4">
          <h3 className="text-[#374151]">Education & Work</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="occupation" className="text-[#6B7280] text-xs mb-1.5 block">Occupation</Label>
              <Input
                id="occupation"
                value={formData.occupation}
                onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                placeholder="Your job title or profession"
                className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
              />
            </div>

            <div>
              <Label htmlFor="school" className="text-[#6B7280] text-xs mb-1.5 block">School</Label>
              <Input
                id="school"
                value={formData.school}
                onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                placeholder="College or university"
                className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200" />

        {/* Personalization Section */}
        <div className="space-y-4">
          <h3 className="text-[#374151]">Interests & Hobbies</h3>
          
          <Input
            value={newInterest}
            onChange={(e) => setNewInterest(e.target.value)}
            placeholder="Add an interest"
            onKeyPress={(e) => e.key === 'Enter' && handleAddInterest()}
            className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
          />

          {formData.interests.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.interests.map((interest, index) => (
                <div
                  key={index}
                  className="bg-[#E5F1EF] text-[#374151] px-3 py-2 rounded-full text-sm flex items-center gap-2 shadow-sm"
                >
                  {interest}
                  <button 
                    onClick={() => handleRemoveInterest(index)}
                    className="hover:bg-white/50 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="h-px bg-gray-200" />

        {/* Favorite Activities Section */}
        <div className="space-y-4">
          <h3 className="text-[#374151]">Favorite Activities</h3>
          
          <Input
            value={newActivity}
            onChange={(e) => setNewActivity(e.target.value)}
            placeholder="Add an activity"
            onKeyPress={(e) => e.key === 'Enter' && handleAddActivity()}
            className="bg-white border-[#E5E7EB] rounded-lg h-11 shadow-sm focus-visible:border-[#6B9D96] focus-visible:ring-[#6B9D96]"
          />

          {formData.favoriteActivities.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.favoriteActivities.map((activity, index) => (
                <div
                  key={index}
                  className="bg-[#E5F1EF] text-[#374151] px-3 py-2 rounded-full text-sm flex items-center gap-2 shadow-sm"
                >
                  {activity}
                  <button 
                    onClick={() => handleRemoveActivity(index)}
                    className="hover:bg-white/50 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

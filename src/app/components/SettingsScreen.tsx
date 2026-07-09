import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, LogOut, Globe, Ruler } from 'lucide-react';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { TermsOfService } from './TermsOfService';
import { PrivacyPolicy } from './PrivacyPolicy';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  // Settings state
  const [pushNotifications, setPushNotifications] = useState(true);
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [eventInvites, setEventInvites] = useState(true);
  const [pauseProfile, setPauseProfile] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);
  const [language, setLanguage] = useState('en');
  const [distanceUnit, setDistanceUnit] = useState('MI');
  const [heightUnit, setHeightUnit] = useState('FT');

  // Modal states
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPhoneEmailModal, setShowPhoneEmailModal] = useState(false);
  const [showManageGroupsModal, setShowManageGroupsModal] = useState(false);
  const [showBlockedUsersModal, setShowBlockedUsersModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showTermsOfService, setShowTermsOfService] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  // Form states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('carson.kabance@example.com');
  const [phone] = useState('+1 (555) 123-4567');
  const [feedbackText, setFeedbackText] = useState('');

  // Mock data
  const groups = [
    { id: 1, name: 'Guys on 10th', members: 12 },
    { id: 2, name: 'Virginia Tech NYC', members: 24 },
    { id: 3, name: 'Chelsea Sports Club', members: 8 },
  ];

  const blockedUsers = [
    { id: 1, name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
  ];

  const handlePasswordChange = () => {
    // In a real app, this would call an API
    setShowPasswordModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleEmailUpdate = () => {
    // In a real app, this would call an API
    setShowPhoneEmailModal(false);
  };

  const handleSubmitFeedback = () => {
    // In a real app, this would call an API
    setShowFeedbackModal(false);
    setFeedbackText('');
  };

  // If Terms of Service is shown, render it
  if (showTermsOfService) {
    return <TermsOfService onBack={() => setShowTermsOfService(false)} />;
  }

  // If Privacy Policy is shown, render it
  if (showPrivacyPolicy) {
    return <PrivacyPolicy onBack={() => setShowPrivacyPolicy(false)} />;
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-4 border-b border-border">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="text-foreground">Settings</h2>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        {/* Account Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">ACCOUNT</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <button
              onClick={() => setShowPasswordModal(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">Change Password</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => setShowManageGroupsModal(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">Manage Groups</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => setShowPhoneEmailModal(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors"
            >
              <span className="text-foreground">Phone & Email</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">NOTIFICATIONS</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <span className="text-foreground">Push Notifications</span>
              <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
            </div>
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <span className="text-foreground">Message Notifications</span>
              <Switch checked={messageNotifications} onCheckedChange={setMessageNotifications} />
            </div>
            <div className="flex items-center justify-between px-4 py-4">
              <span className="text-foreground">Event Invites</span>
              <Switch checked={eventInvites} onCheckedChange={setEventInvites} />
            </div>
          </div>
        </div>

        {/* Privacy & Safety Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">PRIVACY & SAFETY</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="flex items-center justify-between px-4 py-4 border-b border-border">
              <div className="flex-1">
                <p className="text-foreground">Pause Profile</p>
                <p className="text-xs text-muted-foreground mt-0.5">Hide your profile from groups</p>
              </div>
              <Switch checked={pauseProfile} onCheckedChange={setPauseProfile} />
            </div>
            <button
              onClick={() => setShowBlockedUsersModal(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">Blocked Users</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <div className="flex items-center justify-between px-4 py-4">
              <span className="text-foreground">Location Sharing</span>
              <Switch checked={locationSharing} onCheckedChange={setLocationSharing} />
            </div>
          </div>
        </div>

        {/* App Preferences Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">APP PREFERENCES</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <div className="px-4 py-4 border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">Language</span>
                </div>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="zh">中文</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="px-4 py-4">
              <div className="flex items-center gap-2 mb-3">
                <Ruler className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">Measurement Units</span>
              </div>
              <div className="space-y-3">
                <div>
                  <Label className="text-sm text-muted-foreground mb-1.5 block">Distance</Label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setDistanceUnit('MI')}
                      className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${
                        distanceUnit === 'MI'
                          ? 'bg-[#7FCCC1] text-white border-[#7FCCC1]'
                          : 'bg-white text-foreground border-border hover:bg-muted/50'
                      }`}
                    >
                      Miles (MI)
                    </button>
                    <button
                      onClick={() => setDistanceUnit('KM')}
                      className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${
                        distanceUnit === 'KM'
                          ? 'bg-[#7FCCC1] text-white border-[#7FCCC1]'
                          : 'bg-white text-foreground border-border hover:bg-muted/50'
                      }`}
                    >
                      Kilometers (KM)
                    </button>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground mb-1.5 block">Height</Label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setHeightUnit('FT')}
                      className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${
                        heightUnit === 'FT'
                          ? 'bg-[#7FCCC1] text-white border-[#7FCCC1]'
                          : 'bg-white text-foreground border-border hover:bg-muted/50'
                      }`}
                    >
                      Feet (FT)
                    </button>
                    <button
                      onClick={() => setHeightUnit('CM')}
                      className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${
                        heightUnit === 'CM'
                          ? 'bg-[#7FCCC1] text-white border-[#7FCCC1]'
                          : 'bg-white text-foreground border-border hover:bg-muted/50'
                      }`}
                    >
                      Centimeters (CM)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Help & Feedback Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">HELP & FEEDBACK</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
            <button
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">FAQ / Support Center</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">Report a Problem</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors"
            >
              <span className="text-foreground">Submit Feedback</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-3">ABOUT</p>
          <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden mb-4">
            <button
              onClick={() => setShowTermsOfService(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="text-foreground">Terms of Service</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => setShowPrivacyPolicy(true)}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-muted/50 transition-colors"
            >
              <span className="text-foreground">Privacy Policy</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Log Out Button */}
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full bg-white rounded-xl shadow-sm border border-destructive px-4 py-4 hover:bg-destructive/5 transition-colors"
          >
            <div className="flex items-center justify-center gap-2">
              <LogOut className="w-5 h-5 text-destructive" />
              <span className="text-destructive">Log Out</span>
            </div>
          </button>

          {/* App Version */}
          <p className="text-center text-xs text-muted-foreground mt-4">Mesh v1.0.0</p>
        </div>
      </div>

      {/* Change Password Modal */}
      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>Update your account password</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Current Password</Label>
              <Input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>New Password</Label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>Confirm New Password</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPasswordModal(false)}>
              Cancel
            </Button>
            <Button onClick={handlePasswordChange} className="bg-[#7FCCC1] hover:bg-[#6B9D96]">
              Update Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Phone & Email Modal */}
      <Dialog open={showPhoneEmailModal} onOpenChange={setShowPhoneEmailModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Phone & Email</DialogTitle>
            <DialogDescription>Update your contact information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Phone Number</Label>
              <Input
                type="tel"
                value={phone}
                disabled
                className="mt-1.5 bg-muted"
              />
              <p className="text-xs text-muted-foreground mt-1">Contact support to edit</p>
            </div>
            <div>
              <Label>Email Address</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPhoneEmailModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleEmailUpdate} className="bg-[#7FCCC1] hover:bg-[#6B9D96]">
              Update Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Manage Groups Modal */}
      <Dialog open={showManageGroupsModal} onOpenChange={setShowManageGroupsModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Manage Groups</DialogTitle>
            <DialogDescription>View and manage your group memberships</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              {groups.map((group) => (
                <div key={group.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                  <div>
                    <p className="text-foreground">{group.name}</p>
                    <p className="text-xs text-muted-foreground">{group.members} members</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive border-destructive hover:bg-destructive/10"
                  >
                    Leave
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowManageGroupsModal(false)} className="w-full">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Blocked Users Modal */}
      <Dialog open={showBlockedUsersModal} onOpenChange={setShowBlockedUsersModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Blocked Users</DialogTitle>
            <DialogDescription>Manage your blocked users list</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {blockedUsers.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No blocked users</p>
            ) : (
              <div className="space-y-2">
                {blockedUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                      <p className="text-foreground">{user.name}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-[#7FCCC1] border-[#7FCCC1] hover:bg-[#7FCCC1]/10"
                    >
                      Unblock
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBlockedUsersModal(false)} className="w-full">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Submit Feedback Modal */}
      <Dialog open={showFeedbackModal} onOpenChange={setShowFeedbackModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Submit Feedback</DialogTitle>
            <DialogDescription>Share your thoughts and suggestions with us</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label>Your Feedback</Label>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Tell us what you think..."
              className="w-full mt-1.5 p-3 border border-border rounded-lg resize-none h-32 focus:outline-none focus:ring-2 focus:ring-[#7FCCC1]"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFeedbackModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitFeedback} className="bg-[#7FCCC1] hover:bg-[#6B9D96]">
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Logout Confirmation Modal */}
      <Dialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Log Out</DialogTitle>
            <DialogDescription>Confirm you want to log out of your account</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-foreground">Are you sure you want to log out?</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogoutConfirm(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowLogoutConfirm(false);
                // In a real app, this would handle logout
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              Log Out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

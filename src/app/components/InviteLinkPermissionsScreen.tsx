import { useState } from 'react';
import { ChevronLeft, Check, Copy, RefreshCw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type ShareLinkPermission = 'admins' | 'all';

interface InviteLinkPermissionsScreenProps {
  currentSetting?: ShareLinkPermission;
  inviteLink?: string;
  onBack: () => void;
  onSave?: (setting: ShareLinkPermission) => void;
  onResetLink?: () => void;
}

export function InviteLinkPermissionsScreen({ 
  currentSetting = 'all',
  inviteLink = 'mesh.app/join/abc123xyz',
  onBack,
  onSave,
  onResetLink
}: InviteLinkPermissionsScreenProps) {
  const [selected, setSelected] = useState<ShareLinkPermission>(currentSetting);

  const options: { value: ShareLinkPermission; label: string; subtitle: string }[] = [
    { 
      value: 'admins', 
      label: 'Admins only', 
      subtitle: 'Only admins can share the invite link' 
    },
    { 
      value: 'all', 
      label: 'All members', 
      subtitle: 'Any member can share the invite link' 
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${inviteLink}`);
    toast.success('Invite link copied to clipboard');
  };

  const handleResetLink = () => {
    if (onResetLink) {
      onResetLink();
    }
    toast.success('Invite link has been reset');
  };

  const handleSave = () => {
    if (onSave) {
      onSave(selected);
    }
    toast.success('Link permissions updated');
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Invite Link Permissions</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-4 overflow-y-auto scrollbar-hide">
        {/* Permissions */}
        <div className="mb-6">
          <p className="text-xs text-muted-foreground mb-4 px-1">
            Control who can share the invite link
          </p>
          
          <div className="space-y-1">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelected(option.value)}
                className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl border transition-colors ${
                  selected === option.value
                    ? 'bg-[#6B9D96]/5 border-[#6B9D96]'
                    : 'bg-white border-[#EDEDED] hover:bg-gray-50'
                }`}
              >
                <div className="flex-1 text-left">
                  <p className="text-sm">{option.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{option.subtitle}</p>
                </div>
                {selected === option.value && (
                  <Check className="w-5 h-5 text-[#6B9D96]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Current Invite Link */}
        <div>
          <p className="text-xs text-muted-foreground mb-3 px-1">
            CURRENT INVITE LINK
          </p>
          
          <div className="bg-gray-50 rounded-xl p-4 mb-3">
            <p className="text-sm text-muted-foreground break-all">{inviteLink}</p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleCopyLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Copy className="w-4 h-4 text-[#6B9D96]" />
              <span className="text-sm text-[#6B9D96]">Copy Link</span>
            </button>

            <button
              onClick={handleResetLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">Reset Link</span>
            </button>
          </div>

          <p className="text-xs text-muted-foreground mt-3 px-1">
            Resetting the link will invalidate the old one and create a new invite link
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="p-5 border-t border-[#EDEDED] flex-shrink-0 pb-24">
        <button
          onClick={handleSave}
          className="w-full py-3.5 bg-[#6B9D96] text-white rounded-xl hover:bg-[#7FCCC1] transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
}
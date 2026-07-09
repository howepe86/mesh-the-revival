import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Input } from './ui/input';
import { toast } from 'sonner@2.0.3';

interface GroupNicknameScreenProps {
  currentNickname?: string;
  onBack: () => void;
  onSave?: (nickname: string) => void;
}

export function GroupNicknameScreen({ 
  currentNickname = '',
  onBack,
  onSave
}: GroupNicknameScreenProps) {
  const [nickname, setNickname] = useState(currentNickname);

  const handleSave = () => {
    if (onSave) {
      onSave(nickname);
    }
    toast.success(nickname ? 'Nickname updated' : 'Nickname removed');
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Nickname</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-6">
        <div>
          <Input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Set a group nickname"
            className="text-base border-[#EDEDED] focus:border-[#6B9D96] focus:ring-[#6B9D96]"
            maxLength={30}
          />
          <p className="text-xs text-muted-foreground mt-2">
            Nicknames are only visible to your group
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
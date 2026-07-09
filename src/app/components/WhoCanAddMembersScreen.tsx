import { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type AddMembersPermission = 'admins' | 'all';

interface WhoCanAddMembersScreenProps {
  currentSetting?: AddMembersPermission;
  onBack: () => void;
  onSave?: (setting: AddMembersPermission) => void;
}

export function WhoCanAddMembersScreen({ 
  currentSetting = 'admins',
  onBack,
  onSave
}: WhoCanAddMembersScreenProps) {
  const [selected, setSelected] = useState<AddMembersPermission>(currentSetting);

  const options: { value: AddMembersPermission; label: string; subtitle: string }[] = [
    { 
      value: 'admins', 
      label: 'Admins only', 
      subtitle: 'Only group admins can add new members' 
    },
    { 
      value: 'all', 
      label: 'All members', 
      subtitle: 'Any group member can add new people' 
    },
  ];

  const handleSave = () => {
    if (onSave) {
      onSave(selected);
    }
    toast.success('Permission settings updated');
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Who Can Add Members</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-4">
        <p className="text-xs text-muted-foreground mb-4 px-1">
          Control who can invite new members to this group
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
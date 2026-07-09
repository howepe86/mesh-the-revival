import { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type MuteOption = 'off' | '1h' | '8h' | '24h' | 'always';

interface MuteNotificationsScreenProps {
  currentSetting?: MuteOption;
  onBack: () => void;
  onSave?: (setting: MuteOption) => void;
}

export function MuteNotificationsScreen({ 
  currentSetting = 'off',
  onBack,
  onSave
}: MuteNotificationsScreenProps) {
  const [selected, setSelected] = useState<MuteOption>(currentSetting);

  const options: { value: MuteOption; label: string; subtitle: string }[] = [
    { value: 'off', label: 'Off', subtitle: 'Receive all notifications' },
    { value: '1h', label: 'For 1 hour', subtitle: 'Notifications muted until next hour' },
    { value: '8h', label: 'For 8 hours', subtitle: 'Notifications muted for the workday' },
    { value: '24h', label: 'For 24 hours', subtitle: 'Notifications muted for one day' },
    { value: 'always', label: 'Until manually unmuted', subtitle: 'Notifications off indefinitely' },
  ];

  const handleSave = () => {
    if (onSave) {
      onSave(selected);
    }
    const selectedOption = options.find(opt => opt.value === selected);
    toast.success(`Notifications ${selected === 'off' ? 'unmuted' : 'muted'}`);
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Mute Notifications</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-4">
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
          Apply
        </button>
      </div>
    </div>
  );
}
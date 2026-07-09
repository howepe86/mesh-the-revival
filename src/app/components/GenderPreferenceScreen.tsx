import { useState } from 'react';
import { Check } from 'lucide-react';

interface PreferenceOption {
  id: string;
  label: string;
}

interface GenderPreferenceScreenProps {
  title?: string;
  subtitle?: string;
  options?: PreferenceOption[];
  selectedOptions?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
  onBack?: () => void;
  onContinue?: () => void;
}

const DEFAULT_OPTIONS: PreferenceOption[] = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'everyone', label: 'Everyone' },
  { id: 'prefer-not-to-say', label: 'Prefer not to say' },
];

export function GenderPreferenceScreen({
  title = 'Who are you open to meeting?',
  subtitle = 'Choose all that apply.',
  options = DEFAULT_OPTIONS,
  selectedOptions: controlledSelected,
  onSelectionChange,
  onBack,
  onContinue,
}: GenderPreferenceScreenProps) {
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  
  // Use controlled or uncontrolled state
  const selectedOptions = controlledSelected !== undefined ? controlledSelected : internalSelected;
  
  const handleToggle = (optionId: string) => {
    const newSelected = selectedOptions.includes(optionId)
      ? selectedOptions.filter(id => id !== optionId)
      : [...selectedOptions, optionId];
    
    if (controlledSelected === undefined) {
      setInternalSelected(newSelected);
    }
    
    onSelectionChange?.(newSelected);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA]">
      {/* Header Section */}
      <div className="px-6 pt-8 pb-6 bg-white">
        <h1 className="mb-2 text-center">{title}</h1>
        <p className="text-sm text-muted-foreground text-center">{subtitle}</p>
      </div>

      {/* Options List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="bg-white divide-y divide-[#E5E5E5]">
          {options.map((option, index) => {
            const isSelected = selectedOptions.includes(option.id);
            
            return (
              <button
                key={option.id}
                onClick={() => handleToggle(option.id)}
                className="w-full flex items-center justify-between px-6 py-3 min-h-[44px] active:bg-secondary/30 transition-colors"
              >
                {/* Label */}
                <span className="text-left">{option.label}</span>
                
                {/* Square Checkbox */}
                <div
                  className={`w-[22px] h-[22px] rounded-lg border-[1.5px] flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#6B9D96] border-[#6B9D96]'
                      : 'bg-white border-[#C7C7CC]'
                  }`}
                >
                  {isSelected && (
                    <Check className="w-4 h-4 text-white stroke-[3]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Button (Optional) */}
      {onContinue && (
        <div className="px-6 py-4 bg-white border-t border-[#E5E5E5]">
          <button
            onClick={onContinue}
            disabled={selectedOptions.length === 0}
            className="w-full py-3.5 bg-[#6B9D96] text-white rounded-full hover:bg-[#7FCCC1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}

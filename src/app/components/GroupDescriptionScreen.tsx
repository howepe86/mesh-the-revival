import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';

interface GroupDescriptionScreenProps {
  currentDescription?: string;
  onBack: () => void;
  onSave?: (description: string) => void;
}

export function GroupDescriptionScreen({ 
  currentDescription = '',
  onBack,
  onSave
}: GroupDescriptionScreenProps) {
  const [description, setDescription] = useState(currentDescription);
  const maxLength = 140;

  const handleSave = () => {
    if (onSave) {
      onSave(description);
    }
    toast.success('Group description updated');
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Description</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-6">
        <Textarea
          value={description}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              setDescription(e.target.value);
            }
          }}
          placeholder="Add a short description…"
          className="min-h-[120px] text-base resize-none border-[#EDEDED] focus:border-[#6B9D96] focus:ring-[#6B9D96]"
        />
        <p className="text-xs text-muted-foreground mt-2 text-right">
          {description.length} / {maxLength}
        </p>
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
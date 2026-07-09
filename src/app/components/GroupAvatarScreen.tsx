import { useRef } from 'react';
import { ChevronLeft, Camera, Trash2, Grid } from 'lucide-react';
import { GroupAvatar } from './GroupAvatar';
import { toast } from 'sonner@2.0.3';

interface GroupAvatarScreenProps {
  groupMembers: string[];
  onBack: () => void;
  onChangePhoto?: () => void;
  onRemovePhoto?: () => void;
  onAutoGenerate?: () => void;
}

export function GroupAvatarScreen({ 
  groupMembers,
  onBack,
  onChangePhoto,
  onRemovePhoto,
  onAutoGenerate
}: GroupAvatarScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChangePhoto = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      toast.success('Group avatar updated!');
      if (onChangePhoto) {
        onChangePhoto();
      }
      event.target.value = '';
      onBack();
    }
  };

  const handleRemovePhoto = () => {
    toast.success('Group avatar removed');
    if (onRemovePhoto) {
      onRemovePhoto();
    }
    onBack();
  };

  const handleAutoGenerate = () => {
    toast.success('Auto-generated collage created');
    if (onAutoGenerate) {
      onAutoGenerate();
    }
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoSelected}
      />

      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Avatar</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-8">
        {/* Current Avatar */}
        <div className="flex flex-col items-center mb-8">
          <GroupAvatar members={groupMembers} size={140} />
          <p className="text-sm text-muted-foreground mt-3">Current Group Avatar</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          <button
            onClick={handleChangePhoto}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-[#6B9D96]/10 flex items-center justify-center">
              <Camera className="w-5 h-5 text-[#6B9D96]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm">Change Photo</p>
              <p className="text-xs text-muted-foreground">Upload a custom image</p>
            </div>
          </button>

          <button
            onClick={handleAutoGenerate}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-[#6B9D96]/10 flex items-center justify-center">
              <Grid className="w-5 h-5 text-[#6B9D96]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm">Auto-generate Collage</p>
              <p className="text-xs text-muted-foreground">Create from member photos</p>
            </div>
          </button>

          <button
            onClick={handleRemovePhoto}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-[#EDEDED] rounded-xl hover:bg-red-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-red-600">Remove Photo</p>
              <p className="text-xs text-red-400">Return to default collage</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

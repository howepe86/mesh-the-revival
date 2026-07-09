import { Camera, Image } from 'lucide-react';

interface ImagesActionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ImagesActionModal({ isOpen, onClose }: ImagesActionModalProps) {
  if (!isOpen) return null;

  const handleTakePhoto = () => {
    console.log('Take photo');
    onClose();
  };

  const handleChooseFromRoll = () => {
    console.log('Choose from camera roll');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl mx-6 w-full max-w-md overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <h2 className="text-center">Add Images</h2>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <button
            onClick={handleTakePhoto}
            className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-6 flex items-center gap-4 hover:bg-[#7FCCC1] transition-colors shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Camera className="w-6 h-6" />
            </div>
            <span className="text-lg">Take Photo</span>
          </button>

          <button
            onClick={handleChooseFromRoll}
            className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-6 flex items-center gap-4 hover:bg-[#7FCCC1] transition-colors shadow-sm"
          >
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Image className="w-6 h-6" />
            </div>
            <span className="text-lg">Choose from Camera Roll</span>
          </button>
        </div>

        {/* Cancel button */}
        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-3 text-gray-600 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

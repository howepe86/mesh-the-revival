import { useState } from 'react';
import { ChevronLeft, X, Image as ImageIcon } from 'lucide-react';

interface GalleryItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  timestamp: string;
}

interface GroupGalleryScreenProps {
  items?: GalleryItem[];
  onBack: () => void;
}

export function GroupGalleryScreen({ 
  items = [],
  onBack
}: GroupGalleryScreenProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const handleItemClick = (item: GalleryItem) => {
    setSelectedItem(item);
  };

  const handleCloseViewer = () => {
    setSelectedItem(null);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Gallery</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-[#F8F9FA]">
        {items.length > 0 ? (
          <div className="p-1">
            <div className="grid grid-cols-3 gap-1">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="aspect-square bg-gray-200 rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
                >
                  <img 
                    src={item.url} 
                    alt="Gallery item"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : (
          // Empty State
          <div className="flex flex-col items-center justify-center h-full px-8 pb-20">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <ImageIcon className="w-12 h-12 text-gray-400" />
            </div>
            <p className="text-sm text-center text-muted-foreground">
              Photos shared in this group will appear here.
            </p>
          </div>
        )}
      </div>

      {/* Full-screen Viewer */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-black/50">
            <button 
              onClick={handleCloseViewer}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <p className="text-sm text-white/70">{selectedItem.timestamp}</p>
          </div>

          {/* Image */}
          <div className="flex-1 flex items-center justify-center p-4">
            <img 
              src={selectedItem.url} 
              alt="Full size"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

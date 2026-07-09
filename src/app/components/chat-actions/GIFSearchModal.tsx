import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '../ui/input';

interface GIFSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mock GIF data
const mockGifs = [
  'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=300',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300',
  'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300',
  'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300',
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300',
  'https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=300',
  'https://images.unsplash.com/photo-1499415479124-43c32433a620?w=300',
];

export function GIFSearchModal({ isOpen, onClose }: GIFSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGif, setSelectedGif] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGifSelect = (gifUrl: string) => {
    setSelectedGif(gifUrl);
    console.log('Selected GIF:', gifUrl);
    // Simulate inserting into chat
    setTimeout(() => {
      onClose();
      setSearchQuery('');
      setSelectedGif(null);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md overflow-hidden shadow-xl max-h-[90vh] flex flex-col">
        {/* Header with Search */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h2>Search GIFs</h2>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for GIFs..."
              className="w-full pl-10"
            />
          </div>
        </div>

        {/* Drag bar for mobile */}
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-2 sm:hidden" />

        {/* GIF Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-3 gap-2">
            {mockGifs.map((gif, index) => (
              <button
                key={index}
                onClick={() => handleGifSelect(gif)}
                className="aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity relative group"
              >
                <img 
                  src={gif} 
                  alt={`GIF ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {selectedGif === gif && (
                  <div className="absolute inset-0 bg-[#6B9D96]/30 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8L6 11L13 4" stroke="#6B9D96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Empty State */}
          {searchQuery && mockGifs.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No GIFs found</p>
              <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

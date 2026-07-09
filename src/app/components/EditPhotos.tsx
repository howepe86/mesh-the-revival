import { useState } from 'react';
import { ArrowLeft, Pencil, Plus } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface EditPhotosProps {
  gallery: string[];
  onBack: () => void;
  onSave: (gallery: string[]) => void;
}

export function EditPhotos({ gallery, onBack, onSave }: EditPhotosProps) {
  const MAX_PHOTOS = 6;
  const [localGallery, setLocalGallery] = useState(gallery);
  const [photoToRemove, setPhotoToRemove] = useState<number | null>(null);
  const [showRemoveDialog, setShowRemoveDialog] = useState(false);

  // Create display array with empty slots up to MAX_PHOTOS
  const displayGallery = [...localGallery];
  while (displayGallery.length < MAX_PHOTOS) {
    displayGallery.push('');
  }

  const handleEditClick = (index: number) => {
    setPhotoToRemove(index);
    setShowRemoveDialog(true);
  };

  const handleSelectFromLibrary = () => {
    if (photoToRemove !== null) {
      // Open file picker to change the photo
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const imageUrl = event.target?.result as string;
            const updatedGallery = [...localGallery];
            updatedGallery[photoToRemove] = imageUrl;
            setLocalGallery(updatedGallery);
          };
          reader.readAsDataURL(file);
        }
      };
      input.click();
    }
    setShowRemoveDialog(false);
    setPhotoToRemove(null);
  };

  const handleRemovePhoto = () => {
    if (photoToRemove !== null) {
      const updatedGallery = localGallery.filter((_, i) => i !== photoToRemove);
      setLocalGallery(updatedGallery);
    }
    setShowRemoveDialog(false);
    setPhotoToRemove(null);
  };

  const handleCancelChange = () => {
    setShowRemoveDialog(false);
    setPhotoToRemove(null);
  };

  const handleAddPhoto = () => {
    // Only allow adding if we haven't reached the max
    if (localGallery.length >= MAX_PHOTOS) return;

    // Create a file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          setLocalGallery([...localGallery, imageUrl]);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleSave = () => {
    onSave(localGallery);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-border">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2>Edit Photos</h2>
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-full"
        >
          Save
        </button>
      </div>

      {/* Photo Grid */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {localGallery.map((image, index) => (
            <div key={index} className="relative">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Edit button */}
                <button
                  onClick={() => handleEditClick(index)}
                  className="absolute top-2 right-2 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm"
                >
                  <Pencil className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          ))}
          
          {/* Add Photo button - only show if less than MAX_PHOTOS */}
          {localGallery.length < MAX_PHOTOS && (
            <button
              onClick={handleAddPhoto}
              className="aspect-square rounded-lg bg-muted flex flex-col items-center justify-center border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 transition-colors"
            >
              <Plus className="w-8 h-8 text-muted-foreground mb-1" />
              <span className="text-[13px] text-muted-foreground">Add Photo</span>
            </button>
          )}
        </div>
        
        {/* Photo count indicator */}
        <div className="mt-4 text-center">
          <p className="text-[13px] text-muted-foreground">
            {localGallery.length} / {MAX_PHOTOS} photos
          </p>
        </div>
      </div>

      {/* Change Photo Dialog */}
      <AlertDialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Edit photo</AlertDialogTitle>
            <AlertDialogDescription>
              Choose an option to modify this photo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col gap-2 sm:flex-col">
            <AlertDialogAction onClick={handleSelectFromLibrary} className="bg-primary text-primary-foreground w-full">
              Replace photo
            </AlertDialogAction>
            <AlertDialogAction onClick={handleRemovePhoto} className="bg-secondary text-secondary-foreground w-full">
              Remove photo
            </AlertDialogAction>
            <AlertDialogCancel onClick={handleCancelChange} className="w-full mt-0">Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

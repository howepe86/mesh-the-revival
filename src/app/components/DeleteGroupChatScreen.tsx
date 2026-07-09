import { ChevronLeft, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DeleteGroupChatScreenProps {
  groupName: string;
  onBack: () => void;
  onDelete?: () => void;
}

export function DeleteGroupChatScreen({ 
  groupName,
  onBack,
  onDelete
}: DeleteGroupChatScreenProps) {
  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
    toast.success('Group chat deleted');
    // Navigate back to chat list
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Delete Group Chat</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-20">
        {/* Warning Icon */}
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6">
          <AlertTriangle className="w-10 h-10 text-red-600" />
        </div>

        {/* Warning Text */}
        <h3 className="text-center mb-3">Delete "{groupName}"?</h3>
        
        <p className="text-sm text-center text-muted-foreground mb-2">
          This will remove the conversation for all members.
        </p>
        
        <p className="text-sm text-center text-red-600">
          This action cannot be undone.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="p-5 border-t border-[#EDEDED] flex-shrink-0 space-y-3 pb-24">
        <button
          onClick={handleDelete}
          className="w-full py-3.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
        >
          Delete Group Chat
        </button>
        
        <button
          onClick={onBack}
          className="w-full py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
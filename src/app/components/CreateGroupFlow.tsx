import { useState } from 'react';
import { CreateGroupInfo } from './CreateGroupInfo';
import { CreateGroupMembers } from './CreateGroupMembers';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';

interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isOnMesh: boolean;
}

interface CreateGroupFlowProps {
  onBack: () => void;
  onGroupCreated?: (groupData: {
    name: string;
    tagline: string;
    neighborhood: string;
    interests: string[];
    members: Friend[];
    invitedMembers: Friend[];
  }) => void;
  onGoToChat?: (groupName: string) => void;
}

export function CreateGroupFlow({ onBack, onGroupCreated, onGoToChat }: CreateGroupFlowProps) {
  const [step, setStep] = useState<'info' | 'members'>('info');
  const [groupInfo, setGroupInfo] = useState<{
    name: string;
    tagline: string;
    neighborhood: string;
    interests: string[];
  } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInfoNext = (data: { name: string; tagline: string; neighborhood: string; interests: string[] }) => {
    setGroupInfo(data);
    setStep('members');
  };

  const handleMembersBack = () => {
    setStep('info');
  };

  const handleCreate = (selectedMembers: Friend[], invitedMembers: Friend[]) => {
    if (groupInfo && onGroupCreated) {
      onGroupCreated({
        ...groupInfo,
        members: selectedMembers,
        invitedMembers: invitedMembers,
      });
    }
    setShowSuccessModal(true);
  };

  const handleGoToChat = () => {
    setShowSuccessModal(false);
    if (onGoToChat && groupInfo) {
      onGoToChat(groupInfo.name);
    } else {
      onBack();
    }
  };

  if (step === 'info') {
    return <CreateGroupInfo onBack={onBack} onNext={handleInfoNext} />;
  }

  if (step === 'members') {
    return (
      <>
        <CreateGroupMembers onBack={handleMembersBack} onCreate={handleCreate} />
        
        {/* Success Modal */}
        <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
          <DialogContent className="w-[90%] max-w-sm rounded-3xl p-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎉</div>
              <DialogTitle className="text-2xl mb-2">Group Created</DialogTitle>
              <DialogDescription className="text-gray-600 mb-6">
                {groupInfo?.name} is ready! Start chatting and planning hangouts together.
              </DialogDescription>
              <div className="space-y-3">
                <button
                  onClick={handleGoToChat}
                  className="w-full py-3 bg-[#3FA58C] text-white rounded-xl hover:bg-[#358A7A] transition-colors"
                >
                  Go to Chat
                </button>
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    onBack();
                  }}
                  className="w-full py-3 bg-gray-100 text-gray-900 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Back to Groups
                </button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  return null;
}
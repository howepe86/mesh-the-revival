import { useState } from 'react';
import { ChevronLeft, Check, X, UserPlus } from 'lucide-react';
import { Switch } from './ui/switch';
import { toast } from 'sonner@2.0.3';

interface PendingRequest {
  id: string;
  name: string;
  avatar: string;
  age?: number;
  mutualFriends?: number;
  requestedAt: string;
}

interface ApproveNewMembersScreenProps {
  isEnabled?: boolean;
  pendingRequests?: PendingRequest[];
  onBack: () => void;
  onToggle?: (enabled: boolean) => void;
  onApprove?: (requestId: string) => void;
  onDeny?: (requestId: string) => void;
}

export function ApproveNewMembersScreen({ 
  isEnabled = true,
  pendingRequests = [],
  onBack,
  onToggle,
  onApprove,
  onDeny
}: ApproveNewMembersScreenProps) {
  const [enabled, setEnabled] = useState(isEnabled);

  const handleToggle = (value: boolean) => {
    setEnabled(value);
    if (onToggle) {
      onToggle(value);
    }
    toast.success(value ? 'Member approval enabled' : 'Member approval disabled');
  };

  const handleApprove = (request: PendingRequest) => {
    if (onApprove) {
      onApprove(request.id);
    }
    toast.success(`${request.name} has been added to the group`);
  };

  const handleDeny = (request: PendingRequest) => {
    if (onDeny) {
      onDeny(request.id);
    }
    toast.success(`Request from ${request.name} denied`);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Approve New Members</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide bg-[#F8F9FA]">
        {/* Toggle Setting */}
        <div className="bg-white px-5 py-4 border-b border-[#EDEDED]">
          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="text-sm mb-1">Require Admin Approval</p>
              <p className="text-xs text-muted-foreground">
                When on, members who join via link require approval from an admin
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={handleToggle}
            />
          </div>
        </div>

        {/* Pending Requests */}
        {enabled && (
          <div className="pt-4">
            <div className="px-5 pb-2">
              <p className="text-xs text-muted-foreground">
                PENDING REQUESTS ({pendingRequests.length})
              </p>
            </div>

            {pendingRequests.length > 0 ? (
              <div className="bg-white border-y border-[#EDEDED] divide-y divide-[#EDEDED]">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="px-5 py-4">
                    <div className="flex items-start gap-3 mb-3">
                      <img 
                        src={request.avatar} 
                        alt={request.name}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{request.name}</p>
                        {request.age && (
                          <p className="text-xs text-muted-foreground">{request.age} years old</p>
                        )}
                        {request.mutualFriends !== undefined && request.mutualFriends > 0 && (
                          <p className="text-xs text-[#6B9D96] mt-1">
                            {request.mutualFriends} mutual {request.mutualFriends === 1 ? 'friend' : 'friends'}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          Requested {request.requestedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(request)}
                        className="flex-1 py-2.5 bg-[#6B9D96] text-white rounded-lg hover:bg-[#7FCCC1] transition-colors text-sm flex items-center justify-center gap-1"
                      >
                        <Check className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleDeny(request)}
                        className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm flex items-center justify-center gap-1"
                      >
                        <X className="w-4 h-4" />
                        Deny
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Empty State
              <div className="flex flex-col items-center justify-center py-12 px-8">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                  <UserPlus className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-sm text-center text-muted-foreground">
                  No pending requests
                </p>
                <p className="text-xs text-center text-muted-foreground mt-1">
                  New join requests will appear here
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

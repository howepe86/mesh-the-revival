import { useState } from 'react';
import { DollarSign, X } from 'lucide-react';
import { Input } from '../ui/input';

interface Member {
  name: string;
  avatar: string;
  isMe?: boolean;
}

interface SplitPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: Member[];
}

export function SplitPaymentModal({ isOpen, onClose, members }: SplitPaymentModalProps) {
  const [totalAmount, setTotalAmount] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<Set<string>>(new Set());
  const [customMode, setCustomMode] = useState(false);
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const toggleMember = (memberName: string) => {
    const newSelected = new Set(selectedMembers);
    if (newSelected.has(memberName)) {
      newSelected.delete(memberName);
    } else {
      newSelected.add(memberName);
    }
    setSelectedMembers(newSelected);
  };

  const handleSplitEvenly = () => {
    if (!totalAmount || selectedMembers.size === 0) return;
    
    const amount = parseFloat(totalAmount);
    const perPerson = (amount / selectedMembers.size).toFixed(2);
    
    const newCustomAmounts: Record<string, string> = {};
    selectedMembers.forEach(member => {
      newCustomAmounts[member] = perPerson;
    });
    
    setCustomAmounts(newCustomAmounts);
    setCustomMode(true);
  };

  const handleCustomAmountChange = (memberName: string, amount: string) => {
    setCustomAmounts({
      ...customAmounts,
      [memberName]: amount
    });
  };

  const handleSendRequest = () => {
    console.log('Send payment request:', {
      totalAmount,
      selectedMembers: Array.from(selectedMembers),
      customAmounts: customMode ? customAmounts : undefined
    });
    onClose();
    // Reset form
    setTotalAmount('');
    setSelectedMembers(new Set());
    setCustomMode(false);
    setCustomAmounts({});
  };

  const calculateTotal = () => {
    if (!customMode) return totalAmount ? parseFloat(totalAmount) : 0;
    
    return Object.values(customAmounts).reduce((sum, amount) => {
      return sum + (amount ? parseFloat(amount) : 0);
    }, 0);
  };

  const canSend = totalAmount && selectedMembers.size > 0 && 
    (!customMode || Math.abs(calculateTotal() - parseFloat(totalAmount)) < 0.01);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md overflow-hidden shadow-xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <h2>Split Payment</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Drag bar for mobile */}
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-2 sm:hidden" />

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide p-6 space-y-5">
          {/* Total Amount */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Total Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="number"
                step="0.01"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-10"
              />
            </div>
          </div>

          {/* Member Selection */}
          <div>
            <label className="block text-sm text-gray-600 mb-3">Split with</label>
            <div className="space-y-2">
              {members.filter(m => !m.isMe).map((member) => (
                <button
                  key={member.name}
                  onClick={() => toggleMember(member.name)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                    selectedMembers.has(member.name)
                      ? 'border-[#6B9D96] bg-[#6B9D96]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="flex-1 text-left">{member.name}</span>
                  {selectedMembers.has(member.name) && (
                    <div className="w-5 h-5 rounded-full bg-[#6B9D96] flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Split Options */}
          {totalAmount && selectedMembers.size > 0 && (
            <div className="space-y-2">
              <button
                onClick={handleSplitEvenly}
                className="w-full py-3 px-4 bg-[#6B9D96]/10 text-[#6B9D96] rounded-xl hover:bg-[#6B9D96]/20 transition-colors"
              >
                Split Evenly (${(parseFloat(totalAmount) / selectedMembers.size).toFixed(2)} each)
              </button>
              
              <button
                onClick={() => setCustomMode(!customMode)}
                className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                {customMode ? 'Exit Custom Mode' : 'Custom Amounts'}
              </button>
            </div>
          )}

          {/* Custom Amount Inputs */}
          {customMode && selectedMembers.size > 0 && (
            <div>
              <label className="block text-sm text-gray-600 mb-3">Custom amounts per person</label>
              <div className="space-y-2">
                {Array.from(selectedMembers).map((memberName) => {
                  const member = members.find(m => m.name === memberName);
                  return (
                    <div key={memberName} className="flex items-center gap-3">
                      <img 
                        src={member?.avatar || ''} 
                        alt={memberName}
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <span className="text-sm flex-1">{memberName}</span>
                      <div className="relative w-24">
                        <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="number"
                          step="0.01"
                          value={customAmounts[memberName] || ''}
                          onChange={(e) => handleCustomAmountChange(memberName, e.target.value)}
                          placeholder="0.00"
                          className="w-full pl-7 text-sm py-2"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Total Check */}
              {customMode && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Sum of amounts:</span>
                    <span className={calculateTotal() === parseFloat(totalAmount) ? 'text-[#6B9D96]' : 'text-red-500'}>
                      ${calculateTotal().toFixed(2)}
                    </span>
                  </div>
                  {Math.abs(calculateTotal() - parseFloat(totalAmount)) > 0.01 && (
                    <p className="text-xs text-red-500 mt-1">
                      Amounts don't match total
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={handleSendRequest}
            disabled={!canSend}
            className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-4 hover:bg-[#7FCCC1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Send Payment Request
          </button>
        </div>
      </div>
    </div>
  );
}

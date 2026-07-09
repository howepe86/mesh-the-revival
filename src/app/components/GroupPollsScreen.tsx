import { useState } from 'react';
import { ChevronLeft, Plus, BarChart3, X, Trash2 } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from './ui/sheet';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { toast } from 'sonner@2.0.3';

interface Poll {
  id: string;
  question: string;
  options: { text: string; votes: number; percentage: number }[];
  isActive: boolean;
  hasVoted: boolean;
  allowMultiple: boolean;
  totalVotes: number;
}

interface GroupPollsScreenProps {
  polls?: Poll[];
  onBack: () => void;
  onCreatePoll?: (question: string, options: string[], allowMultiple: boolean) => void;
}

export function GroupPollsScreen({ 
  polls = [],
  onBack,
  onCreatePoll
}: GroupPollsScreenProps) {
  const [showCreatePoll, setShowCreatePoll] = useState(false);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [allowMultiple, setAllowMultiple] = useState(false);

  const handleAddOption = () => {
    if (options.length < 6) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleCreatePoll = () => {
    const validOptions = options.filter(opt => opt.trim());
    
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }
    
    if (validOptions.length < 2) {
      toast.error('Please add at least 2 options');
      return;
    }

    if (onCreatePoll) {
      onCreatePoll(question, validOptions, allowMultiple);
    }
    
    // Reset form
    setQuestion('');
    setOptions(['', '']);
    setAllowMultiple(false);
    setShowCreatePoll(false);
    toast.success('Poll created!');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#EDEDED] flex items-center justify-between bg-white flex-shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2>Group Polls</h2>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 bg-[#F8F9FA]">
        {polls.length > 0 ? (
          <div className="p-4 space-y-3">
            {polls.map((poll) => (
              <div key={poll.id} className="bg-white rounded-2xl p-4 border border-[#EDEDED] shadow-sm">
                {/* Question */}
                <div className="flex items-start justify-between mb-3">
                  <p className="text-sm pr-2">{poll.question}</p>
                  {poll.isActive && (
                    <span className="text-xs text-[#6B9D96] bg-[#6B9D96]/10 px-2 py-1 rounded-full flex-shrink-0">
                      Active
                    </span>
                  )}
                </div>

                {/* Options with Results */}
                <div className="space-y-2 mb-3">
                  {poll.options.map((option, idx) => (
                    <div key={idx} className="relative">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm text-muted-foreground">{option.text}</p>
                        <p className="text-xs text-muted-foreground">{option.percentage}%</p>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#6B9D96] transition-all duration-300"
                          style={{ width: `${option.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Vote Status */}
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    {poll.totalVotes} {poll.totalVotes === 1 ? 'vote' : 'votes'}
                  </p>
                  {poll.hasVoted && (
                    <p className="text-xs text-[#6B9D96]">You voted</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Empty State
          <div className="flex flex-col items-center justify-center h-full px-8 pb-20">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <BarChart3 className="w-12 h-12 text-gray-400" />
            </div>
            <p className="text-sm text-center text-muted-foreground mb-1">
              No polls yet
            </p>
            <p className="text-xs text-center text-muted-foreground">
              Polls created by admins will appear here
            </p>
          </div>
        )}
      </div>

      {/* Create Poll Sheet */}
      <Sheet open={showCreatePoll} onOpenChange={setShowCreatePoll}>
        <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0">
          <SheetTitle className="sr-only">Create Poll</SheetTitle>
          <SheetDescription className="sr-only">
            Create a new poll for the group
          </SheetDescription>
          
          <div className="flex flex-col h-full">
            {/* Drag Handle */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full" />
            
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-[#EDEDED] flex-shrink-0">
              <h3 className="text-center">Create Poll</h3>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto scrollbar-hide px-6 pt-6">
              {/* Question */}
              <div className="mb-6">
                <label className="text-sm text-muted-foreground mb-2 block">
                  Question
                </label>
                <Input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a question..."
                  className="text-base border-[#EDEDED] focus:border-[#6B9D96] focus:ring-[#6B9D96]"
                  maxLength={100}
                />
              </div>

              {/* Options */}
              <div className="mb-6">
                <label className="text-sm text-muted-foreground mb-2 block">
                  Options
                </label>
                <div className="space-y-2">
                  {options.map((option, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Input
                        value={option}
                        onChange={(e) => handleOptionChange(idx, e.target.value)}
                        placeholder={`Option ${idx + 1}`}
                        className="flex-1 text-base border-[#EDEDED] focus:border-[#6B9D96] focus:ring-[#6B9D96]"
                        maxLength={50}
                      />
                      {options.length > 2 && (
                        <button
                          onClick={() => handleRemoveOption(idx)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {options.length < 6 && (
                  <button
                    onClick={handleAddOption}
                    className="mt-3 text-sm text-[#6B9D96] hover:text-[#7FCCC1] transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Add Option
                  </button>
                )}
              </div>

              {/* Allow Multiple Choice */}
              <div className="flex items-center justify-between py-4 px-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm">Allow multiple choice</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Members can select more than one option
                  </p>
                </div>
                <Switch
                  checked={allowMultiple}
                  onCheckedChange={setAllowMultiple}
                />
              </div>
            </div>

            {/* Create Button */}
            <div className="p-6 border-t border-[#EDEDED] flex-shrink-0">
              <button
                onClick={handleCreatePoll}
                disabled={!question.trim() || options.filter(o => o.trim()).length < 2}
                className="w-full py-3.5 bg-[#6B9D96] text-white rounded-xl hover:bg-[#7FCCC1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Poll
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
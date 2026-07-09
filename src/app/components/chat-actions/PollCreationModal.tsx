import { useState } from 'react';
import { Plus, X, BarChart3 } from 'lucide-react';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';

interface PollCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PollCreationModal({ isOpen, onClose }: PollCreationModalProps) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [allowMultiple, setAllowMultiple] = useState(false);

  if (!isOpen) return null;

  const handleAddOption = () => {
    setOptions([...options, '']);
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

  const handlePost = () => {
    console.log('Post poll:', { question, options: options.filter(o => o.trim()), allowMultiple });
    onClose();
    // Reset form
    setQuestion('');
    setOptions(['', '']);
    setAllowMultiple(false);
  };

  const canPost = question.trim() && options.filter(o => o.trim()).length >= 2;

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
          <h2>Create Poll</h2>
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
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Question */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Question</label>
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question..."
              className="w-full"
            />
          </div>

          {/* Options */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">Options</label>
            <div className="space-y-2">
              {options.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="flex-1"
                  />
                  {options.length > 2 && (
                    <button
                      onClick={() => handleRemoveOption(index)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Add Option Button */}
            <button
              onClick={handleAddOption}
              className="mt-3 flex items-center gap-2 text-[#6B9D96] hover:text-[#7FCCC1] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">Add Option</span>
            </button>
          </div>

          {/* Multiple Answers */}
          <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-xl">
            <span className="text-sm">Multiple answers</span>
            <Switch
              checked={allowMultiple}
              onCheckedChange={setAllowMultiple}
            />
          </div>

          {/* Preview */}
          {question && options.filter(o => o.trim()).length >= 2 && (
            <div className="mt-6">
              <label className="block text-sm text-gray-600 mb-2">Preview</label>
              <div className="bg-secondary border border-border rounded-xl p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#6B9D96]/20 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-5 h-5 text-[#6B9D96]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">POLL</p>
                    <h4>{question}</h4>
                  </div>
                </div>
                <div className="space-y-2">
                  {options.filter(o => o.trim()).map((option, idx) => (
                    <div
                      key={idx}
                      className="w-full text-left relative overflow-hidden rounded-lg border border-border p-3"
                    >
                      <span className="text-sm">{option}</span>
                    </div>
                  ))}
                </div>
                {allowMultiple && (
                  <p className="text-xs text-muted-foreground mt-3">Multiple selections allowed</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex-shrink-0">
          <button
            onClick={handlePost}
            disabled={!canPost}
            className="w-full bg-[#6B9D96] text-white rounded-2xl px-6 py-4 hover:bg-[#7FCCC1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            Post Poll
          </button>
        </div>
      </div>
    </div>
  );
}

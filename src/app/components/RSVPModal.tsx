import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (response: 'going' | 'maybe' | 'not-going', note?: string) => void;
  eventTitle: string;
}

export function RSVPModal({ isOpen, onClose, onConfirm, eventTitle }: RSVPModalProps) {
  const [selectedResponse, setSelectedResponse] = useState<'going' | 'maybe' | 'not-going'>('going');
  const [note, setNote] = useState('');

  const handleConfirm = () => {
    onConfirm(selectedResponse, note);
    onClose();
    setNote('');
  };

  const responses = [
    {
      value: 'going' as const,
      label: 'Going',
      emoji: '✓',
      color: 'bg-green-50 border-green-200 text-green-700',
      selectedColor: 'bg-green-100 border-green-400',
    },
    {
      value: 'maybe' as const,
      label: 'Maybe',
      emoji: '?',
      color: 'bg-yellow-50 border-yellow-200 text-yellow-700',
      selectedColor: 'bg-yellow-100 border-yellow-400',
    },
    {
      value: 'not-going' as const,
      label: 'Can\'t Go',
      emoji: '✗',
      color: 'bg-gray-50 border-gray-200 text-gray-700',
      selectedColor: 'bg-gray-100 border-gray-400',
    },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>RSVP to Event</DialogTitle>
          <DialogDescription>{eventTitle}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Response Options */}
          <div className="space-y-2">
            {responses.map((response) => (
              <button
                key={response.value}
                onClick={() => setSelectedResponse(response.value)}
                className={`w-full p-4 rounded-lg border-2 transition-all ${
                  selectedResponse === response.value
                    ? response.selectedColor
                    : 'border-border hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${response.color}`}
                    >
                      {response.emoji}
                    </div>
                    <span className="font-medium">{response.label}</span>
                  </div>
                  {selectedResponse === response.value && (
                    <Check className="w-5 h-5 text-[#6B9D96]" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Optional Note */}
          {selectedResponse === 'going' && (
            <div>
              <Label>Message to host (optional)</Label>
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any questions or dietary restrictions?"
                className="mt-1.5 resize-none h-20"
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} className="bg-[#6B9D96] hover:bg-[#5A8C85]">
            Confirm RSVP
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

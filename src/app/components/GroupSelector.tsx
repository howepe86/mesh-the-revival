import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { GroupAvatar } from './GroupAvatar';

export interface UserGroup {
  id: string;
  name: string;
  members: string[];
}

interface GroupSelectorProps {
  selectedGroups: string[];
  onGroupsChange: (groupIds: string[]) => void;
  userGroups: UserGroup[];
}

export function GroupSelector({ selectedGroups, onGroupsChange, userGroups }: GroupSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleGroup = (groupId: string) => {
    if (selectedGroups.includes(groupId)) {
      onGroupsChange([]);
    } else {
      // Only allow one group at a time
      onGroupsChange([groupId]);
    }
  };

  const getDisplayText = () => {
    if (selectedGroups.length === 0) {
      return 'Select your group';
    }
    const group = userGroups.find(g => g.id === selectedGroups[0]);
    return group?.name || 'Select your group';
  };

  const selectedGroup = selectedGroups.length > 0 
    ? userGroups.find(g => g.id === selectedGroups[0])
    : null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="w-full h-full transition-all active:scale-95"
      >
        {/* Pill-style selector */}
        <div 
          className="flex items-center gap-2.5 px-4 h-full rounded-full transition-all"
          style={{
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid rgba(107, 157, 150, 0.15)'
          }}
        >
          {selectedGroup && (
            <GroupAvatar
              members={selectedGroup.members.slice(0, 4)}
              size={28}
            />
          )}
          <span className="text-[15px] text-[#111827] flex-1 text-center">{getDisplayText()}</span>
          <ChevronDown className="w-4 h-4 text-[#6B7280]" />
        </div>
      </button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader className="border-b pb-4">
            <SheetTitle className="text-center text-xl">Switch Group</SheetTitle>
            <SheetDescription className="text-center text-sm text-[#6B7280]">
              Select which group you want to mesh for
            </SheetDescription>
          </SheetHeader>

          <div className="mt-6 px-2">
            <h3 className="text-[15px] mb-4 px-2 text-[#6B7280]">Your Groups</h3>
            
            <div className="space-y-2">
              {userGroups.map((group) => {
                const isSelected = selectedGroups.includes(group.id);
                
                return (
                  <button
                    key={group.id}
                    onClick={() => {
                      handleToggleGroup(group.id);
                      setIsOpen(false);
                    }}
                    className="w-full p-4 rounded-2xl flex items-center justify-between transition-all active:scale-98"
                    style={{
                      background: isSelected 
                        ? 'linear-gradient(135deg, rgba(107, 157, 150, 0.12), rgba(127, 204, 193, 0.12))'
                        : 'rgba(255, 255, 255, 0.5)',
                      border: isSelected
                        ? '1.5px solid rgba(107, 157, 150, 0.3)'
                        : '1px solid rgba(0, 0, 0, 0.06)',
                      boxShadow: isSelected
                        ? '0 2px 8px rgba(107, 157, 150, 0.15)'
                        : '0 1px 3px rgba(0, 0, 0, 0.05)'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <GroupAvatar members={group.members.slice(0, 4)} size={52} />
                      <div className="text-left">
                        <div className="text-[15px] text-[#111827]">{group.name}</div>
                        <div className="text-[13px] text-[#6B7280] mt-0.5">
                          {group.members.length} members
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{
                          background: 'linear-gradient(135deg, #6B9D96, #7FCCC1)',
                        }}
                      >
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-4 rounded-full text-center text-white transition-all active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #6B9D96, #7FCCC1)',
                boxShadow: '0 4px 12px rgba(107, 157, 150, 0.3)'
              }}
            >
              Done
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
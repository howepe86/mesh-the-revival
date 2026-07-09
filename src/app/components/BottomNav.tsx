import { MessageCircle, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

// Mesh Logo Icon Component
const MeshIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="35"
        cy="50"
        r="20"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="20"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <circle
        cx="65"
        cy="50"
        r="20"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
    </svg>
  );
};

// Groups Icon Component
const GroupsIcon = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
};

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Mesh', icon: MeshIcon },
    { id: 'groups', label: 'Groups', icon: GroupsIcon },
    { id: 'chat', label: 'Chats', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.06] bg-white/80 backdrop-blur-2xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex h-16 max-w-md items-center justify-around px-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              className="group flex flex-1 items-center justify-center outline-none touch-manipulation"
            >
              <span
                className={`flex h-11 w-14 items-center justify-center rounded-2xl transition-all duration-200 ease-out ${
                  isActive ? 'bg-primary/10' : 'group-active:bg-black/[0.04]'
                }`}
              >
                <Icon
                  className={`h-[26px] w-[26px] transition-all duration-200 ease-out ${
                    isActive ? 'text-primary scale-105' : 'text-muted-foreground'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

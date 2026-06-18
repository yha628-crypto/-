type Tab = 'home' | 'reserve' | 'mypage';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="23" height="20" viewBox="0 0 22.5 20" fill="none">
      <path
        d="M9.375 18.75V13.125H13.125V18.75H17.8125V11.25H20.625L11.25 2.8125L1.875 11.25H4.6875V18.75H9.375Z"
        fill={active ? '#d946ef' : '#9CA3AF'}
      />
    </svg>
  );
}

function PlusIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"
        fill={active ? '#ffffff' : '#9CA3AF'}
      />
    </svg>
  );
}

function UserIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="20" viewBox="0 0 17.5 20" fill="none">
      <path
        d="M8.75 10C11.3672 10 13.4375 7.92969 13.4375 5.3125C13.4375 2.69531 11.3672 0.625 8.75 0.625C6.13281 0.625 4.0625 2.69531 4.0625 5.3125C4.0625 7.92969 6.13281 10 8.75 10ZM8.75 12.1875C5.58594 12.1875 0 13.7773 0 16.875V19.375H17.5V16.875C17.5 13.7773 11.9141 12.1875 8.75 12.1875Z"
        fill={active ? '#d946ef' : '#94A3B8'}
      />
    </svg>
  );
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
      <div className="w-full max-w-[390px] bg-white border-t border-[#f1f5f9] drop-shadow-[0px_-4px_5px_rgba(0,0,0,0.05)] h-[81px] relative flex items-start justify-around px-4 pt-5">
        {/* Home */}
        <button
          onClick={() => onTabChange('home')}
          className="flex flex-col items-center gap-1 min-w-[56px]"
        >
          <HomeIcon active={activeTab === 'home'} />
          <span
            className="text-[10px] font-bold tracking-wide"
            style={{
              fontFamily: 'Nunito, sans-serif',
              color: activeTab === 'home' ? '#d946ef' : '#9CA3AF',
            }}
          >
            Home
          </span>
        </button>
 
        {/* Reserve (elevated center button) */}
        <button
          onClick={() => onTabChange('reserve')}
          className="flex flex-col items-center gap-1 min-w-[56px] relative"
          style={{ marginTop: '-16px' }}
        >
          <div
            className="flex items-center justify-center rounded-full size-12 relative"
            style={{
              backgroundColor: activeTab === 'reserve' ? '#d946ef' : '#f1f5f9',
              border: '4px solid white',
              boxShadow: activeTab === 'reserve'
                ? '0px 10px 15px -3px rgba(217,70,239,0.3), 0px 4px 6px -4px rgba(217,70,239,0.3)'
                : '0px 4px 6px -1px rgba(0,0,0,0.05)',
            }}
          >
            <PlusIcon active={activeTab === 'reserve'} />
          </div>
          <span
            className="text-[10px] font-bold"
            style={{
              fontFamily: 'Nunito, sans-serif',
              color: activeTab === 'reserve' ? '#d946ef' : '#9CA3AF',
              marginTop: '2px',
            }}
          >
            Reserve
          </span>
        </button>

        {/* My Page */}
        <button
          onClick={() => onTabChange('mypage')}
          className="flex flex-col items-center gap-1 min-w-[56px]"
        >
          <UserIcon active={activeTab === 'mypage'} />
          <span
            className="text-[10px] font-bold tracking-wide"
            style={{
              fontFamily: 'Nunito, sans-serif',
              color: activeTab === 'mypage' ? '#d946ef' : '#94A3B8',
            }}
          >
            My Page
          </span>
        </button>
      </div>
    </div>
  );
}

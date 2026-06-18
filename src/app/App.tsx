'use client';

import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ReserveScreen } from './components/ReserveScreen';
import { BookingScreen } from './components/BookingScreen';
import { MyPageScreen } from './components/MyPageScreen';

type Tab = 'home' | 'reserve' | 'mypage';
type ReserveStep = 'browse' | 'book';

interface NewReservation {
  name: string;
  date: string;
  userName: string;
  userPhone: string;
}

const venueNames: Record<number, string> = {
  1: 'Midnight Lounge',
  2: 'The Craft Corner',
  3: 'Vintage Cellar',
  4: '이자카야 슌',
  5: '한남동 단체 전용 다이닝',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [reserveStep, setReserveStep] = useState<ReserveStep>('browse');
  const [selectedVenueId, setSelectedVenueId] = useState<number | undefined>();
  const [newReservation, setNewReservation] = useState<NewReservation | null>(null);
  const [initialSearchText, setInitialSearchText] = useState('');
  const [likedVenueIds, setLikedVenueIds] = useState<number[]>([]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'reserve') {
      setReserveStep('browse');
    }
  };

  const handleToggleLike = (venueId: number) => {
    setLikedVenueIds((prev) =>
      prev.includes(venueId) ? prev.filter((id) => id !== venueId) : [...prev, venueId]
    );
  };

  const handleDirectSearchReserve = (venueName: string) => {
    setInitialSearchText(venueName);
    setActiveTab('reserve');
    setReserveStep('browse');
  };

  const handleVenueSelect = (venueId: number, dateText: string, userName: string, userPhone: string) => {
    setSelectedVenueId(venueId);
    setNewReservation({
      name: venueNames[venueId] ?? 'Venue',
      date: dateText,
      userName: userName,
      userPhone: userPhone,
    });
    setActiveTab('mypage');
  };

  const handleBookingConfirm = () => {
    setNewReservation({
      name: venueNames[selectedVenueId ?? 1] ?? 'Venue',
      date: 'June 11, 2026 • 19:00',
      userName: '김우르르',
      userPhone: '010-0000-1234',
    });
    setActiveTab('mypage');
    setReserveStep('browse');
  };

  const handleBookingBack = () => {
    setReserveStep('browse');
  };

  const renderScreen = () => {
    if (activeTab === 'home') {
      return (
        <HomeScreen
          onMyReservationsClick={() => handleTabChange('mypage')}
          onReserveClick={() => {
            setInitialSearchText('');
            handleTabChange('reserve');
          }}
          onDirectSearchReserve={handleDirectSearchReserve}
          likedVenueIds={likedVenueIds}
          onToggleLike={handleToggleLike}
        />
      );
    }
    if (activeTab === 'reserve') {
      if (reserveStep === 'browse') {
        return (
          <ReserveScreen
            onVenueSelect={handleVenueSelect}
            onMyReservationsClick={() => handleTabChange('mypage')}
            initialSearchText={initialSearchText}
            onClearInitialSearch={() => setInitialSearchText('')}
            likedVenueIds={likedVenueIds}
            onToggleLike={handleToggleLike}
          />
        );
      }
      return (
        <BookingScreen
          venueId={selectedVenueId}
          onBack={handleBookingBack}
          onConfirm={handleBookingConfirm}
        />
      );
    }
    if (activeTab === 'mypage') {
      return (
        <MyPageScreen
          newReservation={newReservation}
          likedVenueIds={likedVenueIds}
          onToggleLike={handleToggleLike}
        />
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center">
      <div
        className="relative w-full max-w-[390px] min-h-screen bg-white flex flex-col overflow-hidden"
        style={{ boxShadow: '0px 25px 50px -12px rgba(0,0,0,0.25)' }}
      >
        <div className="flex-1 flex flex-col overflow-hidden">
          {renderScreen()}
        </div>
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </div>
    </div>
  );
}

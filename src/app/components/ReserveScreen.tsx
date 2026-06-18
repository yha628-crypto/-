import { useState, useEffect } from 'react';
import imgMidnightLounge from '../../imports/HomeScreenRedesign/881fbeffdbfb8ce3f96e5fdacef5662406bdb8ea.png';
import imgCraftCorner from '../../imports/HomeScreenRedesign/9040a660fedae9c1064c13329093abe7ccbc3005.png';
import imgVintageCellar from '../../imports/HomeScreenRedesign/008e441b795eda78932ecde17d160d9332381a1a.png';
import imgFeatured from '../../imports/BackgroundShadow/f45e2c5cdb1227e8fe0d236fc14b84c8737480b4.png';
import imgIzakaya from '../../imports/BackgroundShadow/4700312ae6ea50ba8ce0b3dcde4dcddce04bd2e4.png';

type SlotStatus = 'free' | 'normal' | 'crowded' | 'almost_full' | 'full';

interface Venue {
  id: number;
  name: string;
  location: string;
  type: string;
  rating: string;
  img: string;
  availability: SlotStatus[];
}

const TIMESLOT_HOURS = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00', '22:30',
  '23:00', '23:30', '00:00', '00:30', '01:00', '01:30'
];

const STATUS_COLORS: Record<SlotStatus, string> = {
  free: '#3b82f6',
  normal: '#38bdf8',
  crowded: '#2dd4bf',
  almost_full: '#f472b6',
  full: '#cbd5e1',
};

const venues: Venue[] = [
  {
    id: 1,
    name: 'Midnight Lounge',
    location: '서울 강남구',
    type: '칵테일 & 라운지',
    rating: '4.9',
    img: imgMidnightLounge.src,
    availability: [
      'free', 'free', 'normal', 'normal', 'crowded', 'crowded', 
      'almost_full', 'full', 'full', 'free', 'free', 'normal', 
      'free', 'free', 'free', 'free', 'free', 'free'
    ],
  },
  {
    id: 2,
    name: 'The Craft Corner',
    location: '서울 마포구',
    type: '수제맥주',
    rating: '4.7',
    img: imgCraftCorner.src,
    availability: [
      'normal', 'normal', 'free', 'free', 'almost_full', 'full', 
      'full', 'free', 'free', 'normal', 'normal', 'crowded', 
      'crowded', 'free', 'free', 'free', 'free', 'free'
    ],
  },
  {
    id: 3,
    name: 'Vintage Cellar',
    location: '서울 용산구',
    type: '와인 바',
    rating: '4.8',
    img: imgVintageCellar.src,
    availability: [
      'almost_full', 'almost_full', 'full', 'full', 'free', 'free', 
      'free', 'free', 'normal', 'normal', 'normal', 'normal', 
      'free', 'free', 'free', 'free', 'free', 'free'
    ],
  },
  {
    id: 4,
    name: '이자카야 슌',
    location: '서울 마포구',
    type: '정통 이자카야',
    rating: '4.6',
    img: imgIzakaya.src,
    availability: [
      'free', 'free', 'free', 'free', 'normal', 'normal', 
      'crowded', 'crowded', 'almost_full', 'full', 'full', 'free', 
      'free', 'free', 'free', 'free', 'free', 'free'
    ],
  },
  {
    id: 5,
    name: '한남동 단체 전용 다이닝',
    location: '서울 용산구',
    type: '프리미엄 안주 전문점',
    rating: '4.9',
    img: imgFeatured.src,
    availability: [
      'free', 'free', 'normal', 'normal', 'free', 'free', 
      'crowded', 'crowded', 'free', 'free', 'normal', 'normal', 
      'almost_full', 'full', 'full', 'free', 'free', 'free'
    ],
  },
];

interface ReserveScreenProps {
  onVenueSelect: (venueId: number, dateText: string, userName: string, userPhone: string) => void;
  onMyReservationsClick?: () => void;
  initialSearchText?: string;
  onClearInitialSearch?: () => void;
  likedVenueIds?: number[];
  onToggleLike?: (venueId: number) => void;
}

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

function buildCalendar(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();

  const cells: Array<{ day: number; type: 'prev' | 'current' | 'next' }> = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevDays - i, type: 'prev' });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, type: 'current' });
  }
  const remaining = 7 - (cells.length % 7 === 0 ? 7 : cells.length % 7);
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, type: 'next' });
  }
  return cells;
}

const formatPhoneNumber = (value: string) => {
  const nums = value.replace(/[^0-9]/g, '');
  if (nums.length <= 3) return nums;
  if (nums.length <= 7) return `${nums.slice(0, 3)}-${nums.slice(3)}`;
  return `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
};

export function ReserveScreen({
  onVenueSelect,
  onMyReservationsClick,
  initialSearchText,
  onClearInitialSearch,
  likedVenueIds = [],
  onToggleLike,
}: ReserveScreenProps) {
  const [isSearched, setIsSearched] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedDay, setSelectedDay] = useState(11);
  const [personCount, setPersonCount] = useState(2);

  // Booking states
  const [bookingVenueId, setBookingVenueId] = useState<number | null>(null);
  const [startSlotIdx, setStartSlotIdx] = useState<number | null>(null);
  const [endSlotIdx, setEndSlotIdx] = useState<number | null>(null);
  const [isBookingFormActive, setIsBookingFormActive] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (initialSearchText) {
      setSearchText(initialSearchText);
      setIsSearched(false); // 검색바와 달력 폼이 노출된 상태로 유지
      const matched = venues.find(v => v.name.toLowerCase() === initialSearchText.toLowerCase());
      if (matched) {
        setBookingVenueId(matched.id);
        setStartSlotIdx(null);
        setEndSlotIdx(null);
      }
      if (onClearInitialSearch) {
        onClearInitialSearch();
      }
    }
  }, [initialSearchText, onClearInitialSearch]);

  const cells = buildCalendar(2026, 5); // June 2026

  const filteredVenues = venues.filter((venue) =>
    venue.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // 실시간 필터링: 검색창에 텍스트가 있으면 filteredVenues만, 없으면 전체 리스팅
  const displayVenues = searchText.trim() !== '' ? filteredVenues : venues;
  const currentVenue = venues.find(v => v.id === bookingVenueId);

  const handleTimeClick = (venueId: number, idx: number) => {
    const venue = venues.find(v => v.id === venueId);
    if (!venue) return;

    if (bookingVenueId !== venueId) {
      setBookingVenueId(venueId);
      setStartSlotIdx(idx);
      setEndSlotIdx(null);
      setValidationError(null);
      return;
    }

    if (startSlotIdx !== null && endSlotIdx !== null) {
      setStartSlotIdx(idx);
      setEndSlotIdx(null);
      setValidationError(null);
      return;
    }

    if (startSlotIdx === null) {
      setStartSlotIdx(idx);
      setValidationError(null);
    } else {
      if (idx < startSlotIdx) {
        setStartSlotIdx(idx);
      } else if (idx === startSlotIdx) {
        setEndSlotIdx(idx);
      } else {
        // check if full is in between
        let hasFull = false;
        for (let i = startSlotIdx; i <= idx; i++) {
          if (venue.availability[i] === 'full') {
            hasFull = true;
            break;
          }
        }
        if (hasFull) {
          setValidationError('선택한 범위 내에 마감된 시간이 포함되어 있습니다.');
          return;
        }
        setEndSlotIdx(idx);
        setValidationError(null);
      }
    }
  };

  const getSelectedRangeString = () => {
    if (startSlotIdx === null) return '';
    const startTime = TIMESLOT_HOURS[startSlotIdx];
    if (endSlotIdx === null) {
      const nextIdx = startSlotIdx + 1;
      const endTime = nextIdx < TIMESLOT_HOURS.length ? TIMESLOT_HOURS[nextIdx] : startTime;
      return `${startTime} - ${endTime}`;
    }
    const startTimeStr = TIMESLOT_HOURS[startSlotIdx];
    let endTimeStr = '';
    if (endSlotIdx + 1 < TIMESLOT_HOURS.length) {
      endTimeStr = TIMESLOT_HOURS[endSlotIdx + 1];
    } else {
      endTimeStr = '02:00';
    }
    return `${startTimeStr} - ${endTimeStr}`;
  };

  const handleBookingSubmit = () => {
    if (!userName.trim()) {
      setValidationError('이름을 입력해주세요.');
      return;
    }
    if (!userPhone.trim()) {
      setValidationError('전화번호를 입력해주세요.');
      return;
    }
    setValidationError(null);
    setShowSuccessModal(true);
  };

  const handleSuccessConfirm = () => {
    const rangeText = getSelectedRangeString();
    const dateText = `June ${selectedDay}, 2026 • ${rangeText} (${personCount}명)`;
    
    if (bookingVenueId !== null) {
      onVenueSelect(bookingVenueId, dateText, userName.trim(), userPhone.trim());
      // reset states
      setIsBookingFormActive(false);
      setShowSuccessModal(false);
      setBookingVenueId(null);
      setStartSlotIdx(null);
      setEndSlotIdx(null);
      setUserName('');
      setUserPhone('');
    }
  };

  const renderHeartButton = (venueId: number) => {
    const isLiked = likedVenueIds.includes(venueId);
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (onToggleLike) onToggleLike(venueId);
        }}
        className="absolute top-3 right-3 p-1.5 rounded-full bg-black/30 backdrop-blur-[2px] hover:bg-black/50 text-white flex items-center justify-center transition-colors z-20"
        style={{ border: '1px solid rgba(255, 255, 255, 0.2)' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? '#ef4444' : 'none'} stroke={isLiked ? '#ef4444' : '#ffffff'} strokeWidth="2.5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    );
  };

  // If in user details input stage
  if (isBookingFormActive && currentVenue && startSlotIdx !== null) {
    return (
      <div className="flex flex-col min-h-full bg-[#fafafa]">
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 h-16 shrink-0 relative z-10"
          style={{
            background: 'linear-gradient(to right, #d946ef, #ff80ff)',
            boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1)',
          }}
        >
          <button
            onClick={() => setIsBookingFormActive(false)}
            className="p-2 -ml-2 text-white"
          >
            <svg width="11.25" height="18" viewBox="0 0 11.25 18" fill="none">
              <path d="M10.125 0L0 9L10.125 18L11.25 16.875L2.25 9L11.25 1.125L10.125 0Z" fill="white" />
            </svg>
          </button>
          <span
            className="text-white text-[18px] font-bold"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            예약자 정보 입력
          </span>
          <div className="w-8" />
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto pb-24">
          <div className="flex flex-col gap-6 px-5 pt-6">
            {/* Venue info summary */}
            <div
              className="bg-white rounded-[16px] p-5 flex flex-col gap-3"
              style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.05), 0px 4px 6px -4px rgba(0,0,0,0.05)', border: '1px solid #f8fafc' }}
            >
              <span className="text-[12px] text-gray-400 font-semibold">선택한 식당 정보</span>
              <h3 className="text-[#0f172a] text-[20px] font-bold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {currentVenue.name}
              </h3>
              <p className="text-[#64748b] text-[14px]" style={{ fontFamily: 'Nunito, sans-serif' }}>
                {currentVenue.location} • {currentVenue.type}
              </p>
              <div className="h-[1px] bg-gray-100 my-1" />
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">예약 일시</span>
                <span className="text-[#d946ef] font-bold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  2026년 6월 {selectedDay}일 • {getSelectedRangeString()}
                </span>
              </div>
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-gray-500">예약 인원</span>
                <span className="text-gray-800 font-bold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  {personCount}명
                </span>
              </div>
            </div>

            {/* Input Details */}
            <div
              className="bg-white rounded-[16px] p-5 flex flex-col gap-5"
              style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.05), 0px 4px 6px -4px rgba(0,0,0,0.05)', border: '1px solid #f8fafc' }}
            >
              {/* Name Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[14px] text-gray-700 font-bold">방문자 이름</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="예약자 성함을 입력해주세요"
                  className="w-full h-12 px-4 rounded-[12px] border border-gray-200 outline-none text-[14px] focus:border-[#d946ef] transition-colors"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                />
              </div>

              {/* Phone Input */}
              <div className="flex flex-col gap-2">
                <label className="text-[14px] text-gray-700 font-bold">연락처</label>
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(formatPhoneNumber(e.target.value))}
                  placeholder="연락처를 입력해주세요 (예: 010-1234-5678)"
                  className="w-full h-12 px-4 rounded-[12px] border border-gray-200 outline-none text-[14px] focus:border-[#d946ef] transition-colors"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                />
              </div>

              {validationError && (
                <span className="text-red-500 text-xs font-semibold">{validationError}</span>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleBookingSubmit}
              className="w-full py-4 rounded-[16px] text-white text-[16px] text-center font-bold"
              style={{
                backgroundColor: '#d946ef',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: '0px 10px 15px -3px #fbcfe8, 0px 4px 6px -4px #fbcfe8',
              }}
            >
              예약 완료하기
            </button>
          </div>
        </div>

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div
              className="bg-white rounded-[24px] overflow-hidden w-full max-w-[320px] flex flex-col p-6 items-center gap-5 text-center relative animate-in zoom-in-95 duration-150"
              style={{ boxShadow: '0px 20px 25px -5px rgba(0,0,0,0.1)' }}
            >
              <div className="size-16 rounded-full bg-pink-100 flex items-center justify-center text-[#d946ef] text-3xl">
                ✓
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[18px] font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  예약 신청 완료
                </h3>
                <p className="text-[13px] text-gray-500 leading-5" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  예약이 성공적으로 접수되었습니다.<br/>마이페이지에서 내역을 확인해 주세요.
                </p>
              </div>
              <button
                onClick={handleSuccessConfirm}
                className="w-full py-3.5 rounded-[14px] text-white text-[15px] font-bold active:scale-95 transition-transform"
                style={{
                  background: 'linear-gradient(to right, #d946ef, #1047ff)',
                  boxShadow: '0px 6px 12px rgba(217, 70, 239, 0.25)',
                }}
              >
                예약 요청이 완료되었습니다
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full bg-[#fafafa]">
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 h-16 shrink-0 relative z-10"
        style={{
          background: 'linear-gradient(to right, #d946ef, #ff80ff)',
          boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1)',
        }}
      >
        {isSearched ? (
          <button onClick={() => setIsSearched(false)} className="p-2 -ml-2 text-white">
            <svg width="11.25" height="18" viewBox="0 0 11.25 18" fill="none">
              <path d="M10.125 0L0 9L10.125 18L11.25 16.875L2.25 9L11.25 1.125L10.125 0Z" fill="white" />
            </svg>
          </button>
        ) : (
          <span
            className="text-white text-[24px]"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, letterSpacing: '-0.6px' }}
          >
            우르르
          </span>
        )}

        <span
          className="text-white text-[18px] font-bold"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          {isSearched ? '예약 검색 결과' : '예약하기'}
        </span>

        <button onClick={onMyReservationsClick} className="flex items-center gap-2">
          <span
            className="text-white text-[14px] font-semibold"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            내 예약
          </span>
          <svg width="10.5" height="12" viewBox="0 0 10.5 12" fill="none">
            <path d="M0 0L10.5 6L0 12V0Z" fill="white" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Reservation Setup Area (Calendar, Person, Search) */}
        {!isSearched && (
          <div className="flex flex-col gap-6 px-5 pt-6">
            {/* Search Bar */}
            <div className="flex gap-2">
              <div
                className="size-12 rounded-[16px] bg-white flex items-center justify-center shrink-0"
                style={{ border: '1px solid #f3f4f6', boxShadow: '0px 1px 1px rgba(0,0,0,0.05)' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M0 2H16V4L10 9V16L6 14V9L0 4V2Z" fill="#9CA3AF" />
                </svg>
              </div>
              <div
                className="flex-1 h-12 rounded-[16px] bg-white flex items-center px-4 gap-3"
                style={{ border: '1px solid #f3f4f6', boxShadow: '0px 1px 1px rgba(0,0,0,0.05)' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16.0023" fill="none">
                  <path d="M15.7793 14.2207L12.0039 10.4453C12.9336 9.33203 13.5 7.89844 13.5 6.3125C13.5 2.83203 10.668 0 7.1875 0C3.70703 0 0.875 2.83203 0.875 6.3125C0.875 9.79297 3.70703 12.625 7.1875 12.625C8.77344 12.625 10.207 12.0586 11.3203 11.1289L15.0957 14.9043C15.3867 15.1953 15.8535 15.1953 16.1445 14.9043C16.4355 14.6133 16.4355 14.1465 15.7793 14.2207ZM7.1875 11.25C4.46875 11.25 2.25 9.03125 2.25 6.3125C2.25 3.59375 4.46875 1.375 7.1875 1.375C9.90625 1.375 12.125 3.59375 12.125 6.3125C12.125 9.03125 9.90625 11.25 7.1875 11.25Z" fill="#9CA3AF" />
                </svg>
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="식당 검색..."
                  className="flex-1 text-[14px] text-[#1f2937] outline-none bg-transparent"
                  style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
                />
              </div>
            </div>

            {/* Calendar */}
            <div
              className="bg-white rounded-[16px] p-5 flex flex-col gap-6"
              style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[#1f2937] text-[14px]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                >
                  날짜 선택
                </span>
                <span
                  className="text-[#d946ef] text-[12px]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                >
                  2026년 6월
                </span>
              </div>

              <div className="grid grid-cols-7 gap-y-2">
                {DAY_LABELS.map((d) => (
                  <div key={d} className="flex justify-center">
                    <span
                      className="text-[#9ca3af] text-[10px] font-bold"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {d}
                    </span>
                  </div>
                ))}
                {cells.map((cell, i) => {
                  const isSelected = cell.type === 'current' && cell.day === selectedDay;
                  const isOther = cell.type !== 'current';
                  return (
                    <div key={i} className="flex justify-center items-center">
                      <button
                        onClick={() => cell.type === 'current' && setSelectedDay(cell.day)}
                        disabled={isOther}
                        className="size-8 flex items-center justify-center rounded-full text-[12px]"
                        style={{
                          fontFamily: 'Nunito, sans-serif',
                          fontWeight: isSelected ? 700 : 600,
                          color: isSelected ? 'white' : isOther ? '#d1d5db' : '#374151',
                          backgroundColor: isSelected ? '#d946ef' : 'transparent',
                        }}
                      >
                        {cell.day}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Person Count */}
            <div
              className="bg-white rounded-[16px] px-5 pt-5 pb-6 flex flex-col gap-4"
              style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)' }}
            >
              <span
                className="text-[#1f2937] text-[14px]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
              >
                인원수 선택
              </span>
              <div className="flex items-center justify-center gap-8">
                <button
                  onClick={() => setPersonCount((c) => Math.max(1, c - 1))}
                  className="size-12 rounded-full border border-gray-300 flex items-center justify-center text-2xl font-bold text-[#374151]"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  −
                </button>
                <span
                  className="text-[#111827] text-[48px] w-20 text-center leading-[48px]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                >
                  {personCount}
                </span>
                <button
                  onClick={() => setPersonCount((c) => c + 1)}
                  className="size-12 rounded-full border border-gray-300 flex items-center justify-center text-2xl font-bold text-[#374151]"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  +
                </button>
              </div>

              {/* 10-person quick adjusters */}
              <div className="flex justify-center gap-4 mt-2">
                <button
                  onClick={() => setPersonCount((c) => Math.max(1, c - 10))}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 hover:text-gray-700 active:scale-95 transition-all"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  -10명
                </button>
                <button
                  onClick={() => setPersonCount((c) => c + 10)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 hover:text-gray-700 active:scale-95 transition-all"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  +10명
                </button>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={() => setIsSearched(true)}
              className="w-full py-4 rounded-[16px] text-white text-[16px] text-center font-bold"
              style={{
                backgroundColor: '#d946ef',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: '0px 10px 15px -3px #fbcfe8, 0px 4px 6px -4px #fbcfe8',
              }}
            >
              식당 검색하기
            </button>
          </div>
        )}

        {/* Header condition info for Searched page */}
        {isSearched && (
          <div className="px-4 pt-5">
            <div
              className="flex justify-between items-center p-4 bg-white rounded-[12px] border border-gray-100"
              style={{ boxShadow: '0px 2px 4px rgba(0,0,0,0.02)' }}
            >
              <div className="flex flex-col">
                <span className="text-[12px] text-gray-400 font-semibold">검색 조건</span>
                <span className="text-[14px] text-gray-800 font-bold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  6월 {selectedDay}일 • {personCount}명 {searchText && `• "${searchText}"`}
                </span>
              </div>
              <button
                onClick={() => setIsSearched(false)}
                className="text-[12px] text-[#d946ef] font-bold"
              >
                조건 변경
              </button>
            </div>
          </div>
        )}

        {/* Venues List (Always shown under search button or as results) */}
        <div className="flex flex-col gap-6 px-4 py-5">
          {displayVenues.length === 0 ? (
            <div className="py-20 text-center text-gray-400 font-medium">
              검색 조건에 맞는 식당이 없습니다.
            </div>
          ) : (
            displayVenues.map((venue) => (
              <div
                key={venue.id}
                className="rounded-[16px] overflow-hidden bg-white flex flex-col relative"
                style={{
                  boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -1px rgba(0,0,0,0.06)',
                }}
              >
                {/* Image */}
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={venue.img}
                    alt={venue.name}
                    className="w-full h-[162%] object-cover absolute top-[-31%]"
                  />
                  <div
                    className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }}
                  >
                    <svg width="13.5" height="12" viewBox="0 0 13.5 12.0013" fill="none">
                      <path d="M6.75 0L8.74219 4.33594L13.5 5.01563L10.125 8.23828L10.9336 12L6.75 9.77344L2.56641 12L3.375 8.23828L0 5.01563L4.75781 4.33594L6.75 0Z" fill="#FACC15" />
                    </svg>
                    <span className="text-white text-[12px]" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      {' '}{venue.rating}
                    </span>
                  </div>
                  {renderHeartButton(venue.id)}
                </div>

                {/* Info & Timeslots */}
                <div className="p-4 flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <h3
                      className="text-[#0f172a] text-[18px]"
                      style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                    >
                      {venue.name}
                    </h3>
                    <p
                      className="text-[#64748b] text-[14px]"
                      style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 500 }}
                    >
                      {venue.location} • {venue.type}
                    </p>
                  </div>

                  {/* Timeslots */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs text-gray-400 font-bold">
                      <span style={{ fontFamily: 'Poppins, sans-serif' }}>
                        예약 가능한 시간 (시작과 끝 선택)
                      </span>
                      {bookingVenueId === venue.id && startSlotIdx !== null && (
                        <span className="text-[#d946ef]">
                          선택됨: {getSelectedRangeString()}
                        </span>
                      )}
                    </div>
                    
                    {/* Timeslots Header (Hours) */}
                    <div className="grid grid-cols-18 gap-0 px-0.5">
                      {['17', '18', '19', '20', '21', '22', '23', '0', '1'].map((hour, idx) => (
                        <div
                          key={idx}
                          className="col-span-2 text-left text-[11px] font-bold text-gray-800"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          {hour}
                        </div>
                      ))}
                    </div>

                    {/* Timeslots horizontal bar */}
                    <div className="flex flex-col gap-2.5">
                      <div
                        className="h-10 rounded-[12px] bg-gray-100 flex overflow-hidden border border-gray-200"
                        style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)' }}
                      >
                        {TIMESLOT_HOURS.map((time, idx) => {
                          const status = venue.availability[idx] || 'free';
                          const isFull = status === 'full';
                          const color = STATUS_COLORS[status];
                          
                          // Range Selection Styling
                          const isBookingVenue = bookingVenueId === venue.id;
                          const isStart = isBookingVenue && startSlotIdx === idx;
                          const isEnd = isBookingVenue && endSlotIdx === idx;
                          const inRange = isBookingVenue && startSlotIdx !== null && endSlotIdx !== null && idx >= startSlotIdx && idx <= endSlotIdx;
                          const isSelected = isStart || isEnd || inRange;

                          return (
                            <button
                              key={time}
                              disabled={isFull}
                              onClick={() => handleTimeClick(venue.id, idx)}
                              className={`flex-1 h-full border-r border-white last:border-r-0 transition-all relative group
                                ${isSelected ? 'ring-[3px] ring-purple-600 ring-offset-1 z-10 scale-[1.03] rounded-sm' : ''}
                                ${isFull ? 'cursor-not-allowed opacity-80' : 'hover:opacity-90 active:scale-95'}
                              `}
                              style={{
                                backgroundColor: isSelected ? '#a855f7' : color, 
                              }}
                              title={`${time} (${status})`}
                            >
                              {!isFull && (
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity font-semibold z-30 shadow-md whitespace-nowrap font-sans">
                                  {time}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Legend */}
                      <div className="flex gap-3 items-center text-[10px] text-gray-400 font-bold px-1 justify-start">
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full" style={{ backgroundColor: STATUS_COLORS.free }}></span>
                          <span>여유</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full" style={{ backgroundColor: STATUS_COLORS.normal }}></span>
                          <span>보통</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full" style={{ backgroundColor: STATUS_COLORS.crowded }}></span>
                          <span>혼잡</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full" style={{ backgroundColor: STATUS_COLORS.almost_full }}></span>
                          <span>거의 마감</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full" style={{ backgroundColor: STATUS_COLORS.full }}></span>
                          <span>마감</span>
                        </div>
                      </div>
                    </div>

                    {/* 이 시간대로 예약 진행 버튼 */}
                    {bookingVenueId === venue.id && startSlotIdx !== null && endSlotIdx !== null && (
                      <button
                        onClick={() => {
                          setValidationError(null);
                          setIsBookingFormActive(true);
                        }}
                        className="w-full mt-3 py-3 rounded-[14px] text-white font-bold text-sm text-center active:scale-95 transition-all shadow-md animate-in slide-in-from-bottom-2 duration-150"
                        style={{
                          background: 'linear-gradient(to right, #d946ef, #1047ff)',
                        }}
                      >
                        이 시간({getSelectedRangeString()})으로 예약 진행
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

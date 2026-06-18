import { useState } from 'react';

interface BookingScreenProps {
  venueId?: number;
  onBack: () => void;
  onConfirm: () => void;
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

export function BookingScreen({ onBack, onConfirm }: BookingScreenProps) {
  const [selectedDay, setSelectedDay] = useState(11);
  const [personCount, setPersonCount] = useState(20);
  const [searchText, setSearchText] = useState('');

  const cells = buildCalendar(2026, 5); // June 2026 (month index 5)

  return (
    <div className="flex flex-col min-h-full bg-[#fafafa]">
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 h-20 shrink-0 relative z-10"
        style={{
          background: 'linear-gradient(to right, #d946ef, #7ec2f6)',
          boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1)',
        }}
      >
        <span
          className="text-white text-[20px]"
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
        >
          우르르
        </span>
        <span
          className="text-white text-[14px] opacity-90 font-semibold"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          내 예약
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="flex flex-col gap-6 px-5 pt-6">

          {/* Search Bar */}
          <div className="flex gap-2">
            {/* Filter button */}
            <div
              className="size-12 rounded-[16px] bg-white flex items-center justify-center shrink-0"
              style={{ border: '1px solid #f3f4f6', boxShadow: '0px 1px 1px rgba(0,0,0,0.05)' }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M0 2H16V4L10 9V16L6 14V9L0 4V2Z" fill="#9CA3AF" />
              </svg>
            </div>
            {/* Search input */}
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
                placeholder="Search..."
                className="flex-1 text-[14px] text-[#9ca3af] outline-none bg-transparent"
                style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
              />
            </div>
          </div>

          {/* Calendar */}
          <div
            className="bg-white rounded-[16px] p-5 flex flex-col gap-6"
            style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)' }}
          >
            {/* Calendar header */}
            <div className="flex items-center justify-between">
              <span
                className="text-[#1f2937] text-[14px]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
              >
                Calender
              </span>
              <span
                className="text-[#d946ef] text-[12px]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
              >
                2026년 6월
              </span>
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-y-2">
              {DAY_LABELS.map((d) => (
                <div key={d} className="flex justify-center">
                  <span
                    className="text-[#9ca3af] text-[10px] font-bold tracking-[5px]"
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
            className="bg-white rounded-[16px] px-5 pt-5 pb-7 flex flex-col gap-4"
            style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)' }}
          >
            <span
              className="text-[#1f2937] text-[14px]"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
            >
              person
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
          </div>

          {/* Confirm Button */}
          <button
            onClick={onConfirm}
            className="w-full py-4 rounded-[16px] text-white text-[16px] text-center"
            style={{
              backgroundColor: '#d946ef',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              boxShadow: '0px 10px 15px -3px #fbcfe8, 0px 4px 6px -4px #fbcfe8',
            }}
          >
            예약 확정
          </button>
        </div>
      </div>
    </div>
  );
}

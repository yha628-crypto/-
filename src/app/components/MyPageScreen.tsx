import { useState } from 'react';
import imgHannam from '../../imports/MyReservationsScreen/2053039fa94d84c62f95817eda4223db55b8da06.png';
import imgSeongsu from '../../imports/MyReservationsScreen/521ae0530855ae25452473d688cb93da8498b0bb.png';
import imgCocktailBar from '../../imports/MyReservationsScreen/dd487fab0a3c3857c4b6d03b5e098205e840b866.png';
import imgYukmidamGangnam from '../../imports/MyReservationsScreen/14e2ba75451e402cc152ec70c88edae35771cd73.png';

const reservations = [
  {
    id: 1,
    name: '한남동 주점',
    date: 'June 11, 2026 • 21:00',
    img: imgHannam.src,
    status: '수락' as const,
  },
  {
    id: 2,
    name: '성수 아키토',
    date: 'July 04, 2026 • 19:30',
    img: imgSeongsu.src,
    status: '대기중' as const,
  },
  {
    id: 3,
    name: '칵테일바',
    date: 'May 15, 2026 • 20:00',
    img: imgCocktailBar.src,
    status: '완료' as const,
    grayscale: true,
  },
  {
    id: 4,
    name: '육미담 강남점',
    date: 'May 01, 2026 • 22:00',
    img: imgYukmidamGangnam.src,
    status: '거절' as const,
    grayscale: true,
  },
];

type Status = '수락' | '대기중' | '완료' | '거절';

const statusStyles: Record<Status, { bg: string; text: string }> = {
  수락: { bg: '#dcfce7', text: '#166534' },
  대기중: { bg: '#fef9c3', text: '#854d0e' },
  완료: { bg: '#f1f5f9', text: '#475569' },
  거절: { bg: '#fee2e2', text: '#991b1b' },
};

const cancelBtnStyles: Record<Status, { bg: string; text: string }> = {
  수락: { bg: '#f8fafc', text: '#475569' },
  대기중: { bg: '#fee2e2', text: '#991b1b' },
  완료: { bg: '#f1f5f9', text: '#475569' },
  거절: { bg: '#f1f5f9', text: '#475569' },
};

// 찜한 식당용 정보 사전
const venueMeta = [
  { id: 1, name: 'Midnight Lounge', type: '칵테일 & 라운지', location: '서울 강남구', rating: '4.9', img: imgCocktailBar.src },
  { id: 2, name: 'The Craft Corner', type: '수제맥주', location: '서울 마포구', rating: '4.7', img: imgSeongsu.src },
  { id: 3, name: 'Vintage Cellar', type: '와인 바', location: '서울 용산구', rating: '4.8', img: imgHannam.src },
  { id: 4, name: '이자카야 슌', type: '정통 이자카야', location: '서울 마포구', rating: '4.6', img: imgSeongsu.src },
  { id: 5, name: '한남동 단체 전용 다이닝', type: '프리미엄 안주 전문점', location: '서울 용산구', rating: '4.9', img: imgHannam.src },
];

interface MyPageScreenProps {
  onBack?: () => void;
  newReservation?: {
    name: string;
    date: string;
    userName: string;
    userPhone: string;
  } | null;
  likedVenueIds?: number[];
  onToggleLike?: (venueId: number) => void;
}

export function MyPageScreen({
  onBack,
  newReservation,
  likedVenueIds = [],
  onToggleLike,
}: MyPageScreenProps) {
  // Verification states
  const [isVerified, setIsVerified] = useState(false);
  const [checkName, setCheckName] = useState('');
  const [checkPhoneTail, setCheckPhoneTail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const cleanNewResPhone = newReservation ? newReservation.userPhone.replace(/[^0-9]/g, '') : '';

  const handleVerify = () => {
    const name = checkName.trim();
    const phoneTail = checkPhoneTail.trim();

    if (!name) {
      setErrorMessage('이름을 입력해주세요.');
      return;
    }
    if (!phoneTail || phoneTail.length !== 4) {
      setErrorMessage('전화번호 뒤 4자리를 정확히 입력해주세요.');
      return;
    }

    // Matching logic with normalized phone digits
    const isNewResMatch = newReservation &&
      newReservation.userName.toLowerCase() === name.toLowerCase() &&
      cleanNewResPhone.endsWith(phoneTail);

    const isDummyMatch = name === '김우르르' && phoneTail === '1234';

    if (isNewResMatch || isDummyMatch) {
      setIsVerified(true);
      setErrorMessage(null);
    } else {
      setErrorMessage('일치하는 예약 내역이 없습니다. 정보를 확인해주세요.');
    }
  };

  const handleLogout = () => {
    setIsVerified(false);
    setCheckName('');
    setCheckPhoneTail('');
    setErrorMessage(null);
  };

  // Build reservations list to display
  const isNewResMatch = newReservation &&
    newReservation.userName.toLowerCase() === checkName.trim().toLowerCase() &&
    cleanNewResPhone.endsWith(checkPhoneTail.trim());

  const displayedReservations = isNewResMatch
    ? [{ id: 0, name: newReservation.name, date: newReservation.date, img: imgHannam.src, status: '대기중' as const }]
    : reservations;

  const likedVenues = venueMeta.filter(v => likedVenueIds.includes(v.id));

  const renderLikedSection = () => {
    return (
      <div className="flex flex-col gap-3 mt-6 px-1">
        <h3 className="text-[#0f172a] text-[16px] font-extrabold" style={{ fontFamily: 'Poppins, sans-serif' }}>
          내가 찜한 식당 ({likedVenues.length})
        </h3>
        {likedVenues.length === 0 ? (
          <div className="p-6 bg-white border border-gray-100 rounded-[16px] text-center text-xs text-gray-400 font-semibold">
            찜한 식당이 아직 없습니다. ❤️를 눌러 찜해보세요!
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-3 px-1 scrollbar-none">
            {likedVenues.map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-[16px] border border-gray-100 shrink-0 w-[130px] overflow-hidden flex flex-col relative"
                style={{ boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.02)' }}
              >
                <div className="h-24 overflow-hidden relative">
                  <img src={v.img} alt={v.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => onToggleLike?.(v.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 text-white flex items-center justify-center transition-colors"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="2.5">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>
                <div className="p-2 flex flex-col gap-0.5">
                  <span className="text-[12px] font-bold text-gray-800 truncate" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {v.name}
                  </span>
                  <span className="text-[10px] text-gray-400 truncate">{v.type}</span>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[9px] text-[#d946ef] font-bold">★ {v.rating}</span>
                    <span className="text-[9px] text-gray-400">{v.location.split(' ')[1] || v.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  if (!isVerified) {
    return (
      <div className="flex flex-col min-h-full bg-[#fafafa]">
        {/* Header */}
        <div
          className="flex items-center px-6 h-16 shrink-0 relative z-10 bg-white"
          style={{ borderBottom: '1px solid #f1f5f9' }}
        >
          {onBack && (
            <button onClick={onBack} className="mr-4 p-2 -ml-2">
              <svg width="11.25" height="18" viewBox="0 0 11.25 18" fill="none">
                <path d="M10.125 0L0 9L10.125 18L11.25 16.875L2.25 9L11.25 1.125L10.125 0Z" fill="#475569" />
              </svg>
            </button>
          )}
          <h1
            className="text-[#0f172a] text-[20px]"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
          >
            내 예약 확인
          </h1>
        </div>

        {/* Verification Form */}
        <div className="flex-1 overflow-y-auto pb-24">
          <div className="flex flex-col gap-6 px-5 pt-10">
            <div className="flex flex-col gap-2 text-center mb-4">
              <h2 className="text-[#0f172a] text-[22px] font-extrabold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                예약 내역 조회
              </h2>
              <p className="text-gray-400 text-xs font-semibold">
                예약 시 등록한 이름과 전화번호 뒤 4자리를 입력해주세요.
              </p>
            </div>

            <div
              className="bg-white rounded-[16px] p-5 flex flex-col gap-5"
              style={{ boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.05), 0px 4px 6px -4px rgba(0,0,0,0.05)', border: '1px solid #f8fafc' }}
            >
              {/* Name field */}
              <div className="flex flex-col gap-2">
                <label className="text-[12px] text-gray-400 font-bold">방문자 이름</label>
                <input
                  type="text"
                  value={checkName}
                  onChange={(e) => setCheckName(e.target.value)}
                  placeholder="예약자 이름을 입력하세요"
                  className="w-full h-12 px-4 rounded-[12px] border border-gray-200 outline-none text-[14px] focus:border-[#d946ef] transition-colors"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                />
              </div>

              {/* Phone Tail field */}
              <div className="flex flex-col gap-2">
                <label className="text-[12px] text-gray-400 font-bold">전화번호 뒤 4자리</label>
                <input
                  type="password"
                  maxLength={4}
                  value={checkPhoneTail}
                  onChange={(e) => setCheckPhoneTail(e.target.value)}
                  placeholder="뒤 4자리 숫자 입력"
                  className="w-full h-12 px-4 rounded-[12px] border border-gray-200 outline-none text-[14px] focus:border-[#d946ef] transition-colors tracking-widest text-center"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                />
              </div>

              {errorMessage && (
                <span className="text-red-500 text-xs font-semibold">{errorMessage}</span>
              )}

              {/* Helper guide */}
              <div className="p-3 bg-gray-50 rounded-[8px] border border-gray-100 text-[10px] text-gray-400">
                💡 <strong>테스트 가이드</strong><br/>
                - 방금 예약한 정보로 조회하시거나,<br/>
                - 더미 내역은 <strong>이름: 김우르르 / 뒤 4자리: 1234</strong> 로 입력하면 조회할 수 있습니다.
              </div>
            </div>

            {/* Check Button */}
            <button
              onClick={handleVerify}
              className="w-full py-4 rounded-[16px] text-white text-[16px] text-center font-bold mb-4"
              style={{
                backgroundColor: '#d946ef',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: '0px 10px 15px -3px #fbcfe8, 0px 4px 6px -4px #fbcfe8',
              }}
            >
              예약 내역 조회하기
            </button>

            {/* 찜한 식당 표시 */}
            {renderLikedSection()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full bg-[#fafafa]">
      {/* Header with log out button */}
      <div
        className="flex items-center justify-between px-6 h-16 shrink-0 relative z-10 bg-white"
        style={{ borderBottom: '1px solid #f1f5f9' }}
      >
        <div className="flex items-center">
          {onBack && (
            <button onClick={onBack} className="mr-4 p-2 -ml-2">
              <svg width="11.25" height="18" viewBox="0 0 11.25 18" fill="none">
                <path d="M10.125 0L0 9L10.125 18L11.25 16.875L2.25 9L11.25 1.125L10.125 0Z" fill="#475569" />
              </svg>
            </button>
          )}
          <h1
            className="text-[#0f172a] text-[20px]"
            style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
          >
            내 예약 리스트
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="text-xs text-red-500 font-bold px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 transition-colors"
        >
          조회 종료
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="flex flex-col gap-4 p-4 pt-4">
          {displayedReservations.map((r) => {
            const statusStyle = statusStyles[r.status];
            const cancelStyle = cancelBtnStyles[r.status];
            const isCompleted = r.status === '완료' || r.status === '거절';
            const opacity = r.status === '거절' ? 0.6 : r.status === '완료' ? 0.8 : 1;

            return (
              <div
                key={r.id}
                className="rounded-[16px] bg-white p-4 flex flex-col gap-4"
                style={{
                  border: '1px solid #f8fafc',
                  boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -1px rgba(0,0,0,0.06)',
                  opacity,
                }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className="size-12 rounded-[12px] overflow-hidden shrink-0"
                      style={{ filter: isCompleted ? 'saturate(0)' : 'none' }}
                    >
                      <img src={r.img} alt={r.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span
                        className="text-[#0f172a] text-[16px]"
                        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                      >
                        {r.name}
                      </span>
                      <span
                        className="text-[#64748b] text-[14px]"
                        style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
                      >
                        {r.date}
                      </span>
                    </div>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider shrink-0"
                    style={{
                      fontFamily: 'Nunito, sans-serif',
                      backgroundColor: statusStyle.bg,
                      color: statusStyle.text,
                    }}
                  >
                    {r.status}
                  </span>
                </div>

                {/* Action buttons */}
                {r.status === '수락' && (
                  <div className="flex gap-2">
                    <button
                      className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-center"
                      style={{ fontFamily: 'Nunito, sans-serif', backgroundColor: cancelStyle.bg, color: cancelStyle.text }}
                    >
                      취소
                    </button>
                    <button
                      className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-center text-[#d946ef]"
                      style={{ fontFamily: 'Nunito, sans-serif', backgroundColor: 'rgba(217,70,239,0.1)' }}
                    >
                      자세히 보기
                    </button>
                  </div>
                )}
                {r.status === '대기중' && (
                  <div className="flex gap-2">
                    <button
                      className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-center"
                      style={{ fontFamily: 'Nunito, sans-serif', backgroundColor: cancelStyle.bg, color: cancelStyle.text }}
                    >
                      취소
                    </button>
                    <button
                      className="flex-1 py-3 rounded-[12px] text-[14px] font-bold text-center text-[#d946ef]"
                      style={{ fontFamily: 'Nunito, sans-serif', backgroundColor: 'rgba(217,70,239,0.1)' }}
                    >
                      자세히 보기
                    </button>
                  </div>
                )}
                {r.status === '완료' && (
                  <button
                    className="w-full py-3 rounded-[12px] text-[14px] font-bold text-center text-[#475569]"
                    style={{ fontFamily: 'Nunito, sans-serif', backgroundColor: '#f1f5f9' }}
                  >
                    리뷰하기
                  </button>
                )}
              </div>
            );
          })}

          {/* 찜한 식당 표시 */}
          <div className="mt-4">
            {renderLikedSection()}
          </div>
        </div>
      </div>
    </div>
  );
}

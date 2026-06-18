'use client';

import { useState } from 'react';
import imgFeatured from '../../imports/BackgroundShadow/f45e2c5cdb1227e8fe0d236fc14b84c8737480b4.png';
import imgNeonBar from '../../imports/BackgroundShadow/e07043a87794baeacd0880f8e64c181076f96153.png';
import imgKoreanBbq from '../../imports/BackgroundShadow/141100b181faadfc619fe0e79243423c1efa22f4.png';
import imgWineBar from '../../imports/BackgroundShadow/789ff5691b4ede536bd85e2d84a22a1800e2e2d7.png';
import imgIzakaya from '../../imports/BackgroundShadow/4700312ae6ea50ba8ce0b3dcde4dcddce04bd2e4.png';

interface HomeScreenProps {
  onMyReservationsClick?: () => void;
  onReserveClick?: () => void;
  onDirectSearchReserve?: (venueName: string) => void;
  likedVenueIds?: number[];
  onToggleLike?: (venueId: number) => void;
}

interface Restaurant {
  id: number;
  name: string;
  location: string;
  rating: string;
  img: string;
  description: string;
  tags: string[];
  type: string;
}

const featuredRestaurant: Restaurant = {
  id: 5, // '한남동 단체 전용 다이닝' 정식 ID 5번과 매칭
  name: '한남동 단체 전용 다이닝',
  location: '한남동',
  rating: '4.9',
  img: imgFeatured.src,
  type: '프리미엄 안주 전문점',
  description: '한남동 중심가에 위치한 고품격 프라이빗 룸 다이닝입니다. 최대 30인까지 수용할 수 있는 넓은 공간과 제철 식재료로 구성된 프리미엄 안주 코스를 즐겨보세요. 중요한 비즈니스 미팅, 동창회, 특별한 모임에 완벽한 분위기를 선사합니다.',
  tags: ['#룸식당', '#한남동'],
};

const hotRestaurants: Restaurant[] = [
  {
    id: 1,
    name: 'Midnight Lounge',
    location: '서울 강남구',
    rating: '4.9',
    img: imgNeonBar.src,
    type: '칵테일 & 라운지',
    description: '세련된 네온 조명과 트렌디한 일렉트로닉 뮤직이 흐르는 강남 최고의 라운지 바입니다. 넓은 단체 소파석과 다양한 시그니처 칵테일, 수입 샴페인이 준비되어 있어 생일 파티나 동창 모임에 완벽한 장소입니다.',
    tags: ['#라운지바', '#강남역'],
  },
  {
    id: 2,
    name: 'The Craft Corner',
    location: '서울 마포구',
    rating: '4.7',
    img: imgKoreanBbq.src,
    type: '수제맥주 전문점',
    description: '마포구 문래창작촌 특유의 빈티지한 감성과 시원한 수제 맥주가 어우러진 공간입니다. 전 세계 다양한 라인업의 생맥주와 어울리는 바삭한 수제 피자 및 플래터를 즐길 수 있습니다. 동료들과 가볍고 활기찬 저녁 모임을 가져보세요.',
    tags: ['#수제맥주', '#홍대입구'],
  },
  {
    id: 3,
    name: 'Vintage Cellar',
    location: '서울 용산구',
    rating: '4.8',
    img: imgWineBar.src,
    type: '프라이빗 와인 바',
    description: '용산구 이태원 언덕에 자리한 아늑하고 프라이빗한 고급 와인 소믈리에 바입니다. 세계 각국의 엄선된 빈티지 와인과 프라이빗 룸이 마련되어 있어, 조용하고 깊은 대화를 나눌 수 있는 프리미엄 단체 모임에 최적화되어 있습니다.',
    tags: ['#와인바', '#용산'],
  },
  {
    id: 4,
    name: '이자카야 슌',
    location: '홍대입구',
    rating: '4.6',
    img: imgIzakaya.src,
    type: '정통 이자카야',
    description: '정통 일본식 이자카야 분위기를 그대로 재현한 홍대의 소문난 맛집입니다. 아늑한 다다미방부터 30인용 대형 연회석까지 고루 갖추고 있으며, 신선한 모듬 사시미와 꼬치구이, 정갈한 사케 메뉴로 편안하고 즐거운 단체 모임을 선사합니다.',
    tags: ['#이자카야', '#다다미방'],
  },
];

export function HomeScreen({
  onMyReservationsClick,
  onReserveClick,
  onDirectSearchReserve,
  likedVenueIds = [],
  onToggleLike,
}: HomeScreenProps) {
  const [selectedRest, setSelectedRest] = useState<Restaurant | null>(null);

  const handleReserveNow = (rest: Restaurant) => {
    setSelectedRest(null);
    if (onDirectSearchReserve) {
      onDirectSearchReserve(rest.name);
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

  return (
    <div className="flex flex-col min-h-full bg-white relative">
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 h-20 shrink-0 relative z-10"
        style={{
          background: 'linear-gradient(to right, #1047ff, #7ec2f6)',
          boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1)',
        }}
      >
        <span
          className="text-white text-[20px]"
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
        >
          우르르
        </span>
        <div className="flex items-center gap-4">
          <button
            onClick={onReserveClick}
            className="text-white text-[14px] opacity-90 flex items-center gap-1 font-semibold"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            <span>Reserve</span>
            <span className="text-[16px] font-bold">+</span>
          </button>
          <button
            onClick={onMyReservationsClick}
            className="text-white text-[14px] opacity-90"
            style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}
          >
            내 예약
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="flex flex-col gap-8 px-5 pt-6">

          {/* Section: 식당 추천 */}
          <section className="flex flex-col gap-4">
            <h2
              className="text-[#111827] text-[18px] px-1"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
            >
              식당 추천
            </h2>

            {/* Featured card */}
            <div
              onClick={() => setSelectedRest(featuredRestaurant)}
              className="rounded-[16px] overflow-hidden relative cursor-pointer active:opacity-95 transition-opacity"
              style={{
                background: 'white',
                border: '1px solid #f3f4f6',
                boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)',
              }}
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={imgFeatured.src}
                  alt="한남동 단체 전용 다이닝"
                  className="w-full h-[156%] object-cover absolute top-[-28%]"
                />
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#1047ff]"
                  style={{
                    fontFamily: 'Nunito, sans-serif',
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  Top Rated
                </div>
                {renderHeartButton(featuredRestaurant.id)}
              </div>
              <div className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between">
                  <h3
                    className="text-[#1f2937] text-[16px] leading-6 max-w-[170px]"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                  >
                    한남동 단체 전용 다이닝
                  </h3>
                  <div className="flex items-center gap-1">
                    <svg width="13.5" height="12" viewBox="0 0 13.5 12.0013" fill="none">
                      <path d="M6.75 0L8.74219 4.33594L13.5 5.01563L10.125 8.23828L10.9336 12L6.75 9.77344L2.56641 12L3.375 8.23828L0 5.01563L4.75781 4.33594L6.75 0Z" fill="#D946EF" />
                    </svg>
                    <span
                      className="text-[#d946ef] text-[14px] font-bold"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      4.9
                    </span>
                  </div>
                </div>
                <p
                  className="text-[#6b7280] text-[12px] leading-5"
                  style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
                >
                  최대 30명까지 수용 가능한 프라이빗 룸과 제철 식재료를 사용한 프리미엄 안주 전문점입니다.
                </p>
                <div className="flex gap-2 pt-1">
                  {['#룸식당', '#한남동'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[10px] text-[#4b5563] rounded-[6px]"
                      style={{
                        fontFamily: 'Nunito, sans-serif',
                        fontWeight: 600,
                        background: '#f6f6f6',
                        border: '1px solid #e5e7eb',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section: 요즘 핫한 단체예약 식당 */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <h2
                className="text-[#111827] text-[18px]"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
              >
                요즘 핫한 단체예약 식당
              </h2>
              <button
                className="text-[#1047ff] text-[12px] font-bold"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                전체보기
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {hotRestaurants.map((r) => (
                <div
                  key={r.id}
                  onClick={() => setSelectedRest(r)}
                  className="rounded-[16px] overflow-hidden cursor-pointer active:opacity-95 transition-opacity relative"
                  style={{
                    background: 'white',
                    border: '1px solid #f3f4f6',
                    boxShadow: '0px 1px 2px 0px rgba(0,0,0,0.05)',
                  }}
                >
                  <div className="h-32 overflow-hidden relative">
                    <img
                      src={r.img}
                      alt={r.name}
                      className="w-full h-[111%] object-cover absolute top-[-5%]"
                    />
                    {renderHeartButton(r.id)}
                  </div>
                  <div className="p-3 flex flex-col gap-1">
                    <h4
                      className="text-[#1f2937] text-[12px] leading-4 truncate"
                      style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                    >
                      {r.name}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[#6b7280] text-[10px]"
                        style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
                      >
                        {r.location}
                      </span>
                      <span
                        className="text-[#d946ef] text-[10px] font-bold"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      >
                        ★ {r.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Floating Action Button (FAB) */}
      <button
        onClick={onReserveClick}
        className="fixed bottom-[96px] right-6 z-40 flex items-center justify-center gap-1 px-4 py-3 rounded-full text-white font-bold text-[13px] shadow-lg active:scale-95 transition-transform"
        style={{
          background: 'linear-gradient(135deg, #d946ef 0%, #1047ff 100%)',
          boxShadow: '0px 10px 15px -3px rgba(217,70,239,0.3)',
        }}
      >
        <span className="text-[16px] font-bold">+</span>
        <span style={{ fontFamily: 'Poppins, sans-serif' }}>Reserve</span>
      </button>

      {/* Restaurant Details Modal */}
      {selectedRest && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedRest(null)}
        >
          <div
            className="bg-white rounded-[24px] overflow-hidden w-full max-w-[340px] flex flex-col relative animate-in fade-in zoom-in-95 duration-200"
            style={{ boxShadow: '0px 20px 25px -5px rgba(0,0,0,0.1)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedRest(null)}
              className="absolute top-3 right-3 size-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center z-10 transition-colors"
            >
              ✕
            </button>

            {/* Image */}
            <div className="h-44 overflow-hidden relative">
              <img
                src={selectedRest.img}
                alt={selectedRest.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <h3
                    className="text-[#1f2937] text-[18px]"
                    style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}
                  >
                    {selectedRest.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-pink-50 px-2 py-0.5 rounded-full">
                    <span className="text-[#d946ef] text-[12px] font-bold">★ {selectedRest.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
                  <span>{selectedRest.location}</span>
                  <span>•</span>
                  <span>{selectedRest.type}</span>
                </div>
              </div>

              <div className="h-[1px] bg-gray-100" />

              <p
                className="text-[#4b5563] text-[13px] leading-6"
                style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 400 }}
              >
                {selectedRest.description}
              </p>

              <div className="flex gap-2">
                {selectedRest.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[10px] text-gray-500 rounded-md bg-gray-50 border border-gray-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Reserve Button */}
              <button
                onClick={() => handleReserveNow(selectedRest)}
                className="w-full py-4 mt-2 rounded-[16px] text-white text-[15px] font-bold text-center active:scale-95 transition-transform"
                style={{
                  background: 'linear-gradient(to right, #d946ef, #1047ff)',
                  boxShadow: '0px 8px 16px rgba(217, 70, 239, 0.25)',
                }}
              >
                지금 바로 예약하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

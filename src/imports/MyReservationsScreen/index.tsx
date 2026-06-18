import svgPaths from "./svg-sp5ki2pz9n";
import imgModernBarNeonInteriorCloseUp from "./2053039fa94d84c62f95817eda4223db55b8da06.png";
import imgCraftBeerBreweryPubInterior from "./521ae0530855ae25452473d688cb93da8498b0bb.png";
import imgCozyWineCellarAtmosphere from "./dd487fab0a3c3857c4b6d03b5e098205e840b866.png";
import imgRooftopBarSunsetView from "./14e2ba75451e402cc152ec70c88edae35771cd73.png";

function Img() {
  return (
    <div className="h-[18px] relative shrink-0 w-[11.25px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.25 18">
        <g id="Img">
          <path d={svgPaths.p7ae2a00} fill="var(--fill-0, #475569)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[-8px] size-[40px] top-0" data-name="Button">
      <Container />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="h-[40px] relative shrink-0 w-[32px]" data-name="Button:margin">
      <Button />
    </div>
  );
}

function Heading1Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[8px] relative shrink-0" data-name="Heading 1:margin">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[20px] tracking-[0.0586px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[28px]">내 예약</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white h-[64px] relative shrink-0 w-full z-[3]" data-name="Header">
      <div aria-hidden className="absolute border-[#f1f5f9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[24px] relative size-full">
          <ButtonMargin />
          <Heading1Margin />
        </div>
      </div>
    </div>
  );
}

function ModernBarNeonInteriorCloseUp() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="modern bar neon interior, close up">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgModernBarNeonInteriorCloseUp.src} />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shrink-0 size-[48px]" data-name="Container">
      <ModernBarNeonInteriorCloseUp />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] tracking-[0.0313px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[24px]">한남동 주점</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[14px] tracking-[0.0547px] whitespace-nowrap">
        <p className="leading-[20px]">June 11, 2026 • 21:00</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[141px]" data-name="Container">
      <Heading />
      <Container5 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#dcfce7] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#166534] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">수락</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Background />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#f8fafc] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px py-[12px] relative rounded-[12px]" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#475569] text-[14px] text-center tracking-[0.0684px] whitespace-nowrap">
        <p className="leading-[20px]">취소</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[rgba(217,70,239,0.1)] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px py-[12px] relative rounded-[12px]" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d946ef] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap">
        <p className="leading-[20px]">자세히 보기</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f8fafc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-1px_rgba(0,0,0,0.06)]" data-name="Overlay+Shadow" />
        <Container1 />
        <Container6 />
      </div>
    </div>
  );
}

function CraftBeerBreweryPubInterior() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="craft beer brewery pub interior">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCraftBeerBreweryPubInterior.src} />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shrink-0 size-[48px]" data-name="Container">
      <CraftBeerBreweryPubInterior />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] tracking-[0.0156px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[24px]">성수 아키토</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[14px] tracking-[0.0137px] whitespace-nowrap">
        <p className="leading-[20px]">July 04, 2026 • 19:30</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[136px]" data-name="Container">
      <Heading1 />
      <Container11 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#fef9c3] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#854d0e] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">대기중</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Background1 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#fee2e2] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px py-[12px] relative rounded-[12px]" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#991b1b] text-[14px] text-center tracking-[0.0684px] whitespace-nowrap">
        <p className="leading-[20px]">취소</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[rgba(217,70,239,0.1)] content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-w-px py-[12px] relative rounded-[12px]" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d946ef] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap">
        <p className="leading-[20px]">자세히 보기</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Button4 />
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f8fafc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-1px_rgba(0,0,0,0.06)]" data-name="Overlay+Shadow" />
        <Container7 />
        <Container12 />
      </div>
    </div>
  );
}

function CozyWineCellarAtmosphere() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="cozy wine cellar atmosphere">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCozyWineCellarAtmosphere.src} />
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <div aria-hidden className="absolute bg-white inset-0 mix-blend-saturation pointer-events-none rounded-[12px]" />
      <CozyWineCellarAtmosphere />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] tracking-[0.0781px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[24px]">칵테일바</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[14px] tracking-[0.0137px] whitespace-nowrap">
        <p className="leading-[20px]">May 15, 2026 • 20:00</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[139px]" data-name="Container">
      <Heading2 />
      <Container16 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Container">
      <Background2 />
      <Container15 />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">완료</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Background3 />
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center py-[12px] relative rounded-[12px] shrink-0 w-full" data-name="Button">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#475569] text-[14px] text-center tracking-[-0.0273px] whitespace-nowrap">
        <p className="leading-[20px]">리뷰하기</p>
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-white opacity-80 relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f8fafc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-1px_rgba(0,0,0,0.06)]" data-name="Overlay+Shadow" />
        <Container13 />
        <Button5 />
      </div>
    </div>
  );
}

function RooftopBarSunsetView() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="rooftop bar sunset view">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRooftopBarSunsetView.src} />
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <div aria-hidden className="absolute bg-white inset-0 mix-blend-saturation pointer-events-none rounded-[12px]" />
      <RooftopBarSunsetView />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] tracking-[0.0625px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[24px]">육미담 강남점</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#64748b] text-[14px] tracking-[0.0137px] whitespace-nowrap">
        <p className="leading-[20px]">May 01, 2026 • 22:00</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[139px]" data-name="Container">
      <Heading3 />
      <Container20 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Container">
      <Background4 />
      <Container19 />
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#fee2e2] content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#991b1b] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">거절</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Background5 />
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-white opacity-60 relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f8fafc] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col items-start p-[16px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-1px_rgba(0,0,0,0.06)]" data-name="Overlay+Shadow" />
        <Container17 />
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Main">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[112px] pt-[16px] px-[16px] relative size-full">
        <BackgroundBorder />
        <BackgroundBorder1 />
        <BackgroundBorder2 />
        <BackgroundBorder3 />
      </div>
    </div>
  );
}

function Img1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[22.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5 20">
        <g id="Img">
          <path d={svgPaths.p34558000} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[53px] right-[283px] top-[21px]" data-name="Button">
      <Container21 />
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] text-center tracking-[0.0977px] whitespace-nowrap">
        <p className="leading-[15px]">Home</p>
      </div>
    </div>
  );
}

function Img2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 20">
        <g id="Img">
          <path d={svgPaths.p39376600} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img2 />
    </div>
  );
}

function BackgroundBorder4() {
  return (
    <div className="absolute bg-[#9ca3af] content-stretch flex items-center justify-center left-0 rounded-[9999px] size-[48px] top-[-32px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[9999px]" />
      <div className="-translate-x-1/2 absolute bg-[rgba(255,255,255,0)] left-1/2 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(217,70,239,0.3),0px_4px_6px_-4px_rgba(217,70,239,0.3)] size-[48px] top-0" data-name="Overlay+Shadow" />
      <Container22 />
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48px]" data-name="Margin">
      <BackgroundBorder4 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[-0.0488px] whitespace-nowrap">
        <p className="leading-[15px]">Reserve</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <Container23 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[168px] right-[168px] top-[21px]" data-name="Button">
      <Margin />
      <Margin1 />
    </div>
  );
}

function Img3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 20">
        <g id="Img">
          <path d={svgPaths.p3fbba500} fill="var(--fill-0, #D946EF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img3 />
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[283px] right-[53px] top-[21px]" data-name="Button">
      <Container24 />
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d946ef] text-[10px] text-center tracking-[0.0195px] whitespace-nowrap">
        <p className="leading-[15px]">My Page</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="bg-white drop-shadow-[0px_-4px_5px_rgba(0,0,0,0.05)] h-[81px] relative shrink-0 w-[375px] z-[1]" data-name="Nav">
      <div aria-hidden className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <Button6 />
      <Button7 />
      <Button8 />
    </div>
  );
}

export default function MyReservationsScreen() {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col isolate items-start pb-[92px] relative size-full" data-name="My Reservations Screen">
      <Header />
      <Main />
      <Nav />
    </div>
  );
}
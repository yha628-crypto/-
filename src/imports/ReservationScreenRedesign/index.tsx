import svgPaths from "./svg-lqsm4f089z";

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[20px] text-white w-[60.188px]" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[28px]">우르르</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-90 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold','Noto_Sans_KR:Bold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-white w-[45.843px]">
        <p className="leading-[20px]">내 예약</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-gradient-to-r from-[#d946ef] h-[80px] relative shrink-0 to-[#7ec2f6] w-full z-[3]" data-name="Background">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] h-[80px] left-0 right-0 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-0" data-name="Overlay+Shadow" />
          <Container />
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function Img() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Img">
          <path d={svgPaths.p1c527d00} fill="var(--fill-0, #9CA3AF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img />
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center relative rounded-[16px] shrink-0 size-[48px]" data-name="Background+Border+Shadow">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container4 />
    </div>
  );
}

function Img1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16.0023">
        <g id="Img">
          <path d={svgPaths.p1d73a600} fill="var(--fill-0, #9CA3AF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[14px] w-full">
        <p className="leading-[normal]">Search...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip pb-px relative" data-name="Input">
      <Container6 />
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex-[1_0_0] h-[48px] min-w-px relative rounded-[16px]" data-name="Background+Border+Shadow">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] relative size-full">
          <Container5 />
          <Input />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] tracking-[0.0684px] whitespace-nowrap">
        <p className="leading-[20px]">Calender</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[#d946ef] text-[12px] w-[63.578px]" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[16px]">2026년 6월</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">일</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">월</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">화</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">수</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">목</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">금</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[5px] whitespace-nowrap">
        <p className="leading-[15px]">토</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">31</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">1</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">2</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">3</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">4</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">5</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">6</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">7</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">8</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">9</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">10</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#d946ef] content-stretch flex items-center justify-center left-1/2 rounded-[9999px] size-[32px] top-[-4px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">11</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="col-0 h-[28px] relative row-0 shrink-0 w-[32px]" data-name="Margin">
      <Background1 />
    </div>
  );
}

function Container28() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">12</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch pb-[10px] relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">13</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">14</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">15</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">16</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">17</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">18</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">19</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">20</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">21</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">22</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">23</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">24</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">25</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">26</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">27</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">28</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">29</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#374151] text-[12px] text-center tracking-[0.6094px] whitespace-nowrap">
        <p className="leading-[18px]">30</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">1</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">2</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">3</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="col-0 content-stretch flex flex-col items-center justify-self-stretch relative row-0 self-start shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[7.38px]">
        <p className="leading-[18px]">4</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[195px] relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Container11 />
      <Container12 />
      <Container13 />
      <Container14 />
      <Container15 />
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
      <Container20 />
      <Container21 />
      <Container22 />
      <Container23 />
      <Container24 />
      <Container25 />
      <Container26 />
      <Container27 />
      <Margin />
      <Container28 />
      <Container29 />
      <Container30 />
      <Container31 />
      <Container32 />
      <Container33 />
      <Container34 />
      <Container35 />
      <Container36 />
      <Container37 />
      <Container38 />
      <Container39 />
      <Container40 />
      <Container41 />
      <Container42 />
      <Container43 />
      <Container44 />
      <Container45 />
      <Container46 />
      <Container47 />
      <Container48 />
      <Container49 />
      <Container50 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f9fafb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
        <Container7 />
        <Container9 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-full">
        <p className="leading-[20px]">person</p>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g clipPath="url(#clip0_1_508)" id="SVG">
          <path d={svgPaths.p16a8ef80} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="0.774194" />
        </g>
        <defs>
          <clipPath id="clip0_1_508">
            <rect fill="white" height="48" width="48" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="absolute content-stretch flex inset-[0_0_4px_0] items-center justify-center" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#374151] text-[24px] text-center tracking-[11.9766px] whitespace-nowrap">
        <p className="leading-[32px]">-</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg />
      <Container53 />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[80px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[48px] text-center tracking-[0.2344px] whitespace-nowrap">
        <p className="leading-[48px]">20</p>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g clipPath="url(#clip0_1_508)" id="SVG">
          <path d={svgPaths.p16a8ef80} fill="var(--fill-0, white)" id="Vector" stroke="var(--stroke-0, black)" strokeWidth="0.774194" />
        </g>
        <defs>
          <clipPath id="clip0_1_508">
            <rect fill="white" height="48" width="48" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex inset-[0_0_4px_0] items-center justify-center" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#374151] text-[24px] text-center tracking-[11.9766px] whitespace-nowrap">
        <p className="leading-[32px]">+</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg1 />
      <Container56 />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center py-[8px] relative shrink-0 w-full" data-name="Container">
      <Container52 />
      <Container54 />
      <Container55 />
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden className="absolute border border-[#f9fafb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[28px] pt-[20px] px-[20px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_8px_0] rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
        <Heading1 />
        <Container51 />
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#d946ef] content-stretch flex flex-col items-center py-[16px] relative rounded-[16px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_#fbcfe8,0px_4px_6px_-4px_#fbcfe8]" data-name="Overlay+Shadow" />
      <div className="[word-break:break-word] flex flex-col font-['Poppins:Bold','Noto_Sans_KR:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.0625px] whitespace-nowrap" style={{ fontVariationSettings: '"wght" 700' }}>
        <p className="leading-[24px]">예약 확정</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full z-[2]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[96px] pt-[24px] px-[20px] relative size-full">
        <Container3 />
        <BackgroundBorder />
        <BackgroundBorder1 />
        <Background2 />
      </div>
    </div>
  );
}

function Img2() {
  return (
    <div className="h-[20px] relative shrink-0 w-[22.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5 20">
        <g id="Img">
          <path d={svgPaths.p34558000} fill="var(--fill-0, #9CA3AF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img2 />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[53px] right-[283px] top-[21px]" data-name="Button">
      <Container57 />
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[10px] text-center tracking-[0.0977px] whitespace-nowrap">
        <p className="leading-[15px]">Home</p>
      </div>
    </div>
  );
}

function Img3() {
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

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img3 />
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="absolute bg-[#d946ef] content-stretch flex items-center justify-center left-0 rounded-[9999px] size-[48px] top-[-32px]" data-name="Background+Border">
      <div aria-hidden className="absolute border-4 border-solid border-white inset-0 pointer-events-none rounded-[9999px]" />
      <div className="-translate-x-1/2 absolute bg-[rgba(255,255,255,0)] left-1/2 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(217,70,239,0.3),0px_4px_6px_-4px_rgba(217,70,239,0.3)] size-[48px] top-0" data-name="Overlay+Shadow" />
      <Container58 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48px]" data-name="Margin">
      <BackgroundBorder2 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d946ef] text-[10px] text-center tracking-[-0.0488px] whitespace-nowrap">
        <p className="leading-[15px]">Reserve</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <Container59 />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[168px] right-[168px] top-[21px]" data-name="Button">
      <Margin1 />
      <Margin2 />
    </div>
  );
}

function Img4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.5px]" data-name="Img">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 20">
        <g id="Img">
          <path d={svgPaths.p3fbba500} fill="var(--fill-0, #94A3B8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Img4 />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39px] items-center left-[283px] right-[53px] top-[21px]" data-name="Button">
      <Container60 />
      <div className="[word-break:break-word] flex flex-col font-['Nunito:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] text-center tracking-[0.0195px] whitespace-nowrap">
        <p className="leading-[15px]">My Page</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="bg-white drop-shadow-[0px_-4px_5px_rgba(0,0,0,0.05)] h-[81px] relative shrink-0 w-[375px] z-[1]" data-name="Nav">
      <div aria-hidden className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col h-[800px] isolate items-start max-w-[400px] min-w-px overflow-clip relative rounded-[40px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Background+Shadow">
      <Background />
      <Container2 />
      <Nav />
    </div>
  );
}

export default function ReservationScreenRedesign() {
  return (
    <div className="bg-[#fafafa] content-stretch flex items-center justify-center px-[16px] py-[20px] relative size-full" data-name="Reservation Screen Redesign">
      <BackgroundShadow />
    </div>
  );
}
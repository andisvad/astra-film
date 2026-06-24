import svgPaths from "./svg-7jnropb3zl";

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] w-full">Secțiuni competiționale</p>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[768px]" data-name="Section Title">
      <Content />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-[356px]" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[40px] w-[min-content]">Competiția România</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-[441px]">Documentare realizate de cineaști români — perspective personale și viziuni autentice asupra lumii de azi.</p>
    </div>
  );
}

function ContentTop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content2 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex h-[24px] items-end relative shrink-0 w-full" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative w-full">
          <ContentTop />
          <Actions />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#d22729] content-stretch flex flex-col h-[260px] items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content1 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">DocSchool</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Spațiu liber pentru încercări, idei și cinema în formare.</p>
    </div>
  );
}

function ContentTop1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content4 />
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[48px] relative size-full">
        <ContentTop1 />
        <Actions1 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[#a31a1c] content-stretch flex flex-[1_0_0] flex-col h-[260px] items-start min-h-px min-w-px overflow-clip relative" data-name="Card">
      <Content3 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">DocShort</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Frânturi de realitate care să te țină pe gânduri.</p>
    </div>
  );
}

function ContentTop2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content6 />
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="h-[260px] relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[48px] relative size-full">
        <ContentTop2 />
        <Actions2 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-[#565252] content-stretch flex flex-[1_0_0] flex-col h-[260px] items-start min-h-px min-w-px overflow-clip relative" data-name="Card">
      <Content5 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-[640px]" data-name="Row">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end min-h-px min-w-px relative">
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, black)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center px-[48px] relative shrink-0 w-[640px]">
      <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-0 pointer-events-none" />
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">Toate filmele</p>
      <Frame2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[32px] items-start min-h-px min-w-px relative">
      <Frame />
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] h-[672px] items-start min-h-px min-w-px relative" data-name="Column">
      <Card />
      <Row1 />
      <Frame3 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-[311px]">Competiția Central și Est-Europeană</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-[443px]">Filme care surprind realități din regiune, cu sinceritate și curaj.</p>
    </div>
  );
}

function ContentTop3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content8 />
    </div>
  );
}

function Actions3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p3b2e7500} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-h-px min-w-px relative" data-name="Content">
      <ContentTop3 />
      <Actions3 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-[#1e90ff] h-[320px] relative shrink-0 w-full" data-name="Card">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-[48px] relative size-full">
          <Content7 />
        </div>
      </div>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[40px] w-[min-content]">{`Voci emergente ale Filmului Documentar `}</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-[458px]">Cineaști aflați la început de drum, cu stiluri proaspete și povești care merită descoperite.</p>
    </div>
  );
}

function ContentTop4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content10 />
    </div>
  );
}

function Actions4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[48px] relative size-full">
        <ContentTop4 />
        <Actions4 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-[#ff9819] content-stretch flex flex-col h-[320px] items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content9 />
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] h-[672px] items-start min-h-px min-w-px relative" data-name="Column">
      <Card3 />
      <Card4 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Column />
      <Column1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col h-[672px] items-start relative shrink-0 w-full" data-name="Container">
      <Row />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[40px] relative shrink-0 w-[36px]">
      <div className="absolute inset-[0_0_-3.75%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 41.5">
          <g id="Frame 25">
            <g id="icon">
              <path d={svgPaths.p1f138b00} fill="var(--fill-0, #231F20)" />
              <path d={svgPaths.p30000a00} fill="var(--fill-0, #231F20)" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex gap-[24px] h-[33px] items-center relative shrink-0 w-full" data-name="Content">
      <Frame1 />
    </div>
  );
}

function ContentTop5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[65px] items-start justify-center relative shrink-0 w-[1217px]" data-name="Content Top">
      <Content11 />
    </div>
  );
}

function Actions5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] h-[65px] items-center justify-end min-h-px min-w-px relative" data-name="Actions">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap">Vezi tot programul</p>
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-[#f4f2f2] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Card">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center p-[48px] relative size-full">
          <ContentTop5 />
          <Actions5 />
        </div>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex h-[100px] items-start relative shrink-0 w-full" data-name="Row">
      <Card5 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Row2 />
    </div>
  );
}

export default function Discover() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[36px] items-start pb-[64px] pt-[20px] px-[64px] relative size-full" data-name="Discover">
      <SectionTitle />
      <Container />
    </div>
  );
}
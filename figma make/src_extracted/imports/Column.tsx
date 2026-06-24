import svgPaths from "./svg-51a87h7vkt";

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-[311px]">Competiția Central și Est-Europeană</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-[443px]">Filme care surprind realități din regiune, cu sinceritate și curaj.</p>
    </div>
  );
}

function ContentTop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content1 />
    </div>
  );
}

function Actions() {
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

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-h-px min-w-px relative" data-name="Content">
      <ContentTop />
      <Actions />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#1e90ff] h-[320px] relative shrink-0 w-full" data-name="Card">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-[48px] relative size-full">
          <Content />
        </div>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[40px] w-[min-content]">{`Voci emergente ale Filmului Documentar `}</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-[458px]">Cineaști aflați la început de drum, cu stiluri proaspete și povești care merită descoperite.</p>
    </div>
  );
}

function ContentTop1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content3 />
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

function Content2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[48px] relative size-full">
        <ContentTop1 />
        <Actions1 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[#ff9819] content-stretch flex flex-col h-[320px] items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content2 />
    </div>
  );
}

export default function Column() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative size-full" data-name="Column">
      <Card />
      <Card1 />
    </div>
  );
}
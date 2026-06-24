import svgPaths from "./svg-kmv1ah82dj";
import imgImage from "figma:asset/4e8896048226e0725f2eea69853f5b884edf5316.png";
import imgImage1 from "figma:asset/e44f58c5badd4596a031319a163fe1d490216293.png";

function Image() {
  return (
    <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative shrink-0 w-[640px]" data-name="Image">
      <div className="h-[959px] relative shrink-0 w-[1204px]" data-name="image">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[87.14%] left-[0.48%] max-w-none top-[14.2%] w-[104.1%]" src={imgImage} />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">Secțiuni tematice</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Pentru a-ți putea oferi cât mai multe posibilități de a explora universul Astra Film, am creat aceste parcursuri tematice care sunt menite să grupeze filmele prezentate în festival sub cele mai actuale sau discutate teme din societate și nu numai</p>
    </div>
  );
}

function ContentTop() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content1 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
          <ContentTop />
          <Actions />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#d22729] content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px overflow-clip relative self-stretch" data-name="Card">
      <Image />
      <Content />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[32px] h-[371px] items-start relative shrink-0 w-full" data-name="Row">
      <Card />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Row />
    </div>
  );
}

function Image1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center overflow-clip relative shrink-0 w-[320px]" data-name="Image">
      <div className="h-[377px] relative shrink-0 w-[506px]" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#231f20] w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">Concerte</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale.</p>
    </div>
  );
}

function ContentTop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content3 />
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full" data-name="Actions">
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
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
          <ContentTop1 />
          <Actions1 />
        </div>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex items-start overflow-clip relative self-stretch shrink-0 w-[640px]" data-name="Card">
      <Image1 />
      <Content2 />
    </div>
  );
}

function Image2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center overflow-clip relative shrink-0 w-[320px]" data-name="Image">
      <div className="h-[377px] relative shrink-0 w-[506px]" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#231f20] w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">Expoziții</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale.</p>
    </div>
  );
}

function ContentTop2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content5 />
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full" data-name="Actions">
      <div className="h-[29px] relative shrink-0 w-[32px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
          <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content4() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
          <ContentTop2 />
          <Actions2 />
        </div>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex items-start overflow-clip relative self-stretch shrink-0 w-[640px]" data-name="Card">
      <Image2 />
      <Content4 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[32px] h-[371px] items-start relative shrink-0 w-full" data-name="Row">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Row1 />
    </div>
  );
}

export default function SectionTitle() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[36px] items-start pb-[64px] pt-[36px] px-[64px] relative size-full" data-name="Section Title">
      <Container />
      <Container1 />
    </div>
  );
}
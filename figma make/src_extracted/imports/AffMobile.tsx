import svgPaths from "./svg-8aojlcop5z";
import imgHeader1 from "figma:asset/38b7ee4df85f187ec7920ca5cf1183616154c94b.png";
import imgPlaceholderImage from "figma:asset/5a4d6b9761a7436a8d25d925dbc2b3c83d966b3a.png";
import imgLayout39 from "figma:asset/dbf5dfe4483e5dd9e2fd5111aa936df07f6bb00c.png";
import imgPlaceholderImage1 from "figma:asset/a801f476ce5deed66e2e152b34bc2e924b281894.png";
import imgImage from "figma:asset/4e8896048226e0725f2eea69853f5b884edf5316.png";
import imgImage1 from "figma:asset/7c4c938f52c6ac5a5d8fb99adb3375cbb45298f0.png";
import imgImage2 from "figma:asset/a87a3052b31e93d9222eca82afcb5f616ec476a1.png";
import img20241022PatimiSiSfintiAstraFilmCinemaRaresHelici21 from "figma:asset/0f3fdc51982257ba1a20936db9224066ad9b278c.png";
import imgLayout40 from "figma:asset/69b494f66b0f9cc6172c0c7f1bfbf64a842931a0.png";
import imgPlaceholderImage2 from "figma:asset/45013ccbfe44eb7be85fb9012a9ec4b6b1c59a5a.png";
import imgPlaceholderImage3 from "figma:asset/99eaf41c9b3e89a65b3184782b8ba44a8987521a.png";

function Frame4() {
  return (
    <div className="content-stretch flex gap-[20px] items-center pt-[130px] relative shrink-0 w-full">
      <div className="bg-white flex-[1_0_0] h-[3px] min-h-px min-w-px" />
      <div className="bg-[rgba(255,255,255,0.3)] flex-[1_0_0] h-[3px] min-h-px min-w-px" />
      <div className="bg-[rgba(255,255,255,0.3)] flex-[1_0_0] h-[3px] min-h-px min-w-px" />
      <div className="bg-[rgba(255,255,255,0.3)] flex-[1_0_0] h-[3px] min-h-px min-w-px" />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start justify-end relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[48px] text-white w-full">Aici încep poveștile adevărate</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white w-full">Filme documentare din toată lumea, oameni reali și perspective care schimbă felul în care vezi lumea.</p>
      <Frame4 />
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-col items-start justify-end relative shrink-0 w-full" data-name="Column">
      <Content />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-col h-[570px] items-start justify-end overflow-clip pb-[34px] pt-[64px] px-[20px] relative shrink-0 w-[375px]" data-name="Header / 1 /">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-black inset-0" />
        <div className="absolute inset-0 opacity-80 overflow-hidden">
          <img alt="" className="absolute h-full left-[-97.23%] max-w-none top-0 w-[216.55%]" src={imgHeader1} />
        </div>
      </div>
      <Column />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end pb-[8px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi tot programul</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex items-end justify-center relative shrink-0 w-full" data-name="Content">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[#231f20] text-[36px]">Urmează astăzi</p>
      <Frame />
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content1 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Title">
      <SectionTitle />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-[#231f20]">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame6 />
      <Frame5 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[18px] w-full">Lecții de zbor</p>
      <Frame7 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header />
    </div>
  );
}

function Product() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <Content3 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-[#231f20]">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer1 />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[18px] w-full">Lecții de zbor</p>
      <Frame8 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header2 />
    </div>
  );
}

function Product1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage} />
      </div>
      <Content4 />
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="Column">
      <Product />
      <Product1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <Column1 />
    </div>
  );
}

function Event() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[30px] items-start overflow-clip pb-[20px] pt-[10px] px-[20px] relative shrink-0 w-[375px]" data-name="Event / 20 /">
      <Title />
      <Content2 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[48px] w-full">DocTalks</p>
      <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[20px] w-full">Un film. O temă care persistă. O sală care nu se ridică imediat.</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">
        <p className="mb-0">DocTalk e acel moment rar în care cinemaul se transformă în conversație. Când ceea ce vezi se continuă în ceea ce gândești — și împărtășești. Regizori, invitați, jurnaliști, public. Toți în același cadru.</p>
        <p>Nu pentru a închide o idee, ci pentru a o deschide.</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-white">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer2 />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt2 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button2 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function Header3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[18px] text-white w-full">DocTalk Estici în Vest</p>
      <Frame11 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header3 />
    </div>
  );
}

function Product2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content7 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-white">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] relative shrink-0 text-[18px] w-full">18:00</p>
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[12px] w-full">Filarmonica de Stat Sibiu - Sala Thalia</p>
    </div>
  );
}

function Layer3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_7_6963)" id="Layer_1">
          <path d={svgPaths.p273d3080} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p270a9e00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1697aa00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p3222c700} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_7_6963">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconPurchaseTagAlt3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative shrink-0" data-name="Icon / purchase-tag-alt">
      <Layer3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#d22729] content-stretch flex items-center justify-end p-[8px] relative shrink-0" data-name="Button">
      <IconPurchaseTagAlt3 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col h-[54px] items-end justify-end relative shrink-0">
      <Button3 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full">
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function Header4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[18px] text-white w-full">DocTalk Carnea noastră cea de toate zilele</p>
      <Frame14 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Content">
      <Header4 />
    </div>
  );
}

function Product3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-[158px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <Content8 />
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="Column">
      <Product2 />
      <Product3 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="h-[16px] relative shrink-0 w-[132px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 132 16">
        <g id="Frame 28">
          <path d={svgPaths.p24209680} fill="var(--fill-0, white)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center p-[24px] relative shrink-0" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap">Toate DocTalks</p>
      <Frame17 />
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section Title">
      <Content6 />
      <Column2 />
      <Content9 />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle1 />
    </div>
  );
}

function Layout() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip pb-[24px] pt-[36px] px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 39 /">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-black inset-0" />
        <img alt="" className="absolute max-w-none object-cover opacity-50 size-full" src={imgLayout39} />
      </div>
      <Content5 />
    </div>
  );
}

function Image() {
  return (
    <div className="content-stretch flex flex-col h-[120px] items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Image">
      <div className="h-[277px] relative shrink-0 w-[494px]" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[24px] w-full">Secțiuni tematice</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">Pentru a-ți putea oferi cât mai multe posibilități de a explora universul Astra Film, am creat aceste parcursuri tematice care sunt menite să grupeze filmele prezentate în festival sub cele mai actuale sau discutate teme din societate și nu numai</p>
    </div>
  );
}

function ContentTop() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content11 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[24px] relative w-full">
          <ContentTop />
          <Actions />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#d22729] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Image />
      <Content10 />
    </div>
  );
}

function Image1() {
  return (
    <div className="content-stretch flex flex-col h-[120px] items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Image">
      <div className="h-[277px] relative shrink-0 w-[494px]" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full">Concerte</p>
    </div>
  );
}

function ContentTop1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content13 />
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[24px] relative w-full">
          <ContentTop1 />
          <Actions1 />
        </div>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="Card">
      <Image1 />
      <Content12 />
    </div>
  );
}

function Image2() {
  return (
    <div className="content-stretch flex flex-col h-[120px] items-center justify-end relative shrink-0 w-full" data-name="Image">
      <div className="h-[171px] relative shrink-0 w-full" data-name="image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full">Expoziții</p>
    </div>
  );
}

function ContentTop2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Content15 />
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[24px] relative w-full">
          <ContentTop2 />
          <Actions2 />
        </div>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="Card">
      <Image2 />
      <Content14 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="Row">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Card />
      <Row />
    </div>
  );
}

function Layout5() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-center overflow-clip px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 380 /">
      <Container />
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[36px] w-full">Secțiuni competiționale</p>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Section Title">
      <Content16 />
    </div>
  );
}

function Content18() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[32px] w-full">Competiția România</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">Documentare realizate de cineaști români — perspective personale și viziuni autentice asupra lumii de azi.</p>
    </div>
  );
}

function ContentTop3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content18 />
    </div>
  );
}

function Actions3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content17() {
  return (
    <div className="bg-[#d22727] relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full">
        <ContentTop3 />
        <Actions3 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content17 />
    </div>
  );
}

function Content20() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[32px] w-full">Competiția Central și Est-Europeană</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">Filme care surprind realități din regiune, cu sinceritate și curaj.</p>
    </div>
  );
}

function ContentTop4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content20 />
    </div>
  );
}

function Actions4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content19() {
  return (
    <div className="bg-[#1e90ff] relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full">
        <ContentTop4 />
        <Actions4 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content19 />
    </div>
  );
}

function Content22() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[32px] w-full">Voci emergente ale Filmului Documentar</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">Cineaști aflați la început de drum, cu stiluri proaspete și povești care merită descoperite.</p>
    </div>
  );
}

function ContentTop5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content22 />
    </div>
  );
}

function Actions5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content21() {
  return (
    <div className="bg-[#ff9819] relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full">
        <ContentTop5 />
        <Actions5 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content21 />
    </div>
  );
}

function Content24() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[24px] w-full">DocSchool</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">Spațiu liber pentru încercări, idei și cinema în formare.</p>
    </div>
  );
}

function ContentTop6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content24 />
    </div>
  );
}

function Actions6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content23() {
  return (
    <div className="bg-[#a31a1c] relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative w-full">
        <ContentTop6 />
        <Actions6 />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative" data-name="Card">
      <Content23 />
    </div>
  );
}

function Content26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px not-italic relative text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[24px] w-full">DocShort</p>
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px relative text-[14px] w-full">Frânturi de realitate care să te țină pe gânduri.</p>
    </div>
  );
}

function ContentTop7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative w-full" data-name="Content Top">
      <Content26 />
    </div>
  );
}

function Actions7() {
  return (
    <div className="content-stretch flex items-end relative shrink-0 w-full" data-name="Actions">
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content25() {
  return (
    <div className="bg-[#565252] flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop7 />
        <Actions7 />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative self-stretch" data-name="Card">
      <Content25 />
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="Row">
      <Card6 />
      <Card7 />
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Column">
      <Card3 />
      <Card4 />
      <Card5 />
      <Row2 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Row">
      <Column3 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end justify-center min-h-px min-w-px relative">
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content28() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] whitespace-nowrap">Toate filmele</p>
      <Frame18 />
    </div>
  );
}

function ContentTop8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content28 />
    </div>
  );
}

function Content27() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <ContentTop8 />
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Content27 />
      </div>
      <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end justify-center min-h-px min-w-px relative">
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content30() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Content">
      <div className="h-[24px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 24">
          <g id="icon">
            <path d={svgPaths.p3cf41280} fill="var(--fill-0, #231F20)" />
            <path d={svgPaths.p3f06e900} fill="var(--fill-0, #231F20)" />
          </g>
        </svg>
      </div>
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] whitespace-nowrap">Vezi tot programul</p>
      <Frame19 />
    </div>
  );
}

function ContentTop9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content30 />
    </div>
  );
}

function Content29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <ContentTop9 />
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content29 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_43.53%_56.99%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.348 30.9698">
        <g id="Group">
          <path d={svgPaths.p3a68de00} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p2d7a8b80} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3551e280} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p1cb4d100} fill="var(--fill-0, #FF9891)" id="Vector_4" />
          <path d={svgPaths.p24c59200} fill="var(--fill-0, #FF9891)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[0.48%_0_57.46%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68.8215 30.2843">
        <g id="Group">
          <path d={svgPaths.p1bd57750} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p35f9df00} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3adcb080} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p2d1b0200} fill="var(--fill-0, #FF9891)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 143.979 30.9698">
        <g id="Group">
          <path d={svgPaths.p115db400} fill="var(--fill-0, #FF9891)" id="Vector" />
          <path d={svgPaths.p2cd9680} fill="var(--fill-0, #FF9891)" id="Vector_2" />
          <path d={svgPaths.p3ebcd700} fill="var(--fill-0, #FF9891)" id="Vector_3" />
          <path d={svgPaths.p33b57f00} fill="var(--fill-0, #FF9891)" id="Vector_4" />
          <path d={svgPaths.p131b3080} fill="var(--fill-0, #FF9891)" id="Vector_5" />
          <path d={svgPaths.p145e7e80} fill="var(--fill-0, #FF9891)" id="Vector_6" />
          <path d={svgPaths.pbb23400} fill="var(--fill-0, #FF9891)" id="Vector_7" />
          <path d={svgPaths.p39f76100} fill="var(--fill-0, #FF9891)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode() {
  return (
    <div className="h-[72px] overflow-clip relative shrink-0 w-[183px]" data-name="Isolation_Mode">
      <Group />
      <Group3 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0 w-full">
      <div className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[30px] text-white w-[min-content]">
        <p className="mb-0 text-[#ff9891]">ONLINE</p>
        <p>26 OCT - 9 NOV 2025</p>
      </div>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">
        <p className="mb-0">Ceea ce vezi, te privește.</p>
        <p>Acum și de acasă.</p>
      </div>
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, white)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content32() {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-name="Content">
      <IsolationMode />
      <Frame3 />
    </div>
  );
}

function Content31() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <Content32 />
      </div>
    </div>
  );
}

function Image3() {
  return (
    <div className="content-stretch flex flex-col h-[188px] items-center justify-end overflow-clip relative shrink-0 w-full" data-name="Image">
      <div className="h-[233px] relative shrink-0 w-[349px]" data-name="20241022_Patimi-si-Sfinti_Astra-Film-Cinema_RaresHelici-2 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img20241022PatimiSiSfintiAstraFilmCinemaRaresHelici21} />
      </div>
    </div>
  );
}

function Card10() {
  return (
    <div className="bg-[#231f20] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content31 />
      <Image3 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Row1 />
      <Card8 />
      <Card9 />
      <Card10 />
    </div>
  );
}

function Layout4() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[30px] items-center overflow-clip pb-[30px] pt-[24px] px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 380 /">
      <Event />
      <Layout />
      <Layout5 />
      <SectionTitle2 />
      <Container1 />
    </div>
  );
}

function Content34() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Ia-ți abonament și descoperă Astra Film Festival</p>
      <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] w-full">
        <p className="mb-0">Astra Film Festival înseamnă peste 100 de documentare din toată lumea, întâlniri cu regizori, discuții care continuă după proiecții.</p>
        <p>E locul unde vezi ce contează și înțelegi mai mult.</p>
      </div>
    </div>
  );
}

function SectionTitle3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[30px] relative shrink-0 w-full" data-name="Section Title">
      <Content34 />
    </div>
  );
}

function Component() {
  return (
    <div className="bg-[#d22729] flex-[1_0_0] min-h-px min-w-px relative" data-name="Component 2">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] py-[20px] relative w-full">
          <div className="flex flex-col font-['Barlow_Semi_Condensed:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white whitespace-nowrap">
            <p className="leading-[1.2]">Bilete și abonamente</p>
          </div>
          <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
              <path d={svgPaths.p3e0b6180} fill="var(--fill-0, white)" id="icon" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Component />
    </div>
  );
}

function Content33() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[335px]" data-name="Content">
      <SectionTitle3 />
      <Frame20 />
    </div>
  );
}

function Layout1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip pb-[24px] pt-[36px] px-[20px] relative shrink-0" data-name="Layout / 39 /">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-43.62%] max-w-none top-0 w-[154.32%]" src={imgLayout40} />
      </div>
      <Content33 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end justify-center min-h-px min-w-px relative">
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content36() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] whitespace-nowrap">Partenerii ediției 2025</p>
      <Frame21 />
    </div>
  );
}

function ContentTop10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content36 />
    </div>
  );
}

function Content35() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <ContentTop10 />
      </div>
    </div>
  );
}

function Card11() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Card">
      <Content35 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-end justify-center min-h-px min-w-px relative">
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content38() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] whitespace-nowrap">Juriu</p>
      <Frame22 />
    </div>
  );
}

function ContentTop11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Top">
      <Content38 />
    </div>
  );
}

function Content37() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col items-start p-[24px] relative w-full">
        <ContentTop11 />
      </div>
    </div>
  );
}

function Card12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <Content37 />
      </div>
      <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Row">
      <Card11 />
      <Card12 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Row3 />
    </div>
  );
}

function Layout3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip pb-[30px] pt-[24px] px-[20px] relative shrink-0 w-[375px]" data-name="Layout / 364 /">
      <Container2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px pt-[12px] relative">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">{`Vezi toate știrile `}</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content39() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[36px] whitespace-nowrap">Știri</p>
      <Frame1 />
    </div>
  );
}

function SectionTitle4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Section Title">
      <Content39 />
    </div>
  );
}

function Tag() {
  return (
    <div className="absolute bg-[#d22729] content-stretch flex items-start left-0 p-[10px] top-0" data-name="Tag">
      <p className="font-['Barlow:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Etichetă</p>
    </div>
  );
}

function Content40() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 not-italic text-[#231f20] top-[245px] w-[335px]" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] relative shrink-0 text-[20px] w-full">S-au deschis înscrierile pentru Astra Film Festival 2025</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Festivalului Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri petru ediția 2025.</p>
    </div>
  );
}

function Card13() {
  return (
    <div className="h-[381px] relative shrink-0 w-full" data-name="Card">
      <div className="absolute h-[221px] left-0 top-0 w-[335px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage2} />
      </div>
      <Tag />
      <Content40 />
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full" data-name="Row">
      <Card13 />
    </div>
  );
}

function Blog() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[30px] items-center overflow-clip pb-[30px] pt-[24px] px-[20px] relative shrink-0 w-[375px]" data-name="Blog / 45 /">
      <SectionTitle4 />
      <Row4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center justify-end min-h-px min-w-px pt-[12px] relative">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi galeria</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Content41() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[36px] whitespace-nowrap">Media</p>
      <Frame2 />
    </div>
  );
}

function SectionTitle5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Section Title">
      <Content41 />
    </div>
  );
}

function Content43() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-[623px]" data-name="Content">
      <div className="flex-[1_0_0] h-[335px] min-h-px min-w-px relative" data-name="Placeholder Image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage3} />
      </div>
      <div className="flex-[1_0_0] h-[335px] min-h-px min-w-px relative" data-name="Placeholder Image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage3} />
      </div>
    </div>
  );
}

function Content42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content43 />
    </div>
  );
}

function Gallery() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[30px] items-center overflow-clip pb-[30px] pt-[24px] px-[20px] relative shrink-0 w-[663px]" data-name="Gallery / 8 /">
      <SectionTitle5 />
      <Content42 />
    </div>
  );
}

function Content44() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[#231f20] w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Abonează-te la newsletter</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.</p>
    </div>
  );
}

function ButtonIconHelpCircle() {
  return (
    <div className="h-[16px] relative shrink-0 w-[24px]" data-name="Button/Icon/help-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 16">
        <g id="Button/Icon/help-circle">
          <path d={svgPaths.p32241d80} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-white h-[48px] relative shrink-0 w-full" data-name="Text input">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[16px] text-[rgba(0,0,0,0.6)]">Introdu adresa de email</p>
          <ButtonIconHelpCircle />
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Form">
      <TextInput />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#231f20] text-[12px] whitespace-pre-wrap">
        <span className="leading-[1.5]">{`Prin înscrierea la newsletter, ești de acord cu  `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Politica de Confidențialitate</span>
      </p>
    </div>
  );
}

function Actions8() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
      <Form />
      <Container4 />
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Newsletter">
      <Content44 />
      <Actions8 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0 w-full" data-name="Container">
      <Newsletter />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#f4f2f2] relative shrink-0 w-full" data-name="Footer / 6 /">
      <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
        <Container3 />
      </div>
    </div>
  );
}

function Content46() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Fă o donație</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Mic gest. Mare impact. Ca într-un documentar bun.</p>
    </div>
  );
}

function SectionTitle6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content46 />
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Donează</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white underline whitespace-nowrap">Contactează-ne</p>
    </div>
  );
}

function Actions9() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <Button4 />
      <Button5 />
    </div>
  );
}

function Content45() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle6 />
      <Actions9 />
    </div>
  );
}

function Layout2() {
  return (
    <div className="bg-[#d22727] relative shrink-0 w-full" data-name="Layout / 39 /">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
          <Content45 />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[0_43.52%_0_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 99.9662 30">
        <g id="Group">
          <path d={svgPaths.p233eb600} fill="var(--fill-0, #D22729)" id="Vector" />
          <path d={svgPaths.p3b790180} fill="var(--fill-0, #D22729)" id="Vector_2" />
          <path d={svgPaths.p28382880} fill="var(--fill-0, #D22729)" id="Vector_3" />
          <path d={svgPaths.p2e117f80} fill="var(--fill-0, #D22729)" id="Vector_4" />
          <path d={svgPaths.p2b95a400} fill="var(--fill-0, #D22729)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[1.12%_0_1.11%_62.38%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.5807 29.3336">
        <g id="Group">
          <path d={svgPaths.p38737f80} fill="var(--fill-0, #D22729)" id="Vector" />
          <path d={svgPaths.p31261980} fill="var(--fill-0, #D22729)" id="Vector_2" />
          <path d={svgPaths.p1626df80} fill="var(--fill-0, #D22729)" id="Vector_3" />
          <path d={svgPaths.p5310d00} fill="var(--fill-0, #D22729)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode1() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[177px]" data-name="Isolation_Mode">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Content49() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] w-full" data-name="Content">
      <p className="font-['Barlow:SemiBold',sans-serif] relative shrink-0 text-[#231f20] w-full">Adresă:</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-black w-full">11 Piața Mică, Sibiu, Romania</p>
    </div>
  );
}

function Content48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content49 />
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Social Links">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Facebook">
        <div className="absolute inset-[9.34%_8.33%_7.32%_8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2c56c980} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Instagram">
        <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p9b0b480} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[24px]" data-name="Icon / TikTok">
        <div className="relative shrink-0 size-[18px]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p7a740c0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon / Youtube">
        <div className="absolute inset-[20.83%_8.33%_20.78%_8.27%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0141 14.012">
            <path d={svgPaths.p1fcc3d80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <IsolationMode1 />
      <Content48 />
      <SocialLinks />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Echipa festivalului</p>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Povestea noastră</p>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Juriul ediției</p>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Parteneri</p>
    </div>
  );
}

function LinkList() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link List">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Arhivă</p>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Galerie media</p>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Știri</p>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Voluntari</p>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Acreditări presă</p>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Întrebări frecvente</p>
    </div>
  );
}

function Link10() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="flex-[1_0_0] font-['Barlow:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#231f20] text-[14px]">Contact</p>
    </div>
  );
}

function LinkList1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Link List">
      <Link4 />
      <Link5 />
      <Link6 />
      <Link7 />
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <LinkList />
      <LinkList1 />
    </div>
  );
}

function Content47() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[48px] items-start px-[20px] py-[34px] relative w-full">
        <Column4 />
        <Column5 />
      </div>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 underline" data-name="Footer Links">
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Politica de confidențialitate
      </p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Termeni și condiții
      </p>
      <p className="[text-decoration-skip-ink:none] decoration-solid relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        Setări cookies
      </p>
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[32px] items-start leading-[1.5] pb-[16px] relative shrink-0 text-[14px] text-black whitespace-nowrap" data-name="Row">
      <FooterLinks />
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        © 2025 Astra Film Festival. All rights reserved.
      </p>
    </div>
  );
}

function Credits() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start px-[20px] relative shrink-0" data-name="Credits">
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-1.5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 288 1.5">
            <line id="Divider" stroke="var(--stroke-0, black)" strokeWidth="1.5" x2="288" y1="0.75" y2="0.75" />
          </svg>
        </div>
      </div>
      <Row5 />
    </div>
  );
}

function Home() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[7550px] items-start left-0 overflow-clip top-0 w-[375px]" data-name="Home">
      <Header1 />
      <Layout4 />
      <Layout1 />
      <Layout3 />
      <Blog />
      <Gallery />
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[375px]" data-name="Footer / 3 /">
        <Footer />
        <Layout2 />
        <Content47 />
        <Credits />
      </div>
    </div>
  );
}

function LogoAstraFilm() {
  return (
    <div className="bg-[#231f20] h-full relative shrink-0 w-[10px]" data-name="Logo Astra Film">
      <div className="flex flex-col justify-center size-full">
        <div className="size-full" />
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[0_43.53%_56.99%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9205 12.9041">
        <g id="Group">
          <path d={svgPaths.p1b1a9300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p18c60e80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2e68ca00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p1c5c4d80} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p19e168f0} fill="var(--fill-0, white)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[0.48%_0_57.46%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6185">
        <g id="Group">
          <path d={svgPaths.p3c748980} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1afb1d00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p5a34a00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p219c0aa0} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group7 />
      <Group8 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.7944 12.9041">
        <g id="Group">
          <path d={svgPaths.p255cb500} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2f82adc0} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3d707f00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p218bfa70} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p28b65b00} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.pf5f5700} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p1ee3d600} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p24f3fa00} fill="var(--fill-0, white)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Logo1() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[76px]" data-name="Logo">
      <Group6 />
      <Group9 />
    </div>
  );
}

function Layer4() {
  return (
    <div className="h-[20px] relative shrink-0 w-[63px]" data-name="Layer_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63 20">
        <g clipPath="url(#clip0_7_6930)" id="Layer_1">
          <path d={svgPaths.p115a1f20} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p92f6000} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p26a25c00} fill="var(--fill-0, black)" id="Vector_3" />
          <path d={svgPaths.p3ba2b880} fill="var(--fill-0, black)" id="Vector_4" />
          <path d={svgPaths.p30da3900} fill="var(--fill-0, black)" id="Vector_5" />
          <path d={svgPaths.p299421f0} fill="var(--fill-0, black)" id="Vector_6" />
          <path d={svgPaths.p26608180} fill="var(--fill-0, black)" id="Vector_7" />
          <path d={svgPaths.p6be6d00} fill="var(--fill-0, black)" id="Vector_8" />
          <path d={svgPaths.p1baf4400} fill="var(--fill-0, black)" id="Vector_9" />
          <path d={svgPaths.p29469b00} fill="var(--fill-0, black)" id="Vector_10" />
          <path d={svgPaths.p3f46ccf0} fill="var(--fill-0, black)" id="Vector_11" />
          <path d={svgPaths.p3421a700} fill="var(--fill-0, black)" id="Vector_12" />
          <path d={svgPaths.p280fb140} fill="var(--fill-0, black)" id="Vector_13" />
          <path d={svgPaths.p19b9df00} fill="var(--fill-0, black)" id="Vector_14" />
          <path d={svgPaths.p31411500} fill="var(--fill-0, black)" id="Vector_15" />
          <path d={svgPaths.p24977200} fill="var(--fill-0, black)" id="Vector_16" />
          <path d={svgPaths.p7943300} fill="var(--fill-0, black)" id="Vector_17" />
          <path d={svgPaths.p3a672700} fill="var(--fill-0, black)" id="Vector_18" />
          <path d={svgPaths.p149a0f30} fill="var(--fill-0, black)" id="Vector_19" />
          <path d={svgPaths.p374e8370} fill="var(--fill-0, black)" id="Vector_20" />
          <path d={svgPaths.p2d2ce700} fill="var(--fill-0, black)" id="Vector_21" />
          <path d={svgPaths.p193dbc00} fill="var(--fill-0, white)" id="Vector_22" />
          <path d={svgPaths.pe239d00} fill="var(--fill-0, white)" id="Vector_23" />
          <path d={svgPaths.p319a2f80} fill="var(--fill-0, white)" id="Vector_24" />
          <path d={svgPaths.p1fff0b00} fill="var(--fill-0, white)" id="Vector_25" />
          <path d={svgPaths.p6cd3600} fill="var(--fill-0, white)" id="Vector_26" />
        </g>
        <defs>
          <clipPath id="clip0_7_6930">
            <rect fill="white" height="20" width="63" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Descriptor() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] h-[38px] items-start justify-center pt-[4px] relative shrink-0 w-[103px]" data-name="Descriptor">
      <Layer4 />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[14px] h-[38px] items-center pr-[20px] relative shrink-0" data-name="Logo">
      <Logo1 />
      <Descriptor />
    </div>
  );
}

function LogoAff() {
  return (
    <div className="bg-[#d22729] flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Logo AFF">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] items-start justify-center px-[14px] py-[26px] relative size-full">
          <Logo />
        </div>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[0_43.53%_57.01%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5897 6.87775">
        <g id="Group">
          <path d={svgPaths.p347e0300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p180c00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p30718200} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p164b5f80} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p27059800} fill="var(--fill-0, white)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[0.48%_0_57.49%_62.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.043 6.72552">
        <g id="Group">
          <path d={svgPaths.pe0ed800} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p129b7b00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p11914300} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p1b303e80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[0_0_57.01%_0]" data-name="Group">
      <Group11 />
      <Group12 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[57.01%_37.63%_0_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9491 6.87889">
        <g id="Group">
          <g id="Group_2">
            <path d={svgPaths.p2bc7bb00} fill="var(--fill-0, white)" id="Vector" />
            <path d={svgPaths.p3c73cb00} fill="var(--fill-0, white)" id="Vector_2" />
            <path d={svgPaths.p2b81d780} fill="var(--fill-0, white)" id="Vector_3" />
            <path d={svgPaths.p25a62f00} fill="var(--fill-0, white)" id="Vector_4" />
            <path d={svgPaths.p3f1c3900} fill="var(--fill-0, white)" id="Vector_5" />
          </g>
          <path d={svgPaths.p312881f0} fill="var(--fill-0, white)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function IsolationMode2() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-[40px]" data-name="Isolation_Mode">
      <Group10 />
      <Group13 />
    </div>
  );
}

function LogoAfj() {
  return (
    <div className="bg-[#ff9819] h-full relative shrink-0" data-name="Logo AFJ">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] h-full items-start justify-center px-[10px] py-[26px] relative">
          <IsolationMode2 />
        </div>
      </div>
    </div>
  );
}

function IconMenu() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Icon / menu">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Icon / menu">
          <path d={svgPaths.p30684680} fill="var(--fill-0, #231F20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function NavLinkDropdown() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[64px]" data-name="Nav Link Dropdown">
      <IconMenu />
    </div>
  );
}

function BurgerMenu() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Burger menu">
      <NavLinkDropdown />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex h-[64px] items-center relative shrink-0 w-full z-[1]" data-name="Container 1">
      <LogoAstraFilm />
      <LogoAff />
      <LogoAfj />
      <BurgerMenu />
    </div>
  );
}

function UiNavbarAffMobileV() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[64px] isolate items-center left-0 top-0 w-[375px]" data-name="UI-Navbar-AFF-Mobile-v1">
      <Container5 />
    </div>
  );
}

export default function AffMobile() {
  return (
    <div className="bg-white relative size-full" data-name="AFF-mobile">
      <Home />
    </div>
  );
}
import svgPaths from "./svg-xc50pbeocq";
import imgTabPane1 from "figma:asset/0f3fdc51982257ba1a20936db9224066ad9b278c.png";
import imgPlaceholderImage from "figma:asset/d3cbf82b981e0ae39c15ba9a1f2283d033a8d526.png";
import imgPlaceholderImage1 from "figma:asset/5a4d6b9761a7436a8d25d925dbc2b3c83d966b3a.png";
import imgPlaceholderImage2 from "figma:asset/a801f476ce5deed66e2e152b34bc2e924b281894.png";

function Actions() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <div className="bg-[#6d59ef] content-stretch flex h-[28px] items-center justify-center overflow-clip px-[24px] py-[12px] relative shrink-0" data-name="Button">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Portret de autor</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Actions />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="h-[447px] relative shrink-0 w-full" data-name="Tab Pane 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[155.44%] left-[-13.04%] max-w-none top-[-51.16%] w-[311.12%]" src={imgTabPane1} />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[36px] text-black w-[min-content]">Portret de autor: Dumitru Budrala</p>
      <Frame2 />
      <Container1 />
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[16px] w-[min-content]">Fondator al Astra Film Festival și cineast cu o privire profundă asupra lumii rurale și a transformărilor sociale din România, Dumitru Budrala își dezvăluie universul creativ printr-o proiecție emblematică urmată de o conversație despre viață, film și misiunea documentarului.</p>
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

function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Content />
    </div>
  );
}

function Layout1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start overflow-clip px-[20px] py-[32px] relative shrink-0 w-[375px]" data-name="Layout / 510 /">
      <Container />
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative" data-name="Column">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[32px] text-black">Program Portret</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex gap-[20px] items-start justify-center relative shrink-0 w-full" data-name="Content">
      <Column />
    </div>
  );
}

function Content25() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip p-[20px] relative shrink-0 w-[375px]" data-name="Content / 25 /">
      <Content2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative">
      <div className="content-stretch flex flex-col h-full items-start py-[6px] relative">
        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[16px] w-[177px]">Filarmonica de Stat Sibiu - Sala Thalia</p>
      </div>
    </div>
  );
}

function Date() {
  return (
    <div className="content-stretch flex flex-col h-[85px] items-start justify-center overflow-clip relative shrink-0 w-[210px]" data-name="Date">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] min-w-full not-italic relative shrink-0 text-[#231f20] text-[24px] w-[min-content]">24 OCT, 18:00 - 20:30</p>
      <Frame />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] min-w-full not-italic relative shrink-0 text-[#231f20] text-[24px] w-[min-content]">Portret de autor: Dumitru Budrala</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content5 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px not-italic relative text-[#231f20]" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] relative shrink-0 text-[24px] w-full">Tata</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full whitespace-pre-wrap">{`Dumitru Budrala  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="col-1 content-stretch flex gap-[16px] items-center ml-0 mt-[71px] relative row-1 w-[272px]" data-name="Content">
      <Content7 />
      <div className="h-[20px] relative shrink-0 w-[22px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 20">
          <path d={svgPaths.p16789400} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 flex h-0 items-center justify-center ml-0 mt-0 relative row-1 w-[272px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[272px]" data-name="Divider">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272 1.5">
                <line id="Divider" stroke="var(--stroke-0, black)" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="271.25" y1="0.75" y2="0.75" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="col-1 font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] ml-0 mt-[20px] not-italic relative row-1 text-[#231f20] text-[24px] w-[272px]">18:00 - 19:30</p>
      <Content6 />
      <div className="col-1 flex h-0 items-center justify-center ml-0 mt-[170px] relative row-1 w-[272px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[272px]" data-name="Divider">
            <div className="absolute inset-[-1.5px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 272 1.5">
                <line id="Divider" stroke="var(--stroke-0, black)" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="1.5" x1="0.75" x2="271.25" y1="0.75" y2="0.75" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full">Conversație cu autorul</p>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Content9 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[#f4f2f2] content-stretch flex flex-col gap-[20px] items-start justify-center overflow-clip p-[32px] relative shrink-0 w-[336px]" data-name="Card">
      <Date />
      <Content4 />
      <div className="bg-[#d22729] content-stretch flex h-[54px] items-center justify-end px-[20px] py-[12px] relative shrink-0" data-name="Button">
        <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Cumpără Bilet</p>
      </div>
      <Group10 />
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.3] min-w-full not-italic relative shrink-0 text-[#231f20] text-[24px] w-[min-content]">19:30 - 20:30</p>
      <Content8 />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-[24px] px-[20px] relative shrink-0" data-name="Content">
      <Card />
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Column">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[32px] text-black">Conversație cu autorul</p>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Content">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] w-full">Un dialog deschis cu regizorul și invitații săi speciali, care continuă proiecția dincolo de ecran. O ocazie rară de a descoperi poveștile, ideile și emoțiile care dau formă unei opere de autor.</p>
    </div>
  );
}

function RichText() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Rich Text">
      <Content10 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start justify-center leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Title">
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[20px] whitespace-nowrap">Teodora Minea</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[14px] whitespace-nowrap">Title</p>
      <p className="font-['Barlow:Regular',sans-serif] min-w-full relative shrink-0 text-[14px] w-[min-content]">Short bio descriprion about each member of the discussion</p>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Title />
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Column">
      <Content11 />
    </div>
  );
}

function Card1() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Card">
      <div className="relative shrink-0 size-[80px]" data-name="Placeholder Image">
        <img alt="" className="absolute block max-w-none size-full" height="80" src={imgPlaceholderImage} width="80" />
      </div>
      <Column2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-[154px]">Moderator:</p>
      <Card1 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start justify-center leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Title">
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[20px] whitespace-nowrap">Teodora Minea</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[14px] whitespace-nowrap">Title</p>
      <p className="font-['Barlow:Regular',sans-serif] min-w-full relative shrink-0 text-[14px] w-[min-content]">Short bio descriprion about each member of the discussion</p>
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Title1 />
    </div>
  );
}

function Column4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Column">
      <Content12 />
    </div>
  );
}

function Card3() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Card">
      <div className="relative shrink-0 size-[80px]" data-name="Placeholder Image">
        <img alt="" className="absolute block max-w-none size-full" height="80" src={imgPlaceholderImage} width="80" />
      </div>
      <Column4 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start justify-center leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Title">
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[20px] whitespace-nowrap">Teodora Minea</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[14px] whitespace-nowrap">Title</p>
      <p className="font-['Barlow:Regular',sans-serif] min-w-full relative shrink-0 text-[14px] w-[min-content]">Short bio descriprion about each member of the discussion</p>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Title2 />
    </div>
  );
}

function Column5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Column">
      <Content13 />
    </div>
  );
}

function Card4() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Card">
      <div className="relative shrink-0 size-[80px]" data-name="Placeholder Image">
        <img alt="" className="absolute block max-w-none size-full" height="80" src={imgPlaceholderImage} width="80" />
      </div>
      <Column5 />
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start justify-center leading-[1.5] not-italic relative shrink-0 text-black w-full" data-name="Title">
      <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[20px] whitespace-nowrap">Teodora Minea</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-[14px] whitespace-nowrap">Title</p>
      <p className="font-['Barlow:Regular',sans-serif] min-w-full relative shrink-0 text-[14px] w-[min-content]">Short bio descriprion about each member of the discussion</p>
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Content">
      <Title3 />
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Column">
      <Content14 />
    </div>
  );
}

function Card5() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Card">
      <div className="relative shrink-0 size-[80px]" data-name="Placeholder Image">
        <img alt="" className="absolute block max-w-none size-full" height="80" src={imgPlaceholderImage} width="80" />
      </div>
      <Column6 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-[154px]">Invitați:</p>
      <Card3 />
      <Card4 />
      <Card5 />
    </div>
  );
}

function Column3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative" data-name="Column">
      <Frame6 />
    </div>
  );
}

function Card2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Card">
      <Column3 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Column1 />
      <RichText />
      <Frame5 />
      <Card2 />
    </div>
  );
}

function Content26() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[48px] items-center overflow-clip pb-[40px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Content / 25 /">
      <Frame3 />
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Column">
      <p className="flex-[1_0_0] font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[32px] text-black">Filme în discuție</p>
    </div>
  );
}

function Title4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px not-italic relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]">Tata</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function EventDetails1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title4 />
    </div>
  );
}

function EventDetails() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <EventDetails1 />
    </div>
  );
}

function Title5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px not-italic relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]">Mirajul occidentului</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function EventDetails3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title5 />
    </div>
  );
}

function EventDetails2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <EventDetails3 />
    </div>
  );
}

function Title6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-h-px min-w-px not-italic relative" data-name="Title">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.1] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]">24 de ore</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full relative shrink-0 text-[#231f20] text-[14px] w-[min-content] whitespace-pre-wrap">{`Isabela Tent  /  România  /  2024  /  86 min`}</p>
    </div>
  );
}

function EventDetails5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Event details">
      <Title6 />
    </div>
  );
}

function EventDetails4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Event details">
      <div className="h-[192px] relative shrink-0 w-[144px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
      </div>
      <EventDetails5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <EventDetails />
      <EventDetails2 />
      <EventDetails4 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Column7 />
      <Frame7 />
    </div>
  );
}

function Content27() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[48px] items-center overflow-clip pb-[40px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Content / 25 /">
      <Frame4 />
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[36px] text-black w-full">Descoperă alte Portrete de autor</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end pb-[7px] relative shrink-0">
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap">Vezi tot</p>
      <div className="h-[16px] relative shrink-0 w-[17px]" data-name="icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
          <path d={svgPaths.p3e0b6180} fill="var(--fill-0, #231F20)" id="icon" />
        </svg>
      </div>
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="content-stretch flex gap-[12px] items-end relative shrink-0 w-full" data-name="Section Title">
      <Content15 />
      <Frame1 />
    </div>
  );
}

function Title7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Title">
      <SectionTitle1 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[16px] text-black w-full">Portret de autor: Dumitru Budrala</p>
    </div>
  );
}

function Content17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header />
    </div>
  );
}

function Product() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[158px]" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgPlaceholderImage2} />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[153.27%] left-[-10.18%] max-w-none top-[-51.87%] w-[306.28%]" src={imgTabPane1} />
          </div>
        </div>
      </div>
      <Content17 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Header">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[16px] text-black w-full">Portret de autor: Dumitru Budrala</p>
    </div>
  );
}

function Content18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Header1 />
    </div>
  );
}

function Product1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Product">
      <div className="h-[211px] relative shrink-0 w-full" data-name="Placeholder Image">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgPlaceholderImage2} />
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[153.27%] left-[-10.18%] max-w-none top-[-51.87%] w-[306.28%]" src={imgTabPane1} />
          </div>
        </div>
      </div>
      <Content18 />
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-[335px]" data-name="Column">
      <Product />
      <Product1 />
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Column8 />
    </div>
  );
}

function Event() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[40px] items-start overflow-clip pb-[32px] pt-[20px] px-[20px] relative shrink-0 w-[375px]" data-name="Event / 20 /">
      <Title7 />
      <Content16 />
    </div>
  );
}

function Content19() {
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

function Container3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <p className="flex-[1_0_0] font-['Barlow:Regular',sans-serif] leading-[0] min-h-px min-w-px not-italic relative text-[#231f20] text-[12px] whitespace-pre-wrap">
        <span className="leading-[1.5]">{`Prin înscrierea la newsletter, ești de acord cu  `}</span>
        <span className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Politica de Confidențialitate</span>
      </p>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
      <Form />
      <Container3 />
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Newsletter">
      <Content19 />
      <Actions1 />
    </div>
  );
}

function Container2() {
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
        <Container2 />
      </div>
    </div>
  );
}

function Content21() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-full" data-name="Content">
      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[36px] w-full">Fă o donație</p>
      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">Mic gest. Mare impact. Ca într-un documentar bun.</p>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section Title">
      <Content21 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Donează</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white underline whitespace-nowrap">Contactează-ne</p>
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <Button />
      <Button1 />
    </div>
  );
}

function Content20() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle2 />
      <Actions2 />
    </div>
  );
}

function Layout() {
  return (
    <div className="bg-[#d22727] relative shrink-0 w-full" data-name="Layout / 39 /">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[30px] relative w-full">
          <Content20 />
        </div>
      </div>
    </div>
  );
}

function Group() {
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

function Group1() {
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

function IsolationMode() {
  return (
    <div className="h-[30px] overflow-clip relative shrink-0 w-[177px]" data-name="Isolation_Mode">
      <Group />
      <Group1 />
    </div>
  );
}

function Content24() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 text-[14px] w-full" data-name="Content">
      <p className="font-['Barlow:SemiBold',sans-serif] relative shrink-0 text-[#231f20] w-full">Adresă:</p>
      <p className="font-['Barlow:Regular',sans-serif] relative shrink-0 text-black w-full">11 Piața Mică, Sibiu, Romania</p>
    </div>
  );
}

function Content23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Content24 />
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

function Column9() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <IsolationMode />
      <Content23 />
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

function Column10() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start overflow-clip relative shrink-0 w-full" data-name="Column">
      <LinkList />
      <LinkList1 />
    </div>
  );
}

function Content22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[48px] items-start px-[20px] py-[34px] relative w-full">
        <Column9 />
        <Column10 />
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

function Row() {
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
      <Row />
    </div>
  );
}

function Home() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip top-[64px]" data-name="Home">
      <Layout1 />
      <Content25 />
      <Content3 />
      <Content26 />
      <Content27 />
      <Event />
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[375px]" data-name="Footer / 3 /">
        <Footer />
        <Layout />
        <Content22 />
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

function Group3() {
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

function Group4() {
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

function Group2() {
  return (
    <div className="absolute contents inset-[0_0_56.99%_0]" data-name="Group">
      <Group3 />
      <Group4 />
    </div>
  );
}

function Group5() {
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
      <Group2 />
      <Group5 />
    </div>
  );
}

function Layer() {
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
      <Layer />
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

function Group7() {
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

function Group8() {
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

function Group6() {
  return (
    <div className="absolute contents inset-[0_0_57.01%_0]" data-name="Group">
      <Group7 />
      <Group8 />
    </div>
  );
}

function Group9() {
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

function IsolationMode1() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-[40px]" data-name="Isolation_Mode">
      <Group6 />
      <Group9 />
    </div>
  );
}

function LogoAfj() {
  return (
    <div className="bg-[#ff9819] h-full relative shrink-0" data-name="Logo AFJ">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[6px] h-full items-start justify-center px-[10px] py-[26px] relative">
          <IsolationMode1 />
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

function Container4() {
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
      <Container4 />
    </div>
  );
}

export default function AffFilmpagePortretAutorMobile() {
  return (
    <div className="bg-white relative size-full" data-name="AFF-filmpage-PortretAutor-mobile">
      <Home />
      <div className="absolute h-[64px] left-0 top-0 w-[375px]" data-name="Header navi mobile">
        <UiNavbarAffMobileV />
      </div>
    </div>
  );
}